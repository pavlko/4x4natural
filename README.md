# Safari Gaucho

<p align="center">
  <img src="capturas/cascada-camioneta.jpg" width="200" alt="La camioneta frente a la cascada">
  <img src="capturas/sacando-foto.jpg" width="200" alt="Sacando una foto a un buitre de cabeza colorada">
  <img src="capturas/carrera-nandu.jpg" width="200" alt="La carrera con el ñandú">
  <img src="capturas/buceando.jpg" width="200" alt="Buceando entre mojarras">
</p>
<p align="center">
  <img src="capturas/microscopio.jpg" width="200" alt="Una muestra en el microscopio">
  <img src="capturas/cuaderno-de-campo.jpg" width="200" alt="El cuaderno de campo">
  <img src="capturas/ficha-bigua.jpg" width="200" alt="La ficha del biguá en el cuaderno">
</p>

Un juego de **Insight Reality**, hecho por Pablo Bounous con amor para sus hijos, y para todos los hijos.

Manejá una 4x4 eléctrica por la sierra y el humedal del este de Uruguay y fotografiá los bichos donde viven. Algunos están a la vista; otros, en lugares que hay que encontrar: una quebrada con cascada, una cueva con pinturas, una laguna escondida, un alero detrás del agua. Hay buceo, una canoa, un microscopio, hallazgos de los primeros habitantes, logros y fotos especiales.

Pensado para chicos de 7 a 12 años: naturaleza uruguaya, un cuaderno de campo con información real y un toque indígena.

**Jugar:** https://pavlko.github.io/4x4natural/aula/

Es la edición estable, pensada también para escuelas: sin aportes, sin contacto por WhatsApp y sin partes en preparación. Se puede instalar como app en celulares y computadoras.

## Versiones
Hay tres líneas del juego. Cada una cuenta sus versiones desde la v217, donde se separaron.
- **sierra.aula**: la edición para jugar y para escuelas, armada desde sierra y con su mismo número. Guarda la partida aparte y sus estadísticas se cuentan aparte (rutas `/aula/`).
- **sierra**: la beta de sierra.
- **uy**: la línea de todo Uruguay, con su propio guardado. Más adelante tendrá también su **uy.aula**.

## Para colaborar
Las versiones en desarrollo, para probar lo nuevo y opinar:
- **sierra**: la versión beta, en las sierras y humedales del este, con lo último antes de pasar al aula. https://pavlko.github.io/4x4natural/
- **uy**: el camino hacia un mapa con los ambientes de todo Uruguay, empezando por la costa. https://pavlko.github.io/4x4natural/prueba/

En cualquiera de las dos: ⓘ → **Quiero colaborar**. Desbloquea todo para revisar, muestra la galería con modelos y fotos reales, y permite sugerir correcciones desde cada ficha.
- Contacto: insightrealitycontact@gmail.com
- Textos para compartir: [invitar a jugar](mensajes/JUGAR.md) · [para escuelas](mensajes/AULA.md) · [invitar a colaborar](mensajes/COLABORAR.md)

## Apoyar el proyecto
Safari Gaucho es gratis y sin publicidad, y lo va a seguir siendo. Si querés ayudar a que siga creciendo: 💚 [Aportar con Mercado Pago](https://link.mercadopago.com.uy/insightreality) (monto libre).

## Novedades
- Para jugadores: [CAMBIOS.md](CAMBIOS.md) · Técnico: [CAMBIOS-TECNICO.md](CAMBIOS-TECNICO.md) · Ideas y planes: [IDEAS.md](IDEAS.md)

## Privacidad
El juego cuenta visitas y avances de forma anónima con GoatCounter (sin cookies ni datos personales). El progreso se guarda solo en el aparato de cada jugador.

## Código abierto y comunidad
El juego es de código abierto (licencia MIT): podés copiarlo, cambiarlo y publicar tu propia versión.

La idea sirve para cualquier lugar del mundo: tus bichos, tus paisajes, tus hallazgos locales, tus logros y tus fotos especiales. Mirá **[CONTRIBUIR.md](CONTRIBUIR.md)** para saber cómo agregar animales, lugares y más, también trabajando con una inteligencia artificial.

## Estructura
- `index.html` (sierra), `aula/index.html` y `prueba/index.html` (uy) — cada versión del juego completa en un solo archivo (Three.js; paisaje, animales, plantas y sonidos generados con código, sin fotos ni grabaciones). Se arman con `npm run armar`.
- `src/` — el código por piezas: lo común en `src/comun/` y lo propio de cada versión en su carpeta. Ver [src/LEEME.md](src/LEEME.md).
- `manifest.webmanifest`, `sw.js`, `icons/` — instalación como app y modo sin conexión.
- `versiones/` — cada versión guardada; `CAMBIOS.md` (novedades para jugadores) y `CAMBIOS-TECNICO.md` (detalle técnico).
- `herramientas/` — `armar.mjs` (junta las piezas), `formatear.mjs`, `comparar-codigo.mjs` y `capturas.py`: capturas de la interfaz en varias pantallas (PC, celular vertical y horizontal, tablet) para revisar el diseño.
- `IDEAS.md` — ideas pendientes.

## Cómo se hizo
Idea, diseño y dirección: Pablo Bounous (Insight Reality). Programado conversando con Claude (Anthropic).

## Licencia
Código bajo licencia MIT (ver `LICENSE`). Si publicás tu propia versión, te pedimos que le pongas otro nombre y que menciones de dónde salió.

<p align="center">
  <img src="capturas/PC-canoa.png" width="800" alt="Si encontrás la canoa, en PC">
</p>
