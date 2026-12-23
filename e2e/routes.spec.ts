import { expect, test } from "@playwright/test";

const productRoutes = [
  { name: "Overview", path: "/" },
  { name: "Budgets", path: "/budgets" },
  { name: "Expenses", path: "/expenses" },
  { name: "Approvals", path: "/approvals" },
  { name: "Notifications", path: "/notifications" },
  { name: "AI Personal Assistant", path: "/ai-assistant" },
  { name: "Reports & Analytics", path: "/reports" },
  { name: "Financial Insights", path: "/insights" },
  { name: "Departments", path: "/departments" },
  { name: "Team & Access", path: "/team" },
  { name: "Project Budgets", path: "/projects" },
  { name: "Vendor Management", path: "/vendors" },
  { name: "Settings", path: "/settings" },
];

const adminRoutes = new Set(["Departments", "Team & Access", "Project Budgets", "Vendor Management", "Settings"]);

test("all 13 product routes load directly and survive a browser refresh", async ({ page }) => {
  for (const route of productRoutes) {
    await test.step(route.name + " (" + route.path + ")", async () => {
      await page.goto(route.path);
      await expect(page).toHaveURL(new RegExp(route.path === "/" ? "/$" : route.path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "/?$"));
      await expect(page.getByRole("heading").first()).toBeVisible();
      await expect(page.getByRole("main")).toBeVisible();
      await page.reload();
      await expect(page.getByRole("heading").first()).toBeVisible();
      await expect(page.getByRole("main")).toBeVisible();
    });
  }
});

test("an unknown product route renders the not-found recovery page", async ({ page }) => {
  await page.goto("/this-route-does-not-exist");
  await expect(page.getByRole("heading", { name: /This page isn’t available/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /overview|home|dashboard/i })).toBeVisible();
});

test("navigation to every product area supports browser Back and Forward", async ({ page }) => {
  for (const route of productRoutes.filter((item) => item.path !== "/")) {
    await test.step(route.name, async () => {
      await page.goto("/");
      if (adminRoutes.has(route.name)) {
        await page.getByRole("button", { name: /Sayantan Banerjee.*Workspace admin/ }).click();
      }
      await page.getByRole("link", { name: route.name, exact: true }).first().click();
      await expect(page).toHaveURL(new RegExp(route.path + "/?$"));
      await page.goBack();
      await expect(page).toHaveURL(/\/$/);
      await expect(page.locator(".page-heading h1")).toContainText(/Sayantan/);
      await page.goForward();
      await expect(page).toHaveURL(new RegExp(route.path + "/?$"));
      await expect(page.getByRole("main")).toBeVisible();
    });
  }
});

test("all product routes avoid document-level horizontal overflow across required viewport widths", async ({ page }) => {
  const viewportWidths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1600];
  for (const route of productRoutes) {
    await test.step(route.name, async () => {
      await page.goto(route.path);
      for (const width of viewportWidths) {
        await page.setViewportSize({ width, height: 900 });
        const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(documentWidth, route.name + " has document overflow at viewport width " + width + "px").toBeLessThanOrEqual(width);
      }
    });
  }
});

test("account menu explains unavailable profile actions and keeps them disabled", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Sayantan Banerjee.*Workspace admin/ }).click();
  const menu = page.getByRole("menu");
  await expect(menu.getByRole("menuitem", { name: "Personal account" })).toBeDisabled();
  await expect(menu.getByRole("menuitem", { name: "Manage account" })).toBeDisabled();
  await expect(menu).toContainText("authentication integration is connected");
});
