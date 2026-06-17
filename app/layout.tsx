import type { Metadata } from "next";
import { geistSans, geistMono, playfairDisplay } from "@/styles/fonts";
import { SkipNavigation } from "@/components/layout/skip-navigation";
import { NavigationBar } from "@/components/layout/navigation-bar";
import {
  generateOrganizationSchema,
  generateProductSchema,
} from "@/lib/structured-data";
import { cn } from "@/lib/utils";
import "./globals.css";

/**
 * Base metadata for the entire site.
 * Uses Next.js Metadata API — no manual <head> tags needed.
 * Validates: Requirements 15.1, 15.2, 15.4, 15.5, 15.6
 */
export const metadata: Metadata = {
  metadataBase: new URL("https://homilearn.com"),
  title: {
    default: "HomiLearn — AI Learning Companion",
    template: "%s | HomiLearn",
  },
  description:
    "AI-powered learning companion for Classes VI–XII. Built for NCERT, Gujarat Board and ICSE.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "HomiLearn",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = generateOrganizationSchema();
  const productSchema = generateProductSchema();

  return (
    <html
      lang="en"
      className={cn(
        "dark",
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        playfairDisplay.variable,
        "font-sans"
      )}
    >
      <body className="min-h-full flex flex-col">
        {/* Skip navigation link — first focusable element (Req 17.7) */}
        <SkipNavigation />

        {/* Fixed navigation bar (Req 2.1–2.5, 17.1, 17.2) */}
        <NavigationBar />

        {/* Main content area with semantic landmark (Req 15.1, 19.5) */}
        <main id="content" className="flex-1">
          {children}
        </main>

        {/* JSON-LD structured data for SEO (Req 15.4) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(productSchema),
          }}
        />
      </body>
    </html>
  );
}
