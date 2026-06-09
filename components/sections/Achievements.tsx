"use client";
import { motion, type Variants } from "framer-motion";
import { Layers, Cpu, Shield, ShoppingCart, Globe, LayoutDashboard } from "lucide-react";
import type { Achievement } from "@/types";

const ease: [number, number, number, number] = [0.25, 0.1, 0.25, 1];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 70 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const staggerItem: Variants = {
  hidden: { opacity: 0, y: 70 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const SERVICES = [
  { Icon: Layers,          title: "Full Stack Development",        desc: "End-to-end web application development using Laravel, React.js, Next.js, and modern databases. From architecture to deployment.", active: false },
  { Icon: Cpu,             title: "SaaS & AI Integration",         desc: "Building scalable SaaS platforms with AI capabilities — OpenAI API, Stripe subscriptions, and complex feature modules.", active: true },
  { Icon: Shield,          title: "Enterprise Solutions",          desc: "Compliance-heavy, production-grade systems with role-based access, audit trails, and business workflow automation.", active: false },
  { Icon: ShoppingCart,    title: "E-Commerce Development",        desc: "Custom online stores with product catalogs, cart, secure checkout, Stripe & PayPal integration, inventory management, and order tracking.", active: false },
  { Icon: Globe,           title: "API Development & Integration", desc: "RESTful API design, third-party service integration (payment, AI, shipping, SMS), and clean backend architecture for web and mobile apps.", active: false },
  { Icon: LayoutDashboard, title: "Business Management Systems",   desc: "Custom CRM, ERP, HR, payroll, and recruitment platforms — tailored to real business workflows with role-based dashboards and reporting.", active: false },
];

export default function Achievements({ achievements }: { achievements: Achievement[] }) {
  void achievements;

  return (
    <section id="achievements" style={{ background: "#0B0D0E", padding: "120px 0", overflow: "hidden" }}>
      <div className="glint-container">

        {/* Header */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end"
          style={{ marginBottom: "60px" }}
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
        >
          <div className="glint-heading">
            <strong className="filltext" aria-hidden="true">my services</strong>
            <small>MY SERVICES</small>
            <h2>What I <span>Deliver</span></h2>
          </div>
          <div className="info-content" style={{ alignSelf: "flex-end" }}>
            <p>Specialized in building complex, real-world systems that solve actual business problems — not just code, but complete solutions.</p>
          </div>
        </motion.div>

        {/* Services grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3"
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger}
        >
          {SERVICES.map((svc, i) => (
            <motion.div key={i} variants={staggerItem} className={`single-service${svc.active ? " active" : ""}`}>
              <div className="circles-wrap">
                <div className="circles">
                  <span className="circle circle-1" />
                  <span className="circle circle-2" />
                  <span className="circle circle-3" />
                  <span className="circle circle-4" />
                </div>
              </div>
              <div className="service-icon" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svc.Icon size={64} strokeWidth={1.2} />
              </div>
              <div className="service-text">
                <h4>{svc.title}</h4>
                <p>{svc.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
