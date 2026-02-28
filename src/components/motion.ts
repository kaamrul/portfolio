import type { Variants } from "framer-motion";

const easeOut = [0.16, 1, 0.3, 1] as const;
const easeInOut = [0.65, 0, 0.35, 1] as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(6px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: easeOut },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, ease: easeOut } },
};

export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.08 } },
};

export const floaty: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: [10, 0, 10],
    transition: { duration: 5, ease: easeInOut, repeat: Infinity },
  },
};

export const hoverCard: Variants = {
  rest: { y: 0, scale: 1, filter: "blur(0px)" },
  hover: {
    y: -6,
    scale: 1.01,
    transition: { duration: 0.25, ease: easeOut },
  },
};

export const glow: Variants = {
  rest: { boxShadow: "var(--shadow)" },
  hover: {
    boxShadow:
      "0 25px 70px rgba(0,0,0,0.35), 0 0 0 1px var(--border), 0 0 40px color-mix(in oklab, var(--accent1) 28%, transparent)",
    transition: { duration: 0.25, ease: easeOut },
  },
};

export const chipHover: Variants = {
  rest: { y: 0 },
  hover: { y: -2, transition: { duration: 0.18, ease: easeOut } },
};

export const pulse: Variants = {
  rest: { opacity: 0.9, scale: 1 },
  hover: {
    opacity: [0.85, 1, 0.85],
    scale: [1, 1.08, 1],
    transition: { duration: 1.6, repeat: Infinity, ease: easeInOut },
  },
};

export const drawLine: Variants = {
  rest: { pathLength: 0.6, opacity: 0.25 },
  hover: {
    pathLength: 1,
    opacity: 0.55,
    transition: { duration: 0.6, ease: easeOut },
  },
};

export const cardHover: Variants = {
  rest: { y: 0 },
  hover: { y: -6, transition: { duration: 0.25, ease: easeOut } },
};

export const hoverLift: Variants = {
  rest: { y: 0 },
  hover: { y: -3, transition: { duration: 0.18, ease: easeOut } },
};