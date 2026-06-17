"use client";

import { motion, type Variants } from "framer-motion";
import type { LearningStage } from "@/data/adaptive-learning";

interface LearningPathProps {
  stages: readonly LearningStage[];
  reducedMotion: boolean;
}

const nodeVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

const lineVariants: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

/**
 * LearningPath
 *
 * Displays 4 sequential stages (Assessment → Gap Detection → Personalized Path → Mastery Progress)
 * connected by lines/arrows, forming an abstract learning path flowchart.
 *
 * Sequential reveal: each stage animates in one after another (total ≤4s, ~1s per stage).
 * Reduced motion: all stages shown in final state immediately.
 */
export function LearningPath({ stages, reducedMotion }: LearningPathProps) {
  // Total animation ≤4s: 4 stages × 1s each (0.6s node + 0.4s connector)
  const stageDelay = 1; // 1s per stage

  return (
    <div
      className="relative w-full max-w-3xl mx-auto"
      aria-label="Learning path: Assessment, Gap Detection, Personalized Path, Mastery Progress"
      role="img"
    >
      {/* Desktop: horizontal layout */}
      <div className="hidden md:flex items-center justify-between gap-0">
        {stages.map((stage, i) => (
          <div key={stage.id} className="flex items-center">
            {/* Stage node */}
            <motion.div
              className="flex flex-col items-center"
              variants={reducedMotion ? undefined : nodeVariants}
              initial={reducedMotion ? false : "hidden"}
              animate="visible"
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { delay: i * stageDelay, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
              }
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center border-2 border-indigo-500/60"
                style={{
                  background:
                    i === stages.length - 1
                      ? "linear-gradient(135deg, var(--color-accent-indigo), var(--color-accent-violet))"
                      : `rgba(99, 102, 241, ${0.08 + i * 0.07})`,
                }}
              >
                <span className="text-white text-sm font-semibold">
                  {i + 1}
                </span>
              </div>
              <span className="mt-3 text-xs sm:text-sm text-zinc-400 text-center max-w-[100px]">
                {stage.label}
              </span>
            </motion.div>

            {/* Connecting line + arrow (not after last stage) */}
            {i < stages.length - 1 && (
              <motion.div
                className="flex items-center mx-2"
                variants={reducedMotion ? undefined : lineVariants}
                initial={reducedMotion ? false : "hidden"}
                animate="visible"
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { delay: i * stageDelay + 0.6, duration: 0.4, ease: "easeOut" }
                }
                style={{ originX: 0 }}
              >
                <div className="w-12 lg:w-20 h-0.5 bg-gradient-to-r from-indigo-500 to-violet-500" />
                <div className="w-0 h-0 border-t-[5px] border-t-transparent border-b-[5px] border-b-transparent border-l-[8px] border-l-violet-500" />
              </motion.div>
            )}
          </div>
        ))}
      </div>

      {/* Mobile: vertical layout */}
      <div className="flex md:hidden flex-col items-center gap-0">
        {stages.map((stage, i) => (
          <div key={stage.id} className="flex flex-col items-center">
            {/* Stage node */}
            <motion.div
              className="flex flex-col items-center"
              variants={reducedMotion ? undefined : nodeVariants}
              initial={reducedMotion ? false : "hidden"}
              animate="visible"
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : { delay: i * stageDelay, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
              }
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center border-2 border-indigo-500/60"
                style={{
                  background:
                    i === stages.length - 1
                      ? "linear-gradient(135deg, var(--color-accent-indigo), var(--color-accent-violet))"
                      : `rgba(99, 102, 241, ${0.08 + i * 0.07})`,
                }}
              >
                <span className="text-white text-sm font-semibold">
                  {i + 1}
                </span>
              </div>
              <span className="mt-2 text-sm text-zinc-400 text-center">
                {stage.label}
              </span>
            </motion.div>

            {/* Connecting line (vertical, not after last) */}
            {i < stages.length - 1 && (
              <motion.div
                className="flex flex-col items-center my-2"
                variants={reducedMotion ? undefined : lineVariants}
                initial={reducedMotion ? false : "hidden"}
                animate="visible"
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { delay: i * stageDelay + 0.6, duration: 0.4, ease: "easeOut" }
                }
                style={{ originY: 0 }}
              >
                <div className="w-0.5 h-8 bg-gradient-to-b from-indigo-500 to-violet-500" />
                <div className="w-0 h-0 border-l-[5px] border-l-transparent border-r-[5px] border-r-transparent border-t-[8px] border-t-violet-500" />
              </motion.div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
