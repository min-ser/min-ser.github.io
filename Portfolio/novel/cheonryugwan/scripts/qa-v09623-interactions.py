from playwright.sync_api import sync_playwright
from pathlib import Path
import json
source=Path(__file__).resolve().parent.parent/'publishing/all-pages-preview.html'
result={"checks":{},"errors":[]}
with sync_playwright() as p:
 b=p.chromium.launch(headless=True,executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for name,w,h in [('pc',1440,900),('mobile',390,844)]:
  page=b.new_page(viewport={'width':w,'height':h},is_mobile=name=='mobile')
  page.on('pageerror',lambda err:result['errors'].append(str(err)))
  page.set_content(source.read_text(encoding='utf8'),wait_until='domcontentloaded',timeout=75000)
  page.locator('.home-target-route-novel').click(timeout=15000)
  page.locator('.cinema-read-button').click(timeout=15000)
  page.wait_for_timeout(1200)
  one={}
  one['reader_title']=page.locator('.reader-chapter-name').inner_text()
  one['reading_progress_before']=page.locator('#readingProgress').inner_text()
  one['bookmark_btn_exists']=page.locator('[data-reader-bookmark="toggle"]').count()==1
  if name=='pc':
   # Entire reader toolbar is visible; save bookmark, verify button state.
   page.locator('[data-reader-bookmark="toggle"]').click(timeout=15000)
   page.wait_for_timeout(100)
   one['bookmark_aria_pressed']=page.locator('[data-reader-bookmark="toggle"]').get_attribute('aria-pressed')
   one['bookmark_jump_enabled']=page.locator('[data-reader-bookmark="jump"]').is_enabled()
   one['page_prev_enabled']=page.locator('#prevSpread').is_enabled()
   one['page_next_enabled']=page.locator('#nextSpread').is_enabled()
   if one['page_next_enabled']:
     page.locator('#nextSpread').click(timeout=15000)
     page.wait_for_timeout(540)
   one['reading_progress_after']=page.locator('#readingProgress').inner_text()
   page.locator('.reader-top [data-reader-drawer="open"]').first.click(timeout=15000)
   one['chapter_drawer_open']=page.locator('#readerChapterDrawer').is_visible()
   page.locator('#readerChapterDrawer [data-reader-drawer="close"]').click(timeout=15000)
   one['chapter_drawer_closed']=not page.locator('#readerChapterDrawer').is_visible()
  else:
   pane=page.locator('#parchmentViewport')
   pane.evaluate("(node)=>node.scrollTop=240")
   page.wait_for_timeout(250)
   one['mobile_scroll_top']=pane.evaluate('(node)=>node.scrollTop')
   one['parchment_progress']=page.locator('#parchmentProgressText').inner_text()
   one['chapter_nav_controls']=page.locator('.parchment-chapter-navigation [data-scroll-chapter]').count()
   page.locator('.parchment-mobile-bottom [data-reader-settings="toggle"]').first.click(timeout=15000)
   one['preferences_open']=page.locator('#readerPreferences').is_visible()
   page.locator('#readerPreferences [data-reader-settings="close"]').click(timeout=15000)
   one['preferences_closed']=not page.locator('#readerPreferences').is_visible()
   # chapter transition via drawer, avoiding dependence on fixture ordering
   page.locator('.parchment-mobile-bottom [data-reader-drawer="open"]').first.click(timeout=15000)
   one['chapter_drawer_open']=page.locator('#readerChapterDrawer').is_visible()
   one['drawer_items']=page.locator('#readerChapterDrawer [data-reader-chapter]').count()
   if one['drawer_items']>1:
     page.locator('#readerChapterDrawer [data-reader-chapter]').last.click(timeout=15000)
     page.wait_for_timeout(600)
     one['next_chapter_title']=page.locator('.reader-chapter-name').inner_text()
  result['checks'][name]=one
  page.close()
 b.close()
print(json.dumps(result,ensure_ascii=False))
