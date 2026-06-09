"use client";
import { useState, useEffect } from "react";
import { Menu, X, Send } from "lucide-react";

const links = [
  { label: "About Me",    href: "#about" },
  { label: "Experience",  href: "#experience" },
  { label: "Skills",      href: "#skills" },
  { label: "Portfolio",   href: "#projects" },
  { label: "Services",    href: "#achievements" },
  { label: "Contact Me",  href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
      const sections = ["home","about","skills","experience","achievements","projects","contact"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(id); break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 9999,
        height: "72px",
        display: "flex",
        alignItems: "center",
        transition: "background 0.4s ease, border-color 0.4s ease, box-shadow 0.4s ease",
        background: isScrolled
          ? "rgba(8, 8, 8, 0.92)"
          : "transparent",
        backdropFilter: isScrolled ? "blur(16px)" : "none",
        WebkitBackdropFilter: isScrolled ? "blur(16px)" : "none",
        borderBottom: isScrolled
          ? "1px solid rgba(31, 95, 170, 0.25)"
          : "1px solid transparent",
        boxShadow: isScrolled
          ? "0 4px 32px rgba(0,0,0,0.5)"
          : "none",
      }}
    >
      <div className="glint-container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>

        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); scrollTo("#home"); }}
          style={{
            fontFamily: "var(--font-oswald), 'Oswald', sans-serif",
            fontSize: "26px",
            fontWeight: 700,
            textDecoration: "none",
            letterSpacing: "3px",
            textTransform: "uppercase",
          }}
        >
          <span style={{ color: "#1f5faa" }}>Saif</span>
          <span style={{ color: "#ffffff" }}>.</span>
        </a>

        {/* Desktop Nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: "36px" }} className="hidden md:flex">
          {links.map(link => {
            const active = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
                style={{
                  position: "relative",
                  color: active ? "#1f5faa" : "rgba(255,255,255,0.75)",
                  fontSize: "12px",
                  fontWeight: 500,
                  textTransform: "uppercase",
                  letterSpacing: "1.5px",
                  textDecoration: "none",
                  transition: "color 0.25s ease",
                  paddingBottom: "4px",
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#ffffff"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = active ? "#1f5faa" : "rgba(255,255,255,0.75)"; }}
              >
                {link.label}
                {/* Active underline with glow */}
                <span style={{
                  position: "absolute",
                  bottom: 0, left: 0,
                  width: active ? "100%" : "0%",
                  height: "2px",
                  background: "#1f5faa",
                  boxShadow: active ? "0 0 8px rgba(31,95,170,0.8)" : "none",
                  transition: "width 0.3s ease, box-shadow 0.3s ease",
                  display: "block",
                }} />
              </a>
            );
          })}
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 22px",
              background: "#1f5faa",
              color: "#fff",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              textDecoration: "none",
              border: "1px solid #1f5faa",
              transition: "background 0.3s ease, box-shadow 0.3s ease, transform 0.2s ease",
              boxShadow: "0 0 20px rgba(31,95,170,0.3)",
            }}
            onMouseEnter={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "#2970c4";
              el.style.boxShadow = "0 0 32px rgba(31,95,170,0.6)";
              el.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={e => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = "#1f5faa";
              el.style.boxShadow = "0 0 20px rgba(31,95,170,0.3)";
              el.style.transform = "translateY(0)";
            }}
          >
            <Send size={13} />
            Hire Me
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ background: "none", border: "none", color: "#fff", cursor: "pointer", padding: "6px" }}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{
          position: "absolute",
          top: "72px", left: 0, right: 0,
          background: "rgba(8,8,8,0.97)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(31,95,170,0.2)",
          padding: "24px 24px 32px",
          display: "flex",
          flexDirection: "column",
          gap: "0",
        }}>
          {links.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
              style={{
                color: activeSection === link.href.replace("#","") ? "#1f5faa" : "rgba(255,255,255,0.75)",
                fontSize: "13px",
                fontWeight: 500,
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                textDecoration: "none",
                padding: "14px 0",
                borderBottom: "1px solid rgba(255,255,255,0.05)",
                transition: "color 0.2s",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollTo("#contact"); }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              marginTop: "20px",
              padding: "13px",
              background: "#1f5faa",
              color: "#fff",
              fontSize: "12px",
              fontWeight: 600,
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            <Send size={13} />
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}
