export interface OverviewRequestQuery {
  expenseStatus?: "all" | "pending" | "approved" | "rejected" | "flagged" | "in_review";
  recentExpenseLimit?: number;
}

export interface MoneyAmount {
  amountMinor: number;
  currency: string;
}

export interface OverviewResponse {
  organizationId: string;
  generatedAt: string;
  period: { label: string; startsAt: string; endsAt: string };
  summary: {
    totalBudget: MoneyAmount;
    totalSpent: MoneyAmount;
    remainingBudget: MoneyAmount;
    utilizationPercent: number;
    pendingApprovalCount: number;
  };
  departments: Array<{
    departmentId: string;
    name: string;
    allocatedBudget: MoneyAmount;
    spentAmount: MoneyAmount;
    utilizationPercent: number;
  }>;
  recentExpenses: Array<{
    expenseId: string;
    employee: { userId: string; displayName: string };
    department: { departmentId: string; name: string };
    category: string;
    submittedAt: string;
    amount: MoneyAmount;
    status: string;
  }>;
}
