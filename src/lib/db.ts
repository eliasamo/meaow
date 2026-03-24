import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const configuredDbPath = process.env.DB_PATH?.trim();
const DB_PATH = configuredDbPath && configuredDbPath.length > 0
  ? configuredDbPath
  : path.join(process.cwd(), "meaow.db");

const globalForDb = global as unknown as { _meaowDb: Database.Database | undefined };

function initSchema(db: Database.Database): void {
  // Create tables if they don't exist (no email uniqueness)
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      username      TEXT    NOT NULL UNIQUE,
      email         TEXT    NOT NULL,
      password_hash TEXT    NOT NULL,
      created_at    TEXT    NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS diary_entries (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      content    TEXT    NOT NULL,
      created_at TEXT    NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT    NOT NULL DEFAULT (datetime('now'))
    );

    CREATE INDEX IF NOT EXISTS idx_diary_user_id
      ON diary_entries(user_id);
  `);

  // Migrate: remove UNIQUE constraint from email if the old schema is in use
  const row = db
    .prepare("SELECT sql FROM sqlite_master WHERE type='table' AND name='users'")
    .get() as { sql: string } | undefined;

  // Check if the email column specifically has a UNIQUE constraint (line-level check)
  const emailHasUnique = row?.sql
    ?.split("\n")
    .some((line) => line.toUpperCase().includes("EMAIL") && line.toUpperCase().includes("UNIQUE"));

  if (emailHasUnique) {
    // Old schema: email has UNIQUE constraint — rebuild the table without it
    // Per SQLite docs: disable FK checks during table rebuild
    db.pragma("foreign_keys = OFF");
    db.exec(`
      BEGIN;
      CREATE TABLE users_new (
        id            INTEGER PRIMARY KEY AUTOINCREMENT,
        username      TEXT    NOT NULL UNIQUE,
        email         TEXT    NOT NULL,
        password_hash TEXT    NOT NULL,
        created_at    TEXT    NOT NULL DEFAULT (datetime('now'))
      );
      INSERT INTO users_new SELECT id, username, email, password_hash, created_at FROM users;
      DROP TABLE users;
      ALTER TABLE users_new RENAME TO users;
      COMMIT;
    `);
    db.pragma("foreign_keys = ON");
  }
}

export default function getDb(): Database.Database {
  if (!globalForDb._meaowDb) {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
    globalForDb._meaowDb = new Database(DB_PATH);
    globalForDb._meaowDb.pragma("journal_mode = WAL");
    globalForDb._meaowDb.pragma("foreign_keys = ON");
    initSchema(globalForDb._meaowDb);
  }
  return globalForDb._meaowDb;
}
