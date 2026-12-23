const { test, expect } = require("@playwright/test");
test.describe("OPSHUBAMA public documentation", () => {
  test("loads the landing page and its documentation entry point", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/OPSHUBAMA/i);
    await expect(page.getByRole("heading", { name: /Make operations clear\.? Make systems dependable\.?/ })).toBeVisible();
    const link = page.getByRole("link", { name: /Explore the documentation/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", "https://opshubama.com/content/");
  });
  test("opens the published overview and displays its core documentation", async ({ page }) => {
    await page.goto("/content/");
    await expect(page).toHaveTitle(/OPSHUBAMA/i);
    await expect(page.getByRole("heading", { name: "OPSHUBAMA Overview", level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Main themes", level: 2 })).toBeVisible();
    await expect(page.getByText(/Systems: components, architecture, dependencies, and boundaries\./)).toBeVisible();
    await expect(page.getByRole("heading", { name: "How this documentation grows", level: 2 })).toBeVisible();
  });
  test("follows the landing-page documentation link to the overview", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /Explore the documentation/i }).click();
    await expect(page).toHaveURL(/\/content\/$/);
    await expect(page.getByRole("heading", { name: "OPSHUBAMA Overview", level: 1 })).toBeVisible();
  });
});
