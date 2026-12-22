// Formatea el JavaScript y el CSS de un index.html (una instrucción por línea), sin tocar el HTML.
// Uso: npm i prettier@3   y después   node herramientas/formatear.mjs index.html [salida.html]
import fs from 'fs'; import * as prettier from 'prettier';
const [,, inp, outArg] = process.argv; const out = outArg || inp; let s = fs.readFileSync(inp, 'utf8');
const opts = {printWidth: 120, singleQuote: true, trailingComma: 'none', arrowParens: 'avoid', quoteProps: 'preserve', bracketSpacing: false};
let res = '', last = 0; const re = /(<script>|<style>)([\s\S]*?)(<\/script>|<\/style>)/g; let m;
while ((m = re.exec(s))) {
  const css = m[1] === '<style>'; const body = m[2];
  let f = await prettier.format(body, {...opts, singleQuote: !css, parser: css ? 'css' : 'babel'});
  f = '\n' + f.replace(/\n$/, '') + '\n';
  res += s.slice(last, m.index) + m[1] + f + m[3]; last = re.lastIndex;
}
res += s.slice(last); fs.writeFileSync(out, res); console.log(inp, s.length, '->', res.length, res.split('\n').length, 'lines');
