import { useState } from "react";
import { COLORS } from "../styles/theme";
import axios from "axios";

const SignupPage = ({ onSignup, onGoToLogin }) => {
  const [form, setForm] = useState({
    firstname: "", secondname: "", email: "", password: "", confirmPassword: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [agreed, setAgreed] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required.";
    if (!form.email.includes("@")) e.email = "Enter a valid email.";
    if (form.password.length < 6) e.password = "Password must be at least 6 characters.";
    if (form.password !== form.confirmPassword) e.confirmPassword = "Passwords do not match.";
    if (!agreed) e.agreed = "You must accept the terms.";
    return e;
  };

  const handleSubmit = async () => {
  const e = validate();
  if (Object.keys(e).length) { setErrors(e); return; }
  setErrors({});
  setLoading(true);

  try {
    const response = await axios.post("/api/user/signup", {
      firstname:        form.fullName,
      email:           form.email,
      password:        form.password,
    });

    setLoading(false);
    onGoToLogin(); // ← routes to Login page after successful signup

  } catch (error) {
    setLoading(false);
    const message =
      error.response?.data?.message ||
      error.response?.data?.error   ||
      "Signup failed. Please try again.";
    setErrors({ general: message });
  }
};

  {
    errors.general && (
      <div style={{
        background: `${COLORS.danger}18`,
        border: `1px solid ${COLORS.danger}44`,
        borderRadius: 10, padding: "10px 14px", marginBottom: 18,
        color: COLORS.danger, fontSize: 13,
      }}>{errors.general}</div>
    )
  }

  const field = (key, label, type = "text", placeholder = "") => (
    <div style={{ marginBottom: 16 }}>
      <label style={{ fontSize: 13, fontWeight: 600, color: COLORS.textMuted, display: "block", marginBottom: 8 }}>
        {label}
      </label>
      <div style={{
        display: "flex", alignItems: "center", gap: 10,
        background: COLORS.bg,
        border: `1px solid ${errors[key] ? COLORS.danger : COLORS.border}`,
        borderRadius: 12, padding: "11px 14px",
      }}>
        <span style={{ fontSize: 16 }}>
          {key === "fullName" ? "👤" : key === "email" ? "✉" : "🔒"}
        </span>
        <input
          type={
            (key === "password" || key === "confirmPassword")
              ? showPass ? "text" : "password"
              : type
          }
          placeholder={placeholder}
          value={form[key]}
          onChange={(e) => setForm({ ...form, [key]: e.target.value })}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          style={{
            flex: 1, background: "transparent", border: "none",
            outline: "none", color: COLORS.text, fontSize: 14,
          }}
        />
        {(key === "password") && (
          <span
            onClick={() => setShowPass(!showPass)}
            style={{ cursor: "pointer", color: COLORS.textMuted, fontSize: 13 }}
          >{showPass ? "Hide" : "Show"}</span>
        )}
      </div>
      {errors[key] && (
        <div style={{ color: COLORS.danger, fontSize: 12, marginTop: 5 }}>{errors[key]}</div>
      )}
    </div>
  );

  return (
    <div style={{
      minHeight: "100vh", width: "100vw",
      background: COLORS.bg,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      color: COLORS.text, padding: "40px 0",
    }}>
      {/* Glow */}
      <div style={{
        position: "fixed", top: "10%", left: "50%", transform: "translateX(-50%)",
        width: 700, height: 700, borderRadius: "50%",
        background: `radial-gradient(circle, #a855f718 0%, transparent 70%)`,
        pointerEvents: "none",
      }} />

      <div style={{
        width: "100%", maxWidth: 440, padding: "0 24px",
        display: "flex", flexDirection: "column", alignItems: "center",
      }}>

        {/* Logo */}
        <div style={{
          width: 52, height: 52, borderRadius: 16,
          background: `linear-gradient(135deg, ${COLORS.accent}, #a855f7)`,
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 24, marginBottom: 20,
          boxShadow: `0 0 32px #a855f744`,
        }}>💬</div>

        <h1 style={{ fontSize: 26, fontWeight: 800, marginBottom: 6, textAlign: "center" }}>
          Create your account
        </h1>
        <p style={{ color: COLORS.textMuted, fontSize: 14, marginBottom: 32, textAlign: "center" }}>
          Join thousands of people connecting every day
        </p>

        {/* Card */}
        <div style={{
          width: "100%", background: COLORS.surface,
          borderRadius: 20, border: `1px solid ${COLORS.border}`,
          padding: 28,
        }}>

          {field("fullName", "Full Name", "text", "John Appiah")}
          {field("email", "Email Address", "email", "you@example.com")}
          {field("password", "Password", "password", "Min. 6 characters")}
          {field("confirmPassword", "Confirm Password", "password", "Repeat your password")}

          {/* Terms */}
          <div style={{ display: "flex", alignItems: "flex-start", gap: 10, marginBottom: 24 }}>
            <div
              onClick={() => setAgreed(!agreed)}
              style={{
                width: 18, height: 18, borderRadius: 5, flexShrink: 0, marginTop: 1,
                border: `2px solid ${errors.agreed ? COLORS.danger : agreed ? COLORS.accent : COLORS.border}`,
                background: agreed ? COLORS.accent : "transparent",
                display: "flex", alignItems: "center", justifyContent: "center",
                cursor: "pointer", transition: "all 0.2s",
              }}
            >
              {agreed && <span style={{ color: "#fff", fontSize: 11, fontWeight: 800 }}>✓</span>}
            </div>
            <div style={{ fontSize: 13, color: COLORS.textMuted, lineHeight: 1.5 }}>
              I agree to the{" "}
              <span style={{ color: COLORS.accent, cursor: "pointer" }}>Terms of Service</span>
              {" "}and{" "}
              <span style={{ color: COLORS.accent, cursor: "pointer" }}>Privacy Policy</span>
            </div>
          </div>
          {errors.agreed && (
            <div style={{ color: COLORS.danger, fontSize: 12, marginTop: -18, marginBottom: 16 }}>{errors.agreed}</div>
          )}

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
            {loading ? "Creating account..." : "Create Account"}
          </button>

          {/* Divider */}
          <div style={{
            display: "flex", alignItems: "center", gap: 12,
            margin: "22px 0", color: COLORS.textMuted, fontSize: 12,
          }}>
            <div style={{ flex: 1, height: 1, background: COLORS.border }} />
            OR SIGN UP WITH
            <div style={{ flex: 1, height: 1, background: COLORS.border }} />
          </div>

          {/* Social */}
          <div style={{ display: "flex", gap: 10 }}>
            {[{ icon: "G", label: "Google" }, { icon: "f", label: "Facebook" }].map((s) => (
              <button key={s.label} style={{
                flex: 1, padding: "11px 0", borderRadius: 12,
                border: `1px solid ${COLORS.border}`,
                background: "transparent", color: COLORS.text,
                cursor: "pointer", fontSize: 13, fontWeight: 600,
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
              }}>
                <span style={{ fontWeight: 800 }}>{s.icon}</span> {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Login link */}
        <p style={{ marginTop: 24, fontSize: 14, color: COLORS.textMuted }}>
          Already have an account?{" "}
          <span
            onClick={onGoToLogin}
            style={{ color: COLORS.accent, fontWeight: 700, cursor: "pointer" }}
          >Sign In</span>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;
