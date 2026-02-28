"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaRobot,
  FaServer,
  FaShieldAlt,
} from "react-icons/fa";
import { data } from "@/lib/data";
import { cardHover, fadeUp } from "./motion";

type Project = (typeof data.projects)[number];

function SectionTitle() {
  return (
    <div className="mb-8">
      <h2
        className="text-4xl font-semibold tracking-tight"
        style={{ color: "var(--text)" }}
      >
        Projects
      </h2>
      <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
        Selected work — products, systems, and experiments I’ve shipped.
      </p>
    </div>
  );
}

function IconByType({ type }: { type?: Project["type"] }) {
  const common = {
    size: 18,
    style: { color: "color-mix(in oklab, var(--text) 80%, var(--accent1))" },
  };

  if (type === "ai") return <FaRobot {...common} />;
  if (type === "backend") return <FaServer {...common} />;
  if (type === "security") return <FaShieldAlt {...common} />;
  return <FaServer {...common} />;
}

function Pill({ label }: { label: string }) {
  return (
    <span
      className="rounded-full px-3 py-1 text-xs"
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

function ProjectCard({ p }: { p: Project }) {
  const reduce = useReducedMotion();

  return (
    <motion.article
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeUp}
      className="relative h-full"
    >
      <motion.div
        initial="rest"
        whileHover={reduce ? "rest" : "hover"}
        variants={cardHover}
        className="rounded-2xl p-6 flex flex-col h-full"
        style={{
          border: "1px solid var(--border)",
          background: "color-mix(in oklab, var(--card) 70%, transparent)",
          boxShadow: "var(--shadow)",
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div
              className="grid h-10 w-10 place-items-center rounded-xl"
              style={{
                background: "color-mix(in oklab, var(--bg) 55%, transparent)",
                border: "1px solid var(--border)",
              }}
            >
              <IconByType type={p.type} />
            </div>

            <div>
              <div
                className="text-base font-semibold"
                style={{ color: "var(--text)" }}
              >
                {p.title}
              </div>

              <div className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
                {p.time ? p.time : ""}
                {p.role ? (p.time ? ` • ${p.role}` : p.role) : ""}
                {p.status ? ` • ${p.status}` : ""}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {p.github ? (
              <a
                href={p.github}
                target="_blank"
                rel="noreferrer"
                className="grid h-9 w-9 place-items-center rounded-xl"
                style={{
                  border: "1px solid var(--border)",
                  background: "color-mix(in oklab, var(--card) 60%, transparent)",
                  color: "var(--muted)",
                }}
                aria-label="GitHub"
                title="GitHub"
              >
                <FaGithub size={16} />
              </a>
            ) : null}

            {p.live ? (
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="grid h-9 w-9 place-items-center rounded-xl"
                style={{
                  border: "1px solid var(--border)",
                  background: "color-mix(in oklab, var(--card) 60%, transparent)",
                  color: "var(--muted)",
                }}
                aria-label="Live"
                title="Live demo"
              >
                <FaExternalLinkAlt size={14} />
              </a>
            ) : null}
          </div>
        </div>

        {p.summary ? (
          <p className="mt-4 text-sm leading-6" style={{ color: "var(--muted)" }}>
            {p.summary}
          </p>
        ) : null}

        {p.highlights?.length ? (
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm" style={{ color: "var(--muted)" }}>
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        ) : null}

        <div className="mt-5 flex flex-wrap gap-2">
          {p.stack?.map((t) => (
            <Pill key={t} label={t} />
          ))}
        </div>
      </motion.div>
    </motion.article>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="py-14">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle />

        <div className="grid gap-6 md:grid-cols-2 items-stretch">
          {data.projects.map((p, idx) => (
            <ProjectCard key={`${p.title}-${idx}`} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}