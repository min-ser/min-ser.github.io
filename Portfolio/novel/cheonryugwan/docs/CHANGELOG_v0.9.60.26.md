# v0.9.60.26 — World Atlas & Canon Folio

## Source changes
- `static/assets/world-canon-finish-v09626.css`: world atlas moonlight/fog/map depth, gold interactive pins and faction light tokens, folio/parchment paper layers, canonical document list and search, safe mobile viewport, accessibility and reduced-motion controls.
- `app.js`: color theme metadata tracks world focus; entering documents preserves world/canon index scroll position; returning from document restores index viewport.
- `index.html`: stylesheet linked without altering canonical header ownership.
- `scripts/test-world-canon-v09626.mjs`: static regression check added to `npm run check`.
- `scripts/build-full-site-preview.py`: version updated; exact real source CSS and app.js are compiled into all-pages preview.
- `publishing/all-pages-preview.html`: regenerated, then 12 actual app-rendered no-JS fallback screens re-inserted.

## Validation
- `npm run check`: pass; `npm run test:integration`: pass.
- Playwright Chromium same-code page content at 320,360,390,430,1440px, all 9 main screens: no horizontal overflow, no JS exceptions, header y=0 / height 60px mobile and 64px desktop.
- World atlas map/faction selected state, martial tab, world search/reset: passed; canon source search/reset, document view, return to original index scroll: passed.
- No-JS 12 route fallback passed and world anchor works.
- `prefers-reduced-motion:reduce`: hero and atlas mist have `animation-name:none`; animated site particles are hidden over long source documents.
- 39 image assets SHA-256 identical to v0.9.60.25.
- Official `world-atlas.png` design reference and actual Chromium world screenshot comparison saved.

## Remaining
- v0.9.60.25 relation/emotion canon verification is **still incomplete**; preview fixture is not authoritative novel canon.
- Real iPhone/low-end motion FPS, live NOVEL content, deployed GitHub Pages and user design approval not verified.
- `v0.9.60.27` next: revision/design screen and shared controls.
