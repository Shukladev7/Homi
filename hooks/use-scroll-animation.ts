"use client";

import { useRef } from "react";
import { useInView, type MotionProps } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { fadeUp, noMotion } from "@/lib/animation-presets";

export interface UseScrollAnimationOptions {
  /** Viewport intersection threshold (0–1). Default: 0.2 */
  threshold?: number;
  /** Trigger animation only once. Default: true */
  once?: boolean;
  /** Animation duration in milliseconds. Default: 500 */
  duration?: number;
  /** Animation delay in milliseconds. Default: 0 */
  delay?: number;
}

export interface UseScrollAnimationReturn {
  ref: React.RefObject<HTMLElement | null>;
  isInView: boolean;
  animationProps: MotionProps;
}

/**
 * Scroll-triggered animation hook using Framer Motion's `useInView`.
 *
 * Returns a ref to attach to the target element, a boolean indicating
 * whether the element is in view, and motion props to spread onto a
 * `motion.*` component.
 *
 * Respects `prefers-reduced-motion` — when active, returns `noMotion`
 * preset so content displays in its final state immediately.
 */
export function useScrollAnimation(
  options: UseScrollAnimationOptions = {}
): UseScrollAnimationReturn {
  const { threshold = 0.2, once = true, duration = 500, delay = 0 } = options;

  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, { amount: threshold, once });
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return {
      ref,
      isInView,
      animationProps: noMotion as MotionProps,
    };
  }

  const animationProps: MotionProps = {
    initial: fadeUp.initial,
    animate: isInView ? fadeUp.animate : fadeUp.initial,
    transition: {
      ...fadeUp.transition,
      duration: duration / 1000,
      delay: delay / 1000,
    },
  };

  return { ref, isInView, animationProps };
}
