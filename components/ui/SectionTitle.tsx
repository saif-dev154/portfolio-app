"use client";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

interface SectionTitleProps {
  label: string;
  title: string;
  subtitle?: string;
  center?: boolean;
}

export default function SectionTitle({
  label,
  title,
  subtitle,
  center = false,
}: SectionTitleProps) {
  return (
    <div className={`mb-16 ${center ? "text-center" : ""}`}>
      <motion.span
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="inline-block text-xs font-semibold tracking-widest uppercase mb-3"
        style={{ color: "var(--accent)" }}
      >
        {label}
      </motion.span>
      <motion.h2
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        transition={{ delay: 0.1 }}
        className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
        style={{ color: "var(--text-primary)" }}
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2 }}
          className="mt-4 text-lg max-w-2xl"
          style={{ color: "var(--text-secondary)" }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
