# Agent instructions

pnpm workspace for Adidas interview prep.

From the repo root: `pnpm install`, then `pnpm --filter prep-<exercise> dev` (or `cd packages/tech-interview/exercises/<id> && pnpm dev`).

Shared UI: `packages/tech-interview/packages/prep-shared` (`@prep/shared/styles.css`, `@prep/shared/products`). Keep exercise-local fixtures when the schema or volume is intentional.

Role context for both rounds: `docs/OFFER-FRONTEND.md`. Read it before an interview or debrief. Grade at a senior bar and keep exercise work frontend-first.

## Tech interview

| Say                                | Mode                                                  |
| ---------------------------------- | ----------------------------------------------------- |
| `Start exercise NN as interviewer` | Brief, timebox, no spoilers                           |
| `Debrief`                          | Review after the attempt                              |
| `Teach mode`                       | Guided solution only after debrief or an explicit ask |

`NN` is `00`–`15`.

- Candidate-facing: `packages/tech-interview/exercises/<id>/BRIEF.md`
- Spoilers: `packages/tech-interview/exercises/<id>/COACH.md` — do not paste during the live exercise

## Final round

When the user says `Start final round`, work in `packages/final-round/`. Do not run the exercise flow. The package is a placeholder until prep material is added.
