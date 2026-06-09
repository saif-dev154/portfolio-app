"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Plus, Edit, Trash2, ExternalLink, Star } from "lucide-react";
import type { Project } from "@/types";

export default function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  const load = async () => {
    const r = await fetch("/api/projects");
    if (r.ok) setProjects((await r.json()).data);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const del = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    setDeleting(id);
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    await load(); setDeleting(null);
  };
  const toggleFeatured = async (p: Project) => {
    await fetch(`/api/projects/${p.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ featured: !p.featured }) });
    load();
  };
  const toggleStatus = async (p: Project) => {
    await fetch(`/api/projects/${p.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: p.status === "published" ? "draft" : "published" }) });
    load();
  };

  if (loading) return <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "200px", color: "#44445a" }}>Loading…</div>;

  return (
    <div>
      <div className="adm-page-header">
        <h1 className="adm-page-title">Projects</h1>
        <Link href="/admin/projects/new" className="adm-btn adm-btn-primary">
          <Plus size={15} /> Add Project
        </Link>
      </div>

      <div className="adm-card">
        <table className="adm-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th>Featured</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map(p => (
              <tr key={p.id}>
                <td>
                  <div className="cell-title">{p.title}</div>
                  <div className="cell-sub">{p.shortDesc}</div>
                </td>
                <td><span className="adm-badge adm-badge-green">{p.category}</span></td>
                <td>
                  <button onClick={() => toggleStatus(p)} className={`adm-badge ${p.status === "published" ? "adm-badge-green" : "adm-badge-gray"}`} style={{ border: "none", cursor: "pointer" }}>
                    {p.status}
                  </button>
                </td>
                <td>
                  <button onClick={() => toggleFeatured(p)} style={{ background: "none", border: "none", cursor: "pointer", padding: "4px" }}>
                    <Star size={16} color={p.featured ? "#fbbf24" : "#44445a"} fill={p.featured ? "#fbbf24" : "none"} />
                  </button>
                </td>
                <td>
                  <div className="cell-actions">
                    {p.liveUrl && (
                      <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="adm-btn adm-btn-icon link"><ExternalLink size={13} /></a>
                    )}
                    <Link href={`/admin/projects/${p.id}`} className="adm-btn adm-btn-icon edit"><Edit size={13} /></Link>
                    <button onClick={() => del(p.id)} disabled={deleting === p.id} className="adm-btn adm-btn-icon del">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
