import fs from 'node:fs';
import assert from 'node:assert/strict';

const index=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
const css=fs.readFileSync(new URL('../static/assets/site-cinematic-v09619.css',import.meta.url),'utf8');
const header=fs.readFileSync(new URL('../static/assets/site-header-canonical-v09607.css',import.meta.url),'utf8');
const names=[...index.matchAll(/href="assets\/([^"]+\.css)"/g)].map(x=>x[1]);
assert.equal(names.filter(x=>x==='site-cinematic-v09619.css').length,1,'cinematic CSS exactly once');
assert.ok(names.indexOf('site-cinematic-v09619.css')<names.indexOf('site-header-canonical-v09607.css'),
  'shared header must continue to own its geometry');
assert.equal(names.at(-1),'home-v0928.css','home styles remain the final home owner');
assert.equal((index.match(/class="crg-cinema-atmosphere"/g)||[]).length,1,'one common visual layer');
assert.equal((index.match(/class="crg-cinema-petal"/g)||[]).length,10,'ten harmless decorative leaf nodes');
assert.ok(css.includes('pointer-events:none'),'cinematic visual decoration must not take clicks');
assert.ok(css.includes('body[data-scene="reader"] .crg-cinema-atmosphere { display:none; }'),'reader text must not be covered');
assert.ok(css.includes('prefers-reduced-motion:reduce'),'motion accessibility is required');
assert.ok(css.includes('crg-cine-petal-drift'),'falling leaf motion is required');
assert.ok(css.includes('crg-cine-waterfall'),'waterfall glint is required');
assert.ok(css.includes('crg-cine-depth-shift'),'hero depth effect is required');
assert.ok(header.includes('--crg-site-header-height:64px'),'original common header owner retained');
console.log('[CINEMATIC] common 10-node atmospheric layer, route separation, header ownership, motion accessibility OK');
