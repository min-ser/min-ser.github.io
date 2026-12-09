from playwright.sync_api import sync_playwright
from pathlib import Path
import json
source=Path(__file__).resolve().parent.parent/'publishing/all-pages-preview.html'
out={"screens":[],"errors":[]}
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for label,w in [('pc',1440),('mobile',390)]:
  page=b.new_page(viewport={'width':w,'height':844 if label=='mobile' else 900},is_mobile=label=='mobile')
  page.on('pageerror',lambda err:out['errors'].append(str(err)))
  page.set_content(source.read_text(encoding='utf8'),wait_until='domcontentloaded',timeout=75000)
  records=[]
  for route in ['home','novel','characters','relationships','costumes','world','canon','history','design']:
   if route!='home':
    if label=='mobile':
     menu=page.locator('#menuToggle')
     if menu.count() and not page.locator(f'.nav [data-go="{route}"]').first.is_visible():menu.click(timeout=10000)
    page.locator(f'.nav button[data-go="{route}"]').first.click(timeout=15000)
    page.wait_for_timeout(130)
   hdr=page.locator('.top').bounding_box()
   records.append({"route":route,"scene":page.locator('body').get_attribute('data-scene'),"header_y":hdr['y'] if hdr else None,"header_h":hdr['height'] if hdr else None,"horizontal_overflow":max(0,page.evaluate("document.documentElement.scrollWidth - innerWidth"))})
  out['screens'].append({"viewport":label,"routes":records})
  page.close()
 b.close()
print(json.dumps(out,ensure_ascii=False))
