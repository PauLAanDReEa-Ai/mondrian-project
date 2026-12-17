## Summary

-

## Plan

Link: `docs/plans/<handle>/…`

## Declaration delta

What changed in your AI / process declaration (or “none”).

## Measurement source

Work slug / catalogue source / reproduction record (or “n/a — no measurement”).

## Cross-lane reviewer

Requested reviewer (human): @

## AI Review Log (required if assisted)

| Prompt / tool | ACCEPT or REJECT | Human verified? |
| --- | --- | --- |
| | | |

Assistant-run checks are **not** human checks. AI never approves or merges.

## Checklist

- [ ] Branched from current `main` as `lane/<handle>-issue-<n>-<slug>`
- [ ] One concern only
- [ ] `pnpm check` / relevant pytest green locally
- [ ] No Svelte outside `packages/editor` (unless this PR is the editor)


## Visual QA (required when this PR touches chrome)

Use [docs/style/VISUAL-QA-CHECKLIST.md](docs/style/VISUAL-QA-CHECKLIST.md) and record the route, viewport, browser, and result.

- [ ] Visual QA checklist completed or marked not applicable with reason
- [ ] Evidence or reproducible manual-check note included
