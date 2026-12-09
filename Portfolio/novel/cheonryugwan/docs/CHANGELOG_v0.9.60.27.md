# v0.9.60.27 — Revision History, Design Gallery & Common Interaction Finish

## Actual code changes
- `app.js`: the `history` route now distinguishes public website UI versions from non-public NOVEL `04_ARCHIVE` contents. Descriptions are grounded in existing .24–.26 source changelogs; .27 records its current QA changes.
- `app.js`: design gallery gets an interactive grouping by all/home-library/reader/world, with original seven target sheets unchanged and zoom dialog preserved.
- `app.js`: page-only route transition is applied when changing routes, excluding the reader and reduced-motion users; the fixed shared header is untouched.
- `static/assets/site-ui-finish-v09627.css`: scope-limited matte navy/gold history and design layouts, proper hover/focus/pressed states, mobile responsive single-column structure and restrained page-entry animation.
- `index.html`, npm version, same-source preview build script, and `scripts/test-site-ui-finish-v09627.mjs` updated.
- The generated self-contained preview embeds actual `app.js` and the original CSS cascade. Twelve no-JS fallback pages are captured from the same renderer.

## QA
- `npm run check`, `npm run test:integration`, `npm run test:viewport`: passed.
- Playwright Chromium, five viewport widths (320,390,430,1440,1672px), nine primary routes = 45 navigations; zero horizontal overflow or JavaScript errors.
- Canonical header stays y=0, mobile 60px, desktop 64px.
- Design filter: full seven, two home/library, four reader. Design dialog opens and closes on Escape, keyboard focus outline visible.
- `prefers-reduced-motion:reduce` turns off the page-entry animation; no reader/header override.
- PC reader spread and mobile parchment 220px scroll regression verified.
- All 39 source image and decorative artwork files unchanged by SHA-256.
- JS-disabled preview includes 12 app-rendered fallback screens.

## Open gates
- No approved *history or design gallery* visual goal art was available; implementation before/after comparisons were produced, not an official target-vs-actual approval.
- Relationship/emotion canon verification (.25) still awaiting authorized original NOVEL materials.
- Real iPhone Safari/ChatGPT file viewer, low-end device FPS/accessibility audit, operational NOVEL sync, GitHub Pages build/deploy and final user design approval not verified.
