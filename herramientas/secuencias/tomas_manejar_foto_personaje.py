import asyncio
from comun import V, ARGS, url, toma
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=ARGS)
    for k,o in V.items():
      pg=await b.new_page(**o);e=[];pg.on('pageerror',lambda x:e.append(str(x)))
      await pg.goto(url());await pg.wait_for_timeout(5000)
      await pg.evaluate("SAVE.introD=1;SAVE.openNb='campo';SAVE.nbTip0=1;SAVE.mapOk=true;document.getElementById('go').click()");await pg.wait_for_timeout(2500)
      await pg.evaluate("document.querySelectorAll('.toast,.nbTip').forEach(x=>x.remove());T.up=true");await pg.wait_for_timeout(2600)
      await pg.evaluate("document.querySelectorAll('.toast,.nbTip').forEach(x=>x.remove());const t=document.getElementById('trail');if(t)t.className=''");await pg.wait_for_timeout(300)
      await pg.screenshot(path=toma(k,'RM'));v=await pg.evaluate("+car.v.toFixed(1)")
      await pg.evaluate("T.up=false;car.v=0");await pg.wait_for_timeout(1200)
      await pg.evaluate("document.querySelectorAll('.toast,.nbTip').forEach(x=>x.remove());startWalk()");await pg.wait_for_timeout(1500)
      await pg.evaluate("document.querySelectorAll('.toast,.nbTip').forEach(x=>x.remove());document.getElementById('bCam').click()");await pg.wait_for_timeout(1800)
      await pg.evaluate("document.querySelectorAll('.toast,.nbTip').forEach(x=>x.remove());const t=document.getElementById('trail');if(t)t.className=''");await pg.wait_for_timeout(400)
      await pg.screenshot(path=toma(k,'R16b'));ph=await pg.evaluate("[photo,WALK.on]")
      await pg.evaluate("togglePhoto(false);document.getElementById('bMenu').click()");await pg.wait_for_timeout(1500)
      await pg.evaluate("document.getElementById('goCustom').click()");await pg.wait_for_timeout(2500)
      await pg.evaluate("document.querySelector('#custTabs [data-t=avatar]').click()");await pg.wait_for_timeout(2500)
      await pg.screenshot(path=toma(k,'R30p'))
      print(k,'vel',v,'foto',ph,e[:2]);await pg.close()
    await b.close()
asyncio.run(m())
