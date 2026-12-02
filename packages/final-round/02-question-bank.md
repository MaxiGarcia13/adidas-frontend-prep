# 02 — Question bank

35 questions, prioritized for a Director of Software Engineering after a passed tech round. Each has what they're really evaluating and the story or file that answers it. Questions marked ★ have full answers in `03-top-15-answers.md`.

Story keys (see `05-star-stories.md`): **MIG** migration · **SQD** squad lead · **KRG** Kroger features · **QA** testing/CI/workflow · **RT** real-time at Global Think · **DX** PipeBox/Mockingbird · **AI** AI during migration · **THM** Leadtech theming · **PERF** Capitole performance.

## Tier 1 — near certain

| #   | Question                                                                             | Really evaluating                                              | Use             |
| --- | ------------------------------------------------------------------------------------ | -------------------------------------------------------------- | --------------- |
| 1 ★ | Tell me about yourself.                                                              | Clear narrative, seniority, relevance to the role in 2 minutes | `08`            |
| 2 ★ | Why adidas? Why this role?                                                           | Real motivation, research, not "any job"                       | `08`            |
| 3 ★ | Walk me through the most complex project you've led.                                 | Ownership, scope, decisions, honesty about trade-offs          | MIG             |
| 4 ★ | Why migrate from Vue to React? Wasn't that a risk?                                   | Business-driven decisions vs fashion                           | MIG             |
| 5 ★ | Tell me about leading the frontend squad. What did leading mean for you?             | Leadership style, delegation, hands-on balance                 | SQD             |
| 6 ★ | Tell me about a disagreement with another engineer or product.                       | Maturity, data over ego, commitment after decision             | `[CONFIRM: B5]` |
| 7 ★ | How do you balance technical debt against delivery?                                  | Pragmatism, speaking business language                         | MIG, SQD        |
| 8 ★ | How do you use AI in your daily work? How do you make sure it doesn't lower quality? | Judgment with modern tools, explicitly in the offer            | AI, DX          |
| 9   | What are you looking for in your next role?                                          | Fit, ambition, stability                                       | `08`            |
| 10  | Do you have questions for me?                                                        | Curiosity, seniority, research                                 | `10`            |

## Tier 2 — likely

| #    | Question                                                               | Really evaluating                                             | Use                     |
| ---- | ---------------------------------------------------------------------- | ------------------------------------------------------------- | ----------------------- |
| 11 ★ | Tell me about a production incident you handled.                       | Calm under pressure, ownership, learning loop                 | `[CONFIRM: A4]`         |
| 12 ★ | How do you keep quality high during a big change like a migration?     | Testing strategy as risk management                           | MIG, QA                 |
| 13 ★ | How would you architect a large React app that several teams work on?  | Boundaries, ownership, conventions, avoiding over-engineering | MIG, Clean Architecture |
| 14 ★ | How do you separate server state, app state and UI state?              | Mature state thinking, reframed tech-round topic              | MIG                     |
| 15 ★ | A page is slow for users. How do you approach it?                      | Measure first, prioritize by impact, production thinking      | PERF, `09`              |
| 16   | How do you mentor junior and mid-level engineers?                      | Growing people, not just code                                 | SQD, `[CONFIRM: B6]`    |
| 17   | How do you influence architecture decisions without being the manager? | Technical leadership through trust and evidence               | MIG, SQD                |
| 18   | What does owning a frontend in production mean to you?                 | "You build it, you run it" mindset                            | QA                      |
| 19   | How do you work with product managers and designers?                   | Collaboration, design literacy                                | KRG, UX/UI background   |
| 20   | How do you onboard into a big existing codebase and become effective?  | Ramp-up plan for adidas                                       | `08`                    |
| 21   | What risks do you see with AI coding agents in a team?                 | Critical thinking about tools they're adopting                | `07`                    |
| 22   | How would you introduce AI workflows to a team that's skeptical?       | Change management, standards                                  | `07`, this repo         |
| 23 ★ | Strengths and weaknesses?                                              | Self-awareness, honesty                                       | `08`                    |
| 24 ★ | What would you bring to adidas? Where do you see yourself in 3 years?  | Value proposition, growth direction                           | `08`                    |

## Tier 3 — possible (scenario and depth)

| #   | Question                                                                                | Really evaluating                                           | Use                           |
| --- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ----------------------------- |
| 25  | Design the frontend for a high-traffic product drop: PDP, availability, cart, checkout. | Frontend system design, failure thinking                    | `06`                          |
| 26  | When would you introduce a Backend for Frontend?                                        | Boundaries between FE and services                          | `06`                          |
| 27  | When would you use micro-frontends, and when not?                                       | Avoiding hype, org-driven architecture                      | `06`, `09`                    |
| 28  | How would you handle a backend service that's slow or failing?                          | Resilience, graceful degradation                            | `06`, DX (Mockingbird)        |
| 29  | How do you approach design systems and shared components across teams?                  | Scale, governance, versioning                               | THM, UX background            |
| 30  | How would you set up CI/CD quality gates for frontend?                                  | Concrete pipeline thinking                                  | QA, DX (PipeBox)              |
| 31  | How do you use feature flags and safe rollouts?                                         | Deploy vs release, rollback                                 | MIG, `09`                     |
| 32  | How do you approach accessibility?                                                      | Inclusive UX as default, not afterthought                   | `09`, UX background           |
| 33  | Tell me about a technical decision you regret.                                          | Honesty, learning                                           | MIG `[CONFIRM: A3]`           |
| 34  | How do you decide when to build vs buy (or use a library)?                              | Cost of ownership thinking                                  | DX projects                   |
| 35  | How do you keep learning? Tell me about your side projects.                             | Curiosity, passion; risk of "too much side, not enough job" | DX, Urban Clarity, GLB Studio |

## Curveballs to have one line for

- "What did you do since March?" → `[CONFIRM: A1]`; calm, factual, pivot to growth.
- "You've been remote for years. How will onsite work go?" → `[CONFIRM: A5]`.
- "What if the team uses a stack you dislike?" → "I care more about consistency and reasons than about my preferences. I'd learn why it was chosen first."
- "Why should we hire you over someone with more backend experience?" → Frontend depth, migration ownership, merchandising domain, AI workflow, quality mindset. "I'm the person who makes the frontend reliable and keeps the team shipping."
- "What salary are you expecting?" → Have a researched range ready; defer to the recruiter if appropriate.
