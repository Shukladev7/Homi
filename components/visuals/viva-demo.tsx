"use client";

import { motion, type Variants } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.3,
      staggerChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const pulseVariants: Variants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: [0.8, 1.05, 1],
    opacity: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

/**
 * Abstract visual demonstrating Viva AI's 4 states:
 * Speaking, Listening, Confidence Score, and Expression Analysis.
 *
 * Uses a 2×2 grid of abstract visual cards with indigo/violet accents.
 * Entrance animation completes within 2s total (container + staggered cards).
 */
export function VivaDemoVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className="grid grid-cols-2 gap-4 sm:gap-6 w-full max-w-lg mx-auto"
      variants={prefersReducedMotion ? undefined : containerVariants}
      initial={prefersReducedMotion ? false : "hidden"}
      animate="visible"
      aria-hidden="true"
    >
      {/* Speaking — sound wave visualization */}
      <motion.div
        className="relative flex flex-col items-center justify-center gap-3 rounded-2xl border border-indigo-500/20 bg-indigo-950/30 p-5 sm:p-6 aspect-square"
        variants={prefersReducedMotion ? undefined : cardVariants}
      >
        <svg
          viewBox="0 0 80 40"
          className="w-16 h-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {[12, 24, 36, 48, 60, 72].map((x, i) => (
            <motion.rect
              key={`wave-${x}`}
              x={x - 2}
              y={20 - [8, 14, 10, 16, 12, 6][i]}
              width="4"
              height={[16, 28, 20, 32, 24, 12][i]}
              rx="2"
              fill="url(#viva-gradient)"
              variants={
                prefersReducedMotion
                  ? undefined
                  : {
                      hidden: { scaleY: 0, opacity: 0 },
                      visible: {
                        scaleY: 1,
                        opacity: 1,
                        transition: {
                          duration: 0.3,
                          delay: i * 0.05,
                          ease: "easeOut",
                        },
                      },
                    }
              }
              style={{ transformOrigin: `${x}px 20px` }}
            />
          ))}
          <defs>
            <linearGradient
              id="viva-gradient"
              x1="0%"
              y1="0%"
              x2="0%"
              y2="100%"
            >
              <stop offset="0%" stopColor="var(--color-accent-indigo)" />
              <stop offset="100%" stopColor="var(--color-accent-violet)" />
            </linearGradient>
          </defs>
        </svg>
        <span className="text-xs sm:text-sm text-[var(--color-text-muted)] font-medium">
          Speaking
        </span>
      </motion.div>

      {/* Listening — microphone pulse */}
      <motion.div
        className="relative flex flex-col items-center justify-center gap-3 rounded-2xl border border-violet-500/20 bg-violet-950/30 p-5 sm:p-6 aspect-square"
        variants={prefersReducedMotion ? undefined : cardVariants}
      >
        <div className="relative flex items-center justify-center">
          <motion.div
            className="absolute w-12 h-12 rounded-full bg-violet-500/20"
            variants={prefersReducedMotion ? undefined : pulseVariants}
          />
          <motion.div
            className="absolute w-8 h-8 rounded-full bg-violet-500/30"
            variants={prefersReducedMotion ? undefined : pulseVariants}
          />
          <svg
            viewBox="0 0 24 24"
            className="relative w-6 h-6 text-[var(--color-accent-violet)]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="9" y="2" width="6" height="11" rx="3" />
            <path d="M5 10a7 7 0 0 0 14 0" />
            <line x1="12" y1="19" x2="12" y2="22" />
          </svg>
        </div>
        <span className="text-xs sm:text-sm text-[var(--color-text-muted)] font-medium">
          Listening
        </span>
      </motion.div>

      {/* Confidence Score — gauge/percentage */}
      <motion.div
        className="relative flex flex-col items-center justify-center gap-3 rounded-2xl border border-indigo-500/20 bg-indigo-950/30 p-5 sm:p-6 aspect-square"
        variants={prefersReducedMotion ? undefined : cardVariants}
      >
        <div className="relative flex items-center justify-center">
          <svg
            viewBox="0 0 60 60"
            className="w-14 h-14"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background circle */}
            <circle
              cx="30"
              cy="30"
              r="24"
              stroke="rgba(99, 102, 241, 0.2)"
              strokeWidth="4"
            />
            {/* Progress arc */}
            <motion.circle
              cx="30"
              cy="30"
              r="24"
              stroke="url(#score-gradient)"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 24}`}
              strokeDashoffset={`${2 * Math.PI * 24 * 0.15}`}
              transform="rotate(-90 30 30)"
              variants={
                prefersReducedMotion
                  ? undefined
                  : {
                      hidden: {
                        strokeDashoffset: `${2 * Math.PI * 24}`,
                        opacity: 0,
                      },
                      visible: {
                        strokeDashoffset: `${2 * Math.PI * 24 * 0.15}`,
                        opacity: 1,
                        transition: { duration: 0.6, ease: "easeOut" },
                      },
                    }
              }
            />
            <defs>
              <linearGradient
                id="score-gradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="var(--color-accent-indigo)" />
                <stop offset="100%" stopColor="var(--color-accent-violet)" />
              </linearGradient>
            </defs>
          </svg>
          <span className="absolute text-sm font-bold text-[var(--color-accent-indigo)]">
            85%
          </span>
        </div>
        <span className="text-xs sm:text-sm text-[var(--color-text-muted)] font-medium">
          Confidence Score
        </span>
      </motion.div>

      {/* Expression Analysis — facial cue indicator */}
      <motion.div
        className="relative flex flex-col items-center justify-center gap-3 rounded-2xl border border-violet-500/20 bg-violet-950/30 p-5 sm:p-6 aspect-square"
        variants={prefersReducedMotion ? undefined : cardVariants}
      >
        <div className="relative flex items-center justify-center">
          <svg
            viewBox="0 0 48 48"
            className="w-12 h-12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Abstract face outline */}
            <motion.circle
              cx="24"
              cy="24"
              r="18"
              stroke="var(--color-accent-violet)"
              strokeWidth="1.5"
              variants={
                prefersReducedMotion
                  ? undefined
                  : {
                      hidden: { pathLength: 0, opacity: 0 },
                      visible: {
                        pathLength: 1,
                        opacity: 1,
                        transition: { duration: 0.5, ease: "easeOut" },
                      },
                    }
              }
            />
            {/* Eyes */}
            <circle cx="18" cy="20" r="2" fill="var(--color-accent-indigo)" />
            <circle cx="30" cy="20" r="2" fill="var(--color-accent-indigo)" />
            {/* Smile arc */}
            <motion.path
              d="M 17 30 Q 24 36 31 30"
              stroke="var(--color-accent-violet)"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
              variants={
                prefersReducedMotion
                  ? undefined
                  : {
                      hidden: { pathLength: 0, opacity: 0 },
                      visible: {
                        pathLength: 1,
                        opacity: 1,
                        transition: { duration: 0.4, delay: 0.2, ease: "easeOut" },
                      },
                    }
              }
            />
            {/* Analysis markers */}
            <motion.circle
              cx="10"
              cy="14"
              r="3"
              stroke="var(--color-accent-indigo)"
              strokeWidth="1"
              strokeDasharray="2 2"
              fill="none"
              variants={
                prefersReducedMotion
                  ? undefined
                  : {
                      hidden: { scale: 0, opacity: 0 },
                      visible: {
                        scale: 1,
                        opacity: 0.7,
                        transition: { duration: 0.3, delay: 0.3 },
                      },
                    }
              }
            />
            <motion.circle
              cx="38"
              cy="14"
              r="3"
              stroke="var(--color-accent-indigo)"
              strokeWidth="1"
              strokeDasharray="2 2"
              fill="none"
              variants={
                prefersReducedMotion
                  ? undefined
                  : {
                      hidden: { scale: 0, opacity: 0 },
                      visible: {
                        scale: 1,
                        opacity: 0.7,
                        transition: { duration: 0.3, delay: 0.35 },
                      },
                    }
              }
            />
          </svg>
        </div>
        <span className="text-xs sm:text-sm text-[var(--color-text-muted)] font-medium">
          Expression Analysis
        </span>
      </motion.div>
    </motion.div>
  );
}
