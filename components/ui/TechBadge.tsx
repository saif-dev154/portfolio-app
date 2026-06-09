interface TechBadgeProps {
  tech: string;
  small?: boolean;
}

export default function TechBadge({ tech, small = false }: TechBadgeProps) {
  return (
    <span
      className={`inline-block rounded-full font-medium ${
        small ? "text-xs px-2.5 py-0.5" : "text-xs px-3 py-1"
      }`}
      style={{
        backgroundColor: "var(--accent-light)",
        color: "var(--accent)",
        border: "1px solid rgba(31,95,170,0.3)",
      }}
    >
      {tech}
    </span>
  );
}
