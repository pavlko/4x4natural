"""Arma el documento de los cuadernos desde las capturas de cuadernos_capturar.py.
Uso: python cuadernos_doc.py  (escribe diseño/secuencias/Safari Gaucho - cuadernos (sierra.N).html).
Las pantallas de desplazamiento casi iguales a la anterior se sacan. Si existe cambios-cuadernos.html al lado,
va como recuadro de cambios."""
from PIL import Image, ImageChops, ImageStat
import html,json,os
from comun import CUADERNOS, RAIZ, AQUI
from doc_comun import enc, CSS, VAR
VER=json.load(open(RAIZ/'src'/'sierra'/'edicion.json'))['version']
D=str(RAIZ/'diseño'/'secuencias')+'/'
# ---------- cuadernos
dirs={m:str(CUADERNOS/m) for m in ('pc','phone','land')}
M={m:json.load(open(d+'/man.json')) for m,d in dirs.items()}
def casi_igual(a,b):
    A=Image.open(a).convert('L').resize((160,100));B=Image.open(b).convert('L').resize((160,100))
    return ImageStat.Stat(ImageChops.difference(A,B)).mean[0]<3.0
order=[];secs={};quit=0
for bid,bname,t,tn,k,fn in M['pc']:
    if bid not in secs:secs[bid]=[bname,[]];order.append(bid)
    if t not in [x[0] for x in secs[bid][1]]:secs[bid][1].append([t,tn])
def shots(m,bid,t):
    global quit
    fs=[fn for b,_,tt,_,k,fn in M[m] if b==bid and tt==t];out=[]
    for f in fs:
        if out and casi_igual(os.path.join(dirs[m],out[-1]),os.path.join(dirs[m],f)):quit+=1;continue
        out.append(f)
    return out
nav=''.join(f'<a href="#{b}">{html.escape(secs[b][0])}</a>' for b in order)
body='';cnt={m:0 for m in dirs}
for b in order:
    body+=f'<section id="{b}"><h2>{html.escape(secs[b][0])}</h2>'
    for t,tn in secs[b][1]:
        cols=[]
        for m,w,cap in VAR:
            fs=shots(m,b,t);cnt[m]+=len(fs)
            ims=''.join(f'<img loading="lazy" alt="{html.escape(tn)}, {cap}" src="{enc(os.path.join(dirs[m],f),w)}">' for f in fs)
            cols.append(f'<div><div class="{"ph" if m=="phone" else "col"}">{ims}</div><div class="cap">{cap}</div></div>')
        body+=f'<h4>{html.escape(tn)}</h4><div class="row">{"".join(cols)}</div>'
    body+='</section>'
CAMB2=(AQUI/'cambios-cuadernos.html').read_text(encoding='utf-8') if (AQUI/'cambios-cuadernos.html').exists() else ''
doc=f'<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Safari Gaucho · cuadernos ({VER})</title><style>{CSS}</style></head><body><header><div class="w"><h1>Cuadernos con todo descubierto</h1><p>Safari Gaucho {VER}, jugador «Juana», con todos los bichos, lugares, hallazgos, logros, fotos especiales, peces y microorganismos, y el mapa entero descubierto. Las fotos de bichos y lugares las saqué por código para que las tarjetas no queden vacías; los peces quedan sin foto porque se sacan bajo el agua. Se ve la barra del modo desarrollo porque desbloquear todo pasa por ese modo, y por eso también aparecen los libros en desarrollo. Las listas largas muestran hasta cinco pantallas. En cada pestaña: computadora, celular vertical y celular horizontal.</p></div></header><nav>{nav}</nav><main class="w">{CAMB2}{body}</main></body></html>'
os.makedirs(D,exist_ok=True);open(D+f'Safari Gaucho - cuadernos ({VER}).html','w',encoding='utf-8').write(doc);print('cuadernos',len(doc)//1024,'KB',cnt,'sacadas',quit)
