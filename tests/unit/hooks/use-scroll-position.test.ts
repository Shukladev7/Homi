import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { useScrollPosition } from "@/hooks/use-scroll-position";

describe("useScrollPosition", () => {
  let scrollYValue: number;
  let rafCallbacks: FrameRequestCallback[];

  beforeEach(() => {
    scrollYValue = 0;
    rafCallbacks = [];

    Object.defineProperty(window, "scrollY", {
      get: () => scrollYValue,
      configurable: true,
    });

    vi.spyOn(window, "requestAnimationFrame").mockImplementation((cb) => {
      rafCallbacks.push(cb);
      return rafCallbacks.length;
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns 0 initially (SSR-safe default)", () => {
    const { result } = renderHook(() => useScrollPosition());
    expect(result.current).toBe(0);
  });

  it("reads initial scrollY on mount", () => {
    scrollYValue = 150;
    const { result } = renderHook(() => useScrollPosition());
    expect(result.current).toBe(150);
  });

  it("updates on scroll events throttled via rAF", () => {
    const { result } = renderHook(() => useScrollPosition());

    scrollYValue = 200;
    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });

    // Value not updated yet — waiting for rAF
    expect(result.current).toBe(0);

    // Flush rAF
    act(() => {
      rafCallbacks.forEach((cb) => cb(performance.now()));
      rafCallbacks = [];
    });

    expect(result.current).toBe(200);
  });

  it("adds a passive scroll listener", () => {
    const addSpy = vi.spyOn(window, "addEventListener");
    renderHook(() => useScrollPosition());

    expect(addSpy).toHaveBeenCalledWith("scroll", expect.any(Function), {
      passive: true,
    });
  });

  it("cleans up the scroll listener on unmount", () => {
    const removeSpy = vi.spyOn(window, "removeEventListener");
    const { unmount } = renderHook(() => useScrollPosition());
    unmount();

    expect(removeSpy).toHaveBeenCalledWith("scroll", expect.any(Function));
  });
});
