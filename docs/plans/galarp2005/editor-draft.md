# Editor PR 8 — local drafts (U6-T5)

Build on #44. Save the last committed settings for each work and deployment path. Keep the 15-step undo stack in memory. Reopen a plain Create route to resume editing with an empty history. Preserve unrelated URL parameters and the fragment without saving them.

A shared link, including a compact QR recipe or partial settings, takes precedence over the whole draft. Opening a link alone should leave the existing draft intact. Browser Back and Forward follow the URL. Save completed edits, undo and reset. Ignore temporary comparison and cancelled gestures.

Use the existing editor readers for validation and normalization. Ignore corrupt, oversized, foreign and unsupported versions. Keep editing and URL updates available when storage is denied or full. Access browser storage only after mount.

Test isolation, recipe precedence, gesture cancellation, navigation, denied storage, and recovery on mobile and desktop. Run pnpm check, pytest and static page checks. Human review pending.

Declaration delta is unchanged. Existing Matrix geometry and swatches supply the composition.

## AI Review Log

| Prompt / tool | ACCEPT or REJECT | Human verified? |
| --- | --- | --- |
| ChatGPT — adapt local drafts to #44 | ACCEPT — reuse the editor state and recipe writers | Pending |
| Overwrite the draft on opening a shared link | REJECT — previewing another recipe would discard local edits | Pending |
