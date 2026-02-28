"use client";

import Image from "next/image";
import { site } from "@/lib/site";
import { data } from "@/lib/data";

import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import {
  fadeUp,
  floaty,
  stagger,
  hoverCard,
  glow,
  chipHover,
  pulse,
  drawLine,
} from "@/components/motion";

function GradientText({ children }: { children: React.ReactNode }) {
  return (
    <span
      style={{
        background: "linear-gradient(90deg, var(--accent1), var(--accent2))",
        WebkitBackgroundClip: "text",
        color: "transparent",
      }}
    >
      {children}
    </span>
  );
}

function Badge({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: "default" | "accent";
}) {
  const reduce = useReducedMotion();

  const baseStyle: React.CSSProperties =
    tone === "accent"
      ? {
          border: "1px solid color-mix(in oklab, var(--accent1) 35%, var(--border))",
          background: "color-mix(in oklab, var(--accent1) 14%, transparent)",
          color: "color-mix(in oklab, var(--text) 80%, var(--accent1))",
        }
      : {
          border: "1px solid var(--border)",
          background: "color-mix(in oklab, var(--card) 65%, transparent)",
          color: "var(--muted)",
        };

  return (
    <motion.span
      variants={fadeUp}
      className="rounded-full px-3 py-1 text-xs font-medium"
      style={baseStyle}
      animate={
        tone === "accent" && !reduce
          ? {
              boxShadow: [
                "0 0 0px color-mix(in oklab, var(--accent1) 0%, transparent)",
                "0 0 22px color-mix(in oklab, var(--accent1) 18%, transparent)",
                "0 0 0px color-mix(in oklab, var(--accent1) 0%, transparent)",
              ],
            }
          : undefined
      }
      transition={
        tone === "accent" && !reduce
          ? { duration: 2.4, repeat: Infinity, ease: "easeInOut" }
          : undefined
      }
    >
      {children}
    </motion.span>
  );
}

function SocialLinks() {
  const reduce = useReducedMotion();
  const iconStyle = {
    color: "color-mix(in oklab, var(--text) 75%, var(--accent1))",
  };

  const btnStyle: React.CSSProperties = {
    border: "1px solid var(--border)",
    background: "color-mix(in oklab, var(--card) 70%, transparent)",
    color: "var(--text)",
  };

  const links = [
    {
      label: "WhatsApp",
      href: site.social.whatsapp,
      icon: <FaWhatsapp size={16} style={iconStyle} />,
    },
    {
      label: "GitHub",
      href: site.social.github,
      icon: <FaGithub size={16} style={iconStyle} />,
    },
    {
      label: "LinkedIn",
      href: site.social.linkedin,
      icon: <FaLinkedin size={16} style={iconStyle} />,
    },
  ];

  return (
    <motion.div variants={fadeUp} className="mt-6 flex flex-wrap items-center gap-3">
      <span className="text-xs" style={{ color: "var(--muted)" }}>
        Connect:
      </span>

      {links.map((x) => (
        <motion.a
          key={x.label}
          href={x.href}
          target="_blank"
          rel="noreferrer"
          whileHover={reduce ? {} : { y: -2 }}
          whileTap={reduce ? {} : { scale: 0.98 }}
          className="inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold"
          style={btnStyle}
          aria-label={x.label}
          title={x.label}
        >
          {x.icon}
          {x.label}
        </motion.a>
      ))}
    </motion.div>
  );
}

export function Hero2() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 opacity-80 gridFade" />

      <div className="pointer-events-none absolute inset-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute -top-36 left-10 h-96 w-96 rounded-full blur-3xl"
          style={{ background: "color-mix(in oklab, var(--accent1) 22%, transparent)" }}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: "easeOut", delay: 0.05 }}
          className="absolute top-8 right-0 h-96 w-96 rounded-full blur-3xl"
          style={{ background: "color-mix(in oklab, var(--accent2) 16%, transparent)" }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid items-center gap-10 md:grid-cols-[1.15fr_.85fr]">
          {/* LEFT */}
          <motion.div variants={stagger} initial="hidden" animate="show">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">🟢 Open to Work • Freelance</Badge>
              <Badge>ERP</Badge>
              <Badge>SaaS</Badge>
              <Badge>AI Automation</Badge>
              <Badge>Laravel • REST APIs</Badge>
              <Badge>Payments • CI/CD</Badge>
            </div>

            <motion.h1
              variants={fadeUp}
              className="mt-6 text-5xl font-semibold tracking-tight md:text-6xl"
              style={{ color: "var(--text)" }}
            >
              Hi there!
              <span className="block">I am</span>
              <span className="block">
                <GradientText>{site.name}</GradientText>
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-base leading-7"
              style={{ color: "var(--muted)" }}
            >
              Laravel Developer & Full-Stack Software Engineer building{" "}
              <b style={{ color: "var(--text)" }}>SaaS/ERP systems</b>,{" "}
              <b style={{ color: "var(--text)" }}>AI chatbots & AI agents</b>, and scalable{" "}
              <b style={{ color: "var(--text)" }}>REST APIs</b> with secure integrations,
              payment gateways, and performance optimization.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap items-center gap-4">
              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3 font-semibold"
                style={{
                  background: "linear-gradient(90deg, var(--accent1), var(--accent2))",
                  color: "#061018",
                }}
              >
                Let’s Connect <span aria-hidden>↗</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={site.social.calendly}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl px-6 py-3 font-semibold"
                style={{
                  border: "1px solid var(--border)",
                  background: "color-mix(in oklab, var(--card) 70%, transparent)",
                  color: "var(--text)",
                }}
              >
                Book a Call
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#projects"
                className="rounded-xl px-6 py-3 font-semibold"
                style={{
                  border: "1px solid var(--border)",
                  background: "color-mix(in oklab, var(--card) 70%, transparent)",
                  color: "var(--text)",
                }}
              >
                View Projects
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                href={site.cvPath}
                className="rounded-xl px-6 py-3 font-semibold"
                style={{
                  border: "1px solid var(--border)",
                  background: "transparent",
                  color: "var(--text)",
                }}
              >
                Download CV
              </motion.a>
            </motion.div>

            <SocialLinks />

            <motion.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap gap-3 text-sm"
              style={{ color: "var(--muted)" }}
            >
              <span className="font-mono">📍 {site.location}</span>
              <span className="font-mono">✉ {site.email}</span>
              <span className="font-mono">
                🤝 Trusted by {data?.proof?.clients ?? 18}+ clients
              </span>
              <span className="font-mono">
                ✅ {data?.proof?.shippedProjects ?? 45}+ projects
              </span>
              <span className="font-mono">
                👥 {data?.proof?.communityUsers ?? 5000}+ users supported
              </span>
            </motion.div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 18, filter: "blur(6px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
            className="relative"
          >
            <div className="grid gap-5">
              <ProfileCard />
              <AIPanel />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/** Profile + Photo card (RIGHT top) */
function ProfileCard() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="relative"
    >
      <div
        className="rounded-[28px] p-[1px]"
        style={{
          background: "linear-gradient(90deg, var(--accent1), var(--accent2))",
          boxShadow: "0 18px 55px rgba(0,0,0,0.20)",
        }}
      >
        <div
          className="rounded-[27px] p-5"
          style={{
            background: "color-mix(in oklab, var(--card) 74%, transparent)",
            border: "1px solid color-mix(in oklab, var(--border) 85%, transparent)",
          }}
        >
          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl">
              <Image
                src="/me.jpg"
                alt={site.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            <div className="min-w-0">
              <div className="truncate text-base font-semibold" style={{ color: "var(--text)" }}>
                {site.name}
              </div>
              <div className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
                Laravel • Full-Stack • SaaS/ERP • REST APIs
              </div>

              <div className="mt-2 flex flex-wrap gap-2">
                <span
                  className="rounded-full px-2.5 py-1 text-[11px] font-semibold"
                  style={{
                    border: "1px solid color-mix(in oklab, var(--accent1) 35%, var(--border))",
                    background: "color-mix(in oklab, var(--accent1) 14%, transparent)",
                    color: "color-mix(in oklab, var(--text) 85%, var(--accent1))",
                  }}
                >
                  🟢 Open to Work
                </span>

                <span
                  className="rounded-full px-2.5 py-1 text-[11px]"
                  style={{
                    border: "1px solid var(--border)",
                    background: "color-mix(in oklab, var(--card) 60%, transparent)",
                    color: "var(--muted)",
                  }}
                >
                  {site.location}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <motion.a
              whileHover={reduce ? {} : { y: -2 }}
              whileTap={reduce ? {} : { scale: 0.98 }}
              href="#contact"
              className="rounded-xl px-4 py-2 text-xs font-semibold"
              style={{
                background: "linear-gradient(90deg, var(--accent1), var(--accent2))",
                color: "#061018",
              }}
            >
              Contact ↗
            </motion.a>

            <motion.a
              whileHover={reduce ? {} : { y: -2 }}
              whileTap={reduce ? {} : { scale: 0.98 }}
              href={site.cvPath}
              className="rounded-xl px-4 py-2 text-xs font-semibold"
              style={{
                border: "1px solid var(--border)",
                background: "transparent",
                color: "var(--text)",
              }}
            >
              CV
            </motion.a>

            <motion.a
              whileHover={reduce ? {} : { y: -2 }}
              whileTap={reduce ? {} : { scale: 0.98 }}
              href={site.social.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl px-4 py-2 text-xs font-semibold"
              style={{
                border: "1px solid var(--border)",
                background: "color-mix(in oklab, var(--card) 65%, transparent)",
                color: "var(--text)",
              }}
            >
              GitHub
            </motion.a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function AIPanel() {
  const reduce = useReducedMotion();

  return (
    <motion.div initial="rest" animate="rest" whileHover="hover" variants={hoverCard} className="relative">
      <motion.div
        variants={glow}
        className="rounded-[28px] p-6"
        style={{
          background: "color-mix(in oklab, var(--card) 72%, transparent)",
          border: "1px solid var(--border)",
        }}
      >
        <motion.a
          variants={floaty}
          initial="hidden"
          animate="show"
          whileHover={reduce ? {} : { rotate: -3, scale: 1.03 }}
          whileTap={reduce ? {} : { scale: 0.98 }}
          href="#contact"
          className="absolute -top-6 left-6 grid h-28 w-28 place-items-center rounded-full text-sm font-semibold glowRing"
          style={{
            background: "color-mix(in oklab, var(--bg) 65%, transparent)",
            color: "var(--text)",
          }}
        >
          Let’s
          <span className="inline-flex items-center gap-1">
            Connect <span aria-hidden>↗</span>
          </span>
        </motion.a>

        <div className="pt-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          >
            <svg viewBox="0 0 520 360" className="h-auto w-full">
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="rgba(56,189,248,0.35)" />
                  <stop offset="1" stopColor="rgba(52,211,153,0.22)" />
                </linearGradient>
                <linearGradient id="g2" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="rgba(56,189,248,0.95)" />
                  <stop offset="1" stopColor="rgba(52,211,153,0.95)" />
                </linearGradient>
              </defs>

              <path
                d="M400,70c55,40,70,110,50,170-18,56-70,92-135,92-88,0-150-52-175-115-22-54-6-120,38-160 56-52,156-45,222,13Z"
                fill="rgba(0,0,0,0.35)"
                opacity="0.85"
              />
              <path
                d="M410,60c58,44,76,120,53,186-21,62-79,104-154,104-100,0-170-58-197-128-25-62-6-136,45-184 64-60,180-52,253,22Z"
                fill="url(#g1)"
                opacity="0.35"
              />

              <rect x="84" y="78" width="80" height="10" rx="5" fill="url(#g2)" opacity="0.9" />

              <rect
                x="155"
                y="112"
                width="240"
                height="150"
                rx="18"
                fill="rgba(255,255,255,0.06)"
                stroke="rgba(255,255,255,0.12)"
              />
              <rect x="175" y="135" width="160" height="10" rx="5" fill="rgba(56,189,248,0.75)" />
              <rect x="175" y="158" width="210" height="8" rx="4" fill="rgba(238,242,255,0.25)" />
              <rect x="175" y="176" width="190" height="8" rx="4" fill="rgba(238,242,255,0.22)" />
              <rect x="175" y="194" width="140" height="8" rx="4" fill="rgba(238,242,255,0.18)" />

              <motion.circle cx="190" cy="248" r="10" fill="rgba(56,189,248,0.9)" variants={pulse} />
              <motion.circle
                cx="240"
                cy="248"
                r="10"
                fill="rgba(52,211,153,0.9)"
                variants={pulse}
                transition={reduce ? undefined : { delay: 0.15 }}
              />
              <motion.circle
                cx="290"
                cy="248"
                r="10"
                fill="rgba(56,189,248,0.65)"
                variants={pulse}
                transition={reduce ? undefined : { delay: 0.3 }}
              />

              <motion.path
                d="M200 248 L230 248"
                stroke="rgba(238,242,255,0.9)"
                strokeWidth="2"
                fill="none"
                variants={drawLine}
              />
              <motion.path
                d="M250 248 L280 248"
                stroke="rgba(238,242,255,0.9)"
                strokeWidth="2"
                fill="none"
                variants={drawLine}
              />

              <rect x="120" y="300" width="300" height="20" rx="10" fill="rgba(0,0,0,0.35)" />
            </svg>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className="mt-4 grid gap-2 text-sm"
            style={{ color: "var(--muted)" }}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold" style={{ color: "var(--text)" }}>
                AI Capabilities
              </span>
              <span className="text-xs">Chatbots • Agents • Automations</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {["LLM Integration", "RAG", "Prompt Engineering", "Workflow Automation"].map((t) => (
                <motion.span
                  key={t}
                  variants={chipHover}
                  className="rounded-full px-3 py-1 text-xs"
                  style={{
                    border: "1px solid var(--border)",
                    background: "color-mix(in oklab, var(--card) 60%, transparent)",
                    color: "var(--text)",
                  }}
                >
                  {t}
                </motion.span>
              ))}
            </div>

            <div
              className="mt-1 rounded-xl px-4 py-3 text-xs"
              style={{
                border: "1px solid var(--border)",
                background: "color-mix(in oklab, var(--card) 62%, transparent)",
              }}
            >
              <span style={{ color: "var(--muted)" }}>Build AI-powered features like</span>{" "}
              <span style={{ color: "var(--text)" }}>
                customer support chatbots, internal knowledge assistants, and automation agents
              </span>{" "}
              <span style={{ color: "var(--muted)" }}>on top of your Laravel/SaaS systems.</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}