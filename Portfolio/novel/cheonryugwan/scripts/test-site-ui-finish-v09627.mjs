import assert from 'node:assert/strict';
import fs from 'node:fs';
const css=fs.readFileSync(new URL('../static/assets/site-ui-finish-v09627.css',import.meta.url),'utf8');
const js=fs.readFileSync(new URL('../app.js',import.meta.url),'utf8');
const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
assert(index.includes('assets/site-ui-finish-v09627.css'),'real index must link v27 CSS');
for(const selector of ['body[data-scene="history"] #main > .crg-v27-history','body[data-scene="design"] #main > .design-page','.crg-v27-history-policy','.crg-v27-design-filters','body[data-scene="design"] .design-sheet','#main.crg-v27-page-enter','@media(prefers-reduced-motion:reduce)']){
  assert(css.includes(selector),`missing ${selector}`);
}
assert(js.includes('function historyPage()'),'history screen must be actual app renderer');
assert(js.includes('data-design-filter='),'design gallery real filter controls');
assert(js.includes('designFilter=b.dataset.designFilter'),'design filter interaction');
assert(js.includes('PUBLIC_UI_HISTORY'),'history should show actual website notes');
assert(js.includes('04_ARCHIVE'),'private novel archive is protected');
assert(js.includes('designFilter')&&js.includes('designGallery()'));
assert(!css.includes('.shell>.top')&&!css.includes('body .top'),'header geometry ownership must remain elsewhere');
assert(!css.includes('body[data-scene="reader"]'),'no reader appearance override');
console.log('[SITE UI .27] History privacy, design filters, common states, route animation and header/reader exclusions OK');
