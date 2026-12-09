# v0.9.60.24 — Character Archive Atelier

## Implemented
- Character atlas and profile scoped CSS, unified frame/padding, midnight lacquer + gold finish.
- Explicit (not inferred from arbitrary text) faction color tokens for known characters; unknowns remain neutral.
- Non-cropping portraits, subtle one-shot profile light transition, reduced-motion support.
- PC 3-column character atlas, mobile single-column layout.
- Same-code complete full-site preview and 12 JavaScript-off fallback screens.

## QA
- `npm run check`, `npm run test:integration`, `npm run test:viewport`: pass.
- Chromium PC 1440/1672px, mobile 360/390/430px: no x overflow.
- Header stable PC 64px / mobile 60px; 9 menu routes all navigated; character profile & back tested.
- Reader PC & mobile parchment regression maintained. Raw media assets unchanged (39 / 39 SHA-256).
- Official character-page reference not supplied; only before-vs-after implementation screenshots available.
- iPhone/Safari, operational NOVEL data and deployed Pages are not independently verified.
