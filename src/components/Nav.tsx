"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function Nav() {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  return (
    <nav className="nav-bar">
      <Link href="/" className={`nav-item ${pathname === "/" ? "active" : ""}`}>
        <span>🏠</span> Home
      </Link>
      <Link href="/activities" className={`nav-item ${pathname === "/activities" ? "active" : ""}`}>
        <span>🐾</span> Activities
      </Link>
      <Link href="/diary" className={`nav-item ${pathname.startsWith("/diary") ? "active" : ""}`}>
        <span>📓</span> Diary
      </Link>
      {!loading && (
        user ? (
          <Link
            href="/profile"
            className={`nav-item ${pathname === "/profile" ? "active" : ""}`}
          >
            <span>🐱</span> {user.username}
          </Link>
        ) : (
          <Link href="/login" className={`nav-item ${pathname === "/login" ? "active" : ""}`}>
            <span>🔑</span> Login
          </Link>
        )
      )}
    </nav>
  );
}
