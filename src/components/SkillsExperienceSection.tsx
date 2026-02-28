"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  SiLaravel,
  SiPhp,
  SiMysql,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiVuedotjs,
  SiTailwindcss,
  SiBootstrap,
  SiGit,
  SiDocker,
  SiLinux,
  SiJira,
  SiOpenai,
} from "react-icons/si";
import { FaServer, FaRobot, FaShieldAlt } from "react-icons/fa";
import { data } from "@/lib/data";

type Skills = Record<string, string[]>;
type Exp = (typeof data.experience)[number];

import { cardHover, fadeUp } from "./motion";

function SectionTitle() {
  return (
    <div className="mb-8">
      <h2 className="text-4xl font-semibold tracking-tight" style={{ color: "var(--text)" }}>
        Skills & Experience
      </h2>
      <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
        A focused skill matrix + a timeline of roles, delivery, and impact.
      </p>
    </div>
  );
}

function SkillIcon({ name }: { name: string }) {
  const common = { size: 22, style: { color: "color-mix(in oklab, var(--text) 80%, var(--accent1))" } };

  // map your skills to icons (extend anytime)
  const map: Record<string, React.ReactNode> = {
    Laravel: <SiLaravel {...common} />,
    PHP: <SiPhp {...common} />,
    MySQL: <SiMysql {...common} />,
    JavaScript: <SiJavascript {...common} />,
    "React.js": <SiReact {...common} />,
    "Next.js": <SiNextdotjs {...common} />,
    "Vue.js": <SiVuedotjs {...common} />,
    "Tailwind CSS": <SiTailwindcss {...common} />,
    Bootstrap: <SiBootstrap {...common} />,
    Git: <SiGit {...common} />,
    Linux: <SiLinux {...common} />,
    "VPS Deployment": <FaServer {...common} />,
    "CI/CD": <FaServer {...common} />,
    Jira: <SiJira {...common} />,
    "Docker (basic)": <SiDocker {...common} />,
    "AI Chatbot Development": <FaRobot {...common} />,
    "AI Agent Systems": <FaRobot {...common} />,
    "LLM API Integration": <SiOpenai {...common} />,
    "Security Best Practices": <FaShieldAlt {...common} />,
    "Authentication & Authorization": <FaShieldAlt {...common} />,
  };

  return map[name] ?? <span className="text-xs font-semibold" style={{ color: "var(--muted)" }}>•</span>;
}

function SkillGrid({ title, items }: { title: string; items: string[] }) {
  const reduce = useReducedMotion();

  return (
    <div className="relative">
      {/* small left dot + line (like screenshot) */}
      <div className="absolute -left-6 top-2 hidden lg:block">
        <div
          className="h-2.5 w-2.5 rounded-full"
          style={{
            background: "color-mix(in oklab, var(--border) 65%, transparent)",
            boxShadow: "0 0 0 1px var(--border)",
          }}
        />
      </div>

      <h3 className="text-lg font-semibold" style={{ color: "color-mix(in oklab, var(--text) 75%, var(--accent1))" }}>
        {title}
      </h3>

      <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
        {items.map((s) => (
          <motion.div
            key={s}
            variants={cardHover}
            initial="rest"
            whileHover={reduce ? "rest" : "hover"}
            className="rounded-2xl p-3 text-center"
            style={{
              border: "1px solid var(--border)",
              background: "color-mix(in oklab, var(--card) 65%, transparent)",
            }}
          >
            <div className="mx-auto grid h-9 w-9 place-items-center rounded-xl"
              style={{ background: "color-mix(in oklab, var(--bg) 55%, transparent)", border: "1px solid var(--border)" }}>
              <SkillIcon name={s} />
            </div>
            <div className="mt-2 text-[11px] leading-4" style={{ color: "var(--muted)" }}>
              {s}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function SkillsLeft({ skills }: { skills: Skills }) {
  // choose “screenshot-like” categories (rename freely)
  const programming = ["PHP", "JavaScript"];
  const frameworks = ["Laravel", "Vue.js", "React.js", "Next.js", "Tailwind CSS", "Bootstrap"];
  const ai = ["AI Chatbot Development", "AI Agent Systems", "LLM API Integration", "Prompt Engineering"];
  const devops = ["Git", "Linux", "VPS Deployment", "CI/CD", "Docker (basic)", "Jira"];

  return (
    <div className="relative">
      {/* vertical line for left block */}
      <div
        className="absolute -left-5 top-0 hidden lg:block lg:h-full lg:w-px"
        style={{ background: "color-mix(in oklab, var(--border) 90%, transparent)" }}
      />

      <div className="space-y-10">
        <SkillGrid title="Programming Languages" items={programming} />
        <SkillGrid title="Frameworks / Libraries" items={frameworks} />
        <SkillGrid title="AI & Automation" items={ai} />
        <SkillGrid title="DevOps & Tools" items={devops} />
      </div>
    </div>
  );
}

function CompanyPill({ org, geo }: { org: string; geo?: string }) {
  return (
    <div className="mb-6 flex items-center gap-3">
      <div
        className="grid h-11 w-11 place-items-center rounded-full"
        style={{
          background: "color-mix(in oklab, var(--accent1) 25%, transparent)",
          border: "1px solid color-mix(in oklab, var(--accent1) 25%, var(--border))",
          boxShadow: "0 0 30px color-mix(in oklab, var(--accent1) 22%, transparent)",
        }}
      >
        <div className="h-4 w-6 rounded-md" style={{ border: "2px solid rgba(255,255,255,0.65)" }} />
      </div>
      <div className="text-sm font-semibold" style={{ color: "color-mix(in oklab, var(--text) 75%, var(--accent1))" }}>
        {org}{geo ? `, ${geo}` : ""}
      </div>
    </div>
  );
}

function ExperienceTimeline({ items }: { items: Exp[] }) {
  const reduce = useReducedMotion();

  // group by org like screenshot
  const groups = items.reduce<Record<string, Exp[]>>((acc, cur) => {
    acc[cur.org] = acc[cur.org] ? [...acc[cur.org], cur] : [cur];
    return acc;
  }, {});

  return (
    <div className="relative">
      {Object.entries(groups).map(([org, list]) => (
        <div key={org} className="mb-10">
          <CompanyPill org={org} geo="Bangladesh" />

          <div className="relative pl-8">
            {/* vertical line */}
            <div
              className="absolute left-3 top-0 h-full w-px"
              style={{ background: "color-mix(in oklab, var(--border) 90%, transparent)" }}
            />

            <div className="space-y-8">
              {list.map((x, idx) => (
                <motion.div
                  key={`${x.role}-${x.time}-${idx}`}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.25 }}
                  variants={fadeUp}
                  className="relative"
                >
                  {/* dot */}
                  <div className="absolute left-3 top-2 -translate-x-1/2">
                    <div
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        background: "color-mix(in oklab, var(--accent2) 50%, var(--accent1))",
                        boxShadow: "0 0 25px color-mix(in oklab, var(--accent1) 28%, transparent)",
                      }}
                    />
                  </div>

                  <motion.div
                    initial="rest"
                    whileHover={reduce ? "rest" : "hover"}
                    variants={cardHover}
                    className="rounded-2xl p-5"
                    style={{
                      border: "1px solid var(--border)",
                      background: "color-mix(in oklab, var(--card) 70%, transparent)",
                      boxShadow: "var(--shadow)",
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="text-base font-semibold" style={{ color: "var(--text)" }}>
                          {x.role}
                        </div>
                        <div className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
                          {x.time}{x.geo ? ` • ${x.geo}` : ""}
                        </div>
                      </div>
                    </div>

                    {x.summary ? (
                      <p className="mt-3 text-sm leading-6" style={{ color: "var(--muted)" }}>
                        {x.summary}
                      </p>
                    ) : null}

                    <ul className="mt-3 list-disc space-y-2 pl-5 text-sm" style={{ color: "var(--muted)" }}>
                      {x.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>

                    {x.stack?.length ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {x.stack.map((t) => (
                          <span
                            key={t}
                            className="rounded-full px-3 py-1 text-xs"
                            style={{
                              border: "1px solid var(--border)",
                              background: "color-mix(in oklab, var(--card) 60%, transparent)",
                              color: "var(--muted)",
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function SkillsExperienceSection() {
  return (
    <section id="experience" className="py-14">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          {/* LEFT */}
          <div className="hidden lg:block h-full">
            <SkillsLeft skills={data.skills} />
          </div>

          {/* RIGHT */}
          <div className="h-full">
            <div className="rounded-2xl lg:h-[calc(100vh-0px)] overflow-y-auto pr-2" style={{ scrollbarGutter: "stable" }}>
                <ExperienceTimeline items={data.experience} />
            </div>

            {/* mobile: show skills below timeline */}
            <div className="mt-10 lg:hidden">
              <SkillsLeft skills={data.skills} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}