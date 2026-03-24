import Nav from "@/components/Nav";
import CatSitting from "@/components/cats/CatSitting";
import CatPlaying from "@/components/cats/CatPlaying";
import CatNapping from "@/components/cats/CatNapping";
import Link from "next/link";

/* ── Sparkle decorations ──────────────────────────────────── */
function Sparkles() {
  const items = [
    { x: "8%",  y: "14%", size: 16, delay: 0 },
    { x: "88%", y: "18%", size: 12, delay: 0.9 },
    { x: "4%",  y: "70%", size: 10, delay: 1.6 },
    { x: "92%", y: "65%", size: 14, delay: 0.5 },
    { x: "50%", y: "8%",  size: 10, delay: 1.2 },
    { x: "78%", y: "82%", size: 12, delay: 0.3 },
    { x: "18%", y: "86%", size: 10, delay: 1.8 },
  ];
  return (
    <>
      {items.map((s, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: s.x,
            top: s.y,
            fontSize: s.size,
            color: "rgba(255,77,149,0.55)",
            animation: `sparkle 2.8s ease-in-out infinite ${s.delay}s`,
            pointerEvents: "none",
            userSelect: "none",
          }}
        >
          ✦
        </span>
      ))}
    </>
  );
}

/* ── Scroll hint arrow ────────────────────────────────────── */
function ScrollHint({ label = "Scroll down" }: { label?: string }) {
  return (
    <div className="scroll-hint">
      <span style={{ letterSpacing: "0.06em", fontWeight: 500 }}>{label}</span>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M7 2 L7 12 M3 8 L7 12 L11 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════
   Welcome Page
   ══════════════════════════════════════════════════════════════ */
export default function WelcomePage() {
  return (
    <>
      <div className="snap-container">

        {/* ── Section 1: The Welcome screen ────────────── */}
        <section className="snap-section" style={{ paddingBottom: "6rem" }}>
          <Sparkles />

          {/* ambient glow blobs */}
          <div style={{
            position: "absolute", top: "25%", left: "50%", transform: "translate(-50%,-50%)",
            width: 420, height: 420,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(255,105,180,0.18) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          {/* Cat + headline row */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "1.5rem",
            position: "relative",
            zIndex: 1,
          }}>
            {/* Cat sitting above the text */}
            <div style={{ animation: "floatCat 4s ease-in-out infinite" }}>
              <CatSitting size={140} />
            </div>

            {/* macOS-style Welcome */}
            <h1 className="welcome-headline">Welcome</h1>

            {/* Sub-copy */}
            <p style={{
              margin: 0,
              fontSize: "clamp(0.95rem, 2.5vw, 1.15rem)",
              color: "var(--fg-secondary)",
              textAlign: "center",
              maxWidth: 380,
              lineHeight: 1.65,
              fontWeight: 400,
              animation: "fadeUp 1.2s 0.7s cubic-bezier(0.22,1,0.36,1) both",
            }}>
              Your cozy little corner of the internet.
              <br />A space just for <em style={{ color: "var(--accent)", fontStyle: "normal", fontWeight: 600 }}>you</em>.
            </p>
          </div>

          <ScrollHint />
        </section>

        {/* ── Section 2: What is this? ──────────────────── */}
        <section className="snap-section">
          <Sparkles />

          <div style={{
            position: "absolute", bottom: "20%", right: "5%",
            animation: "bob 3.5s ease-in-out infinite",
            zIndex: 0, opacity: 0.7,
          }}>
            <CatPlaying size={100} />
          </div>

          <div style={{
            position: "relative", zIndex: 1, textAlign: "center", maxWidth: 480,
          }}>
            {/* glass pill */}
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              padding: "0.35rem 1rem",
              borderRadius: "2rem",
              background: "var(--accent-soft)",
              border: "1px solid rgba(255,77,149,0.3)",
              marginBottom: "1.5rem",
              fontSize: "0.78rem",
              fontWeight: 700,
              color: "var(--accent)",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}>
              <span>🐾</span> A self-care companion
            </div>

            <h2 style={{
              margin: "0 0 1.25rem",
              fontSize: "clamp(2rem, 6vw, 3rem)",
              fontWeight: 300,
              letterSpacing: "-0.03em",
              color: "var(--fg-primary)",
              lineHeight: 1.15,
              animation: "fadeUp 0.8s ease both",
            }}>
              Small check-ins.<br />
              <span style={{ color: "var(--accent)", fontWeight: 500 }}>Big difference.</span>
            </h2>

            <p style={{
              margin: "0 auto 2rem",
              fontSize: "1rem",
              color: "var(--fg-secondary)",
              lineHeight: 1.7,
              maxWidth: 360,
            }}>
              Every day, take a moment to check in with yourself.
              Drink water. Move your body. Rest your mind.
              Your cat companions are here to cheer you on 🐱
            </p>

            <Link
              href="/activities"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.75rem 2rem",
                borderRadius: "1.5rem",
                background: "linear-gradient(135deg, #ff4d95, #ff80b3)",
                color: "white",
                fontWeight: 700,
                fontSize: "0.95rem",
                textDecoration: "none",
                boxShadow: "0 6px 24px rgba(255,77,149,0.40)",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              className="hover-lift"
            >
              Start your day <span>→</span>
            </Link>
          </div>

          <ScrollHint label="Keep scrolling" />
        </section>

        {/* ── Section 3: Diary intro ────────────────────── */}
        <section className="snap-section">
          <Sparkles />

          <div style={{
            position: "absolute", bottom: "18%", left: "4%",
            animation: "bob 4s ease-in-out infinite 0.8s",
            zIndex: 0, opacity: 0.65,
          }}>
            <CatNapping size={120} />
          </div>

          <div style={{
            position: "relative", zIndex: 1, textAlign: "center", maxWidth: 480,
          }}>
            {/* pill */}
            <div style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.45rem",
              padding: "0.35rem 1rem",
              borderRadius: "2rem",
              background: "var(--accent-soft)",
              border: "1px solid rgba(255,77,149,0.3)",
              marginBottom: "1.5rem",
              fontSize: "0.78rem",
              fontWeight: 700,
              color: "var(--accent)",
              letterSpacing: "0.04em",
              textTransform: "uppercase" as const,
            }}>
              <span>📓</span> Your private diary
            </div>

            <h2 style={{
              margin: "0 0 1.25rem",
              fontSize: "clamp(2rem, 6vw, 3rem)",
              fontWeight: 300,
              letterSpacing: "-0.03em",
              color: "var(--fg-primary)",
              lineHeight: 1.15,
            }}>
              Write it down.<br />
              <span style={{ color: "var(--accent)", fontWeight: 500 }}>Let it out.</span>
            </h2>

            <p style={{
              margin: "0 auto 2rem",
              fontSize: "1rem",
              color: "var(--fg-secondary)",
              lineHeight: 1.7,
              maxWidth: 360,
            }}>
              Your diary lives here — a cozy stack of little pink notes, each one a
              moment you chose to remember. Write freely. Edit anytime.
              Your words, your space 🐾
            </p>

            <Link
              href="/diary"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.75rem 2rem",
                borderRadius: "1.5rem",
                background: "linear-gradient(135deg, #ff4d95, #ff80b3)",
                color: "white",
                fontWeight: 700,
                fontSize: "0.95rem",
                textDecoration: "none",
                boxShadow: "0 6px 24px rgba(255,77,149,0.40)",
              }}
            >
              Open my diary <span>→</span>
            </Link>
          </div>
        </section>

      </div>

      <Nav />
    </>
  );
}
