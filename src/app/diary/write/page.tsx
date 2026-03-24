"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Nav from "@/components/Nav";
import { createDiaryEntry } from "@/lib/diary";
import { useAuth } from "@/contexts/AuthContext";

export default function DiaryWritePage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) router.replace("/login?from=/diary/write");
  }, [authLoading, user, router]);

  const handlePost = async () => {
    if (!content.trim() || saving) return;
    setSaving(true);
    const entry = await createDiaryEntry(content.trim());
    if (entry) {
      router.push("/diary");
    } else {
      setSaving(false);
    }
  };

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric",
  });

  const canPost = content.trim() && !saving;

  return (
    <>
      <div style={{ minHeight: "100dvh", position: "relative", zIndex: 1, paddingBottom: "7rem" }}>

        {/* ── Top bar ─────────────────────────────────────── */}
        <div style={{
          position: "sticky", top: 0, zIndex: 10,
          padding: "0.9rem 1.25rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "rgba(255,240,246,0.75)",
          backdropFilter: "blur(20px) saturate(180%)",
          WebkitBackdropFilter: "blur(20px) saturate(180%)",
          borderBottom: "1px solid rgba(255,160,200,0.28)",
        }}>
          <button
            onClick={() => router.push("/diary")}
            style={{
              background: "none", border: "none", cursor: "pointer",
              color: "var(--fg-secondary)", fontSize: "0.88rem", fontWeight: 600,
              display: "flex", alignItems: "center", gap: "0.3rem", padding: "0.25rem 0",
            }}
          >
            ← Diary
          </button>

          <button
            onClick={handlePost}
            disabled={!canPost}
            style={{
              padding: "0.5rem 1.35rem",
              borderRadius: "1.5rem",
              background: canPost
                ? "linear-gradient(135deg, #ff4d95, #ff80b3)"
                : "rgba(255,200,215,0.42)",
              color: canPost ? "white" : "rgba(150,80,100,0.45)",
              border: "none",
              cursor: canPost ? "pointer" : "not-allowed",
              fontWeight: 700,
              fontSize: "0.88rem",
              boxShadow: canPost ? "0 4px 14px rgba(255,77,149,0.38)" : "none",
              transition: "all 0.2s ease",
            }}
          >
            {saving ? "..." : "Done ✓"}
          </button>
        </div>

        {/* ── Writing area ─────────────────────────────────── */}
        <div style={{ padding: "1.5rem 1.25rem", maxWidth: 600, margin: "0 auto" }}>
          <div
            className="glass"
            style={{
              borderRadius: "1.5rem",
              padding: "1.5rem 1.5rem 1rem",
              minHeight: "calc(100dvh - 180px)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Date label */}
            <p style={{
              margin: "0 0 1rem",
              fontSize: "0.7rem",
              color: "var(--fg-muted)",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}>
              {today}
            </p>

            {/* Textarea */}
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What's on your mind today? 🐾"
              autoFocus
              style={{
                flex: 1,
                width: "100%",
                minHeight: 320,
                background: "none",
                border: "none",
                outline: "none",
                resize: "none",
                fontSize: "1rem",
                lineHeight: 1.85,
                color: "var(--fg-primary)",
                fontFamily: "inherit",
                caretColor: "var(--accent)",
              }}
            />

            {/* Char count */}
            <p style={{
              margin: "0.5rem 0 0",
              fontSize: "0.7rem",
              color: "var(--fg-muted)",
              textAlign: "right",
            }}>
              {content.length} characters
            </p>
          </div>
        </div>

      </div>
      <Nav />
    </>
  );
}
