// ===== CASITA DE PESCADOR CON EL MICROSCOPIO; SITIOS DE MUESTRA =====
const CASITA = {};
{
  let px = LAG2.x + 70,
    pz = COASTZ(LAG2.x + 70) - 36;
  px = LAG2.x + 52;
  pz = LAG2.z + 4;
  for (let t = 0; t < 2500; t++) {
    const x = LAG2.x + 44 + rnd() * 40,
      z = LAG2.z - 14 + rnd() * 36,
      h = H(x, z);
    if (h > 0.5 && h < 9 && slopeAt(x, z) < 0.3 && !hitObs(x, z, 3.6)) {
      px = x;
      pz = z;
      break;
    }
  }
  const h = H(px, pz),
    g = new THREE.Group();
  g.position.set(px, h - 0.1, pz);
  g.rotation.y = Math.PI + 0.2;
  scene.add(g);
  CASITA.x = px;
  CASITA.z = pz;
  const wd = M(0x8a8378, 0.95),
    wd2 = M(0x6f6758, 0.95),
    tin = M(0x7a4a2e, 0.7, {metalness: 0.3}),
    dk = M(0x2a2520, 1);
  part(BOX, wd, 0, 1.3, 0, 4.6, 2.6, 3.6, g);
  part(BOX, wd, 0, 2.75, 0, 4.56, 0.5, 2.9, g);
  part(BOX, wd, 0, 3.05, 0, 4.52, 0.35, 1.6, g);
  part(BOX, dk, 1.4, 1.0, -1.81, 0.8, 1.9, 0.04, g);
  part(BOX, M(0x4a6a7a, 0.3), -0.8, 1.6, -1.81, 0.9, 0.7, 0.04, g);
  part(BOX, wd2, 0, 1.6, 1.81, 4.6, 0.1, 0.04, g);
  const r1 = part(BOX, tin, 0, 2.95, -0.95, 5.2, 0.08, 2.1, g);
  r1.rotation.x = -0.35;
  const r2 = part(BOX, tin, 0, 2.95, 0.95, 5.2, 0.08, 2.1, g);
  r2.rotation.x = 0.35;
  part(BOX, wd2, 0, 3.25, 0, 5.3, 0.1, 0.14, g);
  for (const x of [-2.1, -1.5, -0.9, -0.3, 0.3, 0.9, 1.5, 2.1]) part(BOX, wd2, x, 1.3, -1.83, 0.06, 2.6, 0.03, g);
  part(CYL, wd2, 2.6, 0.55, -1.2, 0.05, 1.1, 0.05, g);
  part(CYL, wd2, 2.6, 0.55, 1.2, 0.05, 1.1, 0.05, g);
  const net = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.9, 8, 3), M(0xd9d2b0, 0.9, {wireframe: true}));
  net.position.set(2.6, 0.9, 0);
  net.rotation.y = Math.PI / 2;
  g.add(net);
  // mesa con el tiburón de madera (zoolito decorativo) y el microscopio
  part(BOX, wd2, -1.3, 0.72, -2.5, 1.6, 0.06, 0.8, g);
  for (const [x, z] of [
    [-2, -2.8],
    [-0.6, -2.8],
    [-2, -2.2],
    [-0.6, -2.2]
  ])
    part(BOX, wd2, x, 0.36, z, 0.06, 0.72, 0.06, g);
  g.updateMatrixWorld(true);
  {
    const cp = new THREE.Vector3(0.6, 0, -2.7).applyMatrix4(g.matrixWorld);
    CASITA.cp = [cp.x, cp.z, g.rotation.y + Math.PI];
  }
  const shk = new THREE.Group();
  shk.position.set(-1.75, 0.84, -2.5);
  shk.rotation.y = 0.4;
  g.add(shk);
  const sw = M(0x6b4a2e, 0.75);
  part(SPH, sw, 0, 0.07, 0, 0.09, 0.08, 0.26, shk);
  part(CONE, sw, 0, 0.17, 0.02, 0.05, 0.1, 0.03, shk);
  const tl = part(CONE, sw, 0, 0.09, 0.3, 0.06, 0.12, 0.03, shk);
  tl.rotation.x = Math.PI / 2;
  part(SPH, sw, 0.05, 0.03, -0.05, 0.04, 0.015, 0.08, shk);
  part(SPH, sw, -0.05, 0.03, -0.05, 0.04, 0.015, 0.08, shk);
  const TP = PLACES.find(q => q.id === 'tapera'),
    ta = 0.35,
    tx = TP.x - 2.3 * Math.sin(ta),
    tz = TP.z - 2.3 * Math.cos(ta),
    tg = new THREE.Group();
  tg.position.set(tx, H(TP.x, TP.z) - 0.05, tz);
  tg.rotation.y = ta;
  scene.add(tg);
  part(BOX, wd2, 0, 0.72, 0, 1.3, 0.06, 0.75, tg);
  for (const [x, z] of [
    [-0.58, -0.32],
    [0.58, -0.32],
    [-0.58, 0.32],
    [0.58, 0.32]
  ])
    part(BOX, wd2, x, 0.36, z, 0.06, 0.72, 0.06, tg);
  part(BOX, M(0xd9c79a, 1), -0.35, 0.755, 0.1, 0.34, 0.005, 0.24, tg);
  part(CYL, M(0xbfe3e8, 0.1, {transparent: true, opacity: 0.6}), 0.42, 0.82, 0.15, 0.05, 0.14, 0.05, tg);
  const mic = new THREE.Group();
  mic.position.set(0.05, 0.75, -0.05);
  tg.add(mic);
  CASITA.mic = mic;
  const br = M(0xb08d3a, 0.35, {metalness: 0.7}),
    bk = M(0x2a2a2a, 0.6);
  part(CYL, bk, 0, 0.02, 0, 0.13, 0.04, 0.13, mic);
  const arm = part(BOX, br, 0.06, 0.2, 0, 0.04, 0.34, 0.05, mic);
  arm.rotation.z = -0.35;
  part(CYL, br, -0.02, 0.24, 0, 0.03, 0.2, 0.03, mic).rotation.z = 0.1;
  part(CYL, bk, -0.02, 0.36, 0, 0.04, 0.05, 0.04, mic);
  part(BOX, bk, -0.02, 0.12, 0, 0.14, 0.015, 0.1, mic);
  tg.updateMatrixWorld(true);
  const mw = mic.getWorldPosition(new THREE.Vector3());
  CASITA.mx = mw.x;
  CASITA.mz = mw.z;
  addObs(tx, tz, 0.8);
  addObs(px, pz, 2.9);
  addObs(px - 1.2, pz + 2.2, 0.9);
}
function microFound() {
  if (SAVE.micro) return;
  SAVE.micro = true;
  save();
  chime();
  setTimeout(() => findCard('micro'), 400);
  renderBook && 0;
}
// sitios de muestra: una piedra parada con células pintadas
const JARFLAGS = [];
// piedras paradas con dibujos indígenas (buceo: agua y pez; muestras: células), pintados en tres caras
// despeja arbustos, rocas y pastos que quedaron metidos en una piedra pintada (se corre una vez, con el mundo ya armado)
function clearSignStones() {
  // una piedra que cae donde se esconde la canoa se corre por la orilla, a unos metros
  if (typeof CANOE !== 'undefined' && CANOE.home)
    for (const g of SIGNST) {
      const h = CANOE.home;
      if (Math.hypot(g.position.x - h.x, g.position.z - h.z) > 4.5) continue;
      let best = null,
        bd = 1e9;
      for (let r = 5; r <= 10 && !best; r += 0.5)
        for (let k = 0; k < 24; k++) {
          const a = (k / 24) * 6.283,
            x = h.x + Math.cos(a) * r,
            z = h.z + Math.sin(a) * r,
            y = H(x, z);
          if (y < 0.15 || y > 4 || slopeAt(x, z) > 0.45 || hitObs(x, z, 1.5)) continue;
          const d = Math.hypot(x - g.position.x, z - g.position.z);
          if (d < bd) {
            bd = d;
            best = [x, z];
          }
        }
      if (best) {
        g.position.set(best[0], H(best[0], best[1]), best[1]);
        while (g.children.length > 1) g.remove(g.children[g.children.length - 1]);
        stoneBase(g, 1);
      }
    }
  const own = new Set();
  for (const g of SIGNST) g.traverse(o => own.add(o));
  const m = new THREE.Matrix4(),
    v = new THREE.Vector3(),
    q = new THREE.Quaternion(),
    sc = new THREE.Vector3(),
    b = new THREE.Box3(),
    Z = new THREE.Matrix4().makeScale(0, 0, 0);
  const keep = [
    typeof CANOE !== 'undefined' && CANOE.obj,
    typeof truck !== 'undefined' && truck,
    typeof AV !== 'undefined' && AV
  ].concat(typeof animals !== 'undefined' ? animals.map(a => a.g) : []);
  for (const k of keep) if (k && k.traverse) k.traverse(o => own.add(o));
  scene.updateMatrixWorld(true);
  scene.traverse(o => {
    if (own.has(o) || !o.geometry) return;
    const gt = o.geometry.type;
    if (o.isInstancedMesh) {
      if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
      const bb = o.geometry.boundingBox,
        r0 = Math.max(-bb.min.x, bb.max.x, -bb.min.z, bb.max.z);
      let ch = 0;
      for (let i = 0; i < o.count; i++) {
        o.getMatrixAt(i, m);
        m.decompose(v, q, sc);
        const r = r0 * Math.max(sc.x, sc.z);
        if (r > 5 || r === 0) continue;
        v.applyMatrix4(o.matrixWorld);
        for (const g of SIGNST) {
          if (Math.hypot(v.x - g.position.x, v.z - g.position.z) < r * 0.85 + 0.35) {
            o.setMatrixAt(i, Z);
            ch = 1;
            break;
          }
        }
      }
      if (ch) o.instanceMatrix.needsUpdate = true;
      return;
    }
    if (!o.isMesh || !/Sphere|Dodecahedron|Icosahedron|Octahedron/.test(gt)) return;
    b.setFromObject(o);
    const w = b.max.x - b.min.x,
      d = b.max.z - b.min.z;
    if (w > 5 || d > 5) return;
    for (const g of SIGNST) {
      const x = g.position.x,
        z = g.position.z;
      if (
        x > b.min.x - 0.35 &&
        x < b.max.x + 0.35 &&
        z > b.min.z - 0.35 &&
        z < b.max.z + 0.35 &&
        b.max.y > g.position.y + 0.1
      ) {
        o.visible = false;
        break;
      }
    }
  });
}
function stoneBase(g, sc) {
  const x = g.position.x,
    z = g.position.z,
    y = g.position.y;
  let lo = 1e9;
  for (let a = 0; a < 8; a++)
    lo = Math.min(lo, H(x + Math.cos(a * 0.785) * 0.45 * sc, z + Math.sin(a * 0.785) * 0.45 * sc));
  lo = Math.min(lo, H(x, z));
  if (lo < y - 0.04) {
    const hg = y - lo + 0.18,
      r = new THREE.Mesh(jitter(new THREE.DodecahedronGeometry(1, 1), 0.18), M(0x6b665c, 0.95, {flatShading: true}));
    r.scale.set(0.55 * sc, hg / 2, 0.48 * sc);
    r.position.y = -hg / 2 + 0.12;
    r.castShadow = true;
    r.receiveShadow = true;
    g.add(r);
  }
}
function stoneFace(g, kind) {
  const RED = 'rgba(150,48,28,.93)',
    OCH = 'rgba(196,120,52,.93)';
  if (kind === 'buceo') {
    g.strokeStyle = OCH;
    g.lineWidth = 9;
    for (let k = 0; k < 3; k++) {
      g.beginPath();
      for (let x = -80; x <= 80; x += 4) g.lineTo(x, 150 + k * 24 + Math.sin(x / 12) * 7);
      g.stroke();
    }
    g.save();
    g.translate(0, 285);
    g.scale(1.25, 1);
    g.fillStyle = RED;
    g.beginPath();
    g.ellipse(0, 0, 58, 30, 0, 0, 7);
    g.fill();
    g.beginPath();
    g.moveTo(48, 0);
    g.lineTo(92, -30);
    g.lineTo(86, 0);
    g.lineTo(92, 30);
    g.closePath();
    g.fill();
    g.globalCompositeOperation = 'destination-out';
    g.beginPath();
    g.arc(-34, -6, 6, 0, 7);
    g.fill();
    for (let i = 0; i < 3; i++) {
      g.beginPath();
      g.moveTo(-8 + i * 16, -16);
      g.lineTo(2 + i * 16, 0);
      g.lineTo(-8 + i * 16, 16);
      g.lineTo(-3 + i * 16, 16);
      g.lineTo(7 + i * 16, 0);
      g.lineTo(-3 + i * 16, -16);
      g.fill();
    }
    g.restore();
  } else {
    g.strokeStyle = RED;
    g.fillStyle = RED;
    g.lineWidth = 7;
    for (const [x, y, r] of [
      [0, 235, 42],
      [-58, 268, 24],
      [54, 205, 22],
      [34, 285, 16],
      [-34, 190, 14]
    ]) {
      g.save();
      g.translate(x, y);
      g.scale(1.2, 1);
      g.beginPath();
      g.arc(0, 0, r, 0, 7);
      g.stroke();
      g.beginPath();
      g.arc(r * 0.25, -r * 0.1, r * 0.28, 0, 7);
      g.fill();
      g.restore();
    }
  }
}
// dibujo de la piedra pintada para los carteles (los chicos ven qué buscar)
function stonePic(kind) {
  const c = document.createElement('canvas');
  c.width = 220;
  c.height = 300;
  const g = c.getContext('2d');
  g.save();
  g.beginPath();
  g.ellipse(110, 150, 96, 140, 0, 0, 7);
  g.clip();
  const gr = g.createRadialGradient(80, 100, 20, 110, 150, 170);
  gr.addColorStop(0, '#9a958a');
  gr.addColorStop(1, '#5f5b53');
  g.fillStyle = gr;
  g.fillRect(0, 0, 220, 300);
  for (let i = 0; i < 700; i++) {
    g.fillStyle = 'rgba(40,35,28,' + Math.random() * 0.2 + ')';
    g.fillRect(Math.random() * 220, Math.random() * 300, 3, 3);
  }
  g.translate(110, 150 - 238 * 0.95);
  g.scale(0.95, 0.95);
  stoneFace(g, kind);
  g.restore();
  g.lineWidth = 4;
  g.strokeStyle = 'rgba(40,35,28,.6)';
  g.beginPath();
  g.ellipse(110, 150, 96, 140, 0, 0, 7);
  g.stroke();
  return c.toDataURL();
}
function standStone(kind, sc) {
  let sd = kind === 'buceo' ? 31 : 47;
  const rr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  const cv = document.createElement('canvas');
  cv.width = 1024;
  cv.height = 512;
  const g = cv.getContext('2d');
  g.fillStyle = '#77736a';
  g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 2600; i++) {
    g.fillStyle =
      'rgba(' +
      ((60 + rr() * 60) | 0) +
      ',' +
      ((55 + rr() * 50) | 0) +
      ',' +
      ((45 + rr() * 40) | 0) +
      ',' +
      rr() * 0.18 +
      ')';
    g.fillRect(rr() * 1024, rr() * 512, 3, 3);
  }
  for (const cx of [256, 597, 939]) {
    g.save();
    g.translate(cx, 0);
    stoneFace(g, kind);
    g.restore();
  }
  const geo = new THREE.SphereGeometry(1, 16, 12),
    p = geo.attributes.position,
    mm = new Map();
  for (let i = 0; i < p.count; i++) {
    const k = [p.getX(i), p.getY(i), p.getZ(i)].map(v => Math.round(v * 1000)).join(',');
    if (!mm.has(k)) mm.set(k, [(rr() - 0.5) * 0.12, (rr() - 0.5) * 0.1, (rr() - 0.5) * 0.12]);
    const d = mm.get(k);
    p.setXYZ(i, p.getX(i) * (1 + d[0]), p.getY(i) * (1 + d[1]), p.getZ(i) * (1 + d[2]));
  }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({map: new THREE.CanvasTexture(cv), roughness: 0.95, flatShading: true})
  );
  const big = kind === 'buceo';
  m.scale.set((big ? 0.38 : 0.34) * sc, (big ? 0.95 : 0.8) * sc, (big ? 0.3 : 0.28) * sc);
  m.position.y = (big ? 0.8 : 0.66) * sc;
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function signIcon(em, bg, ring) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = bg;
  x.beginPath();
  x.arc(64, 64, 60, 0, 7);
  x.fill();
  x.lineWidth = 8;
  x.strokeStyle = ring;
  x.stroke();
  x.font = '70px sans-serif';
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillText(em, 64, 70);
  const tx = new THREE.CanvasTexture(c);
  const m = new THREE.Mesh(
    new THREE.CircleGeometry(0.24, 24),
    new THREE.MeshBasicMaterial({map: tx, side: THREE.DoubleSide})
  );
  return m;
}
{
  const jar = (x, z, y0) => {
    const h = y0 !== undefined ? y0 : H(x, z),
      g = new THREE.Group();
    g.position.set(x, h - 0.08, z);
    scene.add(g);
    g.add(standStone('micro', y0 !== undefined ? 0.6 : 1));
    if (y0 === undefined) {
      stoneBase(g, 1);
      SIGNST.push(g);
    }
    g.rotation.y = (x * 7.13 + z * 3.7) % 6.28;
    return g;
  };
  const band = (z0, z1) => {
    for (let t = 0; t < 300; t++) {
      const z = z0 + rnd() * (z1 - z0),
        x = riverX(z) + (rnd() < 0.5 ? -1 : 1) * (riverW(z) * 0.5 + 2 + rnd() * 3),
        h = H(x, z);
      if (h > 0.3 && h < 8 && slopeAt(x, z) < 0.5 && !hitObs(x, z, 1.5)) return [x, z];
    }
    return null;
  };
  const pos = {},
    away = (an, cx, cz, k) => {
      const dx = an[0] - cx,
        dz = an[1] - cz,
        l = Math.hypot(dx, dz) || 1;
      return [an[0] + (dx / l) * k, an[1] + (dz / l) * k];
    };
  // al costado de la piedra de buceo (unos metros por la orilla), pegada al agua
  const beside = (an, cx, cz, wl = 0) => {
    const dx = an[0] - cx,
      dz = an[1] - cz,
      l = Math.hypot(dx, dz) || 1,
      ux = dx / l,
      uz = dz / l;
    for (const sd of [5, -5, 6.5, -6.5, 8, -8])
      for (const k of [0, 0.8, -0.6, 1.6, 2.4]) {
        const x = an[0] - uz * sd + ux * k,
          z = an[1] + ux * sd + uz * k,
          h = H(x, z) - wl;
        if (h < 0.05 || h > 1.4 || slopeAt(x, z) > 0.5 || hitObs(x, z, 1.2)) continue;
        let wet = false;
        for (const rr of [1.5, 2.5, 3.5])
          for (let a = 0; a < 12 && !wet; a++)
            if (H(x + Math.cos(a * 0.52) * rr, z + Math.sin(a * 0.52) * rr) < wl - 0.3) wet = true;
        if (wet) return [x, z];
      }
    return away(an, cx, cz, 2.5);
  };
  {
    const dx = LAG2.x - CASITA.x,
      dz = LAG2.z - CASITA.z,
      l = Math.hypot(dx, dz);
    let p = [CASITA.x + (dx / l) * 6, CASITA.z + (dz / l) * 6];
    for (let k = 6; k < l; k += 1) {
      const x = CASITA.x + (dx / l) * k,
        z = CASITA.z + (dz / l) * k;
      if (H(x, z) < 0.7) break;
      if (!hitObs(x, z, 1.2)) p = [x, z];
    }
    pos.laguna = p;
  }
  pos.escondida = beside(DIVES[3].anchors[0], DIVES[3].cx, DIVES[3].cz, DIVES[3].wl || 0);
  pos.arroyo = beside(DIVES[1].anchors[0], riverX(DIVES[1].anchors[0][1]), DIVES[1].anchors[0][1], DIVES[1].wl || 0);
  pos.pozon = beside(DIVES[0].anchors[0], riverX(DIVES[0].anchors[0][1]), DIVES[0].anchors[0][1], DIVES[0].wl || 0);
  pos.manantial = band(-283, -271) || [riverX(-278) + riverW(-278) * 0.5 + 4, -278];
  {
    let [x, z] = pos.manantial;
    const sx = Math.sign(riverX(z) - x) * 0.3;
    for (let i = 0; i < 20; i++) {
      const nx = x + sx;
      if (H(nx, z) < 0.15 || slopeAt(nx, z) > 0.5 || hitObs(nx, z, 1)) break;
      x = nx;
    }
    pos.manantial = [x, z];
  }
  {
    const p = PUDDLES.find(p => Math.hypot(p.x - BARRO.x, p.z - BARRO.z) < BARRO.r) || PUDDLES[0];
    pos.charco = p ? [p.x + p.r + 1.8, p.z] : [BARRO.x + 8, BARRO.z];
  }
  {
    let p = null;
    for (let t = 0; t < 600 && !p; t++) {
      const z = -230 + rnd() * 90,
        x = riverX(z) + (rnd() < 0.5 ? -1 : 1) * (riverW(z) * 0.5 + 10 + rnd() * 20),
        h = H(x, z);
      if (h > 1.5 && h < 12 && slopeAt(x, z) < 0.5 && hitObs(x, z, 6) && !hitObs(x, z, 1.4)) p = [x, z];
    }
    pos.monte = p || band(-230, -140) || [riverX(-180) + 20, -180];
  }
  for (const s of MSITES) {
    if (s.cave) continue;
    const p = pos[s.id];
    s.x = p[0];
    s.z = p[1];
    jar(p[0], p[1]);
    addObs(p[0], p[1], 0.2);
  }
  {
    const xl = 1.45,
      zl = 3.2,
      j = jar(CAVE_OX - zl, CAVE_Z + xl, FLATS[2][3] + 0.02);
    j.scale.setScalar(0.85);
    const cs = MSITES.find(s => s.cave);
    cs.x = CAVE_OX - zl;
    cs.z = CAVE_Z + xl;
  }
}

// el baúl de la tapera
const CHEST = {t: 0};
{
  const a = CASITA.cp[2],
    cx = CASITA.cp[0],
    cz = CASITA.cp[1],
    g = new THREE.Group();
  g.position.set(cx, H(cx, cz) - 0.05, cz);
  g.rotation.y = a;
  scene.add(g);
  const wood = M(0x6b4a2e, 0.9),
    iron = M(0x34302c, 0.55, {metalness: 0.5}),
    brass = M(0xb08d3a, 0.35, {metalness: 0.7});
  part(BOX, wood, 0, 0.3, 0, 1.1, 0.6, 0.66, g);
  for (const x of [-0.42, 0.42]) part(BOX, iron, x, 0.3, 0, 0.07, 0.62, 0.68, g);
  part(BOX, M(0x2a1c12, 1), 0, 0.59, 0, 1.0, 0.02, 0.58, g);
  const lid = new THREE.Group();
  lid.position.set(0, 0.6, -0.33);
  g.add(lid);
  part(BOX, wood, 0, 0.08, 0.33, 1.1, 0.16, 0.66, lid);
  for (const x of [-0.42, 0.42]) part(BOX, iron, x, 0.08, 0.33, 0.07, 0.18, 0.68, lid);
  part(BOX, brass, 0, 0.06, 0.67, 0.12, 0.1, 0.03, lid);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 6, 18), brass);
  ring.position.set(-0.18, 0.62, 0.02);
  ring.rotation.x = -Math.PI / 2;
  g.add(ring);
  const glass = new THREE.Mesh(
    new THREE.CircleGeometry(0.09, 18),
    M(0x9fc3c8, 0.1, {metalness: 0.3, transparent: true, opacity: 0.7})
  );
  glass.position.set(-0.18, 0.625, 0.02);
  glass.rotation.x = -Math.PI / 2;
  g.add(glass);
  part(BOX, M(0x5a3a22, 0.9), -0.18, 0.61, 0.02, 0.42, 0.01, 0.04, g);
  const sn = new THREE.Mesh(
    new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.05, 0.62, 0.15),
        new THREE.Vector3(0.25, 0.62, 0.1),
        new THREE.Vector3(0.35, 0.62, -0.08),
        new THREE.Vector3(0.3, 0.63, -0.2)
      ]),
      12,
      0.018,
      6
    ),
    M(0x2b2b2b, 0.6)
  );
  g.add(sn);
  part(BOX, M(0xd9c79a, 1), 0.22, 0.605, 0.12, 0.32, 0.005, 0.22, g);
  CHEST.g = g;
  CHEST.lid = lid;
  CHEST.x = cx;
  CHEST.z = cz;
  addObs(cx, cz, 0.7);
  if (SAVE.mask) {
    lid.rotation.x = -1.9;
    CHEST.t = 1;
  }
}
// mundo submarino dentro del mismo paisaje: el fondo es el fondo real del arroyo
const inWater = (x, z) => H(x, z) < -0.75;
function inCorr(d, x, z) {
  for (const an of d.anchors) {
    const ux = an[0] - d.cx,
      uz = an[1] - d.cz,
      ul = Math.hypot(ux, uz) || 1,
      px = x - d.cx,
      pz = z - d.cz,
      t = (px * ux + pz * uz) / ul,
      perp = Math.abs(px * uz - pz * ux) / ul;
    if (t > 0 && perp < 2.4) return true;
  }
  return false;
}
function waterPt(cx, cz, r0, r1, minD, wl = 0) {
  for (let t = 0; t < 80; t++) {
    const a = Math.random() * 6.28,
      r = r0 + Math.random() * (r1 - r0),
      x = cx + Math.cos(a) * r,
      z = cz + Math.sin(a) * r;
    if (H(x, z) < wl - (minD || 1)) return [x, z];
  }
  return [cx, cz];
}
function fishMesh(len, cb, cf, flat, fork) {
  const g = new THREE.Group(),
    b = M(cb, 0.5, {metalness: 0.15}),
    f = M(cf, 0.7, {side: THREE.DoubleSide});
  part(SPH, b, 0, 0, 0, len * 0.17, len * (flat ? 0.12 : 0.21), len * 0.5, g);
  const tail = new THREE.Group();
  tail.position.z = len * 0.46;
  g.add(tail);
  const tri = (r, h) => {
    const gg = new THREE.ConeGeometry(r, h, 3);
    gg.translate(0, -h / 2, 0);
    return gg;
  };
  if (fork) {
    for (const sd of [-1, 1]) {
      const tr = new THREE.Mesh(tri(len * 0.07, len * 0.32), f);
      tr.scale.set(0.18, 1, 1);
      tr.rotation.x = -Math.PI / 2 + sd * 0.5;
      tail.add(tr);
    }
  } else {
    const tr = new THREE.Mesh(tri(len * 0.2, len * 0.3), f);
    tr.rotation.x = -Math.PI / 2;
    tr.scale.set(0.15, 1, 1);
    tail.add(tr);
  }
  const dor = new THREE.Mesh(new THREE.ConeGeometry(len * 0.08, len * 0.18, 3), f);
  dor.scale.set(0.15, 1, 1.4);
  dor.position.set(0, len * 0.2, len * 0.05);
  g.add(dor);
  part(SPH, M(0x111111), len * 0.11, len * 0.04, -len * 0.36, len * 0.025, len * 0.025, len * 0.025, g);
  part(SPH, M(0x111111), -len * 0.11, len * 0.04, -len * 0.36, len * 0.025, len * 0.025, len * 0.025, g);
  g.userData.tail = tail;
  return g;
}
function dorsalCastGeo() {
  const sh = new THREE.Shape();
  sh.moveTo(-0.13, 0);
  const pts = [
    [-0.11, 0.05],
    [-0.095, 0.025],
    [-0.075, 0.06],
    [-0.06, 0.03],
    [-0.04, 0.065],
    [-0.025, 0.035],
    [-0.005, 0.07],
    [0.01, 0.04],
    [0.04, 0.075],
    [0.08, 0.08],
    [0.12, 0.06],
    [0.14, 0.02],
    [0.14, 0]
  ];
  for (const [x, y] of pts) sh.lineTo(x, y);
  sh.lineTo(-0.13, 0);
  const g = new THREE.ShapeGeometry(sh);
  g.rotateY(-Math.PI / 2);
  g.translate(0, -0.035, 0);
  return g;
}
function castExtras(g) {
  const fin = M(0xc8552c, 0.7, {side: THREE.DoubleSide}),
    fc = M(0x9a8a4a, 0.6, {side: THREE.DoubleSide, transparent: true, opacity: 0.85});
  const an = new THREE.Shape();
  an.moveTo(-0.02, 0);
  an.lineTo(0.0, -0.05);
  an.lineTo(0.06, -0.065);
  an.lineTo(0.12, -0.04);
  an.lineTo(0.13, 0);
  an.lineTo(-0.02, 0);
  const ag = new THREE.ShapeGeometry(an);
  ag.rotateY(-Math.PI / 2);
  const am = new THREE.Mesh(ag, fin);
  am.position.set(0, -0.08, 0.03);
  g.add(am);
  for (const sd of [-1, 1]) {
    const pf = new THREE.Shape();
    pf.moveTo(0, 0);
    pf.lineTo(0.06, 0.02);
    pf.lineTo(0.07, -0.01);
    pf.lineTo(0.05, -0.035);
    pf.lineTo(0, 0);
    const pg = new THREE.ShapeGeometry(pf);
    const pm = new THREE.Mesh(pg, fc);
    pm.position.set(sd * 0.05, -0.01, -0.06);
    pm.rotation.set(0, sd > 0 ? -Math.PI / 2 + 0.5 : Math.PI / 2 - 0.5, 0);
    g.add(pm);
    const vm = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.06, 3), fin);
    vm.scale.set(0.25, 1, 1);
    vm.position.set(sd * 0.02, -0.1, -0.04);
    vm.rotation.set(0.9, 0, sd * 0.3);
    g.add(vm);
  }
}
function bagreBarbels(f) {
  for (const sd of [-1, 1]) {
    trunkTo(f, [sd * 0.045, -0.015, -0.31], [sd * 0.1, 0.06, -0.36], 0.006, 0.004, 0x222222);
    trunkTo(f, [sd * 0.1, 0.06, -0.36], [sd * 0.15, 0.17, -0.3], 0.004, 0.002, 0x222222);
    trunkTo(f, [sd * 0.02, -0.05, -0.3], [sd * 0.05, -0.11, -0.32], 0.003, 0.0015, 0x2a2a2a);
    trunkTo(f, [sd * 0.01, -0.055, -0.28], [sd * 0.03, -0.12, -0.26], 0.003, 0.0015, 0x2a2a2a);
  }
}
function tachuelaMesh() {
  const f = fishMesh(0.13, 0x9a8a68, 0x7a6a4a, false);
  for (let i = 0; i < 7; i++)
    part(SPH, M(0x3a3020), ((i % 2) - 0.5) * 0.03, ((i % 3) - 1) * 0.012, (i / 7 - 0.5) * 0.09, 0.008, 0.008, 0.008, f);
  part(CONE, M(0x7a6a4a, 0.7, {side: THREE.DoubleSide}), 0, 0.035, -0.01, 0.012, 0.03, 0.004, f);
  return f;
}
function bagrecitoMesh() {
  const f = fishMesh(0.26, 0x8a8270, 0x6a6250, false, true);
  f.children[0].scale.set(0.032, 0.036, 0.13);
  const dk = M(0x4a4436, 0.7),
    bl = M(0x2a2620);
  part(SPH, dk, 0, 0.014, 0.0, 0.024, 0.016, 0.12, f);
  for (const sd of [-1, 1]) part(BOX, bl, sd * 0.03, 0.002, 0.0, 0.004, 0.008, 0.2, f);
  part(SPH, M(0x7a7262), 0, -0.004, -0.118, 0.026, 0.02, 0.03, f);
  const ad = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.016, 0.07), M(0x6a6250, 0.7));
  ad.position.set(0, 0.03, 0.07);
  f.add(ad);
  const sp = part(CONE, M(0x6a6250, 0.7), 0, 0.05, -0.01, 0.006, 0.05, 0.006, f);
  sp.rotation.x = -0.4;
  for (const sd of [-1, 1]) {
    trunkTo(f, [sd * 0.016, -0.004, -0.135], [sd * 0.07, -0.01, -0.06], 0.0025, 0.0015, 0x2a2620);
    trunkTo(f, [sd * 0.07, -0.01, -0.06], [sd * 0.06, -0.016, 0.09], 0.0015, 0.0008, 0x2a2620);
    trunkTo(f, [sd * 0.01, -0.014, -0.13], [sd * 0.03, -0.04, -0.1], 0.0018, 0.001, 0x3a3428);
    trunkTo(f, [sd * 0.005, -0.016, -0.125], [sd * 0.02, -0.045, -0.07], 0.0016, 0.001, 0x3a3428);
  }
  return f;
}
function cabezaMesh() {
  const f = fishMesh(0.36, 0x8a8a58, 0x6a6a3c, false);
  f.children[0].scale.set(0.05, 0.058, 0.18);
  f.children
    .filter(c => c.isMesh && c.geometry.type === 'ConeGeometry' && c.position.y > 0.05)
    .forEach(c => (c.visible = false));
  {
    const sh = new THREE.Shape();
    sh.moveTo(-0.11, 0);
    for (let i = 0; i <= 12; i++) {
      const z = -0.11 + i * 0.021;
      sh.lineTo(z, 0.028 + (i % 2) * 0.006 + (i > 9 ? 0.008 : 0));
    }
    sh.lineTo(0.145, -0.012);
    sh.lineTo(-0.11, -0.012);
    const dg = new THREE.ShapeGeometry(sh);
    dg.rotateY(-Math.PI / 2);
    const dm = new THREE.Mesh(dg, M(0x6a6a3c, 0.7, {side: THREE.DoubleSide}));
    dm.position.set(0, 0.048, 0);
    f.add(dm);
  }
  const bl = M(0x1a1a12);
  for (const sd of [-1, 1]) {
    part(BOX, bl, sd * 0.046, 0.004, 0.02, 0.006, 0.012, 0.2, f);
    part(SPH, M(0xe8d070, 0.5), sd * 0.034, 0.01, 0.15, 0.008, 0.024, 0.024, f);
    part(SPH, bl, sd * 0.039, 0.01, 0.15, 0.006, 0.014, 0.014, f);
    part(SPH, bl, sd * 0.048, 0.02, -0.06, 0.004, 0.016, 0.018, f);
  }
  return f;
}
function dientudoMesh() {
  const f = fishMesh(0.3, 0xd0d4c8, 0xb8b8a8, false, true);
  f.children[0].scale.set(0.04, 0.058, 0.15);
  const th = M(0xf6f2e8, 0.4);
  for (let k = 0; k < 4; k++)
    for (const sd of [-1, 1]) {
      const t = part(CONE, th, sd * (0.006 + k * 0.002), -0.012, -0.142 + k * 0.006, 0.0018, 0.007, 0.0018, f);
      t.rotation.x = Math.PI;
    }
  part(BOX, M(0x3a3a34), 0, -0.006, -0.135, 0.024, 0.003, 0.02, f);
  for (const sd of [-1, 1])
    part(BOX, M(0x8a9a9a, 0.3, {metalness: 0.4}), sd * 0.0385, 0.004, 0.01, 0.003, 0.007, 0.12, f);
  return f;
}
function mojarritaMesh() {
  const f = fishMesh(0.12, 0xc8ccc0, 0xd83a24, false, true);
  part(SPH, M(0x1a1a1a), 0.012, 0.005, 0.0, 0.008, 0.012, 0.004, f);
  part(SPH, M(0x1a1a1a), -0.012, 0.005, 0.0, 0.008, 0.012, 0.004, f);
  return f;
}
function madrecitaMesh() {
  const f = fishMesh(0.06, 0xb8b098, 0xa09878, false);
  for (const sd of [-1, 1])
    for (let i = 0; i < 5; i++) part(SPH, M(0x3a3424), sd * 0.0095, 0, (i / 5 - 0.45) * 0.035, 0.003, 0.004, 0.003, f);
  return f;
}
function anualMesh(male) {
  const body = male ? 0x3f7a88 : 0x8a7652,
    fin = male ? 0x1f3a48 : 0x6a5a3c;
  const f = fishMesh(0.1, body, fin, false);
  f.children.filter(c => c.isMesh && c.geometry.type === 'ConeGeometry').forEach(c => (c.visible = false));
  f.userData.tail.children.forEach(c => (c.visible = false));
  const fm = M(fin, 0.6, {side: THREE.DoubleSide}),
    dt = M(male ? 0x9ad8e8 : 0x3a2e1c, 0.5, {emissive: male ? 0x2a6070 : 0, emissiveIntensity: 0.4});
  const half = (r, a0) => {
    const g = new THREE.CircleGeometry(r, 14, a0, Math.PI);
    const m = new THREE.Mesh(g, fm);
    m.rotation.y = Math.PI / 2;
    return m;
  };
  const dor = half(0.02, 0);
  dor.position.set(0, 0.016, 0.014);
  f.add(dor);
  const an = half(0.019, Math.PI);
  an.position.set(0, -0.016, 0.014);
  f.add(an);
  const ct = new THREE.Mesh(new THREE.CircleGeometry(0.019, 14), fm);
  ct.rotation.y = Math.PI / 2;
  ct.position.z = 0.018;
  f.userData.tail.add(ct);
  if (male) {
    for (let i = 0; i < 7; i++)
      for (const sd of [-1, 1]) part(BOX, M(0x14262c), sd * 0.0172, 0, -0.028 + i * 0.0095, 0.002, 0.03, 0.003, f);
    for (let i = 0; i < 10; i++) {
      const a = i * 2.4,
        r = 0.008 + (i % 3) * 0.006;
      part(
        SPH,
        dt,
        i % 2 ? 0.002 : -0.002,
        0.024 + Math.sin(a) * r * 0.35,
        0.014 + Math.cos(a) * r * 0.5,
        0.002,
        0.002,
        0.002,
        f
      );
    }
    const edge = new THREE.Mesh(new THREE.RingGeometry(0.016, 0.019, 14), M(0x0a1418, 0.6, {side: THREE.DoubleSide}));
    edge.rotation.y = Math.PI / 2;
    edge.position.z = 0.0185;
    f.userData.tail.add(edge);
  } else {
    for (let i = 0; i < 8; i++)
      for (const sd of [-1, 1])
        part(SPH, M(0x3a2e1c), sd * 0.017, (((i * 7) % 5) - 2) * 0.004, -0.03 + i * 0.008, 0.002, 0.004, 0.004, f);
  }
  return f;
}
function tarariraMesh() {
  const f = fishMesh(0.75, 0x6b6a3a, 0x4a4a28, false);
  for (let i = 0; i < 6; i++)
    part(SPH, M(0x3a3a1e), ((i % 2) - 0.5) * 0.08, ((i % 3) - 1) * 0.05, (i / 6 - 0.5) * 0.5, 0.04, 0.035, 0.06, f);
  const jw = new THREE.Group();
  jw.position.set(0, -0.06, -0.18);
  f.add(jw);
  part(SPH, M(0x5e5c34, 0.5), 0, 0, -0.08, 0.085, 0.025, 0.11, jw);
  const th = M(0xf0ece0, 0.4);
  for (let k = 0; k < 4; k++)
    for (const sd of [-1, 1]) part(CONE, th, sd * 0.055, 0.02, -0.06 - k * 0.03, 0.005, 0.02, 0.005, jw);
  f.userData.jaw = jw;
  for (const sd of [-1, 1]) {
    const pc = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.12, 3), M(0x4a4a28, 0.7, {side: THREE.DoubleSide}));
    pc.scale.set(1, 1, 0.12);
    pc.rotation.set(0, sd * 0.4, sd * 1.3);
    pc.position.set(sd * 0.1, -0.06, -0.12);
    f.add(pc);
  }
  return f;
}
function viejaMesh() {
  const g = new THREE.Group(),
    b = M(0x4a3b2b, 0.7),
    d = M(0x2a2018, 0.8),
    fin = M(0x3b2e22, 0.8, {side: THREE.DoubleSide});
  const body = new THREE.Mesh(new THREE.OctahedronGeometry(1, 1), b);
  body.scale.set(0.16, 0.1, 0.32);
  body.position.set(0, 0.07, -0.06);
  g.add(body);
  part(SPH, b, 0, 0.07, 0.2, 0.07, 0.06, 0.2, g);
  part(SPH, b, 0, 0.07, 0.34, 0.04, 0.04, 0.1, g);
  part(SPH, b, 0, 0.06, -0.28, 0.14, 0.07, 0.17, g);
  part(SPH, d, 0, 0.03, -0.42, 0.07, 0.035, 0.05, g);
  for (let i = 0; i < 12; i++) {
    const z = (Math.random() - 0.5) * 0.6,
      w = 0.13 * (1 - Math.abs(z) / 0.45);
    part(SPH, d, (Math.random() - 0.5) * w, 0.07 + 0.085 * (1 - Math.abs(z) / 0.42), z, 0.02, 0.01, 0.02, g);
  }
  const sail = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.22, 3), fin);
  sail.scale.set(0.1, 1, 1.3);
  sail.position.set(0, 0.2, -0.06);
  g.add(sail);
  for (const s of [-1, 1]) {
    const sh = new THREE.Shape();
    sh.moveTo(0, 0);
    sh.lineTo(s * 0.24, 0.1);
    sh.lineTo(s * 0.2, 0.2);
    sh.lineTo(s * 0.02, 0.16);
    sh.lineTo(0, 0);
    const pg = new THREE.ShapeGeometry(sh);
    pg.rotateX(Math.PI / 2);
    const pec = new THREE.Mesh(pg, fin);
    pec.position.set(s * 0.13, 0.02, -0.22);
    pec.rotation.z = -s * 0.12;
    g.add(pec);
  }
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.2, 3), fin);
  tail.rotation.x = -Math.PI / 2;
  tail.scale.set(0.12, 1, 1);
  tail.position.set(0, 0.07, 0.5);
  g.add(tail);
  g.userData.tail = tail;
  for (const sd of [-1, 1]) {
    part(SPH, M(0xd8c8a0, 0.4), sd * 0.07, 0.115, -0.3, 0.022, 0.018, 0.022, g);
    part(SPH, M(0x111111, 0.3), sd * 0.075, 0.125, -0.305, 0.013, 0.012, 0.013, g);
  }
  return g;
}
function causticTex() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  x.clearRect(0, 0, 128, 128);
  x.strokeStyle = 'rgba(255,255,255,.7)';
  x.lineWidth = 2;
  for (let i = 0; i < 40; i++) {
    x.beginPath();
    x.ellipse(
      Math.random() * 128,
      Math.random() * 128,
      6 + Math.random() * 10,
      4 + Math.random() * 8,
      Math.random() * 3,
      0,
      6.28
    );
    x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(5, 5);
  return t;
}
const UW = {built: {}, ups: [], ents: [], fx: null};
{
  const g = new THREE.Group();
  g.visible = false;
  scene.add(g);
  UW.fx = g;
  const ct = causticTex();
  UW.ct = ct;
  const ceil = new THREE.Mesh(
    new THREE.PlaneGeometry(50, 50),
    new THREE.MeshBasicMaterial({
      map: ct,
      color: 0xcff4f6,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    })
  );
  ceil.rotation.x = Math.PI / 2;
  ceil.position.y = -0.1;
  g.add(ceil);
  UW.ceil = ceil;
  const sh = new THREE.Group();
  for (let i = 0; i < 8; i++) {
    const p = new THREE.Mesh(
      new THREE.PlaneGeometry(1 + Math.random() * 1.4, 6),
      new THREE.MeshBasicMaterial({
        color: 0xe8ffff,
        transparent: true,
        opacity: 0.06,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );
    p.position.set((Math.random() - 0.5) * 14, -2.6, (Math.random() - 0.5) * 14);
    p.rotation.set(0, Math.random() * 3, 0.25);
    sh.add(p);
  }
  g.add(sh);
  UW.shafts = sh;
}