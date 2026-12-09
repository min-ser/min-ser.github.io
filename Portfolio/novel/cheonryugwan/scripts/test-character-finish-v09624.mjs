import fs from 'node:fs';
import path from 'node:path';
const root=path.resolve(import.meta.dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const js=fs.readFileSync(path.join(root,'app.js'),'utf8');
const css=fs.readFileSync(path.join(root,'static/assets/character-finish-v09624.css'),'utf8');
if(!html.includes('assets/character-finish-v09624.css'))throw new Error('Character finish stylesheet is not linked');
if(!html.includes('assets/home-v0928.css'))throw new Error('Canonical home stylesheet missing');
for(const name of ['CRG_CHARACTER_FACTIONS','characterFactionBadge','data-crg-faction','characterPortrait(d)','profile-back']){
 if(!js.includes(name))throw new Error('Character atlas binding missing: '+name);
}
for(const name of ['.atlas-page .atlas-grid','body[data-scene="characters"] .atlas-page .atlas-card',
 'body[data-scene="character-profile"] .profile-page .profile-record',
 'prefers-reduced-motion:reduce','border-image:none!important','object-fit:contain']){
 if(!css.includes(name))throw new Error('Character styling rule missing: '+name);
}
if(/data-crg-faction=["'](?:invented|guess)/.test(js))throw new Error('Noncanonical faction inference');
console.log('[CHARACTERS .24] Faction tokens, portrait preservation, atlas/profile controls and reduced motion OK');
