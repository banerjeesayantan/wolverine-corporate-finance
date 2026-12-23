import { expect, test } from "@playwright/test";
import { PAGE_ROUTES } from "../lib/page-routes";

const viewportWidths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1600];

test.describe("product route acceptance", () => {
  for (const route of Object.entries(PAGE_ROUTES).map(([name, path]) => ({ name, path }))) {
    test(`${route.name} route loads directly and survives refresh`, async ({ page }) => {
      await page.goto(route.path);
      await expect(page.locator("body")).not.toContainText("Application error");
      await page.reload();
      await expect(page.locator("body")).not.toContainText("Application error");
    });
  }

  test("an unknown product route renders the not-found recovery page", async ({ page }) => {
    await page.goto("/not-a-real-product-area");
    await expect(page.getByText(/page not found|doesn't exist|not available/i)).toBeVisible();
  });

  test("navigation to every product area supports browser Back and Forward", async ({ page }) => {
    await page.goto("/");
    for (const route of Object.values(PAGE_ROUTES).slice(1)) {
      await page.goto(route);
      await expect(page).toHaveURL(new RegExp(route.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "$"));
    }
    await page.goBack();
    await page.goForward();
  });

  test("all product routes avoid document-level horizontal overflow across required viewport widths", async ({ page }) => {
    for (const route of Object.entries(PAGE_ROUTES).map(([name, path]) => ({ name, path }))) {
      await page.goto(route.path);
      for (const width of viewportWidths) {
        await page.setViewportSize({ width, height: 900 });
        const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(documentWidth, route.name + " has document overflow at viewport width " + width + "px").toBeLessThanOrEqual(width);
      }
    }
  });
});

test("account menu explains unavailable profile actions and keeps them disabled", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Sayantan Banerjee.*Workspace admin/ }).click();
  const menu = page.locator('[role="menu"].account-menu');
  await expect(menu).toBeVisible();
  await expect(menu.locator('button[role="menuitem"]').filter({ hasText: "Personal account" })).toBeDisabled();
  await expect(menu.locator('button[role="menuitem"]').filter({ hasText: "Manage account" })).toBeDisabled();
  await expect(menu).toContainText("authentication integration is connected");
});
