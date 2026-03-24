import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import getDb from "@/lib/db";
import { createToken, SESSION_COOKIE_NAME, cookieOptions } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const { username, email, password } = await req.json();

  if (!username?.trim() || !email?.trim() || !password) {
    return NextResponse.json({ error: "All fields are required" }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 });
  }

  const db = getDb();
  const existing = db
    .prepare("SELECT id FROM users WHERE username = ?")
    .get(username.trim());

  if (existing) {
    return NextResponse.json({ error: "That username is already taken" }, { status: 409 });
  }

  const password_hash = await bcrypt.hash(password, 12);
  const result = db
    .prepare("INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)")
    .run(username.trim(), email.trim().toLowerCase(), password_hash);

  const token = await createToken({
    userId: result.lastInsertRowid as number,
    username: username.trim(),
  });

  const res = NextResponse.json({ username: username.trim() }, { status: 201 });
  res.cookies.set(SESSION_COOKIE_NAME, token, cookieOptions());
  return res;
}
