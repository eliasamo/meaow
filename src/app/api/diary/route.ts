import { NextRequest, NextResponse } from "next/server";
import getDb from "@/lib/db";
import { getSessionFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const session = await getSessionFromRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = getDb();
  const entries = db
    .prepare(
      `SELECT id, content,
              created_at AS createdAt,
              updated_at AS updatedAt
       FROM diary_entries
       WHERE user_id = ?
       ORDER BY created_at DESC`
    )
    .all(session.userId);

  return NextResponse.json({ entries });
}

export async function POST(req: NextRequest) {
  const session = await getSessionFromRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { content } = await req.json();
  if (!content?.trim()) {
    return NextResponse.json({ error: "Content is required" }, { status: 400 });
  }

  const db = getDb();
  const result = db
    .prepare("INSERT INTO diary_entries (user_id, content) VALUES (?, ?)")
    .run(session.userId, content.trim());

  const entry = db
    .prepare(
      `SELECT id, content, created_at AS createdAt, updated_at AS updatedAt
       FROM diary_entries WHERE id = ?`
    )
    .get(result.lastInsertRowid);

  return NextResponse.json({ entry }, { status: 201 });
}
