import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=f=>fs.readFileSync(new URL('../'+f,import.meta.url),'utf8');
const html=read('index.html');
const tokens=read('static/assets/site-layout-effects-v09620.css');
const effects=read('static/assets/site-cinematic-v09619.css');
const home=read('static/assets/home-v0928.css');
const links=[...html.matchAll(/href="assets\/([^\"]+\.css)"/g)].map(x=>x[1]);
for(const name of ['site-layout-effects-v09620.css','site-cinematic-v09619.css','site-header-canonical-v09607.css','home-v0928.css']){
 assert.equal(links.filter(x=>x===name).length,1,`${name} must load exactly once`);
}
assert.ok(links.indexOf('site-layout-effects-v09620.css')<links.indexOf('site-cinematic-v09619.css'),'tokens precede animations');
assert.ok(links.indexOf('site-cinematic-v09619.css')<links.indexOf('site-header-canonical-v09607.css'),'header keeps last shared geometry ownership');
for(const [layer,count] of [['L1',1],['L2',10],['L3',1],['L4',1],['L5',1]]){
 assert.equal([...html.matchAll(new RegExp(`data-depth="${layer}"`,'g'))].length,count,`expected ${count} explicit ${layer} layer nodes`);
}
for(const route of ['home','novel','characters','character-profile','relationships','costumes','world','canon','document','history','design','reader']){
 assert.ok(tokens.includes(`data-scene="${route}"`),`missing preset ${route}`);
}
assert.ok(tokens.includes(':not(.reading-mode)'),'reader must own its own page geometry');
assert.ok(tokens.includes('--crg-scene-max-width:1920px'),'common 1920px shell limit required');
assert.ok(tokens.includes('--crg-space-footer-block'),'unified footer spacing token');
assert.ok(tokens.includes('prefers-reduced-motion:reduce'),'reduced-motion fallback');
assert.ok(effects.includes('.crg-cinema-depth-l5')&&effects.includes('.crg-cinema-depth-l3'),'dedicated atmosphere depth nodes');
assert.ok(!/body\[data-scene="home"\]\{\s*background\s*:/.test(home),'no home-exclusive outer background duplication');
assert.ok(!home.includes('.shell{min-height:0!important'),'home must retain normal shell minimum height');
assert.ok(!tokens.includes('.shell>.top{'),'header geometry is not owned by common spacing layer');
assert.ok(html.includes('class="crg-cinema-waterfall" data-depth="L4"'));
console.log('[SITE LAYOUT .20] 5 layers, route presets, single effect owner, spacing/footer rules, reader/header exclusions OK');
