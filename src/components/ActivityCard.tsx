"use client";

import { useState, useEffect, useRef } from "react";

/* ── Tiny cat paw SVG ─────────────────────────────────────── */
function CatPaw() {
  return (
    <svg width="54" height="54" viewBox="0 0 54 54" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* toe beans */}
      <circle cx="14" cy="16" r="6.5"  fill="#ffc8da" stroke="#7a2040" strokeWidth="2.2" paintOrder="stroke fill" />
      <circle cx="27" cy="11" r="7"    fill="#ffc8da" stroke="#7a2040" strokeWidth="2.2" paintOrder="stroke fill" />
      <circle cx="40" cy="16" r="6.5"  fill="#ffc8da" stroke="#7a2040" strokeWidth="2.2" paintOrder="stroke fill" />
      {/* main pad */}
      <ellipse cx="27" cy="35" rx="16" ry="14" fill="#ffc8da" stroke="#7a2040" strokeWidth="2.5" paintOrder="stroke fill" />
      {/* small inner pad */}
      <ellipse cx="27" cy="37" rx="8" ry="6.5" fill="rgba(255,144,180,0.55)" />
      {/* knuckle lines */}
      <path d="M18 26 Q21 28 24 26" stroke="#7a2040" strokeWidth="1.2" fill="none" opacity="0.4" />
      <path d="M30 26 Q33 28 36 26" stroke="#7a2040" strokeWidth="1.2" fill="none" opacity="0.4" />
    </svg>
  );
}

/* ── ActivityCard ─────────────────────────────────────────── */
interface ActivityCardProps {
  question: string;
  emoji: string;
  catElement: React.ReactNode;
  catPosition?: "top" | "left" | "right";
  delay?: number;
  yesMessage?: string;
}

export default function ActivityCard({
  question,
  emoji,
  catElement,
  catPosition = "right",
  delay = 0,
  yesMessage = "✨ That's wonderful!",
}: ActivityCardProps) {
  const [answer, setAnswer]   = useState<"yes" | "no" | null>(null);
  const [visible, setVisible] = useState(false);
  const [noHit,   setNoHit]   = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Staggered entrance
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const handleNo = () => {
    const next = answer === "no" ? null : "no";
    setAnswer(next);
    if (next === "no") {
      setNoHit(true);
      setTimeout(() => setNoHit(false), 1400);
    }
  };

  return (
    <div
      ref={ref}
      style={{
        opacity:   visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.55s cubic-bezier(0.22,1,0.36,1) ${delay}ms, transform 0.55s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
        position: "relative",
        width: "100%",
        maxWidth: "480px",
        margin:   "0 auto",
      }}
    >
      {/* Cat on top */}
      {catPosition === "top" && (
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "-12px", zIndex: 2, position: "relative" }}>
          {catElement}
        </div>
      )}

      {/* Glass card — shakes on No */}
      <div
        className="activity-card glass-strong"
        style={{
          display: "flex",
          flexDirection: catPosition === "left" || catPosition === "right" ? "row" : "column",
          alignItems: "center",
          gap: "1rem",
          animation: noHit ? "cardShake 0.52s ease both" : undefined,
          position: "relative",
          overflow: "visible",
        }}
      >
        {/* Cat on left */}
        {catPosition === "left" && (
          <div style={{ flexShrink: 0, marginLeft: "-0.5rem" }}>{catElement}</div>
        )}

        {/* Card content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.85rem" }}>
            <span style={{ fontSize: "1.4rem" }}>{emoji}</span>
            <p style={{ margin: 0, fontSize: "1.05rem", fontWeight: 600, color: "var(--fg-primary)", lineHeight: 1.4 }}>
              {question}
            </p>
          </div>

          {/* Yes / No */}
          <div style={{ display: "flex", gap: "0.65rem" }}>
            <button
              className={`answer-btn yes ${answer === "yes" ? "selected" : ""}`}
              onClick={() => setAnswer(answer === "yes" ? null : "yes")}
              style={{ flex: 1 }}
            >
              <span>✓</span> Yes
            </button>
            <button
              className={`answer-btn no ${answer === "no" ? "selected" : ""}`}
              onClick={handleNo}
              style={{ flex: 1, position: "relative" }}
            >
              <span>✕</span> No
            </button>
          </div>

          {/* Feedback message */}
          {answer && (
            <p style={{
              margin: "0.6rem 0 0",
              fontSize: "0.78rem",
              color: answer === "yes" ? "var(--accent)" : "var(--fg-muted)",
              animation: "fadeUp 0.4s ease both",
              fontWeight: 500,
            }}>
              {answer === "yes" ? yesMessage : "💕 There's always tomorrow~"}
            </p>
          )}
        </div>

        {/* Cat on right */}
        {catPosition === "right" && (
          <div style={{ flexShrink: 0, marginRight: "-0.5rem" }}>{catElement}</div>
        )}

        {/* Cat paw swat — slides in from right when No is clicked */}
        {noHit && (
          <div
            style={{
              position: "absolute",
              right: "4px",
              bottom: "28%",
              zIndex: 30,
              pointerEvents: "none",
              animation: "pawSwipe 1.35s cubic-bezier(0.22, 1, 0.36, 1) both",
            }}
          >
            <CatPaw />
          </div>
        )}
      </div>
    </div>
  );
}
