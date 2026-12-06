# Seat 6 — composition formats (PR 3)

## Scope

Enable Original, 1:1, 5:4, 4:5, 16:9 and 9:16 in the existing editor. Matrix computes the largest centered frame inside the printable area. The SVG stretches to that ratio without changing the source measurements. Custom format, surface selection and other editing controls stay disabled.

The URL stores `fmt`, `fx`, `fy`, `fw` and `fh`. Reload restores the selected preset; unknown formats fall back to Original. Selecting a format replaces the current history entry and preserves unrelated query parameters and the fragment. The study link follows the current query.

## Implementation

- `formats.js`: format definitions, frame calculation, query serialization and local SVG liquid fill.
- `Editor.svelte`: format buttons, selected state and URL synchronization. Preview and URL share one derived frame.
- Unit tests cover physical proportions on square and non-square surfaces, centering, maximization and source immutability.
- Browser tests cover all presets at 1440px and 390px, keyboard activation, reload, history and study links.

The editor currently uses sticker-50 as a provisional geometry reference. Physical paper display and surface integration belong to Seat 7. The gallery keeps its existing renderer; passing the query does not implement a matching gallery preview.

## Integration

Prepared from upstream `main` at `220891f` on 2026-12-06, after PR 2 (#27) merged. Only the editor, its tests and this note are included.

Branch: `lane/galarp2005-u6-editor-formats-pr3`. U6 identifies the assigned seat, not GitHub issue #6. This follows the PR 2 naming precedent; instructor confirmation of the naming exception remains pending.

## Verification

Results below are assistant-run, not human verification. Final checks on the integrated branch are recorded in the PR description.

Commands: `pnpm check`, `uv run pytest`, and `pnpm --filter @mondrian/web exec playwright test editor-formats` (after installing Chromium). When Astro preview is unavailable, the browser tests can run against the built site served over HTTP.

## AI Review Log

| Prompt / tool | ACCEPT or REJECT | Human verified? |
| --- | --- | --- |
| ChatGPT — implement six presets with shared Matrix helpers and URL persistence | ACCEPT — original scoped implementation authorized by the author | Original version: author reported format and reload checks on 2026-11-24; current revision pending |
| ChatGPT — simplify duplicated state/menu data, clarify comments and add browser regression tests | ACCEPT — author requested the revision and PR creation | Pending; automated results are assistant-run |

Declaration delta: none. Measurement source: existing Matrix geometry; no new measurements. Cross-lane reviewer proposed: @PauLAanDReEa-Ai. Human approval remains pending.
