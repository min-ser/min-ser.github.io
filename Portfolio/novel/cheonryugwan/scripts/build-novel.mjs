import fs from 'node:fs';import path from 'node:path';import {execFileSync} from 'node:child_process';
const root=path.resolve(process.argv[2]||'./.novel-source/CHEONRYUGWAN');
const target=path.resolve(process.argv[3]||'./static');
if(!fs.existsSync(root))throw Error(`Missing novel source: ${root}`);
const items=[];const assets=[];
// Clear previously synchronized archive images to prevent stale/private assets leaking.
fs.rmSync(path.join(target,'assets','archive'),{recursive:true,force:true});
function walk(dir,cb){if(!fs.existsSync(dir))return;for(const d of fs.readdirSync(dir,{withFileTypes:true})){if(d.name.startsWith('.')||d.isSymbolicLink())continue;const f=path.join(dir,d.name);if(d.isDirectory())walk(f,cb);else if(d.isFile())cb(f)}}
// v0.9.60.28-content: published source of truth is REWRITE_V6, NOT legacy PART_01_ACADEMY.
// Keep original Markdown, including ::: emotion blocks, exactly as written.
function publish(file,rel,kind,sourcePath){
 if(!rel.endsWith('.md') || fs.statSync(file).size>750000)return;
 let body=fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'');
 let front={};if(body.startsWith('---\n')){const m=body.match(/^---\n([\s\S]*?)\n---\n/);if(m){for(const line of m[1].split('\n')){const x=line.match(/^([A-Za-z_]+):\s*(.+)$/);if(x)front[x[1]]=x[2].trim().replace(/^["']|["']$/g,'')}body=body.slice(m[0].length)}}
 const part=rel.startsWith('01_NOVEL/')?'PART_01_ACADEMY':'';
 const headings=[...body.matchAll(/^#{1,3}\s+(.+)$/gm)].map(m=>m[1].trim());
 const chapterNumber=rel.match(/chapter-(\d+)\.md$/i);
 const diaryNumber=rel.match(/diary-(\d+)\.md$/i);
 const chapterTitle=headings.find(h=>/제\s*\d+\s*화|\d+화|제\s*\d+\s*장/.test(h))||headings.find(h=>!/^《?천류관》?\s*제?\d+부/.test(h));
 const title=kind==='diary'?(headings.find(h=>/일기/.test(h))||`백소윤의 일기 ${Number(diaryNumber[1])}편`):chapterNumber?(chapterTitle||`제${Number(chapterNumber[1])}화`):(headings[0]||path.basename(file,'.md').replace(/_/g,' '));
 const assetPrefix='assets/archive/';
 const resolveAsset=value=>{if(!value)return '';const v=value.trim();if(/^https:\/\//.test(v))return v;if(v.startsWith('03_ASSETS/'))return assetPrefix+v.slice('03_ASSETS/'.length);if(v.startsWith('assets/'))return v;return ''};
 items.push({path:rel,sourcePath, title,kind,body,part,id:rel,cover:resolveAsset(front.cover||front.thumbnail||'')});
}
// The 26 approved rewritten chapters and 26 diaries are explicitly enumerated.
const rewrite=path.join(root,'01_NOVEL','REWRITE_V6');
for(let n=1;n<=26;n++){
 const suffix=String(n).padStart(2,'0');
 for(const [dir,prefix,kind,publicDir] of [['01_NOVEL','chapter','novel','PART_01_ACADEMY'],['02_DIARY','diary','diary','PART_01_ACADEMY/DIARY']]){
  const src=path.join(rewrite,dir,`${prefix}-${suffix}.md`);
  if(!fs.existsSync(src))throw Error(`확정 ${kind} 원고 누락: ${src}`);
  const sourcePath=`01_NOVEL/REWRITE_V6/${dir}/${prefix}-${suffix}.md`;
  publish(src,`01_NOVEL/${publicDir}/${prefix}-${suffix}.md`,kind,sourcePath);
 }
}
walk(path.join(root,'02_CANON'),file=>{
 const rel=path.relative(root,file).split(path.sep).join('/');
 if(!rel.endsWith('.md')||rel.split('/').some(segment=>segment.startsWith('_')||['REJECTED','INTERNAL','LEGACY','PREVIOUS_VERSIONS','SNAPSHOTS'].includes(segment)))return;
 if(['README.md','INDEX.md','CANON_INDEX.md'].includes(path.basename(file)))return;
 publish(file,rel,'canon',rel);
});
const assetRoot=path.join(root,'03_ASSETS');walk(assetRoot,file=>{
 if(!/\.(png|jpe?g|webp|gif|svg|avif)$/i.test(file)||fs.statSync(file).size>12000000)return;
 if(path.relative(assetRoot,file).split(path.sep).some(segment=>segment.startsWith('_')||['REJECTED','INTERNAL','LEGACY','PREVIOUS_VERSIONS','SNAPSHOTS'].includes(segment)))return;
 const rel=path.relative(assetRoot,file).split(path.sep).join('/');const dst=path.join(target,'assets','archive',rel);fs.mkdirSync(path.dirname(dst),{recursive:true});fs.copyFileSync(file,dst);
 assets.push({path:'03_ASSETS/'+rel,url:'assets/archive/'+rel,bytes:fs.statSync(file).size});
});
let revision=process.env.NOVEL_SOURCE_REVISION||'v5.193-archive';try{if(!process.env.NOVEL_SOURCE_REVISION)revision=execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()}catch{}
// Validate the manually approved gallery manifest against assets actually published.
// Do not auto-assign character identity from ambiguous image filenames.
const mappingFile=path.join(target,'character-images.json');
if(fs.existsSync(mappingFile)){
 const mapping=JSON.parse(fs.readFileSync(mappingFile,'utf8'));
 const available=new Set(assets.map(a=>a.url));
 // Bundled public images are also permitted; these are shipped with the site.
 const bundled=path.resolve(import.meta.dirname,'..','static');
 const valid=u=>typeof u==='string'&&/^assets\/[a-zA-Z0-9_./-]+\.(webp|png|jpg|jpeg|avif)$/i.test(u)&&!u.includes('..')&&(available.has(u)||fs.existsSync(path.join(bundled,u)));
 const characters=new Set(items.filter(i=>i.path.startsWith('02_CANON/CHARACTERS/')&&!/\/(RELATIONSHIPS|COSTUMES)\//i.test(i.path)).map(i=>i.path));
 const cleaned={schemaVersion:1,description:'공개 문서와 실제 배포 이미지로 검증된 매핑',portraits:{},galleries:{}};
 for(const [key,url] of Object.entries(mapping.portraits||{}))if(characters.has(key)&&valid(url))cleaned.portraits[key]=url;else console.warn('[NOVEL] 미검증 대표 이미지 제외:',key,url);
 for(const [key,entries] of Object.entries(mapping.galleries||{})){
  if(!characters.has(key)||!Array.isArray(entries))continue;
  const accepted=entries.filter(e=>e&&valid(e.url)&&['stand','battle','outfit','expression','event'].includes(e.type));
  if(accepted.length)cleaned.galleries[key]=accepted;
  if(accepted.length!==entries.length)console.warn('[NOVEL] 미검증 갤러리 이미지 제외:',key,entries.length-accepted.length);
 }
 fs.writeFileSync(mappingFile,JSON.stringify(cleaned,null,2));
 console.log(`[NOVEL] 공식 이미지 매핑 검증: 대표 ${Object.keys(cleaned.portraits).length}개, 갤러리 ${Object.values(cleaned.galleries).reduce((n,a)=>n+a.length,0)}개`);
}
const academy=items.filter(x=>/^01_NOVEL\/PART_01_ACADEMY\/chapter-\d+\.md$/i.test(x.path));
const numbers=academy.map(x=>Number(x.path.match(/chapter-(\d+)\.md$/i)[1]));
const unique=[...new Set(numbers)].sort((a,b)=>a-b);
const missing=unique.length?Array.from({length:unique.at(-1)},(_,i)=>i+1).filter(n=>!unique.includes(n)):[];
const expected=Number(process.env.NOVEL_EXPECT_ACADEMY_CHAPTERS||0);
if(missing.length)throw Error(`학관편 회차 누락: ${missing.join(', ')}화 (실제 ${unique.join(', ')})`);
if(expected&&unique.length<expected)throw Error(`학관편 회차 부족: ${unique.length}/${expected}화. NOVEL checkout revision=${revision}`);
const diaries=items.filter(x=>x.kind==='diary');
if(unique.length!==26||diaries.length!==26)throw Error(`확정 원고 누락: 본편 ${unique.length}/26 · 일기 ${diaries.length}/26`);
const audit={academyChapters:unique.length,academyChapterNumbers:unique,academyMissing:missing,diaries:diaries.length,expectedAcademyChapters:expected,generatedAt:new Date().toISOString(),sourceVersion:'v5.193',sourceZipSha256:process.env.NOVEL_SOURCE_SHA256||null,publishedSource:'REWRITE_V6'};
fs.mkdirSync(target,{recursive:true});fs.writeFileSync(path.join(target,'content.json'),JSON.stringify({schemaVersion:1,source:'min-ser/NOVEL',sourcePath:'CHEONRYUGWAN',branch:'master',revision,count:items.length,assets,audit,items}));
console.log(`[NOVEL] 학관편 회차 검증 ${unique.length}편, 누락 ${missing.length}편, 최소 기준 ${expected||'미지정'}`);
console.log(`Generated ${items.length} public Markdown documents, ${assets.length} assets`);
