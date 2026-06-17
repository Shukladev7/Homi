"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  useScrollAnimation,
  type UseScrollAnimationOptions,
} from "@/hooks/use-scroll-animation";

export interface AnimatedTextProps {
  children: React.ReactNode;
  className?: string;
  /** Options forwarded to the useScrollAnimation hook */
  animationOptions?: UseScrollAnimationOptions;
}

/**
 * Reusable text reveal component that animates into view on scroll.
 * Uses the shared `useScrollAnimation` hook for consistent behavior
 * and respects the user's reduced-motion preference.
 */
export function AnimatedText({
  children,
  className,
  animationOptions,
}: AnimatedTextProps) {
  const { ref, animationProps } = useScrollAnimation(animationOptions);

  return (
    <motion.div
      ref={ref as React.RefObject<HTMLDivElement | null>}
      className={cn(className)}
      {...animationProps}
    >
      {children}
    </motion.div>
  );
}
