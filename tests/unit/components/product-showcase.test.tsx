import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { productScreens } from "@/data/product-screens";

// Mock framer-motion
vi.mock("framer-motion", () => ({
  motion: new Proxy(
    {},
    {
      get: (_target, prop) => {
        if (typeof prop === "string") {
          return ({ children, ...props }: any) => {
            const Tag = prop as any;
            return <Tag {...props}>{children}</Tag>;
          };
        }
        return undefined;
      },
    }
  ),
  AnimatePresence: ({ children }: any) => children,
  useInView: () => true,
}));

// Mock custom hooks
vi.mock("@/hooks/use-sticky-scroll", () => ({
  useStickyScroll: () => ({
    containerRef: { current: null },
    activeIndex: 0,
    progress: 0,
  }),
}));

vi.mock("@/hooks/use-reduced-motion", () => ({
  useReducedMotion: () => false,
}));

// Mock useMediaQuery to return true (mobile) so all screens render in stacked layout
vi.mock("@/hooks/use-media-query", () => ({
  useMediaQuery: () => true,
}));

import { ProductShowcase } from "@/components/sections/product-showcase";

describe("ProductShowcase", () => {
  it("renders all 4 product screen headings", () => {
    render(<ProductShowcase />);

    productScreens.forEach((s) => {
      expect(screen.getByText(s.heading)).toBeInTheDocument();
    });
  });

  it("renders all 4 product screen subtitles", () => {
    render(<ProductShowcase />);

    productScreens.forEach((s) => {
      expect(screen.getByText(s.subtitle)).toBeInTheDocument();
    });
  });

  it('renders "Ask anything" heading', () => {
    render(<ProductShowcase />);
    expect(screen.getByText("Ask anything")).toBeInTheDocument();
  });

  it('renders "Learn your way" heading', () => {
    render(<ProductShowcase />);
    expect(screen.getByText("Learn your way")).toBeInTheDocument();
  });

  it('renders "Practice until it clicks" heading', () => {
    render(<ProductShowcase />);
    expect(screen.getByText("Practice until it clicks")).toBeInTheDocument();
  });

  it('renders "Know you\'re improving" heading', () => {
    render(<ProductShowcase />);
    expect(screen.getByText("Know you're improving")).toBeInTheDocument();
  });
});
