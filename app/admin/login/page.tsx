"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, LogIn, ShieldCheck } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: { preventDefault(): void }) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await signIn("credentials", { email, password, redirect: false });
    if (result?.error) {
      setError("Invalid email or password. Please try again.");
      setLoading(false);
    } else {
      router.push("/admin/dashboard");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0f",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "24px",
      fontFamily: "-apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', sans-serif",
      cursor: "default",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background glow */}
      <div style={{
        position: "absolute", width: "600px", height: "600px",
        borderRadius: "50%", top: "50%", left: "50%",
        transform: "translate(-50%, -60%)",
        background: "radial-gradient(circle, rgba(8,214,101,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ width: "100%", maxWidth: "400px", position: "relative" }}>
        {/* Card */}
        <div style={{
          background: "#16161d",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "16px",
          overflow: "hidden",
        }}>
          {/* Top accent bar */}
          <div style={{ height: "3px", background: "linear-gradient(90deg, #08d665, #00ff9d)" }} />

          <div style={{ padding: "40px 36px 36px" }}>
            {/* Logo */}
            <div style={{ textAlign: "center", marginBottom: "32px" }}>
              <div style={{
                width: "52px", height: "52px", borderRadius: "14px",
                background: "rgba(8,214,101,0.1)", border: "1px solid rgba(8,214,101,0.2)",
                display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 16px",
              }}>
                <ShieldCheck size={24} style={{ color: "#08d665" }} />
              </div>
              <h1 style={{ fontSize: "22px", fontWeight: 800, color: "#f0f0f8", margin: 0 }}>
                <span style={{ color: "#08d665" }}>Saif</span>
                <span>.</span>
              </h1>
              <p style={{ fontSize: "13px", color: "#44445a", marginTop: "4px" }}>
                Admin Dashboard
              </p>
            </div>

            {/* Error */}
            {error && (
              <div style={{
                padding: "11px 16px", borderRadius: "8px", marginBottom: "20px",
                background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.2)",
                color: "#ef4444", fontSize: "13px", textAlign: "center",
              }}>
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Email */}
              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#6a6a80", marginBottom: "8px", letterSpacing: "0.3px" }}>
                  EMAIL ADDRESS
                </label>
                <input
                  type="email" required value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  style={{
                    width: "100%", padding: "11px 14px", borderRadius: "8px",
                    background: "#22222e", border: "1px solid rgba(255,255,255,0.1)",
                    color: "#e0e0ec", fontSize: "14px", outline: "none",
                    transition: "border-color .2s", boxSizing: "border-box",
                    cursor: "text",
                  }}
                  onFocus={e => { e.currentTarget.style.borderColor = "rgba(8,214,101,0.5)"; }}
                  onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
                />
              </div>

              {/* Password */}
              <div style={{ marginBottom: "24px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#6a6a80", marginBottom: "8px", letterSpacing: "0.3px" }}>
                  PASSWORD
                </label>
                <div style={{ position: "relative" }}>
                  <input
                    type={showPw ? "text" : "password"} required value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="••••••••"
                    style={{
                      width: "100%", padding: "11px 44px 11px 14px", borderRadius: "8px",
                      background: "#22222e", border: "1px solid rgba(255,255,255,0.1)",
                      color: "#e0e0ec", fontSize: "14px", outline: "none",
                      transition: "border-color .2s", boxSizing: "border-box",
                      cursor: "text",
                    }}
                    onFocus={e => { e.currentTarget.style.borderColor = "rgba(8,214,101,0.5)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; }}
                  />
                  <button
                    type="button" onClick={() => setShowPw(!showPw)}
                    style={{
                      position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)",
                      background: "none", border: "none", color: "#44445a",
                      cursor: "pointer", padding: "2px", display: "flex", alignItems: "center",
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = "#08d665"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = "#44445a"; }}
                  >
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit" disabled={loading}
                style={{
                  width: "100%", padding: "12px", borderRadius: "8px",
                  background: loading ? "#06b554" : "#08d665",
                  border: "none", color: "#fff",
                  fontSize: "14px", fontWeight: 700,
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  cursor: loading ? "not-allowed" : "pointer",
                  transition: "background .2s",
                  letterSpacing: "0.3px",
                }}
                onMouseEnter={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.background = "#07c25c"; }}
                onMouseLeave={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.background = "#08d665"; }}
              >
                {loading ? (
                  <>
                    <div style={{ width: "15px", height: "15px", border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "#fff", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
                    Signing in…
                  </>
                ) : (
                  <>
                    <LogIn size={15} />
                    Sign In
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <p style={{ textAlign: "center", fontSize: "12px", color: "#2a2a38", marginTop: "20px" }}>
          Portfolio Admin Panel · Muhammad Saif Ur Rehman
        </p>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
