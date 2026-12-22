"""Arma el documento del recorrido (un .html con todas las tomas en las tres pantallas) desde las capturas.
Uso: python armar_doc.py   (lee SALIDA/pc, SALIDA/phone, SALIDA/land; escribe en diseño/secuencias/)
Si existe cambios.html al lado de este script, va como recuadro «Cambios respecto de la versión anterior»."""
from PIL import Image
import base64,io,html,json,os
from comun import SALIDA, RAIZ, AQUI
VER=json.load(open(RAIZ/'src'/'sierra'/'edicion.json'))['version']
D=str(RAIZ/'diseño'/'secuencias')+'/'
def enc(p,w):
    im=Image.open(p).convert('RGB');h=int(im.height*w/im.width);im=im.resize((w,h),Image.LANCZOS);b=io.BytesIO();im.save(b,'JPEG',quality=72);return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
CSS="""*{box-sizing:border-box}body{margin:0;background:#efe6d2;color:#2a2219;font:16px/1.45 Georgia,serif}.w{max-width:1500px;margin:0 auto;padding:0 18px}header{background:#23402F;color:#F3EBDD;padding:20px 0 16px}header h1{margin:0 0 6px;font:700 30px 'Barlow Condensed',Arial,sans-serif}header p{margin:4px 0;max-width:1000px}
.indice{background:#f7f0df;border:1px solid #d8c6a0;border-radius:8px;padding:10px 16px;margin:16px 0}.indice h2{font:700 19px Arial,sans-serif;margin:4px 0}.indice{columns:4;column-gap:22px}.indice h2{column-span:all}.grp{break-inside:avoid;margin:0 0 10px}.grp h3{font:700 15px Arial,sans-serif;color:#7a4a26;margin:6px 0 2px}.grp ul{margin:0;padding:0;list-style:none}.indice li{break-inside:avoid;margin:2px 0}.indice a{color:#23402F;font:15px Arial,sans-serif;text-decoration:none}.indice a:hover{text-decoration:underline}@media(max-width:900px){.indice{columns:2}}.cambios{background:#f7f0df;border:1px solid #d8c6a0;border-radius:8px;padding:10px 16px;margin:16px 0}.cambios h2{font:700 19px Arial,sans-serif;margin:4px 0}.cambios ul{margin:4px 0 6px 18px;padding:0}
article{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.6fr) minmax(0,.6fr) minmax(0,1.5fr);gap:14px;align-items:start;border-top:1px solid #d8c6a0;padding:16px 0}
article h3{margin:2px 0 4px;font:700 20px Arial,sans-serif}.n{display:inline-block;background:#F28C28;color:#1f160e;border-radius:12px;padding:0 9px;font:700 14px Arial,sans-serif}.acc{font:700 14px Arial,sans-serif;color:#7a4a26;margin:6px 0 2px}.nota{font:italic 13px Arial,sans-serif;color:#6b5a44}
img{width:100%;border-radius:6px;box-shadow:0 2px 8px rgba(0,0,0,.25);display:block}figure{margin:0}figcaption,.cap{color:#6b5a44;font:600 13px Arial,sans-serif;margin-top:4px}.igual{font:13px Arial,sans-serif;color:#6b5a44;border:1px dashed #b8a37a;border-radius:6px;padding:10px}
nav{position:sticky;top:0;background:#2a2219;padding:8px 18px;z-index:5;display:flex;flex-wrap:wrap;gap:6px}nav a{color:#F3EBDD;font:600 14px Arial,sans-serif;text-decoration:none;border:1px solid #7a6a50;border-radius:12px;padding:2px 10px}
section h2{font:700 26px Arial,sans-serif;margin:22px 0 4px}h4{font:700 17px Arial,sans-serif;margin:16px 0 6px}.row{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,.9fr) minmax(0,1.5fr);gap:14px;align-items:start}.col{display:flex;flex-direction:column;gap:8px}.ph{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px}
@media(max-width:900px){article,.row{grid-template-columns:1fr}}"""
VAR=[('pc',1024,'Computadora 1024×600'),('phone',390,'Celular vertical 390×844'),('land',844,'Celular horizontal 844×390')]
R=[
('R01','Abrió el juego.','Pantalla de inicio','Título, el jugador en una sola línea (👤 Jugador ▾, 🎨 y ⚙), el cuaderno de campo y Explorar.',''),
('R02','Tocó Explorar.','El cuaderno de campo','El cuaderno sale de la caja de la camioneta y se abre: qué anota (lugares, hallazgos, fotos) y que va arriba, a mano.',''),
('R03','Tocó Cerrar.','La Libreta de fauna','El cuaderno ya está en la fila de arriba. Se presenta la libreta del naturalista, con «¡A buscar bichos!».',''),
('RM','Arrancó a manejar.','Manejando','La camioneta andando: volante y pedales en el celular (en la compu, el teclado); abajo el cuentakilómetros con 4H, Recargar, Sonido y Seguir, y encima 📷 y 🚶.','Acelerador apretado por código.'),
('R16','Frenó y tocó 🚶.','Caminando','El explorador a pie, sin cuentakilómetros: abajo a la izquierda Sonido y Seguir, y encima 📷, 🚙 y 🐢. En el celular vertical el minimapa pasa abajo a la izquierda.',''),
('R04','Manejó hacia unos chajáes.','La primera pista','Recién ahora aparecen pistas: «Algo que no conocés, muy cerca…», con flecha de dirección.','La camioneta se ubicó por código cerca de los chajáes.'),
('R05','Volvió a la camioneta, frenó y tocó 📷.','La cámara manejando','Encuadre con zoom y el botón FOTO.',''),
('R16b','Caminando, tocó 📷.','Foto caminando','La cámara a pie, con otros controles que en la camioneta: el botón FOTO, el zoom y el botón para salir de la foto.',''),
('R06','Tocó FOTO.','¡Bicho nuevo!','El chajá entra a la Libreta de fauna, con su foto y los botones «Ver en la libreta» y «Compartir foto».',''),
('R07','Tocó «Ver en la libreta».','En la Libreta de fauna','Se abre en la pestaña del chajá; los que faltan dicen «Sin descubrir» y dan su pista.',''),
('RF','Tocó la tarjeta del chajá en la libreta.','Ficha grande','La especie se agranda: tu foto, la ficha y los links, y abajo las fotos reales elegidas para esa especie (con su autor). Se cierra con ✕ o tocando afuera.','La foto del jugador se puso por código. Todavía no hay fotos reales elegidas, por eso no aparecen: se eligen con herramientas/fotos-reales.html.'),
('R08','Tocó el cuaderno de campo en la fila de arriba.','Mi cuaderno de campo','Portada: «Mis libretas» con sus contadores, y lo de este cuaderno: lugares, hallazgos, logros, fotos especiales y el diario.',''),
('R09','Cerró el libro y tocó otro de la fila de arriba.','Cambiar de libro','El globo dice qué pistas da el libro que quedó abierto.',''),
('R10','Fotografió el tercer bicho.','El mapa del naturalista','Con tres bichos aparece el minimapa abajo a la derecha.','El segundo y el tercer bicho se marcaron por código.'),
('R11','Tocó el minimapa.','El mapa grande','Lo que falta recorrer está oscuro y con el borde difuminado; abajo explica cómo se desbloquea el teletransporte.',''),
('R12','Llegó a la tapera del ombú.','Lugar descubierto','Cartel del lugar nuevo, que se anota en el cuaderno de campo.','Traslado por código.'),
('RB','Manejó hasta la entrada del barrial.','Baqueano del barro','Aparecen las banderas y el cartel «Baqueano del barro: entrá entre las banderas · 4L». Se cierra tocándolo, y mientras está no hay pista encima.','Traslado por código.'),
('RN','Se acercó al ñandú.','Carrera con el ñandú','«¡El ñandú te desafía!»: la barra con las distancias hasta la tapera y la flecha que marca el camino; durante la carrera no hay pista.','Carrera iniciada por código.'),
('R22a','Caminó hacia la orilla del arroyo.','Una canoa escondida','A unos 40 m de la canoa aparece el aviso «¡Hay una canoa escondida entre los pastizales, en la orilla!».','Traslado por código.'),
('R22b','Llegó junto a la canoa.','El botón de la canoa','Aparece 🛶 al lado de 🚙 y 🐢. Mientras nunca te subiste, late agrandándose para que se note.','Traslado por código.'),
('R22','Tocó 🛶 y remó un poco.','En canoa','Remando por la laguna, con el aviso de cómo remar y bajarse.',' En computadora se rema con las flechas del teclado, igual que se maneja la camioneta: por eso no hay controles en pantalla.'),
('R13','Se acercó al baúl de la tapera.','Hallazgo: el baúl del pescador','Se abre la Bitácora de buceo, con la piedra de buceo pintada; queda abierta arriba.',''),
('R14','Tocó «Ver la Bitácora de buceo».','La Bitácora de buceo','Pestaña Mapa de buceo: los lugares para bucear sobre el mapa; lo que no se recorrió está oscuro.',''),
('R15','Se tiró al agua en un lugar de buceo.','Buceando','Vista bajo el agua con el aire, la máscara y las pistas de la Bitácora.','Buceo abierto por código.'),
('R19b','Fotografió la pava de monte comiendo frutos de pindó.','Foto especial','«¡Medalla nueva!»: pava comiendo frutos de pindó. La noche baja desde arriba con estrellas, estrellas fugaces y una luna creciente.',''),
('R20','Encontró el microscopio en la casita del pescador.','Hallazgo: el microscopio','Se abre la Libreta del microscopio, con la piedra de muestras pintada.','Hallazgo llamado por código.'),
('R21','Tocó 🔬 junto a una piedra de muestras.','El microscopio: la muestra','El frasco de la laguna con el gotero: la gota va al portaobjetos.','Abierto por código.'),
('R21b','Esperó un momento.','El microscopio: la vista redonda','La gota vista con el microscopio, con los bichitos moviéndose; abajo, «Tocá cada bichito para identificarlo».',''),
('R23','Entró a la cueva.','La cueva','Adentro, oscuro, en primera persona.','Entrada por código.'),
('R24','Encontró el alero detrás de la cascada.','Hallazgo: el alero','«Detrás de la cascada»: vasijas, campanas de cerámica y zoolitos.','Hallazgo llamado por código.'),
('R25','Fotografió el último bicho de la libreta.','Festejo','«¡Completaste la Libreta de fauna!»: la noche baja desde arriba, se encienden las estrellas, cruzan estrellas fugaces y baja una luna creciente.','Festejo llamado por código.'),
('R26','Tocó ☰.','Menú','La pantalla de inicio, con «Seguir explorando».',''),
('R27','Tocó 👤 Juana ▾.','Jugadores','Lista con ✎ y 🗑 en cada uno y «＋ Nuevo jugador» al final; si no entra, se desplaza.','Nueve jugadores agregados por código.'),
('R28','Cerró la lista y tocó ⚙.','Configuración','Por jugador: volumen de bichos y camioneta, manejo para los más chicos y guardar o traer el jugador en archivo. En el celular horizontal hay que desplazar: la segunda foto muestra el final, con la versión y Listo.',''),
('R30','Tocó Listo, después 🎨, y eligió el carpincho para las puertas.','Personalizar: la camioneta','Nombre del jugador, color y dibujo de las puertas.',''),
('R30p','Tocó la pestaña Personaje.','Personalizar: el personaje','El explorador que camina: su ropa, sombrero y colores.',''),
('R31','Tocó la pestaña Canoa y eligió el yacaré.','Personalizar: la canoa','Color de la canoa y dibujo del fondo, con «Dibujar el mío».',''),
('R32','Tocó la pestaña Cuaderno y eligió azul.','Personalizar: el cuaderno','El cuaderno en 3D flotando, con su color y el dibujo del diario.',''),
('R33','Tocó Listo, Seguir explorando y siete veces «Quiero colaborar» en la ⓘ.','Modo desarrollo','Aviso de que la camioneta cruza el agua honda y sube paredes; arriba, la barra 🛠️ Modo desarrollo.','Los siete toques, por código.'),
('R34','Tocó 🖼️ Galería en la barra del modo desarrollo.','Galería','Todos los modelos por grupo (bichos, peces, microorganismos y los libros en desarrollo), con links a fotos reales para comparar y «Descargar hoja».',''),
('R35','Tocó la pava de monte en la Galería.','Galería: detalle de una especie','El modelo en 3D para girar y acercar, los textos del juego (la pista y la ficha), links a eBird, Leer más y Videos, y fotos reales de iNaturalist para comparar.',' Las fotos de iNaturalist no cargaron porque el navegador de prueba no tiene salida a internet; en el juego se ven.'),
]
SOLO={}
EXTRA={('R28','land'):('R29','desplazada hasta abajo')}  # segunda foto en la misma columna
CAMB=(AQUI/'cambios.html').read_text(encoding='utf-8') if (AQUI/'cambios.html').exists() else ''
GRUPOS={'Inicio': ['R01', 'R02', 'R03'], 'Manejar y caminar': ['RM', 'R16'], 'Bichos y fotos': ['R04', 'R05', 'R16b', 'R06', 'R07', 'RF', 'R19b'], 'Cuadernos': ['R08', 'R09'], 'Mapa y lugares': ['R10', 'R11', 'R12'], 'Desafíos': ['RB', 'RN'], 'Canoa': ['R22a', 'R22b', 'R22'], 'Buceo': ['R13', 'R14', 'R15'], 'Microscopio': ['R20', 'R21', 'R21b'], 'Cueva y alero': ['R23', 'R24'], 'Festejos': ['R25'], 'Menú principal': ['R26', 'R27', 'R28'], 'Personalizar': ['R30', 'R30p', 'R31', 'R32'], 'Desarrollo': ['R33', 'R34', 'R35']}
rows='';idx='';NUM={}
for k,(i,acc,t,d,nota) in enumerate(R):
    NUM[i]=(k+1,t)
    cols=''
    for m,w,cap in VAR:
        if i in SOLO and m not in SOLO[i]:
            cols+=f'<div class="igual">{cap}: entra todo en la pantalla, es igual a la toma anterior.</div>';continue
        ex=EXTRA.get((i,m))
        extra=f'<img loading="lazy" style="margin-top:8px" src="{enc(str(SALIDA/m/(ex[0]+".png")),w)}" alt="{html.escape(t)}, {cap}, {ex[1]}">' if ex else ''
        cols+=f'<figure><img loading="lazy" src="{enc(str(SALIDA/m/(i+".png")),w)}" alt="{html.escape(t)}, {cap}">{extra}<figcaption>{cap}'+(f' (abajo, {ex[1]})' if ex else '')+'</figcaption></figure>'
    rows+=f'<article id="t{k+1}"><div><span class="n">{k+1}</span><p class="acc">{html.escape(acc)}</p><h3>{html.escape(t)}</h3><p>{html.escape(d)}</p>'+(f'<p class="nota">{html.escape(nota)}</p>' if nota else '')+f'</div>{cols}</article>'
for g,ids in GRUPOS.items():
    idx+=f'<div class="grp"><h3>{html.escape(g)}</h3><ul>'+''.join(f'<li><a href="#t{NUM[i][0]}"><b>{NUM[i][0]}.</b> {html.escape(NUM[i][1])}</a></li>' for i in ids if i in NUM)+'</ul></div>'
assert sum(len(v) for v in GRUPOS.values())==len(R),(sum(len(v) for v in GRUPOS.values()),len(R))
doc=f'<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Safari Gaucho · recorrido ({VER})</title><style>{CSS}</style></head><body><header><div class="w"><h1>Recorrido: un juego nuevo, de principio a fin</h1><p>Safari Gaucho {VER}. Cada toma en computadora (1024×600), celular vertical (390×844) y celular horizontal (844×390). Arriba de cada una, en marrón, la acción que llevó a esa pantalla. Algunos traslados y momentos los forcé por código para no esperar: lo dice la nota de cada toma.</p></div></header><main class="w"><div class="indice"><h2>Índice</h2>{idx}</div>{CAMB}{rows}</main></body></html>'
os.makedirs(D,exist_ok=True);open(D+f'Safari Gaucho - recorrido ({VER}).html','w',encoding='utf-8').write(doc);print('recorrido',len(doc)//1024,'KB',len(R))
