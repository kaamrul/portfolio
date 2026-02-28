"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedin, FaWhatsapp, FaArrowUp, FaEnvelope } from "react-icons/fa";
import { site } from "@/lib/site";
import { data } from "@/lib/data";
import { fadeUp, hoverLift } from "./motion";

function SocialIcon({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.a
      initial="rest"
      whileHover={reduce ? "rest" : "hover"}
      variants={hoverLift}
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="grid h-10 w-10 place-items-center rounded-xl"
      style={{
        border: "1px solid var(--border)",
        background: "color-mix(in oklab, var(--card) 70%, transparent)",
        color: "var(--text)",
      }}
    >
      {icon}
    </motion.a>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.a
      initial="rest"
      whileHover={reduce ? "rest" : "hover"}
      variants={hoverLift}
      href={href}
      className="text-sm underline-offset-4 hover:underline"
      style={{ color: "var(--muted)" }}
    >
      {label}
    </motion.a>
  );
}

// Floating smart button (fade-in on scroll)
function ScrollToTopButton() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0); // 0..1

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, y / h)) : 0;

      setProgress(p);
      setVisible(y > 500);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const size = 47; // button outer box
  const r = 20; // circle radius
  const c = 2 * Math.PI * r;
  const dashOffset = c * (1 - progress);

  return (
    <motion.button
      type="button"
      aria-label="Scroll to top"
      title="Back to top"
      initial={{ opacity: 0, scale: 0.92, y: 10 }}
      animate={visible ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.92, y: 10 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      whileHover={
        reduce
          ? undefined
          : {
              y: -2,
              boxShadow: [
                "0 12px 28px rgba(0,0,0,0.28)",
                "0 18px 40px rgba(0,0,0,0.35)",
              ],
            }
      }
      whileTap={reduce ? undefined : { scale: 0.98 }}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-7 right-7 z-50 grid place-items-center rounded-full"
      style={{
        width: size,
        height: size,
        background: "linear-gradient(90deg, var(--accent1), var(--accent2))",
        color: "#061018",
        boxShadow: "0 12px 30px rgba(0,0,0,0.28)",
      }}
    >
      {/* Progress Ring */}
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="absolute inset-0"
        style={{ pointerEvents: "none" }}
      >
        {/* track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="2"
        />
        {/* progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(29,43,81, 1)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={dashOffset}
          style={{
            transform: "rotate(-90deg)",
            transformOrigin: "50% 50%",
            transition: reduce ? undefined : "stroke-dashoffset 120ms ease-out",
          }}
        />
      </svg>

      {/* hover glow layer (subtle, theme-friendly) */}
      <span
        className="absolute inset-0 rounded-full"
        style={{
          boxShadow: "0 0 0 rgba(0,0,0,0)",
        }}
      />

      <FaArrowUp size={14} />
    </motion.button>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const iconStyle = { color: "color-mix(in oklab, var(--text) 75%, var(--accent1))" };

  const clients = data?.proof?.clients ?? 18;
  const shipped = data?.proof?.shippedProjects ?? 45;
  const users = data?.proof?.communityUsers ?? 5000;

  return (
    <footer className="relative mt-16 overflow-hidden">
      {/* top accent line */}
      <div
        className="h-px w-full"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in oklab, var(--accent1) 65%, transparent), transparent)",
          opacity: 0.9,
        }}
      />

      <div className="mx-auto max-w-6xl px-5 py-12">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="relative rounded-[32px] p-7 sm:p-10"
          style={{
            background: "color-mix(in oklab, var(--card) 62%, transparent)",
            boxShadow: "0 18px 60px rgba(0,0,0,0.18)",
          }}
        >
          {/* subtle overlay for premium depth */}
          <div
            className="pointer-events-none absolute inset-0 rounded-[32px]"
            style={{
              background:
                "linear-gradient(135deg, color-mix(in oklab, var(--accent1) 10%, transparent), transparent 55%, color-mix(in oklab, var(--accent2) 8%, transparent))",
              opacity: 0.9,
            }}
          />

          <div className="relative grid gap-10 md:grid-cols-[1.25fr_.75fr]">
            {/* LEFT */}
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="text-lg font-semibold tracking-tight" style={{ color: "var(--text)" }}>
                  {site.name}
                </div>

                {/* status pill */}
                <div
                  className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold"
                  style={{
                    border: "1px solid color-mix(in oklab, var(--accent1) 28%, var(--border))",
                    background: "color-mix(in oklab, var(--accent1) 10%, transparent)",
                    color: "color-mix(in oklab, var(--text) 85%, var(--accent1))",
                    boxShadow: "0 0 26px color-mix(in oklab, var(--accent1) 12%, transparent)",
                  }}
                >
                  <span className="relative inline-flex h-2 w-2">
                    <span
                      className="absolute inline-flex h-full w-full rounded-full opacity-70"
                      style={{
                        background: "color-mix(in oklab, var(--accent1) 75%, var(--accent2))",
                        animation: "pulse 2s infinite",
                      }}
                    />
                    <span
                      className="relative inline-flex h-2 w-2 rounded-full"
                      style={{ background: "color-mix(in oklab, var(--accent1) 75%, var(--accent2))" }}
                    />
                  </span>
                  Open to Work • Freelance
                </div>
              </div>

              <p className="mt-3 max-w-xl text-sm leading-6" style={{ color: "var(--muted)" }}>
                I build <b style={{ color: "var(--text)" }}>SaaS/ERP systems</b>,{" "}
                <b style={{ color: "var(--text)" }}>AI chatbots & agent workflows</b>, and scalable{" "}
                <b style={{ color: "var(--text)" }}>REST APIs</b> with secure integrations.
              </p>

              {/* trust stats */}
              <div className="mt-5 flex flex-wrap gap-3">
                {[
                  { k: "Trusted", v: `${clients}+ clients` },
                  { k: "Shipped", v: `${shipped}+ projects` },
                  { k: "Impact", v: `${users}+ users` },
                ].map((x) => (
                  <div
                    key={x.k}
                    className="rounded-2xl px-4 py-3 text-sm"
                    style={{
                      background: "color-mix(in oklab, var(--bg) 50%, transparent)",
                      boxShadow: "inset 0 0 0 1px color-mix(in oklab, var(--border) 85%, transparent)",
                    }}
                  >
                    <div className="text-[11px]" style={{ color: "var(--muted)" }}>
                      {x.k}
                    </div>
                    <div className="text-sm font-semibold" style={{ color: "var(--text)" }}>
                      {x.v}
                    </div>
                  </div>
                ))}
              </div>

              {/* socials */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <SocialIcon href={site.social.github} label="GitHub" icon={<FaGithub size={18} style={iconStyle} />} />
                <SocialIcon href={site.social.linkedin} label="LinkedIn" icon={<FaLinkedin size={18} style={iconStyle} />} />
                <SocialIcon href={site.social.whatsapp} label="WhatsApp" icon={<FaWhatsapp size={18} style={iconStyle} />} />
                <SocialIcon href={`mailto:${site.email}`} label="Email" icon={<FaEnvelope size={18} style={iconStyle} />} />

                {/* primary CTA */}
                {site.social.calendly ? (
                  <a
                    href={site.social.calendly}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-auto inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold"
                    style={{
                      background: "linear-gradient(90deg, var(--accent1), var(--accent2))",
                      color: "#061018",
                      boxShadow: "0 14px 40px rgba(0,0,0,0.22)",
                    }}
                  >
                    Book a Call ↗
                  </a>
                ) : null}
              </div>
            </div>

            {/* RIGHT */}
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-1">
              <div className="space-y-2">
                <div className="text-xs font-semibold tracking-wide" style={{ color: "var(--text)" }}>
                  Quick Links
                </div>
                <div className="flex flex-col gap-1">
                  <FooterLink href="#projects" label="Projects" />
                  <FooterLink href="#experience" label="Experience" />
                  <FooterLink href="#education" label="Education" />
                  <FooterLink href="#contact" label="Contact" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold tracking-wide" style={{ color: "var(--text)" }}>
                  Contact
                </div>
                <div className="text-sm" style={{ color: "var(--muted)" }}>
                  {site.email}
                </div>
                <div className="text-sm" style={{ color: "var(--muted)" }}>
                  {site.location}
                </div>
              </div>
            </div>
          </div>

          {/* bottom meta (no border) */}
          <div className="relative mt-10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-xs" style={{ color: "var(--muted)" }}>
              © {year} {site.name}. All rights reserved.
            </div>
            <div className="text-xs" style={{ color: "var(--muted)" }}>
              Built with Next.js • Tailwind • Framer Motion
            </div>
          </div>
        </motion.div>
      </div>

      <ScrollToTopButton />

      {/* tiny keyframes for pulse (local) */}
      <style jsx>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.75; }
          70% { transform: scale(2.1); opacity: 0; }
          100% { transform: scale(2.1); opacity: 0; }
        }
      `}</style>
    </footer>
  );
}