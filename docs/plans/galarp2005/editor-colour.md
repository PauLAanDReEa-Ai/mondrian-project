# Editor PR 6 — Colour and lines

Build on #42 (which includes #41). Use the existing Matrix hue and geometry helpers, preserve the current frame and variation, and keep both verbose and compact recipes editable. Following MVP §4.3, Invert contrast and Invert palette share one toggle. Use CSS for live colour and bake the displayed fills into standalone downloads.

Test keyboard steps, presets, neutral fills, custom resize, URL navigation, compact recipes, bounds and standalone SVG colours. Verify pnpm check, pytest, editor browser specs and static routes. Pending human cross-lane review.

Declaration delta is unchanged. All inputs come from existing work geometry, swatches and Matrix styles.

## AI Review Log

| Prompt / tool | ACCEPT or REJECT | Human verified? |
| --- | --- | --- |
| ChatGPT — adapt colour controls to the integrated editor | ACCEPT — reuse Matrix bounds and recipe fields | Pending |
| Keep the default export colours after editing | REJECT — downloads must retain the selected palette | Pending |
