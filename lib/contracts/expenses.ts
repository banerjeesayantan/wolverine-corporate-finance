export type ExpenseStatus = "pending" | "in_review" | "approved" | "rejected" | "flagged";

export interface DepartmentRecord {
  id: string;
  organizationId: string;
  name: string;
  budgetMinor: number;
}

export interface CreateExpenseRequest {
  departmentId: string;
  merchant: string;
  category: string;
  businessPurpose: string;
  expenseDate: string;
  amountMinor: number;
  employeeId?: string;
  currency?: string;
}

export interface ExpenseReviewRequest {
  decision: "approve" | "reject" | "request_changes";
  reason: string;
  version?: number;
  expectedVersion?: number;
  idempotencyKey?: string;
}

export interface ExpenseRecord {
  id: string;
  organizationId: string;
  departmentId: string;
  employeeId: string;
  merchant: string;
  category: string;
  businessPurpose: string;
  expenseDate: string;
  currency: string;
  amountMinor: number;
  status: ExpenseStatus;
  version: number;
  createdAt: string;
  updatedAt: string;
  receipt: {
    state: "missing" | "uploaded" | "processing" | "ready" | "failed";
    fileId: string | null;
    fileName: string | null;
    contentType: string | null;
    sizeBytes: number | null;
  };
  policyFlags: string[];
}

export interface ExpenseListResponse {
  data: ExpenseRecord[];
  page: { nextCursor: string | null; total: number };
  meta: { currency: string; asOf: string };
  summary: {
    submittedMinor: number;
    pendingCount: number;
    approvedCount: number;
    flaggedCount: number;
  };
}
