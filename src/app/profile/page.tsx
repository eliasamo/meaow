"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import Nav from "@/components/Nav";
import CatSitting from "@/components/cats/CatSitting";

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading: authLoading, logout, refreshUser } = useAuth();

  // Username section
  const [username, setUsername] = useState("");
  const [usernameSaving, setUsernameSaving] = useState(false);
  const [usernameMsg, setUsernameMsg] = useState("");
  const [usernameError, setUsernameError] = useState("");

  // Password section
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordMsg, setPasswordMsg] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // Delete section
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace("/login?from=/profile");
      return;
    }
    if (user) setUsername(user.username);
  }, [authLoading, user, router]);

  const handleSaveUsername = async (e: React.FormEvent) => {
    e.preventDefault();
    setUsernameMsg("");
    setUsernameError("");
    if (!username.trim() || username.trim() === user?.username) return;
    setUsernameSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setUsernameError(data.error ?? "Something went wrong");
      } else {
        await refreshUser();
        setUsernameMsg("Username updated!");
      }
    } catch {
      setUsernameError("Network error");
    } finally {
      setUsernameSaving(false);
    }
  };

  const handleSavePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMsg("");
    setPasswordError("");
    if (!currentPassword || !newPassword) return;
    setPasswordSaving(true);
    try {
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setPasswordError(data.error ?? "Something went wrong");
      } else {
        setPasswordMsg("Password updated!");
        setCurrentPassword("");
        setNewPassword("");
      }
    } catch {
      setPasswordError("Network error");
    } finally {
      setPasswordSaving(false);
    }
  };

  const handleDeleteAccount = async () => {
    setDeleteError("");
    if (!deletePassword) { setDeleteError("Please enter your password"); return; }
    setDeleting(true);
    try {
      const res = await fetch("/api/profile", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: deletePassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setDeleteError(data.error ?? "Something went wrong");
      } else {
        await logout();
        router.replace("/");
      }
    } catch {
      setDeleteError("Network error");
    } finally {
      setDeleting(false);
    }
  };

  if (authLoading || !user) return null;

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "0.72rem 1rem",
    borderRadius: "1rem",
    border: "1.5px solid var(--glass-border)",
    background: "rgba(255,240,246,0.55)",
    outline: "none",
    fontSize: "0.93rem",
    color: "var(--fg-primary)",
    fontFamily: "inherit",
    caretColor: "var(--accent)",
    transition: "border-color 0.2s ease",
    boxSizing: "border-box",
  };

  const sectionStyle: React.CSSProperties = {
    marginBottom: "2rem",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.72rem",
    fontWeight: 700,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: "var(--fg-muted)",
    marginBottom: "0.5rem",
  };

  const successStyle: React.CSSProperties = {
    fontSize: "0.8rem",
    color: "#2d8a4e",
    textAlign: "center",
    fontWeight: 600,
    marginTop: "0.5rem",
  };

  const errorStyle: React.CSSProperties = {
    fontSize: "0.8rem",
    color: "#d63061",
    textAlign: "center",
    fontWeight: 500,
    marginTop: "0.5rem",
  };

  const saveBtn = (disabled: boolean, saving: boolean, label = "Save changes"): React.CSSProperties => ({
    width: "100%",
    padding: "0.72rem",
    borderRadius: "1.5rem",
    border: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    background: disabled
      ? "rgba(255,200,215,0.42)"
      : "linear-gradient(135deg, #ff4d95, #ff80b3)",
    color: disabled ? "rgba(150,80,100,0.45)" : "white",
    fontWeight: 700,
    fontSize: "0.9rem",
    fontFamily: "inherit",
    opacity: saving ? 0.7 : 1,
    boxShadow: disabled ? "none" : "0 4px 14px rgba(255,77,149,0.32)",
    transition: "all 0.2s ease",
    marginTop: "0.75rem",
  });

  return (
    <>
      <div style={{ minHeight: "100dvh", position: "relative", zIndex: 1, paddingBottom: "7rem" }}>

        {/* ── Sticky header ──────────────────────────────── */}
        <div style={{
          position: "sticky", top: 0, zIndex: 10,
          padding: "1rem 1.5rem",
          background: "rgba(255,240,246,0.75)",
          backdropFilter: "blur(20px) saturate(180%)",
          WebkitBackdropFilter: "blur(20px) saturate(180%)",
          borderBottom: "1px solid rgba(255,160,200,0.28)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>
          <h1 style={{
            margin: 0,
            fontSize: "clamp(1.3rem, 4vw, 1.9rem)",
            fontWeight: 300,
            letterSpacing: "-0.03em",
            background: "linear-gradient(135deg, #ff4d95, #c2006a)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}>
            Profile
          </h1>
          {/* Logout button */}
          <button
            onClick={logout}
            style={{
              background: "rgba(255,200,215,0.4)",
              border: "1.5px solid rgba(255,160,200,0.35)",
              borderRadius: "1rem",
              padding: "0.45rem 1rem",
              cursor: "pointer",
              fontSize: "0.82rem",
              fontWeight: 700,
              color: "var(--fg-secondary)",
              fontFamily: "inherit",
              transition: "background 0.2s ease",
            }}
          >
            Sign out
          </button>
        </div>

        <div style={{ padding: "1.75rem 1.25rem", maxWidth: 480, margin: "0 auto" }}>

          {/* Cat + greeting */}
          <div style={{ textAlign: "center", marginBottom: "2rem" }}>
            <div style={{ display: "inline-block", animation: "floatCat 4s ease-in-out infinite" }}>
              <CatSitting size={90} />
            </div>
            <p style={{
              margin: "0.75rem 0 0",
              fontSize: "1rem",
              fontWeight: 300,
              color: "var(--fg-secondary)",
              letterSpacing: "-0.01em",
            }}>
              Hey, <strong style={{ fontWeight: 700, color: "var(--accent)" }}>{user.username}</strong> 🐾
            </p>
          </div>

          {/* ── Change username ──────────────────────────── */}
          <div className="glass" style={{ borderRadius: "1.5rem", padding: "1.5rem", ...sectionStyle }}>
            <p style={{ margin: "0 0 1rem", fontSize: "0.85rem", fontWeight: 700, color: "var(--fg-primary)" }}>
              Change Username
            </p>
            <form onSubmit={handleSaveUsername} style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <div>
                <label style={labelStyle}>New username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => { setUsername(e.target.value); setUsernameMsg(""); setUsernameError(""); }}
                  style={inputStyle}
                  required
                />
              </div>
              {usernameError && <p style={errorStyle}>{usernameError}</p>}
              {usernameMsg && <p style={successStyle}>{usernameMsg}</p>}
              <button
                type="submit"
                disabled={!username.trim() || username.trim() === user.username || usernameSaving}
                style={saveBtn(!username.trim() || username.trim() === user.username || usernameSaving, usernameSaving)}
              >
                {usernameSaving ? "..." : "Save username"}
              </button>
            </form>
          </div>

          {/* ── Change password ──────────────────────────── */}
          <div className="glass" style={{ borderRadius: "1.5rem", padding: "1.5rem", ...sectionStyle }}>
            <p style={{ margin: "0 0 1rem", fontSize: "0.85rem", fontWeight: 700, color: "var(--fg-primary)" }}>
              Change Password
            </p>
            <form onSubmit={handleSavePassword} style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              <div>
                <label style={labelStyle}>Current password</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => { setCurrentPassword(e.target.value); setPasswordMsg(""); setPasswordError(""); }}
                  style={inputStyle}
                  placeholder="Enter current password"
                />
              </div>
              <div>
                <label style={labelStyle}>New password (min 8 chars)</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => { setNewPassword(e.target.value); setPasswordMsg(""); setPasswordError(""); }}
                  style={inputStyle}
                  placeholder="Enter new password"
                  minLength={8}
                />
              </div>
              {passwordError && <p style={errorStyle}>{passwordError}</p>}
              {passwordMsg && <p style={successStyle}>{passwordMsg}</p>}
              <button
                type="submit"
                disabled={!currentPassword || !newPassword || newPassword.length < 8 || passwordSaving}
                style={saveBtn(!currentPassword || !newPassword || newPassword.length < 8 || passwordSaving, passwordSaving)}
              >
                {passwordSaving ? "..." : "Update password"}
              </button>
            </form>
          </div>

          {/* ── Danger zone ──────────────────────────────── */}
          <div style={{
            borderRadius: "1.5rem",
            padding: "1.5rem",
            background: "rgba(220,50,80,0.05)",
            border: "1.5px solid rgba(200,50,75,0.18)",
          }}>
            <p style={{ margin: "0 0 0.5rem", fontSize: "0.85rem", fontWeight: 700, color: "rgb(170,40,65)" }}>
              Danger Zone
            </p>
            <p style={{ margin: "0 0 1rem", fontSize: "0.78rem", color: "rgba(170,40,65,0.7)", lineHeight: 1.5 }}>
              Deleting your account removes all your diary entries permanently. This cannot be undone.
            </p>

            {!showDeleteConfirm ? (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                style={{
                  width: "100%",
                  padding: "0.65rem",
                  borderRadius: "1rem",
                  border: "1.5px solid rgba(200,50,75,0.30)",
                  background: "rgba(220,50,80,0.08)",
                  color: "rgb(170,40,65)",
                  fontWeight: 700,
                  fontSize: "0.88rem",
                  fontFamily: "inherit",
                  cursor: "pointer",
                  transition: "background 0.2s ease",
                }}
              >
                🗑 Delete my account
              </button>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem", animation: "fadeUp 0.3s ease both" }}>
                <label style={{ ...labelStyle, color: "rgba(170,40,65,0.8)" }}>
                  Enter your password to confirm
                </label>
                <input
                  type="password"
                  value={deletePassword}
                  onChange={(e) => { setDeletePassword(e.target.value); setDeleteError(""); }}
                  style={{ ...inputStyle, border: "1.5px solid rgba(200,50,75,0.35)" }}
                  placeholder="Your password"
                  autoFocus
                />
                {deleteError && <p style={errorStyle}>{deleteError}</p>}
                <div style={{ display: "flex", gap: "0.6rem" }}>
                  <button
                    onClick={handleDeleteAccount}
                    disabled={deleting || !deletePassword}
                    style={{
                      flex: 1,
                      padding: "0.65rem",
                      borderRadius: "1rem",
                      border: "none",
                      background: !deletePassword || deleting ? "rgba(220,50,80,0.15)" : "rgba(200,40,65,0.88)",
                      color: !deletePassword || deleting ? "rgba(170,40,65,0.5)" : "white",
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      fontFamily: "inherit",
                      cursor: !deletePassword || deleting ? "not-allowed" : "pointer",
                      transition: "all 0.2s ease",
                    }}
                  >
                    {deleting ? "..." : "Delete account"}
                  </button>
                  <button
                    onClick={() => { setShowDeleteConfirm(false); setDeletePassword(""); setDeleteError(""); }}
                    style={{
                      flex: 1,
                      padding: "0.65rem",
                      borderRadius: "1rem",
                      border: "1.5px solid rgba(255,160,200,0.32)",
                      background: "rgba(255,200,215,0.35)",
                      color: "var(--fg-secondary)",
                      fontWeight: 700,
                      fontSize: "0.85rem",
                      fontFamily: "inherit",
                      cursor: "pointer",
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      <Nav />
    </>
  );
}
