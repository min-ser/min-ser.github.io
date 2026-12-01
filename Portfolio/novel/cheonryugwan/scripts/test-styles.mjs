import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const expected=['design-tokens.css','foundation-legacy.css','components-legacy.css','layout-canonical.css','design-components.css','archive-unified.css','cinematic-waterfall-book.css','visual-polish-v0937.css'];
if(/<style(?:\s|>)/i.test(html))throw Error('Inline style block remains in index.html');
let last=-1;
for(const file of expected){
 const href=`assets/${file}`;
 const at=html.indexOf(`href="${href}"`);
 if(at<0||at<=last)throw Error(`Missing or out-of-order CSS: ${href}`);
 if(!fs.statSync(path.join(root,'static',href),{throwIfNoEntry:false})?.isFile())throw Error(`Missing CSS file: ${href}`);
 last=at;
}
if(!html.includes('href="assets/site-header-canonical-v09607.css"><link rel="stylesheet" href="assets/library-book-entry-v09610.css"><link rel="stylesheet" href="assets/home-v0928.css">'))throw Error('Home canonical CSS and book-entry transition must be last');
console.log('[STYLES] Shared CSS layers and final home owner in controlled cascade order');
