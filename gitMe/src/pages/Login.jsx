import { useState } from "react";
import { COLORS } from "../styles/theme";

const LoginPage = ({ onLogin, onGoToSignup }) => {
  const [form, setForm]       = useState({ email: "", password: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading]  = useState(false);
  const [error, setError]      = useState("");

  const handleSubmit = () => {
    if (!form.email || !form.password) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    setLoading(true);
    // Simulate API call — replace with real auth
    setTimeout(() => {
      setLoading(false);
      onLogin();
    }, 1200);
  };

  return (
    <div style={{
      minHeight: "100vh", width: "100vw",
      background: COLORS.bg,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      color: COLORS.text,
    }}>
      {/* Glow background */}
      <div style={{
        position: "fixed", top: "20%", left: "50%", transform: "translateX(-50%)",
        width: 600, height: 600, borderRadius: "50%",
        background: `radial-gradient(circle, ${COLORS.accent}18 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />

      <div style={{
        width: "100%", maxWidth: 420, padding: "0 24px",
        display: "flex", flexDirection: "column", alignItems: "center",
      }}>

        {/* Logo */}
        <div style={{
          width: 52, height: 52, borderRadius: 16,
          background: `linear-gradient(135deg, ${COLORS.accent}, #a855f7)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 24, marginBottom: 20,
          boxShadow: `0 0 32px ${COLORS.accent}44`,
        }}>💬</div>

        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 6, textAlign: "center" }}>
          Welcome back
        </h1>
        <p style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 32, textAlign: "center" }}>
          Sign in to continue to your account
        </p>

        {/* Card */}
        <div style={{
          width: "100%", background: COLORS.surface,
          borderRadius: 20, border: `1px solid ${COLORS.border}`,
          padding: 28,
        }}>

          {/* Error */}
          {error && (
            <div style={{
              background: `${COLORS.danger}18`, border: `1px solid ${COLORS.danger}44`,
              borderRadius: 10, padding: "10px 14px", marginBottom: 18,
              color: COLORS.danger, fontSize: 13,
            }}>{error}</div>
          )}

          {/* Email */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 8 }}>
              Email Address
            </label>
            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              background: COLORS.bg, border: `1px solid ${COLORS.border}`,
              borderRadius: 12, padding: "11px 14px",
            }}>
              <span style={{ fontSize: 16 }}>✉</span>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                style={{
                  flex: 1, background: "transparent", border: "none",
                  outline: "none", color: COLORS.text, fontSize: 14,
                }}
              />
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: 10 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 8 }}>
              Password
            </label>
            <div style={{
              display: "flex", alignItems: "center", gap: 10,
              background: COLORS.bg, border: `1px solid ${COLORS.border}`,
              borderRadius: 12, padding: "11px 14px",
            }}>
              <span style={{ fontSize: 16 }}>🔒</span>
              <input
                type={showPass ? "text" : "password"}
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                style={{
                  flex: 1, background: "transparent", border: "none",
                  outline: "none", color: COLORS.text, fontSize: 14,
                }}
              />
              <span
                onClick={() => setShowPass(!showPass)}
                style={{ cursor: "pointer", color: COLORS.textMuted, fontSize: 14 }}
              >{showPass ? "Hide" : "Show"}</span>
            </div>
          </div>

          {/* Forgot password */}
          <div style={{ textAlign: "right", marginBottom: 24 }}>
            <span style={{ fontSize: 13, color: COLORS.accent, cursor: "pointer" }}>
              Forgot password?
            </span>
          </div>

          {/* Submit */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            style={{
              width: "100%", padding: "13px 0", borderRadius: 12, border: "none",
              background: loading
                ? COLORS.border
                : `linear-gradient(135deg, ${COLORS.accent}, #a855f7)`,
              color: "#fff", fontSize: 15, fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              transition: "all 0.2s",
              boxShadow: loading ? "none" : `0 4px 20px ${COLORS.accent}44`,
            }}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>

          {/* Divider */}
          <div style={{
            display: "flex", alignItems: "center", gap: 12,
            margin: "22px 0", color: COLORS.textMuted, fontSize: 12,
          }}>
            <div style={{ flex: 1, height: 1, background: COLORS.border }} />
            OR CONTINUE WITH
            <div style={{ flex: 1, height: 1, background: COLORS.border }} />
          </div>

          {/* Social Logins */}
          <div style={{ display: "flex", gap: 10 }}>
            {[{ icon: "G", label: "Google" }, { icon: "f", label: "Facebook" }].map((s) => (
              <button key={s.label} style={{
                flex: 1, padding: "11px 0", borderRadius: 12,
                border: `1px solid ${COLORS.border}`,
                background: "transparent", color: COLORS.text,
                cursor: "pointer", fontSize: 13, fontWeight: 600,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                transition: "background 0.15s",
              }}>
                <span style={{ fontWeight: 800 }}>{s.icon}</span> {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Sign up link */}
        <p style={{ marginTop: 24, fontSize: 14, color: COLORS.textMuted }}>
          Don't have an account?{" "}
          <span
            onClick={onGoToSignup}
            style={{ color: COLORS.accent, fontWeight: 700, cursor: "pointer" }}
          >Sign Up</span>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
