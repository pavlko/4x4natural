"""Saca todas las tomas y arma los documentos. Tarda bastante (el recorrido unos 30 minutos, los cuadernos unos 15).
Uso (desde la raíz del repo, con el juego ya armado):
  python herramientas/secuencias/todo.py              recorrido y cuadernos
  python herramientas/secuencias/todo.py recorrido    solo el recorrido
  python herramientas/secuencias/todo.py cuadernos    solo los cuadernos
Variables de entorno: ver comun.py (JUEGO, SALIDA, CUADERNOS, THREE)."""
import subprocess, sys, pathlib
AQUI = pathlib.Path(__file__).resolve().parent
QUE = sys.argv[1:] or ['recorrido', 'cuadernos']
def corre(*a):
    print('>', *a, flush=True)
    subprocess.run([sys.executable, *a], cwd=AQUI, check=False)
if 'recorrido' in QUE:
    corre('pasos.py')
    for k in ('pc', 'phone', 'land'):
        corre('correr.py', k)
    for s in ('tomas_mapa_canoa_desafios.py', 'tomas_festejos_micro_galeria.py', 'toma_galeria.py', 'tomas_manejar_foto_personaje.py', 'toma_ficha.py', 'toma_buceo_superficie.py', 'tomas_canoa_foto_bajar.py'):
        corre(s)
    corre('armar_doc.py')
if 'cuadernos' in QUE:
    for k in ('pc', 'phone', 'land'):
        corre('cuadernos_capturar.py', k)
    corre('cuadernos_doc.py')
