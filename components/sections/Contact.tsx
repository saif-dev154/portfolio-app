"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, ArrowRight } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import Swal from "sweetalert2";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import type { Profile, ContactFormData } from "@/types";

export default function Contact({ profile }: { profile: Profile }) {
  const [form, setForm] = useState<ContactFormData>({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (res.ok) {
        setForm({ name: "", email: "", subject: "", message: "" });
        await Swal.fire({
          title: "Message Sent!",
          text: "Thank you for reaching out. I'll get back to you as soon as possible.",
          icon: "success",
          background: "#141414",
          color: "#ffffff",
          iconColor: "#22c55e",
          confirmButtonText: "Awesome!",
          confirmButtonColor: "#1f5faa",
        });
      } else {
        const d = await res.json();
        await Swal.fire({
          title: "Oops!",
          text: d.error || "Something went wrong. Please try again.",
          icon: "error",
          background: "#141414",
          color: "#ffffff",
          iconColor: "#ef4444",
          confirmButtonText: "Try Again",
          confirmButtonColor: "#1f5faa",
        });
      }
    } catch {
      await Swal.fire({
        title: "Network Error",
        text: "Could not send your message. Please check your connection and try again.",
        icon: "error",
        background: "#141414",
        color: "#ffffff",
        iconColor: "#ef4444",
        confirmButtonText: "OK",
        confirmButtonColor: "#1f5faa",
      });
    } finally {
      setLoading(false);
    }
  };

  const CONTACTS = [
    { icon: Mail,       label: "Email",    val: profile.socialLinks.email,    href: `mailto:${profile.socialLinks.email}` },
    { icon: Phone,      label: "Phone",    val: profile.socialLinks.phone,    href: `tel:${profile.socialLinks.phone}` },
    { icon: MapPin,     label: "Location", val: profile.socialLinks.location, href: null },
    { icon: FaLinkedin, label: "LinkedIn", val: "Connect with me",            href: profile.socialLinks.linkedin },
  ];

  return (
    <section id="contact" style={{ background: "#0B0D0E", position: "relative", overflow: "hidden" }}>

      {/* Background orb */}
      <div style={{
        position: "absolute", top: "-120px", right: "-120px",
        width: "500px", height: "500px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(31,95,170,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ padding: "100px 0", position: "relative", zIndex: 1 }}>
        <div className="glint-container">

          {/* Header */}
          <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "48px", alignItems: "flex-end", marginBottom: "64px" }}>
            <div className="glint-heading">
              <strong className="filltext" aria-hidden="true">contact</strong>
              <small>GET IN TOUCH</small>
              <h2>LET&apos;S WORK <span>TOGETHER</span></h2>
            </div>
            <div className="info-content" style={{ alignSelf: "flex-end" }}>
              <p>Have a project in mind or want to explore opportunities? I&apos;m open to freelance work, collaborations, and full-time roles. Let&apos;s build something great together.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* Left — Contact cards */}
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginBottom: "20px" }}>
                {CONTACTS.map(({ icon: Icon, label, val, href }, idx) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    style={{
                      background: "#0f1214",
                      border: "1px solid rgba(255,255,255,0.06)",
                      borderRadius: "12px",
                      padding: "22px 18px",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={e => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.borderColor = "rgba(31,95,170,0.45)";
                      el.style.background = "#111926";
                      el.style.transform = "translateY(-4px)";
                      el.style.boxShadow = "0 12px 28px rgba(31,95,170,0.1)";
                    }}
                    onMouseLeave={e => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.borderColor = "rgba(255,255,255,0.06)";
                      el.style.background = "#0f1214";
                      el.style.transform = "translateY(0)";
                      el.style.boxShadow = "none";
                    }}
                  >
                    <div style={{
                      width: "40px", height: "40px",
                      background: "rgba(31,95,170,0.1)",
                      border: "1px solid rgba(31,95,170,0.22)",
                      borderRadius: "10px",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      marginBottom: "14px",
                    }}>
                      <Icon size={16} color="#1f5faa" />
                    </div>
                    <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1.8px", textTransform: "uppercase", color: "#404040", marginBottom: "5px" }}>
                      {label}
                    </div>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer"
                        style={{ color: "#c8c8c8", fontSize: "13px", fontWeight: 500, textDecoration: "none", lineHeight: 1.5, transition: "color 0.2s", display: "block", wordBreak: "break-word" as const }}
                        onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color = "#4a8fe0"}
                        onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color = "#c8c8c8"}
                      >{val}</a>
                    ) : (
                      <p style={{ color: "#c8c8c8", fontSize: "13px", fontWeight: 500, margin: 0, lineHeight: 1.5 }}>{val}</p>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Availability strip */}
              <div style={{
                display: "flex", alignItems: "center", gap: "12px",
                padding: "15px 18px",
                background: "rgba(34,197,94,0.04)",
                border: "1px solid rgba(34,197,94,0.14)",
                borderRadius: "10px",
              }}>
                <span style={{
                  width: "8px", height: "8px", borderRadius: "50%",
                  background: "#22c55e", flexShrink: 0, display: "inline-block",
                  boxShadow: "0 0 10px rgba(34,197,94,0.5)",
                }} />
                <span style={{ fontSize: "13px", color: "#888", lineHeight: 1.4 }}>
                  <strong style={{ color: "#4ade80", fontWeight: 600 }}>Currently available</strong> — open to freelance &amp; full-time roles.
                </span>
              </div>
            </motion.div>

            {/* Right — Form card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
              style={{
                background: "#0f1214",
                border: "1px solid rgba(255,255,255,0.06)",
                borderRadius: "16px",
                padding: "32px 28px",
              }}
            >
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                  <FieldGroup label="Your Name">
                    <input
                      name="name" required value={form.name} onChange={handleChange}
                      placeholder="Muhammad Saif"
                      style={inputBase()}
                      onFocus={e => { e.currentTarget.style.borderColor = "rgba(31,95,170,0.55)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(31,95,170,0.07)"; }}
                      onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.boxShadow = "none"; }}
                    />
                  </FieldGroup>
                  <FieldGroup label="Email Address">
                    <input
                      name="email" type="email" required value={form.email} onChange={handleChange}
                      placeholder="your@email.com"
                      style={inputBase()}
                      onFocus={e => { e.currentTarget.style.borderColor = "rgba(31,95,170,0.55)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(31,95,170,0.07)"; }}
                      onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.boxShadow = "none"; }}
                    />
                  </FieldGroup>
                </div>

                <FieldGroup label="Subject">
                  <input
                    name="subject" required value={form.subject} onChange={handleChange}
                    placeholder="Project inquiry / Job opportunity"
                    style={inputBase()}
                    onFocus={e => { e.currentTarget.style.borderColor = "rgba(31,95,170,0.55)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(31,95,170,0.07)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.boxShadow = "none"; }}
                  />
                </FieldGroup>

                <FieldGroup label="Message">
                  <textarea
                    name="message" required rows={5} value={form.message} onChange={handleChange}
                    placeholder="Tell me about your project, timeline, and budget..."
                    style={{ ...inputBase(), resize: "none" as const }}
                    onFocus={e => { e.currentTarget.style.borderColor = "rgba(31,95,170,0.55)"; e.currentTarget.style.boxShadow = "0 0 0 3px rgba(31,95,170,0.07)"; }}
                    onBlur={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.boxShadow = "none"; }}
                  />
                </FieldGroup>

                <motion.button
                  type="submit" disabled={loading}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    width: "100%", marginTop: "2px",
                    padding: "14px 24px",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                    fontSize: "13px", fontWeight: 700,
                    letterSpacing: "1.5px", textTransform: "uppercase",
                    color: "#fff",
                    background: loading ? "#1a4a8a" : "#1f5faa",
                    border: "none", borderRadius: "8px",
                    cursor: loading ? "not-allowed" : "pointer",
                    boxShadow: "0 4px 20px rgba(31,95,170,0.3)",
                    transition: "background 0.3s, box-shadow 0.3s, transform 0.2s",
                  }}
                  onMouseEnter={e => {
                    if (!loading) {
                      const el = e.currentTarget as HTMLButtonElement;
                      el.style.background = "#2970c4";
                      el.style.boxShadow = "0 4px 32px rgba(31,95,170,0.5)";
                      el.style.transform = "translateY(-1px)";
                    }
                  }}
                  onMouseLeave={e => {
                    if (!loading) {
                      const el = e.currentTarget as HTMLButtonElement;
                      el.style.background = "#1f5faa";
                      el.style.boxShadow = "0 4px 20px rgba(31,95,170,0.3)";
                      el.style.transform = "translateY(0)";
                    }
                  }}
                >
                  {loading ? <LoadingSpinner size="sm" /> : <Send size={14} />}
                  <span>{loading ? "Sending..." : "Send Message"}</span>
                  {!loading && <ArrowRight size={14} />}
                </motion.button>

              </form>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}

function FieldGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "7px" }}>
      <label style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1.8px", textTransform: "uppercase", color: "#484848" }}>
        {label}
      </label>
      {children}
    </div>
  );
}

function inputBase(): React.CSSProperties {
  return {
    width: "100%",
    padding: "11px 14px",
    fontSize: "14px",
    outline: "none",
    background: "#0B0D0E",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "8px",
    color: "#ddd",
    transition: "border-color 0.25s, box-shadow 0.25s",
    fontFamily: "inherit",
  };
}
