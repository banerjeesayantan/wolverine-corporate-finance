import type { MoneyAmount } from "./overview";

export type ApprovalStatus = "pending" | "approved" | "rejected" | "changes_requested";

export interface ApprovalDecisionRequest {
  decision: "approve" | "reject" | "request_changes";
  reason: string;
  version?: number;
  expectedVersion?: number;
  idempotencyKey?: string;
}

export interface ApprovalRecord {
  id: string;
  organizationId: string;
  type: "expense";
  title: string;
  requester: { userId: string; displayName: string };
  departmentId: string;
  departmentName: string;
  assignedReviewer: string | null;
  amount: MoneyAmount;
  businessPurpose: string;
  submittedAt: string;
  status: ApprovalStatus;
  priority: "low" | "normal" | "high" | "urgent";
  flags: string[];
  checklist: string[];
  relatedResource: { type: "expense"; id: string };
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface ApprovalListResponse {
  data: ApprovalRecord[];
  page: { nextCursor: string | null; total: number };
  meta: { generatedAt: string };
  summary: {
    pendingCount: number;
    pendingAmount: MoneyAmount;
    approvedCount: number;
    flaggedPendingCount: number;
  };
}

export interface ApprovalDecisionResponse {
  data: ApprovalRecord;
  auditEventId: string;
  decidedAt: string;
}
