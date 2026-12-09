#!/usr/bin/env python3
"""Generate no-JS route fallback from *actual app.js-rendered* page markup.
QA only: HTML of each route is captured from the same live JavaScript renderer,
then buttons become anchors for non-script file viewers.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import re,json,html
BASE=Path(__file__).resolve().parent.parent
PREVIEW=BASE/'publishing/all-pages-preview.html'
html_source=PREVIEW.read_text(encoding='utf8')
marker='<!-- CRG_RENDERED_NOJS_FALLBACK_INSERTION -->'
assert marker in html_source
routes=['home','novel','diaries','characters','relationships','costumes','world','canon','history','design']
labels={'home':'홈','novel':'소설','diaries':'소윤의 일기','characters':'캐릭터 설정','relationships':'관계·감정','costumes':'의상·일러스트','world':'세계관·무학','canon':'통합 설정집','history':'개정 기록','design':'디자인 시안','reader':'원고 읽기','character-profile':'인물 상세','document':'설정 문서'}
views={}
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-background-networking'])
 page=b.new_page(viewport={'width':1440,'height':900})
 page.set_content(html_source,wait_until='domcontentloaded',timeout=120000)
 page.wait_for_function('document.body.dataset.scene==="home" && document.querySelector(".home-target-routes")',timeout=30000)
 for route in routes:
  if route!='home':
   (page.locator('[data-go="diaries"]').first if route=='diaries' else page.locator(f'.nav button[data-go="{route}"]')).click(timeout=15000)
   page.wait_for_function('(route)=>document.body.dataset.scene===route',arg=route,timeout=15000)
  views[route]=page.locator('#main').inner_html()
 # first accessible novel and character profile from the same source renderer
 page.locator('.nav button[data-go="novel"]').click(timeout=10000)
 doc=page.locator('#main [data-library-open]').first
 if doc.count():
  doc.click(timeout=15000);page.wait_for_timeout(950)
  views['reader']=page.locator('#main').inner_html()
 page.locator('.nav button[data-go="characters"]').click(timeout=15000)
 ch=page.locator('#main [data-character]').first
 if ch.count():
  ch.click(timeout=15000);page.wait_for_timeout(200)
  views['character-profile']=page.locator('#main').inner_html()
 page.locator('.nav button[data-go="canon"]').click(timeout=15000)
 doc=page.locator('#main [data-doc]').first
 if doc.count():
  doc.click(timeout=15000);page.wait_for_timeout(200)
  views['document']=page.locator('#main').inner_html()
 b.close()

def linkify(markup):
 # Preserve app-generated content; map actions to static anchor routes.
 def buttons(m):
  attrs,body=m.group(1),m.group(2)
  match=re.search(r'data-go="([^"]+)"',attrs)
  if match and match.group(1) in labels:
   return '<a class="crg-preview-static-action" href="#'+match.group(1)+'">'+body+'</a>'
  if 'data-character=' in attrs: return '<a class="crg-preview-static-action" href="#character-profile">'+body+'</a>'
  if 'data-library-open=' in attrs: return '<a class="crg-preview-static-action" href="#reader">'+body+'</a>'
  if 'data-doc=' in attrs: return '<a class="crg-preview-static-action" href="#'+('reader' if 'chapter-' in attrs or 'diary-' in attrs or 'novel' in attrs else 'document')+'">'+body+'</a>'
  if 'data-canon-back' in attrs or 'data-return-doc' in attrs: return '<a class="crg-preview-static-action" href="#canon">'+body+'</a>'
  if 'data-reader-back' in attrs or 'data-back-to-novel' in attrs: return '<a class="crg-preview-static-action" href="#novel">'+body+'</a>'
  # buttons with JS-only actions show content but do not pretend functionality
  return '<span class="crg-preview-inert" aria-label="스크립트 지원 브라우저에서 작동">'+body+'</span>'
 markup=re.sub(r'<button\b([^>]*)>(.*?)</button>',buttons,markup,flags=re.S|re.I)
 return markup

nav=''.join(f'<a href="#{key}">{labels[key]}</a>' for key in routes)
sections=''.join(f'<section class="crg-rendered-nojs-page" id="{key}" data-route="{key}" aria-label="{labels[key]}"><div class="crg-static-view-label">{labels[key]} · 동일 앱 렌더링 검수</div>{linkify(markup)}</section>' for key,markup in views.items())
css='''<style>
@media all{
 html:has(.crg-rendered-nojs-pages){scroll-behavior:auto!important}
 body:has(.crg-rendered-nojs-pages) #main{display:none!important}
 body:has(.crg-rendered-nojs-pages) .nav,body:has(.crg-rendered-nojs-pages) .menu-toggle,body:has(.crg-rendered-nojs-pages) .crg-nojs-menu,body:has(.crg-rendered-nojs-pages) .offline-app-notice{display:none!important}
 .top #menuToggle{display:none!important}
 .crg-rendered-nojs-page{scroll-margin-top:120px}
 .crg-rendered-nojs-nav{position:sticky;top:var(--header-height,60px);z-index:8;display:flex;flex-wrap:nowrap;gap:5px;overflow-x:auto;white-space:nowrap;padding:7px 10px;background:#091524;box-shadow:0 2px 9px #0009}
 .crg-rendered-nojs-nav a,.crg-preview-static-action{display:inline-flex;align-items:center;justify-content:center;margin:2px;padding:8px 11px;border:1px solid #b48a55;background:#152438;color:#f6d7a4;text-decoration:none;font-size:12px;line-height:1.5}
 .crg-rendered-nojs-pages .crg-rendered-nojs-page{display:none!important}
 .crg-rendered-nojs-pages .crg-rendered-nojs-page:first-child{display:block!important}
 .crg-rendered-nojs-pages .crg-rendered-nojs-page:target{display:block!important}
 body:has(.crg-rendered-nojs-page:target) .crg-rendered-nojs-pages .crg-rendered-nojs-page:first-child:not(:target){display:none!important}
 .crg-preview-inert{color:#ad9b88}
 .crg-static-view-label{text-align:center;padding:9px;background:#253347;color:#ebbf83;border-bottom:1px solid #ab8355;font-size:12px}
 .crg-nojs-preview-note{margin:0;padding:6px 13px;text-align:center;background:#392719;color:#ffdda3;font-size:11px;line-height:1.4}
}
</style>'''
fragment='<noscript>'+css+'<div class="crg-rendered-nojs-pages-wrapper"><p class="crg-nojs-preview-note">전체 화면 동일 소스 검수본 · JavaScript가 꺼져 있어 저장된 실제 앱 화면을 표시합니다. v5.193 ZIP에 포함된 확정 원고 스냅샷을 동일 앱 화면에서 확인합니다. GitHub Pages 배포 여부는 별도 검증입니다.</p><nav class="crg-rendered-nojs-nav" aria-label="전체 메뉴 (스크립트 미사용)">'+nav+'</nav><div class="crg-rendered-nojs-pages">'+sections+'</div></div></noscript>'
html_source=html_source.replace(marker,fragment)
PREVIEW.write_text(html_source,encoding='utf8')
(BASE/'publishing/rendered-route-inventory.json').write_text(json.dumps({'routes':list(views),'engine':'Same app.js render() DOM capture; no additional UI implementation','preview_bytes':PREVIEW.stat().st_size},ensure_ascii=False,indent=2))
print('Captured same-code noJS fallback routes:',list(views),'size',PREVIEW.stat().st_size)
