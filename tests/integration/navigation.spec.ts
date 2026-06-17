import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("navigation bar is visible", async ({ page }) => {
    await expect(
      page.getByRole("navigation", { name: "Main navigation" })
    ).toBeVisible();
  });

  test("anchor link scrolls to section", async ({ page }) => {
    // Click "Meet Homi" link which should scroll to #homi-intro
    await page.getByRole("link", { name: "Meet Homi" }).click();
    await expect(page.locator("#homi-intro")).toBeInViewport();
  });
});

test.describe("Mobile menu", () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test("mobile menu toggle is visible below 768px", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByLabel(/open menu/i)).toBeVisible();
  });

  test("mobile menu opens and closes", async ({ page }) => {
    await page.goto("/");
    await page.getByLabel(/open menu/i).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.getByLabel(/close/i).click();
    await expect(page.getByRole("dialog")).not.toBeVisible();
  });
});
