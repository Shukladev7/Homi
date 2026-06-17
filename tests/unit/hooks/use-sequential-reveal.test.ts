import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { useSequentialReveal } from "@/hooks/use-sequential-reveal";

describe("useSequentialReveal", () => {
  let observerCallbacks: IntersectionObserverCallback[];
  let observerDisconnect: ReturnType<typeof vi.fn>;
  let observerObserve: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    vi.useFakeTimers();
    observerCallbacks = [];
    observerDisconnect = vi.fn();
    observerObserve = vi.fn();

    // Mock IntersectionObserver - capture the callback for manual triggering
    global.IntersectionObserver = vi.fn((callback) => {
      observerCallbacks.push(callback);
      return {
        observe: observerObserve,
        unobserve: vi.fn(),
        disconnect: observerDisconnect,
        root: null,
        rootMargin: "",
        thresholds: [],
        takeRecords: () => [],
      };
    }) as unknown as typeof IntersectionObserver;
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  function triggerIntersection(isIntersecting: boolean) {
    const lastCallback = observerCallbacks[observerCallbacks.length - 1];
    if (lastCallback) {
      lastCallback(
        [{ isIntersecting } as IntersectionObserverEntry],
        {} as IntersectionObserver
      );
    }
  }

  it("returns containerRef, visibleItems array, and allRevealed boolean", () => {
    const { result } = renderHook(() =>
      useSequentialReveal({ itemCount: 3 })
    );

    expect(result.current).toHaveProperty("containerRef");
    expect(result.current).toHaveProperty("visibleItems");
    expect(result.current).toHaveProperty("allRevealed");
    expect(Array.isArray(result.current.visibleItems)).toBe(true);
    expect(typeof result.current.allRevealed).toBe("boolean");
  });

  it("items start as all false", () => {
    const { result } = renderHook(() =>
      useSequentialReveal({ itemCount: 4 })
    );

    expect(result.current.visibleItems).toEqual([false, false, false, false]);
    expect(result.current.allRevealed).toBe(false);
  });

  it("items reveal in sequential order when container enters viewport", () => {
    const div = document.createElement("div");

    const { result } = renderHook(() => {
      const hook = useSequentialReveal({ itemCount: 3, staggerDelay: 200 });
      // Simulate ref attachment
      (hook.containerRef as React.MutableRefObject<HTMLElement | null>).current = div;
      return hook;
    });

    // Force re-render so the useEffect picks up the ref
    // The IntersectionObserver was created due to the fallback behavior
    // since containerRef is set inside the render call

    // Trigger the observer callback to simulate intersection
    act(() => {
      triggerIntersection(true);
    });

    // First item reveals immediately (setTimeout with 0 * delay = 0)
    act(() => {
      vi.advanceTimersByTime(0);
    });
    expect(result.current.visibleItems[0]).toBe(true);
    expect(result.current.visibleItems[1]).toBe(false);
    expect(result.current.visibleItems[2]).toBe(false);

    // Second item reveals after staggerDelay
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(result.current.visibleItems[1]).toBe(true);
    expect(result.current.visibleItems[2]).toBe(false);

    // Third item reveals after another staggerDelay
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(result.current.visibleItems[2]).toBe(true);
  });

  it("allRevealed becomes true after all items are visible", () => {
    const div = document.createElement("div");

    const { result } = renderHook(() => {
      const hook = useSequentialReveal({ itemCount: 2, staggerDelay: 100 });
      (hook.containerRef as React.MutableRefObject<HTMLElement | null>).current = div;
      return hook;
    });

    expect(result.current.allRevealed).toBe(false);

    // Trigger intersection
    act(() => {
      triggerIntersection(true);
    });

    // Advance past all items (item 0 at 0ms, item 1 at 100ms)
    act(() => {
      vi.advanceTimersByTime(100);
    });

    expect(result.current.visibleItems).toEqual([true, true]);
    expect(result.current.allRevealed).toBe(true);
  });

  it("custom staggerDelay is respected", () => {
    const div = document.createElement("div");

    const { result } = renderHook(() => {
      const hook = useSequentialReveal({ itemCount: 3, staggerDelay: 500 });
      (hook.containerRef as React.MutableRefObject<HTMLElement | null>).current = div;
      return hook;
    });

    // Trigger intersection
    act(() => {
      triggerIntersection(true);
    });

    // At 0ms, first item visible
    act(() => {
      vi.advanceTimersByTime(0);
    });
    expect(result.current.visibleItems).toEqual([true, false, false]);

    // At 499ms, second item NOT yet visible
    act(() => {
      vi.advanceTimersByTime(499);
    });
    expect(result.current.visibleItems[1]).toBe(false);

    // At 500ms, second item visible
    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current.visibleItems[1]).toBe(true);

    // At 999ms, third item NOT yet visible
    act(() => {
      vi.advanceTimersByTime(498);
    });
    expect(result.current.visibleItems[2]).toBe(false);

    // At 1000ms, third item visible
    act(() => {
      vi.advanceTimersByTime(2);
    });
    expect(result.current.visibleItems[2]).toBe(true);
  });

  it("does not re-trigger after initial reveal", () => {
    const div = document.createElement("div");

    const { result } = renderHook(() => {
      const hook = useSequentialReveal({ itemCount: 2, staggerDelay: 100 });
      (hook.containerRef as React.MutableRefObject<HTMLElement | null>).current = div;
      return hook;
    });

    // First trigger
    act(() => {
      triggerIntersection(true);
    });

    act(() => {
      vi.advanceTimersByTime(200);
    });

    expect(result.current.allRevealed).toBe(true);
    // Disconnects observer after trigger
    expect(observerDisconnect).toHaveBeenCalled();
  });

  it("does not trigger when container is not intersecting", () => {
    const div = document.createElement("div");

    const { result } = renderHook(() => {
      const hook = useSequentialReveal({ itemCount: 3 });
      (hook.containerRef as React.MutableRefObject<HTMLElement | null>).current = div;
      return hook;
    });

    // Simulate container NOT in viewport
    act(() => {
      triggerIntersection(false);
    });

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(result.current.visibleItems).toEqual([false, false, false]);
  });
});
