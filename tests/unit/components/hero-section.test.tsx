import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { heroContent } from "@/data/hero";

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
vi.mock("@/hooks/use-scroll-animation", () => ({
  useScrollAnimation: () => ({
    ref: { current: null },
    isInView: true,
    animationProps: {},
  }),
}));

vi.mock("@/hooks/use-reduced-motion", () => ({
  useReducedMotion: () => false,
}));

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

import { HeroSection } from "@/components/sections/hero-section";

describe("HeroSection", () => {
  it("renders the headline text", () => {
    render(<HeroSection />);
    expect(screen.getByText(heroContent.headline)).toBeInTheDocument();
  });

  it("renders the subheadline text", () => {
    render(<HeroSection />);
    expect(screen.getByText(heroContent.subheadline)).toBeInTheDocument();
  });

  it("renders the supporting text about AI learning companion", () => {
    render(<HeroSection />);
    expect(screen.getByText(heroContent.supporting)).toBeInTheDocument();
  });

  it('renders "Start Learning Free" CTA button', () => {
    render(<HeroSection />);
    expect(
      screen.getByText(heroContent.primaryCTA.label)
    ).toBeInTheDocument();
  });

  it('renders "Watch Homi in Action" CTA button', () => {
    render(<HeroSection />);
    expect(
      screen.getByText(heroContent.secondaryCTA.label)
    ).toBeInTheDocument();
  });

  it("has an h1 element with the headline", () => {
    render(<HeroSection />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1).toHaveTextContent(heroContent.headline);
  });
});
