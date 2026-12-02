# 09 — Technical refreshers

Short, defensible answers (30–60 seconds). The tech round already covered depth; here a Director checks that you can **explain clearly and connect to decisions**. If they want more, they'll ask. Always end with a "when I'd use it / what I'd watch" line.

## React

**How rendering works.** A component re-renders when its state changes, its parent re-renders, or a context it reads changes. React renders a new tree, diffs it against the previous one (reconciliation), and commits only the DOM changes. Re-rendering isn't automatically a problem; expensive re-renders on hot paths are.

**Unnecessary re-renders.** New object/array/function props every render, context values that change identity, state lifted too high, one large context or store subscribed broadly. Fix the structure first (move state down, split contexts, select narrowly), then memoize.

**`memo` / `useMemo` / `useCallback`.** `memo` skips re-rendering a component when props are shallow-equal; `useMemo` caches a computed value; `useCallback` caches a function identity. They only help when something downstream compares identity. Counterproductive when everything is memoized by default: more code, comparison cost, stale dependency bugs. The React Compiler is reducing the need for manual memoization.

**Large lists.** Virtualization (render only visible rows), pagination or infinite scroll, stable keys, avoid heavy work per row, defer non-urgent updates (`useDeferredValue`, `startTransition`) for filtering.

**Forms.** Uncontrolled inputs with a form library (React Hook Form) for large forms; schema validation (Zod) shared with API types; accessible errors (associated labels, `aria-describedby`, focus first error).

**Reusable components.** Small API, composition over configuration (children/slots instead of 20 boolean props), accessible by default, controlled/uncontrolled support where needed, documented in Storybook with states.

**TypeScript contracts.** Types at the boundaries: API responses validated with Zod at runtime, inferred types downstream; discriminated unions for states (`idle | loading | success | error`) instead of loose booleans; strict mode; no `any` on public interfaces.

**Errors and loading.** Error boundaries per section, not just the whole app; Suspense for loading where the data layer supports it; empty, error, slow and partial states designed with UX, not left as afterthoughts.

**RSC and client boundaries (Next.js App Router).** Server Components fetch data and render without shipping JS; Client Components (`"use client"`) for interactivity and browser APIs. Keep the boundary low in the tree, pass serializable props, avoid fetching on the client what the server can render. Watch for: accidentally making large trees client components, secrets leaking into client bundles, caching semantics. `[CONFIRM: A3 — which router did Playboard use?]`

## State management

| Kind             | Examples                                        | Tool                                                                       |
| ---------------- | ----------------------------------------------- | -------------------------------------------------------------------------- |
| Server state     | Products, inventory, user profile               | React Query / SWR / RSC — cached, invalidated, refetched                   |
| App/client state | Cart badge, session, feature flags, preferences | Small store (Zustand, Redux Toolkit) or Context for rarely-changing values |
| UI state         | Modal open, input value, tab                    | Local `useState`                                                           |
| URL state        | Filters, sort, page                             | Search params — shareable, back/forward works                              |

Choosing: Context for low-frequency global values (theme, auth); Redux Toolkit when the team wants strict patterns, devtools and lots of shared, complex client logic; Zustand for light shared state with selectors; MobX if the team likes reactive models (similar to Vue reactivity). The biggest mistake: putting server data into a global client store and syncing it by hand.

## Performance

**Investigating a slow app.** Reproduce and measure first: RUM (field data) to see who's affected, then Lighthouse/WebPageTest and the Performance panel to see why. Classify: network (bytes, requests, TTFB), JS (parse/execute, long tasks), rendering (layout shifts, re-renders). Fix the biggest win for the most users first, then add a budget so it doesn't regress.

**Core Web Vitals.** LCP (largest content visible, target < 2.5s): optimize hero image, server response, render-blocking resources, preload. INP (responsiveness, < 200ms): break long tasks, less JS on interaction, defer work. CLS (< 0.1): size images/ads, reserve space, avoid late-injected content.

**Code splitting.** Route-level by default; component-level for heavy, below-the-fold or rarely-used features (editors, maps, 3D); prefetch on intent (hover, add-to-cart → checkout).

**Bundle size.** Analyze (bundle analyzer), remove duplicates, replace heavy libraries, tree-shakeable imports, avoid shipping server-only code, set budgets in CI.

**Caching.** CDN for static and ISR pages; HTTP cache headers (`immutable` for hashed assets, `stale-while-revalidate`); client query cache with clear invalidation; service worker only if there's a real offline need.

**Images.** Responsive `srcset`, modern formats (AVIF/WebP), correct dimensions, lazy-load below the fold, priority for the LCP image, image CDN.

**Measuring real UX.** RUM with Web Vitals by page type, device and market; tie to business metrics (conversion by LCP bucket).

**Accessibility.** Semantic HTML first, keyboard navigation, focus management in modals and route changes, labels and errors, contrast, reduced motion. Automated checks (axe in CI and Playwright) catch maybe a third of issues; the rest needs manual and screen-reader testing. Your UX/UI training is a natural lead-in. Mention the European Accessibility Act (applies to e-commerce in the EU since June 2025) as a business reason, not just ethics.

## Testing and quality

**Strategy.** Testing trophy: static checks (TS, lint) → many integration tests (component + logic with mocked network, Testing Library) → a few E2E tests on critical journeys → targeted unit tests for pure domain logic.

**Unit vs integration.** Unit: pure functions, domain rules, reducers, formatters. Integration: a component or feature as the user uses it, with network mocked (MSW). E2E: real browser, real or staging backend, critical paths only (login, search, add to cart, checkout).

**Playwright vs Cypress.** Playwright: multi-browser including WebKit, parallelism, multiple tabs/origins, traces; my default for new projects. Cypress: great DX and time-travel debugging, but more limits on multi-tab/origin and parallelism without its cloud.

**Flaky E2E.** Use auto-waiting locators by role/label, never fixed sleeps; isolate test data; control the network for non-critical dependencies; run in CI with retries plus flake reporting, and fix or quarantine flaky tests quickly instead of normalizing reruns.

**Quality during migration.** E2E tests written against user behavior (not implementation) can run against both old and new versions: parity tests. `[CONFIRM: A3]`

**CI quality gates.** Type check, lint, unit/integration tests, build, bundle-size budget, E2E smoke on preview deploy, accessibility checks, dependency audit. Fast feedback first; slow suites in parallel or on merge.

## DevOps and production

**Ownership in production.** You build it, you run it: you know your error rates and vitals, you're alerted on what you shipped, you can roll back, and you follow up incidents with fixes, not just patches.

**Investigating incidents.** Stabilize first (rollback or flag off), then communicate, then find the cause with errors (Sentry), logs with correlation IDs, recent deploys, and RUM segmentation (browser, market, release). Postmortem without blame; action items with owners.

**Monitoring.** Error tracking with source maps and release tags; RUM; synthetic checks for critical journeys; business metrics; alerts on symptoms users feel.

**Docker and Kubernetes for frontend.** SSR apps (Next.js) run as containers behind a load balancer; static assets go to a CDN. Build once, promote the same image through environments, inject config at runtime. Kubernetes handles scaling, health checks (readiness/liveness), and rolling deploys. Frontend's part: health endpoint, graceful shutdown, sensible resource limits, environment config without rebuilding. (Be honest: familiarity, not cluster operations.)

**Safe deployments.** Small changes, preview environments, canary or blue/green, automatic rollback on error spikes, deploy ≠ release.

**Feature flags.** Decouple deploy from release, progressive rollout by percentage or market, kill switches; clean up old flags (they're tech debt). Migration use: route traffic to the new React version gradually. `[CONFIRM: A3]`

**CI/CD.** Trunk-based or short-lived branches, required checks, caching for speed, reproducible builds, one artifact promoted across environments. PipeBox angle: running pipelines locally shortens the debug loop.

**Frontend in distributed systems.** Timeouts, retries with backoff only for idempotent calls, circuit-breaker-like behavior (stop calling a failing optional service), correlation IDs, tolerant parsing of responses, contract tests or schemas.
