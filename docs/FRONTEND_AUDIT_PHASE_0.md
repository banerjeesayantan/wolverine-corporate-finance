# Wolverine AI Frontend Audit — Phase 0

**Audit baseline commit:** `8751412233ea9516e884dd12d8ebaff6721c1188`  
**Branch:** `feat/organization-switcher`  
**Audit date:** 2026-12-21  
**Scope:** Read-only inspection of the current frontend source. No backend implementation.  
**Purpose:** Establish an evidence-based starting point for the Frontend Completion Master Plan.

> This is a source-code audit, not a browser QA report. No claim is made that the app has been visually tested at runtime, that the build passes, or that the current preview is deployed from this exact commit.

---

## 1. Executive assessment

The repository contains all 13 planned page experiences, but the current implementation is primarily a single client-rendered dashboard preview. The page content is switched through local React state; the business records are embedded in the frontend; many mutations update local component state only; and route-level application infrastructure is not yet present.

**Current assessment:**
- Page coverage: 13 page experiences are present.
- Real route coverage: not implemented; navigation is local state.
- Live backend data: not connected.
- Backend-ready contracts/data layer: not established.
- Loading/error/404 route experience: not established.
- Responsive styling: responsive CSS exists, but full viewport/device QA is not evidenced.
- SEO metadata: only basic root metadata exists.
- Analytics: no analytics integration or event abstraction found in the inspected source.
- Frontend security: some useful preview disclaimers exist, but production security boundaries are not yet established.

The correct next step is shared frontend foundation work, not adding more page shells.

---

## 2. Repository structure observed

The inspected branch contains a compact Next.js App Router structure:

- `app/page.tsx` — approximately 663 lines; contains the shell, navigation, overview, and the page components for the 13 experiences.
- `app/dashboard.css` — approximately 100 KB of dashboard and page styling.
- `app/globals.css` — global CSS variables currently define a light background palette.
- `app/layout.tsx` — root layout and basic static metadata.
- `components/organization-switcher.tsx` — organization switcher component.
- `next.config.ts`, `tsconfig.json`, `package.json`.
- `docs/FRONTEND_COMPLETION_MASTER_PLAN.md` — master plan.

No separate route directories, route-level loading/error/not-found files, test directories, or API/data-access modules were present in the inspected repository tree at this baseline.

### Stack

- Next.js `^15.5.0`
- React `^19.0.0`
- TypeScript `^5.7.0`
- Lucide React `^0.468.0`
- Tailwind CSS 4 packages are installed, alongside a substantial custom CSS implementation.

Package scripts include `dev`, `build`, `start`, `lint` (`next lint`), and `typecheck`. These commands were not executed during this remote source audit; their results are therefore **unverified**.

---

## 3. Critical findings

### P0 — Real route architecture is missing

**Evidence:** `app/page.tsx` maintains `activePage` in React state and renders pages through a long conditional expression. Sidebar actions call `setActivePage`. The topbar notification action also changes local state.

**Impact:**
- Pages do not have independent URL destinations.
- Refreshing or sharing a page cannot reliably restore the selected page.
- Browser Back/Forward cannot represent page navigation correctly.
- Deep links and route-specific metadata are unavailable.
- 404 and route-level loading/error behavior cannot be implemented consistently.

**Required direction:** Move to real App Router routes while preserving the existing design and shared shell. Define a central route map and shared navigation helpers. Migrate incrementally and verify direct loads, refresh, Back, Forward, and cross-page return paths.

### P0 — Sample data is embedded in page components

**Evidence:** Static arrays and constants are defined in `app/page.tsx`, including organizations, expenses, departments, team members, budgets, approvals, project budgets, reports, insights, vendors, and notifications. The assistant reply builder uses fixed illustrative values.

**Impact:** The UI cannot distinguish live records from fixtures through a reusable data layer. Data is duplicated across pages and cannot be reliably refreshed or shared between related workflows.

**Required direction:** Define typed domain models, repository/service interfaces, query keys, and API contracts. Move preview fixtures into an explicitly development-only fixture provider. Production mode must not silently show sample financial data.

### P0 — Mutations are local-only

**Evidence:** Create, invite, approve/reject, status changes, vendor creation, notification read state, and settings changes update component state. The source itself labels many of these interactions as preview-only. Settings displays a local success state after a timer rather than receiving an operation result.

**Impact:** A local visual change can be mistaken for a committed business transaction.

**Required direction:** Introduce typed mutation boundaries with pending, success, validation, and failure states. Until a backend is connected, use explicit preview-mode labels and never claim that a financial or administrative transaction has been committed.

### P0 — Organization context is a demo selector

**Evidence:** `demoOrganizations` is a hardcoded array. `activeOrganizationId` changes local state, but page datasets are not scoped or reloaded based on that organization.

**Impact:** Selecting a different organization does not represent a real workspace switch and could create misleading expectations about data isolation.

**Required direction:** Define organization context as a first-class typed client context. Future queries and cache keys must include organization scope. The UI must clearly disclose preview-only organization switching until real workspace data is connected.

### P1 — Shared actions are incomplete or inert

Source inspection identified examples that need an action inventory and completion:
- Search trigger is rendered as a button but has no search interaction.
- Help-center card has no destination.
- Admin menu includes Security & Access and Sign out buttons without implemented actions.
- Overview Create Budget uses a browser alert placeholder.
- Overview chart selector and several table/action controls are decorative or have no handler.
- Overview department budget link and View all controls do not navigate.
- Overview row overflow actions have no action.
- Organization switching only changes the selected demo label.

**Required direction:** Inventory every interactive-looking control across all pages. Each must navigate, execute a real frontend action, or be visibly disabled with a clear explanation. No silent no-op controls.

### P1 — Route-level application states are missing

**Evidence:** The inspected route tree has no `loading.tsx`, `error.tsx`, or `not-found.tsx` route files.

**Impact:** There is no consistent route-level loading, error recovery, or designed unknown-route experience.

**Required direction:** Add shared loading and error boundaries, a designed not-found page, retry/recovery patterns, and component-level loading states for independent data panels.

### P1 — Metadata is static and incomplete

**Evidence:** `app/layout.tsx` defines only a static title and description. Page changes are local state and do not update document metadata.

**Impact:** Route-specific page identity, share metadata, canonical URLs, sitemap/robots strategy, and public/private indexing rules are not established.

**Required direction:** Implement route-aware metadata as routes are migrated. Public marketing/product pages may be indexed; authenticated workspace and financial data must be excluded from indexing. Add sitemap/robots and social metadata only for appropriate public pages.

### P1 — Global theme tokens conflict with the dashboard direction

**Evidence:** `app/globals.css` defines light root background/surface/foreground values, while dashboard styling defines its own darker palette and many green-tinted surfaces.

**Impact:** Theme ownership is fragmented. Global components, loading/error pages, and future routes may inherit the wrong palette. The current green-tinted surfaces also drift from the requested charcoal/neutral dark direction.

**Required direction:** Consolidate design tokens into a single neutral dark theme. Keep green as a restrained accent for buttons, short text emphasis, selected states, and semantic status—not broad page backgrounds or large panels.

### P1 — SEO/GEO/AEO and analytics are not implemented as a system

**Evidence:** No analytics provider abstraction or event taxonomy was found in the inspected source. Root metadata is basic and static.

**Required direction:** Create a privacy-safe analytics interface and event taxonomy. Never send financial values, personal records, receipt content, credentials, or sensitive free text. Keep private workspace routes noindex. GEO/AEO improvements apply to accurate public-facing product content, not private financial records.

### P1 — Frontend security boundaries need definition

**Evidence:** The product is a client-side preview and currently uses hardcoded demo identities and organization data. No frontend API boundary or session lifecycle integration is present in the inspected source.

**Required direction:** Establish safe API transport, typed errors, cancellation, cache scoping/invalidation, sensitive-state cleanup, and no-secret-in-client rules. Client-side role checks must remain presentation-only; future backend authorization is authoritative. Do not store sensitive financial data in unsafe persistent browser storage.

### P2 — Responsive behavior exists but is not verified

**Evidence:** The dashboard CSS contains multiple responsive media queries, including vendor, settings, notifications, and other modules.

**Impact:** Responsive rules exist, but source inspection cannot establish that every route, table, modal, chart, keyboard interaction, and sidebar works at real device widths.

**Required direction:** Run a documented viewport matrix at 320, 375, 390, 430, 768, 1024, 1280, 1440, and 1600+ px. Record actual visual and interaction results.

### P2 — Component architecture is concentrated in one large file

**Evidence:** `app/page.tsx` contains all page components and much of the domain data and behavior.

**Impact:** Ownership, testability, navigation changes, and shared interaction behavior are harder to maintain.

**Required direction:** Refactor incrementally into route pages, domain components, typed models, hooks, services, and shared UI primitives. Do not perform a wholesale rewrite.

---

## 4. Page inventory and audit status

All 13 page experiences are present in the current source. None is yet verified as a production-ready connected workflow.

| Page | Current source behavior | Primary frontend completion need |
|---|---|---|
| Overview | Fixed KPIs, chart, allocation and expense preview | Real route, honest no-data state, working links/actions, shared data contracts |
| Budgets | Local sample list and local draft creation | Route/detail workflow, filters, typed list/detail/create contracts |
| Expenses | Local sample claims, local review and submission | Route/detail flow, receipt UI contract, validation, real mutation boundary |
| Approvals | Local queue and local approve/reject state | Decision workflow states, permission-aware presentation, return path, mutation contract |
| Notifications | Local sample inbox and read/unread state | Notification destinations, real event states, route linking |
| AI Personal Assistant | Local scripted reply builder and sample figures | Honest disconnected state, conversation contract, safe context boundary |
| Reports & Analytics | Fixed reporting dataset and local CSV export | Data contracts, filters, empty/error states, privacy-safe metrics |
| Financial Insights | Rule calculations over fixed sample data | Source transparency, empty/error state, typed insight contract |
| Departments | Local sample directory and local create modal | Route/detail links, typed data/mutation contracts |
| Team & Access | Local sample members, invite and role/status changes | Route/member detail, explicit non-authoritative role UI, invitation contracts |
| Project Budgets | Local sample project records and draft creation | Project routes, connected budget context, typed contracts |
| Vendor Management | Local supplier sample list and create/detail modal | Vendor detail navigation, typed contracts, honest missing-contract state |
| Settings | Local preference state and timer-based save message | Real unsaved/dirty state, save result contract, route-aware sections |

---

## 5. First shared-foundation implementation order

Do not start by polishing individual sample metrics. The shared foundation blocks every page.

1. **Route migration foundation:** route constants/map, shared app shell, active navigation from pathname, direct deep links, browser history.
2. **Route states:** loading, error, not-found, and safe recovery.
3. **Page identity:** dynamic titles and metadata per route.
4. **Data boundary:** domain types, typed API client interface, query/cache conventions, explicit fixture mode.
5. **Interaction inventory:** remove no-op actions and connect page-to-page destinations.
6. **Onboarding/project setup:** build first-run UI and SDK/manual project setup flow after route/state foundation.

Implementation must be incremental. First migrate the shell and one route, verify it, then migrate the remaining pages in controlled steps.

---

## 6. Verification status at audit time

| Check | Result |
|---|---|
| Source/tree inspection | Completed |
| 13 page experiences found | Completed |
| Real URL routing | Not present in inspected implementation |
| Backend/API connection | Not present in inspected implementation |
| Loading/error/404 route files | Not present in inspected tree |
| Dynamic route metadata | Not present in inspected implementation |
| Automated test suite | No test files found in inspected tree |
| Build | Not run; unverified |
| Lint | Not run; unverified |
| Typecheck | Not run; unverified |
| Browser visual QA | Not run; unverified |
| Responsive device QA | Not run; unverified |
| Deployment verification | Not performed |

---

## 7. Exit criteria for Phase 0

Phase 0 is complete when:
- The page, component, control, and route inventory is maintained.
- The first implementation slice is selected from the shared foundation.
- Baseline build/lint/typecheck/test results are captured in an environment where the project can be executed.
- No unverified result is described as passing.
- The user can review the audit and approve the incremental implementation direction.

**Recommendation:** Begin Phase 1 with the real route foundation and shared application shell. This is the highest-leverage frontend change because it enables reliable direct links, page-specific loading/error states, metadata, navigation, and all later cross-page workflows.

---

## 8. Scope guardrails

- Frontend only in this phase.
- Do not build backend APIs, database schemas, authentication services, payment processing, or socket servers.
- Do not expose secrets or imply that client-side controls secure financial records.
- Do not present fixture data as live financial data.
- Work on `feat/organization-switcher`.
- No merge to `main` without explicit approval.
