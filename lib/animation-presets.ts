/**
 * Shared Framer Motion animation presets for the HomiLearn website.
 *
 * These presets provide consistent, cinematic scroll-driven animations
 * across all section components. Use `noMotion` as a fallback when the
 * user prefers reduced motion.
 */

/** Fade up from 24px below with a smooth ease curve. */
export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
} as const;

/** Simple opacity fade-in with easeOut timing. */
export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.4, ease: "easeOut" },
} as const;

/** Container variant that staggers children by 150ms. */
export const staggerContainer = {
  animate: { transition: { staggerChildren: 0.15 } },
} as const;

/**
 * Reduced motion fallback — displays the final state immediately
 * with no animation. Apply when `prefers-reduced-motion: reduce` is active.
 */
export const noMotion = {
  initial: undefined,
  animate: undefined,
  transition: { duration: 0 },
} as const;
