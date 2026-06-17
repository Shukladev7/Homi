import { describe, it, expect } from "vitest";
import { generatePageMetadata, type PageSEO } from "@/lib/seo";

describe("generatePageMetadata", () => {
  const baseSeo: PageSEO = {
    title: "HomiLearn — AI Learning Companion",
    description: "AI-powered learning for Classes VI–XII.",
    path: "/",
  };

  it("returns title and description in metadata", () => {
    const metadata = generatePageMetadata(baseSeo);
    expect(metadata.title).toBe(baseSeo.title);
    expect(metadata.description).toBe(baseSeo.description);
  });

  it("truncates title to 60 characters", () => {
    const longTitle =
      "This is an extremely long title that definitely exceeds sixty characters in total length";
    const metadata = generatePageMetadata({ ...baseSeo, title: longTitle });
    expect((metadata.title as string).length).toBeLessThanOrEqual(60);
  });

  it("truncates description to 160 characters", () => {
    const longDesc = "A".repeat(200);
    const metadata = generatePageMetadata({ ...baseSeo, description: longDesc });
    expect((metadata.description as string).length).toBeLessThanOrEqual(160);
  });

  it("does not truncate short title and description", () => {
    const metadata = generatePageMetadata(baseSeo);
    expect(metadata.title).toBe(baseSeo.title);
    expect(metadata.description).toBe(baseSeo.description);
  });

  it("includes OpenGraph metadata with correct fields", () => {
    const metadata = generatePageMetadata(baseSeo);
    const og = metadata.openGraph as Record<string, unknown>;
    expect(og).toBeDefined();
    expect(og.title).toBe(baseSeo.title);
    expect(og.description).toBe(baseSeo.description);
    expect(og.url).toBe("https://homilearn.com/");
    expect(og.type).toBe("website");
    expect(og.images).toBeDefined();
  });

  it("includes Twitter Card metadata", () => {
    const metadata = generatePageMetadata(baseSeo);
    const twitter = metadata.twitter as Record<string, unknown>;
    expect(twitter).toBeDefined();
    expect(twitter.card).toBe("summary_large_image");
    expect(twitter.title).toBe(baseSeo.title);
    expect(twitter.description).toBe(baseSeo.description);
    expect(twitter.images).toBeDefined();
  });

  it("uses custom ogImage when provided", () => {
    const seo: PageSEO = {
      ...baseSeo,
      ogImage: "https://homilearn.com/og/custom.png",
    };
    const metadata = generatePageMetadata(seo);
    const images = metadata.openGraph!.images as Array<{ url: string }>;
    expect(images[0].url).toBe("https://homilearn.com/og/custom.png");
  });

  it("uses default ogImage when not provided", () => {
    const metadata = generatePageMetadata(baseSeo);
    const images = metadata.openGraph!.images as Array<{ url: string }>;
    expect(images[0].url).toBe("https://homilearn.com/og/default.png");
  });

  it("constructs full URL from path", () => {
    const seo: PageSEO = { ...baseSeo, path: "/pricing" };
    const metadata = generatePageMetadata(seo);
    expect(metadata.openGraph!.url).toBe("https://homilearn.com/pricing");
  });
});
