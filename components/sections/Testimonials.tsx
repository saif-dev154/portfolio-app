"use client";
import { useState } from "react";

const TESTIMONIALS = [
  {
    img: "/glint/team__1.png",
    name: "John Smith",
    role: "CEO, TechStart Inc",
    text: "Saif delivered an exceptional SaaS platform that transformed our business operations. His attention to detail and technical expertise are outstanding.",
  },
  {
    img: "/glint/team__2.png",
    name: "Sarah Johnson",
    role: "Product Manager, FitLife",
    text: "Working with Saif was a pleasure. He built our fitness platform from scratch with incredible speed and quality. Highly recommended!",
  },
  {
    img: "/glint/team__3.png",
    name: "Ahmed Hassan",
    role: "Director, Global Recruitment",
    text: "Saif implemented complex recruitment workflows with ease. The system handles thousands of applicants daily without any issues.",
  },
  {
    img: "/glint/team__4.png",
    name: "Emily Davis",
    role: "CTO, PayrollPro",
    text: "The payroll system Saif developed has saved us countless hours. Professional, reliable, and incredibly skilled developer.",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const t = TESTIMONIALS[current];

  return (
    <section
      id="testimonials"
      style={{
        background: "#131617",
        padding: "120px 0",
        overflow: "hidden",
      }}
    >
      <div className="glint-container">

        {/* Section heading */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end"
          style={{ marginBottom: "60px" }}
        >
          <div className="glint-heading">
            <strong className="filltext" aria-hidden="true">testimonials</strong>
            <small>CLIENT FEEDBACK</small>
            <h2>
              What Clients <span>Say</span>
            </h2>
          </div>
          <div className="info-content" style={{ alignSelf: "flex-end" }}>
            <p>
              Don&apos;t just take my word for it — here&apos;s what clients and collaborators
              have to say about working with me.
            </p>
          </div>
        </div>

        {/* Testimonial */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          style={{ marginBottom: "40px" }}
        >
          {/* Left: quote image */}
          <div style={{ position: "relative" }}>
            <img
              src="/glint/testimonial1.jpg"
              alt="Testimonials"
              style={{ width: "100%", height: "380px", objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                top: "24px",
                right: "24px",
                width: "60px",
                height: "60px",
              }}
            >
              <img src="/glint/quote.png" alt="quote" style={{ width: "100%", opacity: 0.7 }} />
            </div>
          </div>

          {/* Right: testimonial text */}
          <div>
            {/* Single testimonial with avatar */}
            <div
              style={{
                position: "relative",
                paddingLeft: "130px",
                minHeight: "100px",
              }}
            >
              {/* Avatar */}
              <div
                style={{
                  height: "100px",
                  width: "100px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  position: "absolute",
                  left: 0,
                  top: "50%",
                  marginTop: "-50px",
                  border: "3px solid #08d665",
                }}
              >
                <img
                  src={t.img}
                  alt={t.name}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              <div>
                <h4
                  style={{
                    fontSize: "25px",
                    textTransform: "uppercase",
                    lineHeight: "34px",
                    margin: "0 0 25px 0",
                    color: "#fff",
                    fontFamily: "var(--font-oswald), 'Oswald', sans-serif",
                  }}
                >
                  {t.name}
                  <span
                    style={{
                      display: "block",
                      fontSize: "14px",
                      color: "#08d665",
                      textTransform: "uppercase",
                      fontWeight: 400,
                    }}
                  >
                    {t.role}
                  </span>
                </h4>
                <p
                  style={{
                    fontSize: "18px",
                    textTransform: "capitalize",
                    color: "#fff",
                    fontWeight: 400,
                    margin: 0,
                    lineHeight: "1.7",
                  }}
                >
                  &ldquo;{t.text}&rdquo;
                </p>
              </div>
            </div>

            {/* Navigation dots */}
            <div style={{ display: "flex", gap: "12px", marginTop: "40px", paddingLeft: "130px" }}>
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  style={{
                    width: "12px",
                    height: "12px",
                    borderRadius: "50%",
                    border: "2px solid #08d665",
                    background: i === current ? "#08d665" : "transparent",
                    cursor: "pointer",
                    transition: "all .3s",
                    padding: 0,
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
