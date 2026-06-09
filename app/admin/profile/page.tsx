"use client";
import { useEffect, useState } from "react";
import { Save } from "lucide-react";

interface ProfileForm {
  heroTitle: string; heroSubtitle: string; aboutBio: string; profilePhoto: string;
  stats: { experience: string; projects: string; clients: string; technologies: string };
  socialLinks: { linkedin: string; email: string; phone: string; location: string };
}

const blank: ProfileForm = {
  heroTitle: "", heroSubtitle: "", aboutBio: "", profilePhoto: "",
  stats: { experience: "", projects: "", clients: "", technologies: "" },
  socialLinks: { linkedin: "", email: "", phone: "", location: "" },
};

export default function AdminProfile() {
  const [form, setForm] = useState<ProfileForm>(blank);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/profile").then(r => r.json()).then(({ data }) => {
      if (data) setForm({ heroTitle: data.heroTitle || "", heroSubtitle: data.heroSubtitle || "", aboutBio: data.aboutBio || "", profilePhoto: data.profilePhoto || "", stats: data.stats || blank.stats, socialLinks: data.socialLinks || blank.socialLinks });
      setLoading(false);
    });
  }, []);

  const save = async () => {
    setSaving(true);
    const r = await fetch("/api/profile", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    if (r.ok) { setToast("Profile saved!"); setTimeout(() => setToast(null), 3000); }
    setSaving(false);
  };

  if (loading) return <div style={{ padding: "60px", textAlign: "center", color: "#44445a" }}>Loading…</div>;

  return (
    <div style={{ maxWidth: "760px" }}>
      <div className="adm-page-header">
        <h1 className="adm-page-title">Profile Settings</h1>
      </div>

      {toast && <div className="adm-toast-ok">{toast}</div>}

      {/* Hero */}
      <div className="adm-form-section">
        <div className="adm-form-section-title">Hero Section</div>
        <div className="adm-form-section-body">
          <div className="adm-form-group">
            <label className="adm-label">Hero Title</label>
            <input value={form.heroTitle} onChange={e => setForm({ ...form, heroTitle: e.target.value })} className="adm-input" placeholder="e.g. Transforming Ideas Into Exceptional Digital Products" />
          </div>
          <div className="adm-form-group" style={{ marginBottom: 0 }}>
            <label className="adm-label">Hero Subtitle</label>
            <input value={form.heroSubtitle} onChange={e => setForm({ ...form, heroSubtitle: e.target.value })} className="adm-input" placeholder="e.g. Full Stack Developer" />
          </div>
        </div>
      </div>

      {/* About */}
      <div className="adm-form-section">
        <div className="adm-form-section-title">About Section</div>
        <div className="adm-form-section-body">
          <div className="adm-form-group">
            <label className="adm-label">Bio</label>
            <textarea value={form.aboutBio} onChange={e => setForm({ ...form, aboutBio: e.target.value })} rows={5} className="adm-input" style={{ resize: "vertical" }} />
          </div>
          <div className="adm-form-group" style={{ marginBottom: 0 }}>
            <label className="adm-label">Profile Photo URL</label>
            <input value={form.profilePhoto} onChange={e => setForm({ ...form, profilePhoto: e.target.value })} className="adm-input" placeholder="Cloudinary URL" />
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="adm-form-section">
        <div className="adm-form-section-title">Stats</div>
        <div className="adm-form-section-body">
          <div className="adm-input-row col2">
            {(["experience","projects","clients","technologies"] as const).map(k => (
              <div key={k}>
                <label className="adm-label" style={{ textTransform: "capitalize" }}>{k}</label>
                <input value={form.stats[k]} onChange={e => setForm({ ...form, stats: { ...form.stats, [k]: e.target.value } })} className="adm-input" placeholder="e.g. 4+" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Social */}
      <div className="adm-form-section">
        <div className="adm-form-section-title">Social Links</div>
        <div className="adm-form-section-body">
          {(["linkedin","email","phone","location"] as const).map(k => (
            <div key={k} className="adm-form-group" style={{ marginBottom: k === "location" ? 0 : "14px" }}>
              <label className="adm-label" style={{ textTransform: "capitalize" }}>{k}</label>
              <input value={form.socialLinks[k]} onChange={e => setForm({ ...form, socialLinks: { ...form.socialLinks, [k]: e.target.value } })} className="adm-input" />
            </div>
          ))}
        </div>
      </div>

      <button onClick={save} disabled={saving} className="adm-btn adm-btn-primary" style={{ fontSize: "14px", padding: "12px 28px" }}>
        <Save size={15} />
        {saving ? "Saving…" : "Save Profile"}
      </button>
    </div>
  );
}
