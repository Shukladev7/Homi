"use client";

import { useState, useEffect } from "react";

/**
 * Evaluates a CSS media query and tracks whether it currently matches.
 *
 * Listens for changes to the media query via `matchMedia` and re-renders
 * when the match state changes. SSR-safe: returns `defaultValue` on the
 * server before hydration.
 *
 * @param query - A valid CSS media query string, e.g. `"(min-width: 768px)"`.
 * @param defaultValue - The value to return during SSR and before hydration. Defaults to `false`.
 * @returns `true` if the media query currently matches, `false` otherwise.
 *
 * @example
 * ```tsx
 * const isDesktop = useMediaQuery("(min-width: 1024px)");
 * const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
 * ```
 */
export function useMediaQuery(query: string, defaultValue = false): boolean {
  const [matches, setMatches] = useState(defaultValue);

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    setMatches(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, [query]);

  return matches;
}
