import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const chats = ["pageproof", "smartwatch", "insurance", "jobkit", "other", "skills", "journey", "about", "contact"];

test("a typed question opens the right chat", async ({ page }) => {
  await page.goto("/");
  await page.fill("#ask", "How do you deploy on AWS?");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#insurance$/);
  await expect(page.locator("#in2")).toBeVisible();
});

test("every chat opens and fits the screen", async ({ page }) => {
  const errors = [];
  page.on("pageerror", e => errors.push(String(e)));
  for (const id of chats) {
    await page.goto("/#" + id);
    await expect(page.locator("#c-" + id)).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  expect(errors).toEqual([]);
});

test("old links still work", async ({ page }) => {
  await page.goto("/cases/thesis.html");
  await expect(page.locator("#c-smartwatch")).toBeVisible();
  await page.goto("/de/cases/rag.html");
  await expect(page.locator("#c-pageproof")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
});

for (const path of ["/", "/#smartwatch", "/#contact", "/?lang=de#journey"]) {
  for (const colorScheme of ["light", "dark"]) {
    test(`WCAG AA checks: ${path} ${colorScheme}`, async ({ page }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });
      await page.goto(path);
      await page.waitForTimeout(1500);
      const report = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
      expect(report.violations.map(v => ({ id: v.id, on: v.nodes.map(n => n.target) }))).toEqual([]);
    });
  }
}
