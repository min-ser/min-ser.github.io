import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
const root=path.resolve(import.meta.dirname,'..');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'crg-v5193-integration-'));
try {
 const source=path.join(tmp,'CHEONRYUGWAN'),output=path.join(tmp,'output');
 const chapterRoot=path.join(source,'01_NOVEL','REWRITE_V6','01_NOVEL');
 const diaryRoot=path.join(source,'01_NOVEL','REWRITE_V6','02_DIARY');
 fs.mkdirSync(chapterRoot,{recursive:true});fs.mkdirSync(diaryRoot,{recursive:true});
 fs.mkdirSync(path.join(source,'01_NOVEL','PART_01_ACADEMY'),{recursive:true});
 fs.writeFileSync(path.join(source,'01_NOVEL','PART_01_ACADEMY','chapter-01.md'),'LEGACY MUST NOT PUBLISH');
 for(let i=1;i<=26;i++){
  const n=String(i).padStart(2,'0');
  fs.writeFileSync(path.join(chapterRoot,`chapter-${n}.md`),`# 《천류관》 제1부\n\n## 제${i}화 · 원문 검수\n\n**━ 낙천(落天) ━**\n\n::: emotion monologue seoyul\n원문 보존 ${i}\n:::\n`);
  fs.writeFileSync(path.join(diaryRoot,`diary-${n}.md`),`### 백소윤의 일기 ${i}\n\n::: emotion diary soyun\n원문 보존 ${i}\n:::\n`);
 }
 const canonPath=path.join(source,'02_CANON','MARTIAL_ARTS','천류관_무학.md');fs.mkdirSync(path.dirname(canonPath),{recursive:true});fs.writeFileSync(canonPath,'# 무학 원본');
 const image=path.join(source,'03_ASSETS','NOVEL','PART_01_ACADEMY','chapter-01','cover.webp');fs.mkdirSync(path.dirname(image),{recursive:true});fs.writeFileSync(image,'test image');
 execFileSync(process.execPath,[path.join(root,'scripts/build-novel.mjs'),source,output],{stdio:'inherit'});
 const data=JSON.parse(fs.readFileSync(path.join(output,'content.json'),'utf8'));
 if(data.items.length!==53||data.audit.academyChapters!==26||data.audit.diaries!==26||data.items.some(x=>x.body.includes('LEGACY MUST NOT PUBLISH')))throw Error('Expected 26/26 plus canon, legacy excluded');
 if(!data.items.find(x=>x.path.endsWith('chapter-26.md')).title.includes('제26화'))throw Error('Chapter title missing');
 if(!data.items.find(x=>x.kind==='diary'&&x.path.endsWith('diary-26.md')).body.includes('::: emotion diary soyun'))throw Error('Diary contract not preserved');
 if(!fs.existsSync(path.join(output,'assets','archive','NOVEL','PART_01_ACADEMY','chapter-01','cover.webp')))throw Error('Original asset copy missing');
 console.log('[INTEGRATION v5.193] 26 rewritten chapters, 26 diaries, 1 canonical source, no legacy/test source in project static');
}finally{fs.rmSync(tmp,{recursive:true,force:true})}
