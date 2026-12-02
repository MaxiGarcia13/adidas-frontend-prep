# 03 — Top 15 answers

The 15 questions most likely to decide the final round, in the six-part format: what's evaluated, suggested answer, technical depth, follow-ups, mistakes to avoid, personalization.

Suggested answers are **drafts to make your own**. Say them in your words; don't memorize. `[CONFIRM]` marks facts only you can supply (`00-facts-intake.md`).

Contents:

1. Tell me about yourself
2. Why adidas? Why this role?
3. Most complex project you've led
4. Why migrate from Vue to React?
5. Leading the frontend squad
6. A disagreement
7. Technical debt vs delivery
8. AI in your work and quality
9. A production incident
10. Quality during a big change
11. Architecting a large React app for several teams
12. Server, app and UI state
13. A slow page
14. Strengths and weaknesses
15. What you'd bring / three years from now

---

## 1. Tell me about yourself

**What's evaluated:** Can you tell a clear, relevant story in two minutes? Seniority, direction, and why it leads to adidas.

**Suggested answer (about 90 seconds):**

> "I'm a frontend engineer with about eight years of experience, mostly React and TypeScript, and a good part of it in Vue.
>
> I actually started from the design side — I studied graphic design and UX/UI alongside my Systems Analyst degree in Argentina — and that still shapes how I work with designers and how much I care about the user experience.
>
> My first years were in Córdoba building things from scratch: a real-time messaging app that aggregated several platforms, a car rental tracking app, plus mobile and desktop apps. Then I moved to Spain `[CONFIRM: when you moved]` and worked on consumer products: a passport assistance platform at Leadtech, where I restructured the frontend to support multiple themes, and Viajes El Corte Inglés through Capitole.
>
> For the last four years I was at Empathy.co, working on Playboard, the tool Kroger's digital merchandisers use to optimize search and conversion. I led the frontend squad for two years, and then I drove the migration of Playboard from Vue to React and Next.js without downtime, using AI-assisted development to keep feature delivery going during the migration.
>
> `[CONFIRM: A1 — one line on now]`. What I'm looking for now is a bigger consumer-facing platform, where I can own complex frontend areas and help raise engineering standards — and that's why adidas in Zaragoza is very interesting to me."

**Technical depth:** None needed; this is narrative. Be ready to expand any line.

**Follow-ups:** "Why did you leave Empathy?" · "Why did you stop leading the squad?" · "What do you do outside work?" (side projects) · "Why Zaragoza?"

**Mistakes to avoid:** Reading your CV chronologically with every technology; going over 2 minutes; starting with "I was born…"; not ending with why you're here.

**Personalization:** The design background + framework shifts + migration arc is unusual. Use it.

---

## 2. Why adidas? Why this role?

**What's evaluated:** Genuine motivation and research. Will you stay and care?

**Suggested answer:**

> "Three reasons. First, the product: adidas is one of the few brands where the digital experience is used by millions of people and directly connected to something people care about, sport and culture. `[CONFIRM: A5 — personal connection to sport/brand, if real]`.
>
> Second, the problems. My last years were about commerce from the merchandiser's side: helping Kroger's teams decide what shoppers see. adidas has both sides — consumer commerce and the internal tools for merchandising and product creation — at a much bigger scale. That's exactly where my experience is useful and where I want to grow.
>
> Third, how you work. The offer talks about ownership, quality and AI-assisted engineering as real practices, not slogans. That matches how I've been working, especially during the migration. And the Zaragoza hub is the kind of engineering center where a senior engineer can have impact across teams. `[CONFIRM: A5 — location/hybrid sentence]`"

**Technical depth:** Know the two possible areas: **Digital Tech** (commerce, consumer engagement, customer communications, business platforms) and **Brand & Creation Technologies** (design, creation, planning, delivery of products). Know that Zaragoza is a tech hub, not a sales office.

**Follow-ups:** "Which area would you prefer?" · "What do you know about our tech?" · "You've been remote for years. Why onsite now?"

**Mistakes to avoid:** "I love the brand" without substance; talking about benefits; sounding like any company would do.

**Personalization:** Merchandising domain bridge (Kroger → adidas); design background (BCT creates products).

---

## 3. Walk me through the most complex project you've led

**What's evaluated:** Scope, ownership, technical and organizational complexity, honesty.

**Suggested answer:** Use the **2-minute migration version** in `04-migration-deep-dive.md`. Structure: context → constraint (daily users, no freeze) → your approach → hardest part → result → lesson.

**Technical depth:** Strangler fig pattern; routing coexistence; shared auth; parity testing; Clean Architecture separating domain from UI.

**Follow-ups:** All 15 in `04-migration-deep-dive.md`.

**Mistakes to avoid:** Spending 5 minutes on context; "we" instead of "I"; no trade-offs; no lesson.

**Personalization:** It's your strongest story. Make the Director want to ask more.

---

## 4. Why migrate from Vue to React? Wasn't that risky?

**What's evaluated:** Is your judgment business-driven or fashion-driven? Do you understand risk?

**Suggested answer:**

> "It was risky, which is why the how mattered as much as the why. The why was `[CONFIRM: A3 real reason]`. We looked at `[CONFIRM: alternatives, e.g. upgrading to Vue 3]`, but `[CONFIRM: why not]`.
>
> To control the risk, we didn't do a big-bang rewrite. `[CONFIRM: incremental approach]`, so each part could go live independently and we could roll back. Features kept shipping to Kroger the whole time. I'd make the same decision again, but `[CONFIRM: one thing you'd change]`."

**Technical depth:** Cost of migration vs cost of staying (EOL, security, hiring, ecosystem); total cost of two stacks running in parallel; exit criteria.

**Follow-ups:** "Who approved it?" · "What would have made you stop?" · "How long did it take vs the plan?"

**Mistakes to avoid:** "React is better", "the team wanted React"; claiming zero risk.

**Personalization:** You've lived AngularJS → Vue → React, so you can say "I don't migrate for fun; I've seen how expensive it is."

---

## 5. Tell me about leading the frontend squad

**What's evaluated:** Leadership style, delegation, how you balance coding and leading, growing people.

**Suggested answer (shape; fill facts):**

> "From 2022 to 2024 I led the frontend squad working on Playboard `[CONFIRM: A2 — size, mix, tech lead vs manager]`. My job was to make sure we delivered the right things for Kroger's merchandisers with a codebase that could keep growing.
>
> In practice that meant three things. Alignment: working with product and backend so the frontend wasn't the last to know — `[CONFIRM: e.g. API contracts early, joint refinement]`. Structure: I pushed Clean Architecture so business logic was separate from the UI and easier to test — `[CONFIRM: what it looked like]`. And people: `[CONFIRM: B6 — reviews, pairing, giving ownership]`.
>
> I kept coding `[CONFIRM: roughly how much]`, mostly on the riskiest parts, because I think a lead who doesn't code loses the feel for the codebase. The thing I learned most was `[CONFIRM: lesson]`."

**Technical depth:** Clean Architecture in frontend (domain entities and use cases in plain TS; adapters for APIs; UI as a thin layer); code review standards; definition of done.

**Follow-ups:** "How did you handle an underperformer?" · "How did you make decisions when the team disagreed?" · "Why aren't you leading now?" · "Would you want to lead again?"

**Mistakes to avoid:** Describing leadership as "assigning tickets"; saying you did all the hard work yourself; avoiding the "why did it end" question.

**Personalization:** Squad lead + later driving the migration as a senior = "I can lead with or without the title."

---

## 6. Tell me about a disagreement with another engineer or product

**What's evaluated:** Maturity, listening, using evidence, disagree-and-commit.

**Suggested shape (needs B5):**

> "`[CONFIRM: situation in one sentence]`. My view was `[X]` because `[reason]`; theirs was `[Y]` because `[reason]` — and they had a fair point about `[…]`.
>
> Instead of arguing in the PR, I `[e.g. wrote a short comparison / built a small spike / brought data / asked product what mattered most]`. We ended up `[decision]`. `[If you lost: I committed to it fully, and here's how it went.]`
>
> What I took from it: `[lesson — e.g. agree on the criteria first, then the solution]`."

**Technical depth:** Lightweight ADRs (architecture decision records); time-boxed spikes; separating reversible from irreversible decisions.

**Follow-ups:** "What if you're sure you're right and they still disagree?" · "Ever been wrong in a disagreement?" · "How do you disagree with a manager?"

**Mistakes to avoid:** A story where you're the hero and the other person was simply wrong; no resolution; a personal conflict instead of a professional one.

**Personalization:** Migration decisions and client-team priorities are natural sources. A story where you **changed your mind** is stronger than one where you won.

---

## 7. How do you balance technical debt and product delivery?

**What's evaluated:** Pragmatism; can you talk debt in business terms?

**Suggested answer:**

> "I try not to treat it as engineering versus product. Debt matters when it slows down delivery, causes bugs, or creates risk — so I describe it in those terms: 'this area causes most of our bugs' or 'every feature here takes twice as long'.
>
> Day to day, I fix small things as part of the work we're already doing — the boy scout rule. For bigger debt, I make it visible, estimate the cost of not fixing it, and agree with product on when it fits — sometimes a fixed slice of each sprint, sometimes tied to a feature that touches that area anyway.
>
> The migration is the extreme version of this: a huge piece of debt we paid down while still delivering features, by doing it incrementally instead of asking the business to stop."

**Technical depth:** Deliberate vs accidental debt; interest (cost of change) vs principal; tracking debt in the backlog; tying refactors to features.

**Follow-ups:** "Give me an example where you chose to accept debt." · "What if product never gives you time?" · "How do you measure debt?"

**Mistakes to avoid:** "I always fight for refactoring time"; perfectionism; no example.

**Personalization:** Migration; Clean Architecture choices as squad lead; `[CONFIRM: an example of accepting debt on purpose]`.

---

## 8. How do you use AI in your work, and how do you protect quality?

**What's evaluated:** Modern workflow with judgment. In the offer explicitly.

**Suggested answer:** Use the "How has AI changed your workflow?" and "How do you validate AI-generated code?" answers in `07-ai-engineering.md`, combined in about 90 seconds. Close with:

> "The rule I follow: the author owns the code, whoever typed it."

**Technical depth:** Context engineering, spec-driven development, MCP, agentic loops with tests/lint as feedback.

**Follow-ups:** In `07-ai-engineering.md`.

**Mistakes to avoid:** Tool lists; invented productivity numbers; no example of AI being wrong.

**Personalization:** Migration + PipeBox (MCP) + Mockingbird + this repo's rules files.

---

## 9. Tell me about a production incident you handled

**What's evaluated:** Calm, ownership, communication, root cause, prevention.

**Suggested shape (needs A4):**

> "`[CONFIRM: what happened and impact on users]`. `[Who noticed — monitoring, client, support]`.
>
> First I focused on stopping the impact: `[rollback / flag / hotfix]`. I kept `[stakeholders]` informed `[how often]`. Then we found the cause: `[root cause]`.
>
> Afterwards, `[the follow-up: test added, alert added, process change]`. The lesson for me was `[lesson]`."

If you have no real production incident: use a quality escape or near-miss and say so honestly: "We didn't have a major outage, but the closest was…"

**Technical depth:** Mitigate → communicate → diagnose → fix → postmortem; blameless culture; Sentry with release tags; correlation IDs; deploy vs release.

**Follow-ups:** "How did you know it was fixed?" · "What did the postmortem change?" · "Was it your code?" (Own it if yes.)

**Mistakes to avoid:** Blaming another team; jumping to debugging before mitigation; no prevention step.

**Personalization:** Tie prevention to your quality and CI story.

---

## 10. How do you keep quality high during a big change like a migration?

**What's evaluated:** Testing as risk management, not as a checkbox.

**Suggested answer:**

> "I think about it as: what would hurt users the most, and how will we know before they do?
>
> First, tests that describe behavior, not implementation — E2E on critical merchandiser flows and integration tests at the component level — because those survive a framework change and become your parity check. `[CONFIRM: A3/B2 — what you actually had]`.
>
> Second, CI gates from day one on the new code: types, lint, tests, build. Third, small, reversible releases, so a problem affects one part and can be rolled back. And fourth, visibility in production: errors and feedback per migrated section.
>
> The trap I try to avoid is tests coupled to implementation, because in a migration they become cost instead of safety."

**Technical depth:** Testing trophy; Playwright vs Cypress; MSW for network mocking; visual regression; flake management.

**Follow-ups:** "How much coverage is enough?" · "How do you handle flaky E2E tests?" · "Who writes tests: devs or QA?"

**Mistakes to avoid:** "We aimed for 80% coverage" as the whole answer; "QA tests it".

**Personalization:** Jest/Vitest/Playwright/Cypress/GitHub Actions at Empathy; Mockingbird for error states; PipeBox for CI.

---

## 11. How would you architect a large React app that several teams work on?

**What's evaluated:** Boundaries, ownership, consistency at scale, avoiding over-engineering.

**Suggested answer:**

> "I'd start from the organization and the domains, not from a library. Who are the teams, what does each own, and how often do they need to release independently?
>
> For most cases I'd go with a monorepo organized by feature or domain — catalog, cart, checkout, account — each with clear ownership and a public API, with lint rules so teams can't import each other's internals. Inside each feature, a light version of Clean Architecture: domain logic and API adapters in plain TypeScript, UI as a thin layer. That's what made our migration possible, because the logic wasn't tied to Vue `[CONFIRM: A3]`.
>
> Shared things — design system, data-fetching layer, auth, analytics — live in shared packages owned by someone. Conventions are written down, ideally in a form that AI tools can read too.
>
> I'd only move to micro-frontends if teams truly need independent deployments and the domain boundaries are stable, because the cost in consistency and performance is real."

**Technical depth:** Nx/Turborepo boundaries; CODEOWNERS; module federation trade-offs; design system versioning; data layer (React Query) per feature; ADRs.

**Follow-ups:** "When exactly would you choose micro-frontends?" · "How do you keep the design system from becoming a bottleneck?" · "How do you stop shared packages from becoming a dumping ground?"

**Mistakes to avoid:** Starting with "I'd use Redux and Next.js"; recommending micro-frontends by default; over-layered architecture for a small team.

**Personalization:** Clean Architecture at Empathy; Leadtech multi-theme restructuring; monorepo/Nx/Lerna `[CONFIRM: B4]`; this prep repo is a pnpm monorepo (light mention only).

---

## 12. How do you separate server state, application state and UI state?

**What's evaluated:** Mature data thinking; this reframes the tech round's state questions.

**Suggested answer:**

> "I start by asking who owns the truth. If it lives on the server — products, inventory, user data — it's server state, and I use a cache built for that, like React Query, or server components in Next.js. It handles fetching, caching, invalidation and retries, so I don't copy it into a global store.
>
> Application state is what the client truly owns and several parts of the app need: session, cart badge, feature flags, preferences. That can be a small store — Zustand or Redux Toolkit — or Context if it rarely changes.
>
> UI state stays local: open modals, form inputs, hover. And anything the user should be able to share or go back to — filters, sorting, pagination — goes in the URL.
>
> The most common problem I've seen is server data in a global store, synced by hand. That's where stale data and complexity come from."

**Technical depth:** Query keys and invalidation; optimistic updates and rollback; selectors to avoid re-renders; Context re-render behavior; URL as state.

**Follow-ups:** "Where does the cart live — server or client?" (Server is source of truth; client holds a cached copy with optimistic updates.) · "When is Redux still the right choice?" · "How did you handle state in the migration?"

**Mistakes to avoid:** Library comparison without a framework; "Redux for everything".

**Personalization:** `[CONFIRM: B3 — state libraries at Empathy in Vue and React eras]`; Pinia → React equivalents during the migration.

---

## 13. A page is slow for users. How do you approach it?

**What's evaluated:** Measure first, focus on user impact, production thinking.

**Suggested answer:**

> "First I'd want to know slow for whom and where — real user data, split by page, device and market — because a lab test on my laptop can miss the problem completely.
>
> Then I'd find which part is slow. Is it the network — big images, too much JavaScript, a slow API? The main thread — long tasks, heavy rendering? Or layout shifts? Core Web Vitals map well to that: LCP for loading, INP for responsiveness, CLS for stability.
>
> I'd fix the biggest win for the most users first — often images, JavaScript weight, or a slow API on the critical path — and then put a budget in CI so it doesn't come back. For a commerce site, I'd also look at the link to conversion, because that's how you get performance prioritized."

**Technical depth:** RUM vs lab; LCP/INP/CLS thresholds; bundle analysis; code splitting; image CDNs; React Profiler; caching layers. See `09-technical-refreshers.md`.

**Follow-ups:** "The problem is only on low-end Android in one market. Now what?" · "How do you convince product to prioritize it?" · "How do you prevent regressions?"

**Mistakes to avoid:** Jumping to `useMemo`; ignoring the network; no measurement.

**Personalization:** `[CONFIRM: C1 — Viajes El Corte Inglés performance work]`; Leadtech performance improvements.

---

## 14. What are your strengths and weaknesses?

**What's evaluated:** Self-awareness and honesty.

**Suggested answer (shape):**

> "Strength: I connect the technical and the product side. I care about why we're building something and how the user experiences it — partly from my design background — and I'm comfortable owning a complex change end to end, like the migration.
>
> A second one: I like making teams faster — tools, tests, CI, now AI workflows. My side projects like PipeBox and Mockingbird come from that.
>
> Weakness: `[CONFIRM: C4 — a real one]`. For example, if it's true: 'I tend to take on too much myself when something is critical, instead of delegating early. During `[situation]` I noticed it and now I `[concrete habit]`.'"

**Technical depth:** None.

**Follow-ups:** "What would your last manager say you should improve?" · "Give me an example of that weakness causing a problem."

**Mistakes to avoid:** Fake weaknesses ("I'm a perfectionist"); a weakness that's core to the role ("I don't like testing").

**Personalization:** Design background + DX builder + migration owner.

---

## 15. What would you bring to adidas? Where do you see yourself in three years?

**What's evaluated:** Value proposition and growth direction; will you grow with them?

**Suggested answer:**

> "I'd bring someone who can own a complex frontend area end to end, make the trade-offs explicit, and keep quality high while the team ships. I've done that through a full framework migration without downtime. I know merchandising and commerce from the inside, and I bring practical experience using AI in real delivery, with the guardrails that make it safe.
>
> In three years, I'd like to be the person teams come to for frontend architecture and quality across the hub — `[CONFIRM: C5 — staff/principal IC or tech lead path]` — still hands-on, but with impact beyond one team, and helping other engineers grow."

**Technical depth:** None.

**Follow-ups:** "Do you want to become a manager?" · "What would you do in your first 90 days?"

**First 90 days (have this ready):**

> "First month: learn the product, the users and the codebase; ship something small to learn the pipeline; meet the people around the team — product, design, QA, platform. Second month: own a meaningful feature or area, and start noticing where the friction is. Third month: propose one improvement backed by what I've learned — testing, performance, developer workflow — and help someone else on the team."

**Mistakes to avoid:** "Your job"; something unrelated to adidas; being vague about direction.

**Personalization:** Migration owner + merchandising domain + AI with guardrails + DX.
