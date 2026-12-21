/**
 * Future backend contract for the Overview page.
 *
 * This file defines the frontend integration boundary only. It does not
 * implement transport, persistence, authorization, or an API route.
 */

export type OverviewExpenseStatus =
  | "pending"
  | "approved"
  | "in_review"
  | "rejected"
  | "flagged";

export type OverviewExpenseStatusFilter = "all" | OverviewExpenseStatus;

export interface MoneyAmount {
  /** Integer minor units to avoid floating-point currency calculations. */
  amountMinor: number;
  /** ISO 4217 currency code, e.g. USD. */
  currency: string;
}

export interface OverviewSummary {
  totalBudget: MoneyAmount;
  totalSpent: MoneyAmount;
  remainingBudget: MoneyAmount;
  utilizationPercent: number;
  pendingApprovalCount: number;
}

export interface DepartmentBudgetUtilization {
  departmentId: string;
  name: string;
  allocatedBudget: MoneyAmount;
  spentAmount: MoneyAmount;
  utilizationPercent: number;
}

export interface OverviewRecentExpense {
  expenseId: string;
  employee: {
    userId: string;
    displayName: string;
  };
  department: {
    departmentId: string;
    name: string;
  };
  category: string;
  submittedAt: string;
  amount: MoneyAmount;
  status: OverviewExpenseStatus;
}

export interface OverviewResponse {
  organizationId: string;
  generatedAt: string;
  period: {
    label: string;
    startsAt: string;
    endsAt: string;
  };
  summary: OverviewSummary;
  departments: DepartmentBudgetUtilization[];
  recentExpenses: OverviewRecentExpense[];
}

export interface OverviewRequestQuery {
  expenseStatus?: OverviewExpenseStatusFilter;
  recentExpenseLimit?: number;
}
