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

test("all 13 product routes load directly and survive a browser refresh", async ({ page }) => {
  for (const route of productRoutes) {
    await test.step(route.name + " (" + route.path + ")", async () => {
      await page.goto(route.path);
      await expect(page).toHaveURL(new RegExp(route.path === "/" ? "/$" : route.path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "/?$"));
      await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
      await expect(page.getByRole("main")).toBeVisible();

      await page.reload();
      await expect(page.getByRole("heading", { level: 1 }).first()).toBeVisible();
      await expect(page.getByRole("main")).toBeVisible();
    });
  }
});

test("an unknown product route renders the not-found recovery page", async ({ page }) => {
  await page.goto("/this-route-does-not-exist");
  await expect(page.getByRole("heading", { name: /not found|page not found|404/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /overview|home|dashboard/i })).toBeVisible();
});
