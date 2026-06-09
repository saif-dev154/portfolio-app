"use client";
import { useRef, useState, useEffect } from "react";
import { motion, type Variants } from "framer-motion";
import { Download, MapPin, Mail, Phone, User } from "lucide-react";
import type { Profile } from "@/types";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];
const slideLeft: Variants = {
  hidden: { opacity: 0, x: -80 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease } },
};
const slideRight: Variants = {
  hidden: { opacity: 0, x: 80 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease } },
};

function StatCounter({ value, label }: { value: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(0);
  const numeric = parseInt(value.replace(/\D/g, "")) || 0;
  const suffix = value.replace(/[0-9]/g, "");

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        const duration = 1200;
        const start = performance.now();
        const step = (now: number) => {
          const cur = Math.min(Math.round(((now - start) / duration) * numeric), numeric);
          setCount(cur);
          if (cur < numeric) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [numeric]);

  return (
    <div ref={ref} style={{
      textAlign: "center", padding: "28px 16px",
      background: "#0B0D0E",
      border: "1px solid rgba(255,255,255,0.05)",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: "linear-gradient(to right, transparent, #1f5faa, transparent)" }} />
      <div style={{ fontSize: "40px", fontWeight: 700, color: "#1f5faa", fontFamily: "var(--font-oswald), 'Oswald', sans-serif", lineHeight: 1 }}>
        {count}{suffix}
      </div>
      <div style={{ fontSize: "11px", color: "#555", textTransform: "uppercase", letterSpacing: "2px", marginTop: "8px" }}>
        {label}
      </div>
    </div>
  );
}

export default function About({ profile }: { profile: Profile }) {
  const details = [
    { icon: User,    label: "Name",     val: "Muhammad Saif Ur Rehman" },
    { icon: MapPin,  label: "Location", val: profile.socialLinks.location },
    { icon: Mail,    label: "Email",    val: profile.socialLinks.email },
    { icon: Phone,   label: "Phone",    val: profile.socialLinks.phone },
  ];

  return (
    <section id="about" style={{ background: "#131617", padding: "80px 0", overflow: "hidden" }}>
      <div className="glint-container">

        <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "60px", alignItems: "start", marginBottom: "64px" }}>

          {/* Left */}
          <motion.div className="glint-heading"
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={slideLeft}>
            <strong className="filltext" aria-hidden="true">about me</strong>
            <small>ABOUT ME</small>
            <h2>Full Stack <span>Developer</span></h2>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginTop: "40px" }}>
              {details.map(({ icon: Icon, label, val }) => (
                <div key={label} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                  <div style={{ width: "32px", height: "32px", background: "rgba(31,95,170,0.1)", border: "1px solid rgba(31,95,170,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: "2px" }}>
                    <Icon size={13} color="#1f5faa" />
                  </div>
                  <div>
                    <div style={{ fontSize: "10px", color: "#555", textTransform: "uppercase", letterSpacing: "1.5px", marginBottom: "2px" }}>{label}</div>
                    <div style={{ fontSize: "13px", color: "#ccc", lineHeight: "1.4" }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>

            <a href="/cv" style={{
              marginTop: "32px", textDecoration: "none",
              display: "inline-flex", alignItems: "center", gap: "8px",
              padding: "12px 24px", background: "#1f5faa", color: "#fff",
              fontSize: "12px", fontWeight: 600, letterSpacing: "1.5px",
              textTransform: "uppercase", border: "none",
              boxShadow: "0 0 20px rgba(31,95,170,0.3)", transition: "all 0.3s",
            }}>
              <Download size={15} />
              Download CV
            </a>
          </motion.div>

          {/* Right */}
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={slideRight}>
            <div className="info-content" style={{ marginBottom: "40px" }}>
              <p style={{ fontSize: "16px", lineHeight: "1.85", color: "#999" }}>{profile.aboutBio}</p>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <StatCounter value={profile.stats.experience}            label="Years Experience" />
              <StatCounter value={profile.stats.projects}              label="Projects Completed" />
              <StatCounter value={profile.stats.clients}               label="Happy Clients" />
              <StatCounter value={profile.stats.technologies ?? "15+"} label="Technologies" />
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
