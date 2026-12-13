# Editor PR 5 — geometric variations (U6-T3)

This branch includes the pending corner resize commit from #41 (15290d4) and upstream main (4346a14). Review the final feature commit for the variation changes. Integrate #41 first.

Each selection starts with a snapshot of the measured work. Matrix applies the horizontal mirror, vertical mirror or half-turn. Original restores the source geometry. Preview and exports share one render plan. Contrast inversion belongs to the colour controls and remains disabled.

The editor reads and writes var for ordinary links and r for compact Matrix recipes. The QR link targets the current work route. The format and corner controls use the same recipe keys when editing a compact link. Unsupported variations fall back to Original. The study link carries the query, with gallery rendering outside this change.

## Verification

Run pnpm check, uv run pytest and the editor Playwright specs against the built site. Check that the home and contribute pages contain no Astro islands. In the editor, alternate mirrors, resize a corner, reload and return to Original. Inspect the SVG metadata and reopen a compact recipe.

Declaration delta is unchanged. Geometry comes from the existing Matrix work. No new measurements.

## AI Review Log

| Prompt / tool | ACCEPT or REJECT | Human verified? |
| --- | --- | --- |
| ChatGPT — adapt the existing variations draft to current exports and #41 | ACCEPT — reuse Matrix and keep the original work immutable | Pending for this revision |
| ChatGPT — fix QR restoration and add browser regression tests | ACCEPT — the generic create path lacks the work slug | Pending for this revision |
| Apply contrast inversion with geometric variations | REJECT — deferred to the colour increment as previously agreed | Prior scope decision |
