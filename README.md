# Wolverine Corporate Finance

A corporate finance and budget management platform, built separately from the existing Wolverine AI application while the product is designed, implemented, and reviewed.

## Product direction

Wolverine Corporate Finance helps organizations plan budgets, allocate spending, submit and review expenses, manage approvals, and understand financial performance.

## Current delivery status

- **Phase 1 — Design system and application shell:** in progress
- **Phase 2 — Corporate foundation:** planned
- **Phase 3 — Budget management:** planned
- **Phase 4 — Expenses and approvals:** planned
- **Phase 5 — Reporting and financial intelligence:** planned
- **Phase 6 — Settings and integrations:** planned
- **Phase 7 — Verification and review:** planned

The current preview uses clearly labelled sample data. It is not connected to a live company database and must not be used for financial decisions.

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

## Corporate API connection

The typed API client lives in `lib/api/client.ts`. Configure the backend origin in a local `.env.local` file:

```dotenv
NEXT_PUBLIC_API_URL=http://localhost:3000
```

For Preview, set `NEXT_PUBLIC_API_URL` to the Wolverine AI Preview origin. The backend must set `FRONTEND_ORIGIN` to this frontend's exact origin and use the same Clerk instance. The client expects a Clerk `getToken()` provider; the current design-preview dashboard is not yet wired to live API data.

Do not put Clerk secret keys or database credentials in this frontend repository.
