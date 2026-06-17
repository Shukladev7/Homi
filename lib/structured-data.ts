/**
 * Schema.org structured data generators for SEO.
 * Returns plain objects compatible with JSON-LD script injection.
 */

export interface OrganizationSchema {
  "@context": "https://schema.org";
  "@type": "Organization";
  name: string;
  url: string;
  logo: string;
  description: string;
  sameAs: string[];
}

export interface ProductSchema {
  "@context": "https://schema.org";
  "@type": "Product";
  name: string;
  description: string;
  url: string;
  brand: {
    "@type": "Organization";
    name: string;
  };
  offers: {
    "@type": "Offer";
    price: string;
    priceCurrency: string;
    availability: string;
  };
  audience: {
    "@type": "EducationalAudience";
    educationalRole: string;
  };
}

/**
 * Generates schema.org Organization JSON-LD for HomiLearn.
 */
export function generateOrganizationSchema(): OrganizationSchema {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "HomiLearn",
    url: "https://homilearn.com",
    logo: "https://homilearn.com/images/logo.png",
    description:
      "AI-powered learning companion for Classes VI–XII supporting NCERT, Gujarat Board, and ICSE curricula.",
    sameAs: [
      "https://twitter.com/homilearn",
      "https://www.linkedin.com/company/homilearn",
    ],
  };
}

/**
 * Generates schema.org Product JSON-LD for the HomiLearn platform.
 */
export function generateProductSchema(): ProductSchema {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "HomiLearn AI Learning Companion",
    description:
      "An AI learning companion for Classes VI–XII. Adaptive tutoring, viva practice, and progress tracking for NCERT, Gujarat Board, and ICSE.",
    url: "https://homilearn.com",
    brand: {
      "@type": "Organization",
      name: "HomiLearn",
    },
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
    audience: {
      "@type": "EducationalAudience",
      educationalRole: "student",
    },
  };
}
