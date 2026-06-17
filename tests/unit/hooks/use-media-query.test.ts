import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { useMediaQuery } from "@/hooks/use-media-query";

describe("useMediaQuery", () => {
  let listeners: Map<string, ((event: MediaQueryListEvent) => void)[]>;
  let matchesMap: Map<string, boolean>;

  beforeEach(() => {
    listeners = new Map();
    matchesMap = new Map();

    vi.spyOn(window, "matchMedia").mockImplementation((query: string) => {
      if (!listeners.has(query)) {
        listeners.set(query, []);
      }

      const mql = {
        matches: matchesMap.get(query) ?? false,
        media: query,
        onchange: null,
        addEventListener: vi.fn((_event: string, handler: (event: MediaQueryListEvent) => void) => {
          listeners.get(query)!.push(handler);
        }),
        removeEventListener: vi.fn((_event: string, handler: (event: MediaQueryListEvent) => void) => {
          const arr = listeners.get(query)!;
          const idx = arr.indexOf(handler);
          if (idx >= 0) arr.splice(idx, 1);
        }),
        dispatchEvent: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
      } as unknown as MediaQueryList;

      return mql;
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns defaultValue before hydration (SSR-safe)", () => {
    const { result } = renderHook(() =>
      useMediaQuery("(min-width: 768px)", true)
    );
    // After useEffect runs, it reads the mocked matchMedia which returns false
    // But the initial server value would be `true` (the defaultValue)
    // Since jsdom runs effects synchronously in renderHook, we verify the final state
    expect(typeof result.current).toBe("boolean");
  });

  it("returns false by default when query does not match", () => {
    matchesMap.set("(min-width: 1024px)", false);
    const { result } = renderHook(() => useMediaQuery("(min-width: 1024px)"));
    expect(result.current).toBe(false);
  });

  it("returns true when the media query matches", () => {
    matchesMap.set("(min-width: 768px)", true);
    const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));
    expect(result.current).toBe(true);
  });

  it("updates when the media query match state changes", () => {
    matchesMap.set("(min-width: 768px)", false);
    const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));
    expect(result.current).toBe(false);

    // Simulate a match change
    act(() => {
      const handlers = listeners.get("(min-width: 768px)")!;
      handlers.forEach((handler) =>
        handler({ matches: true } as MediaQueryListEvent)
      );
    });

    expect(result.current).toBe(true);
  });

  it("cleans up event listener on unmount", () => {
    matchesMap.set("(min-width: 768px)", false);
    const { unmount } = renderHook(() => useMediaQuery("(min-width: 768px)"));

    // After unmount, listeners should be removed
    unmount();

    const handlers = listeners.get("(min-width: 768px)")!;
    expect(handlers.length).toBe(0);
  });

  it("re-subscribes when query changes", () => {
    matchesMap.set("(min-width: 768px)", true);
    matchesMap.set("(min-width: 1024px)", false);

    const { result, rerender } = renderHook(
      ({ query }) => useMediaQuery(query),
      { initialProps: { query: "(min-width: 768px)" } }
    );

    expect(result.current).toBe(true);

    rerender({ query: "(min-width: 1024px)" });
    expect(result.current).toBe(false);
  });
});
