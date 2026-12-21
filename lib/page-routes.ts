export const PAGE_ROUTES = {
  Overview: "/",
  Budgets: "/budgets",
  Expenses: "/expenses",
  Approvals: "/approvals",
  Notifications: "/notifications",
  "AI Personal Assistant": "/ai-assistant",
  "Reports & Analytics": "/reports",
  "Financial Insights": "/insights",
  Departments: "/departments",
  "Team & Access": "/team",
  "Project Budgets": "/projects",
  "Vendor Management": "/vendors",
  Settings: "/settings",
} as const;

export type DashboardPage = keyof typeof PAGE_ROUTES;

const PAGE_BY_PATH = Object.fromEntries(
  Object.entries(PAGE_ROUTES).map(([page, path]) => [path, page]),
) as Record<string, DashboardPage>;

export function getPageFromPath(pathname: string): DashboardPage | null {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PAGE_BY_PATH[normalized] ?? null;
}

export function getPathForPage(page: string): string {
  return PAGE_ROUTES[page as DashboardPage] ?? PAGE_ROUTES.Overview;
}
