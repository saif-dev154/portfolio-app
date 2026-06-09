import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number | string;
  icon: LucideIcon;
  color?: string;
}

export default function StatsCard({ title, value, icon: Icon, color }: StatsCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="p-6 rounded-2xl flex items-center gap-4"
      style={{
        backgroundColor: "var(--bg-card)",
        border: "1px solid var(--border)",
      }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ backgroundColor: color ? `${color}22` : "var(--accent-light)" }}
      >
        <Icon size={22} style={{ color: color || "var(--accent)" }} />
      </div>
      <div>
        <p className="text-sm mb-1" style={{ color: "var(--text-muted)" }}>
          {title}
        </p>
        <p className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>
          {value}
        </p>
      </div>
    </motion.div>
  );
}
