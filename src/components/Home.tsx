"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";

import { Hero } from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsExperienceSection } from "@/components/SkillsExperienceSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { EducationSection } from "@/components/EducationSection";
import { Footer } from "@/components/Footer";
import { TrustedByStrip } from "./TrustedByStrip";
import { CaseStudyCTA } from "./CaseStudyCTA";

// ✅ Contact কে client-only করলাম (hydration mismatch fix)
const ContactSection = dynamic(
  () => import("@/components/ContactSection").then((m) => m.ContactSection),
  { ssr: false }
);


/** Ultra subtle animated grain overlay */
function GrainOverlay() {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[1] opacity-[0.07] mix-blend-overlay"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)' opacity='.55'/%3E%3C/svg%3E\")",
        backgroundRepeat: "repeat",
        transform: "translateZ(0)",
        animation: reduce ? undefined : "grainShift 7.5s steps(6) infinite",
      }}
    />
  );
}

/** Stripe/Linear style soft background band */
function Band({
  children,
  tint = false,
  blendTop = false,
  blendBottom = true,
}: {
  children: React.ReactNode;
  tint?: boolean;
  blendTop?: boolean;     // first band after Hero
  blendBottom?: boolean;  // last band optional
}) {
  const FADE = 90; // px: fade depth (increase/decrease)

  // Full mask: top + bottom fade (transparent edges)
  const maskBoth = `linear-gradient(
    to bottom,
    transparent 0px,
    rgba(0,0,0,1) ${FADE}px,
    rgba(0,0,0,1) calc(100% - ${FADE}px),
    transparent 100%
  )`;

  // Only bottom fade (for first section যদি hero থেকে blendTop আলাদা করে করো)
  const maskBottomOnly = `linear-gradient(
    to bottom,
    rgba(0,0,0,1) 0px,
    rgba(0,0,0,1) calc(100% - ${FADE}px),
    transparent 100%
  )`;

  // Only top fade (rarely needed)
  const maskTopOnly = `linear-gradient(
    to bottom,
    transparent 0px,
    rgba(0,0,0,1) ${FADE}px,
    rgba(0,0,0,1) 100%
  )`;

  const mask = blendTop && blendBottom
    ? maskBoth
    : blendTop
      ? maskBoth // usually keep both for best seamless
      : blendBottom
        ? maskBoth
        : `linear-gradient(to bottom, rgba(0,0,0,1), rgba(0,0,0,1))`;

  return (
    <section
      className="relative -mt-16" // ✅ overlap sections so they melt together
      style={{
        background: tint
          ? "color-mix(in oklab, var(--card) 52%, transparent)"
          : "transparent",

        // ✅ true blending: fade section edges into transparency
        WebkitMaskImage: mask,
        maskImage: mask,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskSize: "100% 100%",
        maskSize: "100% 100%",
      }}
    >
      {/* subtle tint bloom (optional) */}
      {tint ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, color-mix(in oklab, var(--accent1) 6%, transparent), transparent 55%, color-mix(in oklab, var(--accent2) 5%, transparent))",
            opacity: 0.9,
          }}
        />
      ) : null}

      <div className="relative mx-auto max-w-6xl px-5 py-24">
        {children}
      </div>
    </section>
  );
}

export function Home() {
  return (
    <main className="relative overflow-hidden">

        <GrainOverlay />

        <div className="relative z-[2]">
            <Hero />
        </div>

        <div className="relative z-[2] -mt-24">
            {/* Services */}
            <Band blendTop>
                <ServicesSection />
            </Band>

            <Band tint>
                <TrustedByStrip />
            </Band>

            {/* Projects */}
            <Band >
                <ProjectsSection />
            </Band>

            <Band tint>
                <CaseStudyCTA />
            </Band>

            {/* Skills */}
            <Band>
                <SkillsExperienceSection />
            </Band>

            {/* Achievements */}
            <Band tint>
                <AchievementsSection />
            </Band>

            {/* Education */}
            <Band>
                <EducationSection />
            </Band>

            {/* Contact (strong conversion section) */}
            <Band tint>
                <ContactSection />
            </Band>

            <Footer />
        </div>


        {/* local keyframes */}
        <style jsx>{`
            @keyframes grainShift {
            0% { transform: translate3d(0, 0, 0); }
            20% { transform: translate3d(-2%, -3%, 0); }
            40% { transform: translate3d(-4%, 2%, 0); }
            60% { transform: translate3d(3%, -2%, 0); }
            80% { transform: translate3d(2%, 4%, 0); }
            100% { transform: translate3d(0, 0, 0); }
            }
        `}</style>

    </main>
  );
}