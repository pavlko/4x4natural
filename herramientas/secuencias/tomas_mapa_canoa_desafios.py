import asyncio,sys
from comun import V, ARGS, url, toma
from playwright.async_api import async_playwright
CLR="window.CLR=(keep)=>{document.querySelectorAll('.toast,.nbTip').forEach(x=>{if(!(keep&&keep.test(x.textContent)))x.remove()});const a=document.getElementById('announce');if(a)a.classList.remove('show');};0"
async def poll(pg,cond,ms=60000):
  for i in range(ms//250):
    if await pg.evaluate(cond):return True
    await pg.wait_for_timeout(250)
  return False
async def fresh(b,o):
  pg=await b.new_page(**o);e=[];pg.on('pageerror',lambda x:e.append(str(x)))
  await pg.goto(url());await pg.wait_for_timeout(5000);await pg.evaluate(CLR)
  await pg.evaluate("SAVE.introD=1;SAVE.openNb='campo';SAVE.nbTip0=1;SAVE.mapOk=true;document.getElementById('go').click()");await pg.wait_for_timeout(2500)
  await pg.evaluate("CLR()");return pg,e
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=ARGS)
    for k,o in V.items():
      # mapa grande
      pg,e=await fresh(b,o)
      await pg.evaluate("for(const id of ['tero','carpincho','nandu']){SAVE.found[id]={img:'',where:'—'};}refreshTally();CLR();toggleMap(true)");await pg.wait_for_timeout(1500);await pg.evaluate("CLR()")
      await pg.screenshot(path=toma(k,'R11'));await pg.evaluate("toggleMap(false)");await pg.wait_for_timeout(400)
      # canoa escondida (con la pista) y botón, después subirse y esperar que entre al agua
      await pg.evaluate("""()=>{startWalk();CLR();let x,z;for(let r=34;r<39;r+=1){for(let k=0;k<24;k++){const an=k/24*6.28;x=CANOE.x+Math.sin(an)*r;z=CANOE.z+Math.cos(an)*r;if(H(x,z)>0.4&&!hitObs(x,z,1.2))break;}if(H(x,z)>0.4)break;}
        car.x=x;car.z=z;car.y=H(x,z);car.h=car.mh=Math.atan2(-(CANOE.x-x),-(CANOE.z-z));camPos.set(car.x+Math.sin(car.h)*5,car.y+3,car.z+Math.cos(car.h)*5);}""")
      for i in range(4):
        await pg.wait_for_timeout(500);await pg.evaluate("CLR(/canoa/)")
      # el cartel de la canoa dura 3,4 s: se vuelve a mostrar justo antes de la toma
      await pg.evaluate("document.querySelectorAll('.toast').forEach(t=>{if(/canoa/.test(t.textContent))t.remove()});toast('🛶 ¡Hay una canoa escondida entre los pastizales, en la orilla!','place')")
      await pg.wait_for_timeout(900)
      await pg.screenshot(path=toma(k,'R22a'));a_trail=await pg.evaluate("document.getElementById('trail').className")
      await pg.evaluate("CLR()")
      await pg.evaluate("""()=>{let best=null;for(let r=2;r<5&&!best;r+=0.5)for(let k=0;k<36;k++){const an=k/36*6.28,x=CANOE.x+Math.sin(an)*r,z=CANOE.z+Math.cos(an)*r;if(H(x,z)>0.15&&!hitObs(x,z,0.5)){best=[x,z];break;}}
        if(best){car.x=best[0];car.z=best[1];car.y=H(car.x,car.z);car.h=car.mh=Math.atan2(-(CANOE.x-car.x),-(CANOE.z-car.z));camPos.set(car.x+Math.sin(car.h)*5,car.y+3,car.z+Math.cos(car.h)*5);}}""")
      for i in range(5):
        await pg.wait_for_timeout(500);await pg.evaluate("CLR()")
      await pg.screenshot(path=toma(k,'R22b'))
      await pg.evaluate("enterCanoe()");await pg.wait_for_timeout(1000)
      await poll(pg,"CANOE.on&&!CANOE.launch",30000)
      await pg.evaluate("T.up=true");await pg.wait_for_timeout(2500);await pg.evaluate("T.up=false");await pg.wait_for_timeout(1500)
      await pg.evaluate("CLR(/Remá/)");await pg.screenshot(path=toma(k,'R22'))
      print(k,'canoa',await pg.evaluate("[CANOE.on,+H(CANOE.x,CANOE.z).toFixed(2)]"),'pista:',a_trail,e[:2]);await pg.close()
      # alero (noche), barrial y ñandú
      pg,e=await fresh(b,o)
      await pg.evaluate("CLR();aleroFound()");await pg.wait_for_timeout(7000);await pg.evaluate("CLR()")
      await pg.screenshot(path=toma(k,'R24'));await pg.evaluate("document.querySelector('#party').classList.remove('show')");await pg.wait_for_timeout(500)
      await pg.evaluate("""()=>{const [g0,g1]=MUDCH.gates,dx=g0[0]-g1[0],dz=g0[1]-g1[1],n=Math.hypot(dx,dz);car.x=g0[0]+dx/n*7;car.z=g0[1]+dz/n*7;car.y=H(car.x,car.z);car.h=car.mh=Math.atan2(dx/n,dz/n);car.v=0;camPos.set(car.x+Math.sin(car.h)*11,car.y+5,car.z+Math.cos(car.h)*11);}""")
      await poll(pg,"document.querySelector('#mudBan').classList.contains('show')",20000);await pg.wait_for_timeout(1500);await pg.evaluate("CLR()")
      await pg.screenshot(path=toma(k,'RB'));mb=await pg.evaluate("[document.querySelector('#mudBan').classList.contains('show'),getComputedStyle(document.getElementById('trail')).display]")
      await pg.evaluate("document.querySelector('#mudBan').click()");await pg.wait_for_timeout(400)
      await pg.evaluate("""()=>{const a=animals.find(a=>a.sp.id==='nandu');car.x=a.x+7;car.z=a.z+7;car.y=H(car.x,car.z);car.h=car.mh=Math.atan2(-(a.x-car.x),-(a.z-car.z));car.v=0;camPos.set(car.x+Math.sin(car.h)*11,car.y+5,car.z+Math.cos(car.h)*11);startRace(a);}""")
      await pg.wait_for_timeout(2500);await pg.evaluate("CLR(/ñandú/)")
      await pg.screenshot(path=toma(k,'RN'))
      print(k,'barro',mb,e[:2]);await pg.close()
    await b.close()
asyncio.run(m())
