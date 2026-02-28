"use client";

import { useEffect, useMemo, useState } from "react";
import { site } from "@/lib/site";
import ThemeToggle from "@/components/ThemeToggle";

const links = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Skills" },
  { href: "#achievements", label: "Achievements" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("#services");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Active section highlight (robust)
    const ids = links.map((l) => l.href.slice(1));
    const els = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!els.length) return;

    const pickClosest = () => {
      // Fallback: closest section to top (when IO doesn't trigger as expected)
      const y = window.scrollY + window.innerHeight * 0.22;
      let best: { id: string; dist: number } | null = null;
      for (const el of els) {
        const top = el.offsetTop;
        const dist = Math.abs(top - y);
        if (!best || dist < best.dist) best = { id: el.id, dist };
      }
      if (best?.id) setActive(`#${best.id}`);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        // Prefer the most visible intersecting section
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) =>
              (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0)
          )[0];

        if (visible?.target?.id) setActive(`#${visible.target.id}`);
        else pickClosest();
      },
      {
        // This makes each section "take over" earlier and feel more accurate
        rootMargin: "-18% 0px -68% 0px",
        threshold: [0.08, 0.12, 0.18, 0.22, 0.28],
      }
    );

    els.forEach((el) => obs.observe(el));

    // Initial + on resize (layout shift হলে)
    pickClosest();
    window.addEventListener("resize", pickClosest, { passive: true });

    return () => {
      obs.disconnect();
      window.removeEventListener("resize", pickClosest);
    };
  }, []);

  const headerStyle: React.CSSProperties = useMemo(
    () => ({
      background: scrolled
        ? "color-mix(in oklab, var(--bg) 86%, transparent)"
        : "color-mix(in oklab, var(--bg) 70%, transparent)",
      boxShadow: scrolled ? "0 18px 60px rgba(0,0,0,0.25)" : "none",
    }),
    [scrolled]
  );

  return (
    <header className="fixed top-0 z-50 w-full">
      {/* premium top glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, color-mix(in oklab, var(--accent1) 55%, transparent), transparent)",
          opacity: scrolled ? 1 : 0.7,
        }}
      />

      <div className="backdrop-blur-xl" style={headerStyle}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          {/* Brand */}
          <a
            href="#"
            className="group flex items-center gap-2 font-semibold tracking-tight"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{
                background: "linear-gradient(90deg, var(--accent1), var(--accent2))",
                boxShadow:
                  "0 0 30px color-mix(in oklab, var(--accent1) 35%, transparent)",
              }}
            />
            <span
              style={{ color: "var(--text)" }}
              className="group-hover:opacity-95 transition-opacity"
            >
              {site.name}
            </span>
          </a>

          {/* Desktop */}
          <nav className="hidden items-center gap-2 md:flex">
            {links.map((l) => {
              const isActive = active === l.href;

              return (
                <a
                  key={l.href}
                  href={l.href}
                  className="group relative rounded-xl px-3 py-2 text-sm font-medium transition duration-300"
                  style={{
                    color: isActive ? "var(--text)" : "var(--muted)",
                    background: isActive
                      ? "color-mix(in oklab, var(--card) 65%, transparent)"
                      : "transparent",
                    boxShadow: isActive
                      ? "inset 0 0 0 1px color-mix(in oklab, var(--border) 85%, transparent)"
                      : "none",
                    transform: "translateY(0)",
                  }}
                >
                  {/* hover lift */}
                  <span className="relative z-10 block transition-transform duration-300 group-hover:-translate-y-[1px]">
                    {l.label}
                  </span>

                  {/* animated underline */}
                  <span
                    aria-hidden
                    className="absolute left-3 right-3 bottom-1 h-[2px] origin-left scale-x-0 rounded-full transition-transform duration-300"
                    style={{
                      background:
                        "linear-gradient(90deg, var(--accent1), var(--accent2))",
                      transform: isActive ? "scaleX(1)" : undefined,
                    }}
                  />

                  {/* hover glow */}
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      boxShadow:
                        "0 0 0 1px color-mix(in oklab, var(--border) 75%, transparent), 0 12px 28px rgba(0,0,0,0.12)",
                    }}
                  />

                  <style jsx>{`
                    a.group:hover span[aria-hidden].origin-left {
                      transform: scaleX(1);
                    }
                  `}</style>
                </a>
              );
            })}

            <a
              className="ml-2 rounded-2xl px-4 py-2 text-sm font-semibold transition-transform duration-300 hover:-translate-y-[1px]"
              style={{
                background: "linear-gradient(90deg, var(--accent1), var(--accent2))",
                color: "#061018",
                boxShadow: "0 14px 40px rgba(0,0,0,0.20)",
              }}
              href={site.cvPath}
              download
            >
              Download CV
            </a>

            {/* ThemeToggle: right-most, perfect spacing */}
            <div className="ml-3 flex items-center justify-end">
              <ThemeToggle />
            </div>
          </nav>

          {/* Mobile */}
          <div className="flex items-center gap-3 md:hidden">
            <a
              className="rounded-xl px-3 py-2 text-sm font-semibold transition-transform duration-300 active:scale-[0.98]"
              style={{
                background: "linear-gradient(90deg, var(--accent1), var(--accent2))",
                color: "#061018",
                boxShadow: "0 12px 34px rgba(0,0,0,0.20)",
              }}
              href={site.cvPath}
              download
            >
              CV
            </a>

            {/* Mobile theme button stays on far right */}
            <ThemeToggle />
          </div>
        </div>

        {/* bottom hairline */}
        <div
          aria-hidden
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(90deg, transparent, color-mix(in oklab, var(--border) 85%, transparent), transparent)",
            opacity: scrolled ? 0.9 : 0.55,
          }}
        />
      </div>
    </header>
  );
}