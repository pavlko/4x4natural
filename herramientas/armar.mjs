// Arma el index.html de cada versión juntando las piezas de src/.
//
// Cada versión tiene su carpeta en src/ (sierra, sierra.aula, uy) con un edicion.json:
//   salida      dónde se escribe el index.html armado
//   version     el número que se muestra en el juego (reemplaza @@VERSION@@)
//   base        (opcional) otra versión de la que hereda piezas, por ejemplo sierra.aula → sierra
//   reemplazos  (opcional) pares [texto, nuevo] que se aplican a la página; cada texto debe aparecer una sola vez
//   copias      (opcional) otros lugares donde guardar una copia del armado
//
// Cada pieza (pagina.html, orden.txt, *.css, *.js) se busca primero en la carpeta de la versión,
// después en la de su base y al final en src/comun/. orden.txt lista las piezas en orden:
// las .css van a @@ESTILOS@@ y las .js a @@CODIGO@@, juntadas una detrás de otra en un solo programa.
// Una pieza .json entra al programa como constante con su nombre en mayúsculas (fotos-reales.json → FOTOS_REALES).
//
// Uso: node herramientas/armar.mjs            (arma todas)
//      node herramientas/armar.mjs sierra uy  (solo esas)
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(RAIZ, 'src');

const leerEdicion = v => JSON.parse(fs.readFileSync(path.join(SRC, v, 'edicion.json'), 'utf8'));

function cadena(v) {
  const c = [];
  for (let x = v; x; x = leerEdicion(x).base) {
    if (c.includes(x)) throw new Error('base circular en ' + v);
    c.push(x);
  }
  return [...c, 'comun'];
}

function pieza(c, nombre) {
  for (const d of c) {
    const p = path.join(SRC, d, nombre);
    if (fs.existsSync(p)) return {texto: fs.readFileSync(p, 'utf8'), de: d};
  }
  throw new Error('falta la pieza ' + nombre + ' (buscada en ' + c.join(', ') + ')');
}

function armar(v) {
  const ed = leerEdicion(v), c = cadena(v);
  const orden = pieza(c, 'orden.txt').texto.split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('#'));
  const css = [], js = [], usadas = {};
  for (const n of orden) {
    const p = pieza(c, n);
    // una pieza .json entra como constante: fotos-reales.json → const FOTOS_REALES = {...};
    if (n.endsWith('.json')) p.texto = 'const ' + n.replace(/\.json$/, '').replace(/-/g, '_').toUpperCase() + ' = ' + JSON.stringify(JSON.parse(p.texto)) + ';';
    (n.endsWith('.css') ? css : js).push(p.texto);
    usadas[p.de] = (usadas[p.de] || 0) + 1;
  }
  let html = pieza(c, 'pagina.html').texto;
  for (const [a, b] of ed.reemplazos || []) {
    const n = html.split(a).length - 1;
    if (n !== 1) throw new Error(v + ': el reemplazo aparece ' + n + ' veces: ' + a.slice(0, 80));
    html = html.split(a).join(b);
  }
  for (const [marca, texto] of [['@@ESTILOS@@', css.join('\n')], ['@@CODIGO@@', js.join('\n')], ['@@VERSION@@', ed.version]]) {
    if (!html.includes(marca)) throw new Error(v + ': la página no tiene ' + marca);
    html = html.split(marca).join(texto);
  }
  for (const destino of [ed.salida, ...(ed.copias || [])]) {
    const p = path.isAbsolute(destino) ? destino : path.join(RAIZ, destino);
    if (path.isAbsolute(destino) && !fs.existsSync(path.dirname(p))) continue;
    fs.writeFileSync(p, html);
  }
  console.log(`${v.padEnd(12)} ${ed.version.padEnd(16)} → ${ed.salida.padEnd(18)} ${orden.length} piezas (${Object.entries(usadas).map(([d, n]) => d + ' ' + n).join(', ')})`);
}

const pedidas = process.argv.slice(2);
const todas = fs.readdirSync(SRC).filter(d => fs.existsSync(path.join(SRC, d, 'edicion.json')));
for (const v of pedidas.length ? pedidas : todas) armar(v);
