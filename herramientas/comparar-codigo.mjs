// Comprueba que dos versiones de un index.html tengan el mismo código (solo cambia el formato).
// Uso: npm i @babel/parser postcss   y después   node herramientas/comparar-codigo.mjs viejo.html nuevo.html
import fs from 'fs'; import {parse} from '@babel/parser'; import postcss from 'postcss';
const rot = n => { while (n && n.type === 'LogicalExpression' && n.right && n.right.type === 'LogicalExpression' && n.right.operator === n.operator && !(n.right.extra && 0)) { const r = n.right; n = {type: 'LogicalExpression', operator: n.operator, left: {type: 'LogicalExpression', operator: n.operator, left: n.left, right: r.left}, right: r.right}; } return n; };
const strip = n => { n = rot(n); if (Array.isArray(n)) return n.map(strip); if (n && typeof n === 'object') { const o = {}; for (const k of Object.keys(n).sort()) { if (['start','end','loc','extra','leadingComments','trailingComments','innerComments','comments','range','tokens','errors'].includes(k)) continue; o[k] = strip(n[k]); } return o; } return n; };
const blocks = s => [...s.matchAll(/(<script>|<style>)([\s\S]*?)(<\/script>|<\/style>)/g)].map(m => [m[1], m[2]]);
const outside = s => s.replace(/(<script>|<style>)([\s\S]*?)(<\/script>|<\/style>)/g, '$1$3');
const [,, a, b] = process.argv; const A = fs.readFileSync(a, 'utf8'), B = fs.readFileSync(b, 'utf8');
let ok = outside(A) === outside(B); const ba = blocks(A), bb = blocks(B); ok = ok && ba.length === bb.length;
for (let i = 0; i < ba.length; i++) {
  let ja, jb;
  if (ba[i][0] === '<style>') { const n = r => { const out = []; postcss.parse(r).walk(x => out.push(x.type + '|' + (x.selector || x.prop || x.name || '').replace(/\s+/g, ' ').replace(/\s*([,>+~])\s*/g, '$1').replace(/=["']?([\w-]+)["']?\]/g, '=$1]') + '|' + (x.value || x.params || '').replace(/\s+/g, ' ').replace(/\s*([,(:)])\s*/g, '$1').replace(/(^|[^\d.])0\.(\d)/g, '$1.$2').toLowerCase().replace(/'/g, '"'))); return out.join('\n'); }; ja = n(ba[i][1]); jb = n(bb[i][1]); if (ja !== jb) { const x = ja.split('\n'), y = jb.split('\n'); console.log('css lines', x.length, y.length); let c = 0; for (let k = 0; k < Math.max(x.length, y.length) && c < 8; k++) if (x[k] !== y[k]) { console.log('  <', x[k]); console.log('  >', y[k]); c++; } } }
  else { ja = JSON.stringify(strip(parse(ba[i][1], {sourceType: 'script'}).program)); jb = JSON.stringify(strip(parse(bb[i][1], {sourceType: 'script'}).program)); }
  const same = ja === jb; ok = ok && same; if (!same) { let k = 0; while (ja[k] === jb[k]) k++; console.log('DIFF block', i, ba[i][0], ja.slice(k - 150, k + 150), '\n---\n', jb.slice(k - 150, k + 150)); }
}
console.log(b, ok ? 'IDENTICO' : 'DISTINTO');
