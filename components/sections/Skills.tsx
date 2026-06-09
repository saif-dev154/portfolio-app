"use client";
import { useState, useEffect, useRef } from "react";
import {
  SiReact, SiNextdotjs, SiJavascript, SiTypescript, SiHtml5,
  SiTailwindcss, SiBootstrap, SiLaravel, SiPhp, SiMysql,
  SiPostgresql, SiPrisma, SiGit, SiGithub, SiStripe, SiOpenai, SiCloudinary,
  SiVercel, SiGithubactions, SiDocker, SiLinux, SiCpanel,
} from "react-icons/si";
import { SiCss } from "react-icons/si";
import { Code2 } from "lucide-react";
import type { Skill } from "@/types";

/* ── Circular SVG Progress Bar (Glint style) ── */
function CircleBar({ percent, label, delay = 0 }: { percent: number; label: string; delay?: number }) {
  const [progress, setProgress] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const R = 68;
  const circ = 2 * Math.PI * R;

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => {
          const duration = 900;
          const startTime = performance.now();
          const step = (now: number) => {
            const elapsed = now - startTime;
            const current = Math.min(Math.round((elapsed / duration) * percent), percent);
            setProgress(current);
            if (current < percent) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }, delay);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [percent, delay]);

  return (
    <div ref={ref} style={{ textAlign: "center", display: "inline-block", position: "relative" }}>
      {/* Canvas-style circle wrapper */}
      <div style={{ position: "relative", display: "inline-block", width: "150px", height: "150px" }}>
        <svg
          width="150"
          height="150"
          viewBox="0 0 150 150"
          style={{ transform: "rotate(-90deg)" }}
        >
          {/* Track */}
          <circle
            cx="75" cy="75" r={R}
            fill="none"
            strokeWidth="7"
            stroke="rgba(255,255,255,0.08)"
          />
          {/* Progress arc */}
          <circle
            cx="75" cy="75" r={R}
            fill="none"
            strokeWidth="7"
            stroke="#1f5faa"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ - (progress / 100) * circ}
            style={{ transition: "stroke-dashoffset 0.05s linear" }}
          />
        </svg>
        {/* Percentage text inside */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: 0,
            width: "100%",
            textAlign: "center",
            transform: "translateY(-50%)",
          }}
        >
          <strong
            style={{
              fontSize: "48px",
              color: "#fff",
              fontFamily: "var(--font-oswald), 'Oswald', sans-serif",
              lineHeight: "42px",
              display: "block",
            }}
          >
            {progress}
            <i style={{ fontStyle: "normal", fontSize: "24px", fontWeight: "normal", color: "#fff" }}>%</i>
          </strong>
        </div>
      </div>
      {/* Label below */}
      <span
        style={{
          display: "block",
          fontSize: "16px",
          letterSpacing: "0px",
          lineHeight: "58px",
          color: "#ffffff",
          fontFamily: "var(--font-oswald), 'Oswald', sans-serif",
          fontWeight: 600,
          textAlign: "center",
          textTransform: "uppercase",
        }}
      >
        {label}
      </span>
    </div>
  );
}

/* ── Skill Icon Map ── */
const ICONS: Record<string, React.ElementType> = {
  react: SiReact, nextjs: SiNextdotjs, javascript: SiJavascript, typescript: SiTypescript,
  html5: SiHtml5, css3: SiCss, tailwind: SiTailwindcss, bootstrap: SiBootstrap,
  laravel: SiLaravel, php: SiPhp, mysql: SiMysql, postgresql: SiPostgresql,
  prisma: SiPrisma, git: SiGit, github: SiGithub, stripe: SiStripe,
  openai: SiOpenai, cloudinary: SiCloudinary,
  vercel: SiVercel, githubactions: SiGithubactions, docker: SiDocker,
  linux: SiLinux, cpanel: SiCpanel,
};

const SKILL_CIRCLES = [
  { label: "Laravel & PHP", percent: 92 },
  { label: "React & Next.js", percent: 88 },
  { label: "Full Stack Dev", percent: 90 },
  { label: "Database & API", percent: 85 },
];

const SKILL_BOXES = [
  {
    small: "01 / Frontend",
    h5: "React.js",
    p: "Building modern, responsive SPAs and web apps with React, Next.js, Tailwind CSS, and TypeScript.",
  },
  {
    small: "02 / Backend",
    h5: "Laravel & PHP",
    p: "Crafting scalable REST APIs, authentication systems, and full-stack applications using Laravel and PHP.",
  },
  {
    small: "03 / Database",
    h5: "MySQL & PostgreSQL",
    p: "Designing normalized databases, writing complex queries, managing migrations and relationships.",
  },
  {
    small: "04 / DevOps",
    h5: "Git & Deployment",
    p: "Version control with Git, CI/CD pipelines, cloud deployments on Vercel, Railway, and shared hosting.",
  },
];

const CATS = ["All", "Frontend", "Backend", "Database", "Tools"];

export default function Skills({ skills }: { skills: Skill[] }) {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? skills : skills.filter(s => s.category === active);

  return (
    <section id="skills" style={{ background: "#0B0D0E", padding: "120px 0", overflow: "hidden" }}>
      <div className="glint-container">

        {/* ── Section heading ── */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
          style={{ marginBottom: "80px" }}
        >
          <div className="glint-heading">
            <strong className="filltext" aria-hidden="true">my skills</strong>
            <small>MY SKILLS</small>
            <h2>
              Technical <span>Skills</span>
            </h2>
          </div>
          <div className="info-content" style={{ alignSelf: "flex-end", marginTop: "80px" }}>
            <p>
              Proven skills built through 4+ years of real-world development across diverse, complex
              projects — from SaaS platforms to enterprise-grade business systems.
            </p>
          </div>
        </div>

        {/* ── Skill Boxes (4 columns) ── */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          style={{ marginBottom: "80px" }}
        >
          {SKILL_BOXES.map((box) => (
            <div key={box.h5} className="skill-box">
              <small>{box.small}</small>
              <h5>{box.h5}</h5>
              <p>{box.p}</p>
            </div>
          ))}
        </div>

        {/* ── Circular Progress Bars (4 circles) ── */}
        <div
          style={{
            borderTop: "1px solid #1a1e20",
            paddingTop: "60px",
            marginBottom: "80px",
          }}
        >
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            style={{ textAlign: "center" }}
          >
            {SKILL_CIRCLES.map((s, i) => (
              <CircleBar key={s.label} percent={s.percent} label={s.label} delay={i * 150} />
            ))}
          </div>
        </div>

        {/* ── Skills Icons Grid ── */}
        <div style={{ borderTop: "1px solid #1a1e20", paddingTop: "60px" }}>
          {/* Filter tabs */}
          <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "8px", marginBottom: "40px" }}>
            {CATS.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                style={{
                  padding: "8px 20px",
                  fontSize: "12px",
                  fontWeight: 700,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  background: active === cat ? "#1f5faa" : "#131617",
                  color: active === cat ? "#fff" : "#999",
                  border: `1px solid ${active === cat ? "#1f5faa" : "rgba(255,255,255,0.07)"}`,
                  cursor: "pointer",
                  transition: "all .3s",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div
            className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3"
          >
            {filtered.map((skill) => {
              const Icon = ICONS[skill.icon] || Code2;
              return (
                <div
                  key={skill.id}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "12px",
                    padding: "22px 12px",
                    background: "#0f1214",
                    border: "1px solid rgba(255,255,255,0.06)",
                    cursor: "pointer",
                    transition: "all 0.25s ease",
                    position: "relative",
                    overflow: "hidden",
                    minHeight: "96px",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.borderColor = "rgba(31,95,170,0.6)";
                    el.style.background = "#131c2a";
                    el.style.transform = "translateY(-4px)";
                    el.style.boxShadow = "0 8px 24px rgba(31,95,170,0.15)";
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLDivElement;
                    el.style.borderColor = "rgba(255,255,255,0.06)";
                    el.style.background = "#0f1214";
                    el.style.transform = "translateY(0)";
                    el.style.boxShadow = "none";
                  }}
                >
                  <Icon style={{ fontSize: "28px", color: "#2a6dc4" }} />
                  <span style={{ fontSize: "11px", color: "#888", textAlign: "center", lineHeight: "1.3", letterSpacing: "0.3px" }}>
                    {skill.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
