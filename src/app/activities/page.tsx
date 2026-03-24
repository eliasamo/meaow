"use client";

import ActivityCard from "@/components/ActivityCard";
import Nav from "@/components/Nav";
import CatSitting from "@/components/cats/CatSitting";
import CatPlaying from "@/components/cats/CatPlaying";
import CatPeeking from "@/components/cats/CatPeeking";
import CatNapping from "@/components/cats/CatNapping";
import CatHoldingTicket from "@/components/cats/CatHoldingTicket";

const activities = [
  {
    question: "Did you drink enough water today?",
    emoji: "💧",
    cat: <CatPeeking size={88} />,
    catPosition: "top" as const,
    yesMessage: "✨ Staying hydrated — you're glowing! 💧",
  },
  {
    question: "Did you move your body today?",
    emoji: "🏃",
    cat: <CatPlaying size={88} />,
    catPosition: "right" as const,
    yesMessage: "✨ Look at you go! So proud 🏃",
  },
  {
    question: "Did you spend time on yourself today?",
    emoji: "🌸",
    cat: <CatHoldingTicket size={88} label="me" />,
    catPosition: "right" as const,
    yesMessage: "✨ You deserve all the love! 💖",
  },
  {
    question: "Did you eat something nourishing today?",
    emoji: "🍱",
    cat: <CatSitting size={80} />,
    catPosition: "left" as const,
    yesMessage: "✨ Fuel for a wonderful day! 🍱",
  },
  {
    question: "Did you take a break from screens?",
    emoji: "🌿",
    cat: <CatNapping size={110} />,
    catPosition: "top" as const,
    yesMessage: "✨ Your eyes and mind thank you 🌿",
  },
  {
    question: "Did you connect with someone you care about?",
    emoji: "💌",
    cat: <CatHoldingTicket size={88} label="♡" />,
    catPosition: "left" as const,
    yesMessage: "✨ Connection makes everything warmer 💌",
  },
  {
    question: "Did you get enough sleep last night?",
    emoji: "🌙",
    cat: <CatNapping size={110} />,
    catPosition: "top" as const,
    yesMessage: "✨ Rest is a superpower 🌙",
  },
  {
    question: "Did you do something that made you happy?",
    emoji: "✨",
    cat: <CatPlaying size={88} />,
    catPosition: "left" as const,
    yesMessage: "✨ Happiness looks so good on you! 🌟",
  },
];

export default function ActivitiesPage() {
  return (
    <>
      <div
        style={{
          minHeight: "100dvh",
          position: "relative",
          zIndex: 1,
          paddingBottom: "7rem",
        }}
      >
        {/* ── Header ───────────────────────────────────── */}
        <div
          style={{
            position: "sticky",
            top: 0,
            zIndex: 10,
            padding: "1.2rem 1.5rem 1rem",
            background: "rgba(255, 240, 246, 0.72)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            borderBottom: "1px solid rgba(255,160,200,0.30)",
            textAlign: "center",
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: "clamp(1.5rem, 5vw, 2.2rem)",
              fontWeight: 300,
              letterSpacing: "-0.03em",
              background: "linear-gradient(135deg, #ff4d95, #c2006a)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Daily Check-in
          </h1>
          <p
            style={{
              margin: "0.25rem 0 0",
              fontSize: "0.82rem",
              color: "var(--fg-muted)",
              fontWeight: 500,
            }}
          >
            How are you taking care of yourself today? 🐾
          </p>
        </div>

        {/* ── Activity cards list ───────────────────────── */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            padding: "2rem 1.25rem",
            maxWidth: 560,
            margin: "0 auto",
          }}
        >
          {activities.map((a, i) => (
            <ActivityCard
              key={i}
              question={a.question}
              emoji={a.emoji}
              catElement={a.cat}
              catPosition={a.catPosition}
              delay={i * 80}
              yesMessage={a.yesMessage}
            />
          ))}

          {/* ── Bottom encouragement ─────────────────────── */}
          <div
            style={{
              textAlign: "center",
              padding: "1.5rem 0 0.5rem",
              animation: "fadeUp 0.8s ease both",
            }}
          >
            <p
              style={{
                fontSize: "0.9rem",
                color: "var(--fg-muted)",
                lineHeight: 1.65,
                fontWeight: 400,
              }}
            >
              You&apos;re doing great. Every small step counts. 💕
            </p>
          </div>
        </div>
      </div>

      <Nav />
    </>
  );
}
