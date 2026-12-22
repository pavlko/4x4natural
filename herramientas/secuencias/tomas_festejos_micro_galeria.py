import asyncio
from comun import V, ARGS, url, toma
from playwright.async_api import async_playwright
CLR="window.CLR=()=>{document.querySelectorAll('.toast,.nbTip').forEach(x=>x.remove());const a=document.getElementById('announce');if(a)a.classList.remove('show');const tr=document.getElementById('trail');if(tr)tr.className='';};0"
async def poll(pg,cond,ms=60000):
  for i in range(ms//250):
    if await pg.evaluate(cond):return True
    await pg.wait_for_timeout(250)
  return False
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=ARGS)
    for k,o in V.items():
      pg=await b.new_page(**o);e=[];pg.on('pageerror',lambda x:e.append(str(x)))
      await pg.goto(url());await pg.wait_for_timeout(5000);await pg.evaluate(CLR)
      await pg.evaluate("SAVE.introD=1;SAVE.openNb='campo';SAVE.nbTip0=1;document.getElementById('go').click()");await pg.wait_for_timeout(2500)
      await pg.evaluate("CLR();window._medal={k:'f',name:'Pava comiendo frutos de pindó'};celebrate('medal')");await pg.wait_for_timeout(7000);await pg.evaluate("CLR()")
      await pg.screenshot(path=toma(k,'R19b'));await pg.evaluate("document.querySelector('#party').classList.remove('show')");await pg.wait_for_timeout(500)
      await pg.evaluate("CLR();SAVE.found=Object.fromEntries(GOAL.map(s=>[s.id,{img:'',where:''}]));celebrate('bichos')");await pg.wait_for_timeout(7000);await pg.evaluate("CLR()")
      await pg.screenshot(path=toma(k,'R25'));await pg.evaluate("document.querySelector('#party').classList.remove('show')");await pg.wait_for_timeout(500)
      await pg.evaluate("CLR();SAVE.micro=true;openScope(MSITES[0])")
      await poll(pg,"SCOPE.t>0.35");await pg.evaluate("CLR()");await pg.screenshot(path=toma(k,'R21'));t1=await pg.evaluate("SCOPE.t")
      # (se congela la animación para la toma: sacar la captura tarda y la vista seguiría creciendo)
      await poll(pg,"SCOPE.t>2.9");await pg.evaluate("SCOPE.on=false;CLR()");await pg.screenshot(path=toma(k,'R21m'));await pg.evaluate("SCOPE.on=true;SCOPE.ult=0;scopeFrame()")
      await poll(pg,"SCOPE.t>4.6");await pg.evaluate("CLR()");await pg.screenshot(path=toma(k,'R21b'));t2=await pg.evaluate("SCOPE.t")
      await pg.evaluate("SCOPE.on=false;document.querySelector('#scope').classList.remove('show')");await pg.wait_for_timeout(500)
      await pg.evaluate("CLR();devToggle();document.querySelectorAll('#party').forEach(x=>x.classList.remove('show'));document.querySelector('#devGal').click()")
      await poll(pg,"document.querySelectorAll('#gallery .gcard').length>150",90000);await pg.wait_for_timeout(1000)
      await pg.evaluate("openViewer(GITEMS.findIndex(it=>it.id==='pava'))");await pg.wait_for_timeout(5000);await pg.evaluate("CLR()")
      await pg.screenshot(path=toma(k,'R35'))
      print(k,round(t1,2),round(t2,2),e[:2]);await pg.close()
    await b.close()
asyncio.run(m())
