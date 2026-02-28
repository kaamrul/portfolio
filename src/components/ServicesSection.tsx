"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaRobot, FaServer, FaShieldAlt, FaBolt, FaCogs, FaChartLine } from "react-icons/fa";
import { cardHover, fadeUp } from "./motion";

function SectionTitle() {
  return (
    <div className="mb-8">
      <h2 className="text-4xl font-semibold tracking-tight" style={{ color: "var(--text)" }}>
        Services
      </h2>
      <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
        What I can build for you — product-focused engineering with clean delivery.
      </p>
    </div>
  );
}

function Pill({ label }: { label: string }) {
  return (
    <span
      className="rounded-full px-3 py-1 text-[11px]"
      style={{
        border: "1px solid var(--border)",
        background: "color-mix(in oklab, var(--card) 60%, transparent)",
        color: "var(--muted)",
      }}
    >
      {label}
    </span>
  );
}

function ServiceCard({
  icon,
  title,
  desc,
  bullets,
  tags,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  bullets: string[];
  tags: string[];
}) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      className="h-full"
    >
      <motion.div
        initial="rest"
        whileHover={reduce ? "rest" : "hover"}
        variants={cardHover}
        className="h-full rounded-2xl p-6 flex flex-col"
        style={{
          border: "1px solid var(--border)",
          background: "color-mix(in oklab, var(--card) 70%, transparent)",
          boxShadow: "var(--shadow)",
        }}
      >
        <div className="flex items-start gap-3">
          <div
            className="grid h-11 w-11 place-items-center rounded-xl"
            style={{
              background: "color-mix(in oklab, var(--bg) 55%, transparent)",
              border: "1px solid var(--border)",
            }}
          >
            {icon}
          </div>

          <div>
            <div className="text-base font-semibold" style={{ color: "var(--text)" }}>
              {title}
            </div>
            <div className="mt-1 text-sm leading-6" style={{ color: "var(--muted)" }}>
              {desc}
            </div>
          </div>
        </div>

        <ul className="mt-4 list-disc space-y-2 pl-5 text-sm" style={{ color: "var(--muted)" }}>
          {bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>

        <div className="mt-auto pt-5 flex flex-wrap gap-2">
          {tags.map((t) => (
            <Pill key={t} label={t} />
          ))}
        </div>
      </motion.div>
    </motion.article>
  );
}

export function ServicesSection() {
  const iconStyle = { color: "color-mix(in oklab, var(--text) 80%, var(--accent1))" };

  const services = [
    {
      icon: <FaServer size={18} style={iconStyle} />,
      title: "SaaS / ERP Development",
      desc: "Build scalable SaaS & ERP systems with clean architecture, modules, and long-term maintainability.",
      bullets: ["Multi-tenant & role-based access", "Reporting dashboards & automation", "Performance & database optimization"],
      tags: ["Laravel", "MySQL", "SaaS", "ERP"],
    },
    {
      icon: <FaRobot size={18} style={iconStyle} />,
      title: "AI Chatbots & AI Agents",
      desc: "Integrate LLM-powered chatbots & agent workflows for customer support, internal assistants, and automation.",
      bullets: ["LLM API integration + guardrails", "RAG / knowledge-base assistants", "Workflow automation + audit logs"],
      tags: ["OpenAI API", "Prompt Engineering", "RAG", "Automation"],
    },
    {
      icon: <FaBolt size={18} style={iconStyle} />,
      title: "REST APIs & Integrations",
      desc: "Design robust APIs and connect payments, third-party tools, and services safely.",
      bullets: ["API design, versioning & docs", "Payment gateways & webhooks", "Secure auth flows (JWT/session)"],
      tags: ["REST APIs", "Payments", "Webhooks", "Auth"],
    },
    {
      icon: <FaCogs size={18} style={iconStyle} />,
      title: "DevOps & Deployment",
      desc: "Ship confidently with CI/CD pipelines, VPS deployment, Docker basics, and uptime-first practices.",
      bullets: ["CI/CD setup (GitHub Actions)", "VPS deployment + monitoring", "Rollback strategy + environment hardening"],
      tags: ["CI/CD", "Linux", "VPS", "Docker"],
    },
    {
      icon: <FaShieldAlt size={18} style={iconStyle} />,
      title: "Security & Best Practices",
      desc: "Harden applications with practical security improvements and safe authentication patterns.",
      bullets: ["RBAC / permissions & policy checks", "Rate limiting + brute-force protection", "Secure sessions, tokens & validation"],
      tags: ["Security", "RBAC", "Rate Limiting", "Auth"],
    },
    {
      icon: <FaChartLine size={18} style={iconStyle} />,
      title: "Performance & Optimization",
      desc: "Improve speed, stability, and scalability for production systems.",
      bullets: ["Query optimization + caching", "Profiling bottlenecks & refactor", "Scalable architecture improvements"],
      tags: ["Performance", "Caching", "Optimization", "Scalability"],
    },
  ];

  return (
    <section id="services" className="py-14">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 items-stretch md:auto-rows-fr">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mt-10 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          style={{
            border: "1px solid var(--border)",
            background: "color-mix(in oklab, var(--card) 60%, transparent)",
          }}
        >
          <div>
            <div className="text-base font-semibold" style={{ color: "var(--text)" }}>
              Want to discuss your project?
            </div>
            <div className="mt-1 text-sm" style={{ color: "var(--muted)" }}>
              Message me from the contact section — or book a call if you prefer.
            </div>
          </div>

          <div className="flex gap-3">
            <a
              href="#contact"
              className="rounded-xl px-5 py-3 text-sm font-semibold"
              style={{
                background: "linear-gradient(90deg, var(--accent1), var(--accent2))",
                color: "#061018",
              }}
            >
              Contact
            </a>

            <a
              href={typeof window === "undefined" ? "#" : "#"}
              className="rounded-xl px-5 py-3 text-sm font-semibold"
              style={{
                border: "1px solid var(--border)",
                background: "color-mix(in oklab, var(--card) 70%, transparent)",
                color: "var(--text)",
              }}
              onClick={(e) => {
                // optional: if you have calendly link in site.ts, replace this with site.calendly
                e.preventDefault();
                window.open("https://calendly.com/your-username/30min", "_blank");
              }}
            >
              Book a Call ↗
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}