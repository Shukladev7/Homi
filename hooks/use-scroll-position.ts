"use client";

import { useState, useEffect } from "react";

/**
 * Tracks the current vertical scroll position of the window.
 *
 * Uses `requestAnimationFrame` to throttle updates for optimal performance.
 * SSR-safe: returns 0 on the server before hydration.
 *
 * @returns The current `window.scrollY` value in pixels.
 *
 * @example
 * ```tsx
 * const scrollY = useScrollPosition();
 * const isScrolled = scrollY > 50;
 * ```
 */
export function useScrollPosition(): number {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(window.scrollY);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Set initial position on mount
    setScrollY(window.scrollY);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return scrollY;
}
