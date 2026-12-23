import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";

const responsiveRoutes = [
  "/", "/budgets", "/expenses", "/approvals", "/notifications",
  "/ai-assistant", "/reports", "/insights", "/departments", "/team",
  "/projects", "/vendors", "/settings",
];

test("all product cards and charts remain inside their bounds across routes and viewports", async ({ page }) => {
  for (const width of [320, 390, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of responsiveRoutes) {
      await page.goto(route);
      await expect(page.locator(".page-content")).toBeVisible();
      const overflow = await page.evaluate(() => {
        const documentOverflow = document.documentElement.scrollWidth > window.innerWidth + 1;
        const overflowingCards = Array.from(document.querySelectorAll(
          ".panel, .metric-card, .module-stat, .ai-info-card, .ai-chat-panel"
        )).filter((element) => {
          const style = getComputedStyle(element);
          if (style.display === "none" || style.visibility === "hidden") return false;
          const card = element as HTMLElement;
          return card.scrollWidth > card.clientWidth + 1;
        }).map((element) => ({
          className: (element as HTMLElement).className,
          clientWidth: (element as HTMLElement).clientWidth,
          scrollWidth: (element as HTMLElement).scrollWidth,
        }));
        return { documentOverflow, overflowingCards };
      });
      expect(overflow.documentOverflow, `Document overflow at ${width}px on ${route}`).toBe(false);
      expect(overflow.overflowingCards, `Card overflow at ${width}px on ${route}`).toEqual([]);
    }
  }
});


test("journey 1: budget to department, project, expenses, and back to budget", async ({ page }) => {
  await page.goto("/budgets?budgetId=BUD-2026-02");
  await expect(page.getByRole("heading", { name: "Engineering Platform & Infrastructure" })).toBeVisible();
  await page.getByRole("link", { name: "Open department" }).click();
  await expect(page.getByRole("heading", { name: "Engineering", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Related projects" }).click();
  await expect(page.getByRole("heading", { name: "Project Budgets" })).toBeVisible();
  await expect(page.getByLabel("Filter department")).toHaveValue("Engineering");
  await page.getByRole("button", { name: "Details" }).first().click();
  await expect(page.getByRole("heading", { name: "Cloud Infrastructure Modernization" })).toBeVisible();
  await page.getByRole("link", { name: "Department expenses" }).click();
  await expect(page.getByRole("heading", { name: "Expense Management" })).toBeVisible();
  await expect(page.getByLabel("Filter department")).toHaveValue("Engineering");
  await page.getByRole("link", { name: "Back to previous view" }).click();
  await page.getByRole("link", { name: "Back to previous view" }).click();
  await page.getByRole("link", { name: "Back to previous view" }).click();
  await expect(page).toHaveURL(/\/budgets\?budgetId=BUD-2026-02/);
  await expect(page.getByRole("heading", { name: "Engineering Platform & Infrastructure" })).toBeVisible();
  await page.getByRole("dialog").getByRole("button", { name: "Close details" }).click();
  await expect(page.getByRole("row").filter({ hasText: "BUD-2026-02" })).toBeVisible();
});

test("project detail calculates uncommitted funds after actual and committed costs", async ({ page }) => {
  await page.goto("/projects?projectId=PRJ-2601");
  const detail = page.getByRole("dialog", { name: "Cloud Infrastructure Modernization" });
  await expect(detail).toBeVisible();
  await expect(detail.getByText("Uncommitted balance")).toBeVisible();
  await expect(detail.locator(".module-detail-grid")).toContainText("-$10,800");
  await expect(detail.locator(".module-detail-grid strong.project-overrun")).toContainText("-$10,800");
});

test("budget CSV includes committed costs and calculates uncommitted funds", async ({ page }) => {
  await page.goto("/budgets");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export CSV" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("wolverine-illustrative-budgets.csv");
  const filePath = await download.path();
  expect(filePath).not.toBeNull();
  const csv = await readFile(filePath!, "utf8");
  expect(csv).toContain('"Committed USD","Uncommitted USD"');
  expect(csv).toContain('"BUD-2026-02","Engineering Platform & Infrastructure","Jan – Dec 2026","Engineering","Marcus Chen","820000","639600","42000","138400","Active"');
});

test("journey 2: expense opens its approval, decision returns with the same result", async ({ page }) => {
  await page.goto("/expenses?expenseId=EXP-2048");
  await expect(page.getByRole("heading", { name: "Figma, Inc." })).toBeVisible();
  await page.getByRole("link", { name: "Open approval review" }).click();
  await expect(page.getByRole("heading", { name: "Annual design platform renewal" })).toBeVisible();
  await page.getByRole("button", { name: "Approve request" }).click();
  await expect(page.getByRole("status")).toContainText("browser session preview only");
  await page.getByRole("link", { name: "Back to previous view" }).click();
  const detail = page.getByRole("dialog");
  await expect(detail).toBeVisible();
  await expect(detail.getByText("Approved", { exact: true })).toBeVisible();
  await detail.getByRole("button", { name: "Close review" }).click();
  await expect(page.getByRole("row").filter({ hasText: "EXP-2048" })).toContainText("Approved");
});

test("journey 3: department opens its projects, budget, and related expenses", async ({ page }) => {
  await page.goto("/departments?department=Engineering");
  await expect(page.getByRole("heading", { name: "Engineering", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Related projects" }).click();
  await expect(page.getByRole("heading", { name: "Project Budgets" })).toBeVisible();
  await expect(page.getByLabel("Filter department")).toHaveValue("Engineering");
  await page.getByRole("link", { name: "Back to previous view" }).click();
  await expect(page.getByRole("heading", { name: "Engineering", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "View department budget" }).click();
  await expect(page.getByRole("heading", { name: "Engineering Platform & Infrastructure" })).toBeVisible();
  await page.getByRole("link", { name: "Related expenses" }).click();
  await expect(page.getByLabel("Filter department")).toHaveValue("Engineering");
  await expect(page.locator(".expense-table tbody tr")).toHaveCount(2);
});

test("journey 4: vendor profile exposes contract and spend context and returns to directory", async ({ page }) => {
  await page.goto("/vendors");
  await page.getByRole("button", { name: /Atlas Cloud Services/ }).first().click();
  const profile = page.getByRole("dialog");
  await expect(profile.getByRole("heading", { name: "Atlas Cloud Services" })).toBeVisible();
  await expect(profile.getByText("Active", { exact: true })).toBeVisible();
  await expect(profile.getByText("$184,500")).toBeVisible();
  await profile.getByRole("link", { name: "Review department expense register" }).click();
  await expect(page.getByLabel("Filter department")).toHaveValue("Engineering");
  await page.getByRole("link", { name: "Back to previous view" }).click();
  await expect(page.getByRole("heading", { name: "Supplier directory" })).toBeVisible();
});

test("journey 5: notification opens the referenced approval and returns to inbox", async ({ page }) => {
  await page.goto("/notifications");
  await page.getByRole("button", { name: "Open related workflow" }).first().click();
  await expect(page).toHaveURL(/\/approvals\?/);
  await expect(page.getByRole("heading", { name: "Annual design platform renewal" })).toBeVisible();
  await page.getByRole("link", { name: "Back to previous view" }).click();
  await expect(page.getByRole("heading", { name: "Notifications" })).toBeVisible();
});

test("journey 6: report department drill-through opens matching expense records", async ({ page }) => {
  await page.goto("/reports");
  const engineeringRow = page.getByRole("row").filter({ hasText: "Engineering" });
  await engineeringRow.getByRole("link", { name: "View expenses" }).click();
  await expect(page).toHaveURL(/\/expenses\?/);
  await expect(page.getByLabel("Filter department")).toHaveValue("Engineering");
  await expect(page.locator(".expense-table tbody tr")).toHaveCount(2);
  await page.getByRole("link", { name: "Back to previous view" }).click();
  await expect(page.getByRole("heading", { name: "Reports & Analytics" })).toBeVisible();
});

test("journey 7: team member opens role and access context and returns to directory", async ({ page }) => {
  await page.goto("/team");
  await page.getByRole("button", { name: "View access details" }).nth(1).click();
  const detail = page.getByRole("dialog");
  await expect(detail.getByRole("heading", { name: "Marcus Chen" })).toBeVisible();
  await expect(detail.getByText("Admin", { exact: true })).toBeVisible();
  await expect(detail.getByText("Workspace administration", { exact: true })).toBeVisible();
  await detail.getByRole("button", { name: "Return to team directory" }).click();
  await expect(page.getByRole("heading", { name: "Member directory" })).toBeVisible();
});

test("journey 8: settings save and cancel return to the previous view", async ({ page }) => {
  await page.goto("/settings?returnTo=%2Fbudgets%3Fdepartment%3DEngineering");
  await page.getByLabel("Organization name").fill("Northstar Labs Preview");
  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.locator(".settings-save-note")).toContainText("browser session preview only");
  await expect(page.locator(".settings-save-note")).toHaveAttribute("role", "status");
  await page.getByRole("button", { name: "Return to previous view" }).click();
  await expect(page).toHaveURL(/\/budgets\?department=Engineering/);
  await expect(page.getByLabel("Filter by department")).toHaveValue("Engineering");

  await page.goto("/settings?returnTo=%2Fbudgets%3Fdepartment%3DProduct");
  await page.getByLabel("Organization name").fill("Discard this preview edit");
  await page.getByRole("button", { name: "Cancel changes" }).click();
  await expect(page).toHaveURL(/\/budgets\?department=Product/);
  await expect(page.getByLabel("Filter by department")).toHaveValue("Product");
});
test("settings save and cancel controls track unsaved edits accurately", async ({ page }) => {
  await page.goto("/settings");
  const save = page.getByRole("button", { name: "No changes" });
  const cancel = page.getByRole("button", { name: "Cancel changes" });
  await expect(save).toBeDisabled();
  await expect(cancel).toBeDisabled();

  await page.getByLabel("Organization name").fill("Northstar Labs Updated");
  await expect(page.getByRole("button", { name: "Save changes" })).toBeEnabled();
  await expect(cancel).toBeEnabled();
  await expect(page.locator(".settings-save-note")).toContainText("unsaved changes");

  await page.getByRole("button", { name: "Save changes" }).click();
  await expect(page.locator(".settings-page .page-heading .heading-actions button.button-primary")).toBeDisabled();
  await expect(cancel).toBeDisabled();
  await expect(page.locator(".settings-save-note")).toContainText("browser session preview only");

  await page.getByLabel("Organization name").fill("Northstar Labs Edited Again");
  await expect(page.getByRole("button", { name: "Save changes" })).toBeEnabled();
  await expect(page.locator(".settings-save-note")).toContainText("unsaved changes");
  await cancel.click();
  await expect(page.getByLabel("Organization name")).toHaveValue("Northstar Labs Updated");
  await expect(page.locator(".settings-page .page-heading .heading-actions button.button-primary")).toBeDisabled();
});

test("AI assistant announces new replies through an accessible conversation log", async ({ page }) => {
  await page.goto("/ai-assistant");
  await page.getByRole("button", { name: "Summarize our budget position" }).click();
  const conversation = page.getByRole("log", { name: "Conversation messages" });
  await expect(conversation).toContainText("Summarize our budget position");
  await expect(conversation).toContainText("Engineering has the largest allocation");
});

test("organization switcher restores keyboard focus after Escape and selection", async ({ page }) => {
  await page.goto("/");
  const trigger = page.locator(".top-org-switch");
  await trigger.click();
  await expect(page.getByRole("group", { name: "Organizations" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("group", { name: "Organizations" })).toHaveCount(0);
  await expect(trigger).toBeFocused();

  await trigger.click();
  const options = page.locator(".org-switcher-menu .org-option");
  await expect(options).toHaveCount(3);
  const nextOrganization = await options.nth(1).locator("strong").textContent();
  await options.nth(1).click();
  await expect(trigger).toBeFocused();
  await expect(trigger).toContainText(nextOrganization ?? "");
});

test("department detail and create surfaces expose labelled modal dialogs", async ({ page }) => {
  await page.goto("/departments");
  await page.getByRole("button", { name: "View details" }).first().click();
  await expect(page.getByRole("dialog", { name: "Engineering" })).toBeVisible();
  await page.getByRole("button", { name: "Close details" }).click();
  await page.getByRole("button", { name: "Add department" }).click();
  await expect(page.getByRole("dialog", { name: "Add department" })).toBeVisible();
});

test("team invitation surface exposes a labelled modal dialog", async ({ page }) => {
  await page.goto("/team");
  await page.getByRole("button", { name: "Invite member" }).click();
  await expect(page.getByRole("dialog", { name: "Invite a team member" })).toBeVisible();
});

test("approval review surface exposes a labelled modal dialog", async ({ page }) => {
  await page.goto("/approvals");
  await page.locator(".approval-table tbody tr").filter({ hasText: "Annual design platform renewal" }).getByRole("button", { name: "Review" }).click();
  await expect(page.getByRole("dialog", { name: "Annual design platform renewal" })).toBeVisible();
});

test("project create and detail surfaces expose labelled modal dialogs", async ({ page }) => {
  await page.goto("/projects");
  await page.getByRole("button", { name: "New project budget" }).click();
  await expect(page.getByRole("dialog", { name: "Create project budget" })).toBeVisible();
  await page.getByRole("button", { name: "Cancel" }).click();
  await page.getByRole("button", { name: "Details" }).first().click();
  await expect(page.getByRole("dialog", { name: "Cloud Infrastructure Modernization" })).toBeVisible();
});
test("deep settings sections survive direct links and browser history", async ({ page }) => {
  await page.goto("/settings?section=security");
  await expect(page.getByRole("heading", { name: "Security & access" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Settings sections" }).getByRole("button", { name: "Security" })).toHaveAttribute("aria-current", "page");

  await page.getByRole("navigation", { name: "Settings sections" }).getByRole("button", { name: "General" }).click();
  await expect(page.getByLabel("Organization name")).toBeVisible();
  await expect(page.locator(".settings-panel .settings-readonly span").filter({ hasText: /^Workspace ID$/ })).toBeVisible();
  await expect(page.getByLabel("Reporting currency")).toHaveCount(0);

  await page.getByRole("navigation", { name: "Settings sections" }).getByRole("button", { name: "Preferences" }).click();
  await expect(page).toHaveURL(/section=preferences/);
  await expect(page.getByRole("heading", { name: "Workspace preferences" })).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL(/section=general/);
  await expect(page.getByRole("heading", { name: "Organization profile" })).toBeVisible();
  await expect(page.getByLabel("Organization name")).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL(/section=security/);
  await expect(page.getByRole("heading", { name: "Security & access" })).toBeVisible();
});