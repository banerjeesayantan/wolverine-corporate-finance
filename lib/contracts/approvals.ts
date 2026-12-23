/**
 * Frontend contract for the Approvals workspace.
 *
 * This describes the future API boundary only. No endpoint, authorization
 * policy, persistence, audit log, or approval engine is implemented here.
 */

export type ApprovalStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "changes_requested"
  | "cancelled";

export type ApprovalRequestType =
  | "expense"
  | "budget_request"
  | "budget_reallocation";

export type ApprovalPriority = "normal" | "high" | "urgent";

export type ApprovalFlagSeverity = "info" | "warning" | "blocking";

export interface ApprovalMoney {
  amountMinor: number;
  currency: string;
}

export interface ApprovalActor {
  userId: string;
  displayName: string;
  email?: string;
}

export interface ApprovalReviewFlag {
  code: string;
  severity: ApprovalFlagSeverity;
  message: string;
  source: "policy" | "receipt" | "budget" | "workflow";
}

export interface ApprovalChecklistItem {
  code: string;
  label: string;
  status: "passed" | "attention" | "not_applicable";
  detail?: string;
}

export interface ApprovalRecord {
  id: string;
  organizationId: string;
  type: ApprovalRequestType;
  title: string;
  requester: ApprovalActor;
  departmentId: string;
  departmentName: string;
  assignedReviewer: ApprovalActor | null;
  amount: ApprovalMoney;
  businessPurpose: string;
  submittedAt: string;
  status: ApprovalStatus;
  priority: ApprovalPriority;
  flags: ApprovalReviewFlag[];
  checklist: ApprovalChecklistItem[];
  relatedResource: {
    type: "expense" | "budget" | "budget_reallocation";
    id: string;
  };
  version: number;
  createdAt: string;
  updatedAt: string;
}

export interface ApprovalListQuery {
  q?: string;
  status?: ApprovalStatus | "all";
  type?: ApprovalRequestType | "all";
  priority?: ApprovalPriority | "all";
  departmentId?: string;
  assignedToMe?: boolean;
  cursor?: string;
  limit?: number;
  sort?: "submittedAt:asc" | "submittedAt:desc" | "amount:asc" | "amount:desc";
}

export interface ApprovalListResponse {
  data: ApprovalRecord[];
  page: {
    nextCursor: string | null;
    total: number;
  };
  summary: {
    pendingCount: number;
    pendingAmount: ApprovalMoney;
    approvedCount: number;
    flaggedPendingCount: number;
  };
  meta: {
    generatedAt: string;
  };
}

export interface ApprovalDecisionRequest {
  decision: "approve" | "reject" | "request_changes";
  reason: string;
  expectedVersion: number;
  idempotencyKey: string;
}

export interface ApprovalDecisionResponse {
  data: ApprovalRecord;
  auditEventId: string;
  decidedAt: string;
}

export interface ApprovalApiError {
  code:
    | "UNAUTHENTICATED"
    | "FORBIDDEN"
    | "NOT_FOUND"
    | "VERSION_CONFLICT"
    | "INVALID_DECISION"
    | "POLICY_BLOCKED"
    | "RATE_LIMITED"
    | "SERVICE_UNAVAILABLE";
  message: string;
  requestId?: string;
}
