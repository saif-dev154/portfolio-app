"use client";
import { useEffect, useState } from "react";
import { Plus, Trash2, Edit, Check, X } from "lucide-react";
import type { Experience } from "@/types";

const blank = { company: "", role: "", startDate: "", endDate: "", order: 0, bullets: [""] };

export default function AdminExperience() {
  const [list, setList] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Experience | null>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState(blank);

  const load = async () => {
    const r = await fetch("/api/experience");
    if (r.ok) setList((await r.json()).data);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const save = async () => {
    await fetch("/api/experience", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, bullets: form.bullets.filter(Boolean) }) });
    setAdding(false); setForm(blank); load();
  };
  const update = async () => {
    if (!editing) return;
    await fetch(`/api/experience/${editing.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    setEditing(null); load();
  };
  const del = async (id: string) => {
    if (!confirm("Delete?")) return;
    await fetch(`/api/experience/${id}`, { method: "DELETE" }); load();
  };

  const BulletEditor = ({ bullets, onChange }: { bullets: string[]; onChange: (b: string[]) => void }) => (
    <div>
      {bullets.map((b, i) => (
        <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "8px" }}>
          <input value={b} onChange={e => { const a = [...bullets]; a[i] = e.target.value; onChange(a); }} className="adm-input" placeholder={`Bullet ${i + 1}`} style={{ flex: 1 }} />
          <button type="button" onClick={() => onChange(bullets.filter((_, j) => j !== i))} className="adm-btn adm-btn-icon del"><X size={13} /></button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...bullets, ""])} className="adm-btn adm-btn-ghost adm-btn-sm" style={{ marginTop: "4px" }}>
        <Plus size={12} /> Add bullet
      </button>
    </div>
  );

  if (loading) return <div style={{ padding: "60px", textAlign: "center", color: "#44445a" }}>Loading…</div>;

  return (
    <div>
      <div className="adm-page-header">
        <h1 className="adm-page-title">Experience</h1>
        <button onClick={() => setAdding(!adding)} className="adm-btn adm-btn-primary">
          <Plus size={15} /> Add Entry
        </button>
      </div>

      {/* Add form */}
      {adding && (
        <div className="adm-form-section" style={{ marginBottom: "20px" }}>
          <div className="adm-form-section-title">New Experience</div>
          <div className="adm-form-section-body">
            <div className="adm-input-row col2" style={{ marginBottom: "14px" }}>
              <div><label className="adm-label">Company</label><input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} className="adm-input" /></div>
              <div><label className="adm-label">Role</label><input value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} className="adm-input" /></div>
              <div><label className="adm-label">Start Date</label><input value={form.startDate} onChange={e => setForm({ ...form, startDate: e.target.value })} className="adm-input" placeholder="e.g. Jan 2023" /></div>
              <div><label className="adm-label">End Date</label><input value={form.endDate} onChange={e => setForm({ ...form, endDate: e.target.value })} className="adm-input" placeholder="e.g. Present" /></div>
            </div>
            <label className="adm-label">Bullet Points</label>
            <BulletEditor bullets={form.bullets} onChange={b => setForm({ ...form, bullets: b })} />
            <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
              <button onClick={save} className="adm-btn adm-btn-primary">Save Entry</button>
              <button onClick={() => setAdding(false)} className="adm-btn adm-btn-ghost">Cancel</button>
            </div>
          </div>
        </div>
      )}

      {/* Cards */}
      {list.map(exp => (
        <div key={exp.id} className="adm-exp-card">
          {editing?.id === exp.id ? (
            <div>
              <div className="adm-input-row col2" style={{ marginBottom: "14px" }}>
                <div><label className="adm-label">Company</label><input value={editing.company} onChange={e => setEditing({ ...editing, company: e.target.value })} className="adm-input" /></div>
                <div><label className="adm-label">Role</label><input value={editing.role} onChange={e => setEditing({ ...editing, role: e.target.value })} className="adm-input" /></div>
                <div><label className="adm-label">Start Date</label><input value={editing.startDate} onChange={e => setEditing({ ...editing, startDate: e.target.value })} className="adm-input" /></div>
                <div><label className="adm-label">End Date</label><input value={editing.endDate} onChange={e => setEditing({ ...editing, endDate: e.target.value })} className="adm-input" /></div>
              </div>
              <label className="adm-label">Bullet Points</label>
              <BulletEditor bullets={editing.bullets} onChange={b => setEditing({ ...editing, bullets: b })} />
              <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                <button onClick={update} className="adm-btn adm-btn-primary"><Check size={14} /> Save</button>
                <button onClick={() => setEditing(null)} className="adm-btn adm-btn-ghost">Cancel</button>
              </div>
            </div>
          ) : (
            <div>
              <div className="adm-exp-header">
                <div>
                  <div className="adm-exp-company">{exp.company}</div>
                  <div className="adm-exp-role">{exp.role}</div>
                  <div className="adm-exp-dates">{exp.startDate} — {exp.endDate}</div>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button onClick={() => setEditing(exp)} className="adm-btn adm-btn-icon edit"><Edit size={13} /></button>
                  <button onClick={() => del(exp.id)} className="adm-btn adm-btn-icon del"><Trash2 size={13} /></button>
                </div>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {exp.bullets.map((b, i) => (
                  <li key={i} className="adm-exp-bullet">{b}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
