"use client";

import { adaptiveLearningContent } from "@/data/adaptive-learning";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useSequentialReveal } from "@/hooks/use-sequential-reveal";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { LearningPath } from "@/components/visuals/learning-path";
import { cn } from "@/lib/utils";

/**
 * AdaptiveLearningSection
 *
 * Visualizes the personalized learning path with a 4-stage sequential reveal
 * and a staggered headline sequence ("Homi slows down" messaging).
 *
 * Validates: Requirements 7.1, 7.2, 7.3, 7.4
 */
export function AdaptiveLearningSection() {
  const prefersReducedMotion = useReducedMotion();
  const { ref } = useScrollAnimation({ threshold: 0.2 });

  const { containerRef, visibleItems } = useSequentialReveal({
    itemCount: adaptiveLearningContent.headlineSequence.length,
    staggerDelay: 600,
    threshold: 0.2,
  });

  return (
    <section
      id="adaptive-learning"
      aria-label="Adaptive Learning"
      ref={ref as React.RefObject<HTMLElement>}
      className="w-full min-h-screen bg-[#050505] py-20 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center gap-16 overflow-hidden"
    >
      {/* Headline sequence */}
      <div
        ref={containerRef as React.RefObject<HTMLDivElement>}
        className="max-w-3xl w-full flex flex-col items-center gap-6 text-center"
      >
        {adaptiveLearningContent.headlineSequence.map((line, i) => (
          <p
            key={i}
            className={cn(
              "text-xl sm:text-2xl md:text-3xl lg:text-4xl font-medium leading-relaxed",
              i === 1
                ? "text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400"
                : "text-white",
              "transition-all duration-700 ease-out",
              prefersReducedMotion || visibleItems[i]
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-4"
            )}
          >
            {line}
          </p>
        ))}
      </div>

      {/* Learning path visualization */}
      <LearningPath
        stages={adaptiveLearningContent.stages}
        reducedMotion={prefersReducedMotion}
      />
    </section>
  );
}
