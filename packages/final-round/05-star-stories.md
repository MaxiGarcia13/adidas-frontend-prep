# 05 — STAR stories

Seven core stories plus two backups. Each story should be tellable in about 2 minutes, with depth ready for follow-ups. Format per story: problem, context, your role, decisions, alternatives, trade-offs, outcome, learning, and which questions it answers.

Facts not yet confirmed are marked `[CONFIRM: intake ref]`. Fill them in `00-facts-intake.md`, then update here.

## Story map

| Question type                         | Primary         | Backup        |
| ------------------------------------- | --------------- | ------------- |
| Most complex / proudest project       | MIG             | RT            |
| Difficult architectural decision      | MIG             | THM           |
| Leadership, mentoring                 | SQD             | MIG           |
| Disagreement                          | `[CONFIRM: B5]` | SQD           |
| Business impact, working with product | KRG             | PERF          |
| Quality, testing, CI                  | QA              | DX            |
| Production incident                   | `[CONFIRM: A4]` | QA            |
| Innovation, initiative                | DX              | AI            |
| AI in engineering                     | AI              | DX            |
| Building from scratch, real-time      | RT              | DX (Roomcast) |
| Tech debt vs delivery                 | MIG             | SQD           |

---

## MIG — Vue → React/Next.js migration

Full deep dive in `04-migration-deep-dive.md`.

- **Situation:** Playboard, used daily by Kroger merchandisers, built in Vue. `[CONFIRM: A3 why it had to change]`
- **Task:** You drove the move to React/Next.js with zero downtime while internal and client teams kept shipping.
- **Action:** `[CONFIRM: A3 approach, your decisions, AI usage, parity strategy]`
- **Result:** `[CONFIRM: A3]`
- **Learning:** incremental beats big-bang for daily-use products; framework-independent business logic makes migrations cheap; AI moves the bottleneck to verification.

---

## SQD — Leading the frontend squad (2022–2024)

- **Situation:** Playboard needed features that help Kroger merchandisers optimize search and conversion. Several stakeholders (product, backend, client teams). `[CONFIRM: A2 squad size and mix]`
- **Task:** Lead the frontend squad: delivery, quality, alignment across functions, code structure. `[CONFIRM: A2 tech lead vs manager]`
- **Action (frame around what you can confirm):**
  - Drove cross-functional alignment: `[CONFIRM: how — refinement with PM/design, API contracts with backend, demos to client teams]`.
  - Introduced or enforced Clean Architecture so features scaled: `[CONFIRM: what it looked like — domain/application/infrastructure/UI layers? repositories/adapters for APIs?]`.
  - Quality practices: reviews, tests, CI (links to QA).
  - Growing people: `[CONFIRM: B6]`.
- **Alternatives / trade-offs:** strict architecture adds boilerplate and onboarding cost vs consistency and testability; how you kept it pragmatic `[CONFIRM]`.
- **Result:** `[CONFIRM: features delivered, team health, what changed]`.
- **Learning:** e.g. "Leading is mostly about making decisions clear and unblocking people, not about writing the most code." `[CONFIRM: your real lesson]`
- **Why you stopped leading in 2024 (they may ask):** `[CONFIRM: A2]` — prepare a positive, honest framing (reorg, chose to focus on the migration, etc.).

---

## KRG — Search and conversion features for Kroger merchandisers

- **Situation:** Kroger's digital merchandisers need to shape search results and the shopper experience to improve conversion.
- **Task:** Deliver Playboard features that let them do that efficiently.
- **Action:** `[CONFIRM: B1 — two concrete features; e.g. what merchandisers could configure, previews, analytics]`. Your role: translating merchandiser needs into UI and working with backend on contracts.
- **Trade-offs:** power vs simplicity for expert users; real-time preview vs performance; flexibility vs guardrails to avoid mistakes affecting shoppers. `[CONFIRM which applied]`
- **Result:** `[CONFIRM: honest signals — adoption, client feedback, fewer manual requests]`. No invented conversion numbers.
- **Learning:** knowing the user's workflow beats adding features.
- **Bridge to adidas:** "I built the tools merchandisers use to shape what shoppers see. adidas has both sides of that — consumer commerce and internal merchandising and product tools."

---

## QA — Testing, CI and developer workflows

- **Situation:** `[CONFIRM: B2 — what was missing or painful: slow CI, flaky tests, low coverage on critical flows, manual checks]`
- **Task:** Make delivery safer and faster.
- **Action:** Jest/Vitest for logic and components, Playwright/Cypress for E2E, GitHub Actions CI. `[CONFIRM: B2 — what you introduced vs maintained; e.g. moved Jest → Vitest? Cypress → Playwright? added gates?]`. Improved internal tools and workflows `[CONFIRM: which]`.
- **Trade-offs:** E2E coverage vs pipeline speed and flakiness; where to draw the unit/integration/E2E lines.
- **Result:** `[CONFIRM]`
- **Learning:** tests are a migration asset only if they test behavior, not implementation.
- **Bridge:** PipeBox came from the same frustration — debugging CI by pushing commits.

---

## RT — Real-time apps at Global Think Technology

- **Situation:** Early career, Córdoba. Clients needed (1) a messaging app aggregating messages from multiple applications into one inbox and (2) a real-time car rental tracking and management app.
- **Task:** Build both from scratch (React + Node.js for messaging).
- **Action:** `[CONFIRM: C3 — transport (WebSockets/Socket.IO?), how you handled reconnection, ordering, multiple sources; your role on a small team?]`
- **Result:** `[CONFIRM]`
- **Learning:** real-time UI is mostly about failure handling: reconnects, duplicates, ordering, and not re-rendering everything per message.
- **When to use:** "build from scratch", "real-time", "full stack", "early career growth". Keep it short; it's from 2018–2020.

---

## DX — PipeBox and Mockingbird (personal projects)

- **Situation:** Two recurring frustrations: (1) debugging CI pipelines by pushing commits and waiting; (2) testing how a frontend behaves with error codes, slow responses or odd payloads is awkward without backend help.
- **Task:** Build tools that shorten those feedback loops — for you, teammates, and AI agents.
- **Action:**
  - **PipeBox:** runs GitHub Actions and Jenkins pipelines locally; desktop UI, terminal, and MCP so an AI agent can run the real pipeline and read results before pushing.
  - **Mockingbird:** define HTTP responses (status, headers, body); either a browser extension intercepting `fetch` on any page or a local API with a web app.
- **Decisions / trade-offs:** `[CONFIRM: e.g. why browser extension + local API, what you chose not to support, stack]`.
- **Result:** public repos and apps; `[CONFIRM: any users, stars, use at work]`.
- **Learning:** developer experience is a quality lever: when checks are fast and easy, people (and agents) actually run them.
- **Caution:** keep side projects as supporting evidence. Lead with Empathy; use these for "initiative", "DX", "AI tooling" questions.

---

## AI — AI-assisted development during the migration

- **Situation:** Migration plus ongoing feature requests from internal and client teams; limited capacity.
- **Task:** Keep delivering features while migrating, without lowering quality.
- **Action:** `[CONFIRM: A3 — tools, tasks, conventions/rules, review process, an example where AI was wrong]`.
- **Trade-offs:** speed vs review load; risk of inconsistent code; risk of subtle behavior changes in translated components.
- **Result:** parallel feature delivery maintained (CV). `[CONFIRM: details]`
- **Learning:** AI makes the mechanical part cheap; the scarce resource becomes good specs, review and tests.

Full talk track in `07-ai-engineering.md`.

---

## Backup: THM — Multi-template theming at Leadtech

- **Situation:** US passport assistance platform (React, TS, Gatsby) needed to support multiple templates and themes. `[CONFIRM: C2 — why: multiple brands/sites? A/B tests? markets?]`
- **Action:** Restructured the project and Sass architecture. `[CONFIRM: C2 — tokens/variables, per-theme builds, shared components]`
- **Use for:** design systems, reducing duplication, scalable styling, "restructured an existing codebase".

## Backup: PERF — Performance at Viajes El Corte Inglés (Capitole)

- **Situation:** Consumer travel site; features and performance improvements in React/TS, Jest tests.
- **Action:** `[CONFIRM: C1 — what was slow, how you measured, what you changed]`
- **Use for:** consumer-facing performance, closest example to adidas commerce, "slow page" question.

---

## Story hygiene

- Each story: one sentence of context, then "I".
- Name one alternative you rejected and why.
- End with an honest result and a lesson.
- If you don't have a number, use a qualitative signal: "the client stopped escalating", "we shipped every planned release during the migration", "new joiners could contribute in their first week". Only if true.
