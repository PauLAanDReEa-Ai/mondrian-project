# Seat 4 plan — Gallery SVG pedagogy and method depth

**Author:** Yassin-Skirej

**Scope:** S4-T1, S4-T2 and S4-T3 · M3 Wave A · D-38

## Baseline found on `main`

- `Frame.astro` already derives the shared render plan and calls
  `renderSvg(plan)`. Keep this as the only public study renderer.
- `/gallery/` already uses `Frame`, but still presents the Wave A scaffold
  banner and has only a minimal explanation of the rendering contract.
- `/gallery/<slug>/` renders the caption beside the figure rather than as its
  child. That prevents the study container from controlling caption layout
  semantically and with a container query.
- `/method/` describes measurement and prior art, but does not explain the
  required analyzer → schema → catalog build → uncertainty → rights sequence.
- `study.css` declares a size container but has no `@container` rules. The
  paper's aspect ratio is already derived from catalogue canvas dimensions.

## Decisions

1. Keep `@mondrian/matrix` as the owner of the plan and `renderSvg(plan)` as the
   owner of painting pixels. The gallery card grid may arrange cards, but it
   must not draw artwork using CSS Grid cells or screenshots.
2. Make `Frame` a figure with a slot for its `figcaption`. The gallery keeps a
   compact SVG figure without a long caption; the source-detail page supplies
   the caption inside the same figure.
3. Write the five Method stages from repository contracts. Explicitly say that
   the M4 analyzer CLI is currently a scaffold and does not yet extract image
   geometry. Do not describe a planned feature as shipped.
4. Use the `.study` inline-size container to adapt stage spacing and caption
   layout. Do not change `--paper-ratio`, `aspect-ratio`, or source geometry in
   any container query.
5. Keep the public shell static: no Svelte island and no runtime API call.

## Verification plan

- Gallery: each card contains an inline `<svg>` within `.study__svg`; no
  `.study__grid` renderer and no `astro-island`.
- Source detail: its `figcaption` is a direct child of the source figure;
  `?theta=banana` continues to resolve to zero.
- Container query: wide study containers switch the caption to a two-column
  layout; narrow containers return to a stacked layout; the source paper ratio
  remains constant.
- Run `pnpm check` locally and inspect the built gallery and detail page at
  desktop and mobile widths before describing those checks as passed.

## Not in this M3 change

- Schema, matrix, analyzer and editor implementation (other lanes own them).
- A student's M8 measured work. M8 requires a named reproduction, catalogue
  source, manually checked points/edges/line dimensions, uncertainty, EU/US
  rights rows and a cross-lane human review. No measurements or rights status
  are invented in this plan.

## AI review notes to complete in the PR

| AI suggestion / decision | Decision | Human verification |
| --- | --- | --- |
| Keep the existing shared `renderSvg(plan)` path; do not build a parallel renderer. | ACCEPT | Pending author review of the diff and rendered gallery. |
| Describe the M4 analyzer as complete because its CLI exists. | REJECT | The checked-in CLI says “scaffold”, returns `status: scaffold`, and exits 2; the M4 scaffold assigns implementation to Seat 1. |
| Move the source caption into the figure so it is valid figure semantics and can be queried by the figure's container. | ACCEPT | Pending author review in browser at wide and narrow widths. |

Assistant-run checks are not human checks. The author must replace the pending
verification notes with checks actually performed before requesting review.
