"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Nav from "@/components/Nav";
import { getDiaryEntries, DiaryEntry } from "@/lib/diary";
import CatSitting from "@/components/cats/CatSitting";
import { useAuth } from "@/contexts/AuthContext";

const NOTE_COLORS = [
  "rgba(255,220,235,0.90)",
  "rgba(255,242,250,0.94)",
  "rgba(255,208,228,0.90)",
  "rgba(255,232,244,0.94)",
  "rgba(255,246,252,0.90)",
];
const TILTS = [-2.8, 1.6, -1.2, 2.2, -2, 1, -0.7, 2.5, -1.5, 0.9];

export default function DiaryPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [entries, setEntries] = useState<DiaryEntry[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login?from=/diary");
      return;
    }
    if (!authLoading && user) {
      getDiaryEntries()
        .then(setEntries)
        .finally(() => setLoading(false));
    }
  }, [authLoading, user, router]);

  if (loading) {
    return (
      <>
        <div style={{ minHeight: "100dvh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ animation: "bob 2s ease-in-out infinite" }}>
            <CatSitting size={90} />
          </div>
        </div>
        <Nav />
      </>
    );
  }

  return (
    <>
      <div style={{ minHeight: "100dvh", position: "relative", zIndex: 1, paddingBottom: "7rem" }}>

        {/* ── Sticky header ──────────────────────────────── */}
        <div style={{
          position: "sticky", top: 0, zIndex: 10,
          padding: "1.2rem 1.5rem 1rem",
          background: "rgba(255,240,246,0.75)",
          backdropFilter: "blur(20px) saturate(180%)",
          WebkitBackdropFilter: "blur(20px) saturate(180%)",
          borderBottom: "1px solid rgba(255,160,200,0.28)",
          textAlign: "center",
        }}>
          <h1 style={{
            margin: 0,
            fontSize: "clamp(1.5rem, 5vw, 2.2rem)",
            fontWeight: 300,
            letterSpacing: "-0.03em",
            background: "linear-gradient(135deg, #ff4d95, #c2006a)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            My Diary
          </h1>
          <p style={{ margin: "0.25rem 0 0", fontSize: "0.82rem", color: "var(--fg-muted)", fontWeight: 500 }}>
            Your thoughts, your space 🐾
          </p>
        </div>

        {/* ── Note board grid ─────────────────────────────── */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: "1.15rem",
          padding: "1.75rem 1.25rem",
          maxWidth: 680,
          margin: "0 auto",
        }}>

          {/* ── Add button (top-left) ─────────────────────── */}
          <button
            onClick={() => router.push("/diary/write")}
            style={{
              aspectRatio: "1",
              background: "rgba(255,220,235,0.55)",
              border: "2px dashed rgba(255,77,149,0.38)",
              borderRadius: "12px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.35rem",
              cursor: "pointer",
              boxShadow: "2px 3px 8px rgba(255,77,149,0.08)",
              transition: "transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05) translateY(-3px)";
              e.currentTarget.style.background = "rgba(255,200,220,0.72)";
              e.currentTarget.style.boxShadow = "4px 6px 16px rgba(255,77,149,0.18)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.background = "rgba(255,220,235,0.55)";
              e.currentTarget.style.boxShadow = "2px 3px 8px rgba(255,77,149,0.08)";
            }}
          >
            <span style={{ fontSize: "2.5rem", color: "rgba(255,77,149,0.58)", lineHeight: 1 }}>+</span>
            <span style={{ fontSize: "0.68rem", color: "var(--fg-muted)", fontWeight: 700, letterSpacing: "0.03em" }}>New Entry</span>
          </button>

          {/* ── Diary notes ───────────────────────────────── */}
          {entries.map((entry, i) => {
            const preview = entry.content.slice(0, 72).trim() + (entry.content.length > 72 ? "..." : "");
            const tilt    = TILTS[i % TILTS.length];
            const color   = NOTE_COLORS[i % NOTE_COLORS.length];
            const date    = new Date(entry.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric" });

            return (
              <button
                key={entry.id}
                onClick={() => router.push(`/diary/${entry.id}`)}
                style={{
                  aspectRatio: "1",
                  background: color,
                  border: "1px solid rgba(255,160,200,0.35)",
                  borderRadius: "10px",
                  padding: "0.9rem 0.85rem 0.65rem",
                  cursor: "pointer",
                  transform: `rotate(${tilt}deg)`,
                  boxShadow: "3px 4px 14px rgba(200,50,100,0.13), inset 0 1px 0 rgba(255,255,255,0.72)",
                  textAlign: "left",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  transition: "transform 0.22s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s ease",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "rotate(0deg) translateY(-6px) scale(1.05)";
                  e.currentTarget.style.boxShadow = "6px 12px 26px rgba(200,50,100,0.22)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = `rotate(${tilt}deg)`;
                  e.currentTarget.style.boxShadow = "3px 4px 14px rgba(200,50,100,0.13), inset 0 1px 0 rgba(255,255,255,0.72)";
                }}
              >
                <p style={{
                  margin: 0,
                  fontSize: "0.74rem",
                  color: "var(--fg-primary)",
                  lineHeight: 1.55,
                  fontWeight: 500,
                  flex: 1,
                  overflow: "hidden",
                  wordBreak: "break-word",
                }}>
                  {preview || "(empty)"}
                </p>
                <span style={{ fontSize: "0.61rem", color: "var(--fg-muted)", fontWeight: 700, marginTop: "0.4rem", display: "block" }}>
                  {date}
                </span>
              </button>
            );
          })}
        </div>

        {/* ── Empty state ─────────────────────────────────── */}
        {entries.length === 0 && (
          <div style={{ textAlign: "center", padding: "2rem 1rem", animation: "fadeUp 0.6s ease both" }}>
            <div style={{ marginBottom: "0.75rem", display: "inline-block", animation: "bob 3s ease-in-out infinite" }}>
              <CatSitting size={90} />
            </div>
            <p style={{ color: "var(--fg-muted)", fontSize: "0.9rem", margin: 0, lineHeight: 1.6 }}>
              No entries yet.<br />Tap <strong style={{ color: "var(--accent)" }}>+</strong> to write your first one 🐾
            </p>
          </div>
        )}
      </div>

      <Nav />
    </>
  );
}
