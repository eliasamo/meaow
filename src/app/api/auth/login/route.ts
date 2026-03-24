import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import getDb from "@/lib/db";
import { createToken, SESSION_COOKIE_NAME, cookieOptions } from "@/lib/auth";

const DUMMY_HASH = "$2b$12$invalidhashtopreventtimingattacksMeaowApp00000000000";

export async function POST(req: NextRequest) {
  const { email, password } = await req.json();

  if (!email?.trim() || !password) {
    return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
  }

  const db = getDb();
  const user = db
    .prepare("SELECT id, username, password_hash FROM users WHERE email = ?")
    .get(email.trim().toLowerCase()) as
    | { id: number; username: string; password_hash: string }
    | undefined;

  const hashToCompare = user ? user.password_hash : DUMMY_HASH;
  const isValid = await bcrypt.compare(password, hashToCompare);

  if (!user || !isValid) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  const token = await createToken({ userId: user.id, username: user.username });

  const res = NextResponse.json({ username: user.username });
  res.cookies.set(SESSION_COOKIE_NAME, token, cookieOptions());
  return res;
}
