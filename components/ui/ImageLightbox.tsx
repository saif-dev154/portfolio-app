"use client";
import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

interface Props {
  mainImage?: string | null;
  images: string[];
  title: string;
}

export default function ImageLightbox({ mainImage, images, title }: Props) {
  const all = [mainImage, ...images].filter(Boolean) as string[];
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  const close = useCallback(() => setOpen(false), []);
  const prev = useCallback(() => setIdx(i => (i - 1 + all.length) % all.length), [all.length]);
  const next = useCallback(() => setIdx(i => (i + 1) % all.length), [all.length]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, close, prev, next]);

  const openAt = (i: number) => { setIdx(i); setOpen(true); };

  if (all.length === 0) return null;

  return (
    <>
      {/* ── Thumbnail grid ── */}
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${Math.min(all.length, 3)}, 1fr)`, gap: "10px", marginTop: "10px" }}>
        {all.slice(0, 3).map((url, i) => (
          <div
            key={url}
            onClick={() => openAt(i)}
            style={{ position: "relative", borderRadius: "8px", overflow: "hidden", aspectRatio: "16/9", cursor: "zoom-in", border: "1px solid rgba(255,255,255,0.06)", background: "#0a0c0d" }}
          >
            <img src={url} alt={`${title} screenshot ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", transition: "transform .3s" }} />
            {/* Hover overlay */}
            <div className="thumb-overlay" style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0)", display: "flex", alignItems: "center", justifyContent: "center", transition: "background .25s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = "rgba(0,0,0,0.45)"; (e.currentTarget.querySelector("svg") as SVGElement | null)?.setAttribute("style","opacity:1"); }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = "rgba(0,0,0,0)"; (e.currentTarget.querySelector("svg") as SVGElement | null)?.setAttribute("style","opacity:0"); }}
            >
              <ZoomIn size={24} color="#fff" style={{ opacity: 0, transition: "opacity .25s" }} />
            </div>
            <div style={{ position: "absolute", bottom: "6px", left: "8px", fontSize: "9px", fontWeight: 700, letterSpacing: "1.5px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" }}>
              {i === 0 && mainImage ? "Main View" : `Screenshot ${mainImage ? i : i + 1}`}
            </div>
            {all.length > 3 && i === 2 && (
              <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px", fontWeight: 700, color: "#fff" }}>
                +{all.length - 3}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* ── Lightbox modal ── */}
      {open && (
        <div
          onClick={close}
          style={{ position: "fixed", inset: 0, zIndex: 99999, background: "rgba(0,0,0,0.92)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}
        >
          {/* Close */}
          <button
            onClick={close}
            style={{ position: "absolute", top: "20px", right: "20px", width: "40px", height: "40px", borderRadius: "50%", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1 }}
          >
            <X size={18} />
          </button>

          {/* Counter */}
          <div style={{ position: "absolute", top: "24px", left: "50%", transform: "translateX(-50%)", fontSize: "12px", fontWeight: 600, color: "rgba(255,255,255,0.5)", letterSpacing: "2px", zIndex: 1 }}>
            {idx + 1} / {all.length}
          </div>

          {/* Prev button */}
          {all.length > 1 && (
            <button
              onClick={e => { e.stopPropagation(); prev(); }}
              style={{ position: "absolute", left: "20px", top: "50%", transform: "translateY(-50%)", width: "44px", height: "44px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1, transition: "background .2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(31,95,170,0.4)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.08)"; }}
            >
              <ChevronLeft size={22} />
            </button>
          )}

          {/* Image */}
          <div onClick={e => e.stopPropagation()} style={{ maxWidth: "90vw", maxHeight: "85vh", borderRadius: "10px", overflow: "hidden", boxShadow: "0 32px 80px rgba(0,0,0,0.8)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <img
              key={idx}
              src={all[idx]}
              alt={`${title} — ${idx + 1}`}
              style={{ display: "block", maxWidth: "90vw", maxHeight: "85vh", objectFit: "contain" }}
            />
          </div>

          {/* Next button */}
          {all.length > 1 && (
            <button
              onClick={e => { e.stopPropagation(); next(); }}
              style={{ position: "absolute", right: "20px", top: "50%", transform: "translateY(-50%)", width: "44px", height: "44px", borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.12)", color: "#fff", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1, transition: "background .2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(31,95,170,0.4)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.08)"; }}
            >
              <ChevronRight size={22} />
            </button>
          )}

          {/* Dot nav */}
          {all.length > 1 && (
            <div style={{ position: "absolute", bottom: "24px", left: "50%", transform: "translateX(-50%)", display: "flex", gap: "8px" }}>
              {all.map((_, i) => (
                <button
                  key={i}
                  onClick={e => { e.stopPropagation(); setIdx(i); }}
                  style={{ width: i === idx ? "20px" : "6px", height: "6px", borderRadius: "3px", background: i === idx ? "#1f5faa" : "rgba(255,255,255,0.25)", border: "none", cursor: "pointer", transition: "all .25s", padding: 0 }}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
