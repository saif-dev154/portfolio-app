import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { parseProject } from "@/lib/db-helpers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/layout/CustomCursor";
import ImageLightbox from "@/components/ui/ImageLightbox";
import { ArrowLeft, ExternalLink, Star, Monitor } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const raw = await prisma.project.findUnique({ where: { id } });
  if (!raw) return { title: "Project Not Found" };
  const project = parseProject(raw as Parameters<typeof parseProject>[0]);
  return {
    title: project.title,
    description: project.shortDesc,
    openGraph: {
      title: `${project.title} — Muhammad Saif Ur Rehman`,
      description: project.shortDesc,
      images: project.image ? [{ url: project.image, width: 1200, height: 630, alt: project.title }] : [],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.shortDesc,
      images: project.image ? [project.image] : [],
    },
  };
}

const CAT_COLORS: Record<string, string> = {
  SaaS: "#1f5faa", Payroll: "#7c3aed", Recruitment: "#059669", Bakery: "#d97706", Other: "#64748b",
};

const FALLBACK_GRADIENTS = [
  "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
  "linear-gradient(135deg, #0d1117, #0f3460, #1a1a2e)",
  "linear-gradient(135deg, #111827, #1e3a5f, #0a0a0f)",
  "linear-gradient(135deg, #1a1a2e, #16213e, #203a43)",
];

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const raw = await prisma.project.findUnique({ where: { id } });
  if (!raw) notFound();

  const project = parseProject(raw as Parameters<typeof parseProject>[0]);
  const catColor = CAT_COLORS[project.category] || "#1f5faa";
  const validImage = project.image?.startsWith("http") ? project.image : null;

  return (
    <>
      <CustomCursor />
      <Navbar />

      <main style={{ background: "#0B0D0E", minHeight: "100vh", paddingBottom: "100px" }}>

        {/* ── Hero banner ── */}
        <div style={{ position: "relative", height: "380px", overflow: "hidden" }}>
          {validImage ? (
            <img src={validImage} alt={project.title} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.55)" }} />
          ) : (
            <div style={{ width: "100%", height: "100%", background: FALLBACK_GRADIENTS[0] }} />
          )}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, #0B0D0E 0%, rgba(11,13,14,0.5) 55%, rgba(11,13,14,0.2) 100%)" }} />

          {/* Title */}
          <div style={{ position: "absolute", bottom: "44px", left: 0, right: 0 }}>
            <div className="glint-container">
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
                <span style={{ background: catColor, color: "#fff", padding: "5px 16px", fontSize: "11px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase" }}>
                  {project.category}
                </span>
                {project.featured && <Star size={17} color="#ffc400" fill="#ffc400" />}
              </div>
              <h1 style={{ fontSize: "clamp(26px,4.5vw,50px)", fontWeight: 700, color: "#fff", fontFamily: "var(--font-oswald,'Oswald',sans-serif)", textTransform: "uppercase", letterSpacing: "2px", lineHeight: 1.1, margin: 0 }}>
                {project.title}
              </h1>
            </div>
          </div>
        </div>

        {/* ── Content ── */}
        <div className="glint-container" style={{ paddingTop: "44px" }}>

          {/* Back */}
          <div style={{ marginBottom: "40px" }}>
            <Link href="/#projects" className="projects-back-link">
              <ArrowLeft size={14} /> Back to Portfolio
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">

            {/* ── Left column ── */}
            <div style={{ gridColumn: "span 2", display: "flex", flexDirection: "column", gap: "32px" }}>

              {/* Tagline */}
              <p style={{ fontSize: "17px", color: "#4a8fe0", fontWeight: 500, lineHeight: 1.75, paddingLeft: "18px", borderLeft: "3px solid #1f5faa", margin: 0 }}>
                {project.shortDesc}
              </p>

              {/* ── Images with lightbox ── */}
              {(validImage || project.images.length > 0) ? (
                <ImageLightbox mainImage={validImage} images={project.images} title={project.title} />
              ) : (
                <div style={{ borderRadius: "12px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.07)", background: FALLBACK_GRADIENTS[0], aspectRatio: "16/8", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "12px" }}>
                  <Monitor size={40} color="rgba(255,255,255,0.12)" />
                  <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.18)", letterSpacing: "3px", textTransform: "uppercase" }}>No Preview Available</span>
                </div>
              )}

              {/* Divider */}
              <div style={{ height: "1px", background: "rgba(255,255,255,0.06)" }} />

              {/* Full description */}
              <div>
                <h2 style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "2.5px", textTransform: "uppercase", color: "#3a3a3a", marginBottom: "20px" }}>
                  Project Overview
                </h2>
                <StructuredDesc text={project.fullDesc} />
              </div>

              {/* CTA buttons */}
              <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" as const }}>
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "14px 32px", fontSize: "13px", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", background: "#1f5faa", color: "#fff", textDecoration: "none", boxShadow: "0 4px 24px rgba(31,95,170,0.35)", transition: "all .3s" }}
                  >
                    <ExternalLink size={15} /> Live Preview
                  </a>
                )}
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                    style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "14px 32px", fontSize: "13px", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", border: "1px solid rgba(255,255,255,0.15)", color: "#999", textDecoration: "none", transition: "all .3s", background: "transparent" }}
                  >
                    <FaGithub size={15} /> View Code
                  </a>
                )}
                {!project.liveUrl && !project.githubUrl && (
                  <p style={{ fontSize: "13px", color: "#444", fontStyle: "italic", margin: 0 }}>No public links available.</p>
                )}
              </div>
            </div>

            {/* ── Right sidebar ── */}
            <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>

              {/* Tech stack */}
              <div style={{ background: "#0f1214", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "24px" }}>
                <h3 style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "#444", marginBottom: "16px" }}>
                  Tech Stack
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap" as const, gap: "8px" }}>
                  {project.techStack.map(t => (
                    <span key={t} style={{ padding: "6px 14px", fontSize: "12px", fontWeight: 600, background: "rgba(31,95,170,0.1)", color: "#4a8fe0", border: "1px solid rgba(31,95,170,0.28)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Project info */}
              <div style={{ background: "#0f1214", border: "1px solid rgba(255,255,255,0.06)", borderRadius: "12px", padding: "24px", display: "flex", flexDirection: "column", gap: "14px" }}>
                <h3 style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: "#444" }}>
                  Project Info
                </h3>
                <InfoRow label="Category" value={project.category} />
                <InfoRow label="Status" value={project.status === "published" ? "Live" : "Draft"} highlight={project.status === "published"} />
                {project.featured && <InfoRow label="Featured" value="Yes" highlight />}
                {project.liveUrl && (
                  <div>
                    <div style={{ fontSize: "10px", color: "#444", letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "4px" }}>Live URL</div>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: "12px", color: "#4a8fe0", textDecoration: "none", wordBreak: "break-all" as const, lineHeight: 1.5 }}>
                      {project.liveUrl.replace("https://", "")}
                    </a>
                  </div>
                )}
              </div>

            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

function StructuredDesc({ text }: { text: string }) {
  // Split on newlines first; if no newlines, auto-split on ALL-CAPS section headers
  const hasNewlines = /\n/.test(text);

  let lines: string[];
  if (hasNewlines) {
    lines = text.split("\n");
  } else {
    // Inject a newline before each ALL-CAPS section header (2+ words in caps)
    const spaced = text.replace(/(?<!\n)([A-Z][A-Z\s]{3,}(?=[A-Z][a-z]|\s[A-Z]{2}))/g, "\n$1");
    lines = spaced.split("\n");
  }

  const isHeader = (line: string) => {
    const t = line.trim();
    return t.length > 2 && t === t.toUpperCase() && /[A-Z]/.test(t) && !t.endsWith(".");
  };

  const isBullet = (line: string) => /^\s*[-•*]\s/.test(line);

  const elements: React.ReactNode[] = [];
  let bulletBuffer: string[] = [];

  const flushBullets = (key: string) => {
    if (bulletBuffer.length === 0) return;
    elements.push(
      <ul key={key} style={{ margin: "0 0 14px 0", paddingLeft: "0", listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
        {bulletBuffer.map((b, i) => (
          <li key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "14px", color: "#999", lineHeight: "1.7" }}>
            <span style={{ marginTop: "7px", width: "5px", height: "5px", borderRadius: "50%", background: "#1f5faa", flexShrink: 0, display: "inline-block" }} />
            <span>{b.replace(/^\s*[-•*]\s*/, "")}</span>
          </li>
        ))}
      </ul>
    );
    bulletBuffer = [];
  };

  lines.forEach((rawLine, i) => {
    const line = rawLine.trim();
    if (!line) return;

    if (isBullet(line)) {
      bulletBuffer.push(line);
    } else {
      flushBullets(`bullets-${i}`);
      if (isHeader(line)) {
        elements.push(
          <div key={i} style={{ marginTop: elements.length > 0 ? "24px" : 0, marginBottom: "10px" }}>
            <span style={{ fontSize: "11px", fontWeight: 700, letterSpacing: "2px", color: "#1f5faa", textTransform: "uppercase", display: "inline-flex", alignItems: "center", gap: "8px" }}>
              <span style={{ display: "inline-block", width: "16px", height: "1px", background: "#1f5faa" }} />
              {line}
            </span>
          </div>
        );
      } else {
        elements.push(
          <p key={i} style={{ fontSize: "15px", color: "#aaa", lineHeight: "1.9", margin: "0 0 10px 0" }}>
            {line}
          </p>
        );
      }
    }
  });

  flushBullets("bullets-end");

  return <div>{elements}</div>;
}

function InfoRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.04)", paddingBottom: "12px" }}>
      <span style={{ fontSize: "12px", color: "#555", textTransform: "uppercase", letterSpacing: "1px" }}>{label}</span>
      <span style={{ fontSize: "13px", fontWeight: 600, color: highlight ? "#22c55e" : "#ccc" }}>{value}</span>
    </div>
  );
}
