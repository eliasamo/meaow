"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import CatSitting from "@/components/cats/CatSitting";
import Nav from "@/components/Nav";
import { Suspense } from "react";

type Mode = "login" | "signup";

function LoginForm() {
  const [mode, setMode] = useState<Mode>("login");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading, refreshUser } = useAuth();

  useEffect(() => {
    if (!loading && user) {
      router.replace(searchParams.get("from") ?? "/diary");
    }
  }, [user, loading, router, searchParams]);

  const switchMode = (newMode: Mode) => {
    setMode(newMode);
    setError("");
    setUsername("");
    setEmail("");
    setPassword("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/signup";
      const body =
        mode === "login"
          ? { email, password }
          : { username, email, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Something went wrong 🐾");
        return;
      }

      await refreshUser();
      router.push(searchParams.get("from") ?? "/diary");
    } catch {
      setError("Network error — please try again");
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.75rem 1rem",
    borderRadius: "1rem",
    border: "1.5px solid var(--glass-border)",
    background: "rgba(255,240,246,0.55)",
    outline: "none",
    fontSize: "0.95rem",
    color: "var(--fg-primary)",
    fontFamily: "inherit",
    caretColor: "var(--accent)",
    transition: "border-color 0.2s ease",
    boxSizing: "border-box",
  };

  return (
    <>
      <div
        style={{
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "2rem 1.25rem",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Floating cat */}
        <div style={{ animation: "floatCat 4s ease-in-out infinite", marginBottom: "1.25rem" }}>
          <CatSitting size={110} />
        </div>

        {/* Title */}
        <h1
          style={{
            margin: "0 0 1.5rem",
            fontSize: "clamp(1.6rem, 6vw, 2.2rem)",
            fontWeight: 200,
            letterSpacing: "-0.04em",
            background: "linear-gradient(135deg, #ff4d95, #c2006a)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textAlign: "center",
          }}
        >
          Meaow
        </h1>

        {/* Glass card */}
        <div
          className="glass"
          style={{
            width: "100%",
            maxWidth: 400,
            borderRadius: "1.75rem",
            padding: "2rem 1.75rem",
          }}
        >
          {/* Toggle tabs */}
          <div
            style={{
              display: "flex",
              gap: "0.4rem",
              marginBottom: "1.5rem",
              background: "rgba(255,200,220,0.25)",
              borderRadius: "1rem",
              padding: "0.25rem",
            }}
          >
            {(["login", "signup"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => switchMode(m)}
                style={{
                  flex: 1,
                  padding: "0.55rem",
                  borderRadius: "0.75rem",
                  border: "none",
                  cursor: "pointer",
                  fontWeight: 700,
                  fontSize: "0.88rem",
                  transition: "all 0.2s ease",
                  background:
                    mode === m
                      ? "linear-gradient(135deg, #ff4d95, #ff80b3)"
                      : "transparent",
                  color: mode === m ? "white" : "var(--fg-secondary)",
                  boxShadow:
                    mode === m ? "0 4px 14px rgba(255,77,149,0.35)" : "none",
                  fontFamily: "inherit",
                }}
              >
                {m === "login" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}
          >
            {mode === "signup" && (
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                style={inputStyle}
              />
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={inputStyle}
            />
            <input
              type="password"
              placeholder="Password (min 8 chars)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              style={inputStyle}
            />

            {error && (
              <p
                style={{
                  color: "#d63061",
                  fontSize: "0.82rem",
                  margin: 0,
                  textAlign: "center",
                  fontWeight: 500,
                }}
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              style={{
                padding: "0.78rem",
                borderRadius: "1.5rem",
                border: "none",
                cursor: submitting ? "not-allowed" : "pointer",
                background: "linear-gradient(135deg, #ff4d95, #ff80b3)",
                color: "white",
                fontWeight: 700,
                fontSize: "0.95rem",
                fontFamily: "inherit",
                boxShadow: "0 6px 20px rgba(255,77,149,0.38)",
                opacity: submitting ? 0.7 : 1,
                transition: "all 0.2s ease",
                marginTop: "0.25rem",
              }}
            >
              {submitting
                ? "..."
                : mode === "login"
                ? "Sign In 🐾"
                : "Create Account 🐾"}
            </button>
          </form>

          {/* Subtitle */}
          <p
            style={{
              textAlign: "center",
              margin: "1.25rem 0 0",
              fontSize: "0.75rem",
              color: "var(--fg-muted)",
            }}
          >
            {mode === "login"
              ? "Don't have an account? "
              : "Already have an account? "}
            <button
              onClick={() => switchMode(mode === "login" ? "signup" : "login")}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--accent)",
                fontWeight: 700,
                fontSize: "0.75rem",
                fontFamily: "inherit",
                padding: 0,
              }}
            >
              {mode === "login" ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>

      <Nav />
    </>
  );
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
