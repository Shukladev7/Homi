"use client";

import { teacherContent } from "@/data/teacher";
import { useSequentialReveal } from "@/hooks/use-sequential-reveal";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

/**
 * TeacherSection
 *
 * Sequential reveal of teacher-focused value propositions. Each item
 * appears as a checkmark-style completion indicator, culminating in
 * a summary conclusion once all items are visible.
 *
 * Validates: Requirements 10.1, 10.2, 10.3, 10.4
 */
export function TeacherSection() {
  const prefersReducedMotion = useReducedMotion();

  const { containerRef, visibleItems, allRevealed } = useSequentialReveal({
    itemCount: 4,
    staggerDelay: 400,
    threshold: 0.2,
  });

  return (
    <section
      id="teacher"
      aria-label="For Teachers"
      ref={containerRef as React.RefObject<HTMLElement>}
      className="w-full bg-[#050505] py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Headline */}
        <h2 className="mb-16 text-center text-[clamp(32px,4vw,56px)] font-bold leading-[1.2] text-white sm:mb-20">
          {teacherContent.headline}
        </h2>

        {/* Sequential items */}
        <div className="space-y-6 sm:space-y-8" aria-live="polite" aria-atomic="false">
          {teacherContent.sequenceItems.map((item, i) => (
            <div
              key={i}
              className={cn(
                "flex items-center gap-3 text-lg font-medium text-white sm:text-xl md:text-2xl",
                "transition-opacity duration-700 ease-out",
                prefersReducedMotion || visibleItems[i]
                  ? "opacity-100"
                  : "opacity-0"
              )}
              aria-hidden={!prefersReducedMotion && !visibleItems[i] ? "true" : undefined}
            >
              <span className="text-emerald-400" aria-hidden="true">
                ✓
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Conclusion — appears after all items revealed */}
        <p
          className={cn(
            "mt-16 text-center text-xl font-medium text-[#a1a1aa] sm:mt-20 sm:text-2xl md:text-3xl",
            "transition-opacity duration-700 ease-out",
            prefersReducedMotion || allRevealed ? "opacity-100" : "opacity-0"
          )}
        >
          {teacherContent.conclusion}
        </p>
      </div>
    </section>
  );
}
