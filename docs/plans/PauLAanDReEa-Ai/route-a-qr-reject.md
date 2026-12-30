# Route A — QR recipe payload guard

## Context
The QR code must open the public Neoplastix URL and reconstruct the composition from a compact recipe. It must not transport the rendered artwork itself.
## Rejected AI suggestion
The rejected suggestion was to include the complete SVG or the full work JSON inside the QR URL so that the image could be reconstructed with all its graphic data.
## Why this suggestion was rejected
This approach is not appropriate for this product because:
- it makes the URL unnecessarily large;
- it can exceed practical QR and browser URL limits;
- it duplicates the catalogue and graphic data;
- it prevents the QR from remaining a compact recipe handoff;
- it conflicts with D-27 and D-33.
D-27 requires the QR to encode the recipe URL rather than the graphic. D-33 keeps the canonical Neoplastix URL as the public destination.

## Decision
The QR URL will contain only the compact recipe parameters needed to reconstruct the composition, such as:
- version;
- surface preset;
- work identifier;
- orientation;
- frame and transformation values.
The SVG, full work JSON, geometry and image data remain outside the URL.

## Implementation
Added a regression test in:
`packages/matrix/tests/index.test.js`

The test passes graphic payloads deliberately, including SVG, full work JSON and geometry, and verifies that none of them appears in the serialized QR recipe.
This protects the existing compact-URL behaviour against future regressions.
## Verification
Command executed:
`pnpm --filter @mondrian/matrix test`
Result:
- 1 test file passed;
- 23 tests passed;
- 0 tests failed.

## AI Review Log
| Prompt / tool | ACCEPT or REJECT | Human verified? |
| --- | --- | --- |
| Include the complete SVG and full work JSON in the QR URL | REJECT — this conflicts with D-27 and D-33. The implementation keeps a compact recipe URL instead. | Yes — Paula reviewed the decision rules and verified the local test result. |

## Scope
This PR only protects the QR recipe URL contract. It does not change the artwork catalogue, the editor UI, the PWA or the Torres-García work.