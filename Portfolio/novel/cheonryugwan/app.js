'use strict';
const safeStorage=(()=>{const memory=new Map();try{const s=window.localStorage;const k='__crg_probe__';s.setItem(k,'1');s.removeItem(k);return s}catch{return {getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,String(v)),removeItem:k=>memory.delete(k)}}})();
const main=document.querySelector('#main');
const EMBLEMS={orthodox:'assets/orthodox-crest.webp',unorthodox:'assets/unorthodox-crest.webp',demonic:'assets/demonic-crest.webp'};
const factions=[['정파','正','정통 무학과 학관의 질서','orthodox'],['사파','邪','자유로운 경쟁과 서로 다른 무학','unorthodox'],['마교','魔','특이점과 끝없는 무학 탐구','demonic']];
const bookmarkKey=path=>'crg-read-v1:'+path;
const bookmarkAnchorKey=path=>'crg-read-anchor-v0959:'+path;
// Mobile uses a continuous parchment, deliberately separate from desktop folio state.
const mobileScrollKey=path=>'crg-parchment-progress-v09606:'+path;
const mobileBookmarkKey=path=>'crg-parchment-mark-v09606:'+path;
const mobileScrollReader=()=>window.matchMedia('(max-width:900px)').matches;
let restoringParchment=false,parchmentScrollFrame=0;
function parchmentRatio(){const el=document.getElementById('parchmentViewport');if(!el)return 0;const max=Math.max(0,el.scrollHeight-el.clientHeight);return max>0?Math.max(0,Math.min(1,el.scrollTop/max)):0}
function readParchmentValue(key){try{const raw=safeStorage.getItem(key);if(raw===null)return null;const n=Number(raw);return Number.isFinite(n)&&n>=0&&n<=1?n:null}catch{return null}}
function saveMobileReadingPosition(){if(restoringParchment||!selected||page!=='reader'||!mobileScrollReader()||!document.getElementById('parchmentViewport'))return;safeStorage.setItem(mobileScrollKey(selected),String(parchmentRatio()))}
function setParchmentRatio(ratio){const viewport=document.getElementById('parchmentViewport');if(!viewport)return;viewport.scrollTop=Math.max(0,viewport.scrollHeight-viewport.clientHeight)*Math.max(0,Math.min(1,Number(ratio)||0));updateParchmentProgress()}
function updateParchmentProgress(){const viewport=document.getElementById('parchmentViewport');if(!viewport)return;const pct=Math.round(parchmentRatio()*100);const label=document.getElementById('parchmentProgressText');if(label)label.textContent=pct+'% 읽음';const fill=document.getElementById('parchmentProgressFill');if(fill)fill.style.width=pct+'%';const meter=document.getElementById('parchmentProgressMeter');if(meter)meter.setAttribute('aria-valuenow',String(pct));const jump=document.querySelector('.reader-jump-bookmark');if(jump){const marked=readParchmentValue(mobileBookmarkKey(selected))!==null;jump.disabled=!marked;jump.title=marked?'양피지에 저장한 책갈피로 이동':'읽는 위치에서 책갈피를 저장하세요'}const mark=document.querySelector('.reader-mark-btn');if(mark){const marked=readParchmentValue(mobileBookmarkKey(selected));const current=marked!==null&&Math.abs(marked-parchmentRatio())<.005;mark.classList.toggle('is-marked',current);mark.setAttribute('aria-pressed',String(current));mark.innerHTML=current?'◆ <span>책갈피됨</span>':'♧ <span>책갈피</span>';}}
function initMobileParchment(){const viewport=document.getElementById('parchmentViewport');if(!viewport||!mobileScrollReader())return;restoringParchment=true;const ratio=readParchmentValue(mobileScrollKey(selected))??0;setParchmentRatio(ratio);requestAnimationFrame(()=>{setParchmentRatio(ratio);restoringParchment=false});viewport.querySelectorAll('img').forEach(img=>{if(!img.complete)img.addEventListener('load',()=>{if(restoringParchment)setParchmentRatio(ratio)}, {once:true})});}

function savedPage(path){try{return Math.max(0,Number(safeStorage.getItem(bookmarkKey(path)))||0)}catch{return 0}}
function savePage(){if(page==='reader'&&mobileScrollReader()){saveMobileReadingPosition();return}if(!selected||!bookOpened)return;try{safeStorage.setItem(bookmarkKey(selected),String(bookPage));const sourceIndex=bookPages[bookPage]?.[0]?.dataset?.sourceIndex;if(sourceIndex!==undefined)safeStorage.setItem(bookmarkAnchorKey(selected),String(sourceIndex))}catch{}}
// Navigation origin is kept for documents opened from settings, world and character pages.
let documentReturnPage='canon', canonReturnPage='home';
// v0.9.60.26: keep the source document index position when opening a record.
const archiveScrollPosition={world:0,canon:0};
const returnableSections=new Set(['home','novel','diaries','characters','relationships','costumes','world','canon','history','design']);
const routeLabel={home:'홈',novel:'소설 서가',diaries:'소윤의 일기',characters:'인물 도감',relationships:'관계·감정',costumes:'의상·일러스트',world:'세계관·무학',canon:'통합 설정집',history:'개정 기록',design:'디자인 시안'};
const safeReturnPage=(candidate,fallback='canon')=>returnableSections.has(candidate)?candidate:fallback;
// Settings archive filters are derived from the published manifest only.
let canonGroup='all',canonQuery='';
let libraryFocus='';
let worldTab='factions',worldFaction='all',worldQuery='',worldAtlasFocus='overview';
let page='home',tab='novel',selected='',docs=[],status='loading',sourceRevision='',readerSize=Number(safeStorage.getItem('crg-reader-size'))||16,readerSpacing=Math.max(1.65,Math.min(2.55,Number(safeStorage.getItem('crg-reader-spacing'))||2)),readerTheme=safeStorage.getItem('crg-reader-theme')==='dark'?'dark':'paper',motionEnabled=safeStorage.getItem('crg-motion')!=='off',transitioning=false,bookPage=0,bookOpened=false,bookPages=[];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const attr=s=>esc(s);
const heading=(t,d)=>`<div class="title"><small>天流館 · NOVEL ARCHIVE</small><h2>${esc(t)}</h2></div><p class="intro">${esc(d)}</p>`;
const entry=(d)=>`<button class="archive-entry" data-doc="${attr(d.path)}">${d.kind==='novel'?`<img class="entry-cover" src="${attr(coverFor(d))}" alt="" loading="lazy">`:''}<small>${esc(d.path)}</small><strong>${esc(d.title)}</strong><span>문서 읽기 ❯</span></button>`;
const list=(arr)=>arr.length?arr.map(entry).join(''):'<div class="notice">현재 공개된 문서가 없습니다. 원본 저장소와 콘텐츠 빌드 결과를 확인하세요.</div>';
const coverFor=d=>safeImage(d.cover)||'assets/academy.webp';
const safeImage=u=>typeof u==='string'&&(/^(assets\/|https:\/\/|data:image\/(?:webp|png|jpeg|svg\+xml);base64,)/i.test(u))&&!/[\s"'<>]/.test(u)?u:'';
const resolveImage=(raw,doc)=>{let u=String(raw||'').trim();if(/^https:\/\//i.test(u))return safeImage(u);if(/^assets\//.test(u))return safeImage(u);if(/^03_ASSETS\//.test(u))return 'assets/archive/'+u.slice('03_ASSETS/'.length);if(/^\.\.\//.test(u)||u.startsWith('/'))return '';if(/^chapter-[0-9]+\//.test(u))return 'assets/archive/NOVEL/'+doc.part+'/'+u;if(/^scene-[0-9]+\./.test(u)||u==='cover.webp')return 'assets/archive/NOVEL/'+doc.part+'/'+doc.path.split('/').pop().replace(/\.md$/,'')+'/'+u;return ''};
const motionAllowed=()=>motionEnabled&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches; /* v0.9.60.28: a reader motion preference applies to ambient site effects as well.
   Low-power mode only activates on constrained/mobile devices or Save-Data. */
const crg28SyncPreferences=()=>{
  document.documentElement.dataset.crgMotion=motionEnabled?'on':'off';
  if(!motionEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches){
    for(const animation of (document.getAnimations?.()||[]))animation.cancel();
  }
  const narrow=window.matchMedia('(max-width:820px)').matches;
  const saveData=Boolean(navigator.connection?.saveData);
  const smallMemory=Number(navigator.deviceMemory||8)<=4;
  document.documentElement.dataset.crgPerformance=narrow&&(saveData||smallMemory)?'low':'standard';
};
crg28SyncPreferences();

const chapters=()=>docs.filter(d=>d.kind==='novel').sort((a,b)=>a.path.localeCompare(b.path,undefined,{numeric:true}));
const diaries=()=>docs.filter(d=>d.kind==='diary').sort((a,b)=>a.path.localeCompare(b.path,undefined,{numeric:true}));
const canon=()=>docs.filter(d=>d.kind==='canon');
const filterPath=(prefix)=>canon().filter(d=>d.path.startsWith(prefix));
const section=(t,desc,items)=>`<div class="page">${heading(t,desc)}<div class="archive-list">${list(items)}</div></div>`;


// Character atlas: populated exclusively from published 02_CANON character documents.
let characterQuery='';
let activeCharacter='';
let portraitManifest={};
let relationshipFocus='';
let galleryFocus='all';
let galleryFilter='all';
let galleryManifest={};
let publishedAssets=[];
let contentAudit=null;
let assetQuery='';
let assetExpanded=false;
let assetType='all';
let assetSort='name';
let assetCompare=[]; // Up to two manually selected published assets; no automatic character attribution.
let mappingCandidate='',mappingPerson='',mappingType='stand',mappingLabel='';
const mappingPreview=()=>{const person=characterDocs().find(d=>d.path===mappingPerson);const asset=publishedAssets.find(a=>a.url===mappingCandidate&&safeGalleryPath(a.url));if(!person||!asset)return '';return JSON.stringify({character:person.path,image:asset.url,type:mappingType,label:mappingLabel.trim()||'공식 이미지'},null,2)};
const compareAsset=u=>publishedAssets.find(a=>a&&a.url===u&&safeGalleryPath(a.url));
const characterDocs=()=>canon().filter(d=>/^02_CANON\/CHARACTERS\//.test(d.path)&&!/\/(RELATIONSHIPS|COSTUMES)\//i.test(d.path));
const safeGalleryPath=u=>typeof u==='string'&&/^assets\/[a-zA-Z0-9_./-]+\.(webp|png|jpg|jpeg|avif)$/i.test(u)&&!u.includes('..')?u:'';
const galleryImagesFor=d=>{
 const mapped=galleryManifest[d.path];
 const entries=Array.isArray(mapped)?mapped:[];
 const explicit=entries.filter(e=>e&&typeof e==='object').map(e=>({url:safeGalleryPath(e.url),label:String(e.label||'공식 이미지').slice(0,70),type:['stand','battle','outfit','expression','event'].includes(e.type)?e.type:'outfit'})).filter(e=>e.url);
 const portrait=characterPortrait(d);
 return [...(portrait?[{url:portrait,label:'대표 이미지',type:'stand'}]:[]),...explicit].filter((e,i,a)=>a.findIndex(x=>x.url===e.url)===i);
};
const galleryTypes=[['all','전체'],['stand','기본'],['battle','전투'],['outfit','의상'],['expression','표정'],['event','이벤트']];
function characterGallery(){
 const people=characterDocs();
 const selected=people.find(d=>d.path===galleryFocus)||null;
 const candidates=selected?[selected]:people;
 const entries=candidates.flatMap(d=>galleryImagesFor(d).map(img=>({...img,person:d})));
 const visible=entries.filter(x=>galleryFilter==='all'||x.type===galleryFilter);
 const records=filterPath('02_CANON/CHARACTERS/COSTUMES/');
 const registered=people.filter(d=>galleryImagesFor(d).length>0).length;
 const totalImages=people.reduce((n,d)=>n+galleryImagesFor(d).length,0);
 const missing=people.filter(d=>galleryImagesFor(d).length===0);
 const assetVisible=publishedAssets.filter(a=>a&&safeGalleryPath(a.url)&&String(a.path||'').toLocaleLowerCase().includes(assetQuery.toLocaleLowerCase())&&(assetType==='all'||a.url.toLowerCase().endsWith('.'+assetType))).sort((a,b)=>assetSort==='size'?(b.bytes||0)-(a.bytes||0):String(a.path).localeCompare(String(b.path),'ko'));
 return `<div class="page costume-gallery"><div class="edition-inner-hero edition-inner-hero-art"><small>VISUAL ARCHIVE · 天流館</small><h1>무림의 화첩</h1><p>인물의 얼굴과 의상, 그림으로 남겨진 이야기.</p><span>승인된 공식 이미지와 공개 자산만 표시합니다.</span></div>
 <div class="gallery-intro"><span>CHARACTER VISUAL ARCHIVE</span><strong>천류관 인물의 기록을, 한 장의 그림으로.</strong><p>기본 · 전투 · 의상 · 표정 · 이벤트 이미지를 인물별로 탐색할 수 있습니다.</p></div>
 <div class="gallery-audit" aria-label="공식 일러스트 등록 현황"><div><small>등록 인물</small><strong>${registered}<span> / ${people.length}</span></strong></div><div><small>연결 이미지</small><strong>${totalImages}<span>장</span></strong></div><div><small>이미지 미등록</small><strong>${missing.length}<span>명</span></strong></div></div>
 ${missing.length?`<details class="gallery-missing"><summary>공식 이미지 미등록 인물 ${missing.length}명 확인</summary><p>이미지 매핑이 없는 인물입니다. 임의 이미지를 대신 표시하지 않습니다.</p><div>${missing.map(d=>`<button data-character="${attr(d.path)}">${esc(d.title)} ❯</button>`).join('')}</div></details>`:''}
 <div class="gallery-controls"><label>인물 선택<select id="gallery-person"><option value="all" ${!selected?'selected':''}>전체 인물</option>${people.map(d=>`<option value="${attr(d.path)}" ${selected?.path===d.path?'selected':''}>${esc(d.title)}</option>`).join('')}</select></label><div class="gallery-filters" role="group" aria-label="이미지 유형">${galleryTypes.map(([key,title])=>`<button data-gallery-filter="${key}" class="${galleryFilter===key?'selected':''}" aria-pressed="${galleryFilter===key}">${title}</button>`).join('')}</div></div>
 <div class="gallery-count">등록된 이미지 ${visible.length}장 <span>· 공개 설정 문서 ${people.length}건</span></div>
 ${visible.length?`<div class="gallery-grid">${visible.map((x,i)=>`<article class="gallery-tile"><button data-zoom="${attr(x.url)}" data-alt="${attr(x.person.title+' · '+x.label)}" aria-label="${attr(x.person.title+' '+x.label+' 확대')}"><img src="${attr(x.url)}" alt="${attr(x.person.title+' '+x.label)}" loading="lazy"><span class="gallery-zoom-icon">＋ 확대</span></button><div class="gallery-tile-caption"><small>${esc(galleryTypes.find(y=>y[0]===x.type)?.[1]||'일러스트')} · ${String(i+1).padStart(2,'0')}</small><strong>${esc(x.person.title)}</strong><span>${esc(x.label)}</span><button data-character="${attr(x.person.path)}">인물 상세 보기 ❯</button></div></article>`).join('')}</div>`:`<div class="gallery-empty"><span>畵帖</span><h3>표시할 이미지가 없습니다</h3><p>해당 인물·유형의 승인된 이미지가 아직 연결되지 않았습니다. NOVEL 공개 자료와 character-images.json의 galleries 매핑을 확인해 주세요.</p><button class="btn alt" data-go="characters">캐릭터 도감으로 이동 ❯</button></div>`}
 <section class="asset-library" aria-label="공개 이미지 자산 탐색"><div class="asset-library-head"><div><small>ARCHIVE IMAGE INVENTORY · v0.7.9</small><h3>공개 이미지 자산 열람실</h3><p>원본 저장소의 공개 이미지 ${publishedAssets.length}개를 확인합니다. 파일명만으로 인물의 정체를 추정하거나 공식 초상화로 지정하지 않습니다.</p></div><button class="asset-toggle" data-asset-toggle aria-expanded="${assetExpanded}">${assetExpanded?'열람실 닫기':'이미지 열람하기'} ❯</button></div>
 ${assetExpanded?`<div class="asset-library-body"><div class="asset-toolbox"><label>파일명 검색<input id="asset-search" type="search" value="${attr(assetQuery)}" placeholder="예: CHARACTER, 전서율, cover" autocomplete="off"></label><label>파일 형식<select id="asset-type"><option value="all" ${assetType==='all'?'selected':''}>전체 형식</option>${['webp','png','jpg','jpeg','avif'].map(t=>`<option value="${t}" ${assetType===t?'selected':''}>${t.toUpperCase()}</option>`).join('')}</select></label><label>정렬<select id="asset-sort"><option value="name" ${assetSort==='name'?'selected':''}>파일명 순</option><option value="size" ${assetSort==='size'?'selected':''}>파일 크기 순</option></select></label></div><div class="asset-results" aria-live="polite">검색 결과 <strong>${assetVisible.length}</strong>개 · 실제 공개 이미지에 한정</div><section class="asset-compare-panel" aria-label="이미지 비교 작업대"><div class="asset-compare-heading"><div><small>VISUAL REVIEW DESK · 01 / 02</small><h4>공개 이미지 비교 작업대</h4><p>아래 이미지 카드에서 최대 두 장을 선택해 나란히 비교하세요. 비교 결과는 공식 캐릭터 매핑으로 저장되지 않습니다.</p></div><button type="button" data-compare-clear ${assetCompare.length?'':'disabled'}>선택 초기화</button></div><div class="asset-compare-slots">${[0,1].map(i=>{const a=compareAsset(assetCompare[i]);return `<div class="asset-compare-slot ${a?'filled':''}">${a?`<img src="${attr(a.url)}" alt="${attr(a.path)}"><div class="asset-compare-caption"><strong>${esc(a.path.split('/').pop())}</strong><small>${esc(a.path)}</small><button type="button" data-compare-remove="${attr(a.url)}">선택 해제 ×</button></div>`:`<div class="asset-compare-placeholder"><span>${String(i+1).padStart(2,'0')}</span><strong>${i===0?'첫 번째 이미지':'두 번째 이미지'}</strong><small>아래 카드에서 비교할 이미지를 선택하세요</small></div>`}</div>`}).join('')}</div></section><section class="mapping-workbench" aria-label="공식 이미지 연결 검토서"><div class="mapping-head"><small>CANON IMAGE CURATION · REVIEW ONLY</small><h4>공식 일러스트 연결 검토서</h4><p>이미지 파일을 인물에 임의로 연결하지 않습니다. 공개 이미지와 인물을 직접 선택하여 <strong>검토용 매핑 초안</strong>을 작성할 수 있습니다. 이 초안은 운영 데이터에 저장되지 않습니다.</p></div><div class="mapping-layout"><div class="mapping-image">${mappingCandidate&&compareAsset(mappingCandidate)?`<img src="${attr(mappingCandidate)}" alt="선택한 공개 이미지"><small>${esc(publishedAssets.find(a=>a.url===mappingCandidate)?.path||'')}</small>`:'<div class="mapping-placeholder"><span>畵</span><strong>이미지를 선택해 주세요</strong><small>아래 공개 이미지 카드에서 ‘연결 검토’ 선택</small></div>'}</div><div class="mapping-form"><label>대상 인물<select id="mapping-person"><option value="">인물 선택</option>${people.map(d=>`<option value="${attr(d.path)}" ${mappingPerson===d.path?'selected':''}>${esc(d.title)}</option>`).join('')}</select></label><label>이미지 유형<select id="mapping-type">${galleryTypes.filter(x=>x[0]!=='all').map(([k,t])=>`<option value="${k}" ${mappingType===k?'selected':''}>${t}</option>`).join('')}</select></label><label>이미지 설명<input id="mapping-label" type="text" maxlength="70" value="${attr(mappingLabel)}" placeholder="예: 학관 기본 스탠드"></label><div class="mapping-result"><small>검토용 JSON 초안</small><pre>${esc(mappingPreview()||'공개 이미지와 인물을 선택하면 매핑 초안이 표시됩니다.')}</pre></div><div class="mapping-actions"><button type="button" data-mapping-copy ${mappingPreview()?'':'disabled'}>초안 복사</button><button type="button" data-mapping-reset>선택 초기화</button></div><p class="mapping-warning">승인 전 자료 · 자동 저장 및 자동 게시 없음. 실제 반영은 관리자가 원본 설정과 이미지를 대조한 뒤 static/character-images.json에 수동 등록해야 합니다.</p></div></div></section><div class="asset-library-grid">${assetVisible.slice(0,80).map(a=>`<article class="asset-library-card"><button data-zoom="${attr(a.url)}" data-alt="${attr(a.path)}"><img src="${attr(a.url)}" alt="${attr(a.path)}" loading="lazy"><span>＋ 확대</span></button><div><strong title="${attr(a.path)}">${esc(String(a.path).split('/').pop())}</strong><small>${esc(a.path)}</small><div class="asset-meta"><span>${a.bytes?Math.round(a.bytes/1024)+' KB':'크기 미상'}</span><button type="button" data-copy-asset="${attr(a.url)}" aria-label="${attr(a.path)} 배포 경로 복사">경로 복사</button><button type="button" class="asset-compare-add ${assetCompare.includes(a.url)?'selected':''}" data-compare-add="${attr(a.url)}" aria-pressed="${assetCompare.includes(a.url)}">${assetCompare.includes(a.url)?'선택됨 ✓':'비교 선택 +'}</button><button type="button" data-mapping-choose="${attr(a.url)}">연결 검토 ❯</button></div></div></article>`).join('')||'<p class="asset-library-empty">검색 조건에 맞는 공개 이미지가 없습니다.</p>'}</div><p class="asset-library-foot">최대 80개 표시 · 공식 캐릭터 지정은 수동 승인 후 character-images.json에 등록합니다.</p></div>`:''}</section>
 <div class="gallery-docs"><h3>의상 · 일러스트 원본 설정 문서</h3><div class="archive-list">${list(records)}</div></div></div>`;
}
// Faction colors are presentation metadata only. Never infer affiliation from incidental
// mentions in long canonical documents. Unknown names remain visually neutral.
const CRG_CHARACTER_FACTIONS = Object.freeze({
  '전서율':'orthodox','윤태경':'orthodox','백소윤':'orthodox',
  '남궁설아':'orthodox','제갈연':'orthodox','남궁현우':'orthodox',
  '진하연':'unorthodox','한서린':'unorthodox'
});
const CRG_FACTION_LABELS = Object.freeze({orthodox:'정파',unorthodox:'사파',demonic:'마교'});
const characterFaction=d=>{
  const name=String(d?.title||'').replace(/^(?:인물|캐릭터)\s*[:：-]\s*/,'').trim();
  return CRG_CHARACTER_FACTIONS[name]||'neutral';
};
const characterFactionBadge=d=>{
  const faction=characterFaction(d);
  return faction==='neutral'?'':`<span class="atlas-faction-chip" aria-label="확정 세력 ${CRG_FACTION_LABELS[faction]}">${CRG_FACTION_LABELS[faction]}</span>`;
};
const characterPortrait=d=>{const mapped=portraitManifest[d.path];return typeof mapped==='string'&&/^assets\/[a-zA-Z0-9_./-]+\.(webp|png|jpg|jpeg)$/i.test(mapped)&&!mapped.includes('..')?mapped:(/전서율/.test(d.title)?'assets/jeon-seoyul-stand.webp':'');};
const characterSummary=d=>String(d.body||'').split(/\r?\n/).map(s=>s.trim()).filter(s=>s&&!/^#|^\||^---|^>|^!\[/.test(s)).slice(0,2).join(' ').replace(/\*\*/g,'').slice(0,160);
function characterAtlas(){
 const all=characterDocs();const q=characterQuery.trim().toLocaleLowerCase('ko');
 const filtered=all.filter(d=>(d.title+' '+d.path+' '+d.body).toLocaleLowerCase('ko').includes(q));
 return `<div class="page atlas-page"><div class="edition-inner-hero edition-inner-hero-people"><small>CHARACTER ARCHIVE · 天流館</small><h1>인물의 서사</h1><p>검을 쥔 사람들, 서로 다른 선택과 인연의 기록.</p><span>공식 설정 문서 ${all.length}건</span></div>
 <div class="atlas-toolbar"><label for="character-search">인물·설정 검색</label><input id="character-search" type="search" placeholder="이름 또는 설정 검색" value="${attr(characterQuery)}" autocomplete="off"><span aria-live="polite">${filtered.length} / ${all.length} 문서</span></div>
 ${all.length?`<div class="atlas-grid">${filtered.map((d,i)=>`<button class="atlas-card" data-crg-faction="${characterFaction(d)}" data-character="${attr(d.path)}"><span class="atlas-index">PERSON · ${String(i+1).padStart(2,'0')}</span>${characterFactionBadge(d)}<span class="atlas-portrait">${characterPortrait(d)?`<img src="${attr(characterPortrait(d))}" alt="${attr(d.title+' 공식 일러스트')}" loading="lazy">`:`<span aria-hidden="true">人物</span>`}</span><strong>${esc(d.title)}</strong><span class="atlas-summary">${esc(characterSummary(d)||'상세 설정 문서 보기')}</span><span class="atlas-open">상세 프로필 보기 ❯</span></button>`).join('')}</div>${filtered.length?'':'<div class="notice atlas-search-empty">검색 결과가 없습니다.</div>'}`:'<div class="notice">현재 공개 가능한 캐릭터 설정 문서가 없습니다. NOVEL 저장소의 02_CANON/CHARACTERS 경로와 공개 정책을 확인하세요. 임의의 인물 설정은 표시하지 않습니다.</div>'}
 <div class="atlas-secondary"><button class="btn alt" data-go="relationships">관계·감정 문서 ❯</button><button class="btn alt" data-go="costumes">의상·일러스트 문서 ❯</button></div></div>`;
}


// The profile is generated from the published canonical Markdown, never invented biographies.
function characterProfile(){
 const d=characterDocs().find(x=>x.path===activeCharacter);
 if(!d)return `<div class="page profile-page">${heading('인물 상세','공개된 캐릭터 설정 문서를 선택해 주세요.')}<button class="btn alt" data-go="characters">❮ 인물 도감</button></div>`;
 const portrait=characterPortrait(d);
 const related=characterDocs().filter(x=>x.path!==d.path).slice(0,6);
 return `<div class="page profile-page" data-crg-faction="${characterFaction(d)}"><div class="edition-profile-banner"><small>CHARACTER DOSSIER · CANON</small><span>天流館 / 人物錄</span></div>
 <button class="profile-back" data-go="characters">❮ 인물 도감으로 돌아가기</button>
 <div class="profile-layout"><aside class="profile-visual"><div class="profile-frame">${portrait?`<img src="${attr(portrait)}" alt="${attr(d.title)} 콘셉트 일러스트">`:`<div class="profile-silhouette" aria-label="공식 이미지 미등록">人物</div>`}</div><small>${portrait?'보유 중인 콘셉트 이미지 · 공식 연결 검수 필요':'공식 캐릭터 이미지 미등록'}</small><span>天流館 · CHARACTER ARCHIVE</span></aside>
 <article class="profile-record"><div class="profile-eyebrow">CHARACTER DOSSIER · CANON</div>${characterFactionBadge(d)}<h2>${esc(d.title)}</h2><div class="profile-path">${esc(d.path)}</div><div class="profile-divider">❖ ───── ❖ ───── ❖</div><div class="profile-body">${markdown(d.body,d)}</div><div class="profile-actions"><button class="btn alt" data-doc="${attr(d.path)}">원본 설정 문서 보기 ❯</button><button class="btn alt" data-go="relationships">관계 기록 보기 ❯</button><button class="btn alt" data-gallery-person="${attr(d.path)}">일러스트 도감 보기 ❯</button></div></article></div>
 ${related.length?`<div class="profile-related"><h3>다른 인물 살펴보기</h3><div class="profile-related-list">${related.map(x=>`<button data-character="${attr(x.path)}">${esc(x.title)} <span>❯</span></button>`).join('')}</div></div>`:''}</div>`;
}


// Explorer shows document mentions only; mentions are NOT assertions of relationships.
const characterName=d=>String(d.title||'').replace(/^(인물|캐릭터)\s*[:：-]\s*/,'').trim();
function relationExplorer(){
 const people=characterDocs();
 const records=filterPath('02_CANON/CHARACTERS/RELATIONSHIPS/');
 const chosen=people.find(x=>x.path===relationshipFocus)||people[0];
 const name=chosen?characterName(chosen):'';
 const mentions=chosen?people.filter(d=>d.path!==chosen.path).map(d=>{
   const other=characterName(d);
   const evidence=[chosen,...records].filter(r=>other&&String(r.body||'').includes(other));
   return {doc:d,evidence};
 }).filter(x=>x.evidence.length):[];
 return `<div class="page relation-page"><div class="edition-inner-hero edition-inner-hero-relation"><small>RELATIONSHIP RECORDS · 天流館</small><h1>인연의 기록</h1><p>확정 문서에서 함께 언급된 인물의 흔적을 찾아봅니다.</p><span>문서 언급은 관계 확정이나 감정의 증거가 아닙니다.</span></div>
 <div class="relation-layout"><aside class="relation-side"><h3>인물 선택</h3>${people.length?people.map(d=>`<button class="relation-person ${chosen?.path===d.path?'selected':''}" data-relation-focus="${attr(d.path)}" aria-pressed="${chosen?.path===d.path}">${esc(characterName(d))}</button>`).join(''):'<p>공개된 인물 문서가 없습니다.</p>'}</aside>
 <section class="relation-main">${chosen?`<div class="relation-focus"><small>CHARACTER · DOCUMENT EXPLORER</small><h2>${esc(name)}</h2><button class="btn alt" data-character="${attr(chosen.path)}">인물 상세 보기 ❯</button></div><h3>문서 속 인물 언급 <span>${mentions.length}명</span></h3>${mentions.length?`<div class="relation-cards">${mentions.map(x=>`<article class="relation-card"><div><small>DOCUMENT MENTION</small><h4>${esc(characterName(x.doc))}</h4><p>언급된 문서 ${x.evidence.length}건</p></div><div class="relation-actions"><button data-character="${attr(x.doc.path)}">인물 보기</button>${x.evidence.slice(0,2).map(e=>`<button data-doc="${attr(e.path)}">근거 문서 ↗</button>`).join('')}</div></article>`).join('')}</div>`:'<div class="notice">공개 문서에서 다른 인물 이름이 언급된 기록을 찾지 못했습니다. 관계를 임의로 생성하지 않습니다.</div>'}`:'<div class="notice">먼저 공개된 인물 설정 문서가 필요합니다.</div>'}
 <div class="relation-records"><h3>공식 관계·감정 문서</h3><div class="archive-list">${list(records)}</div></div></section></div></div>`;
}

const CANON_GROUPS=[
 ['all','전체 기록','全'],['master','핵심 정본','典'],['characters','인물 기록','人'],
 ['world','세계·세력','界'],['martial','무학과 경지','武'],
 ['timeline','연표·역사','年'],['other','기타 설정','錄']
];
function canonCategory(d){
 const p=String(d.path||'').toUpperCase(),t=String(d.title||'');
 if(/\/(MASTER_REFERENCE|CANON_INDEX)(?:\.|\/)/.test(p))return 'master';
 if(/\/CHARACTERS\//.test(p))return 'characters';
 if(/\/(MARTIAL_ARTS|MARTIAL|SKILLS|TECHNIQUES)\//.test(p))return 'martial';
 if(/\/(TIMELINE|CHRONOLOGY|HISTORY)\//.test(p)||/(연표|연대기)/.test(t))return 'timeline';
 if(/\/(WORLD|FACTIONS|ACADEMY|GEOGRAPHY)\//.test(p))return 'world';
 return 'other';
}
function canonFiltered(){
 const query=canonQuery.trim().toLocaleLowerCase('ko');
 return canon().filter(d=>(canonGroup==='all'||canonCategory(d)===canonGroup)&&(!query||(`${d.title} ${d.path} ${d.body}`).toLocaleLowerCase('ko').includes(query)));
}
function canonExplorerResults(){
 const items=canonFiltered(),groupName=CANON_GROUPS.find(g=>g[0]===canonGroup)?.[1]||'전체 기록';
 const cards=items.map((d,i)=>{
  const category=CANON_GROUPS.find(g=>g[0]===canonCategory(d))||CANON_GROUPS[CANON_GROUPS.length-1];
  const brief=String(d.body||'').replace(/```[\s\S]*?```/g,' ').replace(/[#*_>`|\[\]()]/g,' ').replace(/\s+/g,' ').trim().slice(0,125);
  return `<button type="button" class="canon-catalog-card" data-doc="${attr(d.path)}"><span class="canon-card-index">${String(i+1).padStart(2,'0')}</span><span class="canon-card-content"><small>${esc(category[1])} · ${esc(d.path)}</small><strong>${esc(d.title)}</strong><span>${esc(brief||'공개된 원본 문서를 열어 확인할 수 있습니다.')}${brief.length>=125?'…':''}</span></span><span class="canon-card-open" aria-hidden="true">↗</span></button>`;
 }).join('');
 return `<div class="canon-results-meta" role="status">${esc(groupName)} · 검색 결과 <strong>${items.length}</strong>건 <span>전체 공개 설정 ${canon().length}건</span></div><div class="canon-catalog-grid">${cards||'<div class="canon-empty"><strong>일치하는 공개 문서가 없습니다.</strong><p>분류를 변경하거나 다른 검색어를 입력해 주세요.</p><button type="button" data-canon-reset>전체 기록 보기</button></div>'}</div>`;
}
function canonManuscript(){
 const all=canon();
 return `<div class="page canon-page"><nav class="canon-page-actions" aria-label="통합 설정집 탐색"><button type="button" data-canon-back>〈 이전 화면으로</button><span>홈 / 통합 설정집</span><button type="button" data-go="home">⌂ 홈으로</button></nav>
 <div class="edition-inner-hero"><small>天流館 · 定本錄</small><h1>통합 설정집</h1><p>공개된 정본을 한곳에서 분류하고 검색하여 읽습니다.</p><span>비공개 초고와 폐기 자료는 표시하지 않습니다.</span></div>
 <div class="canon-manuscript canon-explorer-layout"><aside class="canon-cabinet canon-explorer-side"><div class="canon-side-title"><small>藏書閣 · ARCHIVE</small><h3>서책 분류</h3><p>공개 설정 ${all.length}건</p></div><nav class="canon-group-nav" aria-label="설정 문서 분류">
 ${CANON_GROUPS.map(([key,label,ideogram])=>{const count=key==='all'?all.length:all.filter(d=>canonCategory(d)===key).length;return `<button type="button" class="canon-group-button ${canonGroup===key?'selected':''}" data-canon-group="${key}" aria-pressed="${canonGroup===key}"><span aria-hidden="true">${ideogram}</span><strong>${label}</strong><small>${count}</small></button>`}).join('')}
 </nav><div class="canon-side-actions"><button type="button" data-go="world">◈ 세계관 고지도</button><button type="button" data-go="characters">人 인물 도감</button></div></aside>
 <article class="canon-paper canon-catalog"><div class="canon-catalog-heading"><small>天流館 · DOCUMENT COLLECTION</small><h2>정본 · 설정 문서</h2><p>공개 허용 목록에 포함된 설정집 전체를 탐색합니다. 문서의 제목과 경로는 원본을 따릅니다.</p></div>
 <div class="canon-catalog-search"><label for="canon-search">문서 검색 <input id="canon-search" type="search" value="${attr(canonQuery)}" placeholder="제목 · 내용 · 경로 검색" autocomplete="off"></label><button type="button" data-canon-reset>초기화</button></div>
 <div class="canon-catalog-results" aria-live="polite">${canonExplorerResults()}</div><p class="canon-source-note">열람 가능한 문서만 표시됩니다. 공개 원고의 수정·추가는 별도 콘텐츠 동기화 이후 반영됩니다.</p></article></div>
 <div class="canon-page-bottom"><button type="button" data-canon-back>〈 이전 화면으로</button><button type="button" data-go="home">홈으로 돌아가기 ❯</button></div></div>`;
}
const DESIGN_SHEETS=[
  ['home-target','홈 · 공식 목표 시안 v0.9.60.12','승인된 고급형 홈 디자인 목표. 실제 상호작용 UI가 아닌 디자인 참조'],
  ['novel-library','소설 목록 · 작품 소개','회차 탐색, 작품 표지, 읽기 시작 동선'],
  ['reader-main','고서형 리더 · 본문','한지 질감과 좌우 두 쪽, 이미지와 본문의 균형'],
  ['reader-controls','고서형 리더 · 목차 및 설정','목차와 읽기 설정을 펼친 상태의 목표 배치'],
  ['reader-cover','고서형 리더 · 표지와 두 쪽','책 표지, 책등, 페이지 번호, 독서 도구'],
  ['reader-blank','고서형 리더 · 한지와 장정','문자 없는 고서의 종이 질감과 장식 기준'],
  ['world-atlas','세계관 · 무학','세력 지도, 문서 탐색, 정보 패널']
];
const DESIGN_GROUPS=[['all','전체 시안'],['home','홈 · 서가'],['reader','독서'],['world','세계관']];
let designFilter='all';
function designGroup(slug){return slug==='home-target'||slug==='novel-library'?'home':slug.startsWith('reader-')?'reader':'world'}
function designGallery(){
 const selected=DESIGN_GROUPS.some(([key])=>key===designFilter)?designFilter:'all';
 const sheets=DESIGN_SHEETS.map(([slug,title,desc],i)=>({slug,title,desc,index:i+1})).filter(x=>selected==='all'||designGroup(x.slug)===selected);
 return `<div class="page design-page">${heading('목표 디자인 아카이브','디자인 참고 시안입니다. 실제 원고나 현재 구현 화면이 아닙니다.')}
 <div class="crg-v27-design-lead"><span>視案 · DESIGN REFERENCE</span><strong>공식 시안과 실제 구현은 구분하여 관리합니다.</strong><p>시안 속 회차 제목·문장·세력 지도는 시각적 예시입니다. 실제 NOVEL 원고 및 확정 설정을 대체하지 않습니다.</p></div>
 <nav class="crg-v27-design-filters" aria-label="디자인 시안 분류">${DESIGN_GROUPS.map(([key,label])=>`<button type="button" data-design-filter="${key}" aria-pressed="${selected===key}" class="${selected===key?'is-active':''}">${label}</button>`).join('')}</nav>
 <p class="crg-v27-design-count" role="status">표시 중 <strong>${sheets.length}</strong> / 전체 ${DESIGN_SHEETS.length}개 시안</p>
 <div class="design-gallery">${sheets.map(({slug,title,desc,index})=>`<figure class="design-sheet" data-design-group="${designGroup(slug)}"><button class="design-image-button" data-design="${slug}" aria-label="${esc(title)} 크게 보기"><img src="assets/design/${slug}.png" alt="${esc(title)} 목표 디자인 시안" loading="${index===1?'eager':'lazy'}"></button><figcaption><strong>${esc(title)}</strong><span>${esc(desc)}</span><small>DESIGN REFERENCE · ${String(index).padStart(2,'0')}</small></figcaption></figure>`).join('')}</div></div>`;
}

const PUBLIC_UI_HISTORY=[
 ['v0.9.60.27','기록·시안·공통 UI','개정 기록의 공개 범위 안내, 디자인 시안 분류, 카드·버튼 상태 및 화면 전환 통일'],
 ['v0.9.60.26','세계관·무학·설정집','고지도·세력별 광원과 설정집 탐색·문서 위치 복원'],
 ['v0.9.60.25','관계·갤러리','근거 문서 탐색 시각화, 원본 이미지 비율을 유지한 갤러리'],
 ['v0.9.60.24','캐릭터 도감','인물 카드·상세 프로필의 금장 프레임과 소속별 테마']
];
function historyPage(){
 return `<div class="page crg-v27-history">${heading('개정 기록','공개 웹 UI 변경 내역과 소설 원고 개정 기록은 분리합니다.')}
 <div class="crg-v27-history-hero"><span>天流館 · REVISION ARCHIVE</span><h2>기록은 남기고, 정본은 지킨다</h2><p>아래 기록은 이 웹사이트의 화면과 기능 변경에 관한 것입니다. 소설 원고의 비공개 초고·폐기 자료·내부 개정 이력을 공개한다는 의미가 아닙니다.</p></div>
 <div class="crg-v27-history-policy" aria-label="개정 기록 공개 정책">
 <article><small>公開 · PUBLIC</small><strong>웹 UI 변경 기록</strong><p>버전별 화면·레이아웃·탐색 개선 내용을 검수용으로 표시합니다.</p></article>
 <article><small>保護 · PRIVATE</small><strong>비공개 원고 아카이브</strong><p>04_ARCHIVE 과거 원본과 폐기 자료는 공개 대상에 포함하지 않습니다.</p></article>
 <article><small>定本 · CANON</small><strong>공개 원고와 확정 설정</strong><p>열람 가능한 정본은 소설 서가와 통합 설정집에서 확인할 수 있습니다.</p></article>
 </div>
 <section class="crg-v27-history-log" aria-labelledby="crg-v27-history-title"><div class="crg-v27-history-log-head"><h3 id="crg-v27-history-title">웹 UI 업데이트 기록</h3><span>VERSION NOTES · QA COPY</span></div>
 <div class="crg-v27-history-records">${PUBLIC_UI_HISTORY.map(([version,title,detail],i)=>`<article class="crg-v27-history-entry"><span class="crg-v27-history-index">${String(i+1).padStart(2,'0')}</span><div><small>${version}</small><h4>${title}</h4><p>${detail}</p></div><span class="crg-v27-history-marker" aria-hidden="true">✧</span></article>`).join('')}</div>
 </section>
 <nav class="crg-v27-history-actions" aria-label="관련 화면"><button type="button" data-go="design">디자인 시안 보기 ❯</button><button type="button" data-go="canon">통합 설정집 ❯</button><button type="button" data-go="novel">소설 서가 ❯</button></nav>
 </div>`;
}
function openDesign(slug){if(!DESIGN_SHEETS.some(d=>d[0]===slug))return;const d=document.createElement('dialog');d.className='design-dialog';d.innerHTML=`<div class="design-dialog-head"><strong>${esc(DESIGN_SHEETS.find(x=>x[0]===slug)[1])}</strong><button type="button" data-close-design aria-label="닫기">✕ 닫기</button></div><img src="assets/design/${slug}.png" alt="${esc(DESIGN_SHEETS.find(x=>x[0]===slug)[1])} 디자인 시안"><p>목표 디자인 시안 · 실제 웹 구현 화면이 아닙니다.</p>`;document.body.append(d);d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-close-design]'))d.close()});d.addEventListener('close',()=>d.remove(),{once:true});d.showModal()}

function home(){
 const recent=chapters().slice(-4).reverse();
 const routes=[
   ['novel','소설 서가','천류관의 모든 이야기를 읽다','novel','assets/home-feature-novel-v09612.png'],
   ['characters','캐릭터 설정','인물과 그들의 서사를 기록하다','characters','assets/home-feature-characters-v09612.png'],
   ['world','세계관','무림의 세계와 무학을 살펴보다','world','assets/home-feature-world-v09612.png'],
   ['canon','통합 설정집','천류관의 설정을 한곳에','canon','assets/home-feature-canon-v09612.png']
 ];
 return `<div class="edition-home premium-home-v09612">
 <section class="home-target-hero" aria-labelledby="home-target-title">
  <div class="home-target-scene" aria-hidden="true">
   <span class="crg-home-depth crg-home-depth-moon" data-home-depth="L5"></span>
   <span class="crg-home-depth crg-home-depth-cloud-far" data-home-depth="L5"></span>
   <span class="crg-home-depth crg-home-depth-cloud-near" data-home-depth="L4"></span>
   <span class="crg-home-depth crg-home-depth-falls" data-home-depth="L4"></span>
   <span class="crg-home-depth crg-home-depth-fog" data-home-depth="L3"></span>
   <span class="crg-home-depth crg-home-depth-lantern" data-home-depth="L2"></span>
   <span class="crg-home-foreground" data-home-depth="L2"><i></i><i></i><i></i><i></i><i></i><i></i></span>
  </div>
  <div class="home-target-intro">
   <span class="home-target-kicker">THE CHRONICLES OF CHEONRYUGWAN</span>
   <div class="home-target-rule" aria-hidden="true">❖</div>
   <h1 id="home-target-title">천류관</h1>
   <p class="home-target-subtitle">설산의 그림자 <span aria-hidden="true">·</span> 학관의 첫해</p>
   <p class="home-target-lead">낯선 무림에 떨어진 한 사람.<br>검을 배우고, 사람을 만나고,<br>자신만의 길을 찾아가는 학관의 이야기.</p>
   <div class="home-target-actions"><button type="button" class="home-target-primary" data-go="novel"><span aria-hidden="true">▣</span> 소설 서가 열기 <span aria-hidden="true">❯</span></button><button type="button" class="home-target-secondary" data-go="canon"><span aria-hidden="true">▤</span> 통합 설정집 <span aria-hidden="true">❯</span></button></div>
  </div>
  <div class="home-target-crest-stage" aria-label="정파, 사파, 마교의 세력 문양">
   <div class="home-target-crest-track" aria-hidden="true"></div>
   <div class="home-target-crest home-target-crest-orthodox"><img src="${EMBLEMS.orthodox}" alt="정파 공식 문양"><span>정파</span></div>
   <div class="home-target-crest home-target-crest-unorthodox"><img src="${EMBLEMS.unorthodox}" alt="사파 공식 문양"><span>사파</span></div>
   <div class="home-target-crest home-target-crest-demonic"><img src="${EMBLEMS.demonic}" alt="마교 공식 문양"><span>마교</span></div>
  </div>
 </section>
 <nav class="home-target-routes" id="home-paths" aria-label="천류관 주요 화면">
   ${routes.map(([slug,title,desc,to,art])=>`<button type="button" class="home-target-route home-target-route-${slug}" data-go="${to}"><img src="${art}" alt="" loading="lazy"><span class="home-target-route-text"><strong>${title}</strong><small>${desc}</small></span><span class="home-target-route-chevron" aria-hidden="true">❯</span></button>`).join('')}
 </nav>
 <div class="home-target-lower">
  <section class="home-target-panel home-target-recent" aria-labelledby="home-target-recent-title">
   <div class="home-target-panel-heading"><h2 id="home-target-recent-title">최근 기록 · 연대기 <small>RECENT UPDATES</small></h2><button type="button" data-go="novel">더보기 ❯</button></div>
   <div class="home-target-record-list">${recent.length?recent.map(d=>`<button class="home-target-record" type="button" data-doc="${attr(d.path)}"><span class="home-target-record-kind">소설</span><strong>${esc(d.title)}</strong><small>원고 읽기 ❯</small></button>`).join(''):'<div class="home-target-no-record">공개된 회차를 기다리고 있습니다. NOVEL 원본 동기화 후 여기에 최근 원고가 표시됩니다.</div>'}</div>
  </section>
  <section class="home-target-panel home-target-factions" aria-labelledby="home-target-factions-title">
   <div class="home-target-panel-heading"><h2 id="home-target-factions-title">세 세력 소개 <small>THE THREE FACTIONS</small></h2><button type="button" data-go="world">자세히 보기 ❯</button></div>
   <div class="home-target-faction-list">${factions.map(f=>`<button type="button" data-go="world" class="home-target-faction home-target-faction-${f[3]}"><img src="${EMBLEMS[f[3]]}" alt=""><span><strong>${f[0]}</strong><small>${esc(f[2])}</small></span></button>`).join('')}</div>
  </section>
 </div>
 <div class="home-target-footnote"><span>天流館 · NOVEL ARCHIVE</span><small>공개 원고 출처: min-ser/NOVEL · ${esc(sourceRevision.slice(0,10)||'동기화 미확인')}</small></div>
 </div>`
}
function novel(){
 const parts=['PART_01_ACADEMY','PART_02','PART_03','PART_04'];
 const chosen=parts.includes(tab)?tab:parts[0];
 const records=chapters().filter(d=>d.part===chosen || (Number(String(d.part).match(/\d+/)?.[0])===parts.indexOf(chosen)+1));
 const focused=records.find(d=>d.path===libraryFocus)||records[0]||null;
 const chapterNumber=d=>{const m=d?.path?.match(/chapter-(\d+)/i);return m?Number(m[1]):0};
 const label=d=>{const t=String(d?.title||'').trim();const num=chapterNumber(d);return t&&t!=='Untitled'?(t.match(/제\s*\d+\s*화|제\s*\d+\s*장|\d+화/)?t:`제${num||'?'}화 · ${t}`):`제${num||'?'}화`};
 const excerpt=focused?String(focused.body||'').replace(/^\s*#{1,6}\s+.*$/gm,'').replace(/!?\[[^\]]*\]\([^)]*\)/g,'').replace(/[>*_`#]/g,'').trim().slice(0,145):'';
 return `<div class="cinema-library"><div class="cinema-library-glow" aria-hidden="true"></div><div class="cinema-stage-lantern" aria-hidden="true"></div><div class="cinema-library-inner">
 <div class="cinema-library-eyebrow">天流館 · NOVEL ARCHIVE <span>❖</span> THE CHRONICLES</div>
 <div class="cinema-library-layout">
 <aside class="cinema-library-panel cinema-library-index"><div class="cinema-panel-title">❖ &nbsp; 소설 목록 &nbsp; ❖</div>
 <div class="cinema-volume-list" role="group" aria-label="소설 부 선택">${parts.map((part,i)=>`<button type="button" data-part="${part}" class="cinema-volume ${chosen===part?'active':''}" aria-pressed="${chosen===part}"><span>${i+1}부 · ${i===0?'학관편':`제${i+1}부`}</span><span>${chosen===part?'⌃':'⌄'}</span></button>${chosen===part?`<div class="cinema-chapter-scroll" role="group" aria-label="${i+1}부 공개 회차 ${records.length}편">${records.length?records.map(d=>`<button type="button" class="cinema-chapter ${focused?.path===d.path?'selected':''}" data-library-select="${attr(d.path)}" aria-pressed="${focused?.path===d.path}"><span class="cinema-diamond">✧</span><span>${esc(label(d))}</span></button>`).join(''):'<p class="cinema-no-chapters">공개된 원고가 없습니다. 원본 동기화 상태를 확인하세요.</p>'}</div>`:''}`).join('')}</div>
 <div class="cinema-index-foot">공개 회차 <strong>${records.length}</strong>편 <span>·</span> 원본 데이터 기준</div><div class="crg-diary-passage"><button type="button" data-go="diaries">✧ 백소윤의 일기 ${diaries().length}편 읽기 ❯</button></div><div class="chapter-audit" role="status"><span>원고 동기화 확인</span><strong>${contentAudit?.academyChapters??records.length}화 수록</strong><small>원고 ZIP ${esc(sourceRevision.slice(0,24)||"미확인")} · ${contentAudit?.academyMissing?.length?`누락 ${contentAudit.academyMissing.join(", ")}화`:"회차 연속성 검사"}</small></div></aside>
 <section class="cinema-library-center" aria-label="천류관 고서 표지"><div class="cinema-book-scene"><div class="cinema-scroll-deco" aria-hidden="true"></div><div class="cinema-prop-stage" aria-hidden="true"></div><div class="cinema-book-cover"><img class="cinema-reference-cover" src="assets/library-cover-cutout-v09596.webp" alt="금장 장식과 무림 산수화가 새겨진 천류관 고서 표지" width="276" height="335">${focused?`<button type="button" class="cinema-cover-hitarea" data-library-open="${attr(focused.path)}" aria-label="${attr(focused.title)} 고서를 열어 읽기"></button>`:""}</div><span class="cinema-book-tassel" aria-hidden="true"></span><div class="cinema-plum-deco" aria-hidden="true"></div><div class="cinema-inkstone" aria-hidden="true"></div></div>
 <h1>천류관</h1><p class="cinema-feature-chapter">${focused?esc(label(focused)):'공개 원고 준비 중'}</p><div class="cinema-feature-rule">❖ ───────── ❖</div>
 <button type="button" class="cinema-read-button" ${focused?`data-library-open="${attr(focused.path)}"`:'disabled'}>▣ &nbsp; ${focused?'읽기 시작하기':'원고 대기 중'} &nbsp; ❯</button></section>
 <aside class="cinema-library-panel cinema-library-info"><div class="cinema-panel-title">❖ &nbsp; 작품 정보 &nbsp; ❖</div><img class="cinema-info-landscape" src="assets/academy.webp" alt="천류관 학관 풍경" loading="lazy"><dl class="cinema-info-facts"><div><dt>제목</dt><dd>천류관</dd></div><div><dt>장르</dt><dd>무협 · 학관 성장</dd></div><div><dt>현재 권</dt><dd>${parts.indexOf(chosen)+1}부</dd></div><div><dt>공개 원고</dt><dd>${records.length}편</dd></div></dl><div class="cinema-info-section"><h2>❖ 선택한 기록</h2><strong>${focused?esc(label(focused)):'아직 공개된 원고가 없습니다'}</strong><p>${focused?esc(excerpt||'원고를 펼쳐 내용을 확인하세요.'):'NOVEL 원본 저장소에서 해당 부의 원고를 공개하면 표시됩니다.'}</p></div><div class="cinema-info-section"><h2>❖ 원본 정보</h2><p>원고 제목과 회차는 실제 공개된 Markdown에서 가져옵니다. 시안의 예시 문장은 사용하지 않습니다.</p><small>REVISION ${esc(sourceRevision.slice(0,12)||'NOT LOADED')}</small></div>
 <div class="cinema-info-section cinema-info-keywords" aria-label="작품 키워드"><h2>❖ 주요 키워드</h2><div class="cinema-keyword-chips"><span>학관</span><span>성장</span><span>무공</span><span>동료</span><span>세계관</span></div></div></aside>
 </div><div class="cinema-library-bottom"><span>正 · 邪 · 魔</span><span>THE WORLD OF CHEONRYUGWAN</span><button type="button" data-go="design">공식 디자인 시안 ↗</button></div></div></div>`;
}
function diaryIndex(){
 const entries=diaries();
 return `<div class="page crg-diary-index"><div class="crg-diary-index-header"><small>天流館 · 白昭潤 · DIARY ARCHIVE</small><h1>백소윤의 일기</h1><p>재집필 정본에 수록된 일기 ${entries.length}편 · 날짜와 문장은 원문 그대로</p><button type="button" class="btn alt" data-go="novel">〈 소설 서가로 돌아가기</button></div><div class="crg-diary-card-grid">${entries.map((d,i)=>`<button type="button" class="crg-diary-card" data-doc="${attr(d.path)}"><span>日記 · ${String(i+1).padStart(2,'0')}</span><strong>${esc(d.title)}</strong><small>일기 펼치기 ❯</small></button>`).join('')}</div></div>`;
}
const worldCategories=[['factions','세력과 질서','正 · 邪 · 魔'],['martial','무학과 경지','武學 · 境界'],['timeline','학관의 기록','年譜 · ARCHIVE']];
const realmNames=['초수','중수','고수','절정','초절정','화경'];
const realmYears=['1~3성','4~5성','6성','7~8성','9성','10성'];
const internalEnergyStages=[['일성(一成)',10,'초수'],['이성(二成)',20,'초수'],['삼성(三成)',30,'초수'],['사성(四成)',40,'중수'],['오성(五成)',50,'중수'],['육성(六成)',60,'고수'],['칠성(七成)',70,'절정'],['팔성(八成)',80,'절정'],['구성(九成)',90,'초절정'],['십성(十成)',100,'화경']];
function energyProgression(){return `<section class="crg-energy-panel"><h4>내공 운용 1~10성 · 정본 v1.9</h4><p>한 성은 선천적 내공 총량의 10% 운용 범위. 경지와 기술 숙련은 별개이며 학도 상한은 오성 중수입니다.</p><div class="crg-energy-grid">${internalEnergyStages.map(([name,percent,realm])=>`<div class="crg-energy-stage"><span>${name}</span><div class="crg-energy-meter" aria-label="${name} 운용률 ${percent}%"><i style="width:${percent}%"></i></div><strong>${percent}%</strong><small>${realm}</small></div>`).join('')}</div><p>입문은 미개화(0%). 상위 초식 입문 가능과 완숙은 다르며 초식 번호가 내공 성수를 뜻하지 않습니다.</p></section>`}
const worldDocs=()=>canon().filter(d=>/^02_CANON\/(WORLD|MARTIAL_ARTS|TIMELINE|CHRONOLOGY|HISTORY)\//i.test(d.path));
const worldTopic=d=>/MARTIAL_ARTS\//i.test(d.path)?'martial':/(TIMELINE|CHRONOLOGY|HISTORY)\//i.test(d.path)?'timeline':/(연표|시간|사건|timeline|chronology)/i.test(d.title+' '+d.path)?'timeline':'factions';
function worldFilteredDocs(){
 const q=worldQuery.trim().toLocaleLowerCase('ko');
 return worldDocs().filter(d=>worldTopic(d)===worldTab).filter(d=>worldFaction==='all'||(d.title+' '+d.body).includes(worldFaction)).filter(d=>!q||(d.title+' '+d.path+' '+d.body).toLocaleLowerCase('ko').includes(q));
}
function worldRecordCards(){
 const scoped=worldFilteredDocs(),all=worldDocs(),topic=worldCategories.find(x=>x[0]===worldTab)||worldCategories[0];
 return `<div class="world-result-summary" role="status">${esc(topic[1])} · 검색 결과 <strong>${scoped.length}건</strong> / 공개 ${all.length}건</div><div class="world-record-grid">${scoped.length?scoped.map(d=>`<button type="button" class="world-record" data-doc="${attr(d.path)}"><small>${esc(d.path)}</small><strong>${esc(d.title)}</strong><span>원문 열람 ❯</span></button>`).join(''):`<div class="world-no-record"><span>未錄</span><h4>이 분류의 공개 원문이 없습니다</h4><p>검색 조건을 변경하거나 공개 설정집에서 다른 분류를 선택하세요. 설정을 임의로 만들어 표시하지 않습니다.</p></div>`}</div>`;
}
function world(){
 const all=worldDocs();const q=worldQuery.trim().toLocaleLowerCase('ko');
 const scoped=worldFilteredDocs();
 const topic=worldCategories.find(x=>x[0]===worldTab)||worldCategories[0];
 const factionCards=factions.map((f,i)=>`<button type="button" class="world-faction-card ${worldFaction===f[0]?'chosen':''} ${f[3]}" data-world-faction="${f[0]}" aria-pressed="${worldFaction===f[0]}"><img src="${attr(EMBLEMS[f[3]])}" alt="" loading="lazy"><span class="world-faction-ideogram">${f[1]}</span><strong>${f[0]}</strong><span class="world-faction-desc">${esc(f[2])}</span><small>관련 설정 문서 보기 ❯</small></button>`).join('');
 const chaptersPublished=chapters();
 const atlasSelection=worldAtlasFocus==='overview'?null:worldAtlasFocus==='academy'?{title:'천류관 · 학관',desc:'정파·사파·마교의 무인들이 모여 수련하는 학관. 세부 내용은 공개된 설정 문서를 기준으로 확인합니다.',icon:'館'}:(()=>{const f=factions.find(f=>f[3]===worldAtlasFocus);return f?{title:f[0],desc:f[2],icon:f[1]}:null})();
 const atlasMatched=all.filter(d=>atlasSelection&&((d.title+' '+d.body+' '+d.path).includes(atlasSelection.title.split(' · ')[0]))).slice(0,3);
 return `<div class="page world-page"><section class="world-hero"><div class="world-hero-art" aria-hidden="true"></div><div class="world-hero-content"><span class="world-overline">THE WORLD OF CHEONRYUGWAN · 天流館</span><h2>무림의 세 갈래 길</h2><p>하나의 강호, 서로 다른 신념. 정파와 사파, 마교의 기록을 따라 무학의 깊이와 학관의 시간을 탐색합니다.</p><div class="world-hero-stats"><span><strong>${all.length}</strong>공개 세계관 문서</span><span><strong>${chaptersPublished.length}</strong>공개 학관편 회차</span><span><strong>03</strong>세력의 길</span></div></div></section>
 <nav class="world-quicknav" aria-label="세계관 빠른 이동"><button type="button" data-go="canon">〈 통합 설정집</button><button type="button" data-world-jump="records">원본 설정 기록 ↓</button><button type="button" data-go="home">⌂ 홈</button></nav><div class="world-atlas-layout" aria-label="무림 세계관 탐색 지도"><span class="atlas-ornament atlas-ornament-left" aria-hidden="true">❧</span>
  <aside class="world-atlas-nav"><span class="atlas-label">設定錄 · ARCHIVE</span><h3>설정집 탐색</h3>
   <button class="${worldAtlasFocus==='overview'?'active':''}" data-atlas-focus="overview">❖ 세계관 개요</button>
   <button class="${worldAtlasFocus==='academy'?'active':''}" data-atlas-focus="academy">⌂ 학관 · 천류관</button>
   ${factions.map(f=>`<button class="${worldAtlasFocus===f[3]?'active':''}" data-atlas-focus="${f[3]}">${f[1]} ${f[0]}의 영역</button>`).join('')}
   <button data-world-tab="martial">武 무학과 경지</button><button data-world-tab="timeline">年 역사와 연표</button>
  </aside>
  <div class="world-atlas-book"><div class="world-atlas-paper">
   <div class="atlas-book-heading"><span>天流館 · WORLD ATLAS</span><h3>${worldAtlasFocus==='overview'?'세계관 개요':worldAtlasFocus==='academy'?'학관 · 천류관':(factions.find(f=>f[3]===worldAtlasFocus)||factions[0])[0]+'의 영역'}</h3><p>정파 · 사파 · 마교, 그리고 무인들이 모이는 학관의 기록</p></div>
   <div class="atlas-landscape" role="group" aria-label="세계관 주요 세력 선택"><div class="atlas-landscape-wash"></div><div class="atlas-landscape-legend" aria-hidden="true">무림 세력도 <span>正 · 邪 · 魔</span></div>
    <button data-atlas-focus="orthodox" class="atlas-map-pin orthodox ${worldAtlasFocus==='orthodox'?'active':''}" aria-pressed="${worldAtlasFocus==='orthodox'}">正 <span>정파</span></button>
    <button data-atlas-focus="academy" class="atlas-map-pin academy ${worldAtlasFocus==='academy'?'active':''}" aria-pressed="${worldAtlasFocus==='academy'}">天 <span>천류관</span></button>
    <button data-atlas-focus="demonic" class="atlas-map-pin demonic ${worldAtlasFocus==='demonic'?'active':''}" aria-pressed="${worldAtlasFocus==='demonic'}">魔 <span>마교</span></button>
    <button data-atlas-focus="unorthodox" class="atlas-map-pin unorthodox ${worldAtlasFocus==='unorthodox'?'active':''}" aria-pressed="${worldAtlasFocus==='unorthodox'}">邪 <span>사파</span></button>
   </div>
   <div class="atlas-book-bottom"><div><small>其 一 · 무림의 질서</small><h4>서로 다른 세 갈래 길</h4><p>정파·사파·마교의 신념이 공존하는 강호. 각 세력의 원문 기록은 아래에서 탐색할 수 있습니다.</p></div><div><small>其 二 · 선택한 기록</small><h4>${worldAtlasFocus==='overview'?'천류관 세계관':worldAtlasFocus==='academy'?'천류관':(factions.find(f=>f[3]===worldAtlasFocus)||factions[0])[0]}</h4><p>${worldAtlasFocus==='overview'?'지도에서 세력이나 학관을 선택해 탐색하세요.':worldAtlasFocus==='academy'?'무인들이 배우고 성장하는 학관. 자세한 정보는 공개된 설정 문서에서 확인합니다.':(factions.find(f=>f[3]===worldAtlasFocus)||factions[0])[2]}</p></div></div>
  </div></div>
  <aside class="world-atlas-side"><span class="atlas-label">勢力 · THE THREE PATHS</span><h3>주요 세력</h3>${factions.map(f=>`<button class="atlas-side-faction ${worldAtlasFocus===f[3]?'active':''}" data-atlas-focus="${f[3]}"><img src="${EMBLEMS[f[3]]}" alt=""><span><strong>${f[0]}</strong><small>${f[2]}</small></span></button>`).join('')}<section class="atlas-selection" aria-live="polite"><span class="atlas-label">選擇 · SELECTED RECORD</span><div class="atlas-selection-head"><span aria-hidden="true">${atlasSelection?.icon||'卷'}</span><strong>${esc(atlasSelection?.title||'세계관 개요')}</strong></div><p>${esc(atlasSelection?.desc||'지도 위의 세력 또는 학관을 선택하면 관련 기록을 살펴볼 수 있습니다.')}</p>${atlasMatched.length?`<div class="atlas-selection-docs">${atlasMatched.map(d=>`<button type="button" data-doc="${attr(d.path)}">${esc(d.title)} <span>↗</span></button>`).join('')}</div>`:'<small>선택한 항목의 원문은 아래 공개 설정 기록에서 확인하세요.</small>'}<button type="button" class="atlas-view-records" data-world-show-records>관련 원본 기록 찾아보기 ↓</button></section><div class="atlas-side-note"><strong>상징적 지도 · CANON 분리</strong><p>지도상의 배치는 탐색용 연출입니다. 확정된 지리적 위치를 뜻하지 않습니다.</p></div></aside>
 </div>
 <nav class="world-tabs" aria-label="세계관 분류">${worldCategories.map(([key,label,sub])=>`<button type="button" data-world-tab="${key}" class="${worldTab===key?'active':''}" aria-pressed="${worldTab===key}"><small>${sub}</small><strong>${label}</strong></button>`).join('')}</nav>
 <div class="world-panel-head"><div><small>ARCHIVE / ${topic[2]}</small><h3>${topic[1]}</h3></div><p>원본 NOVEL의 공개 설정 문서만 연결됩니다. 문서가 없는 항목은 확정된 원문을 대신 만들어 표시하지 않습니다.</p></div>
 ${worldTab==='factions'?`<div class="world-factions"><button type="button" class="world-faction-all ${worldFaction==='all'?'chosen':''}" data-world-faction="all" aria-pressed="${worldFaction==='all'}">세력 전체 보기 <span>❖</span></button><div class="world-faction-grid">${factionCards}</div></div>`:''}
 ${worldTab==='martial'?`<div class="world-realm-wrap"><div class="world-realm-caption"><strong>무학 경지의 길</strong><span>설정 개요 · 상세 근거는 원본 무학 문서 확인</span></div><div class="world-realm-grid">${realmNames.map((name,i)=>`<div class="world-realm ${i>=3?'higher':''}"><span class="world-realm-number">${String(i+1).padStart(2,'0')}</span><strong>${name}</strong><small>${realmYears[i]}</small></div>`).join('')}</div><p class="world-realm-note">초수 → 중수 → 고수 → 절정 → 초절정 → 화경. 경지의 세부 조건과 인물별 도달 여부는 공개된 원본 설정 문서에서 확인합니다.</p>${energyProgression()}</div>`:''}
 ${worldTab==='timeline'?`<div class="world-timeline"><div class="world-timeline-line"><div class="world-timeline-node"><small>PART 01</small><strong>학관편</strong><p>공개된 학관편 회차를 읽는 순서대로 확인합니다. 계절·사건의 정확한 시점은 원본 문서가 제공할 때만 표시합니다.</p></div><div class="world-timeline-node"><small>SOURCE RECORDS</small><strong>세계관 연표</strong><p>아래에 공개된 연표 문서가 있다면 연결됩니다. 비공개 초안이나 폐기된 사건은 포함하지 않습니다.</p></div></div><button type="button" class="world-timeline-link" data-go="novel">학관편 원고 읽기 ❯</button></div>`:''}
 <section class="world-records" id="world-records"><div class="world-records-top"><div><small>VERIFIED CANON INDEX</small><h3>원본 설정 기록</h3><p>공개된 자료에서 검색하고 바로 열람합니다.</p></div><label>문서 검색<input id="world-search" type="search" value="${attr(worldQuery)}" placeholder="제목·내용·경로 검색" autocomplete="off"></label><button type="button" class="world-search-reset" data-world-reset>검색 초기화</button></div>${worldTab==='factions'&&worldFaction!=='all'?`<p class="world-filter-status">${esc(worldFaction)} 관련 원문을 검색하고 있습니다. <button type="button" data-world-faction="all">전체 세력 보기</button></p>`:''}<div class="world-record-results" aria-live="polite">${worldRecordCards()}</div></section>
 <div class="world-end-link"><button class="btn alt" data-go="canon">통합 설정집으로 이동 ❯</button><button class="btn alt" data-go="characters">인물 도감으로 이동 ❯</button></div></div>`;
}
const emotionTypes=new Set(['poem','monologue','diary','letter','quote','flashback','ending']);
const emotionPersons=new Set(['seoyul','seola','hayeon','soyun','seorin','taegyeong','yeon','neutral']);
const ornamentPairs={seoyul:['──── ◇ ────','──── ◇ ────'],seola:['❀ ───── ❀','❀ ───── ❀'],hayeon:['☾ ───── ☽','☾ ───── ☽'],soyun:['✧ ───── ✧','✧ ───── ✧'],seorin:['⟡ ───── ⟡','⟡ ───── ⟡'],taegyeong:['── ❖ ──','── ❖ ──'],yeon:['⌜ ───── ⌝','⌞ ───── ⌟'],neutral:['❖ ───── ❖','❖ ───── ❖']};
function martialDeclaration(line){
 const raw=line.trim();const boldWrap=raw.match(/^\*\*(.+)\*\*$/u);const trimmed=boldWrap?boldWrap[1]:raw;let family='',inner='';
 for(const [re,kind] of [[/^· ─ (.+) ─ ·$/u,'ryu'],[/^☾ ━ (.+) ━ ☽$/u,'jin'],[/^⟡ (.+) ⟡$/u,'han'],[/^━━ (.+) ━━$/u,'namgung'],[/^━ (.+) ━$/u,'common']]){
  const m=trimmed.match(re);if(m){family=kind;inner=m[1];break}
 }
 // Standalone invocation only, and never infer or invent a Chinese rendering.
 if(!family||!/[（(][\u3400-\u9FFF]+[)）]/u.test(inner))return '';
 if(family==='ryu')family=/절류/.test(inner)?'jeolryu':/파류/.test(inner)?'paryu':'ryu';
 if(family==='common'&&/^남궁/.test(inner))family='namgung';
 const grade=/무형[검도]/.test(inner)?'formless':/절명|환영[일난]/.test(inner)?'death':/쾌[검도]|분영[일난]/.test(inner)?'quick':'basic';
 return `<p class="crg-martial crg-martial-${family} crg-martial-${grade}" data-martial="${family}" data-grade="${grade}">${boldWrap?`<strong>${esc(trimmed)}</strong>`:esc(trimmed)}</p>`;
}
function markdown(md,doc={part:'',path:''}){
 const lines=String(md).replace(/\r\n/g,'\n').split('\n');let html='',listType='',inCode=false,table=[];
 const inline=t=>{
  let out=esc(t);
  out=out.replace(/!\[([^\]]*)\]\(([^)]+)\)/g,(_,alt,url)=>{const u=resolveImage(url,doc);if(!u)return esc(alt);return `<figure class="story-figure"><button type="button" class="illustration-zoom" data-zoom="${attr(u)}" data-alt="${attr(alt)}" aria-label="삽화 확대: ${attr(alt)}"><img loading="lazy" src="${attr(u)}" alt="${attr(alt)}"></button>${alt?`<figcaption>${esc(alt)}</figcaption>`:''}</figure>`});
  out=out.replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,(_,label,url)=>`<a href="${attr(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`);
  return out.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g,'<em>$1</em>').replace(/`([^`]+)`/g,'<code>$1</code>');
 };
 const closeList=()=>{if(listType){html+=`</${listType}>`;listType=''}};
 const flushTable=()=>{if(!table.length)return;const rows=table.filter(l=>!/^\s*\|?\s*:?-{3,}/.test(l));html+='<div class="table-scroll"><table>'+rows.map((r,i)=>'<tr>'+r.trim().replace(/^\||\|$/g,'').split('|').map(c=>`<${i?'td':'th'}>${inline(c.trim())}</${i?'td':'th'}>`).join('')+'</tr>').join('')+'</table></div>';table=[]};
 for(let i=0;i<lines.length;i++){
  const line=lines[i];
  if(/^```/.test(line)){flushTable();closeList();html+=inCode?'</code></pre>':'<pre><code>';inCode=!inCode;continue}
  if(inCode){html+=esc(line)+'\n';continue}
  const emotion=line.match(/^::: emotion ([a-z]+) ([a-z]+)\s*$/);
  if(emotion&&emotionTypes.has(emotion[1])&&emotionPersons.has(emotion[2])){
   let close=i+1;while(close<lines.length&&!/^:::\s*$/.test(lines[close]))close++;
   if(close<lines.length){
    flushTable();closeList();const type=emotion[1],person=emotion[2],marks=ornamentPairs[person];
    const blockLines=lines.slice(i+1,close),body=type==='poem'?blockLines.map(t=>!t.trim()?'<div class="crg-poem-stanza" aria-hidden="true"></div>':/^(#{1,6})\s+/.test(t)?markdown(t,doc):`<p class="crg-poem-line">${inline(t)}</p>`).join(''):markdown(blockLines.join('\n'),doc);
    html+=`<section class="crg-emotion crg-emotion-${type} crg-person-${person}" data-emotion="${type}" data-person="${person}"><div class="crg-emotion-ornament" aria-hidden="true">${esc(marks[0])}</div><div class="crg-emotion-body">${body}</div><div class="crg-emotion-ornament crg-emotion-ornament-end" aria-hidden="true">${esc(marks[1])}</div></section>`;i=close;continue;
   }
  }
  const ougi=line.trim().match(/^──\s+\*\*(.+?《[\u3400-\u9FFF]+》)\*\*$/u);
  if(ougi){let j=i+1;while(j<lines.length&&!lines[j].trim())j++;const next=lines[j]?.trim().match(/^\*\*(.+?《[\u3400-\u9FFF]+》)\*\*$/u);if(next){flushTable();closeList();const family=/^파류/.test(ougi[1])?'paryu':/^절류/.test(ougi[1])?'jeolryu':'other';html+=`<section class="crg-ougi crg-ougi-${family}" data-martial="${family}" data-grade="ougi"><p>── <strong>${esc(ougi[1])}</strong></p><p><strong>${esc(next[1])}</strong></p></section>`;i=j;continue}}
  const martial=martialDeclaration(line);if(martial){flushTable();closeList();html+=martial;continue}
  if(/^\s*\|.*\|\s*$/.test(line)){closeList();table.push(line);continue}flushTable();
  const h=line.match(/^(#{1,6})\s+(.+)/),bullet=line.match(/^\s*[-*]\s+(.+)/),num=line.match(/^\s*\d+\.\s+(.+)/);
  if(h){closeList();const n=h[1].length;html+=`<h${n}>${inline(h[2])}</h${n}>`}
  else if(bullet||num){const kind=bullet?'ul':'ol';if(listType!==kind){closeList();html+=`<${kind}>`;listType=kind}html+=`<li>${inline((bullet||num)[1])}</li>`}
  else if(/^>\s?/.test(line)){closeList();html+=`<blockquote>${inline(line.replace(/^>\s?/,''))}</blockquote>`}
  else {closeList();if(line.trim())html+=`<p>${inline(line)}</p>`}
 }
 flushTable();closeList();if(inCode)html+='</code></pre>';return html;
}

function reader(){
 const d=docs.find(x=>x.path===selected);if(!d)return section('문서를 찾을 수 없습니다','원고 동기화를 확인하세요',[]);
 if(d.kind!=='novel'&&d.kind!=='diary'){
  const destination=safeReturnPage(documentReturnPage),destinationName=routeLabel[destination]||'통합 설정집';
  const actions=`<button type="button" class="doc-return-primary" data-return-doc>〈 ${esc(destinationName)}으로 돌아가기</button><button type="button" data-go="canon">통합 설정집</button><button type="button" data-go="home">홈</button>`;
  return `<div class="page reader-page canon-document-page"><nav class="doc-reader-nav" aria-label="설정 문서 탐색">${actions}</nav>${heading(d.title,d.path)}<div class="canon-document-layout"><aside class="doc-outline-panel"><h3>이 문서의 목차</h3><nav id="docOutline" aria-label="본문 목차"></nav><button type="button" data-doc-top>↑ 문서 맨 위</button></aside><div class="book archive-reader ${readerTheme}"><article id="docBody">${markdown(d.body,d)}</article><nav class="doc-reader-footer" aria-label="설정 문서 탐색">${actions}<button type="button" data-doc-top>↑ 맨 위</button></nav></div></div></div>`;
 }
 const isDiary=d.kind==='diary',all=isDiary?diaries():chapters().filter(x=>x.part===d.part),i=all.findIndex(x=>x.path===d.path),cover=safeImage(d.cover);
 const titleParts=String(d.title||'').trim().match(/^(제\s*\d+\s*화)\s*[·:―–-]?\s*(.+)$/);
 const coverTitle=titleParts?`<span class="cover-chapter-no">${esc(titleParts[1])}</span><span class="cover-chapter-text">${esc(titleParts[2])}</span>`:`<span class="cover-chapter-text">${esc(d.title)}</span>`;
 return `<section class="immersive-reader ${isDiary?'crg-diary-reader':''}" aria-label="${attr(d.title)} 독서 화면" style="--reader-size:${readerSize}px;--reader-spacing:${readerSpacing}">
  <div class="reader-top">
    <div class="reader-heading-group"><button class="reader-return" data-go="${isDiary?'diaries':'novel'}" aria-label="${isDiary?'일기 목록':'소설 서가'}로 돌아가기">〈 <span>${isDiary?'일기로':'서가로'}</span></button><div class="reader-heading-title"><small>天流館 · READING ROOM</small><span class="reader-chapter-name">${esc(d.title)}</span></div></div>
    <div class="reader-settings">${isDiary?'<button class="reader-toolbar-btn crg-diary-skip" data-diary-skip>✦ 타이핑 건너뛰기</button>':''}<button class="reader-toolbar-btn" data-reader-drawer="open" aria-controls="readerChapterDrawer" aria-expanded="false">☷ <span>회차 목차</span></button><button class="reader-toolbar-btn" data-reader-settings="toggle" aria-expanded="false" aria-controls="readerPreferences">⚙ <span>독서 설정</span></button><button class="reader-toolbar-btn reader-mark-btn" data-reader-bookmark="toggle" aria-pressed="false" title="현재 쪽 책갈피">♧ <span>책갈피 저장</span></button><button class="reader-toolbar-btn reader-jump-bookmark" data-reader-bookmark="jump" disabled title="저장한 책갈피 위치로 이동">◆ <span>책갈피로 이동</span></button></div>
  </div>
  <div class="reader-preferences" id="readerPreferences" hidden role="region" aria-label="독서 설정"><div class="reader-preferences-heading"><div><small>書房 · READING PREFERENCES</small><strong>독서 환경</strong></div><button data-reader-settings="close" aria-label="독서 설정 닫기">✕</button></div><div class="reader-preferences-grid"><label>본문 글자 크기 <span class="reader-range-line"><input id="readerFontSetting" type="range" min="13" max="23" value="${readerSize}"><output id="readerFontValue">${readerSize}px</output></span></label><label>줄 간격 <span class="reader-range-line"><input id="lineSpacing" type="range" min="17" max="25" value="${Math.round(readerSpacing*10)}"><output id="readerSpacingValue">${readerSpacing.toFixed(1)}</output></span></label><button data-theme="toggle">${readerTheme==='paper'?'☾ 야간 모드로':'☀ 한지 모드로'}</button><button data-motion="toggle" aria-pressed="${motionEnabled}">전환 효과 ${motionEnabled?'켜짐':'꺼짐'}</button><button data-reader-settings="reset">기본 설정 복원</button><button data-restart>처음부터 다시 읽기</button></div><p>설정과 읽기 위치는 이 브라우저에 저장됩니다.</p></div>
  <div class="reader-chapter-drawer" id="readerChapterDrawer" hidden role="region" aria-label="회차 목차"><div class="reader-drawer-head"><div><small>CHAPTER INDEX</small><strong>卷 ${String(i+1).padStart(2,'0')} · 회차 목록</strong></div><button data-reader-drawer="close" aria-label="회차 목차 닫기">✕</button></div><div class="reader-drawer-list">${all.map((ch,j)=>`<button class="reader-drawer-item ${ch.path===d.path?'is-current':''}" data-reader-chapter="${attr(ch.path)}" ${ch.path===d.path?'aria-current="true"':''}><span>${String(j+1).padStart(2,'0')}</span><span>${esc(ch.title)}</span></button>`).join('')}</div></div>
  <div class="reading-stage" aria-label="펼쳐진 고서">
   <div class="reader-stage-caption" aria-hidden="true">正 <span>·</span> 邪 <span>·</span> 魔 <i>천류관에서 펼쳐지는 이야기</i></div>
   <button class="reader-edge-arrow reader-edge-prev" data-spread="prev" aria-label="이전 쪽">❮</button>
   <div class="antique-book ${bookOpened?'opened':'closed'} ${readerTheme}" id="antiqueBook">
    <div class="book-cover-face" id="bookCover"><div class="cover-edition">天流館 · NOVEL ARCHIVE</div><div class="cover-emblem">天流館</div><div class="cover-ornament">✥ ────── ✥ ────── ✥</div><div class="cover-book-title" aria-label="${attr(d.title)}">${coverTitle}</div><div class="cover-subtitle">천류관 · 소설 본편</div><button class="open-book-button" data-open-book>고서 펼치기 <span aria-hidden="true">❯</span></button><span class="cover-binding" aria-hidden="true"></span></div>
    <div class="book-spread" id="bookSpread" ${bookOpened?'':'hidden'}>
     <div class="book-leaf left-leaf"><div class="leaf-head" aria-hidden="true"><span>天流館</span><i>❖</i><span>第一卷</span></div><div class="leaf-content" id="leftPage"></div><div class="leaf-footer"><span>天流館 · NOVEL ARCHIVE</span><span class="leaf-number" id="leftNumber"></span></div></div>
     <div class="book-leaf right-leaf"><div class="leaf-head" aria-hidden="true"><span>天流館</span><i>❖</i><span>故事</span></div><div class="leaf-content" id="rightPage"></div><div class="leaf-footer"><span>正 · 邪 · 魔</span><span class="leaf-number" id="rightNumber"></span></div></div>
     <div class="book-spine"></div><div class="book-flip-sheet" aria-hidden="true"></div>
     <div class="book-opening-art" aria-hidden="true"></div>
    </div>
    <div class="chapter-vision" id="chapterVision" aria-hidden="true">${cover?`<img src="${attr(cover)}" alt="">`:''}<div class="vision-title">${esc(d.title)}</div></div>
   </div>
   <button class="reader-edge-arrow reader-edge-next" data-spread="next" aria-label="다음 쪽">❯</button>
  </div>
  <div class="reader-bottom"><button class="reader-chapter-toggle" data-reader-drawer="open" aria-controls="readerChapterDrawer" aria-expanded="false">☷ <span>회차 목록</span></button><div class="reader-bottom-navigation"><button id="prevSpread" data-spread="prev" aria-label="이전 페이지">❮ <span>이전 쪽</span></button><div class="reader-progress-wrap"><span id="readingProgress" aria-live="polite">${bookOpened?'페이지 준비 중':'표지를 눌러 책을 펼치세요'}</span><div class="reader-meter" role="progressbar" aria-label="회차 독서 진행률" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="readerMeterFill"></span></div><label class="reader-jump-label" for="readerJump">쪽 바로 이동 <input id="readerJump" type="range" min="1" max="1" value="1" step="1" disabled aria-label="읽을 쪽 선택"></label></div><button id="nextSpread" data-spread="next" aria-label="다음 페이지"><span>다음 쪽</span> ❯</button></div><button class="reader-bottom-settings" data-reader-settings="toggle" aria-label="독서 설정 열기">Aa <span>글자 조절</span></button></div>
  <div class="parchment-scroll-stage" aria-label="세로 스크롤 양피지 독서">
    <div class="parchment-scroll-viewport" id="parchmentViewport" tabindex="0" aria-label="${attr(d.title)} 전체 본문 · 아래로 스크롤하여 읽기">
      <article class="parchment-sheet ${readerTheme}" id="mobileParchment">
        <div class="parchment-filigree" aria-hidden="true">✤　·　天 流 館　·　✤</div>
        <header class="parchment-chapter-head"><small>卷 ${String(i+1).padStart(2,'0')} · NOVEL ARCHIVE</small><h1>${esc(d.title)}</h1><p>正　·　邪　·　魔</p></header>
        <div class="parchment-content" id="parchmentContent">${markdown(d.body,d)}</div>
        <div class="parchment-end-mark" aria-hidden="true">❖　卷 終　❖</div>
        <nav class="parchment-chapter-navigation" aria-label="회차 이동">${i>0?`<button type="button" data-scroll-chapter="${attr(all[i-1].path)}">〈 이전 회차</button>`:'<span></span>'}<button type="button" data-scroll-top>↑ 맨 위</button>${i<all.length-1?`<button type="button" data-scroll-chapter="${attr(all[i+1].path)}">다음 회차 〉</button>`:'<span class="parchment-chapter-end">마지막 공개 회차</span>'}</nav>
      </article>
      <div class="parchment-roll-end" aria-hidden="true"></div>
    </div>
  </div>
  <nav class="parchment-mobile-bottom" aria-label="모바일 독서 도구"><button type="button" data-reader-drawer="open" aria-controls="readerChapterDrawer">☷ <span>목차</span></button><div class="parchment-reading-progress"><span id="parchmentProgressText" aria-live="off">0% 읽음</span><div id="parchmentProgressMeter" class="parchment-progress-meter" role="progressbar" aria-label="양피지 독서 진행률" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span id="parchmentProgressFill"></span></div></div><button type="button" data-scroll-top>↑ <span>맨 위</span></button><button type="button" data-reader-settings="toggle" aria-controls="readerPreferences">Aa <span>설정</span></button></nav>
  <div id="chapterMarkdown" hidden>${markdown(d.body,d)}</div>
  <div id="chapterLinks" hidden data-previous="${i>0?attr(all[i-1].path):''}" data-next="${i>=0&&i<all.length-1?attr(all[i+1].path):''}"></div>
 </section>`;
}
// Pagination must measure a hidden probe rather than mutating the visible page.
// The content block identity is retained so a font/viewport change can restore position.
function paginationProbe(){
 const leaf=document.querySelector(singlePageReader()?'.right-leaf':'.left-leaf');if(!leaf)return null;
 let probe=document.querySelector('#paginationProbe');if(probe)return probe;
 probe=document.createElement('div');probe.id='paginationProbe';probe.className='leaf-content';
 probe.setAttribute('aria-hidden','true');
 Object.assign(probe.style,{position:'absolute',visibility:'hidden',pointerEvents:'none',overflow:'hidden',left:'0',top:'0',zIndex:'-1'});
 leaf.append(probe);return probe;
}
function measurePage(items){
 const probe=paginationProbe(),visible=document.querySelector(singlePageReader()?'#rightPage':'#leftPage');if(!probe||!visible)return true;
 const rect=visible.getBoundingClientRect();
 probe.style.width=rect.width+'px';probe.style.height=rect.height+'px';
 probe.replaceChildren(...items.map(n=>n.cloneNode(true)));
 return probe.scrollHeight<=probe.clientHeight+1;
}
function splitParagraph(node){
 if(node.tagName!=='P'||node.children.length||!node.textContent.trim())return [node.cloneNode(true)];
 if(measurePage([node]))return [node.cloneNode(true)];
 const result=[];let rest=node.textContent;
 while(rest.length){
  let lo=1,hi=rest.length,best=0;
  while(lo<=hi){const mid=Math.floor((lo+hi)/2);const p=document.createElement('p');p.textContent=rest.slice(0,mid);if(measurePage([p])){best=mid;lo=mid+1}else hi=mid-1}
  if(best===0){console.warn('Reader viewport too small to fit a single character');break}
  let cut=best;
  if(best<rest.length){const candidates=[' ','\n','。','!','?','.'].map(ch=>rest.lastIndexOf(ch,best-1));const boundary=Math.max(...candidates);if(boundary>best*.6)cut=boundary+1}
  const p=document.createElement('p');p.textContent=rest.slice(0,cut);result.push(p);rest=rest.slice(cut);
 }
 return result.length?result:[node.cloneNode(true)];
}
function singlePageReader(){return window.matchMedia("(max-width:900px)").matches}
function pageStep(){return singlePageReader()?1:2}
function paginateBook(options={}){
 const source=document.querySelector('#chapterMarkdown'),left=document.querySelector('#leftPage');if(!source||!left)return;
 const anchor=bookPages[bookPage]?.[0]?.dataset?.sourceIndex;
 const pages=[];let current=[];const append=node=>{
  if(measurePage([...current,node])){current.push(node);return}
  if(current.length){pages.push(current);current=[]}
  if(measurePage([node])){current=[node];return}
  // An oversized image/table/code block is kept intact and flagged instead of silently clipped.
  node.classList.add('reader-oversize');current=[node];pages.push(current);current=[];
 };
 [...source.children].forEach((node,index)=>{
  const fragments=[];
  if(node.matches?.('.crg-emotion')&&!measurePage([node])){
   const children=[...node.querySelector('.crg-emotion-body')?.children||[]];
   for(let k=0;k<children.length;k++){
    const pieces=splitParagraph(children[k]);
    for(let m=0;m<pieces.length;m++){
     const fragment=node.cloneNode(false);fragment.classList.add('crg-emotion-fragment');
     const wrap=document.createElement('div');wrap.className='crg-emotion-body';wrap.append(pieces[m]);
     if(k===0&&m===0)fragment.append(node.querySelector('.crg-emotion-ornament').cloneNode(true));
     fragment.append(wrap);
     if(k===children.length-1&&m===pieces.length-1)fragment.append(node.querySelector('.crg-emotion-ornament-end').cloneNode(true));
     fragments.push(fragment);
    }
   }
  }else fragments.push(...splitParagraph(node));
  for(const fragment of fragments){fragment.dataset.sourceIndex=String(index);append(fragment)}
 });
 if(current.length)pages.push(current);
 // Decorative chapter-opening plate is an actual measured HTML node, not an image
 // laid on top of text. Reflow the second folio so no manuscript is obscured.
 if(!singlePageReader()&&pages.length>1){
  const remaining=pages.splice(1).flat(),first=remaining[0];
  const scenery=document.createElement('figure');scenery.className='reader-scenery';
  scenery.setAttribute('aria-hidden','true');scenery.dataset.sourceIndex=first?.dataset.sourceIndex||'0';
  scenery.innerHTML='<div class="reader-scenery-illustration"></div><figcaption>天流館 · 學宮風景</figcaption>';
  let folio=[scenery];
  for(const node of remaining){
   if(measurePage([...folio,node]))folio.push(node);
   else {pages.push(folio);folio=[node]}
  }
  if(folio.length)pages.push(folio);
 }
 bookPages=pages.length?pages:[[]];
 if(anchor!==undefined){const idx=bookPages.findIndex(nodes=>nodes.some(n=>n.dataset.sourceIndex===anchor));bookPage=idx<0?0:Math.floor(idx/pageStep())*pageStep()}
 bookPage=Math.min(bookPage,Math.floor((bookPages.length-1)/pageStep())*pageStep());
 showSpread({save:!options.noSave});
}
function showSpread(options={}){
 const l=document.querySelector('#leftPage'),r=document.querySelector('#rightPage');if(!l||!r)return;
 const single=singlePageReader(),step=pageStep();
 l.replaceChildren(...(single?[]:(bookPages[bookPage]||[])).map(n=>n.cloneNode(true)));
 r.replaceChildren(...(single?(bookPages[bookPage]||[]):(bookPages[bookPage+1]||[])).map(n=>n.cloneNode(true)));
 const spread=document.querySelector('#bookSpread');if(spread)spread.classList.toggle('is-opening-spread',bookPage===0&&!single);
 document.querySelector('#leftNumber').textContent=single?'':bookPage+1;
 document.querySelector('#rightNumber').textContent=single?bookPage+1:(bookPage+1<bookPages.length?bookPage+2:'');
 document.querySelector('#readingProgress').textContent=`${Math.min(bookPage+step,bookPages.length)} / ${bookPages.length}쪽`;
 const links=document.querySelector('#chapterLinks')?.dataset||{};
 const atFirst=bookPage===0,atLast=bookPage+step>=bookPages.length;
 const previous=document.querySelector('#prevSpread'),next=document.querySelector('#nextSpread');
 previous.disabled=atFirst&&!links.previous;
 previous.innerHTML=atFirst&&links.previous?'❮ <span>이전 회차</span>':'❮ <span>이전 쪽</span>';
 next.disabled=atLast&&!links.next;
 next.innerHTML=atLast&&links.next?'<span>다음 회차</span> ❯':'<span>다음 쪽</span> ❯';
 previous.classList.toggle('reader-chapter-boundary',!!(atFirst&&links.previous));
 next.classList.toggle('reader-chapter-boundary',!!(atLast&&links.next));
 document.querySelectorAll('.reader-edge-prev').forEach(el=>el.disabled=atFirst&&!links.previous);
 document.querySelectorAll('.reader-edge-next').forEach(el=>el.disabled=atLast&&!links.next);
 const jump=document.getElementById('readerJump');if(jump){jump.max=String(Math.max(1,Math.ceil(bookPages.length/step)));jump.value=String(Math.floor(bookPage/step)+1);jump.disabled=bookPages.length<=step;}
 const bookmarkJump=document.querySelector('.reader-jump-bookmark');if(bookmarkJump){const saved=safeStorage.getItem('crg-bookmark:'+selected);bookmarkJump.disabled=saved===null;bookmarkJump.title=saved===null?'책갈피를 저장하면 이동할 수 있습니다':'저장한 책갈피로 이동';}
 const pct=Math.round(100*Math.min(bookPage+step,bookPages.length)/bookPages.length);
 const meter=document.querySelector('.reader-meter');if(meter)meter.setAttribute('aria-valuenow',String(pct));
 const fill=document.querySelector('#readerMeterFill');if(fill)fill.style.width=pct+'%';
 const mark=document.querySelector('.reader-mark-btn');if(mark){const value=safeStorage.getItem('crg-bookmark:'+selected);const current=String(bookPage)===value;mark.setAttribute('aria-pressed',String(current));mark.classList.toggle('is-marked',current);mark.innerHTML=current?'◆ <span>책갈피됨</span>':'♧ <span>책갈피</span>';}
 if(options.save!==false)savePage();
 if(docs.find(x=>x.path===selected)?.kind==='diary')requestAnimationFrame(startDiaryTyping);
}
function openBook(options={}){
 if(bookOpened)return;
 const resumeAt=savedPage(selected),savedAnchor=safeStorage.getItem(bookmarkAnchorKey(selected));
 bookOpened=true;const book=document.querySelector('#antiqueBook');book.classList.remove('closed');book.classList.add('opened');document.querySelector('#bookSpread').hidden=false;
 paginateBook({noSave:true});
 const anchorIndex=savedAnchor===null?-1:bookPages.findIndex(nodes=>nodes.some(n=>n.dataset.sourceIndex===savedAnchor));
 const resumePage=anchorIndex>=0?anchorIndex:resumeAt;
 bookPage=Math.max(0,Math.min(Math.floor(resumePage/pageStep())*pageStep(),Math.floor((bookPages.length-1)/pageStep())*pageStep()));
 showSpread();
 if(motionAllowed()&&!options.skipOpeningFx){
  book.classList.add('opening');const vision=document.querySelector('#chapterVision');vision.classList.add('visible');
  setTimeout(()=>{vision.classList.remove('visible');book.classList.remove('opening')},900);
 }
}

function flipSpread(dir){if(transitioning)return;const next=bookPage+dir*pageStep();if(next<0){const path=document.querySelector('#chapterLinks')?.dataset.previous;if(path)turnChapter(path);return}if(next>=bookPages.length){const path=document.querySelector('#chapterLinks')?.dataset.next;if(path)turnChapter(path);return}const book=document.querySelector('#antiqueBook');if(!motionAllowed()){bookPage=next;showSpread();return}transitioning=true;book.classList.add(dir>0?'flipping-next':'flipping-prev');setTimeout(()=>{bookPage=next;showSpread()},340);setTimeout(()=>{book.classList.remove('flipping-next','flipping-prev');transitioning=false},700)}
function turnChapter(path){if(transitioning)return;savePage();bookOpened=false;bookPage=0;bookPages=[];navigate('reader',path)}
function openIllustration(src,alt){const dialog=document.createElement('dialog');dialog.className='illustration-dialog';dialog.innerHTML=`<button class="close-illustration" aria-label="이미지 닫기">✕ 닫기</button><img src="${attr(src)}" alt="${attr(alt)}"><p>${esc(alt)}</p>`;document.body.append(dialog);dialog.addEventListener('click',e=>{if(e.target===dialog||e.target.closest('.close-illustration'))dialog.close()});dialog.addEventListener('close',()=>dialog.remove(),{once:true});dialog.showModal()}
function hydrateDocOutline(){
 const body=document.getElementById('docBody'),outline=document.getElementById('docOutline');if(!body||!outline)return;
 const headings=[...body.querySelectorAll('h1,h2,h3')].slice(0,50);
 if(!headings.length){outline.innerHTML='<p>이 문서는 별도 제목 구분 없이 구성되어 있습니다.</p>';return}
 headings.forEach((heading,i)=>{const id='doc-heading-'+i;heading.id=id;heading.style.scrollMarginTop='95px'});
 outline.innerHTML=headings.map((h,i)=>`<button type="button" data-doc-jump="${i}" class="doc-outline-link doc-outline-${h.tagName.toLowerCase()}">${esc(h.textContent.trim()||'항목 '+(i+1))}</button>`).join('');
}
let crgDiaryTypingSession=0;
function stopDiaryTyping(){crgDiaryTypingSession++;document.querySelectorAll('.crg-typing-overlay').forEach(el=>el.remove());document.querySelectorAll('[data-crg-typing]').forEach(el=>{el.style.removeProperty('color');el.removeAttribute('data-crg-typing')});}
function startDiaryTyping(){
 stopDiaryTyping();const d=docs.find(x=>x.path===selected);
 if(page!=='reader'||d?.kind!=='diary'||!motionAllowed())return;
 const region=mobileScrollReader()?document.querySelector('#parchmentContent'):document.querySelector('#bookSpread');
 if(!region)return;const paragraphs=[...region.querySelectorAll('.crg-emotion-diary .crg-emotion-body p')];
 const session=crgDiaryTypingSession;const todo=paragraphs.filter(x=>x.textContent.trim());
 let index=0;
 const run=()=>{
  if(session!==crgDiaryTypingSession||page!=='reader')return;
  if(index>=todo.length)return;
  const el=todo[index++],text=el.textContent;if(!text.trim()){run();return}
  el.dataset.crgTyping='true';el.style.color='transparent';el.style.position='relative';
  const overlay=document.createElement('span');overlay.className='crg-typing-overlay';overlay.setAttribute('aria-hidden','true');el.append(overlay);
  let pos=0;const tick=()=>{
   if(session!==crgDiaryTypingSession){el.style.removeProperty('color');overlay.remove();return}
   pos=Math.min(text.length,pos+Math.max(2,Math.ceil(text.length/55)));
   overlay.textContent=text.slice(0,pos)+(pos<text.length?'▏':'');
   if(pos>=text.length){el.style.removeProperty('color');el.removeAttribute('data-crg-typing');overlay.remove();run();}
   else setTimeout(tick,36);
  };tick();
 };run();
}
function render(){stopDiaryTyping();document.body.dataset.scene=page;
 document.body.dataset.worldFocus=page==='world'?worldAtlasFocus:'overview';let out=status==='loading'&&page==='home'?home():status==='loading'?section('콘텐츠 불러오는 중','content.json을 확인하고 있습니다',[]):status==='error'&&page==='reader'?section('원고 동기화 미완료','NOVEL 원고가 아직 연결되지 않아 본문을 표시할 수 없습니다.',[]):page==='home'?home():page==='design'?designGallery():page==='novel'?novel():page==='diaries'?diaryIndex():page==='characters'?characterAtlas():page==='character-profile'?characterProfile():page==='relationships'?relationExplorer():page==='costumes'?characterGallery():page==='world'?world():page==='canon'?canonManuscript():page==='history'?historyPage():page==='reader'?reader():home();if(status==='error'&&page!=='home'&&page!=='reader')out='<div class="crg-sync-notice" role="status">NOVEL 동기화 미완료 — 실제 원고·정본은 표시하지 않습니다. 메뉴 및 화면 구성만 확인할 수 있습니다.</div>'+out;main.innerHTML=out;if(page==='reader')hydrateDocOutline();document.body.classList.toggle('reading-mode',page==='reader'&&['novel','diary'].includes(docs.find(x=>x.path===selected)?.kind));if(page==='reader'&&mobileScrollReader()&&['novel','diary'].includes(docs.find(x=>x.path===selected)?.kind))requestAnimationFrame(()=>{initMobileParchment();startDiaryTyping()});else if(page==='reader'&&bookOpened)requestAnimationFrame(()=>paginateBook());document.querySelectorAll('.nav button').forEach(b=>{const active=b.dataset.go===page;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})}
// The same library volume grows from its original position and opens into the REAL reader.
// This is a temporary decorative transition: manuscript HTML is rendered by reader().
let libraryEntryActive=false;
function animateLibraryToReader(path){
 if(libraryEntryActive||page!=='novel')return;
 const record=docs.find(d=>d.kind==='novel'&&d.path===path);
 if(!record)return;
 const finish=()=>{navigate('reader',path);if(!mobileScrollReader())openBook({skipOpeningFx:true});};
 if(!motionAllowed()){finish();return;}
 const original=document.querySelector('.cinema-reference-cover');
 const box=original?.getBoundingClientRect();
 if(!box||box.width<25||box.height<25){finish();return;}
 libraryEntryActive=true;
 const overlay=document.createElement('div');overlay.className='library-entry-transition';overlay.setAttribute('aria-hidden','true');
 overlay.innerHTML=`<div class="library-entry-volume" style="--from-x:${box.left}px;--from-y:${box.top}px;--from-w:${box.width}px;--from-h:${box.height}px"><div class="library-entry-paper"><div class="library-entry-page library-entry-page-left"></div><div class="library-entry-page library-entry-page-right"></div></div><div class="library-entry-cover"><img src="${attr(original.currentSrc||original.src)}" alt=""></div></div>`;
 document.body.append(overlay);
 const cleanup=()=>{overlay.remove();libraryEntryActive=false;document.querySelector('#main')?.focus({preventScroll:true});};
 requestAnimationFrame(()=>requestAnimationFrame(()=>overlay.classList.add('is-enlarging')));
 setTimeout(()=>{
  try{finish();overlay.classList.add('is-opening');}
  catch(error){cleanup();throw error;}
 },440);
 setTimeout(()=>overlay.classList.add('is-finishing'),1050);
 setTimeout(cleanup,1450);
}
function navigate(p,doc){
 savePage();
 const previousPage=page;
 if((page==='world'||page==='canon')&&page!==p)
   archiveScrollPosition[page]=Math.max(0,window.scrollY||0);
 const restoreIndexPosition=(p==='world'||p==='canon')&&(previousPage==='reader'||(previousPage==='canon'&&p==='world'));
 if(p==='reader'&&page!=='reader') documentReturnPage=safeReturnPage(page);
 if(p==='canon'&&page!=='canon'&&page!=='reader') canonReturnPage=safeReturnPage(page,'home');
 page=p;if(doc!==undefined){if(selected!==doc){bookOpened=false;bookPage=0;bookPages=[]}selected=doc}else{selected='';bookOpened=false;bookPage=0;bookPages=[]}try{history.pushState({page,selected,activeCharacter,documentReturnPage,canonReturnPage},'',`#${encodeURIComponent(page)}${selected&&page==='reader'?'?doc='+encodeURIComponent(selected):''}${page==='character-profile'?'?character='+encodeURIComponent(activeCharacter):''}`)}catch(err){if(err?.name!=='SecurityError')throw err}render();closeMobileMenu();window.scrollTo(0,0);
 if(page!==previousPage && page!=='reader' && previousPage!=='reader' && motionAllowed()){
  main.classList.remove('crg-v27-page-enter');
  void main.offsetWidth;
  main.classList.add('crg-v27-page-enter');
 }else main.classList.remove('crg-v27-page-enter');
 if(restoreIndexPosition)requestAnimationFrame(()=>{
   const max=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
   window.scrollTo({top:Math.min(max,archiveScrollPosition[p]||0),behavior:'instant'});
 });
}
// Update only search results, not the focused input: Korean IME composition stays intact.
document.addEventListener('input',e=>{
 if(e.target.id!=='character-search')return;
 characterQuery=e.target.value;
 const q=characterQuery.trim().toLocaleLowerCase('ko');
 const all=characterDocs();
 const filtered=all.filter(d=>(d.title+' '+d.path+' '+d.body).toLocaleLowerCase('ko').includes(q));
 const atlas=document.querySelector('.atlas-page');
 if(!atlas)return;
 const fragment=document.createElement('div');fragment.innerHTML=characterAtlas();
 const replacement=fragment.querySelector('.atlas-grid');
 const current=atlas.querySelector('.atlas-grid');
 if(current&&replacement)current.replaceWith(replacement);
 const oldNotice=atlas.querySelector('.atlas-search-empty');if(oldNotice)oldNotice.remove();
 if(all.length&&!filtered.length){
  const notice=document.createElement('div');notice.className='notice atlas-search-empty';notice.textContent='검색 결과가 없습니다.';
  (atlas.querySelector('.atlas-grid')||atlas.querySelector('.atlas-toolbar')).after(notice);
 }
 const counter=atlas.querySelector('.atlas-toolbar [aria-live]');if(counter)counter.textContent=`${filtered.length} / ${all.length} 문서`;
});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.readerDrawer){const panel=document.querySelector('#readerChapterDrawer');if(!panel)return;const open=b.dataset.readerDrawer==='open';panel.hidden=!open;document.querySelectorAll('[data-reader-drawer="open"]').forEach(el=>el.setAttribute('aria-expanded',String(open)));if(open){const settings=document.querySelector('#readerPreferences');if(settings)settings.hidden=true;document.querySelectorAll('[data-reader-settings="toggle"]').forEach(el=>el.setAttribute('aria-expanded','false'));}if(open)panel.querySelector('.reader-drawer-item.is-current')?.scrollIntoView({block:'nearest'});}else if(b.dataset.readerChapter){turnChapter(b.dataset.readerChapter);}});
document.addEventListener('click',e=>{const b=e.target.closest('button[data-reader-settings]');if(!b)return;const panel=document.querySelector('#readerPreferences');if(!panel)return;const action=b.dataset.readerSettings;if(action==='reset'){savePage();readerSize=16;readerSpacing=2;readerTheme='paper';safeStorage.removeItem('crg-reader-size');safeStorage.removeItem('crg-reader-spacing');safeStorage.removeItem('crg-reader-theme');render();return;}const open=action==='toggle'?panel.hidden:false;panel.hidden=!open;document.querySelectorAll('[data-reader-settings="toggle"]').forEach(el=>el.setAttribute('aria-expanded',String(open)));if(open){const drawer=document.querySelector('#readerChapterDrawer');if(drawer)drawer.hidden=true;document.querySelectorAll('[data-reader-drawer="open"]').forEach(el=>el.setAttribute('aria-expanded','false'));}if(open)panel.querySelector('input')?.focus();else document.querySelector('[data-reader-settings="toggle"]')?.focus();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const settings=document.querySelector('#readerPreferences');if(settings&&!settings.hidden){settings.hidden=true;document.querySelector('[data-reader-settings="toggle"]')?.setAttribute('aria-expanded','false');document.querySelector('[data-reader-settings="toggle"]')?.focus();}const panel=document.querySelector('#readerChapterDrawer');if(panel&&!panel.hidden){panel.hidden=true;document.querySelector('[data-reader-drawer="open"]')?.setAttribute('aria-expanded','false');document.querySelector('[data-reader-drawer="open"]')?.focus();}}});
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;if(b.dataset.worldShowRecords!==undefined){worldTab='factions';worldQuery='';worldFaction=(factions.find(f=>f[3]===worldAtlasFocus)||[])[0]||'all';render();document.getElementById('world-records')?.scrollIntoView({behavior:'auto',block:'start'});return}else if(b.dataset.worldReset!==undefined){worldQuery='';const input=document.getElementById('world-search');if(input)input.value='';const holder=document.querySelector('.world-record-results');if(holder)holder.innerHTML=worldRecordCards();input?.focus();return}else if(b.dataset.returnDoc!==undefined){navigate(safeReturnPage(documentReturnPage));return}else if(b.dataset.canonBack!==undefined){navigate(safeReturnPage(canonReturnPage,'home'));return}else if(b.dataset.canonGroup){canonGroup=b.dataset.canonGroup;render();const button=[...document.querySelectorAll('[data-canon-group]')].find(x=>x.dataset.canonGroup===canonGroup);button?.focus();return}else if(b.dataset.canonReset!==undefined){canonGroup='all';canonQuery='';render();document.getElementById('canon-search')?.focus();return}else if(b.dataset.docJump!==undefined){document.getElementById('doc-heading-'+b.dataset.docJump)?.scrollIntoView({behavior:'auto',block:'start'});return}else if(b.dataset.docTop!==undefined){window.scrollTo({top:0,behavior:'auto'});return}else if(b.dataset.worldJump!==undefined){document.getElementById('world-records')?.scrollIntoView({behavior:'auto',block:'start'});return}else if(b.dataset.atlasFocus){worldAtlasFocus=b.dataset.atlasFocus;worldFaction=worldAtlasFocus==='overview'||worldAtlasFocus==='academy'?'all':(factions.find(f=>f[3]===worldAtlasFocus)||[])[0]||'all';worldTab='factions';render()}else if(b.dataset.worldTab){worldTab=b.dataset.worldTab;worldQuery='';worldFaction='all';render()}else if(b.dataset.worldFaction){worldFaction=b.dataset.worldFaction;render()}else if(b.dataset.mappingChoose){if(compareAsset(b.dataset.mappingChoose)){mappingCandidate=b.dataset.mappingChoose;render();document.querySelector('.mapping-workbench')?.scrollIntoView({behavior:'smooth',block:'start'})}}else if(b.dataset.mappingReset!==undefined){mappingCandidate='';mappingPerson='';mappingType='stand';mappingLabel='';render()}else if(b.dataset.mappingCopy!==undefined){const value=mappingPreview();if(value){if(navigator.clipboard?.writeText)navigator.clipboard.writeText(value).then(()=>{b.textContent='복사됨 ✓'}).catch(()=>{b.textContent='복사 실패'});else b.textContent='복사 미지원'}}else if(b.dataset.compareAdd){const u=b.dataset.compareAdd;if(compareAsset(u)){if(assetCompare.includes(u))assetCompare=assetCompare.filter(x=>x!==u);else assetCompare=[...assetCompare.slice(-1),u];render()}}else if(b.dataset.compareRemove){assetCompare=assetCompare.filter(u=>u!==b.dataset.compareRemove);render()}else if(b.dataset.compareClear!==undefined){assetCompare=[];render()}else if(b.dataset.copyAsset){const val=b.dataset.copyAsset;if(navigator.clipboard?.writeText){navigator.clipboard.writeText(val).then(()=>{b.textContent='복사됨 ✓';}).catch(()=>{b.textContent=val;})}else{b.textContent=val}}else if(b.dataset.assetToggle!==undefined){assetExpanded=!assetExpanded;render()}else if(b.dataset.designFilter){designFilter=b.dataset.designFilter;render();document.querySelector(`[data-design-filter="${designFilter}"]`)?.focus();return}else if(b.dataset.design)openDesign(b.dataset.design);else if(b.dataset.character){activeCharacter=b.dataset.character;navigate('character-profile')}else if(b.dataset.galleryFilter){galleryFilter=b.dataset.galleryFilter;render()}else if(b.dataset.galleryPerson){galleryFocus=b.dataset.galleryPerson;galleryFilter='all';navigate('costumes')}else if(b.dataset.relationFocus){relationshipFocus=b.dataset.relationFocus;render()}else if(b.dataset.readerBookmark!==undefined){
 if(page==='reader'&&mobileScrollReader()){
  const markKey=mobileBookmarkKey(selected);
  if(b.dataset.readerBookmark==='jump'){const saved=readParchmentValue(markKey);if(saved!==null)setParchmentRatio(saved)}
  else {const current=parchmentRatio(),marked=readParchmentValue(markKey);if(marked!==null&&Math.abs(marked-current)<.005)safeStorage.removeItem(markKey);else safeStorage.setItem(markKey,String(current));}
  updateParchmentProgress();return;
 }
 const key='crg-bookmark:'+selected;
 if(b.dataset.readerBookmark==='jump'){
  const saved=safeStorage.getItem(key);if(saved===null)return;
  if(!bookOpened)openBook();
  const target=Math.max(0,Math.min(Number(saved)||0,Math.max(0,bookPages.length-1)));
  bookPage=Math.floor(target/pageStep())*pageStep();showSpread();
 }else if(bookOpened){
  if(safeStorage.getItem(key)===String(bookPage))safeStorage.removeItem(key);
  else safeStorage.setItem(key,String(bookPage));showSpread({save:false});
 }else openBook();
 }else if(b.dataset.diarySkip!==undefined){stopDiaryTyping();return}else if(b.dataset.libraryOpen!==undefined)animateLibraryToReader(b.dataset.libraryOpen);else if(b.dataset.openBook!==undefined)openBook();else if(b.dataset.spread)flipSpread(b.dataset.spread==='next'?1:-1);else if(b.dataset.librarySelect){libraryFocus=b.dataset.librarySelect;render()}else if(b.dataset.doc!==undefined)page==='reader'?turnChapter(b.dataset.doc):navigate('reader',b.dataset.doc);else if(b.dataset.go)navigate(b.dataset.go);else if(b.dataset.part){tab=b.dataset.part;libraryFocus='';render()}else if(b.dataset.theme){savePage();readerTheme=readerTheme==='paper'?'dark':'paper';safeStorage.setItem('crg-reader-theme',readerTheme);render()}else if(b.dataset.restart!==undefined){if(mobileScrollReader()){safeStorage.removeItem(mobileScrollKey(selected));setParchmentRatio(0);return}try{safeStorage.removeItem(bookmarkKey(selected));safeStorage.removeItem(bookmarkAnchorKey(selected))}catch{}bookPage=0;if(bookOpened)showSpread()}else if(b.dataset.motion){motionEnabled=!motionEnabled;safeStorage.setItem('crg-motion',motionEnabled?'on':'off');crg28SyncPreferences();b.textContent='효과 '+(motionEnabled?'ON':'OFF');b.setAttribute('aria-pressed',String(motionEnabled))}else if(b.dataset.zoom){openIllustration(b.dataset.zoom,b.dataset.alt||'삽화')}});
document.addEventListener('click',e=>{const btn=e.target.closest('button');if(!btn||page!=='reader'||!mobileScrollReader())return;if(btn.dataset.scrollTop!==undefined){document.getElementById('parchmentViewport')?.scrollTo({top:0,behavior:'auto'});return}if(btn.dataset.scrollChapter!==undefined){turnChapter(btn.dataset.scrollChapter);return}});
document.addEventListener('scroll',e=>{if(e.target.id!=='parchmentViewport'||restoringParchment||page!=='reader')return;cancelAnimationFrame(parchmentScrollFrame);parchmentScrollFrame=requestAnimationFrame(()=>{updateParchmentProgress();saveMobileReadingPosition()})},true);
document.addEventListener('change',e=>{
 if(e.target.id==='readerJump'){
  if(!bookOpened)return;
  bookPage=Math.min(Math.max(0,(Number(e.target.value)-1)*pageStep()),Math.floor((bookPages.length-1)/pageStep())*pageStep());showSpread();return;
 }
 if(e.target.id==='mapping-person'){mappingPerson=e.target.value;render()}else if(e.target.id==='mapping-type'){mappingType=e.target.value;render()}else if(e.target.id==='gallery-person'){galleryFocus=e.target.value;galleryFilter='all';render()}else if(e.target.id==='asset-type'){assetType=e.target.value;render()}else if(e.target.id==='asset-sort'){assetSort=e.target.value;render()}});
document.addEventListener('input',e=>{if(e.target.id==='fontSize'||e.target.id==='readerFontSetting'){readerSize=Number(e.target.value);safeStorage.setItem('crg-reader-size',String(readerSize));document.querySelectorAll('#fontSize,#readerFontSetting').forEach(x=>{x.value=readerSize});const out=document.querySelector('#readerFontValue');if(out)out.textContent=readerSize+'px';document.querySelector('.immersive-reader')?.style.setProperty('--reader-size',readerSize+'px');if(bookOpened&&!mobileScrollReader())requestAnimationFrame(paginateBook)}if(e.target.id==='lineSpacing'){readerSpacing=Number(e.target.value)/10;safeStorage.setItem('crg-reader-spacing',String(readerSpacing));document.querySelector('.immersive-reader')?.style.setProperty('--reader-spacing',readerSpacing);const out=document.querySelector('#readerSpacingValue');if(out)out.textContent=readerSpacing.toFixed(1);if(bookOpened&&!mobileScrollReader())requestAnimationFrame(paginateBook)}});
let resizeFrame=0;window.addEventListener('resize',()=>{crg28SyncPreferences();if(bookOpened&&!mobileScrollReader()){cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(paginateBook)}});document.addEventListener('load',e=>{if(bookOpened&&!mobileScrollReader()&&e.target.matches?.('.leaf-content img'))paginateBook()},true);document.addEventListener('keydown',e=>{if(page!=='reader'||!bookOpened||mobileScrollReader()||e.target.closest('input,textarea,dialog'))return;if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();flipSpread(1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();flipSpread(-1)}else if(e.key==='Home'){e.preventDefault();bookPage=0;showSpread()}else if(e.key==='End'){e.preventDefault();bookPage=Math.floor((bookPages.length-1)/pageStep())*pageStep();showSpread()}});let readerTouchX=null,readerTouchY=null;document.addEventListener('touchstart',e=>{if(page!=='reader'||!bookOpened||mobileScrollReader()||!e.target.closest('#bookSpread'))return;readerTouchX=e.touches[0].clientX;readerTouchY=e.touches[0].clientY},{passive:true});document.addEventListener('touchend',e=>{if(readerTouchX===null||page!=='reader'||!bookOpened)return;const dx=e.changedTouches[0].clientX-readerTouchX,dy=e.changedTouches[0].clientY-readerTouchY;readerTouchX=null;readerTouchY=null;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5)flipSpread(dx<0?1:-1)},{passive:true});let lastReaderLayoutMobile=mobileScrollReader();window.addEventListener('resize',()=>{const current=mobileScrollReader();if(current!==lastReaderLayoutMobile){lastReaderLayoutMobile=current;if(page==='reader'&&['novel','diary'].includes(docs.find(d=>d.path===selected)?.kind)){savePage();render()}}});
window.addEventListener('popstate',e=>{readHash();documentReturnPage=safeReturnPage(e.state?.documentReturnPage);canonReturnPage=safeReturnPage(e.state?.canonReturnPage,'home');render()});
function readHash(){let hash=decodeURIComponent(location.hash.slice(1));let split=hash.indexOf('?doc=');page=split>=0?hash.slice(0,split):hash||'home';selected=split>=0?hash.slice(split+5):'';if(page==='character-profile'){activeCharacter=hash.split('?character=')[1]||'';try{activeCharacter=decodeURIComponent(activeCharacter)}catch{}}}
readHash();render();
function updateCurrentNav(){document.querySelectorAll('#primaryNav [data-go]').forEach(b=>{if(b.dataset.go===page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})}
const routeObserver=new MutationObserver(updateCurrentNav);routeObserver.observe(main,{childList:true});updateCurrentNav();
(window.__CRG_PREVIEW_DATA__?Promise.resolve(window.__CRG_PREVIEW_DATA__):fetch('./content.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('HTTP '+r.status);return r.json()})).then(data=>{if(!Array.isArray(data.items))throw Error('Invalid manifest');if((data.source==='demo-preview'||data.revision==='SAMPLE-CONTENT-NOT-SYNCED')&&!window.__CRG_PREVIEW_DATA__)throw Error('Demo content prohibited in production');if(data.syncStatus==='failed'||data.syncStatus==='not_synced'||data.revision==='SYNC_FAILED'||data.revision==='NOT_SYNCED'||!data.items.some(d=>d.kind==='novel'))throw Error('NOVEL content was not synchronized: '+(data.message||data.revision));docs=data.items.filter(d=>d&&typeof d.path==='string'&&typeof d.body==='string'&&['novel','diary','canon'].includes(d.kind));sourceRevision=data.revision||'';publishedAssets=Array.isArray(data.assets)?data.assets:[];contentAudit=data.audit||null;status='ready';render()}).catch(err=>{console.error('Novel Archive content load failed',err);status='error';render()});

fetch("./character-images.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("portrait manifest missing");return r.json()}).then(m=>{if(m&&m.schemaVersion===1&&m.portraits&&typeof m.portraits==="object"){portraitManifest=m.portraits;galleryManifest=m.galleries&&typeof m.galleries==='object'?m.galleries:{};if(status==="ready")render()}}).catch(()=>{});

document.addEventListener('input',e=>{if(e.target.id==='canon-search'){
 canonQuery=e.target.value;
 const holder=document.querySelector('.canon-catalog-results');if(holder)holder.innerHTML=canonExplorerResults();
 return;
}if(e.target.id==='world-search'){worldQuery=e.target.value;const holder=document.querySelector('.world-record-results');if(holder)holder.innerHTML=worldRecordCards();return}if(e.target.id==='mapping-label'){mappingLabel=e.target.value;const pre=document.querySelector('.mapping-result pre');if(pre)pre.textContent=mappingPreview()||'공개 이미지와 인물을 선택하면 매핑 초안이 표시됩니다.';return}if(e.target.id==='asset-search'){const pos=e.target.selectionStart;assetQuery=e.target.value;render();const input=document.getElementById('asset-search');if(input){input.focus();input.setSelectionRange(pos,pos)}}});

// v0.9.0: accessible mobile navigation without altering route or document data.
function closeMobileMenu(){const top=document.querySelector('.top'),toggle=document.querySelector('#menuToggle');top?.classList.remove('menu-open');toggle?.setAttribute('aria-expanded','false');if(toggle){toggle.textContent='☰ 메뉴';toggle.setAttribute('aria-label','전체 메뉴 열기')}}
document.querySelector('#menuToggle')?.addEventListener('click',()=>{const top=document.querySelector('.top'),toggle=document.querySelector('#menuToggle');const open=top.classList.toggle('menu-open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'✕ 닫기':'☰ 메뉴';toggle.setAttribute('aria-label',open?'전체 메뉴 닫기':'전체 메뉴 열기')});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.top.menu-open')){closeMobileMenu();document.querySelector('#menuToggle')?.focus()}});
document.addEventListener('click',e=>{if(document.querySelector('.top.menu-open')&&!e.target.closest('.top'))closeMobileMenu()});
window.addEventListener('resize',()=>{if(window.innerWidth>1100)closeMobileMenu()});

// Progressive enhancement: static home links work without JavaScript but use in-app routes when enabled.
document.addEventListener('click',e=>{const a=e.target.closest('a[data-go]');if(!a||!returnableSections.has(a.dataset.go))return;e.preventDefault();navigate(a.dataset.go)});
