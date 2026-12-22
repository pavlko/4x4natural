// ===== OBSTÁCULOS (grilla) =====
const CELL = 12,
  GRID = new Map();
let NOTREES = !!(SAVE.settings && SAVE.settings.noTrees),
  NOROCKS = !!(SAVE.settings && SAVE.settings.noRocks);
function passObs(o) {
  return (NOTREES && o.t === 1) || (NOROCKS && o.t === 2);
}
function addObs(x, z, r, t) {
  const ci = Math.floor(x / CELL),
    cj = Math.floor(z / CELL);
  const key = ci + ',' + cj;
  if (!GRID.has(key)) GRID.set(key, []);
  GRID.get(key).push({x, z, r, t: t | 0});
}
function hitObs(x, z, rad) {
  const ci = Math.floor(x / CELL),
    cj = Math.floor(z / CELL);
  for (let a = -1; a <= 1; a++)
    for (let b = -1; b <= 1; b++) {
      const L = GRID.get(ci + a + ',' + (cj + b));
      if (!L) continue;
      for (const o of L) {
        const dx = x - o.x,
          dz = z - o.z;
        if (dx * dx + dz * dz < (o.r + rad) ** 2) return o;
      }
    }
  return null;
}
