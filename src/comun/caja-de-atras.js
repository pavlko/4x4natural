// ===== CAJA DE ATRÁS: cuadernos e instrumentos =====
let MATE_TEX = null;
function mateMat(base) {
  if (!MATE_TEX) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const x = c.getContext('2d');
    x.fillStyle = '#fff';
    x.fillRect(0, 0, 256, 128);
    const nd = (cx, cy, sc, col) => {
      x.save();
      x.translate(cx, cy);
      x.scale(sc, sc);
      x.fillStyle = col;
      x.beginPath();
      x.ellipse(0, 0, 16, 9, 0, 0, 7);
      x.fill();
      x.fillRect(10, -22, 3, 16);
      x.beginPath();
      x.ellipse(13, -23, 4, 3, 0, 0, 7);
      x.fill();
      x.beginPath();
      x.moveTo(16, -24);
      x.lineTo(21, -23);
      x.lineTo(16, -21);
      x.fill();
      x.fillRect(-5, 7, 2, 12);
      x.fillRect(3, 7, 2, 12);
      x.beginPath();
      x.moveTo(-15, -2);
      x.lineTo(-22, -7);
      x.lineTo(-20, 2);
      x.fill();
      x.restore();
    };
    nd(70, 70, 1.6, '#7a2414');
    nd(190, 70, 1.6, '#1e140c');
    x.strokeStyle = '#7a2414';
    x.lineWidth = 3;
    x.beginPath();
    for (let i = 0; i <= 16; i++) x.lineTo(i * 16, 104 + (i % 2) * 8);
    x.stroke();
    MATE_TEX = new THREE.CanvasTexture(c);
  }
  return new THREE.MeshStandardMaterial({color: base, map: MATE_TEX, roughness: 0.7});
}
const NB_IC = {
  mio: 'mio',
  campo: 'bichos',
  buceo: 'agua',
  micro: 'micro',
  herbario: 'herbario',
  habitantes: 'habitantes',
  fosiles: 'fosiles'
};
function nbTex(id, col, pg) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = pg ? '#f4ecd8' : col;
  x.fillRect(0, 0, 256, 256);
  if (pg) {
    x.strokeStyle = 'rgba(120,100,70,.35)';
    x.lineWidth = 2;
    for (let y = 40; y < 240; y += 22) {
      x.beginPath();
      x.moveTo(20, y);
      x.lineTo(236, y);
      x.stroke();
    }
  }
  const ink = pg ? col : '#f3e2b0';
  x.fillStyle = ink;
  x.strokeStyle = ink;
  x.lineCap = 'round';
  x.lineJoin = 'round';
  if (id === 'campo') {
    x.beginPath();
    x.ellipse(128, 165, 48, 40, 0, 0, 7);
    x.fill();
    for (const [px, py] of [
      [62, 98],
      [104, 62],
      [152, 62],
      [194, 98]
    ]) {
      x.beginPath();
      x.ellipse(px, py, 20, 24, 0, 0, 7);
      x.fill();
    }
  } else if (id === 'mio') {
    x.beginPath();
    x.moveTo(30, 200);
    x.lineTo(105, 80);
    x.lineTo(150, 140);
    x.lineTo(185, 100);
    x.lineTo(230, 200);
    x.closePath();
    x.fill();
    x.beginPath();
    x.arc(190, 62, 20, 0, 7);
    x.fill();
  } else if (id === 'buceo') {
    x.beginPath();
    x.ellipse(118, 128, 78, 44, 0, 0, 7);
    x.fill();
    x.beginPath();
    x.moveTo(185, 128);
    x.lineTo(236, 82);
    x.lineTo(236, 174);
    x.closePath();
    x.fill();
    x.fillStyle = pg ? '#f4ecd8' : col;
    x.beginPath();
    x.arc(78, 116, 10, 0, 7);
    x.fill();
  } else if (id === 'micro') {
    x.lineWidth = 22;
    x.beginPath();
    x.arc(108, 108, 58, 0, 7);
    x.stroke();
    x.lineWidth = 30;
    x.beginPath();
    x.moveTo(152, 152);
    x.lineTo(222, 222);
    x.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  return t;
}
const NBK = [
  {
    id: 'mio',
    name: 'Mi cuaderno de campo',
    sub: 'Sierras y humedal del este',
    col: '#3f5a36',
    b3: 0x3f5a36,
    band: 0x1e2c1a,
    tabs: ['portada', 'lugares', 'hallazgos', 'logros', 'fotos'],
    has: () => true
  },
  {
    id: 'campo',
    name: 'Libreta de fauna',
    sub: 'Bichos de las sierras y el humedal',
    col: '#7a4a26',
    b3: 0x7a4a26,
    band: 0x2a1a0c,
    tabs: ['fauna', 'aves', 'mamiferos', 'reptiles', 'anfibios', 'invertebrados'],
    has: () => true
  },
  {
    id: 'buceo',
    name: 'Bitácora de buceo',
    sub: 'Bajo el agua',
    col: '#2f6f7a',
    b3: 0x2f6f7a,
    band: 0x16343a,
    tabs: ['aguamap', 'agua'],
    has: () => !!SAVE.mask
  },
  {
    id: 'micro',
    name: 'Libreta del microscopio',
    sub: 'Lo que no se ve a simple vista',
    col: '#56645a',
    b3: 0x56645a,
    band: 0x2a3a32,
    tabs: ['micromap', 'micro'],
    has: () => !!SAVE.micro
  },
  {
    id: 'herbario',
    name: 'Herbario 🛠️',
    sub: 'En desarrollo',
    col: '#b08850',
    b3: 0xb08850,
    band: 0x6a4a22,
    tabs: [
      'herbario',
      'h_arbol',
      'h_palmera',
      'h_arbusto',
      'h_helecho',
      'h_hierba',
      'h_epifita',
      'h_acuatica',
      'h_hongo'
    ],
    has: () => (!!SAVE.dev && !AULA) || COLAB()
  },
  {
    id: 'fosiles',
    name: 'Libreta de fósiles 🛠️',
    sub: 'En desarrollo',
    col: '#8a7a5a',
    b3: 0x8a7a5a,
    band: 0x4a3e2a,
    tabs: ['fosiles'],
    has: () => (!!SAVE.dev && !AULA) || COLAB()
  },
  {
    id: 'habitantes',
    name: 'Los primeros habitantes 🛠️',
    sub: 'En desarrollo',
    col: '#a0522d',
    b3: 0xa0522d,
    band: 0x4a2210,
    tabs: ['habitantes'],
    has: () => (!!SAVE.dev && !AULA) || COLAB()
  }
];
ICP.aguamap = ICP.lugares;
ICP.micromap = ICP.lugares;
let VIEW_NB = 'mio';
const BED = new THREE.Group();
BED.position.set(0, 1.15, 1.68);
truck.userData.body.add(BED);
function bedTool(id, tl, br, bk) {
  if (id === 'campo') {
    part(BOX, bk, 0, 0.055, 0, 0.15, 0.09, 0.07, tl);
    part(BOX, bk, -0.035, 0.11, 0, 0.05, 0.025, 0.05, tl);
    const ln = part(CYL, M(0x2a2a2a, 0.4), 0.015, 0.055, 0.055, 0.035, 0.05, 0.035, tl);
    ln.rotation.x = Math.PI / 2;
    part(CYL, M(0x6a8aa0, 0.1, {metalness: 0.5}), 0.015, 0.055, 0.081, 0.026, 0.004, 0.026, tl).rotation.x =
      Math.PI / 2;
    part(BOX, M(0xc8c4b8, 0.3, {metalness: 0.6}), 0.05, 0.105, -0.01, 0.025, 0.012, 0.02, tl);
  }
  if (id === 'buceo') {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.014, 6, 16), br);
    ring.scale.set(1.25, 0.8, 1);
    ring.position.y = 0.03;
    ring.rotation.x = -Math.PI / 2 + 0.3;
    tl.add(ring);
    part(CYL, M(0xbfe3e8, 0.1, {transparent: true, opacity: 0.5}), 0, 0.03, 0, 0.075, 0.01, 0.05, tl);
    part(BOX, M(0x2a2420, 0.8), 0, 0.02, 0.04, 0.18, 0.015, 0.015, tl);
    const sn = M(0xe8a020, 0.6);
    RODM([0.1, 0.012, -0.02], [0.13, 0.014, -0.03], 0.012, 0.012, sn, tl);
    RODM([0.13, 0.014, -0.03], [0.32, 0.014, -0.06], 0.012, 0.012, sn, tl);
    part(SPH, sn, 0.33, 0.014, -0.06, 0.016, 0.016, 0.016, tl);
  }
  if (id === 'micro') {
    part(BOX, bk, 0, 0.015, 0, 0.11, 0.02, 0.09, tl);
    part(CYL, br, -0.035, 0.08, 0, 0.014, 0.13, 0.014, tl);
    const tb = part(CYL, br, 0, 0.13, 0, 0.018, 0.1, 0.018, tl);
    tb.rotation.z = 0.4;
    part(BOX, bk, 0.012, 0.05, 0, 0.07, 0.008, 0.07, tl);
  }
}
function updateBed() {
  while (BED.children.length) BED.remove(BED.children[0]);
  const wd = M(0x8a6440, 0.85),
    wd2 = M(0x6a4a2e, 0.9),
    br = M(0xb08a3a, 0.35, {metalness: 0.7}),
    bk = M(0x1e1e1e, 0.5);
  // cajón de cuadernos: contra el borde izquierdo y la cabina
  const CW = 0.82,
    cr = new THREE.Group();
  cr.position.set(-0.89 + CW / 2, 0, -0.27);
  BED.add(cr);
  part(BOX, wd, 0, 0.02, 0, CW, 0.04, 0.4, cr);
  for (const sd of [-1, 1]) part(BOX, wd2, sd * (CW / 2 - 0.02), 0.12, 0, 0.04, 0.2, 0.4, cr);
  part(BOX, wd2, 0, 0.12, 0.18, CW, 0.2, 0.04, cr);
  part(BOX, wd2, 0, 0.12, -0.18, CW, 0.2, 0.04, cr);
  // mesa: contra el borde derecho, igual de alta que el cajón, abierta adelante
  const TW = 0.62,
    TH = 0.22,
    tb = new THREE.Group();
  tb.position.set(0.89 - TW / 2, 0, -0.27);
  BED.add(tb);
  part(BOX, wd2, 0, TH - 0.015, 0, TW, 0.03, 0.4, tb);
  for (const sd of [-1, 1]) part(BOX, wd2, sd * (TW / 2 - 0.02), TH / 2, 0, 0.04, TH, 0.4, tb);
  part(BOX, wd2, 0, TH / 2, -0.19, TW, TH, 0.02, tb);
  const op = SAVE.openNb || null;
  let bi = 0;
  NBK.forEach((n, i0) => {
    if (!n.has() || op === n.id) return;
    const i = bi++;
    const nb = new THREE.Group();
    nb.userData.nb = n.id;
    nb.position.set(-CW / 2 + 0.08 + i * 0.112, 0.2, 0);
    nb.rotation.z = i % 2 ? 0.04 : -0.04;
    cr.add(nb);
    part(BOX, M(n.b3, 0.7), 0, 0, 0, 0.1, 0.32, 0.28, nb);
    part(BOX, M(n.band, 0.7), 0, 0, 0.11, 0.105, 0.32, 0.02, nb);
    const sp = new THREE.Mesh(
      new THREE.PlaneGeometry(0.2, 0.2),
      new THREE.MeshStandardMaterial({map: nbTex(n.id, n.col, false), roughness: 0.8})
    );
    sp.rotation.y = Math.PI / 2;
    sp.position.set(0.051, 0.03, 0);
    nb.add(sp);
    const lm = new THREE.Mesh(
      new THREE.PlaneGeometry(0.085, 0.085),
      new THREE.MeshStandardMaterial({map: nbTex(n.id, n.col, false), roughness: 0.8})
    );
    lm.position.set(0, 0.06, 0.1215);
    nb.add(lm);
  });
  // fila de adelante: termo, mate y los instrumentos (el del cuaderno abierto va debajo de la mesa)
  const row = [];
  NBK.forEach(n => {
    if (n.has() && n.id !== op) row.push(n.id);
  });
  {
    const mg = new THREE.Group();
    mg.position.set(0.1, 0, -0.27);
    BED.add(mg);
    const cv = document.createElement('canvas');
    cv.width = 256;
    cv.height = 112;
    const x = cv.getContext('2d');
    x.fillStyle = '#b8946a';
    x.fillRect(0, 0, 256, 112);
    for (let i = 0; i < 500; i++) {
      x.fillStyle =
        'rgba(' +
        ((90 + Math.random() * 60) | 0) +
        ',' +
        ((60 + Math.random() * 40) | 0) +
        ',30,' +
        Math.random() * 0.12 +
        ')';
      x.fillRect(Math.random() * 256, Math.random() * 112, 2, 2);
    }
    x.strokeStyle = 'rgba(60,36,16,.6)';
    x.setLineDash([6, 5]);
    x.lineWidth = 3;
    x.strokeRect(8, 8, 240, 96);
    x.setLineDash([]);
    x.fillStyle = '#4a2c14';
    x.save();
    x.translate(52, 64);
    x.scale(1.1, 1.1);
    x.beginPath();
    x.ellipse(0, 0, 16, 9, 0, 0, 7);
    x.fill();
    x.fillRect(10, -22, 3, 16);
    x.beginPath();
    x.ellipse(13, -23, 4, 3, 0, 0, 7);
    x.fill();
    x.beginPath();
    x.moveTo(16, -24);
    x.lineTo(21, -23);
    x.lineTo(16, -21);
    x.fill();
    x.fillRect(-5, 7, 2, 12);
    x.fillRect(3, 7, 2, 12);
    x.beginPath();
    x.moveTo(-15, -2);
    x.lineTo(-22, -7);
    x.lineTo(-20, 2);
    x.fill();
    x.restore();
    x.font = 'bold 24px serif';
    x.fillText('SAFARI', 98, 52);
    x.fillText('GAUCHO', 92, 82);
    const tx = new THREE.CanvasTexture(cv),
      lm = new THREE.MeshStandardMaterial({color: 0xffffff, map: tx, roughness: 1}),
      side = M(0xa8845a, 1);
    const W2 = 0.32,
      D2 = 0.2,
      H2 = 0.14;
    const fr = new THREE.Mesh(new THREE.PlaneGeometry(W2, H2), lm);
    fr.position.set(0, H2 / 2, D2 / 2 + 0.001);
    mg.add(fr);
    part(BOX, side, 0, H2 / 2, D2 / 2 - 0.006, W2, H2, 0.012, mg);
    part(BOX, side, 0, H2 / 2, -D2 / 2 + 0.006, W2, H2, 0.012, mg);
    for (const sd of [-1, 1]) part(BOX, side, sd * (W2 / 2 - 0.006), H2 / 2, 0, 0.012, H2, D2, mg);
    part(BOX, side, 0, 0.006, 0, W2, 0.012, D2, mg);
    {
      const hd = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.01, 6, 16, Math.PI), M(0x7a5a38, 0.9));
      hd.position.set(0, H2 - 0.01, 0);
      mg.add(hd);
    }
  }
  const pos = ['termo', 'mate'].map((id, k) => [id, 0.03 + k * 0.15, -0.27]);
  row.forEach((id, k) => pos.push([id, -0.72 + k * 0.26, 0.28]));
  if (op && NBK.find(q => q.id === op && q.has())) pos.push([op, 0.58, 0.2]);
  pos.forEach(([id, px, pz]) => {
    const tl = new THREE.Group();
    tl.position.set(px, 0, pz);
    BED.add(tl);
    if (id === 'termo') {
      part(CYL, M(0x3f6a2a, 0.5), 0, 0.14, 0, 0.05, 0.28, 0.05, tl);
      part(CYL, M(0x2a2a2a, 0.5), 0, 0.3, 0, 0.042, 0.04, 0.042, tl);
      part(CYL, M(0xc8c4b8, 0.3, {metalness: 0.6}), 0, 0.025, 0, 0.052, 0.05, 0.052, tl);
    } else if (id === 'mate') {
      part(SPH, mateMat(0x9a7a4a), 0, 0.06, 0, 0.06, 0.07, 0.06, tl);
      part(CYL, M(0xc8b080, 0.4, {metalness: 0.4}), 0, 0.12, 0, 0.045, 0.015, 0.045, tl);
      part(CYL, M(0x3f6a2a, 0.9), 0, 0.128, 0, 0.04, 0.005, 0.04, tl);
      const bo = part(CYL, M(0xd8d4c8, 0.35, {metalness: 0.35}), 0.012, 0.17, 0, 0.006, 0.12, 0.006, tl);
      bo.rotation.z = -0.2;
    } else bedTool(id, tl, br, bk);
  });
  if (op) {
    const n = NBK.find(q => q.id === op);
    if (n && n.has()) {
      const ob = new THREE.Group();
      ob.userData.nb = n.id;
      ob.position.set(0, TH + 0.045, 0);
      ob.rotation.set(0.26, 0, 0);
      tb.add(ob);
      const cm = M(n.b3, 0.7),
        pg = M(0xf4ecd8, 0.9);
      for (const sd of [-1, 1]) {
        const half = new THREE.Group();
        half.rotation.z = -sd * 0.12;
        ob.add(half);
        part(BOX, cm, sd * 0.13, 0, 0, 0.26, 0.014, 0.34, half);
        part(BOX, pg, sd * 0.125, 0.012, 0, 0.24, 0.012, 0.31, half);
        const pp = new THREE.Mesh(
          new THREE.PlaneGeometry(0.22, 0.22),
          new THREE.MeshStandardMaterial({map: nbTex(n.id, n.col, true), roughness: 0.9})
        );
        pp.rotation.x = -Math.PI / 2;
        pp.position.set(sd * 0.125, 0.0195, 0);
        half.add(pp);
      }
    }
  }
  BED.traverse(o => {
    if (o.isMesh) o.castShadow = true;
  });
}
updateBed();
function clearSpot(cx, cz, R) {
  const m4 = new THREE.Matrix4(),
    v = new THREE.Vector3(),
    z0 = new THREE.Matrix4().makeScale(0, 0, 0);
  scene.traverse(o => {
    if (!o.isInstancedMesh) return;
    let ch = false;
    for (let i = 0; i < o.count; i++) {
      o.getMatrixAt(i, m4);
      v.setFromMatrixPosition(m4);
      if (Math.hypot(v.x - cx, v.z - cz) < R) {
        o.setMatrixAt(i, z0);
        ch = true;
      }
    }
    if (ch) o.instanceMatrix.needsUpdate = true;
  });
  for (const [k, arr] of GRID) {
    for (let i = arr.length - 1; i >= 0; i--) {
      const q = arr[i];
      if (q.r < 2.6 && Math.hypot(q.x - cx, q.z - cz) < R) arr.splice(i, 1);
    }
  }
}
clearSpot(CAVE_X, CAVE_Z, 6);
HERO_TREES.forEach(T => {
  clearSpot(T.x, T.z, 5.5);
  addObs(T.x, T.z, 0.7);
});
clearSpot(PLACES.find(p => p.id === 'gruta').x, PLACES.find(p => p.id === 'gruta').z, 4);