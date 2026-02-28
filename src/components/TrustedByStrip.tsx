"use client";

import { cardHover, fadeUp } from "./motion";
import { motion, useReducedMotion } from "framer-motion";
import { FaBuilding, FaHandshake, FaLayerGroup, FaGlobe, FaStore } from "react-icons/fa";

function LogoPill({ label, icon }: { label: string; icon: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial="rest"
      whileHover={reduce ? "rest" : "hover"}
      variants={cardHover}
      className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold"
      style={{
        border: "1px solid var(--border)",
        background: "color-mix(in oklab, var(--bg) 55%, transparent)",
        color: "color-mix(in oklab, var(--text) 80%, var(--accent1))",
      }}
    >
      <span style={{ color: "color-mix(in oklab, var(--text) 75%, var(--accent1))" }}>{icon}</span>
      {label}
    </motion.div>
  );
}

export function TrustedByStrip() {
  const iconStyle = { color: "color-mix(in oklab, var(--text) 75%, var(--accent1))" };

  // Dummy / generic categories (replace with real client names later)
  const items = [
    { label: "SaaS Teams", icon: <FaLayerGroup size={14} style={iconStyle} /> },
    { label: "ERP Operations", icon: <FaBuilding size={14} style={iconStyle} /> },
    { label: "E-Commerce", icon: <FaStore size={14} style={iconStyle} /> },
    { label: "Global Clients", icon: <FaGlobe size={14} style={iconStyle} /> },
    { label: "Partners", icon: <FaHandshake size={14} style={iconStyle} /> },
  ];

  return (
    <section className="py-10">
      <div className="mx-auto max-w-6xl px-5">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="rounded-3xl p-6 sm:p-8"
          style={{
            background: "color-mix(in oklab, var(--card) 62%, transparent)",
            boxShadow: "var(--shadow)",
          }}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                Trusted by teams building products at scale
              </div>
              <div className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
                SaaS • ERP • Automation • Integrations
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {items.map((x) => (
                <LogoPill key={x.label} label={x.label} icon={x.icon} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}