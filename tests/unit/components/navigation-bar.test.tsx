import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { navLinks } from "@/data/navigation";

// Mock next/link
vi.mock("next/link", () => ({
  default: ({ children, href, ...props }: any) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

// Mock custom hooks - desktop mode to show all links
vi.mock("@/hooks/use-scroll-position", () => ({
  useScrollPosition: () => 0,
}));

vi.mock("@/hooks/use-media-query", () => ({
  useMediaQuery: () => true,
}));

import { NavigationBar } from "@/components/layout/navigation-bar";

describe("NavigationBar", () => {
  it("renders all 10 navigation links", () => {
    render(<NavigationBar />);

    navLinks.forEach((link) => {
      expect(screen.getByText(link.label)).toBeInTheDocument();
    });
  });

  it('renders the brand name "HomiLearn"', () => {
    render(<NavigationBar />);
    expect(screen.getByText("HomiLearn")).toBeInTheDocument();
  });

  it("renders Home link", () => {
    render(<NavigationBar />);
    expect(screen.getByText("Home")).toBeInTheDocument();
  });

  it("renders Meet Homi link", () => {
    render(<NavigationBar />);
    expect(screen.getByText("Meet Homi")).toBeInTheDocument();
  });

  it("renders Students link", () => {
    render(<NavigationBar />);
    expect(screen.getByText("Students")).toBeInTheDocument();
  });

  it("renders Contact link", () => {
    render(<NavigationBar />);
    expect(screen.getByText("Contact")).toBeInTheDocument();
  });

  it("has a nav element with main navigation aria-label", () => {
    render(<NavigationBar />);
    expect(
      screen.getByRole("navigation", { name: "Main navigation" })
    ).toBeInTheDocument();
  });
});
