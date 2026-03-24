import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import getDb from "@/lib/db";
import { getSessionFromRequest, SESSION_COOKIE_NAME } from "@/lib/auth";

// GET /api/profile — return current user info
export async function GET(req: NextRequest) {
  const session = await getSessionFromRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const db = getDb();
  const user = db
    .prepare("SELECT id, username, email, created_at AS createdAt FROM users WHERE id = ?")
    .get(session.userId) as
    | { id: number; username: string; email: string; createdAt: string }
    | undefined;

  if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
  return NextResponse.json({ user });
}

// PUT /api/profile — update username or password
export async function PUT(req: NextRequest) {
  const session = await getSessionFromRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { username, currentPassword, newPassword } = await req.json();
  const db = getDb();

  const me = db
    .prepare("SELECT id, username, password_hash FROM users WHERE id = ?")
    .get(session.userId) as
    | { id: number; username: string; password_hash: string }
    | undefined;

  if (!me) return NextResponse.json({ error: "User not found" }, { status: 404 });

  // Update username if provided
  if (username !== undefined) {
    const trimmed = username.trim();
    if (!trimmed) {
      return NextResponse.json({ error: "Username cannot be empty" }, { status: 400 });
    }
    // Check no other user has this username
    const conflict = db
      .prepare("SELECT id FROM users WHERE username = ? AND id != ?")
      .get(trimmed, session.userId);
    if (conflict) {
      return NextResponse.json({ error: "That username is already taken" }, { status: 409 });
    }
    db.prepare("UPDATE users SET username = ? WHERE id = ?").run(trimmed, session.userId);
  }

  // Update password if provided
  if (newPassword !== undefined) {
    if (!currentPassword) {
      return NextResponse.json({ error: "Current password is required" }, { status: 400 });
    }
    if (newPassword.length < 8) {
      return NextResponse.json({ error: "New password must be at least 8 characters" }, { status: 400 });
    }
    const valid = await bcrypt.compare(currentPassword, me.password_hash);
    if (!valid) {
      return NextResponse.json({ error: "Current password is incorrect" }, { status: 401 });
    }
    const hash = await bcrypt.hash(newPassword, 12);
    db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(hash, session.userId);
  }

  // Return updated username for AuthContext to refresh from
  const updated = db
    .prepare("SELECT username FROM users WHERE id = ?")
    .get(session.userId) as { username: string };

  return NextResponse.json({ username: updated.username });
}

// DELETE /api/profile — delete account + all diary entries (CASCADE)
export async function DELETE(req: NextRequest) {
  const session = await getSessionFromRequest(req);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { password } = await req.json();
  if (!password) {
    return NextResponse.json({ error: "Password is required to delete your account" }, { status: 400 });
  }

  const db = getDb();
  const me = db
    .prepare("SELECT password_hash FROM users WHERE id = ?")
    .get(session.userId) as { password_hash: string } | undefined;

  if (!me) return NextResponse.json({ error: "User not found" }, { status: 404 });

  const valid = await bcrypt.compare(password, me.password_hash);
  if (!valid) {
    return NextResponse.json({ error: "Incorrect password" }, { status: 401 });
  }

  db.prepare("DELETE FROM users WHERE id = ?").run(session.userId);

  // Clear session cookie
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(SESSION_COOKIE_NAME);
  return res;
}
