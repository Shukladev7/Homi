"use client";

import { useRef, useState, useEffect } from "react";
import { productScreens } from "@/data/product-screens";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useMediaQuery } from "@/hooks/use-media-query";
import { DeviceMockup } from "@/components/shared/device-mockup";

/** Abstract placeholder visuals for each product screen state */
const screenVisuals: Record<string, { gradient: string; icon: string }> = {
  ask: {
    gradient: "from-indigo-500/30 via-violet-500/20 to-transparent",
    icon: "?",
  },
  learn: {
    gradient: "from-violet-500/30 via-purple-500/20 to-transparent",
    icon: "≡",
  },
  practice: {
    gradient: "from-fuchsia-500/30 via-pink-500/20 to-transparent",
    icon: "✓",
  },
  progress: {
    gradient: "from-cyan-500/30 via-blue-500/20 to-transparent",
    icon: "↑",
  },
};

const TOTAL_SCREENS = productScreens.length; // 4

/**
 * Compute per-screen animation values from scroll progress.
 * Each screen gets a segment of scroll: enter → hold → exit.
 *
 * Returns opacity (0-1), translateY (px), and blur (px).
 */
function getScreenStyles(screenIndex: number, progress: number) {
  const segmentSize = 1 / TOTAL_SCREENS; // 0.25 per screen
  const screenStart = screenIndex * segmentSize;
  const screenEnd = screenStart + segmentSize;

  // Subdivide each segment: 20% enter, 60% hold, 20% exit
  const enterStart = screenStart;
  const enterEnd = screenStart + segmentSize * 0.2;
  const exitStart = screenEnd - segmentSize * 0.2;
  const exitEnd = screenEnd;

  let opacity = 0;
  let y = 120; // start below
  let blur = 8;

  if (progress < enterStart) {
    // Before this screen — hidden below
    opacity = 0;
    y = 120;
    blur = 8;
  } else if (progress >= enterStart && progress < enterEnd) {
    // Entering — rising from below
    const t = (progress - enterStart) / (enterEnd - enterStart);
    opacity = t;
    y = 120 * (1 - t);
    blur = 8 * (1 - t);
  } else if (progress >= enterEnd && progress < exitStart) {
    // Holding — fully visible
    opacity = 1;
    y = 0;
    blur = 0;
  } else if (progress >= exitStart && progress < exitEnd) {
    // Exiting — moving upward
    const t = (progress - exitStart) / (exitEnd - exitStart);
    opacity = 1 - t;
    y = -120 * t;
    blur = 8 * t;
  } else {
    // After this screen — hidden above
    opacity = 0;
    y = -120;
    blur = 8;
  }

  return { opacity, y, blur };
}

/**
 * Product Showcase — Apple-style sticky scroll with scroll-driven transitions.
 *
 * Instead of AnimatePresence (which fails to animate in this context),
 * all 4 screens are always mounted and their styles are computed directly
 * from scroll progress. This gives continuous, scroll-linked animation
 * at 60fps — true Apple-style behavior.
 */
export function ProductShowcase() {
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [isInView, setIsInView] = useState(false);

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
      const clamped = Math.min(Math.max(rawProgress, 0), 1);

      setProgress(clamped);
      setIsInView(containerTop <= 0 && containerTop > -(containerHeight - viewportHeight));
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobile: simplified stacked card layout
  if (isMobile) {
    return (
      <section
        id="product-showcase"
        aria-label="Product Showcase"
        className="w-full bg-[var(--color-bg-primary)] py-[var(--spacing-section-gap)] px-4 overflow-hidden"
      >
        <div className="max-w-md mx-auto flex flex-col gap-12">
          {productScreens.map((screen) => {
            const vis = screenVisuals[screen.id];
            return (
              <div key={screen.id} className="flex flex-col items-center gap-6">
                <DeviceMockup className="w-full max-w-[260px]">
                  <div className="relative w-full h-full flex items-center justify-center">
                    <div
                      className={`absolute inset-0 bg-gradient-to-b ${vis.gradient}`}
                      aria-hidden="true"
                    />
                    <span className="relative text-5xl font-bold text-white/60" aria-hidden="true">
                      {vis.icon}
                    </span>
                  </div>
                </DeviceMockup>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-[var(--color-text-primary)]">{screen.heading}</h3>
                  <p className="mt-2 text-sm text-[var(--color-text-muted)]">{screen.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    );
  }

  // Determine active index for progress indicator
  const activeIndex = Math.min(Math.floor(progress * TOTAL_SCREENS), TOTAL_SCREENS - 1);

  return (
    <section
      id="product-showcase"
      aria-label="Product Showcase"
      ref={containerRef}
      style={{ height: "400vh" }}
      className="relative w-full bg-[var(--color-bg-primary)]"
    >
      {/* Fixed overlay — always mounted, visibility via opacity */}
      <div
        className="fixed inset-0 z-30 flex items-center justify-center bg-[var(--color-bg-primary)] px-4 sm:px-6 lg:px-8"
        style={{
          opacity: isInView ? 1 : 0,
          pointerEvents: isInView ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      >
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Device mockup — all screens layered */}
          <div className="flex justify-center">
            <DeviceMockup className="w-full max-w-[300px] lg:max-w-[320px]">
              <div className="relative w-full h-full">
                {productScreens.map((screen, i) => {
                  const styles = reducedMotion
                    ? { opacity: i === activeIndex ? 1 : 0, y: 0, blur: 0 }
                    : getScreenStyles(i, progress);
                  const vis = screenVisuals[screen.id];

                  return (
                    <div
                      key={screen.id}
                      className="absolute inset-0 flex items-center justify-center"
                      style={{
                        opacity: styles.opacity,
                        transform: `translateY(${styles.y}px)`,
                        filter: `blur(${styles.blur}px)`,
                        pointerEvents: styles.opacity > 0.5 ? "auto" : "none",
                        willChange: "transform, opacity, filter",
                      }}
                    >
                      <div
                        className={`absolute inset-0 bg-gradient-to-b ${vis.gradient}`}
                        aria-hidden="true"
                      />
                      <span className="relative text-6xl lg:text-7xl font-bold text-white/50" aria-hidden="true">
                        {vis.icon}
                      </span>
                    </div>
                  );
                })}
              </div>
            </DeviceMockup>
          </div>

          {/* Text content — all screens layered with scroll-driven styles */}
          <div className="relative min-h-[200px] flex items-center">
            {productScreens.map((screen, i) => {
              const styles = reducedMotion
                ? { opacity: i === activeIndex ? 1 : 0, y: 0, blur: 0 }
                : getScreenStyles(i, progress);

              return (
                <div
                  key={screen.id}
                  className="absolute inset-0 flex items-center"
                  style={{
                    opacity: styles.opacity,
                    transform: `translateY(${styles.y}px)`,
                    filter: `blur(${styles.blur}px)`,
                    pointerEvents: styles.opacity > 0.5 ? "auto" : "none",
                    willChange: "transform, opacity, filter",
                  }}
                >
                  <div className="text-center lg:text-left">
                    <h2 className="text-[length:var(--font-size-section-heading)] leading-[var(--line-height-section-heading)] font-bold text-[var(--color-text-primary)]">
                      {screen.heading}
                    </h2>
                    <p className="mt-4 text-lg text-[var(--color-text-muted)] max-w-md">
                      {screen.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Progress indicator */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-2">
          {productScreens.map((screen, index) => (
            <div
              key={screen.id}
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Screen ${index + 1}: ${screen.heading}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === activeIndex
                  ? "w-8 bg-[var(--color-accent-indigo)]"
                  : "w-2 bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Screen reader content */}
      <div className="sr-only">
        {productScreens.map((screen) => (
          <div key={screen.id}>
            <h3>{screen.heading}</h3>
            <p>{screen.subtitle}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
