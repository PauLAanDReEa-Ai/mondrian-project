# Editor PR 9 — global plane clip lab (U6-T7 / D-38)

Add three accessible visual chips in the existing Plane clip lab group. The chosen silhouette applies to red, yellow and blue AABB planes together; neutral planes, line overlays, original geometry and catalogue remain untouched. Reuse Matrix render plans and its existing SVG clipPath implementation. Rectangle restores the source plan. The exposed area uses the paper token. This is a pedagogical silhouette, not a measured work or a new partition.

The clip choice is editor-only state: one undo step per change, reversible reset, hold-to-compare shows the measured original, and the per-work draft restores it. Existing v1 drafts continue to work. A recipe link opened in a new navigation takes precedence and has no clip override; the current history entry can retain local clip state on reload. URL/QR schema stays unchanged per D-38. The chips clarify that SVG/HTML/PNG exports preserve the mask and links do not. CSV remains the original partition. Do not duplicate SVG geometry or add draggable internal controls.

Verify all three shapes, neutral/line preservation, no mutation, variation and format compatibility, undo/reset/compare, legacy/invalid drafts, reload versus shared recipe precedence, exported SVG paper and mask, mobile and desktop controls. Use the existing tests and run pnpm check, pytest and Playwright. Human verification remains pending.

Declaration delta: none. Measurement source: existing Matrix catalogue geometry; no new measurements.

## AI Review Log

| Prompt / tool | ACCEPT or REJECT | Human verified? |
| --- | --- | --- |
| ChatGPT — add the D-38 chip integration | ACCEPT — reuse Matrix clipPath with editor-only plan overrides | Pending |
| Per-plane selection and new recipe query keys | REJECT — global chips satisfy U6-T7; D-38 leaves recipe overrides for later | Pending |
| Gala — choose global coloured-plane clips, paper and local draft | ACCEPT — meet the selected scope and preserve neutral planes | Pending |
