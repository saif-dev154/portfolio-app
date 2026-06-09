"use client";
import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDone(true);
    setTimeout(() => setDone(false), 4000);
    setEmail("");
  };

  return (
    <section
      style={{
        background: "#131617",
        padding: "80px 0",
        borderTop: "1px solid #1a1e20",
      }}
    >
      <div className="glint-container text-center">

        {/* Heading */}
        <div className="glint-heading" style={{ display: "inline-block", marginBottom: "40px" }}>
          <small>NEWSLETTER</small>
          <h2 style={{ fontSize: "36px", lineHeight: "48px" }}>
            Stay Up To Date,{" "}
            <span>Subscribe To The Free Newsletter!</span>
          </h2>
        </div>

        {done ? (
          <p style={{ color: "#22cd6f", fontWeight: 600, fontSize: "16px" }}>
            Thank you for subscribing!
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              display: "flex",
              maxWidth: "600px",
              margin: "0 auto",
              gap: "0",
            }}
          >
            {/* Input */}
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
              style={{
                flex: 1,
                padding: "14px 15px",
                background: "#32383a",
                border: "1px solid #22cd6f",
                borderRadius: "5px 0 0 5px",
                color: "#fff",
                fontSize: "15px",
                outline: "none",
              }}
            />
            {/* Subscribe button */}
            <button
              type="submit"
              style={{
                padding: "14px 30px",
                background: "#22cd6f",
                border: "1px solid #22cd6f",
                borderRadius: "0 5px 5px 0",
                color: "#fff",
                textTransform: "uppercase",
                fontSize: "15px",
                cursor: "pointer",
                transition: "all .3s",
                fontWeight: 600,
                whiteSpace: "nowrap",
                position: "relative",
                paddingRight: "70px",
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                (e.currentTarget as HTMLButtonElement).style.color = "#22cd6f";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.background = "#22cd6f";
                (e.currentTarget as HTMLButtonElement).style.color = "#fff";
              }}
            >
              Subscribe
              <i
                style={{
                  background: "#fff",
                  color: "#22cd6f",
                  height: "35px",
                  width: "35px",
                  textAlign: "center",
                  position: "absolute",
                  right: "13px",
                  lineHeight: "35px",
                  borderRadius: "3px",
                  top: "50%",
                  marginTop: "-17.5px",
                  fontStyle: "normal",
                  fontSize: "18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ✉
              </i>
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
