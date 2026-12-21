# Expenses — future frontend/API contract

**Scope:** frontend integration contract only. No API route, database, authentication, file storage, payment, or reimbursement service is implemented in this phase.

## Resource and money model

The canonical TypeScript shapes are in `lib/contracts/expenses.ts`.

- Every expense belongs to one organization, employee, and department.
- Amounts are integer minor currency units with an ISO 4217 currency code. Do not use floating-point amounts as an API contract or aggregate across currencies without an explicit conversion snapshot.
- Status is one of pending, in review, approved, rejected, or flagged.
- Receipt state distinguishes missing, pending upload, available, and rejected. A filename selected in the browser is **not** an uploaded receipt and must never be represented as available.
- Policy flags are structured server results with stable codes and severity. The browser preview's $2,500 threshold and duplicate heuristic are illustrative only.
- Mutations use a resource version for optimistic concurrency and an idempotency key for create/review operations.

## Proposed endpoints

- `GET /api/v1/organizations/{organizationId}/expenses`
  - Query: `q`, `departmentId`, `status`, `category`, `dateFrom`, `dateTo`, `cursor`, `limit`, `sort`.
  - Response: `ExpenseListResponse` with filtered records, pagination, and organization-scoped summary.
- `GET /api/v1/organizations/{organizationId}/expenses/{expenseId}`
  - Returns one authorized expense and its policy/receipt metadata.
- `POST /api/v1/organizations/{organizationId}/expenses`
  - Creates a pending claim from `CreateExpenseRequest`; requires an idempotency key and server-side validation.
- `POST /api/v1/organizations/{organizationId}/expenses/{expenseId}/receipt-upload`
  - Initiates an authorized upload and returns a short-lived upload target plus a receipt-upload ID. The client must complete the upload and confirm it before the receipt state becomes available.
- `POST /api/v1/organizations/{organizationId}/expenses/{expenseId}/review`
  - Accepts `ExpenseReviewRequest`; server checks reviewer permission, policy, current version, and audit requirements before changing status.

## Frontend behavior and invariants

1. Search covers expense ID, employee, merchant, description, department, category, and status.
2. Department, status, and category filters compose; clear-filters restores the full register.
3. CSV export includes only the currently visible filtered records and safely escapes every field.
4. The detail dialog must expose a name, modal semantics, Escape dismissal, and focus restoration.
5. Missing or locally selected-but-not-uploaded receipts remain visibly distinct. The preview never uploads or persists a selected file.
6. A local status change is labeled as preview-only and must not imply payment or reimbursement.
7. Summary totals are derived from the complete organization dataset, not the filtered table.
8. The backend is authoritative for organization membership, employee identity, review permissions, policy evaluation, receipt storage, idempotency, concurrency, and audit history.

## Required UI states

- Loading: skeleton summary and register; avoid stale organization figures.
- Empty: no claims yet, with an explanation of how a claim is created.
- Filter-empty: show no-match copy and a clear-filters action.
- Error: preserve current filters and form state; expose a retry action for retryable failures.
- Permission denied: explain unavailable review or submission actions.
- Conflict: preserve the reviewer's entered reason and ask them to refresh the record.
- Receipt upload pending/failed: show upload progress or retry; never mark the receipt available until the server confirms it.
- Disconnected preview: clearly label all local-only behavior and reset semantics.

## Current implementation boundary

The current Expenses page uses illustrative fixtures and browser-memory state. Search, filters, CSV export, submit-claim preview, detail review, and local status actions do not persist. Receipt file selection is not uploaded or stored. No backend endpoint, database, authentication, organization isolation, receipt storage, approval workflow, payment, or reimbursement is connected.
