# Recorrido: capturas del juego de principio a fin

Scripts que juegan Safari Gaucho solos en un navegador sin ventana, sacan las tomas en tres pantallas
(computadora 1024×600, celular vertical 390×844 y celular horizontal 844×390) y arman el documento
`diseño/secuencias/Safari Gaucho - recorrido (sierra.N).html`. Las capturas y el documento quedan en
`diseño/`, que no va a git.

## Qué hace falta
- Python 3 con `pip install playwright pillow` y después `playwright install chromium`.
- El juego armado (`node herramientas/armar.mjs`).
- Internet para three.js (cdnjs). Si no hay, poné en `THREE` la ruta a un `three.min.js` r128 local.

## Cómo se usa
Todo junto (tarda unos 30 minutos): `python herramientas/recorrido/todo.py`

Por partes, desde esta carpeta:
1. `python pasos.py` escribe `pasos.json`, la partida principal paso a paso (las tomas R01 a R33).
2. `python correr.py pc` (y `phone`, `land`) la juega en esa pantalla y guarda las tomas.
3. Tomas que se sacan aparte, con traslados por código:
   - `tomas_mapa_canoa_desafios.py`: mapa grande, la canoa, el alero, el Baqueano del barro y la carrera con el ñandú.
   - `tomas_festejos_micro_galeria.py`: festejos, microscopio y el detalle de una especie en la Galería.
   - `toma_galeria.py`: la Galería.
   - `tomas_manejar_foto_personaje.py`: manejando, la foto caminando y Personalizar: personaje.
   - `toma_ficha.py`: la ficha grande en la libreta (usa la toma R05 de computadora para la foto del jugador).
4. `python armar_doc.py` arma el documento. La lista de tomas, sus textos y el índice por sección están adentro
   (`R` y `GRUPOS`); `cambios.html` es el recuadro de cambios respecto del documento anterior.

## Variables
- `JUEGO`: el `.html` a probar (por defecto el `index.html` de la raíz, sierra).
- `SALIDA`: la carpeta de las capturas (por defecto `diseño/secuencias/capturas`).
- `THREE`: `three.min.js` local, opcional.
