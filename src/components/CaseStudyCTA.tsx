"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaArrowRight, FaBolt, FaRobot, FaServer } from "react-icons/fa";
import { site } from "@/lib/site";
import { fadeUp, hoverLift } from "./motion";

function Chip({ label }: { label: string }) {
  return (
    <span
      className="rounded-full px-3 py-1 text-[11px]"
      style={{
        border: "1px solid var(--border)",
        background: "color-mix(in oklab, var(--bg) 55%, transparent)",
        color: "var(--text)",
      }}
    >
      {label}
    </span>
  );
}

export function CaseStudyCTA() {
  const reduce = useReducedMotion();
  const iconStyle = { color: "color-mix(in oklab, var(--text) 80%, var(--accent1))" };

  return (
    <section className="py-12">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="relative overflow-hidden rounded-[32px] p-7 sm:p-10"
          style={{
            background: "color-mix(in oklab, var(--card) 62%, transparent)",
            boxShadow: "0 18px 60px rgba(0,0,0,0.18)",
          }}
        >
          {/* premium gradient wash */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(135deg, color-mix(in oklab, var(--accent1) 14%, transparent), transparent 55%, color-mix(in oklab, var(--accent2) 12%, transparent))",
              opacity: 0.9,
            }}
          />

          <div className="relative grid gap-8 md:grid-cols-[1.25fr_.75fr] md:items-center">
            {/* LEFT */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
                   style={{
                     border: "1px solid color-mix(in oklab, var(--accent1) 30%, var(--border))",
                     background: "color-mix(in oklab, var(--accent1) 10%, transparent)",
                     color: "color-mix(in oklab, var(--text) 85%, var(--accent1))",
                   }}>
                <FaBolt size={12} style={iconStyle} />
                Case Study Ready
              </div>

              <h3 className="mt-4 text-2xl font-semibold tracking-tight" style={{ color: "var(--text)" }}>
                Want a 2-minute breakdown of how I ship?
              </h3>

              <p className="mt-2 text-sm leading-6" style={{ color: "var(--muted)" }}>
                I can walk you through a real delivery: architecture decisions, security checklist, performance wins,
                and how AI automation fits into SaaS/ERP systems — so you can estimate timeline & cost fast.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <Chip label="SaaS / ERP Modules" />
                <Chip label="REST APIs + Payments" />
                <Chip label="AI Chatbots / Agents" />
                <Chip label="CI/CD + Deployment" />
              </div>
            </div>

            {/* RIGHT */}
            <div className="relative">
              <div className="grid gap-3">
                <div
                  className="rounded-2xl p-4"
                  style={{
                    background: "color-mix(in oklab, var(--bg) 55%, transparent)",
                    boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--border) 85%, transparent)",
                  }}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--text)" }}>
                    <FaServer size={14} style={iconStyle} /> Backend Architecture
                  </div>
                  <div className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
                    Modules • DB design • scalability planning
                  </div>
                </div>

                <div
                  className="rounded-2xl p-4"
                  style={{
                    background: "color-mix(in oklab, var(--bg) 55%, transparent)",
                    boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--border) 85%, transparent)",
                  }}
                >
                  <div className="flex items-center gap-2 text-sm font-semibold" style={{ color: "var(--text)" }}>
                    <FaRobot size={14} style={iconStyle} /> AI Automation Layer
                  </div>
                  <div className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
                    Tool-calling • RAG • audit logs & guardrails
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <motion.a
                    initial="rest"
                    whileHover={reduce ? "rest" : "hover"}
                    variants={hoverLift}
                    href="#contact"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold"
                    style={{
                      background: "linear-gradient(90deg, var(--accent1), var(--accent2))",
                      color: "#061018",
                      boxShadow: "0 14px 40px rgba(0,0,0,0.22)",
                    }}
                  >
                    Get a quick estimate <FaArrowRight size={12} />
                  </motion.a>

                  {site.social.calendly ? (
                    <motion.a
                      initial="rest"
                      whileHover={reduce ? "rest" : "hover"}
                      variants={hoverLift}
                      href={site.social.calendly}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold"
                      style={{
                        border: "1px solid var(--border)",
                        background: "color-mix(in oklab, var(--card) 65%, transparent)",
                        color: "var(--text)",
                      }}
                    >
                      Book a Call ↗
                    </motion.a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}