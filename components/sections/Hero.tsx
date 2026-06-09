"use client";
import { useState, useEffect } from "react";
import { Download, Eye } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { SiLaravel, SiReact, SiNextdotjs, SiMysql, SiTailwindcss } from "react-icons/si";
import type { Profile } from "@/types";

const WORDS = ["Full Stack Developer","Laravel Expert","React Developer","Next.js Developer"];

export default function Hero({ profile }: { profile: Profile }) {
  const [wordIdx, setWordIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = WORDS[wordIdx];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && text === word) {
      t = setTimeout(() => setDeleting(true), 2200);
    } else if (deleting && text === "") {
      setDeleting(false);
      setWordIdx(i => (i + 1) % WORDS.length);
    } else {
      t = setTimeout(
        () => setText(p => deleting ? p.slice(0, -1) : word.slice(0, p.length + 1)),
        deleting ? 45 : 90
      );
    }
    return () => clearTimeout(t);
  }, [text, deleting, wordIdx]);

  return (
    <section
      id="home"
      className="single-welcome-area"
      style={{
        background: "#0B0D0E",
        position: "relative",
        zIndex: 2,
        overflow: "hidden",
        paddingTop: "72px",         /* exact navbar height */
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {/* Floating gradient orbs */}
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />

      {/* Background watermark */}
      <h1
        aria-hidden="true"
        style={{
          position: "absolute", top: "10%", left: 0,
          fontSize: "clamp(60px,10vw,180px)",
          textTransform: "uppercase",
          letterSpacing: "2px", zIndex: 0,
          WebkitTextStroke: "1px rgba(255,255,255,0.04)",
          WebkitTextFillColor: "transparent",
          fontFamily: "var(--font-oswald), 'Oswald', sans-serif",
          fontWeight: 700, margin: 0,
          userSelect: "none", pointerEvents: "none", whiteSpace: "nowrap",
        }}
      >
        portfolio
      </h1>

      {/* Main content */}
      <div
        className="hero-container"
        style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 60px", width: "100%", position: "relative", zIndex: 2 }}
      >
        <div className="hero-text-col" style={{ maxWidth: "58%" }}>

          {/* Available badge */}
          <div style={{ marginBottom: "16px" }}>
            <span className="available-badge">
              <span className="available-dot" />
              Available for Work
            </span>
          </div>

          {/* Typewriter */}
          <div style={{ marginBottom: "14px" }}>
            <span style={{ color: "#1f5faa", fontSize: "15px", fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif", fontWeight: 400 }}>
              {text}
              <span style={{ display: "inline-block", width: "2px", height: "1em", background: "#1f5faa", marginLeft: "2px", verticalAlign: "middle" }} />
            </span>
          </div>

          {/* Heading */}
          <h1
            style={{
              textTransform: "uppercase",
              fontSize: "clamp(30px,4.2vw,54px)",
              lineHeight: "1.15",
              marginBottom: "20px",
              fontFamily: "var(--font-oswald), 'Oswald', sans-serif",
              fontWeight: 600, color: "#fff",
            }}
          >
            Hello, I&apos;m <span style={{ color: "#1f5faa" }}>Saif</span>
            <br />A Passionate
            <br /><span style={{ color: "#1f5faa" }}>Full Stack</span> Developer
          </h1>

          {/* Tagline */}
          <p style={{
            fontWeight: 400, fontSize: "16px",
            paddingLeft: "18px", borderLeft: "3px solid #1f5faa",
            lineHeight: "26px", margin: "0 0 24px 0",
            color: "#aaa", maxWidth: "460px",
          }}>
            {profile.heroTitle || "Transforming Ideas Into Exceptional Digital Products"}
          </p>

          {/* Buttons */}
          <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" as const, marginTop: "36px" }}>
            <button
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                background: "#1f5faa", color: "#fff", cursor: "pointer", border: "none",
                padding: "12px 24px", fontSize: "13px", fontWeight: 600,
                letterSpacing: "1.5px", textTransform: "uppercase",
                transition: "background 0.3s, box-shadow 0.3s, transform 0.2s",
                boxShadow: "0 0 20px rgba(31,95,170,0.35)",
              }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLButtonElement; el.style.background = "#2970c4"; el.style.transform = "translateY(-2px)"; el.style.boxShadow = "0 0 32px rgba(31,95,170,0.6)"; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLButtonElement; el.style.background = "#1f5faa"; el.style.transform = "translateY(0)"; el.style.boxShadow = "0 0 20px rgba(31,95,170,0.35)"; }}
            >
              <Eye size={15} />
              View Work
            </button>

            <a
              href="/cv"
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                padding: "12px 24px",
                border: "1px solid rgba(255,255,255,0.2)",
                color: "#fff", textTransform: "uppercase",
                fontSize: "13px", fontWeight: 600, letterSpacing: "1.5px",
                textDecoration: "none", transition: "all .3s",
              }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = "#1f5faa"; el.style.color = "#1f5faa"; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = "rgba(255,255,255,0.2)"; el.style.color = "#fff"; }}
            >
              <Download size={15} /> Download CV
            </a>

            {profile.socialLinks.linkedin && (
              <a
                href={profile.socialLinks.linkedin}
                target="_blank" rel="noopener noreferrer"
                style={{
                  width: "42px", height: "42px",
                  display: "inline-flex", alignItems: "center", justifyContent: "center",
                  border: "1px solid rgba(255,255,255,0.15)",
                  color: "#888", transition: "all .3s", textDecoration: "none",
                }}
                onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = "#1f5faa"; el.style.color = "#1f5faa"; }}
                onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = "rgba(255,255,255,0.15)"; el.style.color = "#888"; }}
              >
                <FaLinkedin size={17} />
              </a>
            )}
          </div>
          {/* Tech stack row */}
          <div style={{ marginTop: "48px", display: "flex", alignItems: "center", gap: "16px" }}>
            <span style={{ fontSize: "11px", color: "#444", letterSpacing: "1.5px", textTransform: "uppercase", whiteSpace: "nowrap" }}>
              Built with
            </span>
            <div style={{ width: "1px", height: "16px", background: "rgba(255,255,255,0.08)" }} />
            {[SiLaravel, SiReact, SiNextdotjs, SiMysql, SiTailwindcss].map((Icon, i) => (
              <Icon key={i} size={18} style={{ color: "rgba(255,255,255,0.25)", transition: "color 0.2s" }}
                onMouseEnter={e => { (e.currentTarget as SVGElement).style.color = "#1f5faa"; }}
                onMouseLeave={e => { (e.currentTarget as SVGElement).style.color = "rgba(255,255,255,0.25)"; }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Profile photo — absolute right */}
      <div
        className="wlc-author-1"
        style={{ position: "absolute", right: 0, width: "45%", bottom: 0, height: "100%", zIndex: 1, overflow: "hidden" }}
      >
        {profile.profilePhoto && (
          <img
            src={profile.profilePhoto}
            alt="Muhammad Saif Ur Rehman"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "15% 20%", display: "block", transform: "scaleX(-1)" }}
          />
        )}
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to right, #0B0D0E 0%, rgba(11,13,14,0.4) 30%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, #0B0D0E 0%, transparent 20%)", pointerEvents: "none" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, #0B0D0E 0%, transparent 25%)", pointerEvents: "none" }} />
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll-indicator">
        <span className="hero-scroll-label">Scroll</span>
        <div className="hero-scroll-line" />
      </div>

    </section>
  );
}
