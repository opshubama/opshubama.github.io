const { test, expect } = require("@playwright/test");
test.describe("Bilingual site browser smoke tests", () => {
  test("root selector exposes working English and Korean destinations", async ({ page }) => {
    await page.goto("/");
    const english = page.locator('a[href="/en/"]');
    const korean = page.locator('a[href="/ko/"]');
    await expect(english).toBeVisible();
    await expect(korean).toBeVisible();
    await english.click();
    await expect(page).toHaveURL(/\/en\/$/);
    await expect(page.locator("body")).toBeVisible();
    await page.goto("/");
    await korean.click();
    await expect(page).toHaveURL(/\/ko\/$/);
    await expect(page.locator("body")).toBeVisible();
  });
  test("English and Korean documentation landing pages render without page errors", async ({ page }) => {
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    for (const path of ["/en/", "/ko/"]) {
      const response = await page.goto(path);
      expect(response && response.ok(), `Expected ${path} to return a successful response`).toBeTruthy();
      await expect(page.locator("main")).toBeVisible();
      await expect(page.locator("h1").first()).toBeVisible();
    }
    expect(errors).toEqual([]);
  });
  test("root selector remains usable at a mobile viewport", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.locator('a[href="/en/"]')).toBeVisible();
    await expect(page.locator('a[href="/ko/"]')).toBeVisible();
    const dimensions = await page.evaluate(() => ({ viewport: document.documentElement.clientWidth, page: document.documentElement.scrollWidth }));
    expect(dimensions.page).toBeLessThanOrEqual(dimensions.viewport);
  });
});
