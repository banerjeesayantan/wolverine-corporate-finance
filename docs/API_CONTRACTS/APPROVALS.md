# Approvals — future frontend/API contract

**Status:** Proposed frontend integration contract; not connected to a backend.  
**Frontend route:** `/approvals`  
**TypeScript source:** `lib/contracts/approvals.ts`

## Read endpoints

- `GET /api/v1/organizations/{organizationId}/approvals`
  - Query: `q`, `status`, `type`, `priority`, `departmentId`, `assignedToMe`, `cursor`, `limit`, `sort`.
  - Response: `ApprovalListResponse`.
  - Summary counts and pending value must be computed over the authorized organization scope, not only the currently visible page.
- `GET /api/v1/organizations/{organizationId}/approvals/{approvalId}`
  - Returns the authorized request, related resource reference, review checklist, policy flags, current version, and decision history visible to the caller.

## Decision endpoint

- `POST /api/v1/organizations/{organizationId}/approvals/{approvalId}/decision`
  - Request: `ApprovalDecisionRequest`.
  - Supported decisions: approve, reject, request changes.
  - Require authenticated reviewer identity, server-side role/assignment checks, current resource version, reason policy, and idempotency.
  - Response: `ApprovalDecisionResponse`, including the authoritative updated record and immutable audit-event reference.
  - A decision must not imply that an expense was paid or reimbursed. Payment is a separate integration and workflow.

## Data and workflow invariants

1. The server is authoritative for the reviewer's identity, permissions, approval routing, separation of duties, policy evaluation, and decision result.
2. A client-supplied organization ID is a selector, not authorization. Every request must be scoped and authorized server-side.
3. The queue summary must not be derived from a filtered/paginated subset.
4. Review flags are evidence for human review, not automatic rejection unless a server policy explicitly blocks the decision.
5. Stale versions return a conflict; preserve the reviewer's entered note and offer a safe refresh/reconciliation path.
6. A successful decision must return the persisted record and audit event. The UI must not show success before the service confirms it.
7. Retrying an identical decision with the same idempotency key must not create duplicate decisions or audit events.
8. Do not trust the client to decide whether the current user may approve their own request.

## Required UI states

- Loading: queue and summary skeletons; do not retain another organization's data.
- Empty: no approval requests; explain why the queue is empty and provide valid navigation.
- Filter-empty: show no matches and a clear-filters action.
- Error: preserve query/filter state and expose retry only for retryable errors.
- Unauthenticated/forbidden: explain access limitation without exposing request details.
- Conflict: retain the reviewer's note and show that the record changed.
- Pending decision: disable repeated submissions and announce progress.
- Success: render the authoritative returned status, reviewer, timestamp, and audit reference.
- Offline/disconnected preview: explicitly label local-only behavior; never imply an approval was recorded.

## Current implementation boundary

The current Approvals page uses illustrative records and browser-session preview state. Search, filters, review details, approve/reject actions, and continuity with the Expenses preview are not persisted. No approval API, role enforcement, routing engine, audit log, payment, or reimbursement integration is connected.
