# Frontend interview prep

pnpm workspace for two **independent** interview processes.

| Package                                            | What it is                                                |
| -------------------------------------------------- | --------------------------------------------------------- |
| [packages/tech-interview](packages/tech-interview) | React/TypeScript coding interview exercises               |
| [packages/final-round](packages/final-round)       | Final interview with the Director of Software Engineering |

These are separate prep tracks, not steps of one coach flow.

## Install

From the repo root:

```bash
pnpm install
```

## Tech interview

See [packages/tech-interview/README.md](packages/tech-interview/README.md).

Run an exercise from the repo root (by number):

```bash
pnpm exercise 01
# or: pnpm exercise 1
```

Optional second arg for another script (`build`, `preview`, …):

```bash
pnpm exercise 01 build
```

In Cursor: `Start exercise NN as interviewer` → later `Debrief` / `Teach mode`.

## Final round

See [packages/final-round/README.md](packages/final-round/README.md).

In Cursor: `Start final round` (uses only `packages/final-round/`; no coding-exercise coach).
