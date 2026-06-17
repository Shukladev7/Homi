import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

describe("useReducedMotion", () => {
  let listeners: Map<string, (event: MediaQueryListEvent) => void>;
  let matchesMock: boolean;

  beforeEach(() => {
    listeners = new Map();
    matchesMock = false;

    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: matchesMock,
      media: query,
      addEventListener: (event: string, handler: (event: MediaQueryListEvent) => void) => {
        listeners.set(event, handler);
      },
      removeEventListener: (event: string) => {
        listeners.delete(event);
      },
    }));
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns false by default (SSR-safe initial state)", () => {
    const { result } = renderHook(() => useReducedMotion());
    // Initial useState value is false before useEffect runs
    expect(result.current).toBe(false);
  });

  it("returns true when prefers-reduced-motion is enabled", () => {
    matchesMock = true;
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(true);
  });

  it("returns false when prefers-reduced-motion is not enabled", () => {
    matchesMock = false;
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(false);
  });

  it("updates when user toggles reduced motion preference", () => {
    matchesMock = false;
    const { result } = renderHook(() => useReducedMotion());
    expect(result.current).toBe(false);

    // Simulate the user enabling reduced motion
    act(() => {
      const handler = listeners.get("change");
      handler?.({ matches: true } as MediaQueryListEvent);
    });

    expect(result.current).toBe(true);

    // Simulate the user disabling reduced motion
    act(() => {
      const handler = listeners.get("change");
      handler?.({ matches: false } as MediaQueryListEvent);
    });

    expect(result.current).toBe(false);
  });

  it("removes event listener on unmount", () => {
    const removeEventListenerSpy = vi.fn();
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: removeEventListenerSpy,
    }));

    const { unmount } = renderHook(() => useReducedMotion());
    unmount();

    expect(removeEventListenerSpy).toHaveBeenCalledWith("change", expect.any(Function));
  });
});
