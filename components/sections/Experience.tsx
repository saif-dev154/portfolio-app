"use client";
import { motion, type Variants } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import type { Experience } from "@/types";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 70 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 70 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

export default function Experience({ experience }: { experience: Experience[] }) {
  return (
    <section id="experience" style={{ background: "#131617", padding: "120px 0", overflow: "hidden" }}>
      <div className="glint-container">

        {/* Header */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end"
          style={{ marginBottom: "60px" }}
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
        >
          <div className="glint-heading">
            <strong className="filltext" aria-hidden="true">my career</strong>
            <small>WORK HISTORY</small>
            <h2>Where I&apos;ve <span>Worked</span></h2>
          </div>
          <div className="info-content" style={{ alignSelf: "flex-end" }}>
            <p>Building real-world solutions at companies delivering production systems used by thousands of users daily.</p>
          </div>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}
        >
          {experience.map((exp) => (
            <motion.div
              key={exp.id}
              variants={staggerItem}
              style={{ padding: "32px", background: "#0B0D0E", border: "1px solid rgba(255,255,255,0.07)", transition: "all .3s" }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderLeftWidth = "3px";
                (e.currentTarget as HTMLDivElement).style.borderLeftColor = "#1f5faa";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(-5px)";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderLeftWidth = "1px";
                (e.currentTarget as HTMLDivElement).style.borderLeftColor = "rgba(255,255,255,0.07)";
                (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
              }}
            >
              <div style={{ marginBottom: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap" as const, gap: "8px" }}>
                  <div>
                    <h3 style={{ fontSize: "20px", textTransform: "uppercase", color: "#fff", fontFamily: "var(--font-oswald), 'Oswald', sans-serif", fontWeight: 600, marginBottom: "4px" }}>
                      {exp.company}
                    </h3>
                    <p style={{ fontSize: "14px", color: "#1f5faa", fontWeight: 600, textTransform: "uppercase", marginBottom: "4px" }}>
                      {exp.role}
                    </p>
                    <span style={{ fontSize: "12px", color: "#555", textTransform: "uppercase", letterSpacing: "1px" }}>
                      {exp.startDate} — {exp.endDate}
                    </span>
                  </div>
                  {exp.endDate === "Present" && (
                    <span style={{ fontSize: "11px", fontWeight: 700, padding: "4px 12px", background: "rgba(31,95,170,0.12)", border: "1px solid rgba(31,95,170,0.4)", color: "#1f5faa", textTransform: "uppercase" }}>
                      Current
                    </span>
                  )}
                </div>
              </div>

              <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {exp.bullets.slice(0, 4).map((b, j) => (
                  <li key={j} style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "8px", fontSize: "14px", color: "#999" }}>
                    <CheckCircle2 size={13} style={{ color: "#1f5faa", flexShrink: 0, marginTop: "2px" }} />
                    {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
