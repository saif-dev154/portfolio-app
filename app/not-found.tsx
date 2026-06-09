import Link from "next/link";
import { ArrowLeft, Code2 } from "lucide-react";

export default function NotFound() {
  return (
    <main style={{
      minHeight: "100vh",
      background: "#0B0D0E",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      padding: "40px 24px",
      textAlign: "center",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background orb */}
      <div style={{
        position: "absolute",
        top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: "600px", height: "600px",
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(31,95,170,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* 404 watermark */}
      <div style={{
        position: "absolute",
        fontSize: "clamp(120px,20vw,280px)",
        fontWeight: 700,
        fontFamily: "var(--font-oswald, 'Oswald', sans-serif)",
        WebkitTextStroke: "1px rgba(255,255,255,0.03)",
        WebkitTextFillColor: "transparent",
        userSelect: "none",
        pointerEvents: "none",
        lineHeight: 1,
        top: "50%",
        transform: "translateY(-50%)",
      }}>
        404
      </div>

      <div style={{ position: "relative", zIndex: 2 }}>
        {/* Icon */}
        <div style={{
          width: "72px", height: "72px",
          background: "rgba(31,95,170,0.1)",
          border: "1px solid rgba(31,95,170,0.25)",
          borderRadius: "50%",
          display: "flex", alignItems: "center", justifyContent: "center",
          margin: "0 auto 28px",
        }}>
          <Code2 size={28} color="#1f5faa" />
        </div>

        {/* Text */}
        <h1 style={{
          fontSize: "clamp(28px, 5vw, 52px)",
          fontWeight: 700,
          fontFamily: "var(--font-oswald, 'Oswald', sans-serif)",
          textTransform: "uppercase",
          letterSpacing: "3px",
          color: "#fff",
          marginBottom: "16px",
        }}>
          Page Not Found
        </h1>
        <p style={{
          fontSize: "15px",
          color: "#555",
          maxWidth: "360px",
          lineHeight: "1.7",
          margin: "0 auto 40px",
        }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
          Let&apos;s get you back on track.
        </p>

        {/* Back button */}
        <Link
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "10px",
            padding: "13px 32px",
            background: "#1f5faa",
            color: "#fff",
            textDecoration: "none",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "2px",
            textTransform: "uppercase",
            boxShadow: "0 0 24px rgba(31,95,170,0.3)",
          }}
        >
          <ArrowLeft size={14} />
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
