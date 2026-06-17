import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display } from "next/font/google";

/**
 * Primary sans-serif font (Geist Sans)
 * - display: 'swap' ensures text remains visible during font load
 * - adjustFontFallback: true generates a size-adjusted fallback to prevent CLS
 * - variable: '--font-geist-sans' exposes a CSS custom property for Tailwind
 */
export const geistSans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans",
  adjustFontFallback: true,
});

/**
 * Monospace font (Geist Mono)
 * - Used for code blocks, technical content
 * - Same CLS prevention strategy as the primary font
 */
export const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
  adjustFontFallback: true,
});

/**
 * Elegant serif font (Playfair Display)
 * - Used for the hero "knows" word accent
 * - Provides contrast against the sans-serif body
 */
export const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair",
  weight: ["700", "800"],
  style: ["italic"],
  adjustFontFallback: true,
});
