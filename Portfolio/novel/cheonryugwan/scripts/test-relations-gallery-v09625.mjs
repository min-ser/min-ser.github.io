import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const js=fs.readFileSync(path.join(root,'app.js'),'utf8');
const css=fs.readFileSync(path.join(root,'static/assets/relations-gallery-finish-v09625.css'),'utf8');
if(!html.includes('assets/relations-gallery-finish-v09625.css'))throw Error('v09625 CSS not loaded');
for(const rule of [
  'body[data-scene="relationships"] .relation-layout',
  'body[data-scene="relationships"] .relation-person.selected',
  'body[data-scene="relationships"] .relation-card::before',
  'body[data-scene="relationships"] .relation-actions button',
  'body[data-scene="costumes"] .gallery-grid',
  'body[data-scene="costumes"] .gallery-tile>button',
  'object-fit:contain!important',
  '@media(max-width:700px)',
  '@media(prefers-reduced-motion:reduce)'
]){
 if(!css.includes(rule))throw Error('Missing rule: '+rule);
}
for(const token of ['function relationExplorer()', 'const evidence=[chosen,...records]', 
  '문서 언급은 관계 확정이나 감정의 증거가 아닙니다',
  'data-relation-focus=', 'data-gallery-filter=', 'data-zoom=', 'data-alt=',
  'galleryImagesFor(d)', 'safeGalleryPath(a.url)']){
 if(!js.includes(token))throw Error('Data-source guard missing: '+token);
}
if(/object-fit:cover!important/.test(css))throw Error('Gallery may crop official art');
console.log('[RELATIONS/GALLERY .25] Canonical mention evidence, interactive selections, original contain images, mobile and reduced-motion rules OK');
