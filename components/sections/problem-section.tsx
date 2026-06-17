"use client";

import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { problemFrames } from "@/data/problem";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * ProblemSection — Apple-style cinematic sticky scroll narrative.
 *
 * Uses a fixed overlay + manual scroll tracking. AnimatePresence mode="wait"
 * ensures only one message transitions at a time.
 *
 * Exit transition: The last message fades up while the background fades out,
 * revealing the next section rising from below — creating a smooth overlap
 * rather than an abrupt cut.
 */

const MESSAGES = problemFrames;
const TOTAL = MESSAGES.length; // 8

export function ProblemSection() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [exitProgress, setExitProgress] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const containerTop = rect.top;
      const containerHeight = rect.height;
      const viewportHeight = window.innerHeight;

      const scrollableDistance = containerHeight - viewportHeight;
      const scrolled = -containerTop;

      const rawProgress = scrolled / scrollableDistance;
      const clamped = Math.min(Math.max(rawProgress, 0), 0.999);
      const index = Math.floor(clamped * TOTAL);

      setActiveIndex(index);

      const inView = containerTop <= 0 && containerTop > -(containerHeight - viewportHeight);
      setIsInView(inView);

      // Exit transition zone: 1 viewport height after the main content ends
      if (containerTop <= -(containerHeight - viewportHeight)) {
        const pastEnd = scrolled - scrollableDistance;
        const exitFraction = Math.min(Math.max(pastEnd / viewportHeight, 0), 1);
        setExitProgress(exitFraction);
      } else {
        setExitProgress(0);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Reduced motion: static display
  if (prefersReducedMotion) {
    return (
      <section
        id="problem"
        aria-label="The Problem"
        className="w-full bg-[#050505] overflow-hidden"
      >
        <div className="flex flex-col items-center justify-center gap-24 py-32 px-4 sm:px-6 lg:px-8">
          {MESSAGES.map((frame, i) => (
            <p
              key={i}
              className="max-w-[900px] text-center text-[clamp(40px,8vw,96px)] font-extrabold leading-[1.1] tracking-tight text-white"
            >
              {frame}
            </p>
          ))}
        </div>
      </section>
    );
  }

  // Whether to show the overlay (during main content OR during exit transition)
  const showOverlay = isInView || (exitProgress > 0 && exitProgress < 1);

  return (
    <section
      id="problem"
      aria-label="The Problem"
      ref={containerRef}
      style={{ height: "900vh" }}
      className="relative w-full bg-[#050505]"
    >
      {showOverlay && (
        <div
          className="fixed inset-0 z-30 flex items-center justify-center pointer-events-none"
          style={{
            // Background fades out during exit to reveal next section beneath
            backgroundColor: exitProgress > 0
              ? `rgba(5, 5, 5, ${1 - exitProgress})`
              : "#050505",
          }}
        >
          {/* Main narrative: message transitions */}
          {isInView && (
            <AnimatePresence mode="wait">
              <motion.p
                key={activeIndex}
                className="max-w-[900px] px-4 text-center text-[clamp(40px,8vw,96px)] font-extrabold leading-[1.1] tracking-tight text-white"
                initial={{ opacity: 0, y: 30, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                {MESSAGES[activeIndex]}
              </motion.p>
            </AnimatePresence>
          )}

          {/* Exit transition: last message fades up while bg fades out */}
          {!isInView && exitProgress > 0 && exitProgress < 1 && (
            <p
              className="max-w-[900px] px-4 text-center text-[clamp(40px,8vw,96px)] font-extrabold leading-[1.1] tracking-tight text-white"
              style={{
                transform: `translateY(${-exitProgress * 40}px)`,
                opacity: 1 - exitProgress,
                filter: `blur(${exitProgress * 10}px)`,
              }}
            >
              {MESSAGES[TOTAL - 1]}
            </p>
          )}
        </div>
      )}

      {/* Screen reader content */}
      <div className="sr-only">
        {MESSAGES.map((frame, i) => (
          <p key={i}>{frame}</p>
        ))}
      </div>
    </section>
  );
}
