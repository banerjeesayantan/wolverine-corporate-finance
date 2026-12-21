import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/budgets");
  await expect(page.getByRole("heading", { name: "Budgets", exact: true })).toBeVisible();
});

test("budget totals reconcile and exclude the organization roll-up duplicate", async ({ page }) => {
  const metrics = page.locator(".budget-metrics .module-stat");
  await expect(metrics).toHaveCount(4);
  await expect(metrics.nth(0)).toContainText("$2,450,000");
  await expect(metrics.nth(1)).toContainText("$1,433,000");
  await expect(metrics.nth(2)).toContainText("$1,017,000");
  await expect(metrics.nth(3)).toContainText("5");
  await expect(page.getByRole("meter")).toHaveCount(5);
  await expect(page.getByRole("meter").first()).toHaveAttribute("aria-valuenow", "78");
});

test("creates a draft without changing approved budget totals", async ({ page }) => {
  const metrics = page.locator(".budget-metrics .module-stat");
  await page.getByRole("button", { name: "Create budget" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByLabel("Budget name").fill("Customer Success Expansion");
  await page.getByRole("combobox", { name: "Budget department" }).selectOption("Sales & Growth");
  await page.getByLabel("Budget owner").fill("Jordan Lee");
  await page.getByLabel("Requested allocation (USD)").fill("125000");
  await page.getByRole("button", { name: "Create draft" }).click();

  await expect(page.getByRole("status")).toContainText("Draft added to this browser preview");
  await expect(metrics.nth(0)).toContainText("$2,450,000");
  await expect(metrics.nth(1)).toContainText("$1,433,000");
  await expect(metrics.nth(2)).toContainText("$1,017,000");
  await expect(page.getByRole("row").filter({ hasText: "Customer Success Expansion" })).toContainText("Draft");
});

test("rejects duplicate department budget names", async ({ page }) => {
  await page.getByRole("button", { name: "Create budget" }).click();
  await page.getByLabel("Budget name").fill("Engineering Platform & Infrastructure");
  await page.getByRole("combobox", { name: "Budget department" }).selectOption("Engineering");
  await page.getByLabel("Budget owner").fill("Jordan Lee");
  await page.getByLabel("Requested allocation (USD)").fill("50000");
  await page.getByRole("button", { name: "Create draft" }).click();
  await expect(page.getByRole("status")).toContainText("already exists");
  await expect(page.getByRole("dialog")).toBeVisible();
});

test("search, department and status filters work and can be cleared", async ({ page }) => {
  await page.getByRole("textbox", { name: "Search budgets" }).fill("Engineering");
  await expect(page.getByRole("row").filter({ hasText: "Engineering Platform" })).toBeVisible();
  await expect(page.locator(".budget-table tbody tr")).toHaveCount(1);

  await page.getByRole("textbox", { name: "Search budgets" }).fill("");
  await page.getByLabel("Filter by department").selectOption("Product");
  await expect(page.locator(".budget-table tbody tr")).toHaveCount(1);
  await page.getByLabel("Filter by status").selectOption("Draft");
  await expect(page.getByText("No budgets match these filters.")).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.locator(".budget-table tbody tr")).toHaveCount(6);
});

test("budget details open and dismiss with Escape", async ({ page }) => {
  await page.getByRole("button", { name: "View details for Engineering Platform & Infrastructure" }).click();
  await expect(page.getByRole("dialog")).toContainText("Engineering Platform & Infrastructure");
  await expect(page.getByRole("dialog")).toContainText("$820,000");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("exports the currently visible budget register as CSV", async ({ page }) => {
  await page.getByLabel("Filter by department").selectOption("Product");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export CSV" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("wolverine-illustrative-budgets.csv");
});

test("budget workspace has no document-level horizontal overflow on phone and desktop", async ({ page }) => {
  for (const width of [320, 375, 768, 1024, 1280, 1600]) {
    await page.setViewportSize({ width, height: 900 });
    const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(documentWidth, "document overflow at " + width + "px").toBeLessThanOrEqual(width);
  }
});
