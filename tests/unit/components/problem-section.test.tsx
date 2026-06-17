import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { problemFrames } from "@/data/problem";

// Mock framer-motion — the new implementation uses useScroll/useTransform
vi.mock("framer-motion", () => ({
  motion: new Proxy(
    {},
    {
      get: (_target, prop) => {
        if (typeof prop === "string") {
          return ({ children, style, ...props }: any) => {
            const Tag = prop as any;
            return <Tag {...props}>{children}</Tag>;
          };
        }
        return undefined;
      },
    }
  ),
  useScroll: () => ({
    scrollYProgress: { get: () => 0 },
  }),
  useTransform: (_value: any, _input: any, output: any) => {
    // Return the last output value (or a static value) for testing
    if (typeof output === "function") return "";
    if (Array.isArray(output)) return output[0];
    return 0;
  },
}));

// Mock useReducedMotion to return TRUE so the static fallback renders
// (the animated version uses aria-hidden on messages)
vi.mock("@/hooks/use-reduced-motion", () => ({
  useReducedMotion: () => true,
}));

import { ProblemSection } from "@/components/sections/problem-section";

describe("ProblemSection", () => {
  it("renders all 8 problem frames text content (reduced motion fallback)", () => {
    render(<ProblemSection />);

    problemFrames.forEach((frame) => {
      expect(screen.getByText(frame)).toBeInTheDocument();
    });
  });

  it("renders the first frame: Some children ask questions.", () => {
    render(<ProblemSection />);
    expect(screen.getByText("Some children ask questions.")).toBeInTheDocument();
  });

  it("renders the second frame: Some stay silent.", () => {
    render(<ProblemSection />);
    expect(screen.getByText("Some stay silent.")).toBeInTheDocument();
  });

  it("renders the third frame: The silent ones fall behind.", () => {
    render(<ProblemSection />);
    expect(screen.getByText("The silent ones fall behind.")).toBeInTheDocument();
  });

  it("renders the fourth frame: Not because they can't learn.", () => {
    render(<ProblemSection />);
    expect(
      screen.getByText("Not because they can't learn.")
    ).toBeInTheDocument();
  });

  it("renders the fifth frame about getting help", () => {
    render(<ProblemSection />);
    expect(
      screen.getByText(
        "Because they don't always get the help they need when they need it."
      )
    ).toBeInTheDocument();
  });

  it("renders the sixth frame: Homi never gets tired.", () => {
    render(<ProblemSection />);
    expect(screen.getByText("Homi never gets tired.")).toBeInTheDocument();
  });

  it("renders the seventh frame: Never judges.", () => {
    render(<ProblemSection />);
    expect(screen.getByText("Never judges.")).toBeInTheDocument();
  });

  it("renders the eighth frame: Never rushes.", () => {
    render(<ProblemSection />);
    expect(screen.getByText("Never rushes.")).toBeInTheDocument();
  });

  it("has a section with id 'problem'", () => {
    const { container } = render(<ProblemSection />);
    const section = container.querySelector("#problem");
    expect(section).toBeInTheDocument();
  });

  it("has proper aria-label for accessibility", () => {
    render(<ProblemSection />);
    expect(
      screen.getByRole("region", { name: "The Problem" })
    ).toBeInTheDocument();
  });
});
