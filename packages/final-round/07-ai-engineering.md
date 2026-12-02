# 07 — AI-assisted and agentic engineering

The offer explicitly lists AI-assisted development, context engineering, spec-driven development and agent workflows. The tech round already watched you use AI while coding. The Director will test **judgment**: how you keep quality, consistency and security when AI writes a lot of the code, and whether you could help a team adopt it well.

Your positioning in one sentence:

> "AI made me faster at the parts that are mechanical, which gave me more time for the parts that need judgment: architecture, reviews and testing. The quality bar didn't move; the checks around the AI got stronger."

## Your evidence

| Evidence                                                                                      | What it proves                                                          | Status                                     |
| --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- | ------------------------------------------ |
| AI-assisted development during the Playboard Vue → React migration, keeping parallel delivery | Real production use under pressure                                      | Tools and tasks `[CONFIRM: A3]`            |
| PipeBox runs pipelines from desktop, terminal or **MCP**                                      | You understand agent tooling and give agents safe, local feedback loops | Public repo                                |
| Mockingbird                                                                                   | Makes it cheap to verify UI against edge cases, including AI-written UI | Public repo                                |
| This prep repo: `AGENTS.md`, Cursor rules per process, briefs vs spoilers                     | Context engineering in practice                                         | Live example, mention lightly              |
| Tools you use                                                                                 | Cursor, Claude / Claude Code, MCP, OpenAI, Gemini, OpenRouter, OpenCode | Which at work vs personal: `[CONFIRM: A3]` |

## Core concepts (be able to explain in 30 seconds each)

**Context engineering** — Deciding what the model sees: project rules, architecture docs, conventions, relevant files, types, examples of "how we do it here", and constraints. The quality of output is mostly the quality of context. Practical forms: `AGENTS.md`/rules files, small focused tasks, pointing to a reference implementation, keeping irrelevant code out.

**Spec-driven development** — Write the intent first (acceptance criteria, interfaces/types, edge cases, test cases), then let the agent implement against it, then verify against the spec. The spec becomes the review checklist. It moves human effort from typing to specifying and verifying.

**Agentic workflows** — The model plans and executes multi-step tasks with tools (edit files, run tests, run lint, query docs) in a loop. Useful for well-bounded work with a fast feedback signal (tests, types, lint). Risky for open-ended, cross-cutting design changes.

**MCP (Model Context Protocol)** — A standard way to expose tools and data to AI clients. Examples: a CI runner (PipeBox), issue tracker, design tokens, internal API docs, error tracking. Value: the agent gets real signals instead of guessing. Risk: permissions — read-only by default, scoped access, audit.

## Suggested answers

### "How has AI changed your workflow?"

> "The biggest change is where my time goes. I spend less time typing boilerplate and more time on specifying the task, reviewing and testing. In the Playboard migration `[CONFIRM: A3 — e.g. translating Vue components to React, writing test scaffolding]`, AI helped us keep shipping features to Kroger while migrating. But I treated the output like a pull request from a fast new teammate: it had to follow our architecture, pass the tests, and I had to understand every line before merging. If I couldn't explain it, it didn't go in."

### "How do you validate AI-generated code?"

> "Same gates as human code, plus a few extra habits. Small diffs, so review is real. Types and lint as the first filter. Tests for behavior — and I'm careful when the AI writes both the code and the test, because it can encode the same misunderstanding twice, so I write or review the test cases myself first. Then I check the things AI is typically bad at: edge cases, error and loading states, accessibility, security issues like unsafe HTML or leaked secrets, and whether it reinvented something we already have. That last one is where tools like Mockingbird help — I can quickly see how the UI behaves with a 500 or a slow response."

### "What are the risks of agentic development?"

> "Four main ones. First, architectural drift: each change looks fine, but together the codebase stops being consistent. Second, false confidence: code that looks clean and passes happy-path tests but misses edge cases. Third, security and supply chain: agents adding dependencies, mishandling secrets, or having too much access through tools. Fourth, the team's understanding: if people merge code they don't understand, debugging production becomes much harder. I handle those with context and conventions written down, small reviewable changes, strong CI gates, scoped tool permissions, and a rule that the author owns the code no matter who typed it."

### "How do you prevent architectural inconsistency with AI?"

> "Make the architecture explicit and machine-readable. Rules files or `AGENTS.md` with the conventions, folder structure and patterns we use; reference implementations the agent should copy; lint rules for import boundaries so violations fail CI instead of depending on a reviewer's attention. In a migration, that mattered a lot: we wanted the React code to look like it was written by one team `[CONFIRM: A3 — did you create rules/prompts/templates?]`. And reviews focus on design, because the formatting and typing are already automated."

### "How would you introduce AI workflows to a team?"

> "Start with low-risk, high-repetition work: tests, migrations of simple components, documentation, explaining legacy code. Share prompts and rules in the repo so everyone gets the same context. Keep the same review and CI bar, and measure things the team cares about — cycle time, review load, escaped bugs — not lines generated. Pair people who are skeptical with people who use it well, and listen to the skeptics: their concerns usually point at real gaps, like missing tests. I'd also agree on clear limits, like no agent changes to auth or payment code without extra review."

### "How do you balance productivity and quality?"

> "I don't think they're opposed if the feedback loop is fast. AI increases the volume of code, so the bottleneck moves to review and verification. My answer is to invest there: better tests, faster CI, preview environments, and tools that run checks locally — that's literally why I built PipeBox, so I or an agent can run the real pipeline before pushing. Speed comes from short loops, not from skipping checks."

### "How can AI improve testing and code reviews?"

> "For testing: generating test scaffolding and edge-case lists from a spec, converting manual QA steps into Playwright tests, and finding untested branches. For reviews: a first-pass review for obvious issues, summarizing large diffs, and checking against our conventions. But humans still review design decisions and anything security-sensitive. AI review is a filter, not an approval."

## Follow-ups the Director may push

- "Give me a concrete example where AI was wrong and you caught it." → `[CONFIRM: A3]` Prepare one real example. Typical: a translated component lost a Vue watcher's behavior (`watch` → `useEffect` dependency mistakes), or a stale closure, or event handling semantics changed.
- "Did AI actually make the migration faster? How do you know?" → Don't invent percentages. Say what you can observe: features kept shipping during the migration; mechanical conversions took less effort; the review load moved. `[CONFIRM]`
- "Would you let an agent open PRs autonomously?" → For bounded, well-tested tasks (dependency bumps, codemods, test additions) with CI and human review; not for core flows.
- "What about IP, data privacy, client code?" → Use company-approved tools and policies; don't paste secrets or client data into unapproved tools; enterprise settings for no training on code.
- "How do junior engineers learn if AI writes the code?" → Make them explain their PRs; pair on reviews; ask them to write the spec and tests first; use AI as a tutor ("explain this legacy code") rather than a replacement.

## Mistakes to avoid

- Sounding like an AI evangelist without guardrails, or the opposite, dismissing it.
- Claiming productivity numbers you didn't measure.
- Listing tools instead of describing a workflow.
- Saying "AI writes the tests" without addressing the same-misunderstanding-twice risk.
- Over-selling side projects as if they were production systems.
