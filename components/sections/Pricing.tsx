"use client";

const PLANS = [
  {
    name: "Starter",
    price: "$500",
    period: "/ project",
    features: ["Landing Page", "Responsive Design", "Contact Form", "3 Revisions", "2 Week Delivery"],
    active: false,
  },
  {
    name: "Professional",
    price: "$1,500",
    period: "/ project",
    features: ["Full Web App", "REST API", "Database Design", "Auth System", "Unlimited Revisions", "1 Month Support"],
    active: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "/ project",
    features: ["SaaS Platform", "AI Integration", "Payment Gateway", "Multi-tenant", "DevOps & CI/CD", "3 Month Support"],
    active: false,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      style={{ background: "#0B0D0E", padding: "120px 0", overflow: "hidden" }}
    >
      <div className="glint-container">

        {/* Section heading */}
        <div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end"
          style={{ marginBottom: "60px" }}
        >
          <div className="glint-heading">
            <strong className="filltext" aria-hidden="true">pricing</strong>
            <small>MY PRICING</small>
            <h2>
              Choose Your <span>Plan</span>
            </h2>
          </div>
          <div className="info-content" style={{ alignSelf: "flex-end" }}>
            <p>
              Transparent pricing for every budget. Each project is unique — contact me for a custom quote.
            </p>
          </div>
        </div>

        {/* 3 Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3">
          {PLANS.map((plan, i) => (
            <div
              key={i}
              className={`single-service${plan.active ? " active" : ""}`}
              style={{ position: "relative" }}
            >
              {/* Bubble circles */}
              <div className="circles-wrap">
                <div className="circles">
                  <span className="circle circle-1" />
                  <span className="circle circle-2" />
                  <span className="circle circle-3" />
                  <span className="circle circle-4" />
                </div>
              </div>

              <div className="service-text">
                {/* Plan name */}
                <h4>{plan.name}</h4>

                {/* Price */}
                <h3
                  style={{
                    fontSize: "36px",
                    textTransform: "uppercase",
                    color: plan.active ? "#fff" : "#22cd6f",
                    fontFamily: "var(--font-oswald), 'Oswald', sans-serif",
                    marginBottom: "8px",
                    transition: "color .3s",
                  }}
                >
                  {plan.price}
                </h3>
                <h5
                  style={{
                    color: plan.active ? "rgba(255,255,255,0.8)" : "#999",
                    fontSize: "18px",
                    marginBottom: "24px",
                    transition: "color .3s",
                  }}
                >
                  {plan.period}
                </h5>

                {/* Separator */}
                <div
                  className="separator"
                  style={{
                    borderTop: `1px solid ${plan.active ? "rgba(255,255,255,0.3)" : "#999"}`,
                    margin: "20px 0",
                    transition: "border-color .3s",
                  }}
                />

                {/* Features list */}
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 30px 0" }}>
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        padding: "6px 0",
                        color: plan.active ? "#fff" : "#999",
                        fontSize: "15px",
                        transition: "color .3s",
                      }}
                    >
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA button */}
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="cbtn"
                  style={{
                    background: plan.active ? "#06a950" : "#08d665",
                    color: "#fff",
                    paddingRight: "70px",
                    position: "relative",
                    zIndex: 2,
                    textDecoration: "none",
                    transition: "all .3s",
                    display: "inline-block",
                  }}
                >
                  Get Started
                  <i
                    style={{
                      position: "absolute",
                      top: "50%",
                      right: "15px",
                      height: "30px",
                      width: "30px",
                      textAlign: "center",
                      lineHeight: "30px",
                      fontSize: "16px",
                      background: "#fff",
                      color: plan.active ? "#06a950" : "#08d665",
                      borderRadius: "4px",
                      marginTop: "-15px",
                      fontStyle: "normal",
                    }}
                  >
                    →
                  </i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
