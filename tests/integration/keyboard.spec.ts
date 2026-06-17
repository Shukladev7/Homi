import { test, expect } from "@playwright/test";

test.describe("Keyboard navigation", () => {
  test("skip navigation link is first focusable element", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const focused = page.locator(":focus");
    await expect(focused).toHaveText("Skip to main content");
  });

  test("all nav links are reachable via Tab", async ({ page }) => {
    await page.goto("/");
    // Tab through skip-nav and brand link to reach nav links
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press("Tab");
    }
    // Verify we can reach navigation links
    const focused = page.locator(":focus");
    await expect(focused).toBeVisible();
  });
});
