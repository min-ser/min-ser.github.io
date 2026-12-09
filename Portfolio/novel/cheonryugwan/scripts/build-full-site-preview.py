#!/usr/bin/env python3
"""Build the full-screen publishing preview from the REAL source index, CSS, JS.
The only preview-only inputs are self-contained media encodings and public demo data.
Do not edit display markup or invent a second site implementation.
"""
from pathlib import Path
from PIL import Image
from io import BytesIO
from html import escape
from urllib.parse import unquote
import re, json, base64, mimetypes, hashlib

BASE=Path(__file__).resolve().parent.parent
INDEX=BASE/'index.html'; CSS=BASE/'static/assets'; OUT=BASE/'publishing/all-pages-preview.html'
ASSET_CACHE={}

def data_asset(filename):
    file=(CSS/filename).resolve()
    if not file.is_relative_to(CSS.resolve()) or not file.is_file():
        return None
    key=str(file)
    if key in ASSET_CACHE:return ASSET_CACHE[key]
    data=file.read_bytes(); mime=mimetypes.guess_type(file.name)[0] or 'application/octet-stream'
    # Lossily compress only the self-contained preview copy; real asset bytes remain untouched.
    if mime in ('image/png','image/jpeg') and len(data)>250_000:
        try:
            im=Image.open(BytesIO(data)).convert('RGB')
            if im.width>1500: im.thumbnail((1500,1500),Image.Resampling.LANCZOS)
            stream=BytesIO(); im.save(stream,'WEBP',quality=79,method=5)
            if stream.tell()<len(data):data=stream.getvalue();mime='image/webp'
        except Exception: pass
    out=f'data:{mime};base64,'+base64.b64encode(data).decode('ascii')
    ASSET_CACHE[key]=out
    return out

css_refs=set()
EMBEDDED={}
def var_name(rel):
    return '--crg-media-'+hashlib.sha1(rel.encode('utf8')).hexdigest()[:12]
def register_asset(rel):
    data=data_asset(rel)
    if data: EMBEDDED[rel]=data
    return data
def inline_css(file):
    text=file.read_text(encoding='utf8')
    def replace_url(m):
        path=m.group(2).strip()
        if path.startswith(('data:','http:','https:','#','var(')) or '${' in path:
            return m.group(0)
        target=(file.parent/path).resolve()
        if not target.is_relative_to(CSS.resolve()) or not target.exists():return m.group(0)
        src=target.relative_to(CSS.resolve()).as_posix(); data=register_asset(src)
        if not data:return m.group(0)
        css_refs.add(src)
        return f'var({var_name(src)})'
    return re.sub(r'''url\(\s*(['\"]?)(.*?)\1\s*\)''',replace_url,text,flags=re.I)

html=INDEX.read_text(encoding='utf8')
# We keep the original cascade order AND original JS body unchanged.
styles=[]
def replace_css(m):
    href=m.group(1); file=BASE/'static'/href
    if not file.is_file():return m.group(0)
    styles.append(href)
    return f'<style data-source-stylesheet="{escape(href,quote=True)}">\n{inline_css(file)}\n</style>'
html=re.sub(r'<link\s+rel="stylesheet"\s+href="([^"]+)"\s*/?>',replace_css,html)

# In no-JS mode, visible static home images must be self contained.
def replace_img(m):
    path=m.group(1)
    if path.startswith('assets/'):
        out=register_asset(path.removeprefix('assets/'))
        if out:return 'src="'+out+'"'
    return m.group(0)
html=re.sub(r'src="([^"]+)"',replace_img,html)
html=html.replace('publishing/all-pages-preview.html#','#')

# Asset map is media data only. Actual app.js uses its own render, navigation and reader code.
asset_names=[]
for p in sorted(CSS.rglob('*')):
    if p.is_file() and p.suffix.lower() in {'.png','.webp','.jpg','.jpeg','.svg','.gif'}:
        rel=p.relative_to(CSS).as_posix()
        # exclude unused decorative variants except originals in current source and target design refs
        if rel.startswith('design/') and rel.split('/')[-1] not in {'home-target.png','novel-library.png','reader-cover.png','reader-main.png','reader-controls.png','reader-blank.png','world-atlas.png'}:
            continue
        asset_names.append(rel)
asset_map={f'assets/{rel}': var_name(rel) for rel in asset_names if register_asset(rel)}
# One copy of each large image, shared by CSS and JS through CSS variables.
var_css=':root{'+''.join(f'{var_name(rel)}:url(\"{data}\");' for rel,data in EMBEDDED.items())+'}'
html=html.replace('<head>', '<head><style data-source-media-assets>'+var_css+'</style>',1)
# The preview must contain the SAME v5.193 synchronized source used by the web build.
fixture=json.loads((BASE/'static/content.json').read_text(encoding='utf8'))
assert fixture.get('audit',{}).get('academyChapters')==26 and fixture.get('audit',{}).get('diaries')==26
assert fixture.get('audit',{}).get('sourceVersion')=='v5.193' and fixture.get('syncStatus')!='failed'


script='''<script data-preview-bridge="media-and-fixture">
/* Self-contained media bridge, not a substitute UI renderer. */
window.__CRG_PREVIEW_DATA__=__FIXTURE__;
window.__CRG_PREVIEW_ONLY__=true; /* Verified real v5.193 local snapshot, not demo data. */
const __CRG_MEDIA__=__MEDIA__;
function __crgLoadMedia(node){
 if(node && node.nodeType===1){
  const check=el=>{const raw=el.getAttribute('src');if(raw && Object.prototype.hasOwnProperty.call(__CRG_MEDIA__,raw)){
   const v=__CRG_MEDIA__[raw],css=getComputedStyle(document.documentElement).getPropertyValue(v).trim();
   const m=css.match(/^url\([\"']?(.*?)[\"']?\)$/);
   if(m)el.setAttribute('src',m[1].replace(/[\"']$/,''));
  }};
  if(node.tagName==='IMG')check(node);
  node.querySelectorAll?.('img[src^="assets/"]').forEach(check);
 }
}
const __crgObserver=new MutationObserver(records=>{for(const item of records){
 if(item.type==='attributes'){__crgLoadMedia(item.target);continue;}
 for(const n of item.addedNodes)__crgLoadMedia(n);
}});
__crgObserver.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
document.addEventListener('DOMContentLoaded',()=>__crgLoadMedia(document.documentElement));
</script>'''
script=script.replace('__FIXTURE__',json.dumps(fixture,ensure_ascii=False,separators=(',',':')).replace('</','<\\/'))
script=script.replace('__MEDIA__',json.dumps(asset_map,ensure_ascii=False,separators=(',',':')))
actual_js=(BASE/'app.js').read_text(encoding='utf8')
script+='\n<script data-source-script="app.js">\n'+actual_js.replace('</script','<\\/script')+'\n</script>'
html=re.sub(r'<script src="app\.js" defer></script>',lambda m:script,html)
html=html.replace('v0.9.60.28</title>','v0.9.60.28 · v5.193 최신 원고 동일 코드 검수</title>')
html=html.replace('<main id="main"', '<main data-preview-build="same-app-js" id="main"')
# Generated fallback fragment populated from actual same-app rendered HTML, not a separate template.
# Build-stage QA injects this fragment after measuring actual app DOM.
marker='<!-- CRG_RENDERED_NOJS_FALLBACK_INSERTION -->'
html=html.replace('</main><noscript>', '</main>'+marker+'<noscript>',1)
OUT.write_text(html,encoding='utf8')
manifest={'version':'0.9.60.28','source':'index.html + static/assets/*.css + app.js','hashes':{'app.js':hashlib.sha256((BASE/'app.js').read_bytes()).hexdigest(),'index.html':hashlib.sha256(INDEX.read_bytes()).hexdigest()},'styleSources':styles,'mediaCount':len(asset_map),'outputBytes':OUT.stat().st_size,'sourceItems':len(fixture.get('items',[])),'sourceVersion':'v5.193','sourceKind':'approved-manuscript' }
(BASE/'publishing/preview-source-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf8')
print(json.dumps({'output':str(OUT),'bytes':OUT.stat().st_size,'css':len(styles),'media':len(asset_map),'realSourceItems':len(fixture.get('items',[]))},ensure_ascii=False))
