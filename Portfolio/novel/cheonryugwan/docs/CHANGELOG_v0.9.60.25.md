# v0.9.60.25 — Relationships & Visual Gallery Finish

## Changes
- Separate `relations-gallery-finish-v09625.css` for document-mention explorer and approved visual gallery.
- Antique gold/card selection and dashed mention-link styling; no fabricated relationship edges.
- Responsive 44px minimum tap controls, image `object-fit: contain`, keyboard-visible focus and reduced-motion.
- User-approved canonical source data and app.js remain unaltered.

## Verification
- `npm run check`, `npm run test:integration`, `npm run test:viewport`: pass.
- Chromium 24 viewport/route checks: zero horizontal overflow, stable top header, zero JS errors.
- Gallery filter and zoom, relation-person selection, PC/mobile reader entry and mobile scroll tested.
- Same-app preview regenerated with 12 no-JS routes.

## Pending
- Original NOVEL relationship/emotion source verification (fixture has zero relationship mention evidence).
- Actual iPhone Safari performance, official page-specific design approval, operations deployment.
