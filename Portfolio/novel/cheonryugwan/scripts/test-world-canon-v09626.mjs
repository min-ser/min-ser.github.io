import assert from 'node:assert/strict';
import fs from 'node:fs';
const css=fs.readFileSync(new URL('../static/assets/world-canon-finish-v09626.css',import.meta.url),'utf8');
const source=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert(index.includes('assets/world-canon-finish-v09626.css'),'new stylesheet is linked to real index');
for(const selector of [
 'body[data-scene="world"] .world-hero',
 'body[data-scene="world"] .atlas-landscape',
 'body[data-scene="world"] .atlas-map-pin',
 'body[data-scene="canon"] .canon-catalog',
 'body[data-scene="canon"] .canon-catalog-card',
 'body[data-scene="reader"] .canon-document-layout',
 '@media(prefers-reduced-motion:reduce)',
]) assert(css.includes(selector),`${selector} must exist`);
assert(source.includes('archiveScrollPosition'), 'document origin scroll position is preserved');
assert(source.includes("document.body.dataset.worldFocus="), 'world focus drives color theme');
assert(source.includes('render();closeMobileMenu();window.scrollTo(0,0);'), 'normal navigation resets scroll unless restoring archive');
assert(!css.includes('body .top')&&!css.includes('.shell>.top'),'world styles do not own common header');
assert(!css.includes('!important;transform:scale') ,'no universal image scale');
console.log('[WORLD & CANON .26] Scope, focus accents, map pins, folio materials, scroll restoration and reduced-motion rules OK');
