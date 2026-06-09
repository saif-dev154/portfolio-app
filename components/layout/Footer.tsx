"use client";
import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Portfolio", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

const SOCIALS = [
  { icon: FaLinkedin, href: "https://www.linkedin.com/in/muhammad-saif-ur-rehman-983775341", label: "LinkedIn" },
  { icon: FaGithub,   href: "https://github.com",                                              label: "GitHub" },
  { icon: FaEnvelope, href: "mailto:muhammad149892@gmail.com",                             label: "Email" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer style={{ background: "#0B0D0E", borderTop: "1px solid transparent", backgroundImage: "linear-gradient(#0B0D0E, #0B0D0E), linear-gradient(to right, transparent, #1f5faa44, transparent)", backgroundOrigin: "border-box", backgroundClip: "padding-box, border-box" }}>

      {/* Top content */}
      <div className="glint-container" style={{ padding: "60px 60px 40px" }}>
        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "start", gap: "40px" }}>

          {/* Logo + tagline */}
          <div>
            <a
              href="#home"
              onClick={(e) => { e.preventDefault(); scrollTo("#home"); }}
              style={{ fontFamily: "var(--font-oswald), 'Oswald', sans-serif", fontSize: "26px", fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", textDecoration: "none", display: "inline-block", marginBottom: "12px" }}
            >
              <span style={{ color: "#1f5faa" }}>Saif</span><span style={{ color: "#fff" }}>.</span>
            </a>
            <p style={{ fontSize: "13px", color: "#555", lineHeight: "1.7", maxWidth: "220px" }}>
              Full Stack Developer crafting scalable web applications that solve real business problems.
            </p>
          </div>

          {/* Nav links */}
          <div>
            <p style={{ fontSize: "11px", color: "#555", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "20px" }}>
              Quick Links
            </p>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "4px" }}>
              {NAV.map(({ label, href }, i) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => { e.preventDefault(); scrollTo(href); }}
                    className="footer-nav-link"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      padding: "8px 0",
                      textDecoration: "none",
                      color: "#555",
                      fontSize: "13px",
                      fontWeight: 500,
                      letterSpacing: "0.5px",
                      textTransform: "uppercase",
                      transition: "color 0.25s",
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                      position: "relative",
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#fff"; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#555"; }}
                  >
                    <span style={{ fontSize: "10px", color: "#1f5faa", fontWeight: 700, letterSpacing: "1px", minWidth: "20px" }}>
                      0{i + 1}
                    </span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social + email */}
          <div style={{ textAlign: "right" }}>
            <p style={{ fontSize: "11px", color: "#555", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "20px" }}>
              Connect
            </p>
            <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", marginBottom: "20px" }}>
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    width: "40px", height: "40px",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#444",
                    background: "rgba(255,255,255,0.02)",
                    textDecoration: "none",
                    transition: "all .25s",
                  }}
                  onMouseEnter={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.borderColor = "#1f5faa";
                    el.style.color = "#1f5faa";
                    el.style.background = "rgba(31,95,170,0.08)";
                    el.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={e => {
                    const el = e.currentTarget as HTMLAnchorElement;
                    el.style.borderColor = "rgba(255,255,255,0.08)";
                    el.style.color = "#444";
                    el.style.background = "rgba(255,255,255,0.02)";
                    el.style.transform = "translateY(0)";
                  }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
            <a
              href="mailto:muhammad149892@gmail.com"
              style={{
                fontSize: "12px",
                color: "#444",
                textDecoration: "none",
                letterSpacing: "0.3px",
                transition: "color .25s",
                display: "inline-block",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#1f5faa"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = "#444"; }}
            >
              muhammad149892@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(255,255,255,0.06), transparent)" }} />

      {/* Copyright */}
      <div style={{ padding: "20px 0 28px", textAlign: "center" }}>
        <p className="copyright">
          &copy; {new Date().getFullYear()} <span>Muhammad Saif Ur Rehman</span>. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
