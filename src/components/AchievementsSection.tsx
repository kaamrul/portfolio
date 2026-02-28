"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaTrophy, FaCertificate, FaMedal } from "react-icons/fa";
import { data } from "@/lib/data";
import { cardHover, fadeUp } from "./motion";

type Achievement = (typeof data.achievements)[number];

function SectionTitle() {
  return (
    <div className="mb-8">
      <h2 className="text-4xl font-semibold tracking-tight" style={{ color: "var(--text)" }}>
        Achievements
      </h2>
      <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
        Highlights, awards, certifications, and notable wins.
      </p>
    </div>
  );
}

function IconByType({ type }: { type?: Achievement["type"] }) {
  const common = { size: 18, style: { color: "color-mix(in oklab, var(--text) 80%, var(--accent1))" } };

  if (type === "award") return <FaTrophy {...common} />;
  if (type === "cert") return <FaCertificate {...common} />;
  if (type === "medal") return <FaMedal {...common} />;

  return <FaTrophy {...common} />;
}

function GroupPill({ label }: { label: string }) {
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
        <IconByType type={"award"} />
      </div>

      <div className="text-sm font-semibold" style={{ color: "color-mix(in oklab, var(--text) 75%, var(--accent1))" }}>
        {label}
      </div>
    </div>
  );
}

function AchievementsTimeline({ items }: { items: Achievement[] }) {
  const reduce = useReducedMotion();

  // group by category (Awards / Certifications / Others)
  const groups = items.reduce<Record<string, Achievement[]>>((acc, cur) => {
    const key = cur.category ?? "Highlights";
    acc[key] = acc[key] ? [...acc[key], cur] : [cur];
    return acc;
  }, {});

  return (
    <div className="relative">
      {Object.entries(groups).map(([category, list]) => (
        <div key={category} className="mb-10">
          <GroupPill label={category} />

          <div className="relative pl-8">
            {/* vertical line */}
            <div
              className="absolute left-3 top-0 h-full w-px"
              style={{ background: "color-mix(in oklab, var(--border) 90%, transparent)" }}
            />

            <div className="space-y-8">
              {list.map((x, idx) => (
                <motion.div
                  key={`${x.title}-${x.time ?? ""}-${idx}`}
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
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div
                          className="grid h-10 w-10 place-items-center rounded-xl"
                          style={{
                            background: "color-mix(in oklab, var(--bg) 55%, transparent)",
                            border: "1px solid var(--border)",
                          }}
                        >
                          <IconByType type={x.type} />
                        </div>

                        <div>
                          <div className="text-base font-semibold" style={{ color: "var(--text)" }}>
                            {x.title}
                          </div>

                          <div className="mt-1 text-xs" style={{ color: "var(--muted)" }}>
                            {x.time ? x.time : ""}
                            {x.issuer ? (x.time ? ` • ${x.issuer}` : x.issuer) : ""}
                            {x.location ? ` • ${x.location}` : ""}
                          </div>
                        </div>
                      </div>

                      {x.badge ? (
                        <span
                          className="rounded-full px-3 py-1 text-xs"
                          style={{
                            border: "1px solid var(--border)",
                            background: "color-mix(in oklab, var(--card) 60%, transparent)",
                            color: "var(--muted)",
                          }}
                        >
                          {x.badge}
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
                        {x.points.map((p) => (
                          <li key={p}>{p}</li>
                        ))}
                      </ul>
                    ) : null}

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

                    {x.link ? (
                      <div className="mt-4">
                        <a
                          href={x.link}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm underline underline-offset-4"
                          style={{ color: "color-mix(in oklab, var(--text) 70%, var(--accent1))" }}
                        >
                          View details
                        </a>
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

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-14">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle />
        <AchievementsTimeline items={data.achievements} />
      </div>
    </section>
  );
}