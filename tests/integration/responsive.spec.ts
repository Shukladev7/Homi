import { test, expect } from "@playwright/test";

test.describe("Responsive - no horizontal overflow", () => {
  const viewports = [320, 768, 1024, 1440, 2560];

  for (const width of viewports) {
    test(`no horizontal scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/");

      const scrollWidth = await page.evaluate(
        () => document.documentElement.scrollWidth
      );
      const clientWidth = await page.evaluate(
        () => document.documentElement.clientWidth
      );
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
    });
  }
});
