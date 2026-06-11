"use client";
import { useState } from "react";
import { ExternalLink, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { Project } from "@/types";

const CAT_COLORS: Record<string, string> = {
  SaaS: "#08D665", Payroll: "#7c3aed", Recruitment: "#059669", Bakery: "#d97706", Other: "#64748b",
};

const FALLBACK_GRADIENTS = [
  "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
  "linear-gradient(135deg, #1a1a2e, #16213e, #0f3460)",
  "linear-gradient(135deg, #0d1117, #161b22, #1f2937)",
  "linear-gradient(135deg, #0a0a0f, #111827, #1e3a5f)",
];

const PER_PAGE = 6;

export default function AllProjectsGrid({ projects }: { projects: Project[] }) {
  const cats = ["All", ...Array.from(new Set(projects.map(p => p.category)))];
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = activeCategory === "All" ? projects : projects.filter(p => p.category === activeCategory);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const handleCategory = (cat: string) => {
    setActiveCategory(cat);
    setPage(1);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: "60px" }}>
        <div className="glint-heading">
          <strong className="filltext" aria-hidden="true">portfolio</strong>
          <small>ALL PROJECTS</small>
          <h2>
            Complete <span>Work</span>
          </h2>
        </div>
        <p style={{ color: "#999", fontSize: "15px", lineHeight: "1.7", marginTop: "16px", maxWidth: "600px" }}>
          Every production-grade application I&apos;ve shipped — filterable by category.
        </p>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "40px" }}>
        {cats.map(cat => (
          <button
            key={cat}
            onClick={() => handleCategory(cat)}
            style={{
              padding: "8px 20px",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "2px",
              textTransform: "uppercase",
              background: activeCategory === cat ? "#08d665" : "#0B0D0E",
              color: activeCategory === cat ? "#fff" : "#999",
              border: `1px solid ${activeCategory === cat ? "#08d665" : "rgba(255,255,255,0.07)"}`,
              cursor: "pointer",
              transition: "all .3s",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Count */}
      <p style={{ color: "#555", fontSize: "13px", marginBottom: "32px", letterSpacing: "1px" }}>
        SHOWING {paginated.length} OF {filtered.length} PROJECTS
      </p>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginated.map((project, i) => (
          <div
            key={project.id}
            style={{
              background: "#0B0D0E",
              border: "1px solid rgba(255,255,255,0.07)",
              overflow: "hidden",
              transition: "all .3s",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "#08d665";
              (e.currentTarget as HTMLDivElement).style.transform = "translateY(-5px)";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "0 20px 60px rgba(8,214,101,0.15)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.07)";
              (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              (e.currentTarget as HTMLDivElement).style.boxShadow = "none";
            }}
          >
            {/* Image */}
            <div style={{ position: "relative", height: "190px", overflow: "hidden" }}>
              {project.image?.startsWith("http") ? (
                <img src={project.image} alt={project.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <div style={{ width: "100%", height: "100%", background: FALLBACK_GRADIENTS[i % 4], display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <span style={{ fontSize: "11px", color: "rgba(255,255,255,0.25)", letterSpacing: "2px", textTransform: "uppercase" }}>No Preview</span>
                </div>
              )}
              <div style={{ position: "absolute", bottom: 0, left: 0 }}>
                <span
                  style={{
                    color: "#fff",
                    background: CAT_COLORS[project.category] || "#08d665",
                    padding: "5px 16px",
                    textTransform: "uppercase",
                    fontSize: "11px",
                    fontWeight: 600,
                    display: "inline-block",
                  }}
                >
                  {project.category}
                </span>
              </div>
              {project.featured && (
                <div style={{ position: "absolute", top: "12px", right: "12px" }}>
                  <Star size={16} color="#ffc400" fill="#ffc400" />
                </div>
              )}
            </div>

            {/* Content */}
            <div style={{ padding: "20px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div>
                <h3
                  style={{
                    fontSize: "17px",
                    textTransform: "uppercase",
                    color: "#fff",
                    fontFamily: "var(--font-oswald), 'Oswald', sans-serif",
                    fontWeight: 600,
                    marginBottom: "6px",
                  }}
                >
                  {project.title}
                </h3>
                <p
                  style={{
                    fontSize: "13px",
                    color: "#999",
                    lineHeight: "1.6",
                    margin: 0,
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {project.shortDesc}
                </p>
              </div>

              {/* Tech stack */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                {project.techStack.slice(0, 3).map(t => (
                  <span
                    key={t}
                    style={{
                      padding: "3px 8px",
                      fontSize: "10px",
                      fontWeight: 600,
                      background: "rgba(8,214,101,0.1)",
                      color: "#08d665",
                      border: "1px solid rgba(8,214,101,0.2)",
                      textTransform: "uppercase",
                    }}
                  >
                    {t}
                  </span>
                ))}
                {project.techStack.length > 3 && (
                  <span style={{ padding: "3px 8px", fontSize: "10px", color: "#555" }}>
                    +{project.techStack.length - 3}
                  </span>
                )}
              </div>

              {/* Links */}
              <div style={{ display: "flex", gap: "10px", marginTop: "auto" }}>
                {/* Live Preview — always visible */}
                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex", alignItems: "center", gap: "6px",
                      padding: "9px 18px", fontSize: "11px", fontWeight: 700,
                      letterSpacing: "1px", textTransform: "uppercase",
                      background: "#08d665", color: "#fff",
                      textDecoration: "none", transition: "all .3s",
                      flex: 1, justifyContent: "center",
                    }}
                  >
                    <ExternalLink size={11} /> Live Preview
                  </a>
                ) : (
                  <span
                    style={{
                      display: "inline-flex", alignItems: "center", gap: "6px",
                      padding: "9px 18px", fontSize: "11px", fontWeight: 700,
                      letterSpacing: "1px", textTransform: "uppercase",
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#444", flex: 1, justifyContent: "center",
                      cursor: "not-allowed",
                    }}
                  >
                    <ExternalLink size={11} /> Live Preview
                  </span>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "6px",
                      padding: "9px 18px",
                      fontSize: "11px",
                      fontWeight: 700,
                      letterSpacing: "1px",
                      textTransform: "uppercase",
                      border: "1px solid rgba(255,255,255,0.15)",
                      color: "#999",
                      textDecoration: "none",
                      transition: "all .3s",
                      background: "transparent",
                    }}
                  >
                    <FaGithub size={11} /> Code
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "8px",
            marginTop: "60px",
          }}
        >
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "40px",
              height: "40px",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.1)",
              color: currentPage === 1 ? "#333" : "#999",
              cursor: currentPage === 1 ? "not-allowed" : "pointer",
              transition: "all .3s",
            }}
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map(n => (
            <button
              key={n}
              onClick={() => setPage(n)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: "40px",
                height: "40px",
                background: currentPage === n ? "#08d665" : "transparent",
                border: `1px solid ${currentPage === n ? "#08d665" : "rgba(255,255,255,0.1)"}`,
                color: currentPage === n ? "#fff" : "#999",
                fontSize: "13px",
                fontWeight: 700,
                cursor: "pointer",
                transition: "all .3s",
              }}
            >
              {n}
            </button>
          ))}

          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "40px",
              height: "40px",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.1)",
              color: currentPage === totalPages ? "#333" : "#999",
              cursor: currentPage === totalPages ? "not-allowed" : "pointer",
              transition: "all .3s",
            }}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
