# 06 — Frontend system design

A Director won't expect a backend whiteboard. They want to see you **reason like an owner of a consumer-facing frontend in a distributed system**: clarify, pick sensible defaults, name failure modes, and know where the frontend's responsibility ends.

## Framework (say it out loud, briefly)

1. **Clarify** — users, devices, markets, traffic shape (steady vs spikes), what "success" is (conversion, latency, availability), constraints (SEO, i18n, existing stack).
2. **Pages and journeys** — list the critical journey first (for commerce: PLP → PDP → add to cart → checkout).
3. **Rendering strategy per page** — static/ISR, SSR, CSR, or streaming. Different pages, different answers.
4. **Data and state** — where data comes from (services, BFF), freshness needs, what's cached where, server state vs client state.
5. **Failure modes** — what happens when each dependency is slow or down. Degrade gracefully, protect the money path.
6. **Performance and accessibility** — Core Web Vitals budgets, images, JS weight, a11y as default.
7. **Observability** — RUM, errors, business metrics, alerts tied to the journey.
8. **Delivery** — CI quality gates, feature flags, canary, rollback.
9. **Trade-offs** — say what you chose not to do and why.

Rule of thumb: spend the first 3–5 minutes on clarifying and the journey. Jumping straight to "I'd use Next.js and Redux" is the most common mid-level signal.

## Main scenario — adidas high-traffic product drop

> "We're launching a limited sneaker. Traffic will spike 50x at 10:00 CET across Europe. Users browse the PDP, check size availability, add to cart, log in and check out. Design the frontend."

### Clarifying questions to ask

- Which markets/languages? Mobile share (probably dominant)?
- Is there a queue/raffle mechanic, or first-come-first-served?
- Do members get early access (auth before the drop)?
- How fresh must availability be? Is overselling acceptable at all (no — inventory reservation happens at cart or checkout)?
- What exists already: a platform design system, BFF, CDN, auth service?
- What are we optimizing: conversion, fairness, stability? (For a drop: **stability and fairness first**, then speed.)

### Architecture sketch

```mermaid
flowchart LR
  user[Browser] --> cdn[CDN and Edge]
  cdn -->|"static PDP shell, images"| user
  cdn --> waiting[WaitingRoom]
  waiting --> web[Nextjs Web App]
  web --> bff[BFF]
  bff --> catalog[Catalog Service]
  bff --> inventory[Inventory Service]
  bff --> cart[Cart Service]
  bff --> auth[Identity Service]
  bff --> checkout[Checkout and Payments]
  bff --> reco[Recommendations]
  web --> rum[RUM and Error Tracking]
```

### Decisions and why

| Area                                           | Choice                                                                                                                                      | Reasoning / trade-off                                                                                                              |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| PDP content (name, images, description, price) | Static or ISR, cached at CDN, prebuilt before the drop                                                                                      | Must survive the spike; content doesn't change at 10:00.                                                                           |
| Availability (sizes)                           | Not baked into the cached page; fetched client-side or via a short-TTL edge endpoint                                                        | Freshness vs load. Seconds of staleness are OK for display; the truth is enforced at reservation.                                  |
| Add to cart                                    | Optimistic UI only where safe; server confirms reservation                                                                                  | Never tell the user "it's yours" before the cart service confirms.                                                                 |
| Spike protection                               | Waiting room / queue at the edge before the app                                                                                             | Protects all downstream services; fairer UX than random errors.                                                                    |
| Auth                                           | Encourage login before the drop; session cookie (httpOnly), token refresh off the critical path                                             | Login at 10:00 is a bottleneck you can move earlier.                                                                               |
| Checkout                                       | Idempotency key per attempt, disable double submit, clear retry states                                                                      | Prevents double orders on retries and flaky networks.                                                                              |
| BFF                                            | Aggregates catalog + inventory + cart for the page, shapes responses for the UI                                                             | Fewer round-trips on mobile; frontend-specific logic out of core services. Owned by the frontend team or a shared experience team. |
| Recommendations, reviews                       | Lazy-loaded, non-blocking, can be turned off by flag                                                                                        | Non-critical; first thing to shed under load.                                                                                      |
| State on the client                            | Server state via a query cache (React Query-like) or RSC; minimal global client state (cart badge, session); UI state local                 | Avoid one big store mirroring the server.                                                                                          |
| JS budget                                      | Ship little JS on the PDP; code-split checkout; preload checkout chunk on add-to-cart                                                       | Mobile on 4G during a spike.                                                                                                       |
| Observability                                  | RUM (LCP/INP/CLS per market and device), error rates by step, funnel metrics (PDP → cart → checkout success), alerts on checkout error rate | Business and technical signals together.                                                                                           |
| Release                                        | Code freeze before the drop; feature flags for risky parts; kill switches for non-critical widgets; rehearsed rollback                      | Drops are not the day to deploy.                                                                                                   |

### Failure modes to name

| Failure                                     | Frontend behavior                                                                                            |
| ------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Inventory service slow                      | Show sizes as "checking…" with timeout, then "try again"; don't block the PDP render.                        |
| Inventory says available, reservation fails | Clear message ("Size just sold out"), suggest other sizes, keep the user in flow.                            |
| Recommendations down                        | Hide the section. No error UI.                                                                               |
| Cart service errors                         | Retry with backoff once, then honest error; don't lose the user's selection.                                 |
| Payment provider timeout                    | Never auto-retry payment blindly; check order status by idempotency key; show "We're confirming your order". |
| Auth service degraded                       | Allow browsing as guest; protect checkout path; avoid logging users out mid-flow.                            |
| CDN or edge issue                           | Mostly out of FE hands; that's why you have synthetic monitoring and a status page.                          |

### Your personalization

- **Mockingbird**: "This is exactly why I built Mockingbird — to make it easy to test how the UI behaves when a service returns 500, a slow response, or weird data. Failure states are product features in commerce."
- **Kroger / Playboard**: you know merchandising — product availability, ranking, promotions, search relevance — from the merchandiser side. Bridge: "At Empathy I built the tools merchandisers use to shape what shoppers see. Here I'd be on the shopper side of the same problem."
- **Next.js**: you used Next.js in the migration. `[CONFIRM: A3 — App Router or Pages Router? SSR used?]`
- Don't claim you've run a drop or a waiting room. Say "I would", and reason.

### Hard follow-ups

- "Where exactly does the cache end and live data begin on the PDP?"
- "How do you prevent overselling?" → Not a frontend responsibility to _guarantee_; reservation in the cart/inventory service; frontend must never imply ownership before confirmation.
- "Who owns the BFF?" → Ideally the team that owns the experience; risk is the BFF becoming a monolith; keep it thin, per experience.
- "How do you test this before the drop?" → Load tests on BFF and services, synthetic journeys, game days with failure injection, feature flag rehearsals.
- "What metrics would you put on the dashboard for drop day?" → Queue length, PDP LCP p75 by market, add-to-cart success rate, checkout success rate, JS error rate, API latency p95 per dependency.
- "What would you cut if you had two weeks?" → Waiting room (buy, don't build), cached PDP, idempotent checkout, kill switches. Skip fancy personalization.

## Drill 2 — internal tool for merchandisers or product creation (BCT)

> "Design an internal app where merchandisers manage product assortments per market." Closest to Playboard; play it as your home ground.

Key points:

- Users are experts, data-dense screens, keyboard efficiency, bulk actions, undo.
- **Consistency over raw speed**: optimistic updates with clear conflict handling (two people editing the same assortment).
- Permissions per market/role, audit log.
- Server state with caching and invalidation (query keys per entity); forms with schema validation (Zod) shared with the API contract.
- Clean Architecture: domain logic (rules for assortments) separated from UI framework — this is what made your migration feasible. `[CONFIRM: A3 — did domain layers survive the migration?]`
- Testing: E2E on the critical workflows, integration tests around domain logic.

## Drill 3 — real-time dashboard (WebSockets)

> "Merchandisers need live sales and stock during a campaign."

- WebSockets or SSE? SSE is simpler for server → client streams; WebSockets for bidirectional.
- Reconnection with backoff, resubscribe, fetch a snapshot on reconnect then apply deltas (sequence numbers to detect gaps).
- Throttle UI updates (batch per animation frame or per second); don't re-render a whole table per message.
- Scale: connection fan-out handled by a gateway/pub-sub, not the app server.
- Personalization: Global Think messaging aggregator and car rental tracker; Roomcast (signaling + WebRTC). `[CONFIRM: C3 transport used]`

## Drill 4 — micro-frontends: yes or no?

Your stance: **"Micro-frontends solve an organizational problem, not a technical one."**

- Yes when: many autonomous teams, independent release cadences, a domain split that's stable (e.g. checkout vs content vs account), and a strong platform team for shared shell, design system, and performance budgets.
- No when: one or two teams, unclear boundaries, or the goal is "modernize the code" (that's what your migration solved with incremental migration, not micro-frontends `[CONFIRM: A3]`).
- Costs: duplicated dependencies and bundle weight, inconsistent UX, cross-app state and routing, harder E2E testing, versioning the design system.
- Alternatives first: a well-structured monorepo with module boundaries, ownership (CODEOWNERS), lint rules for imports, and independent deploys only where needed.

## Drill 5 — frontend talking to many microservices

- Don't let the browser call ten services: latency, auth complexity, coupling to internal APIs.
- BFF or GraphQL gateway to aggregate and shape; contracts typed end to end (OpenAPI → TS types or Zod schemas validated at the edge).
- Each dependency gets a timeout, a fallback, and a decision: critical (fail the page) vs optional (hide the section).
- Correlation IDs from the frontend into backend logs to debug a user's request across services.
- Versioning: additive changes, tolerant readers on the frontend.

## Phrases that sound senior

- "Before choosing a rendering strategy, I'd want to know which pages need SEO and which are behind login."
- "I'd protect the money path first: PDP, cart, checkout. Everything else is allowed to degrade."
- "The frontend shouldn't guarantee inventory; it should never lie about it either."
- "I'd rather buy a waiting room than build one under deadline."
- "That's a platform decision; my part would be making sure the frontend fails gracefully and that we can see it."
