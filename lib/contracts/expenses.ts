export type ExpenseStatus =
  | "pending"
  | "in_review"
  | "approved"
  | "rejected"
  | "flagged";

export type ExpenseReceiptState =
  | "missing"
  | "pending_upload"
  | "available"
  | "rejected";

export interface ExpenseRecord {
  id: string;
  organizationId: string;
  employeeId: string;
  departmentId: string;
  merchant: string;
  category: string;
  businessPurpose: string;
  expenseDate: string;
  currency: string;
  amountMinor: number;
  status: ExpenseStatus;
  receipt: {
    state: ExpenseReceiptState;
    fileId: string | null;
    fileName: string | null;
    contentType: string | null;
    sizeBytes: number | null;
  };
  policyFlags: Array<{
    code: string;
    severity: "info" | "warning" | "blocking";
    message: string;
  }>;
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseListResponse {
  data: ExpenseRecord[];
  page: {
    nextCursor: string | null;
    total: number;
  };
  summary: {
    submittedMinor: number;
    pendingCount: number;
    approvedCount: number;
    flaggedCount: number;
  };
  meta: {
    currency: string;
    asOf: string;
  };
}

export interface CreateExpenseRequest {
  employeeId: string;
  departmentId: string;
  merchant: string;
  category: string;
  businessPurpose: string;
  expenseDate: string;
  currency: string;
  amountMinor: number;
}

export interface ExpenseReviewRequest {
  decision: "approve" | "reject" | "request_changes";
  reason: string;
  version: number;
}
