"use client";

import { use, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Nav from "@/components/Nav";
import { getDiaryEntry, updateDiaryEntry, deleteDiaryEntry, DiaryEntry } from "@/lib/diary";
import { useAuth } from "@/contexts/AuthContext";

export default function DiaryEntryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id }    = use(params);
  const router    = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [entry,   setEntry]   = useState<DiaryEntry | null>(null);
  const [content, setContent] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) { router.replace("/login?from=/diary"); return; }
    if (!authLoading && user) {
      getDiaryEntry(Number(id)).then((found) => {
        if (found) {
          setEntry(found);
          setContent(found.content);
        } else {
          router.replace("/diary");
        }
      });
    }
  }, [id, router, authLoading, user]);

  const handleSave = async () => {
    if (!entry || !content.trim() || saving) return;
    setSaving(true);
    const ok = await updateDiaryEntry(entry.id, content.trim());
    if (ok) {
      router.push("/diary");
    } else {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!entry) return;
    await deleteDiaryEntry(entry.id);
    router.push("/diary");
  };

  if (!entry) return null;

  const date = new Date(entry.createdAt).toLocaleDateString("en-US", {
    weekday: "long", month: "long", day: "numeric", year: "numeric",
  });

  const canSave = content.trim() && !saving;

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
            onClick={handleSave}
            disabled={!canSave}
            style={{
              padding: "0.5rem 1.35rem",
              borderRadius: "1.5rem",
              background: canSave
                ? "linear-gradient(135deg, #ff4d95, #ff80b3)"
                : "rgba(255,200,215,0.42)",
              color: canSave ? "white" : "rgba(150,80,100,0.45)",
              border: "none",
              cursor: canSave ? "pointer" : "not-allowed",
              fontWeight: 700,
              fontSize: "0.88rem",
              boxShadow: canSave ? "0 4px 14px rgba(255,77,149,0.38)" : "none",
              transition: "all 0.2s ease",
            }}
          >
            {saving ? "..." : "Save ✓"}
          </button>
        </div>

        {/* ── Writing area ─────────────────────────────────── */}
        <div style={{ padding: "1.5rem 1.25rem", maxWidth: 600, margin: "0 auto" }}>
          <div
            className="glass"
            style={{
              borderRadius: "1.5rem",
              padding: "1.5rem 1.5rem 1rem",
              minHeight: "calc(100dvh - 260px)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <p style={{
              margin: "0 0 1rem",
              fontSize: "0.7rem",
              color: "var(--fg-muted)",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}>
              {date}
            </p>

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              autoFocus
              style={{
                flex: 1,
                width: "100%",
                minHeight: 280,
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

            <p style={{
              margin: "0.5rem 0 0",
              fontSize: "0.7rem",
              color: "var(--fg-muted)",
              textAlign: "right",
            }}>
              {content.length} characters
            </p>
          </div>

          {/* ── Delete button ────────────────────────────── */}
          <div style={{ textAlign: "center", marginTop: "1.5rem", animation: "fadeUp 0.5s ease both" }}>
            {!confirmDelete ? (
              <button
                onClick={() => setConfirmDelete(true)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "rgba(180,60,90,0.55)",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.3rem",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(180,60,90,0.85)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(180,60,90,0.55)")}
              >
                🗑 Delete this entry
              </button>
            ) : (
              <div style={{ display: "flex", gap: "0.7rem", justifyContent: "center", animation: "fadeUp 0.3s ease both" }}>
                <button
                  onClick={handleDelete}
                  style={{
                    padding: "0.45rem 1.2rem",
                    borderRadius: "1rem",
                    background: "rgba(220,50,80,0.10)",
                    border: "1.5px solid rgba(200,50,75,0.30)",
                    color: "rgb(170,40,65)",
                    fontWeight: 700,
                    fontSize: "0.82rem",
                    cursor: "pointer",
                    transition: "background 0.2s ease",
                  }}
                >
                  Delete 🗑
                </button>
                <button
                  onClick={() => setConfirmDelete(false)}
                  style={{
                    padding: "0.45rem 1.2rem",
                    borderRadius: "1rem",
                    background: "rgba(255,200,215,0.35)",
                    border: "1.5px solid rgba(255,160,200,0.32)",
                    color: "var(--fg-secondary)",
                    fontWeight: 700,
                    fontSize: "0.82rem",
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
      <Nav />
    </>
  );
}
