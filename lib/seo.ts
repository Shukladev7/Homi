import type { Metadata } from "next";

const BASE_URL = "https://homilearn.com";

export interface PageSEO {
  title: string;
  description: string;
  ogImage?: string;
  path: string;
}

/**
 * Generates Next.js Metadata for a page with OpenGraph and Twitter Card support.
 * Enforces title ≤60 chars and description ≤160 chars by truncation.
 */
export function generatePageMetadata(seo: PageSEO): Metadata {
  const title = seo.title.length > 60 ? seo.title.slice(0, 60) : seo.title;
  const description =
    seo.description.length > 160
      ? seo.description.slice(0, 160)
      : seo.description;
  const url = `${BASE_URL}${seo.path}`;
  const images = seo.ogImage
    ? [{ url: seo.ogImage }]
    : [{ url: `${BASE_URL}/og/default.png` }];

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      images,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((img) => img.url),
    },
  };
}
