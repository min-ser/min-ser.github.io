import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';
const root=path.resolve(import.meta.dirname,'..');const content=JSON.parse(fs.readFileSync(path.join(root,'static/content.json'),'utf8'));
const stories=content.items.filter(d=>d.kind==='novel'),diaries=content.items.filter(d=>d.kind==='diary'),canon=content.items.filter(d=>d.kind==='canon');
assert.equal(stories.length,26);assert.equal(diaries.length,26);assert.ok(canon.length>=30);
assert.equal(content.audit.sourceVersion,'v5.193');assert.equal(content.audit.academyMissing.length,0);
for(let i=1;i<=26;i++){
 const n=String(i).padStart(2,'0');
 const chapter=stories.find(d=>d.path.endsWith(`chapter-${n}.md`));const diary=diaries.find(d=>d.path.endsWith(`diary-${n}.md`));
 assert.ok(chapter&&diary);assert.match(chapter.sourcePath,/REWRITE_V6\/01_NOVEL/);assert.match(diary.sourcePath,/REWRITE_V6\/02_DIARY/);
 assert.match(diary.body,/::: emotion diary soyun/);assert.equal((diary.body.match(/^:::$/gm)||[]).length,1);
}
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');const css=fs.readFileSync(path.join(root,'static/assets/story-canon-v09628-content.css'),'utf8');
assert.match(app,/emotionTypes/);assert.match(app,/martialDeclaration/);assert.match(app,/function diaryIndex/);assert.match(app,/function energyProgression/);assert.match(app,/function startDiaryTyping/);
for(const color of ['#DDCFAB','#E1E6ED','#8DC9ED','#E77878','#F34F50','#AF91DF','#739EFF','#D5DFED','#BED3F4','#E5A39B','#E9D9B6','#C9B7E0','#B4D5C3','#BCCDD4'])assert.ok(css.includes(color),`Missing style guide color ${color}`);
for(const type of ['poem','monologue','diary','letter','quote','flashback','ending'])assert.ok(app.includes(`'${type}'`));
console.log(`[CANON v5.193] true source: ${stories.length} rewritten chapters, ${diaries.length} diary documents, ${canon.length} canonical documents; exact style colors present`);
