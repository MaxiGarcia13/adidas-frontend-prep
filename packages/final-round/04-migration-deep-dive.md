# 04 — Deep dive: Playboard Vue → React/Next.js migration

Your signature story. Expect the Director to spend 10–20 minutes here. They're testing whether the decision was **business-driven**, whether **you** owned it, how you managed **risk**, and whether you're **honest** about what went wrong.

Everything marked `[CONFIRM]` must come from you (`00-facts-intake.md` section A3). Don't fill it with plausible-sounding details in the interview.

## Known facts (from your CV)

- Product: **Playboard**, used by **Kroger digital merchandisers** to optimize search and conversions.
- Change: **Vue → React/Next.js**, 2025–2026.
- **Zero-downtime** migration.
- You **drove** it.
- **AI-assisted development** to keep **parallel feature delivery** across **internal and client teams**.
- Prior foundations: Clean Architecture, Jest/Vitest, Playwright/Cypress, GitHub Actions CI.

## Story skeleton

### 1. Context and problem

- What Playboard does for merchandisers: `[CONFIRM: B1 — e.g. configure search results, boost/bury products, campaigns, analytics]`.
- Why the Vue codebase was a problem: `[CONFIRM: A3 — Vue 2 end of life? hiring? ecosystem? Next.js capabilities (SSR, routing)? alignment with other Empathy products? performance? maintainability?]`
- Business constraint: Kroger merchandisers use it daily → **no downtime, no feature freeze**. Client teams kept requesting features.

### 2. Your role

- "I drove the migration": `[CONFIRM: A3 — wrote the proposal? designed the approach? set conventions? built the shell/infra? coordinated teams? also implemented features?]`
- Who else: `[CONFIRM: team size, roles]`

### 3. Options considered

Use the options you actually considered. Typical set to compare (only claim the ones you evaluated):

| Option                                                                     | Pros                                                     | Cons                                                                                  |
| -------------------------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Stay on Vue (upgrade to Vue 3)                                             | Least disruption, team knows Vue                         | `[CONFIRM: why it wasn't enough]`                                                     |
| Big-bang rewrite                                                           | Clean slate, simple mental model                         | Long freeze or double work, huge risk at cutover, users see everything change at once |
| Incremental (strangler fig): route by route behind a proxy or shared shell | Ship value continuously, small risks, rollback per route | Two stacks to maintain, shared auth/styles/state across apps, longer total duration   |
| Micro-frontends (embed Vue inside React or vice versa)                     | Mix at component level                                   | Complexity, bundle weight, two runtimes on one page                                   |

What you chose: `[CONFIRM: A3]`

### 4. How zero downtime worked

`[CONFIRM: A3]` Questions to answer for yourself:

- How was traffic routed to old vs new (reverse proxy rules, Next.js rewrites, feature flags, per-client or per-route)?
- How did both apps share authentication/session?
- How did styles/design stay consistent (shared tokens, design system)?
- How did you roll back if a migrated section had a problem?
- How did you migrate data-related logic — did the Clean Architecture domain/application layers carry over as plain TypeScript?

If your architecture had framework-independent domain logic, this is the strongest point of the story: **"Clean Architecture paid off: business rules lived outside Vue, so we moved the UI layer, not the logic."** Only say it if true.

### 5. Parallel delivery

`[CONFIRM: A3]` Which was it?

- New features only in React (migrate the area first, then build), or
- Build in Vue and migrate later, or
- A short freeze per area.

How did you prioritize which parts to migrate first (traffic, risk, upcoming feature work, simplest first to build momentum)?

### 6. Quality and parity

`[CONFIRM: A3, B2]`

- E2E tests written against user behavior that ran against both versions?
- Visual comparison? Manual QA with internal users or Kroger?
- Error tracking per version?
- CI gates on the new app from day one?

### 7. AI's role

`[CONFIRM: A3]`

- Tools at work.
- Tasks: translating components (template → JSX, `v-model` → controlled inputs, `watch`/`computed` → hooks), generating tests, explaining legacy code, boilerplate.
- What AI got wrong (prepare one concrete example).
- Guardrails: conventions/rules, review, tests.

### 8. Outcome

`[CONFIRM: A3]` Only honest signals:

- Was it completed when you left (March 2026)? If partial, how far, and what was the plan?
- Downtime incidents during the migration: none / few?
- Features delivered during the migration?
- Developer experience or velocity changes you observed?
- Client feedback?

### 9. What went wrong / what you'd do differently

`[CONFIRM: A3]` Every Director asks this. Have one real thing. Candidate themes (only if true): underestimated shared concerns (auth, styling), running two stacks longer than planned, tests coupled to implementation, AI-translated code that hid subtle behavior changes, should have aligned with client teams earlier.

### 10. Lessons

Pick 2–3 you genuinely believe:

- Migrations are product projects, not tech projects: they need a roadmap, stakeholders and visible progress.
- Incremental beats big-bang when users depend on the product daily.
- Framework-independent business logic is what makes a migration cheap.
- Tests against behavior are your safety net; tests against implementation become migration cost.
- AI accelerates the mechanical part; the risk moves to review and verification.

## 2-minute version (template)

> "At Empathy.co I worked on Playboard, the tool Kroger's digital merchandisers use to `[CONFIRM: what they do]`. The frontend was in Vue, and `[CONFIRM: the reason]`, so in 2025 I drove the migration to React and Next.js.
>
> The constraint was that merchandisers use it every day and client teams kept asking for features, so we couldn't stop the product or do a big-bang rewrite. I `[CONFIRM: designed / proposed]` an incremental approach: `[CONFIRM: how routing and coexistence worked]`, so every section could move independently and roll back if needed.
>
> To keep feature delivery going in parallel, we used AI-assisted development heavily for the mechanical part — `[CONFIRM: e.g. converting components and tests]` — while I focused on conventions, reviews and the tricky parts like `[CONFIRM: auth, shared state, styling]`. Our tests `[CONFIRM: E2E on critical flows]` were the safety net for parity.
>
> The result was `[CONFIRM: outcome — zero downtime, features shipped, % migrated by March 2026]`. If I did it again, I'd `[CONFIRM: one lesson]`."

## 6-minute version

Same structure, adding: the options table with your reasoning, one concrete technical challenge and how you solved it, one AI example including a mistake caught, how you communicated progress to stakeholders, and the lessons.

## Hard follow-ups to rehearse

1. "Why React? Vue 3 is a perfectly good framework. Wasn't this just preference?"
2. "Who approved it, and how did you convince them?"
3. "How did you estimate it? Were you on time?"
4. "What exactly does 'zero downtime' mean here? Any incidents at all?"
5. "How did you prove the React version behaves like the Vue one?"
6. "If features kept shipping, did you build things twice?"
7. "How did you decide what to migrate first?"
8. "How did you handle shared concerns — auth, routing, global state, styles — across two stacks?"
9. "What would have made you stop or roll back the migration?"
10. "How much did AI help, really? Give me an example where it got something wrong."
11. "How did you keep consistency when several people and AI tools were writing React code?"
12. "What did the client teams think? How did you keep them aligned?"
13. "Was it finished when you left? Who owns it now?"
14. "What would you do differently?"
15. "If adidas asked you to migrate an Angular app to React, what would you do in the first month?"

### Model answer for #1 (fill the reason)

> "It wasn't about preference. `[CONFIRM: real reason, e.g. 'Vue 2 reached end of life, so we had to migrate anyway. Once we were paying the migration cost, we compared Vue 3 and React/Next.js for our needs: …']`. I also made sure we weren't migrating for its own sake: the plan had to keep delivering features to Kroger the whole time."

### Model answer for #15 (no facts needed)

> "First I'd make sure we actually need it: what problem does it solve for the business — hiring, end of support, performance, a platform direction? Then I'd map the app: routes, traffic, critical flows, test coverage and where business logic lives. I'd put behavioral E2E tests on the critical journeys before touching anything. Then pick an incremental path — usually route by route behind a shared shell or proxy — start with a low-risk but real section to prove the approach, and agree with product how feature work coexists with the migration. And I'd make progress visible, because migrations lose support when nobody can see them moving."

## Mistakes to avoid

- "We" everywhere — say what **you** decided and did.
- Presenting it as a tech wish ("React is better").
- Pretending it was flawless.
- Inventing percentages, durations or team sizes.
- Getting lost in hook-level details before the Director asks.
