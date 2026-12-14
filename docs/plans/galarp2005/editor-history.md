# Editor PR 7 — Undo, Reset and Hold to compare

Build on #43, including the pending variations and resize changes. Keep 15 editor states with only format, frame, variation, hue, palette and line weight. Treat a drag or slider gesture as one edit. Ignore duplicate states and cancelled gestures. Browser navigation starts a fresh history.

Reset restores the original work and is undoable. Comparison temporarily shows the original frame and artwork while holding the button, Space or Enter. Release, cancellation or loss of focus ends the preview. Keep the URL, study link and undo history intact during comparison. Leave local draft persistence for a separate change.

Verify state isolation and limits, mixed edits, repeated undo, pointer cancellation, compact links and keyboard controls. Run pnpm check, pytest and Chromium editor tests on the built site. Check the home and contribute pages for islands.

Declaration delta is unchanged. Existing Matrix geometry supplies the original frame. No new measurements.

## AI Review Log

| Prompt / tool | ACCEPT or REJECT | Human verified? |
| --- | --- | --- |
| ChatGPT — adapt the history draft to the current editor | ACCEPT — reuse the recipe writers and compact snapshots | Pending |
| Store work data or rendered SVG for each step | REJECT — the editor can derive both from the source and settings | Pending |
