#!/usr/bin/env python3
"""v0.9.60.28 local, repeatable Chromium-only QA.
No claim of physical iPhone Safari / iOS file-viewer coverage or GitHub Pages deployment.
The self-contained preview uses exactly index.html + CSS + app.js and a demo fixture.
"""
import asyncio,json,statistics,math,time
from pathlib import Path
from playwright.async_api import async_playwright

ROOT=Path(__file__).resolve().parent.parent
PREVIEW=ROOT/'publishing/all-pages-preview.html'
OUT=ROOT/'docs/screenshots/v09628'
OUT.mkdir(parents=True,exist_ok=True)
HTML=PREVIEW.read_text(encoding='utf8')
WIDTHS=[360,390,430,768,820,1024,1440,1672,1920,2560]
ROUTES=['home','novel','characters','relationships','costumes','world','canon','history','design']
REPORT={'version':'0.9.60.28','scope':'Chromium headless / same-code preview / demo fixture, not operating NOVEL',
        'widths':WIDTHS,'routes':ROUTES,'checks':[],'errors':[],
        'notVerified':['physical iPhone Safari','ChatGPT iOS HTML viewer','physical low-end GPU/FPS','GitHub Actions/Pages','operating NOVEL synchronization']}
def record(name,ok,details=None):
 REPORT['checks'].append({'name':name,'pass':bool(ok),'details':details})
 if not ok: REPORT['errors'].append({'check':name,'details':details})

async def snapshot(page):
 return await page.evaluate("""() => {
  const h=document.querySelector('.shell>.top'),rect=h?.getBoundingClientRect();
  const anim=document.getAnimations().filter(a=>a.playState==='running');
  return {scene:document.body.dataset.scene,width:innerWidth,
    overflow:Math.max(0,document.documentElement.scrollWidth-document.documentElement.clientWidth),
    headerHeight:rect?.height,headerTop:rect?.top,
    runningAnimations:anim.length,motion:document.documentElement.dataset.crgMotion,
    performance:document.documentElement.dataset.crgPerformance};
 }""")

async def main():
 async with async_playwright() as pw:
  browser=await pw.chromium.launch(headless=True,executable_path='/usr/bin/chromium',
      args=['--no-sandbox','--disable-dev-shm-usage','--disable-background-networking'])
  page=await browser.new_page(viewport={'width':390,'height':844},device_scale_factor=1)
  pageerrors=[]
  page.on('pageerror',lambda e:pageerrors.append(str(e)))
  await page.set_content(HTML,wait_until='domcontentloaded',timeout=120000)
  await page.wait_for_function('document.body.dataset.scene==="home" && document.querySelector(".home-target-routes")',timeout=30000)
  routes_matrix=[]
  for width in WIDTHS:
   await page.set_viewport_size({'width':width,'height':844 if width<=820 else 900})
   for route in ROUTES:
    await page.evaluate("""route=>document.querySelector(`.nav button[data-go="${route}"]`).click()""",route)
    await page.wait_for_function('(route)=>document.body.dataset.scene===route',arg=route,timeout=10000)
    state=await snapshot(page)
    expected_header=64 if width>1100 else 60
    state['pass']=(state['overflow']==0 and abs(state['headerHeight']-expected_header)<.2 and abs(state['headerTop'])<.2)
    routes_matrix.append(state)
    if width in [390,1440] and route=='home':
     await page.screenshot(path=str(OUT/f'home_{width}_after.png'),animations='disabled')
  REPORT['routeMatrix']=routes_matrix
  record('10 widths × 9 routes: no horizontal overflow, stable header',all(r['pass'] for r in routes_matrix),
       {'tested':len(routes_matrix),'failed':[r for r in routes_matrix if not r['pass']][:8]})
  record('JS runtime pageerror=0',not pageerrors,pageerrors[:6])
  await page.set_viewport_size({'width':390,'height':844})
  await page.evaluate("""()=>document.querySelector('.nav button[data-go="home"]').click()""")
  await page.wait_for_function('document.body.dataset.scene==="home"')
  normal=await snapshot(page)
  record('standard mobile ambient animation reduction',normal['runningAnimations']<=16,normal)

  # Real touch-menu path, then keyboard focus and reader interaction.
  await page.locator('#menuToggle').click()
  menu_open=await page.locator('#menuToggle').get_attribute('aria-expanded')
  await page.locator('.nav button[data-go="novel"]').click()
  await page.wait_for_function('document.body.dataset.scene==="novel"')
  record('real mobile menu opens and navigates',menu_open=='true' and await page.locator('#menuToggle').get_attribute('aria-expanded')=='false',{'menuExpanded':menu_open})
  button=page.locator('#main [data-library-open]').first
  if await button.count():
   await button.click()
   await page.wait_for_function('document.body.dataset.scene==="reader"',timeout=15000)
   await page.wait_for_timeout(950)
   reader=await page.evaluate("""() => {
      const panel=document.querySelector('.parchment-scroll-viewport');
      if(panel)panel.scrollTop=220;
      return {exists:!!panel,height:panel?.clientHeight,scrollHeight:panel?.scrollHeight,
              scrollTop:panel?.scrollTop,hasBook:!!document.querySelector('.book-spread')};
   }""")
   record('mobile parchment scroll stays functional',bool(reader['exists'] and reader['scrollHeight']>reader['height'] and reader['scrollTop']>0),reader)
   # Motion setting can be changed via reader control without altering text/page structure.
   motion=page.locator('button[data-motion]').first
   if await motion.count():
    await motion.evaluate('(el)=>el.click()')
    await page.wait_for_timeout(900)
    after=await snapshot(page)
    after['animations']=await page.evaluate("""() => document.getAnimations().filter(a=>a.playState==='running').map(a=>({name:a.animationName||'',target:a.effect?.target?.className||a.effect?.target?.tagName}))""")
    record('reader motion OFF disables all site animations',after['motion']=='off' and after['runningAnimations']==0,after)
   else:record('reader motion toggle exists',False)
  else:record('reader data-library-open exists',False)
  # Re-enable default motion for next samples.
  await page.evaluate("""() => { const b=document.querySelector('button[data-motion]');if(b&&document.documentElement.dataset.crgMotion==='off')b.click()}""")
  # Check keyboard visible focus indicator while menu not obstructing.
  await page.keyboard.press('Tab')
  await page.evaluate("""() => document.querySelector('.menu-toggle').focus()""")
  focus=await page.locator('#menuToggle').evaluate("""el=>({outline:getComputedStyle(el).outlineStyle,width:getComputedStyle(el).outlineWidth})""")
  record('keyboard focus outline style implemented',focus['outline']!='none' and focus['width']!='0px',focus)

  # Desktop spread reading structure is independent of mobile CSS.
  await page.set_viewport_size({'width':1440,'height':900})
  await page.evaluate("""()=>document.querySelector('.nav button[data-go="novel"]').click()""")
  await page.wait_for_function('document.body.dataset.scene==="novel"')
  await page.locator('#main [data-library-open]').first.click()
  await page.wait_for_function('document.body.dataset.scene==="reader"',timeout=15000)
  await page.wait_for_timeout(900)
  spread=await page.evaluate("""()=>({left:getComputedStyle(document.querySelector('.left-leaf')).display,
    right:getComputedStyle(document.querySelector('.right-leaf')).display,
    h:document.querySelector('.shell>.top').getBoundingClientRect().height})""")
  record('desktop left/right 2-page reader intact',spread['left']!='none' and spread['right']!='none' and spread['h']==64,spread)

  # Physical-device characteristics are simulated for reproducible CSS/profile testing only.
  low=await browser.new_page(viewport={'width':390,'height':844})
  await low.evaluate("""()=>Object.defineProperty(navigator,'deviceMemory',{configurable:true,get:()=>2})""")
  await low.set_content(HTML,wait_until='domcontentloaded',timeout=120000)
  await low.wait_for_function('document.body.dataset.scene==="home"')
  lowstate=await snapshot(low)
  record('simulated 2GB low-power profile',lowstate['performance']=='low' and lowstate['runningAnimations']<normal['runningAnimations'],{'low':lowstate,'standard':normal})
  await low.close()

  rm=await browser.new_page(viewport={'width':390,'height':844},reduced_motion='reduce')
  await rm.set_content(HTML,wait_until='domcontentloaded',timeout=120000)
  await rm.wait_for_function('document.body.dataset.scene==="home"')
  rmstate=await snapshot(rm)
  record('OS reduced-motion stops decorative motion',rmstate['runningAnimations']==0,rmstate)
  await rm.close()

  nojs=await browser.new_page(viewport={'width':390,'height':844},java_script_enabled=False)
  await nojs.set_content(HTML,wait_until='domcontentloaded',timeout=120000)
  fallback=await nojs.locator('.crg-rendered-nojs-page').count()
  record('no-JS 12 same-renderer route snapshots',fallback==12,{'count':fallback})
  await nojs.close()
  await page.close()
  await browser.close()
 REPORT['summary']={'totalChecks':len(REPORT['checks']),'passed':sum(1 for c in REPORT['checks'] if c['pass']),
   'failed':sum(1 for c in REPORT['checks'] if not c['pass']),
   'matrixCount':len(routes_matrix)}
 (OUT/'qa_report.json').write_text(json.dumps(REPORT,ensure_ascii=False,indent=2),encoding='utf8')
 print(json.dumps(REPORT['summary'],ensure_ascii=False))
 print('FAILED:',json.dumps(REPORT['errors'],ensure_ascii=False)[:4000])
 if REPORT['summary']['failed']:raise SystemExit(2)
if __name__=='__main__':asyncio.run(main())
