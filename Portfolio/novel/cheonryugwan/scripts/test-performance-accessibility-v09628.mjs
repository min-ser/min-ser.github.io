import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=new URL('../',import.meta.url);
const read=f=>fs.readFileSync(new URL(f,root),'utf8');
const html=read('index.html'), css=read('static/assets/performance-accessibility-v09628.css');
const js=read('app.js'),pkg=JSON.parse(read('package.json'));
assert.equal(pkg.version,'0.9.60.28');
assert(html.includes('assets/performance-accessibility-v09628.css'), 'real app must load .28 CSS');
assert(!css.includes('.shell>.top{')&&!css.includes('.shell > .top{'), 'header geometry not owned here');
for(const selector of ['html[data-crg-motion="off"]','@media(prefers-reduced-motion:reduce)','@media(max-width:700px)','@media(max-width:820px)','html[data-crg-performance="low"]',':focus-visible','pointer-events:none!important','safe-area-inset-bottom']){
  assert(css.includes(selector),`v28 CSS missing ${selector}`);
}
assert(js.includes('const crg28SyncPreferences=()=>'), 'global preference synchronization');
assert(js.includes('navigator.connection?.saveData'), 'saveData support');
assert(js.includes("safeStorage.setItem('crg-motion',motionEnabled?'on':'off');crg28SyncPreferences();"), 'reader motion toggle must synchronize ambient motion');
assert(js.includes("window.addEventListener('resize',()=>{crg28SyncPreferences();"), 'resizing refreshes low-power mode');
assert(html.includes('site-header-canonical-v09607.css')&&html.includes('reader-finish-v09623.css'));
console.log('[PERFORMANCE .28] version, accessibility, low-power, global motion, header and reader contracts OK');
