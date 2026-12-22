"""Cuadernos con todo descubierto: desbloquea todo, saca fotos de bichos y lugares por código y recorre cada libro
y cada pestaña (con hasta cinco pantallas de desplazamiento). Uso: python cuadernos_capturar.py pc|phone|land
Guarda las capturas y man.json (la lista de tomas) en CUADERNOS/<pantalla>."""
import sys,json,os
from playwright.sync_api import sync_playwright
from comun import V, ARGS, url, CUADERNOS
mode=sys.argv[1];out=str(CUADERNOS/mode);os.makedirs(out,exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS)
    ctx=b.new_context(service_workers='block',**V[mode])
    pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(url(),wait_until='commit');pg.wait_for_timeout(9000)
    pg.evaluate("SAVE.introD=1;SAVE.openNb='campo';PROFS.list[0].name='Juana';saveProfs();document.getElementById('go').click()");pg.wait_for_timeout(2500)
    n=pg.evaluate("""()=>{unlockAll();let n=0;const v=new THREE.Vector3();
     for(const sp of GOAL.concat(SPECIES.filter(q=>q.secret))){const a=animals.find(q=>q.sp.id===sp.id);if(!a||!a.g)continue;a.g.visible=true;a.g.traverse(o=>o.layers&&o.layers.set(0));const s=Math.max(.3,sp.size||1),d=Math.max(2.4,s*3.2);let best=null;
      for(let k=0;k<12;k++){const an=k/12*6.283,x=a.x+Math.sin(an)*d,z=a.z+Math.cos(an)*d,y=Math.max(H(x,z)+.6,(a.y||H(a.x,a.z))+s*.5);const f=new THREE.Vector3(x,y,z),t=new THREE.Vector3(a.x,(a.y||0)+s*.45,a.z);if(!occluded(f,t)){best=[f,t];break;}if(!best)best=[f,t];}
      camera.position.copy(best[0]);camera.lookAt(best[1]);camera.updateMatrixWorld(true);renderer.render(scene,camera);SAVE.found[sp.id]=Object.assign(SAVE.found[sp.id]||{},{img:grabThumb()});n++;}
     for(const p of PLACES){const x=p.x+18,z=p.z+18;camera.position.set(x,Math.max(H(x,z),H(p.x,p.z))+9,z);camera.lookAt(p.x,H(p.x,p.z)+1,p.z);camera.updateMatrixWorld(true);renderer.render(scene,camera);SAVE.placePics[p.id]=grabThumb();}
     const c=document.createElement('canvas');c.width=512;c.height=96;const g=c.getContext('2d');g.fillStyle='#3f8a3a';g.beginPath();g.ellipse(256,60,90,26,0,0,7);g.fill();g.fillStyle='#c8302a';g.beginPath();g.arc(330,30,18,0,7);g.fill();g.strokeStyle='#2f6fc8';g.lineWidth=5;g.beginPath();g.moveTo(120,80);g.quadraticCurveTo(200,10,256,40);g.stroke();
     SAVE.custom=Object.assign(custom(),{diaryDraw:c.toDataURL()});SAVE.raceWins=1;SAVE.mudWin=1;SAVE.nest={img:(SAVE.found.tero||{}).img||''};for(const id of Object.keys(SPECIALS)){const f=SAVE.found[id];if(f)f.x2={img:f.img,label:'Foto especial'};}SAVE.medalSeen=MEDALS().map(m=>m.id);fogC.getContext('2d').clearRect(0,0,MM,MM);SAVE.cel=Object.assign(SAVE.cel||{},{bichos:1,lugares:1,peces:1,buceo:1,micro:1,migr:1,todo:1});save();refreshTally();return n;}""")
    print('photos',n);pg.wait_for_timeout(2500);pg.evaluate("document.querySelectorAll('#party').forEach(e=>e.classList.remove('show'));try{$('#partyOk').click()}catch(e){}");pg.wait_for_timeout(400)
    books=pg.evaluate("NBK.filter(n=>n.has()).map(n=>[n.id,n.name])")
    man=[]
    for bid,bname in books:
        tabs=pg.evaluate("id=>{VIEW_NB=id;if(!bookOpen)toggleBook(true);else renderBook();applyNbView();return [...document.querySelectorAll('#bookTabs button')].filter(b=>!b.hidden&&b.style.display!=='none').map(b=>[b.dataset.t,b.title||b.getAttribute('aria-label')||b.dataset.t]);}",bid)
        pg.wait_for_timeout(600)
        for t,tn in tabs:
            pg.evaluate("t=>{goTab(t);}",t);pg.wait_for_timeout(500)
            info=pg.evaluate("()=>{const p=document.querySelector('#book .pages');return [p.scrollHeight,p.clientHeight];}")
            k=0;pos=0
            while True:
                pg.evaluate("y=>{document.querySelector('#book .pages').scrollTop=y}",pos);pg.wait_for_timeout(250)
                fn=f'{bid}_{t}_{k}.png';pg.screenshot(path=f'{out}/{fn}');man.append([bid,bname,t,tn,k,fn])
                pos+=int(info[1]*.85);k+=1
                if pos>=info[0]-info[1]*.3 or k>=5: break
    json.dump(man,open(f'{out}/man.json','w'),ensure_ascii=False);print(len(man),'shots',errs[:3]);b.close()
