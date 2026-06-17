"use client";

import { useRef, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";

/**
 * Options for the useStickyScroll hook.
 */
export interface UseStickyScrollOptions {
  /** Number of screens/slides in the sticky section */
  totalScreens: number;
  /** Duration of each screen transition in ms (default: 400) */
  transitionDuration?: number;
}

/**
 * Return value from the useStickyScroll hook.
 */
export interface UseStickyScrollReturn {
  /** Ref to attach to the tall scrollable container element */
  containerRef: React.RefObject<HTMLElement | null>;
  /** Currently active screen index (0-based) */
  activeIndex: number;
  /** Normalized scroll progress through the container (0-1) */
  progress: number;
}

/**
 * Manages sticky-scroll behavior for the Product Showcase section.
 *
 * The container should have a height of `totalScreens * 100vh` so that
 * each screen gets one full viewport height of scroll distance. A sticky
 * inner element stays pinned while the container scrolls behind it.
 *
 * Uses Framer Motion's `useScroll` to track scroll progress within the
 * container and derives the active screen index from equal segments.
 *
 * @example
 * ```tsx
 * const { containerRef, activeIndex, progress } = useStickyScroll({
 *   totalScreens: 4,
 * });
 *
 * return (
 *   <div ref={containerRef} style={{ height: `${4 * 100}vh` }}>
 *     <div className="sticky top-0 h-screen">
 *       {screens[activeIndex]}
 *     </div>
 *   </div>
 * );
 * ```
 */
export function useStickyScroll(
  options: UseStickyScrollOptions
): UseStickyScrollReturn {
  const { totalScreens } = options;
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Clamp progress to 0-1 range
    const clamped = Math.min(Math.max(latest, 0), 1);
    setProgress(clamped);

    // Divide progress into equal segments for each screen
    // e.g., for 4 screens: [0, 0.25) → 0, [0.25, 0.5) → 1, [0.5, 0.75) → 2, [0.75, 1] → 3
    const index = Math.min(
      Math.floor(clamped * totalScreens),
      totalScreens - 1
    );
    setActiveIndex(index);
  });

  return { containerRef, activeIndex, progress };
}
