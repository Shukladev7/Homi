import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { metrics, testimonials } from "@/data/proof";

// Mock custom hooks
vi.mock("@/hooks/use-scroll-animation", () => ({
  useScrollAnimation: () => ({
    ref: { current: null },
    isInView: true,
    animationProps: {},
  }),
}));

import { ProofSection } from "@/components/sections/proof-section";

describe("ProofSection", () => {
  it("renders all 4 metric values", () => {
    render(<ProofSection />);

    metrics.forEach((metric) => {
      expect(screen.getByText(metric.value)).toBeInTheDocument();
    });
  });

  it('renders "3 Boards" metric', () => {
    render(<ProofSection />);
    expect(screen.getByText("3 Boards")).toBeInTheDocument();
  });

  it('renders "24/7" metric', () => {
    render(<ProofSection />);
    expect(screen.getByText("24/7")).toBeInTheDocument();
  });

  it('renders "100,000+ Questions Answered" metric', () => {
    render(<ProofSection />);
    expect(screen.getByText("100,000+ Questions Answered")).toBeInTheDocument();
  });

  it('renders "Thousands of Study Sessions" metric', () => {
    render(<ProofSection />);
    expect(screen.getByText("Thousands of Study Sessions")).toBeInTheDocument();
  });

  it("renders 3 testimonials with quote text", () => {
    render(<ProofSection />);

    testimonials.forEach((testimonial) => {
      expect(
        screen.getByText(new RegExp(testimonial.quote))
      ).toBeInTheDocument();
    });
  });

  it("renders Student role label", () => {
    render(<ProofSection />);
    expect(screen.getByText(/— Student/)).toBeInTheDocument();
  });

  it("renders Parent role label", () => {
    render(<ProofSection />);
    expect(screen.getByText(/— Parent/)).toBeInTheDocument();
  });

  it("renders Teacher role label", () => {
    render(<ProofSection />);
    expect(screen.getByText(/— Teacher/)).toBeInTheDocument();
  });
});
