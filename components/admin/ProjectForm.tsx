"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { X, Plus, Save, ArrowLeft, Upload, ImageIcon } from "lucide-react";
import type { Project } from "@/types";

interface ProjectFormProps {
  project?: Partial<Project>;
  isEdit?: boolean;
}

const field: React.CSSProperties = {
  width: "100%",
  padding: "11px 16px",
  borderRadius: "8px",
  fontSize: "14px",
  outline: "none",
  background: "#1a1f28",
  border: "1px solid rgba(255,255,255,0.12)",
  color: "#e0e0e0",
  fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
  transition: "border-color .2s",
};

const label: React.CSSProperties = {
  display: "block",
  fontSize: "12px",
  fontWeight: 600,
  color: "#888",
  marginBottom: "8px",
  letterSpacing: "0.5px",
  textTransform: "uppercase",
  fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
};

const section: React.CSSProperties = {
  background: "#12161c",
  border: "1px solid rgba(255,255,255,0.08)",
  borderRadius: "12px",
  padding: "24px",
};

export default function ProjectForm({ project, isEdit }: ProjectFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);
  const [techInput, setTechInput] = useState("");
  const [uploadingMain, setUploadingMain] = useState(false);
  const [uploadingExtra, setUploadingExtra] = useState(false);
  const [previewMain, setPreviewMain] = useState<string>("");
  const [extraPreviews, setExtraPreviews] = useState<Array<{ blobUrl: string; uploading: boolean; error: boolean }>>([]);
  const mainFileRef = useRef<HTMLInputElement>(null);
  const extraFileRef = useRef<HTMLInputElement>(null);
  const [customCategory, setCustomCategory] = useState(
    project?.category && !["SaaS","Payroll","Recruitment","Bakery","Other"].includes(project.category)
      ? project.category : ""
  );
  const [form, setForm] = useState({
    title: project?.title || "",
    category: project?.category && ["SaaS","Payroll","Recruitment","Bakery","Other"].includes(project.category) ? project.category : project?.category ? "Other" : "SaaS",
    shortDesc: project?.shortDesc || "",
    fullDesc: project?.fullDesc || "",
    techStack: project?.techStack || ([] as string[]),
    liveUrl: project?.liveUrl || "",
    githubUrl: project?.githubUrl || "",
    image: project?.image || "",
    images: project?.images || ([] as string[]),
    featured: project?.featured ?? false,
    status: project?.status || "published",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const addTech = () => {
    const t = techInput.trim();
    if (t && !form.techStack.includes(t)) {
      setForm(prev => ({ ...prev, techStack: [...prev.techStack, t] }));
      setTechInput("");
    }
  };

  const removeTech = (tech: string) => {
    setForm(prev => ({ ...prev, techStack: prev.techStack.filter(t => t !== tech) }));
  };

  const removeImg = (url: string) => {
    setForm(prev => ({ ...prev, images: prev.images.filter(i => i !== url) }));
  };

  const uploadFile = async (file: File, target: "main" | "extra", blobUrl?: string) => {
    if (target === "main") setUploadingMain(true);
    else setUploadingExtra(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.url) {
        if (target === "main") {
          setForm(prev => ({ ...prev, image: data.url }));
          setPreviewMain("");
        } else {
          setForm(prev => ({ ...prev, images: [...prev.images, data.url] }));
          setExtraPreviews(prev => prev.filter(p => p.blobUrl !== blobUrl));
        }
      } else {
        if (target === "extra" && blobUrl) {
          setExtraPreviews(prev => prev.map(p => p.blobUrl === blobUrl ? { ...p, uploading: false, error: true } : p));
        }
        setToast({ msg: data.error || "Upload failed", ok: false });
      }
    } catch {
      if (target === "extra" && blobUrl) {
        setExtraPreviews(prev => prev.map(p => p.blobUrl === blobUrl ? { ...p, uploading: false, error: true } : p));
      }
      setToast({ msg: "Upload failed — check Cloudinary settings", ok: false });
    } finally {
      if (target === "main") setUploadingMain(false);
      else setUploadingExtra(false);
    }
  };

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (form.category === "Other" && !customCategory.trim()) {
      setToast({ msg: "Please enter a custom category name.", ok: false });
      return;
    }
    setLoading(true);
    const url = isEdit ? `/api/projects/${project?.id}` : "/api/projects";
    const method = isEdit ? "PUT" : "POST";
    const payload = { ...form, category: form.category === "Other" ? customCategory.trim() : form.category };
    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      setToast({ msg: isEdit ? "Project updated!" : "Project created!", ok: true });
      setTimeout(() => router.push("/admin/projects"), 1200);
    } else {
      setToast({ msg: "Something went wrong. Please try again.", ok: false });
    }
    setLoading(false);
  };

  const focusField = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "rgba(8,214,101,0.5)";
  };
  const blurField = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
  };

  return (
    <div style={{ maxWidth: "800px" }}>
      {/* Page header */}
      <div style={{ display: "flex", alignItems: "center", gap: "16px", marginBottom: "28px" }}>
        <button
          type="button"
          onClick={() => router.back()}
          style={{
            display: "flex", alignItems: "center", gap: "6px",
            padding: "8px 14px", borderRadius: "8px",
            border: "1px solid rgba(255,255,255,0.1)",
            background: "transparent", color: "#888",
            fontSize: "13px", cursor: "pointer", transition: "all .2s",
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = "#888"; }}
        >
          <ArrowLeft size={14} />
          Back
        </button>
        <h2 style={{
          fontSize: "20px", fontWeight: 700, color: "#fff",
          fontFamily: "var(--font-dm-sans),'DM Sans',sans-serif",
        }}>
          {isEdit ? "Edit Project" : "Add New Project"}
        </h2>
      </div>

      {/* Toast */}
      {toast && (
        <div style={{
          marginBottom: "20px", padding: "14px 18px", borderRadius: "8px",
          fontSize: "13px", fontWeight: 500,
          background: toast.ok ? "rgba(8,214,101,0.08)" : "rgba(239,68,68,0.08)",
          border: `1px solid ${toast.ok ? "rgba(8,214,101,0.25)" : "rgba(239,68,68,0.25)"}`,
          color: toast.ok ? "#08d665" : "#ef4444",
        }}>
          {toast.msg}
        </div>
      )}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

        {/* Basic info */}
        <div style={section}>
          <p style={{ fontSize: "13px", fontWeight: 600, color: "#08d665", marginBottom: "20px", letterSpacing: "1px", textTransform: "uppercase" }}>
            Basic Information
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div>
              <label style={label}>Title *</label>
              <input name="title" required value={form.title} onChange={handleChange}
                style={field} placeholder="Project title"
                onFocus={focusField} onBlur={blurField} />
            </div>
            <div>
              <label style={label}>Category *</label>
              <select name="category" value={form.category} onChange={handleChange}
                style={{ ...field, cursor: "pointer" }}
                onFocus={focusField} onBlur={blurField}>
                {["SaaS", "Payroll", "Recruitment", "Bakery", "Other"].map(c => (
                  <option key={c} value={c} style={{ background: "#1a1f28" }}>{c}</option>
                ))}
              </select>
              {form.category === "Other" && (
                <div style={{ marginTop: "10px" }}>
                  <input
                    value={customCategory}
                    onChange={e => setCustomCategory(e.target.value)}
                    placeholder="Enter custom category name…"
                    style={field}
                    onFocus={focusField} onBlur={blurField}
                    autoFocus
                  />
                </div>
              )}
            </div>
            <div>
              <label style={label}>Short Description *</label>
              <textarea name="shortDesc" required rows={2} value={form.shortDesc} onChange={handleChange}
                style={{ ...field, resize: "none" }} placeholder="One-line summary shown on project cards"
                onFocus={focusField} onBlur={blurField} />
            </div>
            <div>
              <label style={label}>Full Description *</label>
              <textarea name="fullDesc" required rows={6} value={form.fullDesc} onChange={handleChange}
                style={{ ...field, resize: "vertical" }} placeholder="Detailed description of the project"
                onFocus={focusField} onBlur={blurField} />
            </div>
          </div>
        </div>

        {/* Tech stack */}
        <div style={section}>
          <p style={{ fontSize: "13px", fontWeight: 600, color: "#08d665", marginBottom: "20px", letterSpacing: "1px", textTransform: "uppercase" }}>
            Tech Stack
          </p>
          <div style={{ display: "flex", gap: "10px", marginBottom: "12px" }}>
            <input
              value={techInput}
              onChange={e => setTechInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") { e.preventDefault(); addTech(); } }}
              placeholder="Type a technology and press Enter"
              style={{ ...field, flex: 1 }}
              onFocus={focusField} onBlur={blurField}
            />
            <button type="button" onClick={addTech} style={{
              display: "flex", alignItems: "center", justifyContent: "center",
              width: "42px", height: "42px", borderRadius: "8px",
              background: "#08d665", border: "none", color: "#fff", cursor: "pointer",
              flexShrink: 0,
            }}>
              <Plus size={16} />
            </button>
          </div>
          {form.techStack.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {form.techStack.map(tech => (
                <span key={tech} style={{
                  display: "inline-flex", alignItems: "center", gap: "6px",
                  padding: "5px 12px", borderRadius: "20px",
                  background: "rgba(8,214,101,0.08)",
                  border: "1px solid rgba(8,214,101,0.2)",
                  color: "#08d665", fontSize: "12px", fontWeight: 600,
                }}>
                  {tech}
                  <button type="button" onClick={() => removeTech(tech)} style={{
                    display: "flex", alignItems: "center",
                    background: "none", border: "none", color: "#08d665", cursor: "pointer", padding: 0,
                  }}>
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Links */}
        <div style={section}>
          <p style={{ fontSize: "13px", fontWeight: 600, color: "#08d665", marginBottom: "20px", letterSpacing: "1px", textTransform: "uppercase" }}>
            Links & Media
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div>
              <label style={label}>Live URL</label>
              <input name="liveUrl" value={form.liveUrl} onChange={handleChange}
                style={field} placeholder="https://..."
                onFocus={focusField} onBlur={blurField} />
            </div>
            <div>
              <label style={label}>GitHub URL</label>
              <input name="githubUrl" value={form.githubUrl} onChange={handleChange}
                style={field} placeholder="https://github.com/..."
                onFocus={focusField} onBlur={blurField} />
            </div>
          </div>
          {/* Main image upload */}
          <div style={{ marginTop: "16px" }}>
            <label style={label}>Main Image</label>
            <input
              ref={mainFileRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={e => {
              const f = e.target.files?.[0];
              if (f) {
                setPreviewMain(URL.createObjectURL(f));
                uploadFile(f, "main");
              }
              e.target.value = "";
            }}
            />
            {(form.image || previewMain) ? (
              <div style={{ position: "relative", borderRadius: "8px", overflow: "hidden", border: "1px solid rgba(255,255,255,0.1)" }}>
                <img
                  src={form.image || previewMain}
                  alt="main"
                  style={{ width: "100%", maxHeight: "200px", objectFit: "cover", display: "block" }}
                />
                {/* Uploading overlay */}
                {uploadingMain && (
                  <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.65)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                    <Upload size={20} color="#08d665" />
                    <span style={{ fontSize: "13px", color: "#08d665", fontWeight: 600 }}>Uploading…</span>
                  </div>
                )}
                {/* Action buttons */}
                {!uploadingMain && (
                  <div style={{ position: "absolute", top: "8px", right: "8px", display: "flex", gap: "6px" }}>
                    <button type="button" onClick={() => mainFileRef.current?.click()}
                      style={{ padding: "5px 10px", borderRadius: "6px", background: "rgba(0,0,0,0.75)", backdropFilter: "blur(4px)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", fontSize: "11px", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", fontWeight: 600 }}>
                      <Upload size={11} /> Change
                    </button>
                    <button type="button" onClick={() => { setForm(p => ({ ...p, image: "" })); setPreviewMain(""); }}
                      style={{ padding: "5px", borderRadius: "6px", background: "rgba(239,68,68,0.8)", backdropFilter: "blur(4px)", border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center" }}>
                      <X size={12} />
                    </button>
                  </div>
                )}
                {/* Status badge */}
                <div style={{ position: "absolute", bottom: "8px", left: "8px" }}>
                  {form.image ? (
                    <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1px", padding: "3px 8px", borderRadius: "4px", background: "rgba(8,214,101,0.85)", color: "#fff" }}>SAVED</span>
                  ) : (
                    <span style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1px", padding: "3px 8px", borderRadius: "4px", background: "rgba(255,170,0,0.85)", color: "#fff" }}>LOCAL PREVIEW</span>
                  )}
                </div>
              </div>
            ) : (
              <button type="button" onClick={() => mainFileRef.current?.click()} disabled={uploadingMain}
                style={{ width: "100%", padding: "32px 16px", borderRadius: "8px", border: "2px dashed rgba(255,255,255,0.1)", background: "rgba(255,255,255,0.02)", color: "#555", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", transition: "all .2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(8,214,101,0.4)"; (e.currentTarget as HTMLButtonElement).style.color = "#08d665"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.1)"; (e.currentTarget as HTMLButtonElement).style.color = "#555"; }}
              >
                {uploadingMain ? <><Upload size={22} /><span style={{ fontSize: "13px" }}>Uploading…</span></> : <><ImageIcon size={22} /><span style={{ fontSize: "13px" }}>Click to upload main image</span><span style={{ fontSize: "11px" }}>PNG, JPG, WebP</span></>}
              </button>
            )}
          </div>

          {/* Additional screenshots */}
          <div style={{ marginTop: "16px" }}>
            <label style={label}>Additional Screenshots</label>
            <input
              ref={extraFileRef}
              type="file"
              accept="image/*"
              style={{ display: "none" }}
              onChange={e => {
              const f = e.target.files?.[0];
              if (f) {
                const blobUrl = URL.createObjectURL(f);
                setExtraPreviews(prev => [...prev, { blobUrl, uploading: true, error: false }]);
                uploadFile(f, "extra", blobUrl);
              }
              e.target.value = "";
            }}
            />
            <button type="button" onClick={() => extraFileRef.current?.click()} disabled={uploadingExtra}
              style={{ width: "100%", padding: "18px 16px", borderRadius: "8px", border: "2px dashed rgba(255,255,255,0.08)", background: "rgba(255,255,255,0.02)", color: "#555", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", fontSize: "13px", marginBottom: "10px", transition: "all .2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(8,214,101,0.35)"; (e.currentTarget as HTMLButtonElement).style.color = "#08d665"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.08)"; (e.currentTarget as HTMLButtonElement).style.color = "#555"; }}
            >
              {uploadingExtra ? <><Upload size={15} /> Uploading…</> : <><Plus size={15} /> Add Screenshot</>}
            </button>
            {(form.images.length > 0 || extraPreviews.length > 0) && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "8px" }}>
                {/* Saved / uploaded screenshots */}
                {form.images.map((url, i) => (
                  <div key={url} style={{ position: "relative", borderRadius: "6px", overflow: "hidden", aspectRatio: "16/9", background: "#1a1f28" }}>
                    <img src={url} alt={`screenshot ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    <button type="button" onClick={() => removeImg(url)}
                      style={{ position: "absolute", top: "4px", right: "4px", width: "20px", height: "20px", borderRadius: "4px", background: "rgba(239,68,68,0.85)", border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <X size={11} />
                    </button>
                    <span style={{ position: "absolute", bottom: "5px", left: "6px", fontSize: "9px", fontWeight: 700, letterSpacing: "1px", padding: "2px 6px", borderRadius: "3px", background: "rgba(8,214,101,0.85)", color: "#fff" }}>SAVED</span>
                  </div>
                ))}
                {/* Local previews (uploading or failed) */}
                {extraPreviews.map(({ blobUrl, uploading, error }) => (
                  <div key={blobUrl} style={{ position: "relative", borderRadius: "6px", overflow: "hidden", aspectRatio: "16/9", background: "#1a1f28" }}>
                    <img src={blobUrl} alt="preview" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", opacity: uploading ? 0.5 : 1 }} />
                    {uploading && (
                      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "4px" }}>
                        <Upload size={14} color="#08d665" />
                        <span style={{ fontSize: "9px", color: "#08d665", fontWeight: 700 }}>UPLOADING</span>
                      </div>
                    )}
                    {error && (
                      <button type="button" onClick={() => setExtraPreviews(prev => prev.filter(p => p.blobUrl !== blobUrl))}
                        style={{ position: "absolute", top: "4px", right: "4px", width: "20px", height: "20px", borderRadius: "4px", background: "rgba(239,68,68,0.85)", border: "none", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <X size={11} />
                      </button>
                    )}
                    <span style={{ position: "absolute", bottom: "5px", left: "6px", fontSize: "9px", fontWeight: 700, letterSpacing: "1px", padding: "2px 6px", borderRadius: "3px", background: error ? "rgba(239,68,68,0.85)" : "rgba(255,170,0,0.85)", color: "#fff" }}>
                      {error ? "FAILED" : "LOCAL"}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Settings */}
        <div style={section}>
          <p style={{ fontSize: "13px", fontWeight: 600, color: "#08d665", marginBottom: "20px", letterSpacing: "1px", textTransform: "uppercase" }}>
            Settings
          </p>
          <div style={{ display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap" }}>
            <div>
              <label style={label}>Status</label>
              <select name="status" value={form.status} onChange={handleChange}
                style={{ ...field, width: "160px", cursor: "pointer" }}
                onFocus={focusField} onBlur={blurField}>
                <option value="published" style={{ background: "#1a1f28" }}>Published</option>
                <option value="draft" style={{ background: "#1a1f28" }}>Draft</option>
              </select>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "22px" }}>
              <div
                onClick={() => setForm(prev => ({ ...prev, featured: !prev.featured }))}
                style={{
                  width: "44px", height: "24px", borderRadius: "12px",
                  background: form.featured ? "#08d665" : "rgba(255,255,255,0.1)",
                  position: "relative", cursor: "pointer", transition: "background .2s",
                  flexShrink: 0,
                }}
              >
                <div style={{
                  position: "absolute", top: "3px",
                  left: form.featured ? "23px" : "3px",
                  width: "18px", height: "18px",
                  borderRadius: "50%", background: "#fff",
                  transition: "left .2s",
                }} />
              </div>
              <label style={{ ...label, marginBottom: 0, cursor: "pointer", textTransform: "none", fontSize: "13px" }}
                onClick={() => setForm(prev => ({ ...prev, featured: !prev.featured }))}>
                Featured Project
              </label>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: "flex", gap: "12px", paddingBottom: "8px" }}>
          <button
            type="submit"
            disabled={loading}
            style={{
              display: "inline-flex", alignItems: "center", gap: "8px",
              padding: "12px 28px", borderRadius: "8px",
              background: loading ? "#0aa34f" : "#08d665",
              border: "none", color: "#fff",
              fontSize: "14px", fontWeight: 600,
              cursor: loading ? "not-allowed" : "pointer",
              transition: "background .2s",
              fontFamily: "var(--font-dm-sans),'DM Sans',sans-serif",
            }}
          >
            <Save size={15} />
            {loading ? "Saving…" : (isEdit ? "Update Project" : "Create Project")}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            style={{
              padding: "12px 24px", borderRadius: "8px",
              border: "1px solid rgba(255,255,255,0.1)",
              background: "transparent", color: "#888",
              fontSize: "14px", fontWeight: 600,
              cursor: "pointer", transition: "all .2s",
              fontFamily: "var(--font-dm-sans),'DM Sans',sans-serif",
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = "#fff"; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = "#888"; }}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
