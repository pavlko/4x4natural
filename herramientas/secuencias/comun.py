"""Lo común a los scripts del recorrido: qué juego se prueba, dónde van las capturas y las tres pantallas.
Variables de entorno:
  JUEGO   el .html armado a probar (por defecto ../../index.html, o sea sierra)
  SALIDA  la carpeta de las capturas (por defecto ../../diseño/secuencias/capturas); adentro van pc/, phone/ y land/
  THREE   (opcional) un three.min.js r128 local, si el navegador de prueba no llega a cdnjs
"""
import os, re, pathlib
AQUI = pathlib.Path(__file__).resolve().parent
RAIZ = AQUI.parent.parent
JUEGO = pathlib.Path(os.environ.get('JUEGO', RAIZ / 'index.html')).resolve()
SALIDA = pathlib.Path(os.environ.get('SALIDA', RAIZ / 'diseño' / 'secuencias' / 'capturas')).resolve()
V = {'pc': dict(viewport={'width': 1024, 'height': 600}),
     'phone': dict(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True),
     'land': dict(viewport={'width': 844, 'height': 390}, device_scale_factor=2, is_mobile=True, has_touch=True)}
ARGS = ['--use-gl=swiftshader', '--enable-unsafe-swiftshader']

def url():
    """Copia del juego para probar (con three.js local si se pidió), al lado del original para que funcionen las rutas."""
    html = JUEGO.read_text(encoding='utf-8')
    t = os.environ.get('THREE')
    if t:
        html = html.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', pathlib.Path(t).resolve().as_uri())
    p = JUEGO.with_name('_prueba_recorrido.html')
    p.write_text(html, encoding='utf-8')
    return p.as_uri()

def toma(k, nombre):
    d = SALIDA / k
    d.mkdir(parents=True, exist_ok=True)
    return str(d / (nombre + '.png'))

# capturas del documento de los cuadernos (una carpeta por pantalla, con su man.json)
CUADERNOS = pathlib.Path(os.environ.get('CUADERNOS', SALIDA.parent / 'capturas-cuadernos')).resolve()
