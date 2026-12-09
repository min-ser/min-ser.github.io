# v0.9.60.21 — Home cloud drift pass

## What changed
- Added a slow cloud-drift overlay to the home hero using `clouds.svg`.
- Kept the existing moonlit valley artwork as the original background asset.
- Preserved title, button and route-card readability while increasing atmospheric motion.
- Added a mobile-specific cloud scale/position override.
- Regenerated the self-contained all-pages preview from the same source.

## Validation
- `npm run check` passed.
- Reduced-motion override preserved.

## Not completed in this pass
- Official target-vs-actual screenshot comparison.
- Moon/crest composition rebalance.
- Independent lantern/plum-petal linkage and real-device performance audit.


## Same-version mobile UI refinement · 2026-12-04

- Mobile non-reading routes: shell/container width containment for narrow iOS-like viewers; no header height modifications
- Home hero: compacted spacing and typography; equal-width CTA buttons; resized three-faction crest triangle
- Replaced gold outline cloud asset with a semi-transparent blurred cloud SVG with slow independent drift
- Home route cards: 2-column cards with feathered art, safe text contrast, and stable mobile tap area
- Tested 320/360/375/390/430px with no horizontal overflow; tested 1440 desktop full nav
- Preserved original artwork assets and app.js; rebuilt same-app all-pages preview including 12 actual-rendered no-JS route fallbacks
- Outstanding: live iPhone ChatGPT file viewer and Safari container behavior, official design final signoff, real NOVEL checkout
