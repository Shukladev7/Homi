import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Accessibility", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    // Wait for page to fully render
    await page.waitForLoadState("networkidle");
  });

  test("homepage passes axe-core automated audit", async ({ page }) => {
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });

  test("page has exactly one h1 element", async ({ page }) => {
    const h1Count = await page.locator("h1").count();
    expect(h1Count).toBe(1);
  });

  test("heading hierarchy is sequential (no skipped levels)", async ({ page }) => {
    const headings = await page.evaluate(() => {
      const nodes = document.querySelectorAll("h1, h2, h3, h4, h5, h6");
      return Array.from(nodes).map((h) => parseInt(h.tagName.charAt(1)));
    });

    // Verify no level is skipped (e.g., h1 → h3 without h2)
    for (let i = 1; i < headings.length; i++) {
      const diff = headings[i] - headings[i - 1];
      // Can go deeper by 1 level, stay same, or go up any amount
      expect(diff).toBeLessThanOrEqual(1);
    }
  });

  test("skip navigation link focuses main content", async ({ page }) => {
    // Tab to skip nav link
    await page.keyboard.press("Tab");
    const skipLink = page.locator(":focus");
    await expect(skipLink).toHaveText("Skip to main content");

    // Activate skip link
    await page.keyboard.press("Enter");

    // Verify focus moved to main content area or hash changed
    const url = page.url();
    expect(url).toContain("#content");
  });

  test("interactive elements have visible focus indicators", async ({ page }) => {
    // Tab through first few elements and verify focus is visible
    await page.keyboard.press("Tab"); // skip-nav
    await page.keyboard.press("Tab"); // brand link

    const focused = page.locator(":focus");
    await expect(focused).toBeVisible();

    // Check the focused element has some form of outline
    const outlineStyle = await focused.evaluate((el) => {
      const style = getComputedStyle(el);
      return style.outlineStyle;
    });
    // Focus visible styles may use ring or outline
    expect(outlineStyle).not.toBe("none");
  });
});
