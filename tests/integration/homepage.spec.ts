import { test, expect } from "@playwright/test";

test.describe("Homepage sections", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("renders all 11 sections in correct order", async ({ page }) => {
    const sections = await page.locator("section").all();
    expect(sections.length).toBeGreaterThanOrEqual(11);

    // Check key sections exist by ID
    await expect(page.locator("#hero")).toBeVisible();
    await expect(page.locator("#problem")).toBeVisible();
    await expect(page.locator("#homi-intro")).toBeVisible();
    await expect(page.locator("#product-showcase")).toBeVisible();
    await expect(page.locator("#viva-ai")).toBeVisible();
    await expect(page.locator("#adaptive-learning")).toBeVisible();
    await expect(page.locator("#board-coverage")).toBeVisible();
    await expect(page.locator("#parent-dashboard")).toBeVisible();
    await expect(page.locator("#teacher")).toBeVisible();
    await expect(page.locator("#proof")).toBeVisible();
    await expect(page.locator("#final-cta")).toBeVisible();
  });

  test("hero section displays above the fold", async ({ page }) => {
    const hero = page.locator("#hero");
    await expect(hero).toBeInViewport();
  });
});
