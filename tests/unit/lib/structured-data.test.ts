import { describe, it, expect } from "vitest";
import {
  generateOrganizationSchema,
  generateProductSchema,
} from "@/lib/structured-data";

describe("generateOrganizationSchema", () => {
  it("returns valid schema.org Organization JSON-LD", () => {
    const schema = generateOrganizationSchema();
    expect(schema["@context"]).toBe("https://schema.org");
    expect(schema["@type"]).toBe("Organization");
    expect(schema.name).toBe("HomiLearn");
    expect(schema.url).toBe("https://homilearn.com");
    expect(schema.logo).toBeDefined();
    expect(schema.description).toBeDefined();
  });

  it("includes social links in sameAs", () => {
    const schema = generateOrganizationSchema();
    expect(schema.sameAs).toBeInstanceOf(Array);
    expect(schema.sameAs.length).toBeGreaterThan(0);
  });
});

describe("generateProductSchema", () => {
  it("returns valid schema.org Product JSON-LD", () => {
    const schema = generateProductSchema();
    expect(schema["@context"]).toBe("https://schema.org");
    expect(schema["@type"]).toBe("Product");
    expect(schema.name).toBeDefined();
    expect(schema.description).toBeDefined();
    expect(schema.url).toBe("https://homilearn.com");
  });

  it("includes brand as Organization", () => {
    const schema = generateProductSchema();
    expect(schema.brand["@type"]).toBe("Organization");
    expect(schema.brand.name).toBe("HomiLearn");
  });

  it("includes offers with price info", () => {
    const schema = generateProductSchema();
    expect(schema.offers["@type"]).toBe("Offer");
    expect(schema.offers.priceCurrency).toBe("INR");
    expect(schema.offers.availability).toBeDefined();
  });

  it("includes educational audience", () => {
    const schema = generateProductSchema();
    expect(schema.audience["@type"]).toBe("EducationalAudience");
    expect(schema.audience.educationalRole).toBe("student");
  });
});
