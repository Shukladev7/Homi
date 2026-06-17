"use client";

import { homiIntroContent } from "@/data/homi-intro";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useSequentialReveal } from "@/hooks/use-sequential-reveal";
import { motion } from "framer-motion";

/**
 * Time-of-day visual card representing different study moments.
 * Uses abstract gradient circles with warm/cool tones — no chat bubbles.
 */
function TimeOfDayCard({
  label,
  gradient,
  visible,
}: {
  label: string;
  gradient: string;
  visible: boolean;
}) {
  return (
    <motion.div
      className="flex flex-col items-center gap-3"
      initial={{ opacity: 0, y: 16 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div
        className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full ${gradient} shadow-lg`}
        aria-hidden="true"
      />
      <span className="text-sm sm:text-base text-[var(--color-text-muted)] font-medium">
        {label}
      </span>
    </motion.div>
  );
}

/** Gradient mappings for each time-of-day visual */
const timeGradients: Record<string, string> = {
  Morning:
    "bg-gradient-to-br from-amber-300 via-orange-400 to-yellow-200",
  Afternoon:
    "bg-gradient-to-br from-sky-400 via-blue-500 to-cyan-300",
  Night:
    "bg-gradient-to-br from-indigo-600 via-purple-700 to-slate-900",
  "Exam preparation":
    "bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-400",
};

export function HomiIntroSection() {
  const { ref, animationProps } = useScrollAnimation({ threshold: 0.15 });

  const {
    containerRef: sequenceRef,
    visibleItems,
    allRevealed,
  } = useSequentialReveal({
    itemCount: homiIntroContent.availabilitySequence.length,
    staggerDelay: 600,
    threshold: 0.3,
  });

  const {
    containerRef: cardsRef,
    visibleItems: cardVisible,
  } = useSequentialReveal({
    itemCount: homiIntroContent.timeOfDay.length,
    staggerDelay: 300,
    threshold: 0.2,
  });

  return (
    <section
      id="homi-intro"
      aria-label="Meet Homi"
      className="w-full bg-[var(--color-bg-primary)] py-[var(--spacing-section-gap)] px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-16">
        {/* Tagline — ≥32px via section-heading token */}
        <motion.h2
          ref={ref as React.RefObject<HTMLHeadingElement>}
          className="text-[length:var(--font-size-section-heading)] leading-[var(--line-height-section-heading)] font-bold text-[var(--color-text-primary)]"
          {...animationProps}
        >
          {homiIntroContent.tagline}
        </motion.h2>

        {/* Availability sequence — scroll-triggered sequential reveal */}
        <div
          ref={sequenceRef as React.RefObject<HTMLDivElement>}
          className="flex flex-col items-center gap-4"
        >
          {homiIntroContent.availabilitySequence.map((line, i) => (
            <motion.p
              key={i}
              className="text-lg sm:text-xl md:text-2xl text-[var(--color-text-muted)] font-medium"
              initial={{ opacity: 0, y: 12 }}
              animate={
                visibleItems[i]
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 12 }
              }
              transition={{
                duration: 0.5,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              {line}
            </motion.p>
          ))}

          {/* Time summary — appears after all sequence items revealed */}
          <motion.p
            className="mt-6 text-xl sm:text-2xl md:text-3xl font-semibold text-[var(--color-text-primary)]"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={
              allRevealed
                ? { opacity: 1, scale: 1 }
                : { opacity: 0, scale: 0.95 }
            }
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {homiIntroContent.timeSequence}
          </motion.p>
        </div>

        {/* Time-of-day visuals — abstract gradient circles, NO chat bubbles */}
        <div
          ref={cardsRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-2 sm:grid-cols-4 gap-8 sm:gap-12"
          role="list"
          aria-label="Times of day Homi is available"
        >
          {homiIntroContent.timeOfDay.map((label, i) => (
            <div key={label} role="listitem">
              <TimeOfDayCard
                label={label}
                gradient={timeGradients[label] ?? "bg-gradient-to-br from-gray-400 to-gray-600"}
                visible={cardVisible[i] ?? false}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
