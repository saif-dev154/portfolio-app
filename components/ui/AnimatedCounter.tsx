"use client";
import { useRef, useState, useEffect } from "react";
import { useCounter } from "@/hooks/useCounter";

interface AnimatedCounterProps {
  value: string;
  label: string;
}

export default function AnimatedCounter({ value, label }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);

  const numericPart = parseInt(value.replace(/\D/g, "")) || 0;
  const suffix = value.replace(/[0-9]/g, "");
  const count = useCounter(numericPart, 2000, started);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center">
      <div
        className="text-4xl md:text-5xl font-bold mb-1"
        style={{ color: "var(--accent)" }}
      >
        {count}
        {suffix}
      </div>
      <div className="text-sm font-medium" style={{ color: "var(--text-secondary)" }}>
        {label}
      </div>
    </div>
  );
}
