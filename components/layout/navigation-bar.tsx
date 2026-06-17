"use client";

import { useState } from "react";
import Link from "next/link";
import { useScrollPosition } from "@/hooks/use-scroll-position";
import { useMediaQuery } from "@/hooks/use-media-query";
import { navLinks } from "@/data/navigation";
import { cn } from "@/lib/utils";

/**
 * NavigationBar
 *
 * Fixed top navigation with transparent → glass-morphism transition on scroll.
 * Renders all nav links on desktop and a hamburger toggle on mobile.
 *
 * Validates: Requirements 2.1, 2.2, 2.3, 2.4, 2.5, 13.5, 17.1, 17.2
 */
export function NavigationBar() {
  const scrollY = useScrollPosition();
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isScrolled = scrollY > 50;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50",
        "transition-all duration-300",
        isScrolled
          ? "backdrop-blur-md bg-black/60 border-b border-white/10"
          : "bg-transparent"
      )}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <Link
          href="/"
          className={cn(
            "text-xl font-bold text-white",
            "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366f1]"
          )}
        >
          HomiLearn
        </Link>

        {/* Desktop nav links */}
        {isDesktop ? (
          <ul className="flex items-center gap-1" role="list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium text-white/80",
                    "transition-colors duration-200 hover:text-white hover:bg-white/10",
                    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366f1]"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          /* Mobile hamburger button */
          <button
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={cn(
              "inline-flex items-center justify-center rounded-md p-2 text-white/80",
              "transition-colors duration-200 hover:text-white hover:bg-white/10",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366f1]"
            )}
          >
            <span className="sr-only">
              {mobileMenuOpen ? "Close menu" : "Open menu"}
            </span>
            {/* Hamburger icon */}
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5"
                />
              )}
            </svg>
          </button>
        )}
      </nav>
    </header>
  );
}

/** Export state setter type for MobileMenu integration */
export type MobileMenuToggle = ReturnType<typeof useState<boolean>>[1];
