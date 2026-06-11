"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, Star, ArrowRight, ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Variants } from "framer-motion";
import type { Project } from "@/types";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];
const fadeUp: Variants = { hidden: { opacity: 0, y: 70 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } } };
const staggerContainer: Variants = { hidden: {}, visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } } };
const staggerItem: Variants = { hidden: { opacity: 0, y: 70 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } };

const CAT_COLORS: Record<string, string> = {
  SaaS: "#1f5faa", Payroll: "#7c3aed", Recruitment: "#059669", Bakery: "#d97706", Other: "#64748b",
};

const FALLBACK_GRADIENTS = [
  "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
  "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)",
  "linear-gradient(135deg, #0d1117, #161b22, #1f2937)",
  "linear-gradient(135deg, #0a0a0f, #111827, #1e3a5f)",
];

const HOMEPAGE_LIMIT = 3;

export default function Projects({ projects }: { projects: Project[] }) {
  const displayed = projects.slice(0, HOMEPAGE_LIMIT);
  const hasMore = projects.length > HOMEPAGE_LIMIT;

  return (
    <section id="projects" style={{ background: "#131617", padding: "120px 0", overflow: "hidden" }}>
      <div className="glint-container">

        {/* Header */}
        <motion.div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end" style={{ marginBottom: "60px" }}
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}>
          <div className="glint-heading">
            <strong className="filltext" aria-hidden="true">portfolio</strong>
            <small>LATEST PROJECTS</small>
            <h2>What I&apos;ve <span>Built</span></h2>
          </div>
          <div className="info-content" style={{ alignSelf: "flex-end" }}>
            <p>Production-grade applications delivering real business value — from SaaS fitness platforms to international recruitment systems.</p>
          </div>
        </motion.div>

        {/* Grid */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}>
          {displayed.map((project, i) => (
            <motion.div key={project.id} variants={staggerItem}>
              <ProjectCard project={project} index={i} />
            </motion.div>
          ))}
        </motion.div>

        {hasMore && (
          <div style={{ display: "flex", justifyContent: "center", marginTop: "56px" }}>
            <Link href="/projects" style={{
              display: "inline-flex", alignItems: "center", gap: "10px",
              padding: "14px 36px", fontSize: "13px", fontWeight: 700,
              letterSpacing: "2px", textTransform: "uppercase",
              background: "transparent", color: "#1f5faa",
              border: "1px solid #1f5faa", textDecoration: "none", transition: "all .3s",
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = "#1f5faa"; (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = "transparent"; (e.currentTarget as HTMLAnchorElement).style.color = "#1f5faa"; }}
            >
              Show More Projects <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <div
      style={{
        background: "#0B0D0E", border: "1px solid rgba(255,255,255,0.07)",
        overflow: "hidden", transition: "all .3s", display: "flex", flexDirection: "column",
      }}
      onMouseEnter={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = "#1f5faa"; el.style.transform = "translateY(-5px)"; el.style.boxShadow = "0 20px 60px rgba(31,95,170,0.15)"; }}
      onMouseLeave={e => { const el = e.currentTarget as HTMLDivElement; el.style.borderColor = "rgba(255,255,255,0.07)"; el.style.transform = "translateY(0)"; el.style.boxShadow = "none"; }}
    >
      {/* Image */}
      <div style={{ position: "relative", height: "200px", overflow: "hidden" }}>
        {project.image ? (
          <img
            src={project.image}
            alt={project.title}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
            onError={e => {
              const img = e.currentTarget;
              img.style.display = "none";
              const fallback = img.nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = "flex";
            }}
          />
        ) : null}
        <div style={{
          width: "100%", height: "100%",
          background: FALLBACK_GRADIENTS[index % 4],
          display: project.image ? "none" : "flex",
          flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px", padding: "20px",
        }}>
          <div style={{ fontSize: "clamp(20px,3vw,32px)", fontWeight: 700, color: "rgba(255,255,255,0.12)", fontFamily: "var(--font-oswald,'Oswald',sans-serif)", textTransform: "uppercase", letterSpacing: "3px", textAlign: "center", lineHeight: 1.2 }}>
            {project.title}
          </div>
          <div style={{ width: "32px", height: "1px", background: "rgba(255,255,255,0.15)" }} />
          <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.18)", letterSpacing: "3px", textTransform: "uppercase" }}>{project.category}</span>
        </div>
        <div style={{ position: "absolute", bottom: 0, left: 0 }}>
          <span style={{ color: "#fff", background: CAT_COLORS[project.category] || "#1f5faa", padding: "6px 18px", textTransform: "uppercase", fontSize: "12px", fontWeight: 600, display: "inline-block" }}>
            {project.category}
          </span>
        </div>
        {project.featured && (
          <div style={{ position: "absolute", top: "12px", right: "12px" }}>
            <Star size={18} color="#ffc400" fill="#ffc400" />
          </div>
        )}
      </div>

      {/* Content */}
      <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "14px", flex: 1 }}>
        <div>
          <h3 style={{ fontSize: "20px", textTransform: "uppercase", color: "#fff", fontFamily: "var(--font-oswald),'Oswald',sans-serif", fontWeight: 600, marginBottom: "8px" }}>
            {project.title}
          </h3>
          <p style={{ fontSize: "14px", color: "#999", lineHeight: "1.6", margin: 0, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
            {project.shortDesc}
          </p>
        </div>

        {/* Tech stack */}
        <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "6px" }}>
          {project.techStack.slice(0, 4).map(t => (
            <span key={t} style={{ padding: "4px 10px", fontSize: "11px", fontWeight: 600, background: "rgba(31,95,170,0.12)", color: "#1f5faa", border: "1px solid rgba(31,95,170,0.3)", textTransform: "uppercase" }}>{t}</span>
          ))}
          {project.techStack.length > 4 && (
            <span style={{ padding: "4px 10px", fontSize: "11px", color: "#555" }}>+{project.techStack.length - 4}</span>
          )}
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: "10px", marginTop: "auto", flexWrap: "wrap" as const }}>
          {/* View Details → separate page */}
          <Link
            href={`/projects/${project.id}`}
            style={{
              display: "inline-flex", alignItems: "center", gap: "6px",
              padding: "9px 18px", fontSize: "12px", fontWeight: 700,
              letterSpacing: "1px", textTransform: "uppercase",
              background: "#1f5faa", color: "#fff",
              textDecoration: "none", transition: "all .3s",
            }}
            onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background = "#2970c4"}
            onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background = "#1f5faa"}
          >
            <ArrowUpRight size={13} /> View Details
          </Link>

          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "9px 18px", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", border: "1px solid rgba(255,255,255,0.12)", color: "#999", textDecoration: "none", transition: "all .3s", background: "transparent" }}
              onMouseEnter={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = "#1f5faa"; el.style.color = "#fff"; }}
              onMouseLeave={e => { const el = e.currentTarget as HTMLAnchorElement; el.style.borderColor = "rgba(255,255,255,0.12)"; el.style.color = "#999"; }}
            >
              <ExternalLink size={12} /> Live
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "6px", padding: "9px 18px", fontSize: "12px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", border: "1px solid rgba(255,255,255,0.12)", color: "#999", textDecoration: "none", transition: "all .3s", background: "transparent" }}
            >
              <FaGithub size={12} /> Code
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
