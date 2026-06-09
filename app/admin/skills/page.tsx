"use client";
import { useEffect, useState } from "react";
import { Plus, Trash2, Edit, Check, X } from "lucide-react";
import type { Skill } from "@/types";

const CATS = ["All", "Frontend", "Backend", "Database", "Tools"];

export default function AdminSkills() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [cat, setCat] = useState("All");
  const [editing, setEditing] = useState<Skill | null>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: "", icon: "", category: "Frontend", order: 0 });

  const load = async () => {
    const r = await fetch("/api/skills");
    if (r.ok) setSkills((await r.json()).data);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const filtered = cat === "All" ? skills : skills.filter(s => s.category === cat);

  const add = async () => {
    const r = await fetch("/api/skills", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    if (r.ok) { setAdding(false); setForm({ name: "", icon: "", category: "Frontend", order: 0 }); load(); }
  };
  const update = async () => {
    if (!editing) return;
    await fetch(`/api/skills/${editing.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    setEditing(null); load();
  };
  const del = async (id: string) => {
    if (!confirm("Delete this skill?")) return;
    await fetch(`/api/skills/${id}`, { method: "DELETE" }); load();
  };

  if (loading) return <div style={{ padding: "60px", textAlign: "center", color: "#44445a" }}>Loading…</div>;

  return (
    <div>
      <div className="adm-page-header">
        <h1 className="adm-page-title">Skills</h1>
        <button onClick={() => setAdding(true)} className="adm-btn adm-btn-primary">
          <Plus size={15} /> Add Skill
        </button>
      </div>

      {/* Add row */}
      {adding && (
        <div className="adm-card" style={{ marginBottom: "20px" }}>
          <div className="adm-form-section-title">New Skill</div>
          <div style={{ padding: "20px", display: "grid", gridTemplateColumns: "1fr 1fr 160px 90px auto auto", gap: "10px", alignItems: "center" }}>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Name" className="adm-input" />
            <input value={form.icon} onChange={e => setForm({ ...form, icon: e.target.value })} placeholder="Icon key (e.g. react)" className="adm-input" />
            <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} className="adm-input">
              {["Frontend","Backend","Database","Tools"].map(c => <option key={c}>{c}</option>)}
            </select>
            <input type="number" value={form.order} onChange={e => setForm({ ...form, order: +e.target.value })} placeholder="Order" className="adm-input" />
            <button onClick={add} className="adm-btn adm-btn-primary adm-btn-sm"><Check size={14} /></button>
            <button onClick={() => setAdding(false)} className="adm-btn adm-btn-ghost adm-btn-sm"><X size={14} /></button>
          </div>
        </div>
      )}

      {/* Filter tabs */}
      <div className="adm-tabs">
        {CATS.map(c => (
          <button key={c} onClick={() => setCat(c)} className={`adm-tab${cat === c ? " active" : ""}`}>{c}</button>
        ))}
      </div>

      <div className="adm-card">
        <table className="adm-table">
          <thead>
            <tr><th>Name</th><th>Icon Key</th><th>Category</th><th>Order</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map(skill => (
              <tr key={skill.id}>
                {editing?.id === skill.id ? (
                  <>
                    <td><input value={editing.name} onChange={e => setEditing({ ...editing, name: e.target.value })} className="adm-input" /></td>
                    <td><input value={editing.icon} onChange={e => setEditing({ ...editing, icon: e.target.value })} className="adm-input" /></td>
                    <td>
                      <select value={editing.category} onChange={e => setEditing({ ...editing, category: e.target.value })} className="adm-input">
                        {["Frontend","Backend","Database","Tools"].map(c => <option key={c}>{c}</option>)}
                      </select>
                    </td>
                    <td><input type="number" value={editing.order} onChange={e => setEditing({ ...editing, order: +e.target.value })} className="adm-input" style={{ width: "80px" }} /></td>
                    <td>
                      <div className="cell-actions">
                        <button onClick={update} className="adm-btn adm-btn-icon edit"><Check size={13} /></button>
                        <button onClick={() => setEditing(null)} className="adm-btn adm-btn-icon del"><X size={13} /></button>
                      </div>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="cell-title">{skill.name}</td>
                    <td className="cell-muted">{skill.icon}</td>
                    <td>
                      <span className={`adm-badge ${skill.category === "Frontend" ? "adm-badge-blue" : skill.category === "Backend" ? "adm-badge-green" : skill.category === "Database" ? "adm-badge-purple" : "adm-badge-amber"}`}>
                        {skill.category}
                      </span>
                    </td>
                    <td className="cell-muted">{skill.order}</td>
                    <td>
                      <div className="cell-actions">
                        <button onClick={() => setEditing(skill)} className="adm-btn adm-btn-icon edit"><Edit size={13} /></button>
                        <button onClick={() => del(skill.id)} className="adm-btn adm-btn-icon del"><Trash2 size={13} /></button>
                      </div>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
