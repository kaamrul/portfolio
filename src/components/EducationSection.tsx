"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import { data } from "@/lib/data";
import { cardHover, fadeUp } from "./motion";

type Edu = (typeof data.education)[number];

function SectionTitle() {
  return (
    <div className="mb-8">
      <h2 className="text-4xl font-semibold tracking-tight" style={{ color: "var(--text)" }}>
        Education
      </h2>
      <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
        Academic background, certifications, and learning milestones.
      </p>
    </div>
  );
}

function SchoolPill({ name, geo }: { name: string; geo?: string }) {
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
        <FaGraduationCap
          size={18}
          style={{ color: "color-mix(in oklab, var(--text) 80%, var(--accent1))" }}
        />
      </div>

      <div className="text-sm font-semibold" style={{ color: "color-mix(in oklab, var(--text) 75%, var(--accent1))" }}>
        {name}{geo ? `, ${geo}` : ""}
      </div>
    </div>
  );
}

function EducationTimeline({ items }: { items: Edu[] }) {
  const reduce = useReducedMotion();

  // group by institute (like experience groups)
  const groups = items.reduce<Record<string, Edu[]>>((acc, cur) => {
    acc[cur.institute] = acc[cur.institute] ? [...acc[cur.institute], cur] : [cur];
    return acc;
  }, {});

  return (
    <div className="relative">
      {Object.entries(groups).map(([institute, list]) => (
        <div key={institute} className="mb-10">
          <SchoolPill name={institute} geo="Bangladesh" />

          <div className="relative pl-8">
            {/* vertical line */}
            <div
              className="absolute left-3 top-0 h-full w-px"
              style={{ background: "color-mix(in oklab, var(--border) 90%, transparent)" }}
            />

            <div className="space-y-8">
              {list.map((x, idx) => (
                <motion.div
                  key={`${x.degree}-${x.time}-${idx}`}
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
                          {x.degree}
                        </div>

                        <div className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
                          {x.time}
                          {x.field ? ` • ${x.field}` : ""}
                          {x.grade ? ` • ${x.grade}` : ""}
                        </div>
                      </div>

                      {x.status ? (
                        <span
                          className="rounded-full px-3 py-1 text-xs"
                          style={{
                            border: "1px solid var(--border)",
                            background: "color-mix(in oklab, var(--card) 60%, transparent)",
                            color: "var(--muted)",
                          }}
                        >
                          {x.status}
                        </span>
                      ) : null}
                    </div>

                    {x.summary ? (
                      <p className="mt-3 text-sm leading-6" style={{ color: "var(--muted)" }}>
                        {x.summary}
                      </p>
                    ) : null}

                    {x.points?.length ? (
                      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm" style={{ color: "var(--muted)" }}>
                        {x.points.map((p: string) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    ) : null}

                    {x.stack?.length ? (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {x.stack.map((t: string) => (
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

export function EducationSection() {
  return (
    <section id="education" className="py-14">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle />
        <EducationTimeline items={data.education} />
      </div>
    </section>
  );
}