# Wolverine Corporate Finance

A corporate finance and budget management platform, built separately from the existing Wolverine AI application while the product is designed, implemented, and reviewed.

## Product direction

Wolverine Corporate Finance helps organizations plan budgets, allocate spending, submit and review expenses, manage approvals, and understand financial performance.

## Frontend completion baseline

The authoritative scope, acceptance criteria, implementation phases, and working rules are maintained in **[Frontend Completion Master Plan](docs/FRONTEND_COMPLETION_MASTER_PLAN.md)**.

This phase is **frontend engineering and backend-integration readiness only**. It does not implement backend APIs, databases, authentication services, payment execution, accounting integrations, or financial persistence.

### Implementation phases

1. **Phase 0 — Frontend audit and baseline:** page inventory, interaction audit, and baseline checks.
2. **Phase 1 — Shared foundation:** routes, states, API client boundary, typed contracts, and explicit fixture mode.
3. **Phase 2 — First-use experience:** account-entry UI, organization onboarding, first-project empty state, and SDK setup flows.
4. **Phase 3 — Core finance workflows:** Budgets, Expenses, Approvals, Departments, and Project Budgets.
5. **Phase 4 — Organization and vendor workflows:** Team & Access, Vendor Management, and Settings.
6. **Phase 5 — Intelligence and visibility:** Overview, Notifications, Reports & Analytics, Financial Insights, and AI Assistant.
7. **Phase 6 — Engineering hardening:** data lifecycle, caching, cancellation, security, accessibility, and performance.
8. **Phase 7 — Discoverability and final QA:** SEO/GEO/AEO where applicable, privacy-safe analytics, responsive matrix, automated tests, and release review.

### Product integrity

- Existing page presence is not proof of completion; each page must pass the plan's interaction, navigation, responsive, accessibility, and state acceptance criteria.
- Fixture data must be explicitly identified as development/preview data. Production must not silently fall back to fixtures.
- No financial operation is represented as persisted, approved, paid, or audited unless a connected service confirms it.
- Frontend contracts document future integration boundaries; they do not imply a backend exists.
- Work is committed to `feat/organization-switcher`. Nothing is merged into `main` without explicit approval.

## Development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS
- Lucide React

## Product integrity

A screen is not a feature. Every capability will be implemented end-to-end with its user journey, permissions, persistence, validation, error states, and tests before it is marked complete.
