from playwright.sync_api import sync_playwright
from pathlib import Path
import json,time,sys
u="file:///mnt/data/work_v09623/Portfolio/novel/cheonryugwan/publishing/all-pages-preview.html"
report={"screenshots":[],"errors":[],"checks":{}}
with sync_playwright() as p:
  b=p.chromium.launch(headless=True,executable_path="/usr/bin/chromium",args=["--no-sandbox","--disable-dev-shm-usage","--disable-gpu"])
  for name,w,h in [("pc",1440,900),("mobile",390,844)]:
    page=b.new_page(viewport={"width":w,"height":h},is_mobile=name=="mobile",device_scale_factor=1)
    page.on("pageerror",lambda e: report["errors"].append(str(e)))
    page.set_content(Path("/mnt/data/work_v09623/Portfolio/novel/cheonryugwan/publishing/all-pages-preview.html").read_text(encoding="utf-8"),wait_until="domcontentloaded",timeout=65000)
    page.wait_for_timeout(1300)
    result={}
    result["home"]=page.locator(".premium-home-v09612").count()
    result["horiz_overflow_home"]=page.evaluate("document.documentElement.scrollWidth - innerWidth")
    result["header_home"]=page.locator(".top").bounding_box()
    # Navigate to novel via app button
    a=page.locator('.home-target-route-novel').first
    if a.count():a.click(timeout=10000)
    page.wait_for_timeout(350)
    result["novel"]=page.locator(".cinema-library").count()
    result["novel_overflow"]=page.evaluate("document.documentElement.scrollWidth - innerWidth")
    opener=page.locator('.cinema-read-button')
    result["opener"]=opener.count()
    if opener.count() and opener.is_enabled():
       opener.click(timeout=10000)
       page.wait_for_timeout(1100)
       result["reader"]=page.locator(".immersive-reader").count()
       result["book_spread"]=page.locator(".book-spread").count()
       result["parchment"]=page.locator("#parchmentViewport").count()
       result["header_reader"]=page.locator(".top").bounding_box()
       result["reader_overflow"]=page.evaluate("document.documentElement.scrollWidth - innerWidth")
       result["body_class"]=page.locator("body").get_attribute("class")
       if name=="mobile" and result["parchment"]:
         result["scroll_before"]=page.locator('#parchmentViewport').evaluate("(el)=>({scrollTop:el.scrollTop,scrollHeight:el.scrollHeight,clientHeight:el.clientHeight})")
         page.locator('#parchmentViewport').evaluate("(el)=>el.scrollTop=240")
         page.wait_for_timeout(350)
         result["scroll_after"]=page.locator('#parchmentViewport').evaluate("(el)=>({scrollTop:el.scrollTop,scrollHeight:el.scrollHeight,clientHeight:el.clientHeight})")
       if name=="pc":
         result["leaf_visibility"]={x:page.locator(x).evaluate("(el)=>({display:getComputedStyle(el).display,w:Math.round(el.getBoundingClientRect().width)})") for x in [".left-leaf",".right-leaf"]}
       page.screenshot(path=f"/mnt/data/CHEONRYUGWAN_v09623_READER_{name}.png")
       report["screenshots"].append(f"/mnt/data/CHEONRYUGWAN_v09623_READER_{name}.png")
    report["checks"][name]=result
    page.close()
  b.close()
print(json.dumps(report,ensure_ascii=False))
