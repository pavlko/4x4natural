"""Buceando con la cabeza afuera del agua: aparece el botón para salir (🚶 o 🛶), alineado con los modos.
Uso: python toma_buceo_superficie.py [pc phone land]   → toma R15b"""
import asyncio, sys
from playwright.async_api import async_playwright
from comun import V, ARGS, url, toma
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=ARGS)
        for k in (sys.argv[1:] or list(V)):
            pg = await b.new_page(**V[k]); e = []; pg.on('pageerror', lambda x: e.append(str(x)))
            await pg.goto(url()); await pg.wait_for_timeout(5000)
            await pg.evaluate("SAVE.introD=1;SAVE.mapOk=true;SAVE.openNb='campo';SAVE.nbTip0=1;SAVE.mask=1;document.getElementById('go').click()"); await pg.wait_for_timeout(2500)
            await pg.evaluate("document.querySelectorAll('.toast,.nbTip').forEach(x=>x.remove());startDive(genDive(car.x,car.z))"); await pg.wait_for_timeout(2500)
            await pg.evaluate("window.__sup=setInterval(()=>{DIVE.pos.y=DIVE.wl-0.3},30)"); await pg.wait_for_timeout(2000)
            await pg.evaluate("document.querySelectorAll('.toast,.nbTip').forEach(x=>x.remove())"); await pg.wait_for_timeout(400)
            await pg.screenshot(path=toma(k, 'R15b'))
            print(k, await pg.evaluate("[document.body.classList.contains('headout'),Math.round(document.getElementById('backCar').getBoundingClientRect().left)]"), e[:2]); await pg.close()
        await b.close()
asyncio.run(main())
