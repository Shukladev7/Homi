"use client";

import { useRef, useState, useEffect, useCallback } from "react";

interface UseSequentialRevealOptions {
  itemCount: number;
  staggerDelay?: number; // default: 200 (ms)
  threshold?: number; // default: 0.2
}

interface UseSequentialRevealReturn {
  containerRef: React.RefObject<HTMLElement | null>;
  visibleItems: boolean[];
  allRevealed: boolean;
}

/**
 * Sequentially reveals items when their container enters the viewport.
 *
 * Uses Intersection Observer to detect when the container scrolls into view,
 * then reveals items one at a time with a configurable stagger delay.
 * Once triggered, items stay visible (no re-hiding on scroll away).
 *
 * SSR-safe: all items start as hidden (`false`) and only reveal client-side.
 *
 * @param options - Configuration for the sequential reveal behavior
 * @returns containerRef to attach to the parent element, visibleItems array, and allRevealed flag
 *
 * @example
 * ```tsx
 * const { containerRef, visibleItems, allRevealed } = useSequentialReveal({
 *   itemCount: 5,
 *   staggerDelay: 200,
 *   threshold: 0.2,
 * });
 *
 * return (
 *   <div ref={containerRef}>
 *     {items.map((item, i) => (
 *       <div key={i} style={{ opacity: visibleItems[i] ? 1 : 0 }}>
 *         {item}
 *       </div>
 *     ))}
 *   </div>
 * );
 * ```
 */
export function useSequentialReveal({
  itemCount,
  staggerDelay = 200,
  threshold = 0.2,
}: UseSequentialRevealOptions): UseSequentialRevealReturn {
  const containerRef = useRef<HTMLElement | null>(null);
  const [visibleItems, setVisibleItems] = useState<boolean[]>(() =>
    Array(itemCount).fill(false)
  );
  const hasTriggered = useRef(false);

  const revealItems = useCallback(() => {
    for (let i = 0; i < itemCount; i++) {
      setTimeout(() => {
        setVisibleItems((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });
      }, i * staggerDelay);
    }
  }, [itemCount, staggerDelay]);

  useEffect(() => {
    // Reset visibleItems if itemCount changes
    setVisibleItems(Array(itemCount).fill(false));
  }, [itemCount]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || hasTriggered.current) return;

    // Fallback for environments without IntersectionObserver
    if (typeof IntersectionObserver === "undefined") {
      hasTriggered.current = true;
      revealItems();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !hasTriggered.current) {
          hasTriggered.current = true;
          revealItems();
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(container);

    return () => observer.disconnect();
  }, [threshold, revealItems]);

  const allRevealed = visibleItems.length > 0 && visibleItems.every(Boolean);

  return { containerRef, visibleItems, allRevealed };
}
