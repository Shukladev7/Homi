import { renderHook } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

// Mock framer-motion
const mockUseInView = vi.fn();
vi.mock("framer-motion", () => ({
  useInView: (...args: unknown[]) => mockUseInView(...args),
}));

// Mock useReducedMotion
const mockUseReducedMotion = vi.fn();
vi.mock("@/hooks/use-reduced-motion", () => ({
  useReducedMotion: () => mockUseReducedMotion(),
}));

// Mock animation presets
vi.mock("@/lib/animation-presets", () => ({
  fadeUp: {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  noMotion: {
    initial: undefined,
    animate: undefined,
    transition: { duration: 0 },
  },
}));

import { useScrollAnimation } from "@/hooks/use-scroll-animation";

describe("useScrollAnimation", () => {
  beforeEach(() => {
    mockUseReducedMotion.mockReturnValue(false);
    mockUseInView.mockReturnValue(false);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns ref, isInView, and animationProps", () => {
    const { result } = renderHook(() => useScrollAnimation());

    expect(result.current).toHaveProperty("ref");
    expect(result.current).toHaveProperty("isInView");
    expect(result.current).toHaveProperty("animationProps");
    expect(typeof result.current.isInView).toBe("boolean");
    expect(typeof result.current.animationProps).toBe("object");
  });

  it("returns noMotion preset when reduced motion is active", () => {
    mockUseReducedMotion.mockReturnValue(true);
    mockUseInView.mockReturnValue(true);

    const { result } = renderHook(() => useScrollAnimation());

    expect(result.current.animationProps).toEqual({
      initial: undefined,
      animate: undefined,
      transition: { duration: 0 },
    });
  });

  it("returns initial state when element is not in view", () => {
    mockUseInView.mockReturnValue(false);

    const { result } = renderHook(() => useScrollAnimation());

    expect(result.current.isInView).toBe(false);
    expect(result.current.animationProps.animate).toEqual({ opacity: 0, y: 24 });
    expect(result.current.animationProps.initial).toEqual({ opacity: 0, y: 24 });
  });

  it("returns animate state when element is in view", () => {
    mockUseInView.mockReturnValue(true);

    const { result } = renderHook(() => useScrollAnimation());

    expect(result.current.isInView).toBe(true);
    expect(result.current.animationProps.animate).toEqual({ opacity: 1, y: 0 });
  });

  it("accepts custom duration option", () => {
    mockUseInView.mockReturnValue(true);

    const { result } = renderHook(() =>
      useScrollAnimation({ duration: 1000 })
    );

    expect(result.current.animationProps.transition).toMatchObject({
      duration: 1, // 1000ms → 1s
    });
  });

  it("accepts custom delay option", () => {
    mockUseInView.mockReturnValue(true);

    const { result } = renderHook(() =>
      useScrollAnimation({ delay: 200 })
    );

    expect(result.current.animationProps.transition).toMatchObject({
      delay: 0.2, // 200ms → 0.2s
    });
  });

  it("passes threshold and once options to useInView", () => {
    renderHook(() =>
      useScrollAnimation({ threshold: 0.5, once: false })
    );

    expect(mockUseInView).toHaveBeenCalledWith(
      expect.anything(),
      { amount: 0.5, once: false }
    );
  });

  it("uses default options when none are provided", () => {
    renderHook(() => useScrollAnimation());

    expect(mockUseInView).toHaveBeenCalledWith(
      expect.anything(),
      { amount: 0.2, once: true }
    );
  });
});
