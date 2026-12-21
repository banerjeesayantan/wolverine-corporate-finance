import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

test.beforeEach(async ({ page }) => {
  await page.goto("/expenses");
  await expect(page.getByRole("heading", { name: "Expense Management" })).toBeVisible();
});

test("expense summary reconciles against the illustrative register", async ({ page }) => {
  const metrics = page.locator(".expense-metrics .module-stat");
  await expect(metrics).toHaveCount(4);
  await expect(metrics.nth(0)).toContainText("$10,235");
  await expect(metrics.nth(1)).toContainText("3");
  await expect(metrics.nth(2)).toContainText("2");
  await expect(metrics.nth(3)).toContainText("3");
  await expect(page.locator(".expense-table tbody tr")).toHaveCount(6);
});

test("search and all expense filters work with a clear-filters recovery", async ({ page }) => {
  await page.getByRole("textbox", { name: "Search expenses" }).fill("Cloudflare");
  await expect(page.getByRole("row").filter({ hasText: "EXP-2044" })).toBeVisible();
  await expect(page.locator(".expense-table tbody tr")).toHaveCount(1);

  await page.getByRole("textbox", { name: "Search expenses" }).fill("");
  await page.getByLabel("Filter department").selectOption("Marketing");
  await page.getByLabel("Filter category").selectOption("Travel");
  await page.getByLabel("Filter status").selectOption("Approved");
  await expect(page.locator(".expense-table tbody tr")).toHaveCount(1);
  await expect(page.getByRole("row").filter({ hasText: "EXP-2046" })).toBeVisible();

  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.locator(".expense-table tbody tr")).toHaveCount(6);
});

test("exports the filtered expense register with a UTF-8 BOM", async ({ page }) => {
  await page.getByLabel("Filter department").selectOption("Engineering");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export CSV" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("wolverine-illustrative-expenses.csv");
  const filePath = await download.path();
  expect(filePath).not.toBeNull();
  const csv = await readFile(filePath!, "utf8");
  expect(csv.startsWith("\uFEFF")).toBeTruthy();
  expect(csv).toContain("Cloudflare");
  expect(csv).not.toContain("Delta Air Lines");
});

test("adds a new expense with a unique ID and an honest missing-receipt state", async ({ page }) => {
  await page.getByRole("button", { name: "Submit expense" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.getByLabel("Merchant").fill("Example Cloud Service");
  await page.getByLabel("Amount (USD)").fill("249.50");
  await page.getByLabel("Description").fill("Monthly infrastructure service");
  await page.getByRole("button", { name: "Add claim to preview" }).click();

  await expect(page.getByRole("status")).toContainText("added to this browser preview queue");
  const row = page.getByRole("row").filter({ hasText: "Example Cloud Service" });
  await expect(row).toContainText("EXP-2049");
  await expect(row).toContainText("Missing");
  await expect(row).toContainText("Pending");
});

test("a locally selected receipt is never represented as an uploaded attachment", async ({ page }) => {
  await page.getByRole("button", { name: "Submit expense" }).click();
  await page.getByLabel("Merchant").fill("Receipt Example");
  await page.getByLabel("Amount (USD)").fill("120.00");
  await page.getByLabel("Description").fill("Travel booking for customer visit");
  await page.getByLabel("Receipt selection (not uploaded)").setInputFiles({
    name: "receipt.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("preview-only"),
  });
  await expect(page.getByText(/Selected locally: receipt.pdf/)).toBeVisible();
  await page.getByRole("button", { name: "Add claim to preview" }).click();

  const row = page.getByRole("row").filter({ hasText: "Receipt Example" });
  await expect(row).toContainText("Not uploaded");
  await page.getByRole("button", { name: "Review EXP-2049" }).click();
  await expect(page.getByRole("dialog")).toContainText("selected locally but has not been uploaded");
});

test("expense review dialog opens accessibly, closes with Escape, and restores focus", async ({ page }) => {
  const review = page.getByRole("button", { name: "Review EXP-2044" });
  await review.click();
  await expect(page.getByRole("dialog")).toContainText("Cloudflare");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(review).toBeFocused();
});

test("review status actions update only the local preview", async ({ page }) => {
  await page.getByRole("button", { name: "Review EXP-2048" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Mark approved" }).click();
  await expect(page.getByRole("status")).toContainText("local preview only");
  await expect(page.getByRole("row").filter({ hasText: "EXP-2048" })).toContainText("Approved");
});

test("submit dialog supports Escape and rejects an invalid amount", async ({ page }) => {
  await page.getByRole("button", { name: "Submit expense" }).click();
  await page.getByLabel("Merchant").fill("Invalid Amount Test");
  await page.getByLabel("Amount (USD)").fill("0");
  await page.getByLabel("Description").fill("This should not be accepted");
  await page.getByRole("button", { name: "Add claim to preview" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByText("Invalid Amount Test")).toHaveCount(0);
});

test("expense workspace has no document-level horizontal overflow at supported widths", async ({ page }) => {
  for (const width of [320, 375, 768, 1024, 1280, 1600]) {
    await page.setViewportSize({ width, height: 900 });
    const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(documentWidth, `document overflow at viewport width ${width}px`).toBeLessThanOrEqual(width);
  }
});
