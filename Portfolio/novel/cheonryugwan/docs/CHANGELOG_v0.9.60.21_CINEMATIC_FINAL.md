# v0.9.60.21 — Home Cinematic Final (same version)

## Source changes
- `app.js` and `index.html`: add identical home atmospheric layers without altering the real app navigation or static fallback shape
- `static/assets/home-v0928.css`: coordinate L5 moon & far clouds, L4 moving near cloud & waterfall shimmer, L3 mist drift, L2 lantern glow/leaves/crest auras; L1 actual DOM untouched
- Document state and QA updated without incrementing project version

## QA
- `npm run check` all tasks pass
- Self-contained publishing preview regenerated from original `index.html`, `app.js`, 42 CSS styles and 38 embedded images. 12 no-JS route views from the real app's renderer
- 6 responsive widths / 9 routes in desktop & mobile QA, 0 JS exceptions, no horizontal overflow, header 64/60px
- Real cloud motion measured by changing `transform` after 900ms; reduced-motion returns animation `none`
- PC dual-page book view and mobile parchment scroll preserved
- Original 3 faction crests + PC/mobile moonlit background hashes preserved

## Unverified
Actual iPhone Safari / ChatGPT iOS viewer, performance/FPS on device, private NOVEL production checkout, GitHub Pages deployment, final user design approval.

## Next
v0.9.60.22 novel library high-fidelity update; preserve same code full-site preview and all roadmap items.
