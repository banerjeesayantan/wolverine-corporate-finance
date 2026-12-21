# Wolverine AI — Frontend Completion Master Plan

**Project:** Wolverine AI — Corporate Finance & Budget Management Platform  
**Repository:** `banerjeesayantan/wolverine-corporate-finance`  
**Working branch:** `feat/organization-switcher`  
**Scope:** Frontend engineering and frontend integration readiness only  
**Status:** Planning baseline — implementation and verification are tracked separately

---

## 1. Mission and scope

Complete the existing Wolverine AI frontend as a coherent, production-quality corporate fintech experience. The current set of pages is the starting point; the goal is not to add more page shells. Every existing page, component, control, route, and user journey must behave correctly.

**Backend implementation is explicitly out of scope for this phase.** Do not build database tables, server APIs, payment execution, authentication services, or backend infrastructure as part of this frontend plan. Instead, define precise, documented frontend contracts and integration boundaries so a future backend can connect without redesigning the interface.

### Non-negotiable product rules

1. No dead buttons, decorative controls that appear actionable, broken links, or fake success states.
2. No fabricated financial figures or sample records presented as real company data.
3. No component should be isolated if a user reasonably expects it to navigate to a related workflow.
4. Every route must support loading, empty, error, not-found, and return/navigation states where applicable.
5. Every page must work across mobile, tablet, laptop, and desktop layouts.
6. Preserve the established dark, neutral visual identity. Green is a restrained semantic accent, not a page background or large surface color.
7. Do not merge this work into `main` without explicit approval.

---

## 2. Existing page inventory

Audit and complete the existing pages; do not create duplicate pages merely to satisfy this plan.

- Overview
- Budgets
- Expenses
- Approvals
- Notifications
- AI Personal Assistant
- Reports & Analytics
- Financial Insights
- Departments
- Team & Access
- Project Budgets
- Vendor Management
- Settings

For every page, record its route, purpose, components, user actions, navigation destinations, data requirements, loading/empty/error states, and completion evidence.

---

## 3. Functional component completion

Every component that looks interactive must perform its advertised action.

For each page, inspect:

- Header actions, tabs, breadcrumbs, filters, search, sort, pagination, tables, cards, charts, menus, dialogs, drawers, forms, dropdowns, toggles, tooltips, and contextual actions.
- Create, view, edit, cancel, submit, retry, export, approve, reject, archive, and delete interactions where those actions are part of the product workflow.
- Disabled, pending, validation, success, failure, and permission-denied states.
- Keyboard interaction, focus visibility, escape-to-close, and accessible labels.
- Duplicate submissions and repeated clicks.

A control must either execute a real frontend action, navigate to a real destination, or be visibly disabled with a clear explanation. Remove or relabel controls that are not implemented. Never show a success toast unless the relevant operation actually succeeds at the frontend integration boundary.

### Component acceptance rule

A component is complete only when its action, state transitions, validation, failure behavior, accessibility, responsive behavior, and destination (if any) have been tested.

---

## 4. Navigation and cross-page workflows

Create and maintain a route and interaction map for all 13 pages.

- Every clickable card, row, chart segment, notification, breadcrumb, action menu item, and related-record reference must navigate to the correct destination when its design implies navigation.
- Pass the relevant record identifier and supported filter/context through route parameters or query parameters; do not rely on fragile hidden component state.
- Browser Back and Forward must work.
- Directly opening or refreshing a nested route must work.
- Preserve useful list context when returning from a detail view (search, filters, page, and selected tab where appropriate).
- Provide clear breadcrumbs or back actions for deep workflows.
- Prevent accidental navigation from nested buttons or interactive table rows.
- Unknown routes must render a designed 404 page with a working route back to Overview or another safe destination.
- Avoid redirect loops and broken return destinations.

### Required cross-page journeys

At minimum, verify these connected journeys:

1. Overview → budget → department/project context → related expenses → return to budget.
2. Expense → approval detail → decision result → expense/approval list.
3. Department → department budget → related projects and expenses.
4. Vendor → related spend/contract context → return to vendor directory.
5. Notification → referenced record or workflow → return to notification inbox.
6. Report/insight → relevant filtered source records.
7. Team member → role/access context → return to team directory.
8. Settings → save/cancel → return without losing the user's place.

Do not create a destination route that does not exist. If a workflow needs a new detail route, document and implement it as part of the owning page's completion.

---

## 5. Backend-ready frontend contracts (no backend implementation)

All data-consuming UI must use a clearly defined data-access boundary rather than embedding records directly in page components.

For each domain, document:

- TypeScript request and response types.
- Endpoint method and path.
- Query parameters, filters, sort fields, pagination and search semantics.
- Required identifiers and organization/workspace context.
- Success response shape and error response shape.
- Loading, empty, partial, unauthorized, forbidden, not-found, conflict, validation, rate-limit, and server-error behavior.
- Mutation payload, response, idempotency expectations, and cache invalidation rules.
- Which page/component consumes the contract.

### Initial API contract domains

- Organization and workspace setup
- User profile and membership
- Departments
- Budgets and budget allocations
- Expenses and receipts metadata
- Approval queues and approval decisions
- Projects and project budgets
- Vendors and vendor records
- Notifications
- Reports and analytics
- Financial insights
- AI assistant conversations and authorized context
- User preferences and settings

Use a typed API client/service layer and domain-specific hooks. UI components must not construct endpoint URLs ad hoc or call network primitives independently.

**No fake live data:** until a real backend is connected, use explicit development fixtures only when a developer intentionally enables them. Clearly label fixture mode. Production mode must never silently fall back to fixtures. When data is unavailable, render an honest empty, loading, or connection/error state.

---

## 6. Loading, empty, error, and recovery experience

Implement a consistent state model across the product.

- Initial route loading and page-level skeletons.
- Component-level loading for independent widgets.
- Button-level pending state for mutations.
- Empty states with a clear next action (for example, create a budget or connect a project).
- Error states with safe, understandable messages and retry where retry is valid.
- Not-found states for missing/deleted records.
- Offline/connection-loss feedback where detectable.
- Permission-denied states that do not expose protected information.
- Suspense/loading boundaries and route-level error boundaries where appropriate.
- Avoid layout shifts and prevent stale content from being mistaken for current data.
- Do not show an infinite spinner when a request fails or has no data.

Use consistent skeletons and loading indicators that match the dark visual system. Preserve user-entered form data when safe to do so after recoverable failures.

---

## 7. Responsive product experience

Every route and interaction must be fully responsive, not merely scaled down.

Test at minimum:

- Small mobile: 320–375 px
- Standard mobile: 390–430 px
- Tablet: 768–1024 px
- Laptop: 1280–1440 px
- Large desktop: 1600 px and above

Requirements:

- No horizontal page overflow.
- Tables adapt through prioritised columns, responsive rows/cards, or controlled horizontal scrolling within the table region.
- Sidebar and navigation work on touch devices.
- Dialogs and drawers fit the viewport and remain usable with the mobile keyboard open.
- Forms, charts, filters, tooltips, menus, and date controls remain usable on touch.
- Tap targets are appropriately sized.
- Text remains readable without clipping or overlapping.
- Charts resize and expose useful summaries/legends on narrow screens.
- Respect reduced-motion preferences.

Do not treat a desktop screenshot as evidence of mobile completion.

---

## 8. Visual system and interaction states

### Theme direction

- Use a ChatGPT-like charcoal/near-black neutral foundation.
- Avoid green-tinted page backgrounds, green gradients, and large green panels.
- Reserve the established green accent for primary actions, small indicators, selected states, links, concise emphasis, and meaningful success/status messaging.
- Keep surfaces, borders, dividers, and hover states neutral and dark.
- Hover, focus, active, selected, disabled, and pressed states must remain within the dark theme; no unexpected white hover panels or white command areas.
- Maintain consistent typography, spacing, radii, elevation, and icon sizing.
- Ensure contrast and visible focus states.

### Notifications and transaction feedback

Use consistent toast/pop-up feedback when an action completes, fails, or needs attention. Examples include expense submitted, approval recorded, budget saved, vendor created, and settings updated. Toasts must reflect actual operation outcomes, avoid duplicate messages, be accessible to assistive technology, and not replace important inline validation.

---

## 9. Account creation, onboarding, and first-use setup

Design the complete frontend journey:

1. Account creation/sign-in entry.
2. Initial profile and organization setup.
3. Workspace/company details.
4. First organization/project setup.
5. Optional SDK connection/setup flow.
6. Setup progress/loading experience.
7. Successful setup confirmation.
8. First useful landing page.

The first-use experience must be smooth, explain what is happening, show meaningful progress where available, and handle refresh, cancellation, failure, and resume states.

Do not imply that an account, organization, or project has been created until the connected service confirms it. For this frontend-only phase, build the screens, validation, route flow, and typed integration contracts; do not implement an authentication backend.

---

## 10. First project / SDK setup state

When a newly onboarded user has no project:

- Show a purposeful empty state, not a broken dashboard or fabricated project.
- Offer two clear paths: create a project manually, or connect/configure the SDK.
- Explain what the SDK connection enables and what permissions/configuration it requires.
- Provide setup instructions, copyable configuration values only when safe, connection progress, validation feedback, success, and recovery states.
- Support returning users who have started but not completed setup.
- Do not display a completed project until the integration confirms it.
- Do not expose secret keys or credentials in browser-visible UI, logs, URLs, or analytics.

This is a priority first-run workflow and must be designed before polishing secondary dashboard details.

---

## 11. Identity, request deduplication, and token efficiency

The frontend must be prepared to avoid unnecessary repeated work without inventing identity or weakening authorization.

- Use the authenticated account/user identifier returned by the future identity provider; never treat a client-generated ID as proof of identity.
- Keep organization/workspace context explicit in the client data layer.
- Deduplicate identical in-flight read requests.
- Cache safe read responses with explicit freshness and invalidation rules.
- Reuse previously fetched data across navigation where it remains valid.
- Avoid refetching the same data on every component render or route revisit.
- Debounce search and filter inputs where appropriate.
- Use pagination or incremental loading for large lists.
- Use stable query keys that include relevant organization, user, filter, and record context.
- Mutations must not be incorrectly deduplicated; use idempotency keys for operations where the future API contract supports them.
- Clear or isolate cached user/organization data on sign-out or workspace switch.
- Never cache sensitive financial responses in unsafe persistent browser storage.

The backend remains responsible for authorization and authoritative identity.

---

## 12. Frontend security and fintech data handling

Treat all financial and organization data as sensitive.

- Do not place secrets, private API keys, service credentials, or privileged tokens in client bundles.
- Do not trust client-side role checks as authorization; they are presentation guards only.
- Do not put sensitive data in query strings, browser logs, analytics payloads, or error messages.
- Avoid unsafe HTML rendering and validate/sanitize user-controlled display content.
- Use safe form handling and clear validation.
- Prevent accidental double submission and unsafe destructive actions.
- Mask or minimise sensitive values where appropriate.
- Clear sensitive in-memory state when the user signs out or switches organization.
- Ensure cached data is scoped and invalidated correctly.
- Avoid leaking one organization's records into another organization's view.
- Make session-expired and permission-denied states clear without exposing protected records.
- Keep dependency and frontend security checks in the engineering checklist.

Security-sensitive operations must be enforced by the future backend; the frontend must never claim that client-side checks alone secure financial data.

---

## 13. API transport, live updates, and future scalability readiness

Prepare a clean frontend integration layer for future HTTP and real-time communication without implementing backend infrastructure now.

- Centralise API transport, base URL configuration, headers, timeout, cancellation, and error normalisation.
- Support request cancellation when a page/component unmounts or a query becomes obsolete.
- Define typed interfaces for future WebSocket/SSE events and connection lifecycle.
- Plan reconnect behavior with bounded exponential backoff and jitter.
- Show connection state when live updates are essential to the screen.
- Handle duplicate, delayed, and out-of-order events safely.
- Define client-side handling for server rate-limit responses, including Retry-After where provided.
- Apply backoff and prevent aggressive retry loops.
- Use pagination/virtualisation for large data sets.
- Keep real-time event subscriptions scoped to the active organization and user.
- Ensure the UI remains usable when live updates disconnects and can recover.

No socket server, queue infrastructure, or backend rate limiter is to be built in this frontend phase. Document the event and transport contracts so those services can be connected later.

---

## 14. SEO, GEO, AEO, and analytics

Implement discoverability and measurement appropriate to a secure B2B fintech application.

### SEO

- Unique page titles and descriptions for public/indexable pages.
- Correct canonical URLs where applicable.
- Open Graph and social sharing metadata.
- Favicon and product identity consistency.
- Sitemap and robots policy for public pages.
- Structured data only where accurate and appropriate.
- Authenticated financial workspaces must not be indexed.

### GEO and AEO

- Use clear, accurate product and company descriptions on public-facing pages.
- Structure public content with semantic headings and concise answerable explanations.
- Add relevant structured metadata only when it reflects real content.
- Keep product naming and descriptions consistent across public pages.
- Do not expose private workspace data to crawlers or answer engines.

### Analytics

- Add a provider-agnostic analytics interface and documented event taxonomy.
- Track meaningful product events such as onboarding step completion, navigation, form validation failure, workflow start/completion, and feature usage.
- Use consent and privacy controls appropriate to the deployment.
- Never send financial amounts, account identifiers, personal records, receipt contents, credentials, or sensitive free-text fields to analytics.
- Keep analytics disabled or safely no-op until configured.
- Do not fabricate traffic, conversion, or usage metrics. Display analytics only when real measured data is available.

---

## 15. Header, favicon, and page identity

- Show the Wolverine AI favicon and product identity consistently in the dashboard shell.
- Use a dynamic document title on each route.
- The title format should identify both the product and the active destination, for example: `Wolverine AI | AI Assistant`, `Wolverine AI | Budgets`, or `Wolverine AI | Vendor Management`.
- Keep the product mark/name consistent in the shell while allowing page-specific titles.
- Ensure title and metadata update correctly on client-side navigation and direct page loads.

---

## 16. Accessibility and usability

- Use semantic landmarks, headings, buttons, links, labels, and form controls.
- Ensure keyboard-only navigation across sidebar, menus, dialogs, tables, and forms.
- Provide visible focus indicators in the dark theme.
- Manage focus when opening/closing dialogs and drawers.
- Announce asynchronous status and toast feedback accessibly.
- Provide meaningful alternative text for informative images and labels for icon-only controls.
- Do not communicate status through color alone.
- Respect reduced-motion preferences and browser zoom.
- Validate forms with actionable inline messages.

---

## 17. Frontend architecture and code quality

- Keep page components focused on composition, not transport or data transformation.
- Use reusable domain components with clear ownership and typed props.
- Separate route configuration, domain types, API contracts, data hooks, UI components, and shared state.
- Avoid giant page files and duplicated state logic; refactor incrementally without redesigning working screens unnecessarily.
- Use stable keys and predictable state transitions.
- Avoid unnecessary rerenders and expensive recalculation.
- Use lazy loading/code splitting for heavy routes or visualisations when beneficial.
- Define clear boundaries for charts, tables, forms, modals, notifications, and data states.
- Keep dependency choices deliberate and compatible with the current application stack.
- Do not introduce a new state-management or data-fetching library without a concrete need and migration plan.

---

## 18. Page-by-page completion matrix

Create a tracked matrix for all 13 existing pages. For each page, mark each item as **Not started**, **In progress**, **Blocked**, or **Verified**:

- Page shell and responsive layout
- Data contract and typed domain model
- Loading, empty, error, and retry states
- Search, filters, sorting, and pagination
- Every visible action works
- Form validation and pending states
- Create/view/edit/detail workflows as applicable
- Cross-page navigation and return behavior
- Toast and transaction feedback
- Keyboard/accessibility checks
- Mobile/tablet/desktop checks
- No fabricated production data
- Automated tests and manual verification evidence

A page is not complete because it renders. It is complete only when the applicable checklist is verified.

---

## 19. Recommended implementation sequence

Work incrementally and review each stage before moving to the next. Do not attempt a risky all-pages rewrite.

### Phase 0 — Frontend audit and baseline
- Inspect all 13 pages, shared components, route structure, styles, and existing dependencies.
- Identify dead controls, fake data, missing states, navigation defects, duplicated code, and responsive problems.
- Build the page/component/action/route inventory.
- Record current build, lint, typecheck, and test results without assuming they pass.

### Phase 1 — Shared foundation
- Establish route conventions, page titles, 404, loading boundaries, error boundaries, toast system, responsive shell, and design tokens.
- Establish typed domain contracts and the provider-agnostic API client boundary.
- Establish explicit fixture/development mode and production no-fake-data behavior.

### Phase 2 — First-use experience
- Complete account-entry UI, organization onboarding, project empty state, manual project creation UI, SDK setup UI, progress, and recovery flows.

### Phase 3 — Core finance workflows
- Complete Budgets, Expenses, Approvals, Departments, and Project Budgets as connected frontend journeys.

### Phase 4 — Organization and vendor workflows
- Complete Team & Access, Vendor Management, and Settings, including navigation and state handling.

### Phase 5 — Intelligence and visibility
- Complete Overview, Notifications, Reports & Analytics, Financial Insights, and AI Assistant integration contracts and honest data states.

### Phase 6 — Engineering hardening
- Complete request deduplication/caching, error handling, cancellation, rate-limit UX, future real-time contracts, security review, accessibility, and performance work.

### Phase 7 — Discoverability and final QA
- Complete public SEO/GEO/AEO metadata, privacy-safe analytics, route audit, responsive matrix, automated tests, manual journeys, and release checklist.

The order may be adjusted after the audit if a shared dependency blocks a page, but work must remain traceable and reviewed one step at a time.

---

## 20. Definition of Done

The frontend phase is complete only when:

- All 13 pages are implemented and verified, not just present.
- Every visible interactive control has a working action or is clearly disabled with an explanation.
- All required cross-page journeys work, including direct route access and browser Back/Forward.
- No route has a broken loading, empty, error, 404, or recovery experience.
- No fake financial data is presented as real.
- Every data-consuming component has a documented typed backend contract.
- Onboarding and first-project/SDK setup are complete frontend journeys.
- Mobile, tablet, laptop, and desktop layouts pass the responsive matrix.
- Dark neutral visual design is consistent; green is restrained to intentional accent usage.
- Frontend caching, deduplication, invalidation, cancellation, and future live-update boundaries are documented and tested where implemented.
- Security and privacy checks are completed for client-side behavior.
- SEO/GEO/AEO metadata and privacy-safe analytics are implemented where applicable.
- Build, lint, typecheck, automated tests, and manual route/workflow checks have recorded results.
- No unresolved critical or high-severity frontend defects remain.
- Work is committed to the feature branch and reviewed before any merge.

**Important:** Passing this frontend plan does not mean the fintech product is production-ready. Real authentication, authorization, persistence, accounting integrations, audit enforcement, server-side security, and financial transaction processing require a separate backend and security phase.

---

## 21. Working rules for this project

1. Frontend only until the user explicitly changes scope.
2. Work one page or shared foundation at a time; report exactly what changed.
3. Do not claim a component, route, test, deployment, or integration is complete without evidence.
4. Do not replace real product workflows with decorative UI.
5. Do not introduce fake records or fake financial metrics into production behavior.
6. Preserve the existing working product and avoid unrelated rewrites.
7. Commit changes to `feat/organization-switcher`.
8. Never merge to `main` without explicit user approval.
