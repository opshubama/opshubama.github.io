const { test, expect } = require("@playwright/test");

test.describe("OPSHUBAMA bilingual public documentation", () => {
  test("loads the root language selector", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/OPSHUBAMA \| Select Your Language/i);
    await expect(page.locator(".brand")).toHaveText("OPSHUBAMA");
    await expect(page.getByRole("link", { name: "English" })).toHaveAttribute("href", "/en/");
    await expect(page.getByRole("link", { name: "Korean" })).toHaveAttribute("href", "/ko/");
  });

  test("opens the English landing page and its overview", async ({ page }) => {
    await page.goto("/en/");
    await expect(page).toHaveTitle(/OPSHUBAMA/i);
    await expect(page.getByRole("heading", { name: /Make operations clear\.? Make systems dependable\.?/ })).toBeVisible();
    const link = page.getByRole("link", { name: /Explore the documentation/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute("href", "https://opshubama.com/en/content/");

    await link.click();
    await expect(page).toHaveURL(/\\/en\\/content\\/$/);
    await expect(page.getByRole("heading", { name: "OPSHUBAMA Overview", level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Main themes", level: 2 })).toBeVisible();
    await expect(page.getByText(/Systems: components, architecture, dependencies, and boundaries\\./)).toBeVisible();
    await expect(page.getByRole("heading", { name: "How this documentation grows", level: 2 })).toBeVisible();
  });

  test("opens the Korean edition and its overview", async ({ page }) => {
    await page.goto("/ko/");
    await expect(page).toHaveTitle(/OPSHUBAMA/i);
    await expect(page.getByRole("heading", { name: /운영을 명확하게/ })).toBeVisible();
    const link = page.getByRole("link", { name: /문서 살펴보기/i });
    await expect(link).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(/\\/ko\\/content\\/$/);
    await expect(page.getByRole("heading", { name: "OPSHUBAMA 개요", level: 1 })).toBeVisible();
  });
});
