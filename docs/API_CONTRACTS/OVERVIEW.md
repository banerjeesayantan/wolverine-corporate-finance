# Overview API contract (frontend integration boundary)

**Status:** Proposed contract; not connected to a backend.  
**Frontend route:** `/`  
**Owner:** Overview page  
**Organization context:** Required. The future authenticated session/membership must determine which organization the caller may access. A client-supplied organization ID is a selector, not authorization.

## Read endpoint

```http
GET /api/v1/organizations/{organizationId}/overview
```

### Query parameters

| Parameter | Type | Default | Meaning |
|---|---|---:|---|
| `expenseStatus` | `all` | `pending` | `approved` | `in_review` | `rejected` | `flagged` | `all` | Status filter for the recent-expense table |
| `recentExpenseLimit` | integer, 1–50 | 5 | Maximum recent expense rows |

The annual summary and department utilization are independent of the recent-expense table filter. Filtering recent expenses must not change organization totals or pending approval counts.

### Response

The canonical TypeScript shape is `OverviewResponse` in `lib/contracts/overview.ts`.

- `summary.totalBudget`, `summary.totalSpent`, and `summary.remainingBudget` are authoritative server totals in integer minor currency units.
- `summary.utilizationPercent` is spent divided by allocated budget, expressed as 0–100.
- `summary.pendingApprovalCount` counts only approvals awaiting action under the caller's organization scope.
- `departments[].utilizationPercent` is department spend divided by that department's approved allocation. It drives the Department utilization bars.
- `recentExpenses[]` contains only the requested number of organization-scoped records and uses stable expense/user/department IDs.
- Dates are ISO-8601 timestamps. Currency uses ISO 4217 codes.

### Error contract

Return a consistent JSON error envelope:

```json
{
  "error": {
    "code": "FORBIDDEN",
    "message": "You do not have access to this organization.",
    "requestId": "req_..."
  }
}
```

| HTTP status | Code examples | Frontend behavior |
|---:|---|---|
| 400 | `INVALID_QUERY` | Show inline query/filter validation; preserve current page |
| 401 | `UNAUTHENTICATED` | Show session-expired state and safe sign-in destination |
| 403 | `FORBIDDEN` | Show access-denied state; never display cached data from another organization |
| 404 | `ORGANIZATION_NOT_FOUND` | Show organization unavailable state and a safe workspace return action |
| 429 | `RATE_LIMITED` | Preserve the view and respect `Retry-After`; do not retry in a tight loop |
| 5xx | `INTERNAL_ERROR` / `SERVICE_UNAVAILABLE` | Show retryable error state and request ID |

## Frontend state mapping

| State | Required UI behavior |
|---|---|
| Initial loading | Overview skeletons; do not show stale organization figures as current |
| Success | Render summary, department utilization, and recent expenses |
| Empty departments | Explain that no department budgets are configured and link to Departments |
| Empty expenses | Keep summary visible and show a filtered/empty table message |
| Error | Keep safe navigation available; offer retry only for retryable failures |
| Organization switch | Clear or isolate prior organization data before requesting the newly selected scope |
| Filter change | Update only the recent-expense list; preserve the aggregate summary |

## Frontend-to-backend invariants

1. The backend authorizes the organization on every request; client-side selection and role checks are not security boundaries.
2. The backend derives user and membership identity from the authenticated session.
3. The API must never return records from another organization, even if a caller tampers with the path ID.
4. The UI must not silently fall back to illustrative fixtures when this endpoint is unavailable.
5. The current preview organization selector and financial figures are demo-only. Selecting another demo organization changes the displayed selector label only; it does not scope or mutate the sample dataset.
6. No backend endpoint, database, authentication service, or live integration is implemented by this contract.
