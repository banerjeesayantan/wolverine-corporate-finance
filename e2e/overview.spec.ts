import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".page-heading h1")).toContainText(/Sayantan/);
});

test("shows reconciled illustrative organization totals and department meters", async ({ page }) => {
  const metrics = page.locator(".metric-card");
  await expect(metrics).toHaveCount(4);
  await expect(metrics.nth(0)).toContainText("$2,450,000");
  await expect(metrics.nth(1)).toContainText("$1,433,000");
  await expect(metrics.nth(2)).toContainText("$1,017,000");
  await expect(metrics.nth(3)).toContainText("Pending approvals");

  const meters = page.getByRole("meter");
  await expect(meters).toHaveCount(5);
  await expect(meters.first()).toHaveAttribute("aria-valuenow", "78");
  await expect(page.getByRole("heading", { name: "Department utilization" })).toBeVisible();
  await expect(page.getByText("78% used")).toBeVisible();
});

test("organization switcher changes the active preview organization", async ({ page }) => {
  const trigger = page.getByRole("button", { name: /Switch organization/ });
  await trigger.click();
  await page.getByRole("button", { name: /Vertex Systems/ }).click();
  await expect(page.getByRole("button", { name: /Current organization: Vertex Systems/ })).toBeVisible();
});

test("expense status filter, Escape dismissal, and CSV export work", async ({ page }) => {
  const filter = page.getByRole("button", { name: /Filter:/ });
  await filter.click();
  await page.getByRole("button", { name: "Pending", exact: true }).click();
  await expect(page.getByText("EXP-2048")).toBeVisible();
  await expect(page.getByText("EXP-2047")).toHaveCount(0);

  await filter.click();
  await page.keyboard.press("Escape");
  await expect(filter).toBeFocused();
  await expect(filter).toHaveAttribute("aria-expanded", "false");

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: /Export CSV/ }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toContain("wolverine-illustrative-expenses-pending.csv");
});

test("Overview actions navigate to the correct pages and browser Back returns", async ({ page }) => {
  await page.getByRole("button", { name: /Create budget/ }).click();
  await expect(page).toHaveURL(/\/budgets$/);
  await expect(page.locator("h1").first()).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.locator(".page-heading h1")).toContainText(/Sayantan/);

  await page.getByRole("button", { name: /View department budgets/ }).click();
  await expect(page).toHaveURL(/\/departments$/);
  await expect(page.getByRole("heading", { name: "Departments" })).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);

  await page.getByRole("button", { name: /View all/ }).click();
  await expect(page).toHaveURL(/\/expenses$/);
  await expect(page.getByRole("heading", { name: "Expense Management" })).toBeVisible();
});

test("an Overview expense row opens the matching expense detail", async ({ page }) => {
  await page.getByRole("button", { name: "View EXP-2048 in expenses" }).click();
  await expect(page).toHaveURL(/\/expenses\?expenseId=EXP-2048$/);
  await expect(page.getByRole("heading", { name: "Figma, Inc." })).toBeVisible();
  await page.getByRole("button", { name: "Close review" }).click();
  await expect(page).toHaveURL(/\/expenses$/);
  await expect(page.getByRole("heading", { name: "Expense Management" })).toBeVisible();
});

test("mobile navigation opens and routes correctly", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("link", { name: "Budgets", exact: true }).click();
  await expect(page).toHaveURL(/\/budgets$/);
});

test("Overview has no document-level horizontal overflow at supported widths", async ({ page }) => {
  for (const width of [320, 375, 768, 1024, 1280, 1600]) {
    await page.setViewportSize({ width, height: 900 });
    const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(documentWidth, `document overflow at viewport width ${width}px`).toBeLessThanOrEqual(width);
  }
});
