// ===== MINIMAPA =====
const MM = 200,
  mm = $('#minimap'),
  mctx = mm.getContext('2d');
const mBase = document.createElement('canvas');
mBase.width = mBase.height = MM;
const fogC = document.createElement('canvas');
fogC.width = fogC.height = MM;
{
  const g = mBase.getContext('2d'),
    im = g.createImageData(MM, MM);
  for (let py = 0; py < MM; py++)
    for (let px = 0; px < MM; px++) {
      const x = -HALF + ((px + 0.5) / MM) * WORLD,
        z = -HALF + ((py + 0.5) / MM) * WORLD,
        h = H(x, z);
      let c;
      if (h < -0.1) c = [0.24, 0.4, 0.42];
      else {
        c = colorAt(x, z, h, slopeAt(x, z));
        const sh = 0.85 + Math.max(-0.25, Math.min(0.25, (H(x - 2, z - 2) - h) * 0.25));
        c = c.map(v => v * sh);
      }
      const p = (py * MM + px) * 4;
      im.data[p] = c[0] * 255;
      im.data[p + 1] = c[1] * 255;
      im.data[p + 2] = c[2] * 255;
      im.data[p + 3] = 255;
    }
  g.putImageData(im, 0, 0);
  const f = fogC.getContext('2d');
  f.fillStyle = '#2e271e';
  f.fillRect(0, 0, MM, MM);
}
const toMM = (x, z) => [((x + HALF) / WORLD) * MM, ((z + HALF) / WORLD) * MM];
function revealFog() {
  const f = fogC.getContext('2d');
  f.globalCompositeOperation = 'destination-out';
  const [px, py] = toMM(car.x, car.z),
    r = (55 / WORLD) * MM;
  const gr = f.createRadialGradient(px, py, r * 0.4, px, py, r);
  gr.addColorStop(0, 'rgba(0,0,0,1)');
  gr.addColorStop(1, 'rgba(0,0,0,0)');
  f.fillStyle = gr;
  f.beginPath();
  f.arc(px, py, r, 0, 7);
  f.fill();
  f.globalCompositeOperation = 'source-over';
}
function drawMinimap() {
  const [px, py] = toMM(car.x, car.z);
  mctx.save();
  mctx.clearRect(0, 0, MM, MM);
  mctx.translate(MM / 2, MM / 2);
  const z = 2.2;
  mctx.scale(z, z);
  mctx.translate(-px, -py);
  mctx.drawImage(mBase, 0, 0);
  mctx.drawImage(fogC, 0, 0);
  for (const p of PLACES)
    if (SAVE.places.includes(p.id)) {
      const [x, y] = toMM(p.x, p.z);
      mctx.fillStyle = '#f3ebdd';
      mctx.beginPath();
      mctx.arc(x, y, 1.4, 0, 7);
      mctx.fill();
    }
  if (CANOE.ok && !CANOE.on && SAVE.canoa) {
    const [x, y] = toMM(CANOE.x, CANOE.z);
    mctx.save();
    mctx.translate(x, y);
    mctx.rotate(-CANOE.h);
    mctx.fillStyle = '#c98a4a';
    mctx.strokeStyle = '#2a1a10';
    mctx.lineWidth = 0.4;
    mctx.beginPath();
    mctx.ellipse(0, 0, 0.9, 2.4, 0, 0, 7);
    mctx.fill();
    mctx.stroke();
    mctx.restore();
  }
  mctx.restore();
  mctx.save();
  mctx.translate(MM / 2, MM / 2);
  mctx.rotate(-car.h);
  mctx.fillStyle = '#F28C28';
  mctx.strokeStyle = '#1f160e';
  mctx.lineWidth = 1.5;
  mctx.beginPath();
  mctx.moveTo(0, -9);
  mctx.lineTo(6, 6);
  mctx.lineTo(0, 3);
  mctx.lineTo(-6, 6);
  mctx.closePath();
  mctx.fill();
  mctx.stroke();
  mctx.restore();
  mctx.fillStyle = '#f3ebdd';
  mctx.font = '600 15px "Barlow Condensed"';
  mctx.textAlign = 'center';
  mctx.fillText('N', MM / 2, 16);
}

const MAPV = {z: 1, x: 0.5, y: 0.5};
function clampMapV() {
  const h = 0.5 / MAPV.z;
  MAPV.x = Math.max(h, Math.min(1 - h, MAPV.x));
  MAPV.y = Math.max(h, Math.min(1 - h, MAPV.y));
}
function drawBigMap() {
  const MP = [];
  window._mapPts = MP;
  const c = $('#bigc'),
    x = c.getContext('2d'),
    S = c.width,
    s = S / MM;
  x.imageSmoothingEnabled = true;
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.clearRect(0, 0, S, S);
  clampMapV();
  x.setTransform(MAPV.z, 0, 0, MAPV.z, S / 2 - MAPV.x * S * MAPV.z, S / 2 - MAPV.y * S * MAPV.z);
  x.drawImage(mBase, 0, 0, S, S);
  // lo que falta descubrir, más oscuro y con el borde difuminado
  // (se tiñe aparte para que también las nieblas guardadas antes queden grises; con un margen
  // de niebla alrededor para que el difuminado no deje ver un borde claro en los bordes del mapa)
  if (!drawBigMap.tinta) drawBigMap.tinta = document.createElement('canvas');
  const tc = drawBigMap.tinta,
    pad = 6;
  if (tc.width !== MM + pad * 2) tc.width = tc.height = MM + pad * 2;
  const tx = tc.getContext('2d');
  tx.globalCompositeOperation = 'source-over';
  tx.clearRect(0, 0, tc.width, tc.height);
  tx.fillStyle = '#000';
  tx.fillRect(0, 0, tc.width, tc.height);
  tx.clearRect(pad, pad, MM, MM);
  tx.drawImage(fogC, pad, pad);
  tx.globalCompositeOperation = 'source-in';
  tx.fillStyle = '#17181a';
  tx.fillRect(0, 0, tc.width, tc.height);
  tx.globalCompositeOperation = 'source-over';
  x.globalAlpha = 0.97;
  if ('filter' in x) x.filter = 'blur(' + Math.max(4, Math.round((S / MM) * 5)) + 'px)';
  x.drawImage(tc, -pad * s, -pad * s, tc.width * s, tc.height * s);
  if ('filter' in x) x.filter = 'none';
  x.globalAlpha = 1;
  const Z = MAPV.z,
    OX = S / 2 - MAPV.x * S * Z,
    OY = S / 2 - MAPV.y * S * Z;
  x.setTransform(1, 0, 0, 1, 0, 0);
  const P = (wx, wz) => [((wx + HALF) / WORLD) * S * Z + OX, ((wz + HALF) / WORLD) * S * Z + OY];
  x.font = '600 22px "Barlow Condensed", sans-serif';
  x.textAlign = 'center';
  for (const p of PLACES) {
    if (!SAVE.places.includes(p.id)) continue;
    const [px, py] = P(p.x, p.z);
    MP.push({px, py, t: p.name});
    x.fillStyle = '#f3ebdd';
    x.strokeStyle = '#1f160e';
    x.lineWidth = 2;
    x.beginPath();
    x.arc(px, py, 5, 0, 7);
    x.fill();
    x.stroke();
    x.lineWidth = 4;
    const ly = p.id === 'gruta' ? py + 24 : py - 11;
    x.strokeText(p.name, px, ly);
    x.fillText(p.name, px, ly);
  }
  for (const sp of SPECIES) {
    const f = SAVE.found[sp.id];
    if (!f || f.x === undefined) continue;
    const [px, py] = P(f.x, f.z);
    MP.push({px, py, t: sp.name});
    x.fillStyle = '#D9B65E';
    x.strokeStyle = '#1f160e';
    x.lineWidth = 1.5;
    x.beginPath();
    x.moveTo(px, py - 6);
    x.lineTo(px + 5, py);
    x.lineTo(px, py + 6);
    x.lineTo(px - 5, py);
    x.closePath();
    x.fill();
    x.stroke();
  }
  if (CANOE.ok && SAVE.canoa && !CANOE.on) {
    const [kx, ky] = P(CANOE.x, CANOE.z);
    MP.push({px: kx, py: ky, t: 'La canoa'});
    x.save();
    x.translate(kx, ky);
    x.rotate(-CANOE.h);
    x.fillStyle = '#c98a4a';
    x.strokeStyle = '#1f160e';
    x.lineWidth = 2;
    x.beginPath();
    x.ellipse(0, 0, 4, 11, 0, 0, 7);
    x.fill();
    x.stroke();
    x.restore();
    x.lineWidth = 4;
    x.font = '600 18px "Barlow Condensed", sans-serif';
    x.strokeText('Canoa', kx, ky + 27);
    x.fillStyle = '#f3ebdd';
    x.fillText('Canoa', kx, ky + 27);
    x.font = '600 22px "Barlow Condensed", sans-serif';
  }
  const [cx, cy] = P(car.x, car.z);
  x.save();
  x.translate(cx, cy);
  x.rotate(-car.h);
  x.fillStyle = '#F28C28';
  x.strokeStyle = '#1f160e';
  x.lineWidth = 2;
  x.beginPath();
  x.moveTo(0, -14);
  x.lineTo(9, 9);
  x.lineTo(0, 4);
  x.lineTo(-9, 9);
  x.closePath();
  x.fill();
  x.stroke();
  x.restore();
  if (SAVE.teleOk) {
    const LAY = [];
    for (const p of TELE()) {
      let [px, py] = P(p.x, p.z);
      for (let k = 0; k < 12; k++) {
        const hit = LAY.find(q => Math.hypot(q.px - px, q.py - py) < 20);
        if (!hit) break;
        const an = k * 2.4;
        px = hit.px + Math.cos(an) * 21;
        py = hit.py + Math.sin(an) * 21;
      }
      LAY.push({p, px, py});
      MP.push({px, py, t: p.name});
      x.strokeStyle = {b: '#7fd06a', p: '#6ac6e0', h: '#e8c84a', m: '#c89a5a', c: '#f3ebdd'}[p.k] || '#F28C28';
      x.lineWidth = 3;
      x.beginPath();
      x.arc(px, py, p.k ? 9 : 13, 0, 7);
      x.stroke();
    }
    window._mapLay = LAY;
    window._mapP = P;
    const [ix, iy] = P(START.x, START.z);
    x.fillStyle = '#f3ebdd';
    x.strokeStyle = '#1f160e';
    x.lineWidth = 4;
    x.font = '600 22px "Barlow Condensed", sans-serif';
    x.strokeText('Inicio', ix, iy - 18);
    x.fillText('Inicio', ix, iy - 18);
  }
  const note = $('#mapnote');
  if (note)
    note.textContent = SAVE.teleOk
      ? SAVE.dev
        ? 'Teletransporte: tocá un círculo. Naranja: lugares · verde: bichos · celeste: buceo · dorado: hallazgos · marrón: muestras.'
        : 'Teletransporte: tocá un lugar marcado en naranja (o la canoa) para ir hasta ahí.'
      : 'Lo más oscuro todavía no lo recorriste. Fotografiá todos los bichos y todos los lugares para desbloquear el teletransporte (' +
        teleProgress() +
        ' de ' +
        (GOAL.length + PLACES.length) +
        ').';
  x.save();
  if (SAVE.micro) {
    for (const st of MSITES) {
      if (st.cave) continue;
      const [mx2, my2] = P(st.x, st.z),
        dn = SAVE.samples && SAVE.samples[st.id];
      MP.push({px: mx2, py: my2, t: 'Muestra: ' + (st.name || st.id)});
      x.setLineDash([]);
      x.fillStyle = dn ? 'rgba(217,182,94,.95)' : 'rgba(40,30,15,.85)';
      x.beginPath();
      x.arc(mx2, my2, 14, 0, 7);
      x.fill();
      x.strokeStyle = '#d9b65e';
      x.lineWidth = 2.5;
      x.stroke();
      x.font = '17px sans-serif';
      x.fillStyle = '#fff';
      x.textAlign = 'center';
      x.fillText('🔬', mx2, my2 + 6);
    }
  }
  x.restore();
  if (SAVE.mask) {
    x.save();
    x.setLineDash([7, 6]);
    x.lineWidth = 2.5;
    for (const d of DIVES) {
      const [px0, py0] = P(d.cx, d.cz),
        vis = SAVE.dives && SAVE.dives[d.id],
        off = d.mapOff || [0, py0 > S - 70 ? -46 : 46],
        mx = px0 + off[0],
        my = py0 + off[1],
        ol = Math.hypot(off[0], off[1]) || 1;
      MP.push({px: mx, py: my, t: 'Buceo: ' + d.name});
      x.strokeStyle = vis ? '#9fe0ec' : '#e8dcc0';
      x.lineWidth = 2;
      x.setLineDash([4, 4]);
      x.beginPath();
      x.moveTo(px0, py0);
      x.lineTo(mx - (off[0] / ol) * 17, my - (off[1] / ol) * 17);
      x.stroke();
      x.setLineDash([]);
      x.fillStyle = 'rgba(20,40,46,.85)';
      x.beginPath();
      x.arc(mx, my, 17, 0, 7);
      x.fill();
      x.lineWidth = 2.5;
      x.stroke();
      x.font = '19px sans-serif';
      x.fillStyle = '#fff';
      x.fillText('🤿', mx, my + 7);
      x.beginPath();
      x.arc(px0, py0, 4, 0, 7);
      x.fillStyle = x.strokeStyle;
      x.fill();
    }
    x.restore();
  }
  x.setTransform(1, 0, 0, 1, 0, 0);
  x.fillStyle = '#f3ebdd';
  x.font = '700 26px "Barlow Condensed", sans-serif';
  x.fillText('N', S / 2, 28);
}
function TELE() {
  const L = [{id: 'inicio', name: 'Inicio', x: START.x, z: START.z}].concat(
    PLACES.filter(p => SAVE.places.includes(p.id))
  );
  if (CANOE.ok && SAVE.canoa && !CANOE.on) L.push({id: 'canoa', name: 'La canoa', x: CANOE.x, z: CANOE.z, k: 'c'});
  if (SAVE.dev) {
    const seen = new Set();
    for (const a of animals) {
      if (seen.has(a.sp.id) || (!a.g.visible && a.state === 'hidden')) continue;
      seen.add(a.sp.id);
      L.push({id: 'b-' + a.sp.id, name: a.sp.name, x: a.x, z: a.z, k: 'b', a});
    }
    for (const d of DIVES)
      L.push({id: 'p-' + d.id, name: d.name + ' (buceo)', x: d.anchors[0][0], z: d.anchors[0][1], k: 'p'});
    L.push(
      {id: 'h-alero', name: 'Detrás de la cascada', x: ALERO.x + 4, z: ALERO.z + 8, k: 'h'},
      {id: 'h-baul', name: 'El baúl del pescador', x: CHEST.x, z: CHEST.z, k: 'h'},
      {id: 'h-cueva', name: 'Los primeros habitantes', x: CAVE_X + 6, z: CAVE_Z, k: 'h'},
      {id: 'h-micro', name: 'El microscopio', x: CASITA.x, z: CASITA.z, k: 'h'}
    );
    for (const st of MSITES)
      if (!st.cave) L.push({id: 'm-' + st.id, name: st.name + ' (muestra)', x: st.x, z: st.z, k: 'm'});
  }
  return L;
}
function landSpot(cx, cz) {
  for (let r = 0; r < 80; r += 2)
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * 6.283,
        x = cx + Math.cos(a) * r,
        z = cz + Math.sin(a) * r;
      if (H(x, z) > 0.4 && slopeAt(x, z) < 0.35 && !hitObs(x, z, 2.5)) return [x, z];
    }
  return [START.x, START.z];
}
function teleport(p) {
  try {
    if (DIVE.on && DIVE.fromCanoe) {
      DIVE.fromCanoe = false;
      endDive(false);
    }
    canoeOff(p.k !== 'c');
  } catch (e) {}
  if (WALK.on) {
    WALK.on = false;
    AV.visible = false;
    document.body.classList.remove('walking');
  }
  let tx = p.x,
    tz = p.z,
    x,
    z;
  if (p.k === 'c') {
    const ls = landSpot(CANOE.x, CANOE.z);
    if (Math.hypot(ls[0] - CANOE.x, ls[1] - CANOE.z) > 30) {
      canoeHome();
      tx = CANOE.x;
      tz = CANOE.z;
      p = {...p, x: tx, z: tz, name: 'La canoa (volvió a su escondite)'};
    }
  }
  if (p.k === 'b') {
    const an = p.a,
      ax = an ? an.x : p.x,
      az = an ? an.z : p.z,
      dd = Math.max(
        8,
        Math.min(
          34,
          (an ? (an.sp.shy ? an.sp.shy.d : an.sp.hop ? an.sp.hop.fleeD : an.sp.id === 'tortuga' ? 14 : 6) : 6) + 4
        )
      ),
      a0 = Math.atan2(START.z - az, START.x - ax);
    p = {...p, x: ax, z: az};
    let got = null;
    for (let k = 0; k < 16 && !got; k++) {
      const a = a0 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * 0.4;
      for (const d of [dd, dd * 0.75, dd * 1.3]) {
        const cx = ax + Math.cos(a) * d,
          cz = az + Math.sin(a) * d,
          h = H(cx, cz);
        if (
          h > 0.4 &&
          slopeAt(cx, cz) < 0.5 &&
          !hitObs(cx, cz, 2.2) &&
          Math.abs(cx) < HALF - 16 &&
          Math.abs(cz) < HALF - 16
        ) {
          got = [cx, cz];
          break;
        }
      }
    }
    [x, z] = got || landSpot(ax, az);
  } else [x, z] = landSpot(tx, tz);
  car.x = x;
  car.z = z;
  car.h = Math.hypot(p.x - x, p.z - z) > 1 ? Math.atan2(-(p.x - x), -(p.z - z)) : car.h;
  car.v = 0;
  car.vy = 0;
  car.air = false;
  car.y = H(x, z);
  car.safe = [x, z, car.h];
  car.mh = car.h;
  camPos.set(x + Math.sin(car.h) * 10.5, car.y + 4.3, z + Math.cos(car.h) * 10.5);
  toggleMap(false);
  revealFog();
  toast('Teletransporte: ' + p.name + (p.k === 'b' ? ' — está adelante tuyo' : ''), 'place');
}
{
  const bc = $('#bigc'),
    MP = new Map();
  let pin = null,
    moved = 0;
  const toN = e => {
    const r = bc.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
  };
  bc.addEventListener('pointerdown', e => {
    MP.set(e.pointerId, toN(e));
    bc.setPointerCapture(e.pointerId);
    moved = 0;
    if (MP.size === 2) {
      const p = [...MP.values()];
      pin = {d: Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]), z: MAPV.z};
    }
  });
  bc.addEventListener('pointermove', e => {
    if (!MP.has(e.pointerId)) return;
    const prev = MP.get(e.pointerId),
      cur = toN(e);
    MP.set(e.pointerId, cur);
    if (pin && MP.size === 2) {
      const p = [...MP.values()];
      MAPV.z = Math.max(
        1,
        Math.min(5, (pin.z * Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1])) / Math.max(pin.d, 0.01))
      );
      moved = 99;
      drawBigMap();
      return;
    }
    const dx = cur[0] - prev[0],
      dy = cur[1] - prev[1];
    moved += Math.abs(dx) + Math.abs(dy);
    if (MAPV.z > 1) {
      MAPV.x -= dx / MAPV.z;
      MAPV.y -= dy / MAPV.z;
      drawBigMap();
    }
  });
  const up = e => {
    MP.delete(e.pointerId);
    if (MP.size < 2) pin = null;
  };
  bc.addEventListener('pointerup', up);
  bc.addEventListener('pointercancel', up);
  bc.addEventListener(
    'wheel',
    e => {
      e.preventDefault();
      const n = toN(e),
        wxn = MAPV.x + (n[0] - 0.5) / MAPV.z,
        wyn = MAPV.y + (n[1] - 0.5) / MAPV.z;
      MAPV.z = Math.max(1, Math.min(5, MAPV.z * (e.deltaY > 0 ? 0.88 : 1.14)));
      MAPV.x = wxn - (n[0] - 0.5) / MAPV.z;
      MAPV.y = wyn - (n[1] - 0.5) / MAPV.z;
      drawBigMap();
    },
    {passive: false}
  );
  bc.addEventListener('dblclick', () => {
    MAPV.z = 1;
    MAPV.x = MAPV.y = 0.5;
    drawBigMap();
  });
  window._mapMoved = () => moved;
  window._mapN = toN;
}
$('#bigc').addEventListener('click', e => {
  if (!SAVE.teleOk || window._mapMoved() > 0.02) return;
  const n = window._mapN(e),
    ux = MAPV.x + (n[0] - 0.5) / MAPV.z,
    uy = MAPV.y + (n[1] - 0.5) / MAPV.z;
  const wx = ux * WORLD - HALF,
    wz = uy * WORLD - HALF;
  let best = null,
    bd = 30;
  if (window._mapLay) {
    const S0 = $('#bigc').width,
      cx = n[0] * S0,
      cy = n[1] * S0;
    let b2 = 22;
    for (const q of window._mapLay) {
      const d = Math.hypot(q.px - cx, q.py - cy);
      if (d < b2) {
        b2 = d;
        best = q.p;
      }
    }
  }
  if (!best)
    for (const p of TELE()) {
      const d = Math.hypot(p.x - wx, p.z - wz);
      if (d < bd) {
        bd = d;
        best = p;
      }
    }
  if (best) teleport(best);
});