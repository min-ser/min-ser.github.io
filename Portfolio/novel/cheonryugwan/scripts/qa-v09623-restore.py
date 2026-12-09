from playwright.sync_api import sync_playwright
from pathlib import Path
import json
source=Path(__file__).resolve().parent.parent/'publishing/all-pages-preview.html'
out={}
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for label,w,h in [('pc',1440,900),('mobile',390,844)]:
  page=b.new_page(viewport={'width':w,'height':h},is_mobile=label=='mobile')
  page.set_content(source.read_text(encoding='utf8'),wait_until='domcontentloaded',timeout=75000)
  page.locator('.home-target-route-novel').click()
  page.locator('.cinema-read-button').click()
  page.wait_for_timeout(1300)
  result={}
  if label=='pc':
   page.locator('#nextSpread').click()
   page.wait_for_timeout(800)
   result['after_turn']=page.locator('#readingProgress').inner_text()
  else:
   page.locator('#parchmentViewport').evaluate('(e)=>e.scrollTop=340')
   page.wait_for_timeout(270)
   result['before_leave']=page.locator('#parchmentViewport').evaluate('(e)=>e.scrollTop')
  page.locator('.reader-return').click(timeout=15000)
  page.wait_for_timeout(260)
  result['back_novel']=page.locator('.cinema-library').count()
  page.locator('.cinema-read-button').click(timeout=15000)
  page.wait_for_timeout(1400)
  if label=='pc':result['restored']=page.locator('#readingProgress').inner_text()
  else:result['restored']=page.locator('#parchmentViewport').evaluate('(e)=>e.scrollTop')
  out[label]=result
  page.close()
 b.close()
print(json.dumps(out,ensure_ascii=False))
