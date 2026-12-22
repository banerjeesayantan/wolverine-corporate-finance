# Budgets — future frontend/API contract

**Scope:** frontend contract only. No API route, database, authentication, approval engine, or persistence is implemented in this phase.

## Resource model

```ts
type BudgetStatus = "draft" | "pending_approval" | "active" | "rejected" | "archived";

type Budget = {
  id: string;
  organizationId: string;
  name: string;
  departmentId: string;
  ownerUserId: string;
  fiscalPeriod: { startDate: string; endDate: string; label: string };
  currency: string; // ISO 4217, e.g. USD
  allocatedAmountMinor: number; // integer minor units; never floating-point currency
  actualSpendMinor: number;
  committedAmountMinor: number;
  forecastAmountMinor: number;
  status: BudgetStatus;
  version: number; // optimistic concurrency
  createdAt: string;
  updatedAt: string;
};
```

## Read endpoints

- `GET /api/v1/organizations/{organizationId}/budgets`
  - Query: `q`, `departmentId`, `status`, `periodStart`, `periodEnd`, `cursor`, `limit`, `sort`.
  - Response: `{ data: Budget[], page: { nextCursor: string | null, total: number }, summary: { allocatedMinor: number, actualSpendMinor: number, committedMinor: number, availableMinor: number, activeCount: number, draftCount: number }, meta: { currency: string, asOf: string } }`.
- `GET /api/v1/organizations/{organizationId}/budgets/{budgetId}`
  - Response: `{ data: Budget }`.

## Mutations

- `POST /api/v1/organizations/{organizationId}/budgets`
  - Request: `{ name, departmentId, ownerUserId, fiscalPeriod, currency, allocatedAmountMinor }`.
  - Creates a draft only. Response must return the authoritative created resource.
  - Require an idempotency key; reject duplicate names only according to the server's organization/period policy.
- `PATCH /api/v1/organizations/{organizationId}/budgets/{budgetId}`
  - Request includes `version` and editable draft fields. Server returns conflict on stale version.
- `POST /api/v1/organizations/{organizationId}/budget-reallocations`
  - Request: `{ sourceBudgetId, destinationBudgetId, amountMinor, currency, reason, sourceVersion, destinationVersion }`.
  - Creates a proposed transfer only; the server must validate organization scope, distinct budgets, uncommitted balance, currency match, budget versions, and caller permission.
  - Response: `{ data: { id, status: "pending_approval", ... }, auditEventId }`. A successful request must create an immutable audit event and enter the configured approval workflow; funds must not move before approval.
- `GET /api/v1/organizations/{organizationId}/budget-reallocations`
  - Query: `status`, `sourceBudgetId`, `destinationBudgetId`, `cursor`, `limit`.
  - Returns organization-scoped proposal history with actor, timestamps, decision, reason, and audit-event reference.
- `POST /api/v1/organizations/{organizationId}/budgets/{budgetId}/submit`
  - Explicitly submits a draft into the approval workflow; this UI preview does not perform this action.

## Financial rules

- Organization roll-up records are summaries, not department allocations. Never add a roll-up to its component department budgets.
- Only approved/active budgets contribute to approved allocation totals. Draft and pending-approval amounts are displayed separately.
- Available amount is `allocated - actualSpend - committed`. The API must define which commitment states reserve funds and return the authoritative committed amount. The frontend preview displays illustrative committed spend and uncommitted balance separately.
- Currency amounts use integer minor units and a declared currency. Do not sum across currencies without an explicit conversion snapshot.
- The server is authoritative for organization scope, permissions, approvals, versioning, and audit history. Reallocation proposals require a server-side approval decision and immutable audit event before any allocation mutation is applied.

## UI states

- Loading: skeletons for summary, allocation rows, and register.
- Empty: no budgets; explain how to create the first draft.
- Filter-empty: no matching rows with a clear-filters action.
- Error: retry read without discarding form draft state.
- Permission denied: hide/disable mutation affordances with an explicit explanation.
- Conflict: preserve entered changes and ask the user to reload or reconcile.
- Offline/disconnected: label the local preview; never imply that a draft was saved.

## Current implementation boundary

The current page uses illustrative fixtures and in-memory state. Create draft, filter, detail, CSV export, and reallocation-proposal interactions are local preview behavior only. Reallocation proposals are validated against the source department's uncommitted balance but do not move funds, submit for approval, or create audit events. A refresh resets the changes. No organization-specific financial isolation or live finance integration is claimed.
