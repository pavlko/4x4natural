"""La canoa: foto desde la canoa (R22c), junto a la orilla con 🚶 para bajarse (R22d), ya bajado en la orilla (R22e)
y de vuelta en la camioneta con 🚙 desde la canoa (R22f).  Uso: python tomas_canoa_foto_bajar.py [pc phone land]"""
import asyncio, sys
from playwright.async_api import async_playwright
from comun import V, ARGS, url, toma
CLR = "window.CLR=()=>{document.querySelectorAll('.toast,.nbTip').forEach(x=>x.remove());const a=document.getElementById('announce');if(a)a.classList.remove('show');};0"
async def poll(pg, cond, ms=30000):
    for i in range(ms // 250):
        if await pg.evaluate(cond): return True
        await pg.wait_for_timeout(250)
    return False
async def subir(pg):
    # caminando junto a la canoa y subirse; esperar a que entre al agua
    await pg.evaluate("""()=>{startWalk();CLR();let best=null;for(let r=2;r<5&&!best;r+=0.5)for(let k=0;k<36;k++){const an=k/36*6.28,x=CANOE.x+Math.sin(an)*r,z=CANOE.z+Math.cos(an)*r;if(H(x,z)>0.15&&!hitObs(x,z,0.5)){best=[x,z];break;}}
      if(best){car.x=best[0];car.z=best[1];car.y=H(car.x,car.z);car.h=car.mh=Math.atan2(-(CANOE.x-car.x),-(CANOE.z-car.z));camPos.set(car.x+Math.sin(car.h)*5,car.y+3,car.z+Math.cos(car.h)*5);}}""")
    await pg.wait_for_timeout(1500)
    await pg.evaluate("enterCanoe()"); await poll(pg, "CANOE.on&&!CANOE.launch")
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=ARGS)
        for k in (sys.argv[1:] or list(V)):
            pg = await b.new_page(**V[k]); e = []; pg.on('pageerror', lambda x: e.append(str(x)))
            await pg.goto(url()); await pg.wait_for_timeout(5000); await pg.evaluate(CLR)
            await pg.evaluate("SAVE.introD=1;SAVE.openNb='campo';SAVE.nbTip0=1;SAVE.mapOk=true;SAVE.canoaSubio=1;document.getElementById('go').click()"); await pg.wait_for_timeout(2500)
            await subir(pg)
            await pg.evaluate("T.up=true"); await pg.wait_for_timeout(2500); await pg.evaluate("T.up=false"); await pg.wait_for_timeout(1500)
            # foto desde la canoa
            await pg.evaluate("CLR();document.getElementById('bCam').click()"); await pg.wait_for_timeout(1800)
            await pg.evaluate("CLR()"); await pg.wait_for_timeout(300); await pg.screenshot(path=toma(k, 'R22c'))
            await pg.evaluate("togglePhoto(false)"); await pg.wait_for_timeout(800)
            # volver remando hasta tener orilla al lado (aparece 🚶)
            if not await pg.evaluate("!!canoeShore()"):
                await pg.evaluate("T.down=true"); await poll(pg, "!!canoeShore()", 15000); await pg.evaluate("T.down=false")
            await pg.wait_for_timeout(1200); await pg.evaluate("CLR()"); await pg.wait_for_timeout(300)
            await pg.screenshot(path=toma(k, 'R22d'))
            await pg.evaluate("document.getElementById('walkBtn').click()"); await pg.wait_for_timeout(2000)
            await pg.evaluate("CLR()"); await pg.wait_for_timeout(300); await pg.screenshot(path=toma(k, 'R22e'))
            r = await pg.evaluate("[CANOE.on,WALK.on]")
            # de nuevo a la canoa y 🚙 para volver a la camioneta
            await subir(pg); await pg.wait_for_timeout(800)
            await pg.evaluate("document.getElementById('carBtn').click()"); await pg.wait_for_timeout(2500)
            await pg.evaluate("CLR()"); await pg.wait_for_timeout(300); await pg.screenshot(path=toma(k, 'R22f'))
            print(k, 'bajó', r, 'camioneta', await pg.evaluate("[CANOE.on,WALK.on]"), e[:2]); await pg.close()
        await b.close()
asyncio.run(main())
