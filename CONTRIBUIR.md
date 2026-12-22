# Cómo sumar bichos, lugares y más

Cada versión del juego se publica como un solo archivo (`index.html` es sierra, `aula/index.html` la edición para escuelas y `prueba/index.html` uy). No hace falta instalar nada para jugarlo: lo abrís en el navegador y listo. Para publicar tu versión, hacé un *fork* de este repositorio (botón **Fork** arriba en GitHub) y activá GitHub Pages en *Settings → Pages*.

Ese archivo se **arma** a partir de piezas chicas por tema, en la carpeta [`src/`](src/LEEME.md): lo común a todas las versiones en `src/comun/` y lo propio de cada una en `src/sierra/`, `src/uy/`… Para cambiar algo, editá las piezas y armá con `npm run armar` (la primera vez, `npm install`; hace falta [Node.js](https://nodejs.org)). Si solo querés probar una idea rápida, también podés editar el `index.html` directamente, pero para mandar cambios a este repositorio hacelos en `src/`.

## Trabajar con una IA
Este juego se hizo conversando con una inteligencia artificial (Claude). Podés hacer lo mismo:
1. Pasale el link del repositorio, **https://github.com/pavlko/4x4natural**, o mejor el de tu *fork*. Así ve el juego entero y también estas guías, las ideas pendientes ([IDEAS.md](IDEAS.md)), el historial de cambios ([CAMBIOS-TECNICO.md](CAMBIOS-TECNICO.md)) y las herramientas, y puede ayudarte a hacer el *fork*, publicarlo y mandar tus cambios. Si tu IA no puede abrir links, dale el archivo `index.html`.
2. Contale qué querés agregar, con detalles reales: cómo es el bicho, dónde vive, qué hace, cómo suena.
3. Pedile cambios chicos de a uno y probalos en el navegador.
4. Si algo no anda, mandale una captura de pantalla y contale qué esperabas ver.

## Dónde está cada cosa (en `src/`)
Las piezas `datos.js`, `animales.js`, etc. están en `src/sierra/` y en `src/uy/` cuando cada versión tiene la suya, o en `src/comun/` cuando es la misma. El detalle está en [src/LEEME.md](src/LEEME.md).
- **`const SPECIES = [`** en `datos.js` — la lista de bichos. Cada uno tiene: `id`, `name` (nombre común), `sci` (nombre científico), `hab` (`land` camina, `perch` se posa, `hop` vuela entre perchas, `water`…), `shy` (cuánto se asusta), `hint` (la pista del cuaderno), `note` y `more` (lo que cuenta la tarjeta).
- **`const G = {`** en `datos.js` — en qué pestaña del cuaderno va cada bicho (aves, mamíferos, reptiles, anfibios, invertebrados); los nombres de las pestañas están en **`GRPN`**. Ahí también **`const PLACES = [`**, los lugares para descubrir.
- **`BUILD.<id> =`** — cómo se dibuja cada bicho con formas simples: en `animales.js`, `aves-de-percha.js`, `bichos-tanda2.js`, `bichos-tanda3.js`, `bichos-tanda4.js` e `insectos.js`.
- **`spawn(sp, x, z)`** en `animales.js` — dónde aparece cada bicho en el mundo (buscá el `id` del bicho en todas las piezas).
- **`const CALLS = {`** y **`CALL_R`** en `sonidos-bichos.js` — el sonido de cada bicho (sintetizado) y desde qué distancia se oye.
- **`const SPECIALS =`** en `interfaz.js` y **`SP_LABEL`** en `festejo.js` — las fotos especiales (por ejemplo, un bicho con su nido). **`function MEDALS()`** en `festejo.js` — los logros.
- **`DIVES`**, **`FISH`**, **`MICRO`**, **`MSITES`** en `buceo-micro-datos.js` — puntos de buceo, peces, el microscopio y sus muestras.
- **`function baseH(`** en `mundo-forma.js` — la forma del terreno.
- Los textos de la ayuda, los botones y los cuadernos están en `pagina.html` de cada versión.

## Herramientas para revisar
- **`npm run formatear`**: deja las piezas de `src/` con una instrucción por línea (con [Prettier](https://prettier.io)) y vuelve a armar, así los cambios se ven claros en GitHub. Usalo antes de mandar tus cambios. Con **`herramientas/comparar-codigo.mjs`** comprobás que dos versiones de un `index.html` tienen el mismo código.
- **Galería** (modo colaborador, o `?galeria` en la dirección): todos los bichos, peces, plantas, pinturas y objetos en 3D, con fotos reales de iNaturalist y Wikimedia al lado.
- **`herramientas/capturas.py`**: saca capturas de la interfaz en distintas pantallas y arma una hoja para detectar solapamientos.
- **Plantas por definir**: en la galería, las que dicen «?» esperan que alguien proponga la especie local correcta.

## Ideas para empezar
- Un bicho de tu zona, con su sonido y su lugar.
- Un hallazgo local: una historia, un objeto, una pintura.
- Un logro divertido o una foto especial (un bicho comiendo, con cría, en vuelo).
- Un ambiente nuevo: otra costa, un monte, una montaña, otro país.

## Cuidados
- El progreso de los jugadores se guarda en su navegador. Si cambiás el `id` de un bicho o de un lugar, quienes ya lo tenían lo pierden: mejor cambiar solo el `name`.
- Usá información real y revisada sobre los animales; en el cuaderno se aprende.
- Si mandás tus cambios a este repositorio (*pull request*), contá qué agregaste y por qué.
