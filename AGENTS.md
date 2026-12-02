# Agent instructions

pnpm workspace for Adidas interview prep. Two **independent** processes — do not mix their coach flows.

Shared role context: `docs/OFFER-FRONTEND.md`.

| Process                 | Package                    | Coach rule                               |
| ----------------------- | -------------------------- | ---------------------------------------- |
| Tech interview (coding) | `packages/tech-interview/` | `.cursor/rules/tech-interview-coach.mdc` |
| Final round (Director)  | `packages/final-round/`    | `.cursor/rules/final-round-coach.mdc`    |

## Tech interview

Coding / code-review practice. From the repo root: `pnpm install`, then `pnpm exercise <NN>` (e.g. `pnpm exercise 01`). Alternatives: `pnpm --filter prep-<exercise> dev` or `cd packages/tech-interview/exercises/<id> && pnpm dev`.

Shared UI: `packages/tech-interview/packages/prep-shared` (`@prep/shared/styles.css`, `@prep/shared/products`). Keep exercise-local fixtures when the schema or volume is intentional.

Grade at a senior bar; keep exercise work frontend-first.

| Say                                | Mode                                                  |
| ---------------------------------- | ----------------------------------------------------- |
| `Start exercise NN as interviewer` | Brief, timebox, no spoilers                           |
| `Debrief`                          | Review after the attempt                              |
| `Teach mode`                       | Guided solution only after debrief or an explicit ask |

`NN` is `00`–`15`.

- Candidate-facing: `packages/tech-interview/exercises/<id>/BRIEF.md`
- Spoilers: `packages/tech-interview/exercises/<id>/COACH.md` — do not paste during the live exercise

## Final round

Interview with the Director of Software Engineering. Separate from the coding exercises.

Candidate facts: `docs/CANDIDATE-PROFILE.md`. Confirmed answers: `packages/final-round/00-facts-intake.md`. Never invent facts; ask when a `[CONFIRM]` is hit.

| Say                                                                    | Mode                                       |
| ---------------------------------------------------------------------- | ------------------------------------------ |
| `Start final round`                                                    | Full mock director interview (45–60 min)   |
| `Start final round: warmup \| migration \| design \| behavioral \| ai` | Focused mock (see `11-mock-interviews.md`) |
| `Feedback` / `Next` / `Redo`                                           | During a mock                              |

Do not run the tech-interview interviewer / debrief / teach flow. If prep material is missing, help add it under `packages/final-round/` when the user asks.
