# 01 — Strategy

## What this round is

The tech interview (React/TS coding with AI, bugs, cart/PLP, Context/Redux/MobX, re-render performance) is **passed**. A Director does not re-run that exam. They decide:

> Would I trust this person to own a complex frontend area on my team, make good calls without supervision, raise the level of people around them, and represent engineering well with product and business?

Expect 45–60 minutes: introductions, your story, 2–3 deep dives into your experience, maybe one design or "what would you do here" scenario, culture/fit, then your questions.

Prep weighting: **70%** stories, judgment, design talk · **20%** architecture talk tracks · **10%** quick technical refreshers.

## How you match the offer

| Offer asks for                               | Your evidence                                          | Strength                         |
| -------------------------------------------- | ------------------------------------------------------ | -------------------------------- |
| ~7+ years, product lifecycle                 | ~8 years, 4 companies, from AngularJS to React/Next    | Strong                           |
| Strong TypeScript / React                    | Empathy, Capitole, Leadtech; passed the tech round     | Strong (already proven)          |
| Angular or Vue valued                        | Vue at Empathy for years, plus migrating off it        | Strong                           |
| State management (Redux/MobX/Context)        | `[CONFIRM: B3]` per job                                | Confirm                          |
| HTML/CSS/Sass hands-on                       | Leadtech multi-theme Sass restructure                  | Good                             |
| Leading engineers / initiatives              | Squad lead 2022–2024; drove the migration              | Strong, needs specifics (A2)     |
| Code quality, reviews, tech debt             | Clean Architecture, Jest/Vitest/Playwright/Cypress, CI | Good                             |
| CI/CD, own what you ship                     | GitHub Actions CI; PipeBox                             | Good; incident story needed (A4) |
| AI-assisted dev, context engineering, agents | AI during the migration; PipeBox MCP; this prep repo   | Strong differentiator            |
| Microservices, REST, cloud (AWS), K8s        | Consumer of APIs; Node at Global Think; AWS/K8s listed | **Gap** — handle honestly        |
| High-volume consumer platforms               | Viajes El Corte Inglés, passport platform              | Medium; not at adidas scale      |
| Domains: merchandising, commerce             | Kroger merchandising/search tooling                    | **Strong, unusual match**        |
| Agile, global teams                          | All-remote career, internal + client teams             | Strong                           |

## Your top selling points (lead with these)

1. **You've led a live framework migration with zero downtime while keeping delivery going.** Most candidates talk about migrations in theory. This is the single best proof of senior judgment you have.
2. **Commerce merchandising domain.** Kroger merchandisers optimizing search and conversion is close to adidas Digital Tech (commerce, merchandising) and Brand & Creation Technologies (internal business tools). Say "merchandising" and "conversion" deliberately.
3. **Lead who stays hands-on.** Squad lead for two years, then drove the migration as a senior engineer.
4. **AI-assisted engineering with judgment.** Used it on real production work under delivery pressure, and you build developer tooling around it (PipeBox with MCP).
5. **Quality mindset.** Full test stack plus CI, and you build tools to make testing easier (Mockingbird for error/edge states, PipeBox for pipelines).
6. **Design-aware engineer.** UX/UI and graphic design training: you speak designers' language, care about accessibility and design systems.
7. **Framework breadth from real shifts.** AngularJS → Vue → React. You know what changes and what stays the same, which is why your migration opinions are credible.
8. **Distributed teamwork.** About eight years remote or hybrid across two countries.

## Gaps and how to handle them

Rule: **name it, bound it, bridge it.** Never bluff; Directors probe exactly where candidates are vague.

| Gap                                   | Honest framing                                                                                                                                                                                                                                                                                                                                                                         |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| AWS / Kubernetes / event-driven depth | "I've worked mostly on the frontend side of those systems, consuming APIs and owning the frontend pipeline. I understand containers, deployments and how a frontend gets its config and talks to services, but I haven't operated a Kubernetes cluster. In a team like yours, I'd lean on platform and SRE for that and own the frontend's part: build, config, monitoring, rollback." |
| AngularJS ≠ Angular                   | "My Angular experience is AngularJS, early in my career. It's not modern Angular. My current depth is React and Vue."                                                                                                                                                                                                                                                                  |
| MobX in production                    | "I haven't used MobX in production. I know the model: observable state, computed values, reactions. It's close to Vue's reactivity, which I used for years."                                                                                                                                                                                                                           |
| Not adidas-scale consumer traffic     | "My consumer work was at Viajes El Corte Inglés and a US passport platform. My most recent product was a B2B tool for Kroger merchandisers, so the challenges were more about complex data and workflows than raw traffic. I'd adapt my performance and resilience habits to a much bigger audience, and I'm excited about that."                                                      |
| The time since March 2026             | `[CONFIRM: A1]` One calm, factual sentence, then pivot to what you've built or learned.                                                                                                                                                                                                                                                                                                |
| Moving from remote to 3 days onsite   | `[CONFIRM: A5]` Show it's a positive choice, not a concession.                                                                                                                                                                                                                                                                                                                         |

## What the tech round already closed (don't over-prep)

- React rendering, keys, stale closures, fetch races, double submit
- Context vs Redux vs Zustand vs MobX mechanics
- List re-renders, memoization, image weight on a PLP
- URL-synced filters
- Using AI live and reviewing its output

These can come back **reframed** as judgment questions:

| Tech round topic      | How a Director may reframe it                                                     |
| --------------------- | --------------------------------------------------------------------------------- |
| State libraries       | "How would you choose a state approach for a team of 30 frontend engineers?"      |
| PLP performance       | "Our PLP is slow on mobile. How do you find out why, and what do you prioritize?" |
| Bugs in cart/checkout | "How do you make sure checkout bugs don't reach production?"                      |
| AI in the exercise    | "How would you roll out AI tools to a team without lowering quality?"             |
| Code review exercise  | "What do you look for in a code review? How do you give hard feedback?"           |

## Topic ranking

| Rank | Topic                                                       | Likelihood          | Kit file                                             |
| ---- | ----------------------------------------------------------- | ------------------- | ---------------------------------------------------- |
| 1    | Tell me about yourself / career story                       | Certain             | `08-behavioral.md`                                   |
| 2    | Vue → React/Next migration deep dive                        | Very high           | `04-migration-deep-dive.md`                          |
| 3    | Why adidas / why this role / hybrid                         | Very high           | `08-behavioral.md`                                   |
| 4    | Leadership, mentoring, influence, disagreement              | Very high           | `05-star-stories.md`, `08-behavioral.md`             |
| 5    | Architecture judgment (large apps, teams, state, migration) | High                | `03-top-15-answers.md`                               |
| 6    | Quality, testing strategy, CI, production ownership         | High                | `03-top-15-answers.md`, `09-technical-refreshers.md` |
| 7    | AI-assisted and agentic engineering                         | High (in the offer) | `07-ai-engineering.md`                               |
| 8    | Commerce / frontend system design scenario                  | Medium-high         | `06-system-design.md`                                |
| 9    | Tech debt vs delivery, prioritization with product          | Medium-high         | `03-top-15-answers.md`                               |
| 10   | Performance and UX at scale                                 | Medium              | `09-technical-refreshers.md`, `06-system-design.md`  |
| 11   | Microservices, BFF, cloud, K8s awareness                    | Medium-low          | `06-system-design.md`, `09-technical-refreshers.md`  |
| 12   | React/TS internals                                          | Low (done)          | `09-technical-refreshers.md`                         |

## Your three messages

Whatever they ask, every answer should reinforce at least one:

1. **I own outcomes, not tickets.** (Migration, squad, quality.)
2. **I make trade-offs explicit and bring people along.** (Alternatives considered, alignment with product and client teams.)
3. **I make teams faster without lowering the bar.** (Tooling, CI, AI with validation.)

## Answer shape

For any experience question, aim for 90–120 seconds:

1. **Context** in one or two sentences (what, who it was for, why it mattered).
2. **Your part** with "I", not "we".
3. **The decision** and one alternative you rejected, with the reason.
4. **Result** — honest signal, even without numbers.
5. **Lesson** — what you'd do the same or differently.

Then stop and let them dig. Directors prefer a clean 2-minute answer with depth on request over a 6-minute monologue.
