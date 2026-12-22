// Formatea las piezas de src/ (JavaScript y CSS) con Prettier: una instrucción por línea.
// Uso: npm install   y después   npm run formatear   (formatea src/ y vuelve a armar)
//      node herramientas/formatear.mjs --revisar      (solo avisa qué piezas no están formateadas)
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import * as prettier from 'prettier';

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'src');
const OPC = {printWidth: 120, singleQuote: true, trailingComma: 'none', arrowParens: 'avoid', quoteProps: 'preserve', bracketSpacing: false};
const revisar = process.argv.includes('--revisar');
let cambiadas = 0;
for (const d of fs.readdirSync(SRC)) {
  const dir = path.join(SRC, d);
  if (!fs.statSync(dir).isDirectory()) continue;
  for (const f of fs.readdirSync(dir)) {
    const css = f.endsWith('.css');
    if (!css && !f.endsWith('.js')) continue;
    const p = path.join(dir, f), texto = fs.readFileSync(p, 'utf8');
    let nuevo = await prettier.format(texto, {...OPC, singleQuote: !css, parser: css ? 'css' : 'babel'});
    if (!texto.endsWith('\n')) nuevo = nuevo.replace(/\n$/, '');
    if (nuevo !== texto) {
      cambiadas++;
      console.log((revisar ? 'sin formato: ' : 'formateada: ') + d + '/' + f);
      if (!revisar) fs.writeFileSync(p, nuevo);
    }
  }
}
console.log(cambiadas ? cambiadas + ' piezas ' + (revisar ? 'sin formato' : 'formateadas') : 'todo formateado');
if (revisar && cambiadas) process.exit(1);
