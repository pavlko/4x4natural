import asyncio,json,io,sys,base64
from comun import V, ARGS, url, toma, SALIDA
from playwright.async_api import async_playwright
from PIL import Image
def foto_chaja():
  # la foto del jugador para la ficha: un recorte de la toma de la cámara apuntando a los chajáes
  im=Image.open(SALIDA/'pc'/'R05.png').convert('RGB');w,h=im.size
  c=im.crop((int(w*.3),int(h*.15),int(w*.7),int(h*.55))).resize((480,360));b=io.BytesIO();c.save(b,'JPEG',quality=80)
  return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
def png(c):
  b=io.BytesIO();Image.new('RGB',(500,375),c).save(b,'PNG');return b.getvalue()
IM={'a':png((200,120,60)),'b':png((60,140,90)),'c':png((70,90,180))}
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch(args=ARGS)
    for k in (sys.argv[1:] or list(V)):
      ctx=await b.new_context(**V[k]);await ctx.route('https://img.test/**',lambda r:r.fulfill(status=200,content_type='image/png',body=IM.get(r.request.url.split('/')[3],IM['a'])))
      pg=await ctx.new_page();e=[];pg.on('pageerror',lambda x:e.append(str(x)))
      await pg.goto(url());await pg.wait_for_timeout(5000)
      await pg.evaluate("SAVE.introD=1;SAVE.openNb='campo';SAVE.nbTip0=1;document.getElementById('go').click()");await pg.wait_for_timeout(2500)
      await pg.evaluate("window.__IMG="+json.dumps(foto_chaja()))
      await pg.evaluate("""document.querySelectorAll('.toast,.nbTip').forEach(x=>x.remove());
        
        SAVE.found.chaja={img:window.__IMG,where:'La laguna'};VIEW_NB='campo';toggleBook(true);renderBook();applyNbView();goTab('aves')""")
      await pg.wait_for_timeout(1500)
      await pg.evaluate("document.querySelector('#cards_aves .card[data-id=chaja]').scrollIntoView()");await pg.wait_for_timeout(300)
      await pg.click('#cards_aves .card[data-id=chaja] h3');await pg.wait_for_timeout(1500)
      await pg.screenshot(path=toma(k,'RF'))
      print(k,await pg.evaluate("document.getElementById('fichaG').classList.contains('show')"),e[:2]);await ctx.close()
    await b.close()
asyncio.run(m())
