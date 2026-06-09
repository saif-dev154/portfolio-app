"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement;
      setIsPointer(
        window.getComputedStyle(target).cursor === "pointer" ||
          target.tagName === "A" ||
          target.tagName === "BUTTON" ||
          target.closest("a") !== null ||
          target.closest("button") !== null
      );
    };

    const leave = () => setIsVisible(false);
    const enter = () => setIsVisible(true);

    window.addEventListener("mousemove", move);
    document.documentElement.addEventListener("mouseleave", leave);
    document.documentElement.addEventListener("mouseenter", enter);

    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
      document.documentElement.removeEventListener("mouseenter", enter);
    };
  }, [isVisible]);

  if (typeof window !== "undefined" && window.innerWidth <= 768) return null;

  return (
    <>
      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-[var(--accent)] pointer-events-none z-[9999] mix-blend-normal"
        style={{ width: isPointer ? 40 : 32, height: isPointer ? 40 : 32 }}
        animate={{
          x: pos.x - (isPointer ? 20 : 16),
          y: pos.y - (isPointer ? 20 : 16),
          opacity: isVisible ? 1 : 0,
          scale: isPointer ? 1.2 : 1,
        }}
        transition={{ type: "spring", damping: 25, stiffness: 300, mass: 0.3 }}
      />
      {/* Center dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[var(--accent)] pointer-events-none z-[9999]"
        animate={{
          x: pos.x - 4,
          y: pos.y - 4,
          opacity: isVisible ? 1 : 0,
        }}
        transition={{ type: "spring", damping: 50, stiffness: 500, mass: 0.1 }}
      />
    </>
  );
}
