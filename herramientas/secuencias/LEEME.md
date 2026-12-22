# Secuencias: el recorrido y los cuadernos

Scripts que juegan Safari Gaucho solos en un navegador sin ventana, sacan las tomas en tres pantallas
(computadora 1024×600, celular vertical 390×844 y celular horizontal 844×390) y arman el documento
`diseño/secuencias/Safari Gaucho - recorrido (sierra.N).html`, y otro con todos los cuadernos
(`Safari Gaucho - cuadernos (sierra.N).html`). Las capturas y los documentos quedan en `diseño/`, que no va a git.

## Qué hace falta
- Python 3 con `pip install playwright pillow` y después `playwright install chromium`.
- El juego armado (`node herramientas/armar.mjs`).
- Internet para three.js (cdnjs). Si no hay, poné en `THREE` la ruta a un `three.min.js` r128 local.

## Cómo se usa
Todo junto: `python herramientas/secuencias/todo.py` (o con `recorrido` o `cuadernos` para uno solo).

Por partes, desde esta carpeta:
1. `python pasos.py` escribe `pasos.json`, la partida principal paso a paso (las tomas R01 a R33).
2. `python correr.py pc` (y `phone`, `land`) la juega en esa pantalla y guarda las tomas.
3. Tomas que se sacan aparte, con traslados por código:
   - `tomas_mapa_canoa_desafios.py`: mapa grande, la canoa, el alero, el Baqueano del barro y la carrera con el ñandú.
   - `tomas_festejos_micro_galeria.py`: festejos, microscopio y el detalle de una especie en la Galería.
   - `toma_galeria.py`: la Galería.
   - `tomas_manejar_foto_personaje.py`: manejando, la foto caminando y Personalizar: personaje.
   - `toma_buceo_superficie.py`: buceando con la cabeza afuera, con el botón para salir del agua.
   - `tomas_canoa_foto_bajar.py`: foto desde la canoa, bajar a la orilla y volver a la camioneta desde la canoa.
   - `toma_ficha.py`: la ficha grande en la libreta (usa la toma R05 de computadora para la foto del jugador).
4. `python armar_doc.py` arma el documento. La lista de tomas, sus textos y el índice por sección están adentro
   (`R` y `GRUPOS`); `cambios.html` es el recuadro de cambios respecto del documento anterior.

## Los cuadernos
1. `python cuadernos_capturar.py pc` (y `phone`, `land`): juega como «Juana», desbloquea todo (modo desarrollo), saca
   las fotos de bichos y lugares por código y recorre cada libro y cada pestaña, con hasta cinco pantallas de
   desplazamiento. Guarda las tomas y `man.json` en `CUADERNOS/<pantalla>`.
2. `python cuadernos_doc.py` arma el documento; saca las pantallas casi iguales a la anterior.
   `cambios-cuadernos.html` (opcional) es el recuadro de cambios.

## Variables
- `JUEGO`: el `.html` a probar (por defecto el `index.html` de la raíz, sierra).
- `SALIDA`: la carpeta de las capturas (por defecto `diseño/secuencias/capturas`).
- `CUADERNOS`: la carpeta de las capturas de los cuadernos (por defecto `diseño/secuencias/capturas-cuadernos`).
- `THREE`: `three.min.js` local, opcional.

`doc_comun.py` tiene el estilo compartido por los dos documentos.
