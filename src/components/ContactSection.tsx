"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane } from "react-icons/fa";
import { cardHover, fadeUp } from "./motion";

function SectionTitle() {
  return (
    <div className="mb-8">
      <h2 className="text-4xl font-semibold tracking-tight" style={{ color: "var(--text)" }}>
        Contact
      </h2>
      <p className="mt-2 text-sm" style={{ color: "var(--muted)" }}>
        Have a project in mind? Let’s talk — I usually reply within 24 hours.
      </p>
    </div>
  );
}

function InfoCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const reduce = useReducedMotion();

  const content = (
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
      <div className="flex items-start gap-3">
        <div
          className="grid h-10 w-10 place-items-center rounded-xl"
          style={{
            background: "color-mix(in oklab, var(--bg) 55%, transparent)",
            border: "1px solid var(--border)",
          }}
        >
          {icon}
        </div>
        <div>
          <div className="text-xs" style={{ color: "var(--muted)" }}>
            {label}
          </div>
          <div className="mt-1 text-sm font-semibold" style={{ color: "var(--text)" }}>
            {value}
          </div>
        </div>
      </div>
    </motion.div>
  );

  if (!href) return content;

  return (
    <a href={href} target="_blank" rel="noreferrer" className="block">
      {content}
    </a>
  );
}

export function ContactSection() {
  const reduce = useReducedMotion();

  // 👉 update these once
  const email = "dev.kaamrul@gmail.com";
  const phone = "+880 1766 247806";
  const location = "Dhaka, Bangladesh";

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "");
    const from = String(fd.get("email") || "");
    const subject = String(fd.get("subject") || "New message from portfolio");
    const message = String(fd.get("message") || "");

    const body = `Name: ${name}\nEmail: ${from}\n\nMessage:\n${message}`;
    const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  }

  return (
    <section id="contact" className="py-14" suppressHydrationWarning>
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          {/* LEFT: Info */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="space-y-4"
          >
            <InfoCard
              icon={<FaEnvelope size={18} style={{ color: "color-mix(in oklab, var(--text) 80%, var(--accent1))" }} />}
              label="Email"
              value={email}
              href={`mailto:${email}`}
            />
            <InfoCard
              icon={<FaPhoneAlt size={18} style={{ color: "color-mix(in oklab, var(--text) 80%, var(--accent1))" }} />}
              label="Phone"
              value={phone}
              href={`tel:${phone}`}
            />
            <InfoCard
              icon={<FaMapMarkerAlt size={18} style={{ color: "color-mix(in oklab, var(--text) 80%, var(--accent1))" }} />}
              label="Location"
              value={location}
            />

            <div className="rounded-2xl p-5" style={{ border: "1px solid var(--border)", background: "color-mix(in oklab, var(--card) 60%, transparent)" }}>
              <div className="text-sm" style={{ color: "var(--muted)" }}>
                Prefer email? Click the address above. For faster context, include:
                <ul className="mt-2 list-disc pl-5 space-y-1">
                  <li>Project type + deadline</li>
                  <li>Tech stack (if any)</li>
                  <li>Budget range (optional)</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Form */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={fadeUp}
            className="rounded-2xl p-6"
            style={{
              border: "1px solid var(--border)",
              background: "color-mix(in oklab, var(--card) 70%, transparent)",
              boxShadow: "var(--shadow)",
            }}
          >
            <form onSubmit={onSubmit} autoComplete="off" className="flex h-full flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs" style={{ color: "var(--muted)" }}>
                    Name
                  </label>
                  <input
                    name="name"
                    required
                    className="mt-2 w-full rounded-xl px-4 py-3 text-sm outline-none"
                    style={{
                      border: "1px solid var(--border)",
                      background: "color-mix(in oklab, var(--bg) 55%, transparent)",
                      color: "var(--text)",
                    }}
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="text-xs" style={{ color: "var(--muted)" }}>
                    Email
                  </label>
                  <input
                    name="email"
                    type="email"
                    autoComplete="off"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    inputMode="email"
                    required
                    className="mt-2 w-full rounded-xl px-4 py-3 text-sm outline-none"
                    style={{
                      border: "1px solid var(--border)",
                      background: "color-mix(in oklab, var(--bg) 55%, transparent)",
                      color: "var(--text)",
                    }}
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs" style={{ color: "var(--muted)" }}>
                  Subject
                </label>
                <input
                  name="subject"
                  className="mt-2 w-full rounded-xl px-4 py-3 text-sm outline-none"
                  style={{
                    border: "1px solid var(--border)",
                    background: "color-mix(in oklab, var(--bg) 55%, transparent)",
                    color: "var(--text)",
                  }}
                  placeholder="Project inquiry / Collaboration / Freelance"
                />
              </div>

              <div className="flex-1">
                <label className="text-xs" style={{ color: "var(--muted)" }}>
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  className="mt-2 min-h-[160px] w-full resize-none rounded-xl px-4 py-3 text-sm outline-none"
                  style={{
                    border: "1px solid var(--border)",
                    background: "color-mix(in oklab, var(--bg) 55%, transparent)",
                    color: "var(--text)",
                  }}
                  placeholder="Tell me about your project..."
                />
              </div>

              <motion.button
                type="submit"
                initial="rest"
                whileHover={reduce ? "rest" : "hover"}
                variants={cardHover}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold"
                style={{
                  border: "1px solid color-mix(in oklab, var(--accent1) 30%, var(--border))",
                  background: "color-mix(in oklab, var(--accent1) 18%, transparent)",
                  color: "color-mix(in oklab, var(--text) 85%, var(--accent1))",
                  boxShadow: "0 0 35px color-mix(in oklab, var(--accent1) 16%, transparent)",
                }}
              >
                <FaPaperPlane size={14} />
                Send Message
              </motion.button>

              <div className="text-[11px]" style={{ color: "var(--muted)" }}>
                This form opens your email client (mailto). If you want a real backend submission (API),
                tell me which provider you prefer: Formspree / Resend / Nodemailer.
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}