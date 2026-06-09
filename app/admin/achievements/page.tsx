"use client";
import { useEffect, useState } from "react";
import { Plus, Trash2, Edit, Check, X } from "lucide-react";
import type { Achievement } from "@/types";

const ICONS = ["trophy", "code", "award", "star"];

export default function AdminAchievements() {
  const [list, setList] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Achievement | null>(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", icon: "trophy", order: 0 });

  const load = async () => {
    const r = await fetch("/api/achievements");
    if (r.ok) setList((await r.json()).data);
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const add = async () => {
    const r = await fetch("/api/achievements", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    if (r.ok) { setAdding(false); load(); }
  };
  const update = async () => {
    if (!editing) return;
    await fetch(`/api/achievements/${editing.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    setEditing(null); load();
  };
  const del = async (id: string) => {
    if (!confirm("Delete?")) return;
    await fetch(`/api/achievements/${id}`, { method: "DELETE" }); load();
  };

  if (loading) return <div style={{ padding: "60px", textAlign: "center", color: "#44445a" }}>Loading…</div>;

  return (
    <div>
      <div className="adm-page-header">
        <h1 className="adm-page-title">Achievements</h1>
        <button onClick={() => setAdding(!adding)} className="adm-btn adm-btn-primary">
          <Plus size={15} /> Add Achievement
        </button>
      </div>

      {adding && (
        <div className="adm-form-section" style={{ marginBottom: "20px" }}>
          <div className="adm-form-section-title">New Achievement</div>
          <div className="adm-form-section-body">
            <div className="adm-form-group">
              <label className="adm-label">Title</label>
              <input value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="adm-input" placeholder="Achievement title" />
            </div>
            <div className="adm-form-group">
              <label className="adm-label">Description</label>
              <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} className="adm-input" style={{ resize: "vertical" }} placeholder="Short description" />
            </div>
            <div style={{ display: "flex", gap: "14px", marginBottom: "18px" }}>
              <div style={{ flex: 1 }}>
                <label className="adm-label">Icon</label>
                <select value={form.icon} onChange={e => setForm({ ...form, icon: e.target.value })} className="adm-input">
                  {ICONS.map(i => <option key={i}>{i}</option>)}
                </select>
              </div>
              <div style={{ width: "100px" }}>
                <label className="adm-label">Order</label>
                <input type="number" value={form.order} onChange={e => setForm({ ...form, order: +e.target.value })} className="adm-input" />
              </div>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={add} className="adm-btn adm-btn-primary">Save</button>
              <button onClick={() => setAdding(false)} className="adm-btn adm-btn-ghost">Cancel</button>
            </div>
          </div>
        </div>
      )}

      <div className="adm-card">
        <table className="adm-table">
          <thead>
            <tr><th>Icon</th><th>Title</th><th>Description</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {list.map(ach => (
              <tr key={ach.id}>
                {editing?.id === ach.id ? (
                  <>
                    <td>
                      <select value={editing.icon} onChange={e => setEditing({ ...editing, icon: e.target.value })} className="adm-input" style={{ width: "120px" }}>
                        {ICONS.map(i => <option key={i}>{i}</option>)}
                      </select>
                    </td>
                    <td><input value={editing.title} onChange={e => setEditing({ ...editing, title: e.target.value })} className="adm-input" /></td>
                    <td><textarea value={editing.description} onChange={e => setEditing({ ...editing, description: e.target.value })} rows={2} className="adm-input" style={{ resize: "none" }} /></td>
                    <td>
                      <div className="cell-actions">
                        <button onClick={update} className="adm-btn adm-btn-icon edit"><Check size={13} /></button>
                        <button onClick={() => setEditing(null)} className="adm-btn adm-btn-icon del"><X size={13} /></button>
                      </div>
                    </td>
                  </>
                ) : (
                  <>
                    <td><span className="adm-badge adm-badge-amber">{ach.icon}</span></td>
                    <td className="cell-title">{ach.title}</td>
                    <td style={{ maxWidth: "360px" }}>
                      <span style={{ fontSize: "13px", color: "#6a6a80", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{ach.description}</span>
                    </td>
                    <td>
                      <div className="cell-actions">
                        <button onClick={() => setEditing(ach)} className="adm-btn adm-btn-icon edit"><Edit size={13} /></button>
                        <button onClick={() => del(ach.id)} className="adm-btn adm-btn-icon del"><Trash2 size={13} /></button>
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
