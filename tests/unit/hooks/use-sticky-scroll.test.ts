import { renderHook } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";

// Track the motion value change callback
let motionValueChangeCallback: ((value: number) => void) | null = null;

vi.mock("framer-motion", () => ({
  useScroll: () => ({
    scrollYProgress: { get: () => 0 },
  }),
  useMotionValueEvent: (
    _motionValue: unknown,
    _event: string,
    callback: (value: number) => void
  ) => {
    motionValueChangeCallback = callback;
  },
}));

import { useStickyScroll } from "@/hooks/use-sticky-scroll";
import { act } from "@testing-library/react";

describe("useStickyScroll", () => {
  beforeEach(() => {
    motionValueChangeCallback = null;
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns initial state with activeIndex 0 and progress 0", () => {
    const { result } = renderHook(() =>
      useStickyScroll({ totalScreens: 4 })
    );

    expect(result.current.activeIndex).toBe(0);
    expect(result.current.progress).toBe(0);
    expect(result.current).toHaveProperty("containerRef");
  });

  it("returns correct activeIndex for different progress values with 4 screens", () => {
    const { result } = renderHook(() =>
      useStickyScroll({ totalScreens: 4 })
    );

    // Progress 0 → index 0
    act(() => {
      motionValueChangeCallback?.(0);
    });
    expect(result.current.activeIndex).toBe(0);

    // Progress 0.1 → index 0 (within [0, 0.25))
    act(() => {
      motionValueChangeCallback?.(0.1);
    });
    expect(result.current.activeIndex).toBe(0);

    // Progress 0.25 → index 1 (within [0.25, 0.5))
    act(() => {
      motionValueChangeCallback?.(0.25);
    });
    expect(result.current.activeIndex).toBe(1);

    // Progress 0.5 → index 2 (within [0.5, 0.75))
    act(() => {
      motionValueChangeCallback?.(0.5);
    });
    expect(result.current.activeIndex).toBe(2);

    // Progress 0.75 → index 3 (within [0.75, 1.0])
    act(() => {
      motionValueChangeCallback?.(0.75);
    });
    expect(result.current.activeIndex).toBe(3);

    // Progress 1.0 → index 3 (last screen, clamped)
    act(() => {
      motionValueChangeCallback?.(1.0);
    });
    expect(result.current.activeIndex).toBe(3);
  });

  it("progress is clamped to 0-1 range", () => {
    const { result } = renderHook(() =>
      useStickyScroll({ totalScreens: 4 })
    );

    // Negative progress clamped to 0
    act(() => {
      motionValueChangeCallback?.(-0.5);
    });
    expect(result.current.progress).toBe(0);
    expect(result.current.activeIndex).toBe(0);

    // Progress above 1 clamped to 1
    act(() => {
      motionValueChangeCallback?.(1.5);
    });
    expect(result.current.progress).toBe(1);
    expect(result.current.activeIndex).toBe(3);
  });

  it("returns correct activeIndex for different totalScreens", () => {
    const { result } = renderHook(() =>
      useStickyScroll({ totalScreens: 2 })
    );

    // Progress 0.0 → index 0 (within [0, 0.5))
    act(() => {
      motionValueChangeCallback?.(0.0);
    });
    expect(result.current.activeIndex).toBe(0);

    // Progress 0.49 → index 0 (within [0, 0.5))
    act(() => {
      motionValueChangeCallback?.(0.49);
    });
    expect(result.current.activeIndex).toBe(0);

    // Progress 0.5 → index 1 (within [0.5, 1.0])
    act(() => {
      motionValueChangeCallback?.(0.5);
    });
    expect(result.current.activeIndex).toBe(1);

    // Progress 1.0 → index 1 (last screen)
    act(() => {
      motionValueChangeCallback?.(1.0);
    });
    expect(result.current.activeIndex).toBe(1);
  });

  it("updates progress value correctly", () => {
    const { result } = renderHook(() =>
      useStickyScroll({ totalScreens: 4 })
    );

    act(() => {
      motionValueChangeCallback?.(0.33);
    });
    expect(result.current.progress).toBeCloseTo(0.33);

    act(() => {
      motionValueChangeCallback?.(0.67);
    });
    expect(result.current.progress).toBeCloseTo(0.67);
  });
});
