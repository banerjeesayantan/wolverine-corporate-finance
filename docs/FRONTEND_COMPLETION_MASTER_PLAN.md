# Wolverine AI — Frontend Completion Master Plan

**Product:** Wolverine AI — Corporate Finance & Budget Management Platform  
**Repository:** `banerjeesayantan/wolverine-corporate-finance`  
**Implementation branch:** `feat/organization-switcher`  
**Delivery scope:** Frontend engineering and backend-integration readiness  
**Plan status:** Authoritative project baseline; implementation and verification status must be recorded separately.

---

## 1. Product objective and scope

Complete the existing Wolverine AI frontend as a coherent, dependable B2B corporate-finance product. The existing application is the starting point. The objective is to finish its real workflows—not to add page shells, decorative controls, or disconnected demonstrations.

Every existing route and component must have a clear purpose, correct behavior, appropriate data state, and a usable path into related workflows.

### In scope

- Frontend pages, shared components, navigation, interactions, responsive behavior, accessibility, and visual consistency.
- Typed domain models, API contracts, data-access interfaces, and documented integration boundaries for a future backend.
- Honest loading, empty, error, permission, validation, pending, and recovery experiences.
- Automated tests and recorded manual verification of frontend behavior.

### Explicitly out of scope

Until the user changes the scope, do **not** implement database schemas, server APIs, payment execution, authentication services, authorization infrastructure, accounting integrations, or other backend infrastructure. Prepare the frontend to connect to those services later without pretending they already exist.

### Product integrity rules

1. No dead buttons, decorative controls that look actionable, broken links, or simulated success.
2. Never present invented figures, records, approvals, transactions, or company activity as real data.
3. Every interactive element must perform a real frontend action, navigate to a valid destination, or be clearly disabled with an explanation.
4. Connect related screens into complete journeys wherever users reasonably expect continuity.
5. Every applicable route and workflow must handle loading, empty, error, not-found, and recovery states.
6. Support mobile, tablet, laptop, and desktop—not desktop-only layouts.
7. Preserve the established charcoal/near-black visual identity and use green only as a restrained semantic accent.
8. Preserve working product behavior; avoid unrelated redesigns and risky all-at-once rewrites.
9. Work on `feat/organization-switcher`. Never merge into `main` without explicit user approval.
10. Report implementation, tests, deployment, and visual verification separately. Never claim evidence that has not been obtained.

---

## 2. Existing application inventory

Audit and complete these 13 existing product areas. Do not create duplicate page shells to satisfy the checklist.

1. Overview
2. Budgets
3. Expenses
4. Approvals
5. Notifications
6. AI Personal Assistant
7. Reports & Analytics
8. Financial Insights
9. Departments
10. Team & Access
11. Project Budgets
12. Vendor Management
13. Settings

For each area, maintain an inventory containing:

- Route, page purpose, and expected user roles/context.
- Existing components and visible controls.
- User actions and expected state transitions.
- Related routes and navigation destinations.
- Required domain data and future integration contract.
- Loading, empty, error, validation, pending, permission, and not-found states.
- Responsive and accessibility requirements.
- Tests, manual checks, known defects, and evidence supporting its status.

The inventory must describe actual product capabilities, not simply repeat page names or UI labels.

---

## 3. Functional completeness of components

Audit every visible interactive element, including:

- Header and sidebar actions, workspace/account menus, tabs, breadcrumbs, and navigation.
- Search, filters, sorting, pagination, tables, cards, charts, and clickable data points.
- Context menus, dialogs, drawers, dropdowns, tooltips, toggles, and command areas.
- Forms, validation messages, file/receipt controls, and destructive-action confirmations.
- Create, view, edit, cancel, submit, retry, export, approve, reject, archive, and delete actions wherever those actions belong to the workflow.

For each control, define its intended action and resulting state. Check:

- Idle, hover, focus, active, selected, and disabled appearance.
- Pending state and protection against repeated or duplicate submissions.
- Input validation and actionable inline errors.
- Success and failure behavior.
- Permission-denied behavior and safe handling of unavailable integrations.
- Keyboard operation, visible focus, Escape behavior, and accessible naming.
- Responsive/touch behavior and correct navigation destination.

A control is not complete merely because it responds to a click. It is complete only when its intended behavior, state transitions, validation, failure path, accessibility, responsive behavior, and resulting destination have been verified.

Do not display a success toast unless the corresponding frontend operation or connected integration has actually succeeded. If an operation cannot be performed in the frontend-only phase, explain that limitation and disable or accurately relabel the control.

---

## 4. Routes, navigation, and connected workflows

Maintain one route and interaction map covering all 13 product areas and any required detail routes.

### Navigation requirements

- Cards, rows, chart segments, notifications, breadcrumbs, contextual actions, and related-record links must lead to the destination their design implies.
- Preserve record identifiers and supported organization/filter context in route parameters or query parameters; do not depend on fragile hidden component state.
- Browser Back and Forward must behave correctly.
- Direct access to and refresh of nested routes must work.
- Return navigation should preserve useful list context such as search, filters, page, and selected tab where appropriate.
- Deep workflows must provide a clear breadcrumb or back action.
- Nested buttons must not accidentally trigger a parent row/card navigation.
- Unknown routes must show a designed 404 with a safe route back to Overview or another valid destination.
- Prevent broken destinations, redirect loops, and invalid return URLs.

Do not link to routes that do not exist. If a workflow requires a detail route, implement and document it as part of the owning workflow.

### Required end-to-end frontend journeys

1. Overview → budget → department/project context → related expenses → return to budget.
2. Expense → approval detail → decision/result state → expense or approval list.
3. Department → department budget → related projects and expenses.
4. Vendor → related spend/contract context → vendor directory.
5. Notification → referenced record/workflow → notification inbox.
6. Report or insight → relevant filtered source records.
7. Team member → role/access context → team directory.
8. Settings → save or cancel → return without losing the user's place.

Verify these journeys using real routes and real frontend state. A visual link without a working destination does not satisfy the requirement.

---

## 5. Typed data layer and future backend contracts

All data-consuming UI must use a documented, typed data-access boundary. Do not embed domain records throughout page components or let components construct endpoint URLs independently.

For every domain, define:

- TypeScript request, response, entity, and identifier types.
- Proposed HTTP method and endpoint path.
- Organization/workspace context and required identifiers.
- Search, filter, sort, pagination, and query semantics.
- Success, partial-data, and error response shapes.
- Loading, empty, unauthorized, forbidden, not-found, conflict, validation, rate-limit, offline, and server-error behavior.
- Mutation payloads, pending/result states, idempotency expectations, and cache invalidation.
- Consuming pages, components, and domain hooks.

### Contract domains

- Organization and workspace setup.
- User profile, membership, and presentation-level roles.
- Departments.
- Budgets, allocations, and reallocation proposals.
- Expenses and receipt metadata.
- Approval queues and approval decisions.
- Projects and project budgets.
- Vendors and vendor records.
- Notifications.
- Reports and analytics.
- Financial insights.
- AI assistant conversations and authorized context.
- User preferences and settings.

Use a typed API client/service layer and domain-specific hooks. Keep transport concerns, domain transformations, and UI composition separate. Components must not call network primitives independently or invent endpoint paths.

### Data truth and fixture policy

- Development fixtures may be used only when a developer explicitly enables fixture mode.
- Fixture mode must be unmistakably labelled and must never silently become production data.
- Production must not fall back to fixtures when a service is unavailable.
- Without a connected backend, show honest empty, unavailable, or connection/error states.
- Do not imply that data has been saved, submitted, approved, paid, audited, or persisted unless the responsible service confirms it.

---

## 6. Shared loading, empty, error, and recovery behavior

Establish consistent state patterns across routes and components.

- Route/page-level loading and skeleton states.
- Independent widget-level loading states.
- Button-level pending states for actions.
- Empty states that explain the situation and offer an appropriate next step.
- Understandable error messages with retry only when retry is valid.
- Not-found states for missing or deleted records.
- Offline/connection-loss feedback when detectable.
- Permission-denied and expired-session states without exposing protected data.
- Appropriate Suspense/loading boundaries and route-level error boundaries.
- Prevention of layout shifts and stale data being mistaken for current data.
- No infinite spinner after a request has failed or returned no data.
- Safe preservation of user-entered form values after recoverable failures.

Loading indicators and skeletons must fit the dark design system. State handling must be consistent without hiding the actual cause of an unavailable operation.

---

## 7. Responsive behavior

Every route and workflow must be tested at these minimum viewport widths:

| Device class | Width |
| --- | ---: |
| Small mobile | 320–375 px |
| Standard mobile | 390–430 px |
| Tablet | 768–1024 px |
| Laptop | 1280–1440 px |
| Large desktop | 1600 px and above |

Acceptance requirements:

- No unintended horizontal page overflow.
- Tables use prioritised columns, responsive row/card layouts, or controlled scrolling inside the table region.
- Sidebar and navigation work with touch and narrow viewports.
- Dialogs and drawers fit the viewport and remain usable when the mobile keyboard is open.
- Forms, charts, filters, menus, tooltips, and date controls remain usable on touch.
- Tap targets are practical; text does not clip, overlap, or become unreadable.
- Charts resize and provide meaningful summaries/legends on narrow screens.
- Reduced-motion preferences are respected.

A desktop screenshot is not evidence of responsive completion. Record checks at the required viewport classes.

---

## 8. Visual system and feedback

### Visual direction

- Use the established charcoal/near-black neutral foundation.
- Keep surfaces, borders, dividers, hover states, and command areas dark and neutral.
- Do not introduce green-tinted page backgrounds, green gradients, or large green panels.
- Reserve green for primary actions, concise emphasis, selected states, links, small indicators, and meaningful semantic status.
- Avoid unexpected white hover panels or white command areas in dark mode.
- Keep typography, spacing, radii, elevation, and icon sizing consistent.
- Maintain readable contrast and visible keyboard focus.

### Toasts and operation feedback

Use consistent, accessible toast/pop-up feedback for completed operations, failures, and important attention states. Toasts must:

- Reflect the actual result, not an assumed result.
- Avoid duplicate messages from repeated events or submissions.
- Be announced accessibly.
- Complement—not replace—inline validation and persistent workflow state.

Examples include budget saved, expense submitted, approval recorded, vendor created, or settings updated, but only when the relevant operation has genuinely succeeded.

---

## 9. Account entry and first-use onboarding

Design and complete the frontend journey for:

1. Account creation/sign-in entry screens.
2. Initial profile and organization setup.
3. Company/workspace details.
4. First organization or project setup.
5. Optional SDK connection/configuration.
6. Setup progress and pending states.
7. Confirmation and recovery.
8. The first useful landing page.

The journey must explain what is happening and support refresh, cancellation, failure, and resuming incomplete setup.

This phase includes screens, client-side validation, route flow, and typed integration contracts only. Do not implement an authentication backend. Do not claim that an account, organization, membership, or project exists until a connected service confirms it.

---

## 10. First-project and SDK setup experience

When a new user has no project, show a purposeful first-run state—not a broken dashboard or invented project.

Provide two clear paths:

- Create a project manually.
- Connect/configure the SDK.

Explain what SDK setup enables and what configuration or permissions it requires. Provide safe instructions, validation, progress, success, and recovery states. Support users who return to an incomplete setup.

Only display a project as created or connected after the integration confirms the result. Never expose secret keys, private credentials, or privileged tokens in browser-visible UI, logs, URLs, or analytics.

Treat this first-run journey as a core product workflow, not a decorative onboarding screen.

---

## 11. Identity, request efficiency, and cache behavior

Prepare the frontend to avoid unnecessary repeated work without inventing identity or weakening authorization.

- Use the authenticated user/account identifier returned by the future identity provider; a client-generated identifier is never proof of identity.
- Keep active organization/workspace context explicit in the data layer.
- Deduplicate identical in-flight read requests.
- Cache only safe read responses, with documented freshness and invalidation rules.
- Reuse valid fetched data across navigation where appropriate.
- Avoid refetching identical data on every render or route revisit.
- Debounce search/filter input when appropriate.
- Paginate or incrementally load large collections.
- Include user, organization, record, filter, and sort context in stable query keys.
- Do not incorrectly deduplicate mutations; use idempotency keys when supported by the future API.
- Clear or isolate cached data on sign-out and organization/workspace changes.
- Do not persist sensitive financial responses in unsafe browser storage.

The future backend remains responsible for authoritative identity and authorization.

---

## 12. Frontend security and financial-data privacy

Treat organization and financial information as sensitive.

- Never bundle secrets, private API keys, service credentials, or privileged tokens in client code.
- Treat client-side role/permission checks as presentation guards only; they are not authorization.
- Keep sensitive data out of query strings, browser logs, analytics events, and error messages.
- Avoid unsafe HTML rendering; validate and safely display user-controlled content.
- Use safe form handling and clear validation.
- Prevent accidental double submission and unsafe destructive actions.
- Mask or minimise sensitive values where appropriate.
- Clear sensitive in-memory state on sign-out and organization/workspace switch.
- Scope and invalidate cached data correctly to prevent cross-organization leakage.
- Make expired-session and permission-denied states clear without revealing protected records.
- Include dependency and frontend security checks in the engineering verification record.

The future backend must enforce security-sensitive operations. The frontend must never claim that client-side checks secure financial data.

---

## 13. API transport and future live-update readiness

Prepare integration boundaries for future HTTP and real-time services without building backend infrastructure.

- Centralise API base configuration, headers, timeout behavior, cancellation, and error normalisation.
- Cancel obsolete requests when a component unmounts or query context changes.
- Define typed contracts for future WebSocket/SSE events and connection lifecycle.
- Document bounded exponential reconnect with jitter.
- Show live connection status where freshness is essential.
- Handle duplicate, delayed, and out-of-order events safely.
- Respect server rate-limit responses and `Retry-After` when supplied.
- Prevent aggressive retry loops.
- Use pagination or virtualisation for large data sets.
- Scope event subscriptions to the active user and organization.
- Keep the interface usable during disconnects and recover gracefully.

Do not build a socket server, queue, or backend rate limiter in this phase. Document the contracts and frontend behavior needed to connect those services later.

---

## 14. SEO, GEO, AEO, and analytics

Apply discoverability and measurement only where appropriate for a secure B2B fintech product.

### Search and social metadata

- Give public/indexable pages accurate titles and descriptions.
- Set canonical URLs where appropriate.
- Configure Open Graph/social sharing metadata, favicon, and product identity.
- Maintain sitemap and robots policies for public content.
- Add structured data only when it accurately describes real content.
- Keep authenticated financial workspace routes out of search indexing.

### GEO and answer-engine readiness

- Use clear and consistent product/company descriptions on public pages.
- Structure public information with semantic headings and concise, answerable explanations.
- Keep naming and product descriptions consistent.
- Never expose private workspace data to crawlers or answer engines.

### Analytics

- Define a provider-agnostic analytics interface and event taxonomy.
- Track appropriate product events such as onboarding progress, navigation, validation failures, workflow starts/completions, and feature usage.
- Apply consent and privacy controls appropriate to the deployment.
- Never send financial amounts, account identifiers, personal records, receipt contents, credentials, or sensitive free text to analytics.
- Keep analytics disabled or safely no-op until configured.
- Never fabricate traffic, conversion, or usage metrics; show analytics only when measured data is available.

---

## 15. Product identity and page titles

- Use the Wolverine AI product identity and favicon consistently in the application shell.
- Set a meaningful document title for every route, for example `Wolverine AI | Budgets`, `Wolverine AI | AI Assistant`, or `Wolverine AI | Vendor Management`.
- Keep the product name/mark consistent while updating the destination-specific title.
- Ensure titles and applicable metadata work on direct page loads and client-side navigation.

---

## 16. Accessibility and usability

- Use semantic landmarks, heading hierarchy, links, buttons, labels, and form controls.
- Support keyboard-only navigation across the sidebar, menus, dialogs, tables, and forms.
- Provide visible focus indicators in the dark theme.
- Manage focus correctly when dialogs and drawers open or close.
- Announce asynchronous status and toast feedback to assistive technology.
- Provide meaningful alternative text and accessible names for icon-only controls.
- Never communicate status through color alone.
- Respect reduced motion and browser zoom.
- Provide actionable inline validation and associate messages with their fields.

Accessibility must be checked as part of each page/workflow—not postponed until final polish.

---

## 17. Frontend architecture and maintainability

Keep the implementation understandable and incrementally extensible.

- Page components should compose UI, not own transport logic or unrelated data transformations.
- Use reusable domain components with clear ownership and typed props.
- Separate route configuration, domain types, API contracts, data hooks, UI components, and shared state.
- Refactor oversized files and duplicated state logic incrementally.
- Use stable keys and predictable state transitions.
- Avoid unnecessary re-renders and expensive recalculation.
- Use lazy loading/code splitting for heavy routes or visualisations when beneficial.
- Define clear boundaries for charts, tables, forms, dialogs, notifications, and data states.
- Keep dependencies deliberate and compatible with the existing stack.
- Do not introduce a new state-management or data-fetching library without a concrete need and migration plan.

Preserve working screens while improving architecture; do not use maintainability work as a reason for an unrelated redesign.

---

## 18. Page completion and evidence matrix

Track each of the 13 pages against the following checks. Use only these statuses:

- **Not started**
- **In progress**
- **Blocked**
- **Verified**

For each page, track:

| Check | What must be demonstrated |
| --- | --- |
| Shell and responsive layout | Correct structure and behavior across required viewports |
| Data contract | Typed domain model and documented integration boundary |
| Data states | Loading, empty, error, retry, and not-found where applicable |
| Collection controls | Search, filters, sorting, and pagination where applicable |
| Visible actions | Every control works or is clearly disabled with an explanation |
| Forms | Validation, pending, duplicate-submit protection, and recovery |
| Workflows | Relevant create, view, edit, and detail journeys |
| Navigation | Correct destinations, context preservation, and return behavior |
| Feedback | Accurate toast and inline operation feedback |
| Accessibility | Keyboard, focus, semantics, and assistive status |
| Responsive checks | Mobile, tablet, laptop, and large desktop evidence |
| Data integrity | No fabricated production data or false operation claims |
| Verification | Automated tests and recorded manual checks |

A page is not verified because it renders or looks complete. Mark an item **Verified** only when the relevant behavior has been tested and evidence recorded. Record blockers explicitly rather than treating missing evidence as success.

---

## 19. Implementation sequence

Work in small, reviewable slices. Complete and verify shared dependencies before relying on them across pages. The audit may justify adjusting the order, but every change must remain traceable to this plan.

### Phase 0 — Audit, repair, and baseline verification

Phase 0 includes both the audit and the remediation required to establish a trustworthy baseline. The eight cross-page journeys in Section 4 are **Phase 0 acceptance criteria**; they must not be deferred to Phases 3–7.

- Inspect all 13 pages, shared components, routes, styles, dependencies, and existing tests.
- Identify and fix dead controls, misleading/fake data, missing states, navigation defects, responsive issues, and duplicated implementation.
- Build and maintain the page/component/action/route inventory and completion matrix.
- Implement all eight Section 4 journeys with real frontend routes, record identifiers, shared preview state where required, preserved list/filter/return context, and explicit integration boundaries.
- Add a dedicated Playwright end-to-end test for each of the eight journeys; verify direct entry, refresh where applicable, decision/state continuity, return navigation, and safe invalid-context recovery.
- Record actual build, lint, typecheck, and test results; do not assume they pass.
- Record current deployment state separately from local and CI verification.
- Keep Phase 0 **In progress** until all eight journey tests, the 13-route/history matrix, responsive checks, accessibility checks, and CI evidence pass. A source-level link or a passing test-file parse is not sufficient.

#### Initial audit evidence snapshot — 23 December 2026

**Audited branch:** `feat/organization-switcher`  
**Audited commit:** `b71ac8c9f45336da1553997368ddaa63e3271326`  
**Audit scope:** source and configuration inspection through GitHub; CI evidence from the recorded workflow run. This is not a claim of full manual or visual QA.

**Application and route inventory**

- All 13 named product areas have corresponding page components in `app/page.tsx`.
- The page components are concentrated in one 862-line file: shared Sidebar/Topbar and the 13 page areas. This is an architecture and testability concern, not a reason for a broad rewrite.
- `lib/page-routes.ts` defines all 13 routes. `app/[section]/page.tsx` validates a section and renders the shared Home entry point.
- Route-specific metadata is generated for the dynamic section route. Root metadata currently marks the workspace as no-index/no-follow, consistent with keeping private finance routes out of search.
- `app/error.tsx` and `app/not-found.tsx` exist. A root `app/loading.tsx` was not present in the audited tree; widget/request-level state coverage still needs verification.

**Typed contracts and data access**

- TypeScript domain contracts were found for Overview and Expenses.
- A Budgets API contract document exists under `docs/API_CONTRACTS/BUDGETS.md`, but the audited TypeScript contract directory contains only Overview and Expenses contracts.
- The page components use illustrative records and local React state. No central API client, domain data hooks, explicit fixture-mode provider, or production fixture guard was found in the audited source.
- This is acceptable only as clearly labelled frontend preview behavior; it does not satisfy the planned data-layer and fixture-policy acceptance criteria.

**Automated verification**

- Existing Playwright coverage: 25 tests across three specs — Overview (7), Expenses (9), and Budgets (9).
- No dedicated Playwright spec was found for Approvals, Notifications, AI Personal Assistant, Reports & Analytics, Financial Insights, Departments, Team & Access, Project Budgets, Vendor Management, or Settings.
- Recorded GitHub Actions result for the audited commit: typecheck passed, lint passed, production build passed, and Playwright reported 24 passed / 1 failed.
- The failing case is `reallocation proposal validates available funds and stays a draft`. The test expects an accessible status message when an amount exceeds the source balance, but the message is not exposed. Investigate the native input constraint/form submission path and retain an accessible validation message; do not weaken the test.
- Manual route/workflow QA and full visual QA have not yet been evidenced by this audit.

**Initial page status matrix**

| Product area | UI/source | Typed TypeScript contract | Playwright coverage | Initial status |
| --- | --- | --- | --- | --- |
| Overview | Present; illustrative/local state | Present | 7 tests | In progress |
| Budgets | Present; local draft/reallocation preview | Not found in TS contract directory; Markdown API contract exists | 9 tests; 1 failing | In progress |
| Expenses | Present; local preview workflows | Present | 9 tests | In progress |
| Approvals | Present; local preview workflow | Not found | None found | In progress |
| Notifications | Present; local notification state | Not found | None found | In progress |
| AI Personal Assistant | Present; predefined/local assistant behavior | Not found | None found | In progress |
| Reports & Analytics | Present; illustrative reporting data | Not found | None found | In progress |
| Financial Insights | Present; illustrative/local calculations | Not found | None found | In progress |
| Departments | Present; local create/detail behavior | Not found | None found | In progress |
| Team & Access | Present; local member/role preview behavior | Not found | None found | In progress |
| Project Budgets | Present; local preview workflow | Not found | None found | In progress |
| Vendor Management | Present; local vendor register | Not found | None found | In progress |
| Settings | Present; local settings state | Not found | None found | In progress |

**Confirmed issues to carry into implementation**

1. The dashboard stylesheet defines a light workspace palette (light canvas, white sidebar/panels/menus), while the plan requires a charcoal/near-black workspace. The dark tokens in `app/globals.css` currently cover route-state styling but do not make the dashboard shell dark. Resolve this with a focused token/surface correction that preserves layout and interactions.
2. The account menu's “Personal account” and “Manage account” actions only close the menu. They currently have no destination or meaningful disabled explanation.
3. The Budgets reallocation over-limit validation does not expose the expected accessible status message; see the failing Playwright case above.
4. Sample finance records and local state are embedded in page components. Introduce an explicit, labelled development fixture boundary and ensure production never silently presents fixtures as live records.
5. The page implementation is concentrated in `app/page.tsx`; refactor incrementally by domain only after shared behavior and regression coverage are protected.
6. Responsive CSS breakpoints exist, and some page specs check overflow at multiple widths. The full required viewport matrix has not been verified for all 13 areas.
7. Accessibility behavior is partially implemented (including some Escape/focus handling), but a complete keyboard, dialog focus, status announcement, and assistive-technology audit is outstanding.

### Follow-up audit — action inventory and deployment evidence (23 December 2026)

**Source reviewed:** `app/page.tsx`, `lib/page-routes.ts`, `app/[section]/page.tsx`, `app/globals.css`, `playwright.config.ts`, and the three existing Playwright specs.  
**Branch head at review:** `bf2b552112d822fd3ec1b5d9041bec1179f666b2`.  
**Important:** control counts below are static JSX source counts, not runtime-rendered totals; repeated rows and conditional branches can produce more rendered controls.

**Page-level control inventory**

| Product area / component | Static controls found | Existing behavior evidenced in source |
| --- | --- | --- |
| Overview (`Home`) | 7 buttons plus row actions; filter menu; CSV export | Create-budget and department navigation; expense status filter; export; View all; row opens `/expenses?expenseId=...`. |
| Budgets | 14 buttons, 2 forms, 5 inputs, 5 selects, 1 textarea | Create draft, details dialog, search/department/status filters, clear filters, CSV export, reallocation draft proposal and client-side validation. |
| Expenses | 13 buttons, 1 form, 6 inputs, 5 selects, 1 textarea | Search and filters, clear filters, CSV export, add-to-preview expense form, local receipt selection (not upload), review dialog, local status changes. |
| Approvals | 7 buttons, 1 input, 3 selects, 1 textarea | Review dialog, approve/reject local decision actions, close/dismiss notice. |
| Departments | 6 buttons, 1 form, 4 inputs | Add-to-preview department form, detail dialog, cancel/close. |
| Project Budgets | 7 buttons, 1 form, 6 inputs, 3 selects | New project-budget form and local details dialog. |
| Team & Access | 7 buttons, 1 form, 3 inputs, 5 selects | Role guide, invite-to-preview form, local suspend/restore member state; Owner suspend action disabled. |
| Vendor Management | 9 buttons, 1 form, 5 inputs, 4 selects | Add-vendor form, local vendor profile/details, notice dismissal. |
| Notifications | 10 buttons | All/Unread/Read filters, mark all read, per-notification read/unread toggle; records are local preview state. |
| AI Personal Assistant | 2 buttons, 1 form, 1 input | Prompt chips and send action call a predefined local reply function; not a live AI service. |
| Reports & Analytics | 1 button, 2 selects | CSV export and filter selections; data remains illustrative. |
| Financial Insights | 1 button, 2 selects | Expand/collapse insight signals and filter selections; data/calculations remain illustrative/local. |
| Settings | 3 buttons, 1 input, 6 selects | Local section tabs, local preference switches, local save state; no persistence service. |
| Shared Sidebar / Topbar | Navigation links, organization switcher, profile/admin menus, notification action | Main routes and admin routes use the shared route map. Help center and sign-out are explicitly disabled. Security & access routes into Settings. Topbar Personal account and Manage account currently only dismiss the menu and have no destination. |

**Cross-page journey evidence**

- Route configuration contains 13 page destinations: Overview, Budgets, Expenses, Approvals, Notifications, AI Personal Assistant, Reports & Analytics, Financial Insights, Departments, Team & Access, Project Budgets, Vendor Management, and Settings.
- The dynamic section route validates the section and returns not-found for unknown names; it renders the shared Home entry point.
- Existing Overview E2E tests cover navigation to Budgets, Departments, and Expenses, browser Back for the first two, and opening an expense record through the `expenseId` query parameter.
- The Expenses E2E spec covers local review and status changes, but it does not prove a real approval-detail route or a persisted approval decision.
- No dedicated E2E specs were found for Approvals, Notifications, AI Personal Assistant, Reports & Analytics, Financial Insights, Departments, Team & Access, Project Budgets, Vendor Management, or Settings.
- The eight required journeys in Section 4 are therefore **not yet verified end to end**. Several current page actions open local dialogs or mutate local state rather than navigate to a connected record/detail route.

### Cross-page journey probe audit — 23 December 2026

**Method:** Read-only inspection of the current app/page.tsx, lib/page-routes.ts, and existing Overview, Budgets, and Expenses Playwright specs. This is a source-level capability probe, not a claim that a browser journey passed.

| # | Required journey | Existing behavior found | Probe result / blocker |
| --- | --- | --- | --- |
| 1 | Overview → budget → department/project context → related expenses → return to budget | Overview can navigate to Budgets. Budgets exposes a details dialog with allocation, owner, department, and period. | **Partial / blocked:** the budget detail dialog has no navigable department, project, or related-expense destinations, and no return-to-budget context. |
| 2 | Expense → approval detail → decision/result → expense or approval list | Expenses can open a local review dialog and change a local preview status. Approvals has a separate local queue and decision dialog. | **Blocked:** the two pages do not share a record/detail route or common decision state. A local expense status change is not an approval workflow. |
| 3 | Department → department budget → related projects and expenses | Departments supports search, create-in-preview, and a local detail dialog with owner, members, and budget totals. | **Blocked:** department details do not link to the corresponding budget, project budgets, or filtered expenses. |
| 4 | Vendor → related spend/contract context → vendor directory | Vendor Management exposes a local vendor profile dialog containing sample contract status, renewal, spend-to-date, risk, and contact fields. | **Partial / blocked:** profile facts are displayed, but no related spend/contract records or detail destinations exist. Closing the dialog returns to the directory only. |
| 5 | Notification → referenced record/workflow → notification inbox | Notifications supports All/Unread/Read filters and local read/unread changes. The approval notification body references EXP-2048. | **Blocked:** notification rows and referenced IDs are not actionable links; there is no route from a notification to its expense or approval workflow. |
| 6 | Report or insight → relevant filtered source records | Reports & Analytics and Financial Insights expose local filters and CSV/expand interactions. | **Blocked:** no drill-through navigation to a filtered source register was found. |
| 7 | Team member → role/access context → team directory | Team & Access supports member search, role selection, status changes in preview, and a general role guide. | **Partial / blocked:** role information is editable inline and the role guide is generic; no member detail/access-context route exists. |
| 8 | Settings → save or cancel → return without losing the user's place | Settings has local tabs and a save action that briefly reports saved locally; preferences remain component state. | **Partial / blocked:** there is no cancel/dirty-state flow or return destination. The save action does not persist to a service and must not be represented as a server save. |

**Initial probe conclusion:** 0/8 journeys were end-to-end verified at the time of this source audit. This is the baseline finding, not the current implementation status. Follow-up implementation and test evidence is recorded below.

**Implementation order:** start with Journey 1 and define stable query-context conventions; then reuse the same route/context pattern for Journeys 2–7. Handle Journey 8 separately with explicit local dirty-state/save/cancel semantics and truthful preview messaging. Each journey must receive a dedicated Playwright test only after its intended frontend path exists.

- The Playwright config uses Desktop Chrome as its configured project. Existing specs manually check document overflow at 320, 375, 768, 1024, 1280, and 1600 px for Overview, Budgets, and Expenses only. This does not prove the full responsive acceptance matrix for all pages.

**Current deployment evidence**

- Vercel deployment for branch `feat/organization-switcher`, commit `bf2b552112d822fd3ec1b5d9041bec1179f666b2`, is now reported **READY**.
- Deployment URL: `https://wolverine-corporate-finance-65gdk58zw.vercel.app`.
- GitHub combined status for this documentation commit reports the Vercel check as success.
- No GitHub Actions workflow run was returned for this documentation-only commit. This deployment status is not evidence that the application's existing E2E suite passed on this commit.
- The latest recorded application CI evidence remains the earlier code commit and its 24-passed / 1-failed Playwright result documented above.

**Audit conclusion**

The application has a broad set of existing frontend screens and useful local preview interactions. It is not yet a connected finance product: domain data and mutations remain local/illustrative, many cross-page journeys are unverified, and most product areas lack dedicated E2E coverage. Keep the product UI and improve it incrementally; do not equate page presence or a successful Vercel deployment with functional completion.

**Phase 0 closeout still required**

- Finish the per-page component/action/route inventory, including every visible button, menu item, form, filter, row action, and empty/error state.
- Verify all 13 direct routes, refresh, browser Back/Forward, and all eight Section 4 journeys with dedicated Playwright tests.
- Verify cross-page query context, local preview decision continuity, notification drill-through, report/insight filtering, team access context, and Settings save/cancel return behavior.
- Capture full viewport and accessibility evidence for every page class.
- Confirm the current Vercel deployment result independently from the GitHub Actions result.
- Keep Phase 0 **In progress** until the corresponding automated and manual evidence exists. A journey implementation is not a verified journey until its test passes.


### Phase 0 journey remediation — implementation evidence (23 December 2026)

Implementation is underway on `feat/organization-switcher`. The following frontend navigation paths and acceptance coverage have been added:

- Budget detail → department context → project budgets → department expense register, with query-based context and a return path.
- Expense detail → corresponding approval review → local decision → expense detail, using browser-session preview state so the decision is reflected after route navigation without claiming backend persistence.
- Department detail → mapped department budget, projects, and expenses.
- Vendor profile → contract/spend context → vendor directory; profile values remain explicitly illustrative.
- Notification → related approval, budget, team member, or report workflow → inbox return path.
- Report department rows → matching department-filtered expense register; insight department drill-through remains a required verification item.
- Team directory → member role/access detail → directory.
- Settings → session-only preview save or cancel → prior route, with same-origin return-path validation.
- Added `e2e/workflows.spec.ts` with eight dedicated journey tests. These tests are pending CI execution; they are not yet recorded as passed.

**Important boundary:** session storage is used only to retain explicitly labelled browser-session preview state for the frontend journey. It is not server persistence, a real approval, an audit event, a payment, or an authorization control.

**Current status:** Phase 0 remains **In progress**. Do not mark any journey Verified until its corresponding Playwright test passes and any failures are fixed.

### Phase 1 — Shared frontend foundation

- Establish route conventions, dynamic titles, 404 behavior, loading/error boundaries, toast patterns, responsive shell, and design tokens.
- Establish typed domain contracts, data-access services/hooks, and the provider-agnostic API transport boundary.
- Establish explicit development fixture mode and production no-fake-data behavior.

### Phase 2 — First-use experience

- Complete account-entry UI, organization onboarding, first-project empty state, manual project setup, SDK setup, progress, validation, and recovery journeys.

### Phase 3 — Core finance workflows

- Complete Budgets, Expenses, Approvals, Departments, and Project Budgets as connected workflows.

### Phase 4 — Organization and vendor workflows

- Complete Team & Access, Vendor Management, and Settings, including permissions presentation, navigation, and state handling.

### Phase 5 — Intelligence and visibility

- Complete Overview, Notifications, Reports & Analytics, Financial Insights, and AI Assistant frontend contracts, data states, and connected navigation.

### Phase 6 — Engineering hardening

- Verify request deduplication, caching/invalidation, cancellation, error handling, rate-limit UX, future live-update contracts, security/privacy, accessibility, and performance.

### Phase 7 — Discoverability and final QA

- Complete applicable public SEO/GEO/AEO metadata and privacy-safe analytics.
- Run the full route and workflow audit, responsive matrix, automated tests, manual journeys, and release checklist.

---

## 20. Definition of Done

The frontend phase is complete only when all applicable conditions below are evidenced:

- All 13 existing product areas are implemented and verified—not merely present.
- Every visible interactive control works or is clearly disabled with an explanation.
- Required cross-page journeys, direct route access, refresh, and browser Back/Forward work.
- Loading, empty, error, not-found, permission, and recovery states are correct wherever applicable.
- No fabricated financial data or false operation-success claims appear in production behavior.
- Every data-consuming area has a documented typed backend contract.
- Onboarding and first-project/SDK setup are complete frontend journeys.
- Mobile, tablet, laptop, and large-desktop checks pass.
- The dark neutral visual system is consistent and green remains a restrained accent.
- Cache, deduplication, invalidation, cancellation, and future live-update boundaries are documented and tested where implemented.
- Frontend security and privacy checks are complete.
- Applicable SEO/GEO/AEO metadata and privacy-safe analytics are implemented.
- Build, lint, typecheck, automated tests, and manual route/workflow checks have recorded results.
- No unresolved critical or high-severity frontend defects remain.
- Changes are committed to the feature branch and reviewed before any merge.

**Frontend completion is not production readiness for a financial platform.** Real authentication, server-side authorization, persistence, accounting integrations, audit enforcement, backend security, and financial transaction processing require a separate backend and security phase.

---

## 21. Project working agreement

1. Frontend engineering and integration readiness only, until the user explicitly changes scope.
2. Work on one page or shared foundation at a time.
3. Report exactly what changed and what remains incomplete or blocked.
4. Do not claim a feature, route, test, deployment, or integration is complete without evidence.
5. Do not replace real workflows with decorative UI or fake success states.
6. Do not present fixture records or fabricated metrics as live company data.
7. Preserve existing working behavior and avoid unrelated rewrites.
8. Commit project changes to `feat/organization-switcher`.
9. Do not merge into `main` without explicit user approval.
10. Treat this Markdown file as the single authoritative implementation and acceptance plan. Update the tracked completion matrix and evidence as work progresses; do not create duplicate planning documents.

### Phase 0 verification update — 23 December 2026

**Application commit:** `e3c320e290b635636d260d0dcab5b1c150744134`  
**GitHub Actions run:** [#105](https://github.com/banerjeesayantan/wolverine-corporate-finance/actions/runs/51160923295) — **success**.  
**Vercel deployment:** [READY](https://wolverine-corporate-finance-5g4h1you1.vercel.app).

The complete CI job passed TypeScript, lint, production build, Playwright browser installation, and the browser acceptance suite.

**Playwright result: 37 passed, 0 failed.** The run explicitly reports all eight required cross-page journeys as passed:

1. Budget → department → project → expenses → budget return.
2. Expense → approval → decision → expense result.
3. Department → projects, budget, and related expenses.
4. Vendor profile → contract/spend context → directory.
5. Notification → referenced approval → inbox.
6. Report department drill-through → matching expenses.
7. Team member → role/access context → directory.
8. Settings save/cancel → previous view.

The same run also passed the route tests for all 13 product routes loading directly and surviving refresh, unknown-route recovery, browser Back/Forward, and horizontal-overflow checks across the configured viewport widths. Existing Budgets, Expenses, and Overview functional tests also passed.

**Journey status:** all eight automated journey tests are now verified on the application commit above. The earlier statement that the eight tests were pending CI is superseded by this result.

**Remaining Phase 0 work:** automated journey success does not replace the remaining page-by-page control inventory, full keyboard/screen-reader accessibility audit, full visual QA across page classes and required viewport matrix, runtime/error-recovery checks, and documented manual verification. The test suite's overflow coverage is not a complete visual/responsive audit. Continue to keep Phase 0 **In progress** until all closeout evidence is recorded.


### Account menu control correction — 23 December 2026

**Application commit:** `62676c587dc771972580562304aeae6cec7c544a`.  
**GitHub Actions run:** [#110](https://github.com/banerjeesayantan/wolverine-corporate-finance/actions/runs/51264156929) — **success**.  
**Vercel check:** success on the application commit.

The Personal account and Manage account menu actions no longer behave like working navigation when authentication/account-management integration is absent. Both controls are disabled and expose an explanation that authentication integration is required. The account-menu Playwright regression test opens the actual “Open personal account” trigger and verifies both disabled controls and the explanatory message.

CI #110 passed dependency installation, TypeScript, lint, production build, Playwright browser installation, and the browser acceptance tests. This resolves the misleading-action issue recorded in the earlier static inventory; that older inventory entry should be read as the baseline finding, not the current state.

**Phase 0 remains In progress.** This focused correction does not complete the remaining page-by-page control audit, accessibility audit, visual QA, runtime/error-recovery checks, or manual verification.



### Settings dirty-state correction — 23 December 2026

**Settings implementation commit:** `418515a5df49791bd32011aa0dec5387ae7f29b8`.  
**Browser-test correction commit:** `f260e5954eead4951f5d20170f367ab04c5ca608`.  
**GitHub Actions run:** [#115](https://github.com/banerjeesayantan/wolverine-corporate-finance/actions/runs/51268943584) — **success**.  
**Vercel check:** success on the verified browser-test correction commit.

The Settings page now keeps Save and Cancel disabled when there are no pending edits, enables both when a field changes, and restores the saved browser-session preview values when Cancel is used. After Save, the status explicitly states that the change is held in the browser-session preview and is not backend persistence. Editing again returns the page to its unsaved-changes state.

The Playwright regression test exercises the initial clean state, dirty state, save state, second edit, and cancel/restore behavior. The first CI attempt exposed an overly brittle test locator for the disabled Save button; the test was corrected to assert the actual primary Save control's disabled state. CI #115 then passed TypeScript, lint, production build, and the full Playwright acceptance suite.

**Phase 0 remains In progress.** This verifies the Settings dirty-state journey only; the wider page-by-page control inventory, accessibility audit, full visual QA, runtime/error-recovery checks, and manual verification remain open.


### AI Assistant accessibility correction — 23 December 2026

**Application commit:** `f3bc3da91d6902ebe87224b1bdfffd9703a353e1`.  
**Regression test commit:** `ce9fa7a34fed8fcfb5d31c607a9dc8b2379f41ff`.  
**GitHub Actions run:** [#118](https://github.com/banerjeesayantan/wolverine-corporate-finance/actions/runs/51269582120) — **success**.  
**Vercel check:** success on the verified regression-test commit.

The AI Assistant's conversation container is now exposed as an accessible live log with an explicit accessible name, polite announcement behavior, and relevant-additions updates. Suggested prompt controls are explicitly non-submit buttons. A Playwright regression test selects a suggested prompt and verifies both the submitted question and assistant response appear in the conversation log.

CI #118 passed dependency installation, TypeScript, lint, production build, Playwright browser installation, and the browser acceptance suite. The Vercel check also succeeded.

**Phase 0 remains In progress.** This focused accessibility correction does not replace the full keyboard and screen-reader audit across all page classes, visual QA, runtime/error-recovery checks, or documented manual verification.

## 22. Deep-surface audit and operational data-monitor standard

The audit must recurse beyond the primary route content. A product area is not complete until its secondary and conditionally rendered surfaces have been inspected and verified.

### Surfaces included in the audit

- Every route and nested route, including direct links and refresh behavior.
- Every tab, settings subsection, accordion, contextual menu, account/admin menu, dropdown, popover, tooltip, drawer, modal, and confirmation surface.
- Hidden or role/context-triggered controls, empty states, filtered states, and alternate workflow states.
- All table row actions, chart drill-throughs, notification destinations, breadcrumb/return paths, and keyboard-only interaction paths.
- All Settings sections: General, Preferences, Notifications, and Security & access; include the Admin menu shortcut and direct-link behavior.

### Backend-reflective screen requirements

Every screen that displays business or financial data must identify its authoritative future data source through a typed domain contract and service boundary. Its UI must be capable of reflecting:

- The active organization/workspace and relevant record scope.
- The query/filter/sort/pagination context applied to the visible data.
- A meaningful data freshness indicator or last-updated timestamp where freshness matters.
- Loading, empty, filtered-empty, error, stale, disconnected, permission-denied, and recovery states as applicable.
- A safe retry/refresh path and clear drill-through to the underlying records.
- Server-confirmed mutation outcomes only; no local preview action may masquerade as a persisted approval, payment, invitation, setting, or audit event.

High-frequency or operationally sensitive views must be designed for frequent updates without implying real-time delivery before a backend transport is connected. Define future polling or push-event freshness expectations in the relevant domain contract. Handle stale, delayed, duplicate, and out-of-order updates explicitly. The frontend alone cannot establish authoritative financial state or production concurrency safety.

### Information hierarchy and visual restraint

- Each screen should have one clear primary job and show only the metrics, fields, and actions needed for that job.
- Prefer concise summaries with drill-through over repeating the same values in multiple cards, charts, tables, and badges.
- Do not add charts, KPI tiles, labels, status pills, dividers, or icon decorations unless they improve an operational decision.
- Use a consistent, restrained icon vocabulary; icons must clarify an action or category and must not replace accessible text labels.
- Keep the existing dark neutral design language, disciplined spacing, legible typography, and restrained semantic accent colors.
- Preserve whitespace and readable table density; do not compress important financial figures or overload screens with decorative data.
- Visual QA must assess hierarchy and information density as well as alignment, contrast, and responsive layout.

### Current Settings deep-navigation work

- The existing Settings workspace contains General, Preferences, Notifications, and Security & access sections.
- The Admin menu exposes a direct Security & access shortcut; account/authentication operations remain unavailable until their integrations exist.
- Settings subsections are being made addressable through the `section` query parameter so a deep link, refresh, and browser history can restore the selected subsection.
- This is frontend navigation readiness only. Security status cards describe missing integrations; they do not represent active authentication, authorization, or audit enforcement.
- Regression coverage for direct Security access, switching to Preferences, and browser Back is added and awaits CI verification.

**Acceptance rule:** Do not mark a page complete after inspecting only its default view. Record the route, nested surfaces, actions, data contract, freshness/state behavior, responsive/accessibility checks, and test evidence. Keep the existing frontend-only scope; this section does not authorize backend implementation.

---

## 23. User clarification — real operational frontend and restrained design

The user confirmed that Wolverine is intended to become the real frontend of a fintech SaaS product, not a demo. The existing design and planning are accepted; improvements must deepen functionality and integration readiness without changing the product into an over-designed dashboard.

- Audit all primary and hidden/nested product surfaces, not just the default pages.
- Build every data-consuming screen as a backend-reflective workspace with clear typed data ownership and freshness/recovery behavior.
- Never label fixture or browser-session preview data as live backend data.
- Avoid over-saturated information density, unnecessary charts/KPIs, excessive badges, decorative icons, and visual clutter.
- Keep the existing visual identity and frontend-only/backend-pending boundary.
- Actual production data reflection, high-frequency update behavior, authorization, and concurrency guarantees remain unverified until their backend services are connected and tested.

---

## 24. Source-level product audit and consolidation proposal — 2026-12-23

**Audit status:** Initial source-level audit completed. Full interactive, accessibility, and visual verification remains in progress. No product routes have been removed or merged as part of this audit.

### 24.1 Existing route decisions

| Existing area | Audit decision | Required capability preservation |
|---|---|---|
| Overview | Keep | Organization-level financial position and decision-useful summaries. |
| Budgets | Keep | Budget ownership, allocations, utilization, commitments, variance, and reallocation workflow. |
| Expenses | Keep | Expense register, claim detail, receipt metadata, policy context, and status. |
| Approvals | Keep | Review queue, decision context, and approval outcome. |
| Notifications | Keep | Actionable events linked to their source workflows. |
| AI Personal Assistant | Defer from primary navigation pending a real model integration, or retain only as explicitly labelled preview | Do not imply model reasoning, live financial context, or authoritative recommendations from scripted responses. |
| Reports & Analytics | Keep as the reporting destination | Preserve reporting filters, comparisons, exports, and source-record drill-through. |
| Financial Insights | Merge into Reports & Analytics (proposal; not yet applied) | Preserve priority signals, exposure analysis, and recommended review actions as a clearly separated insights area within Reports. |
| Departments | Keep | Department ownership, budget responsibility, projects, and related expenses. |
| Team & Access | Keep | Member directory, presentation-level roles, and future access integration boundary. |
| Project Budgets | Merge into Budgets (proposal; not yet applied) | Preserve project allocations, commitments, forecasts, project detail, and department context as a project-level view within Budgets. |
| Vendor Management | Keep | Supplier profile, contract/renewal context, ownership, risk context, and related spend. |
| Settings | Keep | Organization profile, preferences, notification preferences, and clearly non-authoritative security integration status. |

### 24.2 Proposed navigation simplification — pending product approval

- **Workspace:** Overview, Budgets & Projects, Expenses, Approvals, Notifications.
- **Intelligence:** Financial Reports & Insights.
- **Organization administration:** Departments, Team & Access, Vendor Management, Settings.
- **AI Assistant:** Keep out of the primary navigation until it is backed by a real model and explicitly authorized financial context; if shown before then, label it as a preview.

This is a proposed information architecture, not an implementation instruction. Do not delete routes, change route ownership, or remove capabilities until the user confirms the consolidation. Existing URLs should remain compatible through redirects or aliases if consolidation is approved.

### 24.3 Implementation truth found in the current source

- Expenses, approvals, projects, vendors, notifications, and settings currently rely on illustrative records or browser-local state for at least some visible workflows.
- Receipt selection is not a backend upload; expense/approval changes are local preview state; project/vendor creation does not create backend records; notification read state is local; settings persistence is limited to browser session storage.
- The AI Assistant response builder is scripted and uses illustrative figures; it is not connected to a live model or finance data service.
- Reports and Financial Insights use illustrative sample datasets. They must not be represented as live company reporting or authoritative financial advice.
- Existing typed contracts cover approvals, expenses, and overview; budget and remaining domain contracts require a systematic completeness audit.
- The frontend must continue to label preview data and avoid claims of server persistence, authorization, approval execution, payment, or live updates.

### 24.4 CI failure evidence and first corrections

The audited GitHub Actions run **#141** (run ID `51282062091`) recorded 57 passing browser tests and 3 failures. TypeScript, lint, and production build passed. The failures were:
1. Overview document width reached 387px at a 320px viewport.
2. The all-routes responsive test hit the same Overview overflow.
3. The Settings history test expected one Back action to skip the General-section history entry, although each section selection currently pushes a distinct history entry.

Corrections committed on `feat/organization-switcher`:
- Constrain the budget chart's horizontal gridline width to the available mobile viewport instead of extending it by a fixed 300px.
- Correct the Settings history acceptance test to verify both Back steps (Preferences → General → Security), preserving the existing section-navigation behavior.

These corrections are awaiting a fresh, non-cancelled CI result. They are not considered verified until the latest workflow passes.

### 24.5 Next implementation sequence

1. Obtain a fresh CI result for the mobile chart and Settings history corrections; fix any remaining browser failures rather than weakening acceptance coverage.
2. Complete the full control-by-control audit across all retained workflows, including keyboard/touch, pending, validation, error, empty, permission, and recovery states.
3. Finish the route and capability map; obtain approval before applying the proposed route consolidation.
4. Complete the typed contract and data-access boundary audit for every domain.
5. Verify the eight end-to-end business journeys and responsive coverage across all supported viewport classes.
6. Record frontend test evidence, deployment status, and visual verification separately. Keep Phase 0 In Progress until every acceptance criterion is evidenced.
