"""Saca todas las tomas del recorrido y arma el documento. Tarda bastante (unos 30 minutos).
Uso (desde la raíz del repo, con el juego ya armado):  python herramientas/recorrido/todo.py
Variables de entorno: ver comun.py (JUEGO, SALIDA, THREE)."""
import subprocess, sys, pathlib
AQUI = pathlib.Path(__file__).resolve().parent
def corre(*a):
    print('>', *a, flush=True)
    subprocess.run([sys.executable, *a], cwd=AQUI, check=False)
corre('pasos.py')
for k in ('pc', 'phone', 'land'):
    corre('correr.py', k)
for s in ('tomas_mapa_canoa_desafios.py', 'tomas_festejos_micro_galeria.py', 'toma_galeria.py', 'tomas_manejar_foto_personaje.py', 'toma_ficha.py'):
    corre(s)
corre('armar_doc.py')
