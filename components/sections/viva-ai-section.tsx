"use client";

import { motion } from "framer-motion";
import { vivaAIContent } from "@/data/viva-ai";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { VivaDemoVisual } from "@/components/visuals/viva-demo";
import { staggerContainer } from "@/lib/animation-presets";

/**
 * Viva AI Section — fullscreen dark section showcasing the AI viva preparation feature.
 *
 * Displays a large headline, an abstract 4-state demo visual, and supporting copy
 * (tagline + use-case list). Uses a darker background (#0f0f0f) to provide visual
 * contrast against adjacent sections (#050505).
 *
 * Entrance animation sequence completes within ≤2s.
 */
export function VivaAISection() {
  const { ref, animationProps } = useScrollAnimation({
    threshold: 0.15,
    duration: 600,
  });
  const { ref: copyRef, animationProps: copyAnimationProps } =
    useScrollAnimation({ threshold: 0.2, duration: 500, delay: 400 });
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="viva-ai"
      aria-label="Viva AI"
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#0f0f0f] px-4 sm:px-6 lg:px-8 py-20 overflow-hidden"
    >
      {/* Subtle background accent glow */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-indigo-500/[0.04] blur-3xl" />
      </div>

      <motion.div
        ref={ref as React.RefObject<HTMLDivElement | null>}
        className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto"
        variants={prefersReducedMotion ? undefined : staggerContainer}
        {...animationProps}
      >
        {/* Large headline — 1.5× base section heading */}
        <h2 className="text-[clamp(40px,5.5vw,80px)] leading-[1.1] font-bold tracking-tight text-[var(--color-text-primary)]">
          {vivaAIContent.headline}
        </h2>

        {/* Demo visual */}
        <div className="mt-10 sm:mt-14 w-full">
          <VivaDemoVisual />
        </div>
      </motion.div>

      {/* Supporting copy — tagline + use-cases */}
      <motion.div
        ref={copyRef as React.RefObject<HTMLDivElement | null>}
        className="relative z-10 mt-10 sm:mt-14 flex flex-col items-center text-center max-w-2xl mx-auto"
        {...copyAnimationProps}
      >
        <p className="text-lg sm:text-xl font-medium text-[var(--color-text-primary)]">
          {vivaAIContent.tagline}
        </p>
        <p className="mt-3 text-[length:var(--font-size-body)] leading-[var(--line-height-body)] text-[var(--color-text-muted)]">
          {vivaAIContent.useCases}
        </p>
      </motion.div>
    </section>
  );
}
