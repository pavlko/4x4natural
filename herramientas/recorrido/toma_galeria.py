import asyncio
from comun import V, ARGS, url, toma
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=ARGS)
    for k,o in V.items():
      pg=await b.new_page(**o);e=[];pg.on('pageerror',lambda x:e.append(str(x)))
      await pg.goto(url());await pg.wait_for_timeout(5000)
      await pg.evaluate("SAVE.introD=1;document.getElementById('go').click()");await pg.wait_for_timeout(2000)
      await pg.evaluate("devToggle();window.loop=()=>{};document.querySelectorAll('.toast,.nbTip,#party').forEach(x=>x.remove());document.querySelector('#devGal').click()")
      await pg.wait_for_timeout(15000);await pg.screenshot(path=toma(k,'R34'))
      print(k,await pg.evaluate("document.querySelectorAll('#gallery .gcard').length"),e[:2]);await pg.close()
    await b.close()
asyncio.run(m())
