"use client";

import { motion, type Variants } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.4,
      staggerChildren: 0.15,
    },
  },
};

const nodeVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.8 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const lineVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const labels = ["Question", "Understanding", "Confidence"];
const nodePositions = [
  { cx: 80, cy: 100 },
  { cx: 200, cy: 100 },
  { cx: 320, cy: 100 },
];

/**
 * Abstract visual representing the Question → Understanding → Confidence flow.
 * Uses three animated circles/nodes connected by lines, with indigo/violet accents.
 * Entrance animation completes within 1s of becoming interactive.
 */
export function HeroVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="relative w-full max-w-md mx-auto"
      variants={prefersReducedMotion ? undefined : containerVariants}
      initial={prefersReducedMotion ? false : "hidden"}
      animate="visible"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 400 200"
        className="w-full h-auto"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Connecting lines */}
        <motion.path
          d="M 110 100 L 170 100"
          stroke="url(#line-gradient)"
          strokeWidth="2"
          strokeLinecap="round"
          variants={prefersReducedMotion ? undefined : lineVariants}
        />
        <motion.path
          d="M 230 100 L 290 100"
          stroke="url(#line-gradient)"
          strokeWidth="2"
          strokeLinecap="round"
          variants={prefersReducedMotion ? undefined : lineVariants}
        />

        {/* Arrow heads */}
        <motion.polygon
          points="170,95 180,100 170,105"
          fill="var(--color-accent-violet)"
          variants={prefersReducedMotion ? undefined : nodeVariants}
        />
        <motion.polygon
          points="290,95 300,100 290,105"
          fill="var(--color-accent-violet)"
          variants={prefersReducedMotion ? undefined : nodeVariants}
        />

        {/* Nodes */}
        {nodePositions.map((pos, i) => (
          <motion.circle
            key={labels[i]}
            cx={pos.cx}
            cy={pos.cy}
            r="30"
            stroke={i === 0 ? "var(--color-accent-indigo)" : "var(--color-accent-violet)"}
            strokeWidth="2"
            fill={
              i === 2
                ? "var(--color-accent-violet)"
                : i === 1
                  ? "rgba(99, 102, 241, 0.15)"
                  : "rgba(99, 102, 241, 0.08)"
            }
            variants={prefersReducedMotion ? undefined : nodeVariants}
          />
        ))}

        {/* Labels */}
        {nodePositions.map((pos, i) => (
          <motion.text
            key={`label-${labels[i]}`}
            x={pos.cx}
            y={pos.cy + 50}
            textAnchor="middle"
            className="text-[11px] fill-[var(--color-text-muted)]"
            variants={prefersReducedMotion ? undefined : nodeVariants}
          >
            {labels[i]}
          </motion.text>
        ))}

        {/* Inner icons — abstract shapes */}
        <motion.text
          x={nodePositions[0].cx}
          y={nodePositions[0].cy + 5}
          textAnchor="middle"
          className="text-base fill-[var(--color-accent-indigo)]"
          variants={prefersReducedMotion ? undefined : nodeVariants}
        >
          ?
        </motion.text>
        <motion.text
          x={nodePositions[1].cx}
          y={nodePositions[1].cy + 5}
          textAnchor="middle"
          className="text-sm fill-[var(--color-accent-indigo)]"
          variants={prefersReducedMotion ? undefined : nodeVariants}
        >
          ✦
        </motion.text>
        <motion.text
          x={nodePositions[2].cx}
          y={nodePositions[2].cy + 5}
          textAnchor="middle"
          className="text-sm fill-white"
          variants={prefersReducedMotion ? undefined : nodeVariants}
        >
          ✓
        </motion.text>

        {/* Gradient definition */}
        <defs>
          <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--color-accent-indigo)" />
            <stop offset="100%" stopColor="var(--color-accent-violet)" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
}
