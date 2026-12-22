# El código del juego, por piezas

El juego se publica como un solo archivo por versión (`index.html`, `aula/index.html`, `prueba/index.html`), pero se escribe acá, en piezas chicas por tema. `herramientas/armar.mjs` las junta, en orden, en ese único archivo. **No edites los `index.html` armados: editá las piezas y volvé a armar.**

```
npm install          (una vez: Prettier y el comparador)
npm run armar        arma las tres versiones
npm run formatear    formatea las piezas y arma
```

## Carpetas

| Carpeta | Qué tiene |
|---|---|
| `comun/` | Piezas que usan todas las versiones. |
| `sierra/` | Lo propio de **sierra** (el juego estable). |
| `sierra.aula/` | La edición para escuelas. Hereda todo de sierra (`"base": "sierra"`) y solo cambia el encabezado de la página (`reemplazos` en `edicion.json`). Lo distinto en el juego lo hace la marca `AULA` (ver `inicio.js`). Si algún día necesita una pieza propia, se pone acá. |
| `uy/` | Lo propio de **uy** (el mapa de todo Uruguay, en `/prueba/`): terreno, costa, VR, listas de bichos y peces. |

Cuando haga falta, `uy.aula/` tendría `"base": "uy"`.

## Cómo se arma
- `edicion.json`: dónde se escribe el resultado (`salida`), el número de versión (`version`, que aparece en el juego en lugar de `@@VERSION@@`), de qué versión hereda (`base`) y los reemplazos de texto en la página.
- `orden.txt`: la lista de piezas, en orden. Las `.css` van en `@@ESTILOS@@` y las `.js` en `@@CODIGO@@` de `pagina.html`. Una pieza `.json` entra al programa como constante con su nombre en mayúsculas (`fotos-reales.json` → `FOTOS_REALES`).
- Cada pieza se busca primero en la carpeta de la versión, después en la de su base y al final en `comun/`. Para cambiar una pieza solo en una versión, se pone una pieza con el mismo nombre en su carpeta.
- Las piezas `.js` se juntan una detrás de otra, como un solo programa, sin `import`: todo lo que define una pieza lo pueden usar las otras. **El orden importa**: el mundo se genera con una secuencia de números al azar fija (`rnd()`), y cambiar el orden en que se arman las cosas cambiaría el mundo. Por eso `orden.txt` no se reordena.

## Dónde está cada cosa
- Bichos: la lista `SPECIES`, los lugares `PLACES` y las pestañas `G` / `GRPN` en `datos.js`. Cómo se dibuja cada uno (`BUILD.<id>`) en `animales.js`, `aves-de-percha.js` y las tandas (`bichos-tanda2/3/4.js`, `insectos.js`, y en uy `costa-fauna.js`). Dónde aparecen: `spawn(sp, x, z)` en `animales.js`.
- Sonidos: `CALLS` y `CALL_R` en `sonidos-bichos.js`.
- Buceo y microscopio: `MICRO`, `MSITES`, `DIVES`, `FISH` en `buceo-micro-datos.js`; el mundo submarino en `buceo-fondo.js`; la vista del microscopio en `microscopio-vista.js`.
- Plantas y galería: `PLANTS` y `galItems` en `plantas.js`.
- Logros y fotos especiales: `MEDALS()` y `SP_LABEL` en `festejo.js`; `SPECIALS` en `interfaz.js`.
- Terreno: `baseH(` en `mundo-forma.js`, color en `terreno-color.js`.
- El bucle (lo que corre en cada cuadro): `loop()` en `bucle.js`.
- La página (textos de la ayuda, botones, cuadernos): `pagina.html` de cada versión.
- Ficha grande de una especie en los cuadernos: `comun/ficha-grande.js`. Las fotos reales de cada especie están en `comun/fotos-reales.json` y se eligen con `herramientas/fotos-reales.html` (abrirla en Chrome, con internet; la lista de especies sale de `herramientas/fotos-reales-especies.js`, que se regenera con `herramientas/fotos-reales-especies.py`). Los documentos del recorrido y de los cuadernos se arman con `herramientas/secuencias/` (ver su LEEME)..

## Piezas casi iguales (pendiente)
Estas piezas existen en `sierra/` y en `uy/` y son iguales en un 95-99 %: difieren en 1 a 8 tramos chicos. Mientras estén duplicadas, **un arreglo que sirva para las dos versiones hay que hacerlo en las dos**. El plan es ir unificándolas de a una, llevando lo distinto a datos o a piezas chicas propias de cada versión:

animales, bichos-tanda2, buceo-fondo, buceo-micro-datos, bucle, camioneta, camioneta-fisica, canoa, cueva, datos, estadisticas, festejo, fotos, inicio, insectos, interfaz, jugadores, lugares, mundo-forma, persistencia, plantas, sonidos-bichos, terreno, terreno-color, vegetacion.

Solo de uy: `costa-fauna.js`, `buceo-punta.js`, `vr.js`, `estilos-vr.css`, `estilos-prueba.css`. También `pagina.html` es propia de cada una.
