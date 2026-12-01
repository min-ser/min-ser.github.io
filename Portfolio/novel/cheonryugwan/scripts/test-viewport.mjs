import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const css=fs.readFileSync(path.join(root,'static/assets/target-library-fidelity-v0960.css'),'utf8');
const legacy=fs.readFileSync(path.join(root,'static/assets/layout-canonical.css'),'utf8');
for(const marker of ['data-go="novel"','id="primaryNav"','id="menuToggle"','href="assets/target-library-fidelity-v0960.css"']){
 if(!html.includes(marker))throw Error(`Missing navigation/style contract: ${marker}`);
}
for(const marker of ['@media (min-width: 981px)', '@media (min-width: 681px) and (max-width: 980px)', '@media (max-width: 680px)', 'body[data-scene="novel"] .cinema-library-layout', 'body[data-scene="novel"] .cinema-book-scene', 'pointer-events:none!important']){
 if(!css.includes(marker))throw Error(`Missing v0.9.60 responsive/style contract: ${marker}`);
}
if(css.includes('#novel .cinema-library-layout'))throw Error('Incorrect selector: #novel is not an id in current runtime');
for(const marker of ['grid-template-areas:"nav book side"','@media(max-width:760px)']){
 if(!legacy.includes(marker))throw Error(`Missing legacy responsive rule: ${marker}`);
}
const pkg=JSON.parse(fs.readFileSync(path.join(root,'package.json'),'utf8'));
if(!/^0\.9\.60(?:\.\d+)?$/.test(pkg.version))throw Error(`Wrong package version: ${pkg.version}`);
console.log('[VIEWPORT] Static selector, responsive, menu and CSS path checks passed (not a browser visual test).');
