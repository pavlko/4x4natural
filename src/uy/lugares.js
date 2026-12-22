// ===== LUGARES CONSTRUIDOS =====
const SPH = new THREE.SphereGeometry(1, 16, 12),
  BOX = new THREE.BoxGeometry(1, 1, 1),
  CYL = new THREE.CylinderGeometry(1, 1, 1, 10),
  CONE = new THREE.ConeGeometry(1, 1, 10);
function part(geo, mat, x, y, z, sx = 1, sy = 1, sz = 1, parent) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  m.castShadow = true;
  m.receiveShadow = true;
  if (parent) parent.add(m);
  return m;
}
let lechuzaPerch;
{
  // tapera + ombú
  const P = PLACES.find(q => q.id === 'tapera'),
    g = new THREE.Group();
  g.position.set(P.x, H(P.x, P.z) - 0.05, P.z);
  g.rotation.y = 0.35;
  scene.add(g);
  const cal = M(0xcdbfa4, 0.95),
    lad = M(0x8f5638, 0.95);
  const walls = [
    [0, 0, -3, 7, 2.9, 0.4],
    [-3.3, 0, 0, 0.4, 2.2, 6],
    [3.3, 0, -0.8, 0.4, 3.4, 4.4],
    [-2.75, 0, 3, 1.5, 1.4, 0.4],
    [2.85, 0, 3, 0.9, 2.0, 0.4]
  ];
  for (const w of walls) {
    part(BOX, cal, w[0], w[4] / 2, w[2], w[3], w[4], w[5], g);
  }
  part(BOX, lad, 1.5, 0.6, -2.75, 1.6, 1.2, 0.12, g);
  part(BOX, lad, -3.08, 1.4, 1.2, 0.12, 0.9, 1.4, g);
  part(BOX, M(0x5b4a3a), 3.3, 3.5, -2.6, 0.6, 0.2, 0.6, g); // cumbrera rota
  g.updateMatrixWorld(true);
  lechuzaPerch = new THREE.Vector3(3.3, 3.62, -2.6);
  g.localToWorld(lechuzaPerch);
  for (const w of walls) {
    const L = Math.max(w[3], w[5]),
      alongX = w[3] > w[5],
      n = Math.max(1, Math.round(L / 0.7));
    for (let i = 0; i < n; i++) {
      const o = -L / 2 + (L * (i + 0.5)) / n,
        v = new THREE.Vector3(w[0] + (alongX ? o : 0), 0, w[2] + (alongX ? 0 : o));
      g.localToWorld(v);
      addObs(v.x, v.z, 0.3);
    }
  }
  // ombú
  const ox = P.x + 12,
    oz = P.z - 7,
    oh = H(ox, oz),
    o = new THREE.Group();
  o.position.set(ox, oh - 0.2, oz);
  scene.add(o);
  const bark = M(0x5e5246, 1);
  ombuTrunk(o, bark);
  const leaf = M(0x2d4a26, 0.95, {flatShading: true});
  [
    [0, 8.2, 0, 5.8, 3, 5.8],
    [3.4, 7.3, 1.5, 3.4, 2.2, 3.2],
    [-3.2, 7.5, -1.2, 3.6, 2.4, 3.4],
    [0.8, 9.6, -1, 3.2, 1.9, 3]
  ].forEach(c => {
    const m = part(jitter(new THREE.IcosahedronGeometry(1, 2), 0.18), leaf, c[0], c[1], c[2], c[3], c[4], c[5], o);
  });
  addObs(ox, oz, 3.2, 1);
}
function ombuTrunk(o, bark) {
  const pts = [
    [3.5, -0.2],
    [3.3, 0.3],
    [2.8, 0.9],
    [2.2, 1.6],
    [1.6, 2.5],
    [1.2, 3.4],
    [0.95, 4.4],
    [0.85, 5.2]
  ].map(p => new THREE.Vector2(p[0], p[1]));
  const m = new THREE.Mesh(jitter(new THREE.LatheGeometry(pts, 16), 0.4), bark);
  m.castShadow = m.receiveShadow = true;
  o.add(m);
  for (const [a, t] of [
    [0, 0.55],
    [2.1, 0.65],
    [4.2, 0.5],
    [1.1, 0.3]
  ]) {
    const br = part(CYL, bark, Math.cos(a) * 1.0, 5.5, Math.sin(a) * 1.0, 0.42, 2.4, 0.42, o);
    br.rotation.set(Math.sin(a) * t, 0, -Math.cos(a) * t);
  }
}
function makeOmbu(x, z, sc) {
  const o = new THREE.Group();
  o.position.set(x, H(x, z) - 0.2, z);
  o.scale.setScalar(sc);
  o.rotation.y = rnd() * 6.28;
  scene.add(o);
  const bark = M(0x5e5246, 1),
    leaf = M(0x2f4c27, 0.95, {flatShading: true});
  ombuTrunk(o, bark);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * 6.28 + rnd();
    const rt = part(CONE, bark, Math.cos(a) * 3.4, 0.15, Math.sin(a) * 3.4, 0.6, 0.5, 1.4, o);
    rt.rotation.set(Math.PI / 2, 0, -a + Math.PI / 2);
  }
  [
    [0, 8.2, 0, 5.8, 3, 5.8],
    [3.4, 7.3, 1.5, 3.4, 2.2, 3.2],
    [-3.2, 7.5, -1.2, 3.6, 2.4, 3.4],
    [0.8, 9.6, -1, 3.2, 1.9, 3]
  ].forEach(c => part(jitter(new THREE.IcosahedronGeometry(1, 2), 0.18), leaf, c[0], c[1], c[2], c[3], c[4], c[5], o));
  addObs(x, z, 3.2 * sc, 1);
}
for (const [ox, oz, sc] of [
  [138, 112, 1],
  [-48, 165, 0.9],
  [62, -62, 1.1],
  [-120, -40, 0.95]
]) {
  let x = ox,
    z = oz;
  for (let r = 0; r < 30; r += 3) {
    if (H(x, z) > 1 && slopeAt(x, z) < 0.3 && !hitObs(x, z, 4) && roadD(x, z) > 8) break;
    x = ox + r;
    z = oz - r * 0.5;
  }
  makeOmbu(x, z, sc);
}
let grutaPos;
const FIRE = {},
  CAVE = {};
let caveView = null,
  caveCool = false,
  caveT = 0,
  caveDeep = false,
  EYE = 0;
{
  // gruta: túnel oscuro de 10 m que se abre a la izquierda en una sala con fuego y pinturas
  const hc = FLATS[2][3],
    g = new THREE.Group();
  g.position.set(CAVE_OX, hc - 0.2, CAVE_Z);
  g.rotation.y = -Math.PI / 2;
  scene.add(g);
  const rk = M(0x6d655b, 0.97, {flatShading: true});
  const R = (x, yy, z, s1, s2, s3) =>
    part(jitter(new THREE.DodecahedronGeometry(1, 1), 0.3), rk, x, yy, z, s1, s2, s3, g);
  const cH = d => 5.2 * (1 - Math.pow(1 - Math.min(1, Math.max(0, d) / 5.5), 2)),
    dC = d => (2 * 5.2 * (1 - Math.min(1, Math.max(0, d) / 5.5))) / 5.5;
  {
    const x0 = -2.8,
      x1 = 12.4,
      z0 = -1.5,
      z1 = 18.4,
      nx = 48,
      nz = 62,
      pos = [],
      idx = [],
      D = [];
    for (let j = 0; j <= nz; j++)
      for (let i = 0; i <= nx; i++) {
        const xl = x0 + (i * (x1 - x0)) / nx,
          zl = z0 + (j * (z1 - z0)) / nz,
          d = caveD(xl, zl);
        D.push(d);
        const n = d > 0 ? (fbm(xl * 0.7 + 3, zl * 0.7, 2) - 0.5) * 0.3 * Math.min(1, d) : 0;
        pos.push(xl, 0.2 + (d > 0 ? cH(d) + n : 0), zl);
      }
    for (let j = 0; j < nz; j++)
      for (let i = 0; i < nx; i++) {
        const a = j * (nx + 1) + i,
          b = a + 1,
          c = a + nx + 1,
          e = c + 1;
        if (D[a] <= 0 && D[b] <= 0 && D[c] <= 0 && D[e] <= 0) continue;
        idx.push(a, c, b, b, c, e);
      }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, M(0x3b332c, 1, {side: THREE.DoubleSide, flatShading: true}));
    m.receiveShadow = true;
    g.add(m);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), M(0x2b231b, 1));
    fl.rotation.x = -Math.PI / 2;
    fl.position.set((x0 + x1) / 2, 0.24, (z0 + z1) / 2);
    g.add(fl);
    const sh = new THREE.Shape();
    sh.moveTo(-2.35, 0);
    for (let i = 0; i <= 24; i++) {
      const x = -2.3 + (4.6 * i) / 24;
      sh.lineTo(x, cH(2.3 - Math.abs(x)) + 0.05);
    }
    sh.lineTo(2.35, 0);
    const vl = new THREE.Mesh(new THREE.ShapeGeometry(sh), new THREE.MeshBasicMaterial({color: 0x060504}));
    vl.position.set(0, 0.2, -1.3);
    vl.rotation.y = Math.PI;
    g.add(vl);
  }
  // piedras de la boca y la frente
  R(-3.2, 2.0, -1.4, 1.2, 2.4, 1.5);
  R(3.2, 2.1, -1.4, 1.2, 2.5, 1.5);
  R(0, 4.2, -1.3, 4.2, 1.2, 1.7);
  R(-1.6, 5.4, 0.5, 2.8, 1.4, 2.4);
  R(1.8, 5.6, 0.8, 2.8, 1.4, 2.4);
  R(0, 6.1, 2.2, 3.6, 1.3, 2.4);
  R(-4, 4, 0.4, 1.5, 2, 1.8);
  R(4, 4.2, 0.5, 1.5, 2.1, 1.8);
  R(-4.4, 0.4, -2.9, 0.7, 0.5, 0.7);
  R(4.2, 0.3, -3.3, 0.5, 0.4, 0.6);
  R(2.2, 0.2, -4.4, 0.4, 0.3, 0.4);
  R(-2.1, 0.15, -4.8, 0.35, 0.25, 0.35);
  // pinturas alrededor del fuego
  const RED = 'rgba(150,48,28,.93)',
    OCH = 'rgba(178,94,42,.9)',
    WHT = 'rgba(226,214,188,.85)',
    DRK = 'rgba(112,34,20,.92)';
  function motif(draw, w, h, seed) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const x = c.getContext('2d');
    x.lineCap = x.lineJoin = 'round';
    draw(x, w, h);
    let sd = seed;
    const r = () => {
      sd = (sd * 16807) % 2147483647;
      return sd / 2147483647;
    };
    x.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < (w * h) / 80; i++) {
      x.fillStyle = 'rgba(0,0,0,' + r() * 0.55 + ')';
      x.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3);
    }
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 4;
    return t;
  }
  const MT = {
    sol: (g, w, h) => {
      const cx = w / 2,
        cy = h / 2,
        R = w * 0.21;
      g.fillStyle = OCH;
      g.beginPath();
      g.arc(cx, cy, R, 0, 7);
      g.fill();
      g.strokeStyle = RED;
      g.lineWidth = w * 0.02;
      for (let rr = R * 0.3; rr < R; rr += R * 0.28) {
        g.beginPath();
        g.arc(cx, cy, rr, 0, 7);
        g.stroke();
      }
      g.lineWidth = w * 0.03;
      g.beginPath();
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * 6.283,
          o = i % 2 ? 1.6 : 1.95;
        g.moveTo(cx + Math.cos(a) * R * 1.15, cy + Math.sin(a) * R * 1.15);
        g.lineTo(cx + Math.cos(a) * R * o, cy + Math.sin(a) * R * o);
      }
      g.stroke();
    },
    zigzag: (g, w, h) => {
      g.strokeStyle = RED;
      g.lineWidth = h * 0.09;
      for (let row = 0; row < 2; row++) {
        g.beginPath();
        const y0 = h * (0.32 + row * 0.36);
        g.moveTo(w * 0.05, y0);
        for (let i = 1; i <= 10; i++) g.lineTo(w * (0.05 + i * 0.09), y0 + (i % 2 ? -1 : 1) * h * 0.13);
        g.stroke();
      }
    },
    nandu: (g, w, h) => {
      const x = w * 0.55,
        y = h * 0.48,
        k = w / 120;
      g.fillStyle = g.strokeStyle = RED;
      g.beginPath();
      g.ellipse(x, y, 22 * k, 14 * k, 0, 0, 7);
      g.fill();
      g.lineWidth = 4 * k;
      g.beginPath();
      g.moveTo(x - 14 * k, y - 6 * k);
      g.quadraticCurveTo(x - 24 * k, y - 30 * k, x - 20 * k, y - 44 * k);
      g.stroke();
      g.beginPath();
      g.arc(x - 20 * k, y - 46 * k, 5 * k, 0, 7);
      g.fill();
      g.beginPath();
      g.moveTo(x - 4 * k, y + 10 * k);
      g.lineTo(x - 8 * k, y + 42 * k);
      g.moveTo(x + 6 * k, y + 10 * k);
      g.lineTo(x + 10 * k, y + 42 * k);
      g.stroke();
    },
    carpincho: (g, w, h) => {
      const x = w * 0.42,
        y = h * 0.55,
        k = w / 100;
      g.fillStyle = g.strokeStyle = DRK;
      g.beginPath();
      g.ellipse(x, y, 26 * k, 15 * k, 0, 0, 7);
      g.fill();
      g.beginPath();
      g.ellipse(x + 26 * k, y - 6 * k, 11 * k, 9 * k, 0, 0, 7);
      g.fill();
      g.lineWidth = 5 * k;
      g.beginPath();
      for (const dx of [-16, -6, 8, 16]) {
        g.moveTo(x + dx * k, y + 10 * k);
        g.lineTo(x + dx * k, y + 24 * k);
      }
      g.stroke();
    },
    venado: (g, w, h) => {
      const x = w * 0.42,
        y = h * 0.58,
        k = w / 115;
      g.fillStyle = g.strokeStyle = RED;
      g.lineWidth = 7 * k;
      g.beginPath();
      g.moveTo(x - 26 * k, y);
      g.lineTo(x + 22 * k, y);
      g.stroke();
      g.lineWidth = 4 * k;
      g.beginPath();
      for (const dx of [-22, -14, 14, 20]) {
        g.moveTo(x + dx * k, y);
        g.lineTo(x + (dx + (dx < 0 ? -3 : 3)) * k, y + 30 * k);
      }
      g.moveTo(x + 22 * k, y);
      g.lineTo(x + 32 * k, y - 22 * k);
      g.moveTo(x - 26 * k, y);
      g.lineTo(x - 32 * k, y - 8 * k);
      g.stroke();
      g.beginPath();
      g.ellipse(x + 36 * k, y - 24 * k, 8 * k, 5 * k, 0.3, 0, 7);
      g.fill();
      g.lineWidth = 3 * k;
      g.beginPath();
      g.moveTo(x + 32 * k, y - 28 * k);
      g.lineTo(x + 26 * k, y - 46 * k);
      g.moveTo(x + 28 * k, y - 38 * k);
      g.lineTo(x + 20 * k, y - 42 * k);
      g.moveTo(x + 36 * k, y - 28 * k);
      g.lineTo(x + 40 * k, y - 46 * k);
      g.moveTo(x + 39 * k, y - 38 * k);
      g.lineTo(x + 46 * k, y - 42 * k);
      g.stroke();
    },
    pastos: (g, w, h) => {
      g.strokeStyle = OCH;
      g.lineWidth = w * 0.022;
      for (let i = 0; i < 9; i++) {
        const x = w * (0.08 + i * 0.105),
          b = h * 0.9;
        g.beginPath();
        g.moveTo(x, b);
        g.quadraticCurveTo(x - w * 0.03, h * 0.5, x - w * 0.06, h * (0.15 + (i % 3) * 0.1));
        g.moveTo(x, b);
        g.quadraticCurveTo(x + w * 0.02, h * 0.55, x + w * 0.05, h * (0.3 + (i % 2) * 0.1));
        g.stroke();
      }
    },
    luna: (g, w, h) => {
      g.fillStyle = WHT;
      g.beginPath();
      g.arc(w * 0.5, h * 0.5, w * 0.36, 0, 7);
      g.fill();
      g.globalCompositeOperation = 'destination-out';
      g.beginPath();
      g.arc(w * 0.66, h * 0.42, w * 0.31, 0, 7);
      g.fill();
      g.globalCompositeOperation = 'source-over';
    },
    gato: (g, w, h) => {
      g.fillStyle = g.strokeStyle = RED;
      g.beginPath();
      g.ellipse(w * 0.48, h * 0.55, w * 0.24, h * 0.14, 0, 0, 7);
      g.fill();
      g.beginPath();
      g.arc(w * 0.76, h * 0.42, w * 0.09, 0, 7);
      g.fill();
      g.beginPath();
      g.moveTo(w * 0.69, h * 0.38);
      g.lineTo(w * 0.7, h * 0.22);
      g.lineTo(w * 0.76, h * 0.35);
      g.lineTo(w * 0.82, h * 0.22);
      g.lineTo(w * 0.84, h * 0.38);
      g.fill();
      g.lineWidth = w * 0.035;
      g.beginPath();
      for (const x of [0.32, 0.38, 0.58, 0.64]) {
        g.moveTo(w * x, h * 0.62);
        g.lineTo(w * x, h * 0.84);
      }
      g.moveTo(w * 0.25, h * 0.52);
      g.quadraticCurveTo(w * 0.06, h * 0.45, w * 0.11, h * 0.22);
      g.stroke();
      g.fillStyle = WHT;
      for (const [x, y] of [
        [0.4, 0.52],
        [0.5, 0.6],
        [0.56, 0.5],
        [0.46, 0.46],
        [0.33, 0.57],
        [0.62, 0.57]
      ]) {
        g.beginPath();
        g.arc(w * x, h * y, w * 0.02, 0, 7);
        g.fill();
      }
    },
    buho: (g, w, h) => {
      g.strokeStyle = RED;
      g.lineWidth = w * 0.04;
      g.beginPath();
      g.moveTo(w * 0.12, h * 0.92);
      g.lineTo(w * 0.88, h * 0.9);
      g.stroke();
      g.lineWidth = w * 0.025;
      g.beginPath();
      for (const x of [0.43, 0.57]) {
        g.moveTo(w * x, h * 0.84);
        g.lineTo(w * (x - 0.03), h * 0.91);
        g.moveTo(w * x, h * 0.84);
        g.lineTo(w * (x + 0.03), h * 0.91);
      }
      g.stroke();
      g.fillStyle = OCH;
      g.beginPath();
      g.ellipse(w * 0.5, h * 0.64, w * 0.21, h * 0.22, 0, 0, 7);
      g.fill();
      g.strokeStyle = RED;
      g.lineWidth = w * 0.03;
      g.beginPath();
      g.ellipse(w * 0.33, h * 0.64, w * 0.08, h * 0.17, 0.15, -1.4, 1.6);
      g.stroke();
      g.beginPath();
      g.ellipse(w * 0.67, h * 0.64, w * 0.08, h * 0.17, -0.15, 1.55, 4.55);
      g.stroke();
      g.fillStyle = WHT;
      for (let i = 0; i < 3; i++)
        for (let j = 0; j < 3; j++) {
          g.beginPath();
          g.ellipse(w * (0.44 + i * 0.06), h * (0.6 + j * 0.07), w * 0.01, h * 0.018, 0, 0, 7);
          g.fill();
        }
      g.fillStyle = OCH;
      g.beginPath();
      g.arc(w * 0.5, h * 0.35, w * 0.2, 0, 7);
      g.fill();
      g.strokeStyle = OCH;
      g.lineWidth = w * 0.022;
      g.beginPath();
      for (const s of [-1, 1])
        for (let i = 0; i < 3; i++) {
          const bx = 0.5 + s * (0.09 + i * 0.028),
            by = 0.235 + i * 0.012;
          g.moveTo(w * bx, h * by);
          g.quadraticCurveTo(w * (bx + s * 0.02), h * (by - 0.05), w * (bx + s * 0.045), h * (by - 0.07 + i * 0.01));
        }
      g.stroke();
      g.strokeStyle = RED;
      g.lineWidth = w * 0.028;
      g.beginPath();
      g.arc(w * 0.5, h * 0.36, w * 0.17, 0, 7);
      g.stroke();
      g.beginPath();
      g.moveTo(w * 0.5, h * 0.24);
      g.lineTo(w * 0.5, h * 0.33);
      g.stroke();
      g.fillStyle = WHT;
      g.beginPath();
      g.arc(w * 0.42, h * 0.35, w * 0.06, 0, 7);
      g.arc(w * 0.58, h * 0.35, w * 0.06, 0, 7);
      g.fill();
      g.fillStyle = DRK;
      g.beginPath();
      g.arc(w * 0.42, h * 0.35, w * 0.028, 0, 7);
      g.arc(w * 0.58, h * 0.35, w * 0.028, 0, 7);
      g.fill();
      g.fillStyle = WHT;
      g.beginPath();
      g.moveTo(w * 0.47, h * 0.4);
      g.lineTo(w * 0.53, h * 0.4);
      g.lineTo(w * 0.5, h * 0.45);
      g.fill();
    },
    pindo: (g, w, h) => {
      g.strokeStyle = OCH;
      g.lineWidth = w * 0.07;
      g.beginPath();
      g.moveTo(w * 0.5, h * 0.98);
      g.quadraticCurveTo(w * 0.45, h * 0.6, w * 0.5, h * 0.26);
      g.stroke();
      g.lineWidth = w * 0.045;
      for (let i = 0; i < 8; i++) {
        const a = -Math.PI * 0.95 + i * ((Math.PI * 0.9) / 7);
        g.beginPath();
        g.moveTo(w * 0.5, h * 0.26);
        g.quadraticCurveTo(
          w * (0.5 + Math.cos(a) * 0.34),
          h * (0.26 + Math.sin(a) * 0.12),
          w * (0.5 + Math.cos(a) * 0.47),
          h * (0.26 + Math.sin(a) * 0.1 + 0.15)
        );
        g.stroke();
      }
    }
  };
  g.updateMatrixWorld(true);
  const dInv = yy => 5.5 * (1 - Math.sqrt(Math.max(0, 1 - yy / 5.2))),
    F0 = Math.atan2(CH.cz - 8, CH.cx);
  const art = (key, deg, yy, sw, shh, cw, chh, inset = 0.14) => {
    return;
    const th = F0 + (deg * Math.PI) / 180,
      d = dInv(yy),
      r = CH.r - d - inset,
      ux = -Math.cos(th),
      uz = -Math.sin(th),
      sl = dC(d);
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(sw, shh),
      new THREE.MeshStandardMaterial({
        map: motif(MT[key], cw || 256, chh || 256, (Math.abs(deg) * 37 + key.length * 101 + 7) | 0),
        transparent: true,
        roughness: 1,
        depthWrite: false
      })
    );
    m.position.set(CH.cx - ux * r, 0.2 + yy, CH.cz - uz * r);
    g.add(m);
    m.lookAt(g.localToWorld(new THREE.Vector3(m.position.x + ux * sl, m.position.y - 1, m.position.z + uz * sl)));
    if (['sp_yarara', 'buho', 'venado', 'sp_puma', 'pindo'].includes(key)) {
      (window.ARTS = window.ARTS || []).push({m, key, cw: cw || 256, chh: chh || 256, ph: 0, on: 0});
    }
  };
  art('sol', 0, 3.3, 2.6, 2.6, 256, 256, 0.32);
  art('zigzag', -20, 0.6, 1.7, 0.6, 256, 92);
  art('zigzag', 20, 0.6, 1.7, 0.6, 256, 92);
  art('nandu', -36, 1.7, 1.4, 1.4);
  art('carpincho', -54, 1.15, 1.5, 1.1, 256, 190);
  art('venado', -71, 1.75, 1.5, 1.4);
  art('pastos', -87, 0.75, 1.6, 0.9, 256, 144);
  art('pastos', -60, 0.45, 1.1, 0.55, 256, 128);
  art('luna', 36, 2.9, 1.2, 1.2);
  art('gato', 53, 1.35, 1.5, 1.1, 256, 190);
  art('buho', 69, 2.05, 1.0, 1.3, 200, 256);
  art('pindo', 87, 1.9, 1.0, 2.2, 128, 280);
  // todos los bichos del juego pintados en las paredes de la sala
  {
    const P =
      (type, o = {}) =>
      (g, w, h) => {
        const k = w / 120,
          c = o.c || RED;
        g.fillStyle = g.strokeStyle = c;
        g.lineCap = 'round';
        const X = w * 0.5,
          Y = h * 0.55;
        if (type === 'cuad') {
          const L = o.len || 26,
            hh = o.ht || 12,
            lg = o.leg || 16;
          g.beginPath();
          g.ellipse(X, Y, L * k, hh * k, 0, 0, 7);
          g.fill();
          g.beginPath();
          g.ellipse(X + (L + 6) * k, Y - (o.neck || 6) * k, (o.head || 8) * k, (o.head || 8) * 0.75 * k, 0, 0, 7);
          g.fill();
          g.lineWidth = 4 * k;
          g.beginPath();
          for (const dx of [-L * 0.7, -L * 0.4, L * 0.4, L * 0.7]) {
            g.moveTo(X + dx * k, Y + hh * 0.6 * k);
            g.lineTo(X + dx * k, Y + (hh * 0.6 + lg) * k);
          }
          if (o.tail) {
            g.moveTo(X - L * k, Y);
            g.quadraticCurveTo(
              X - (L + o.tail * 0.6) * k,
              Y - o.tail * 0.3 * k,
              X - (L + o.tail) * k,
              Y - o.tail * 0.8 * k
            );
          }
          g.stroke();
          if (o.ears) {
            g.beginPath();
            g.moveTo(X + (L + 2) * k, Y - (o.neck || 6) * k - 5 * k);
            g.lineTo(X + (L + 4) * k, Y - (o.neck || 6) * k - 15 * k);
            g.lineTo(X + (L + 8) * k, Y - (o.neck || 6) * k - 6 * k);
            g.fill();
          }
          if (o.stripe) {
            g.fillStyle = WHT;
            g.fillRect(X - L * k, Y - hh * 0.3 * k, L * 2 * k, 3 * k);
          }
          if (o.bands) {
            g.strokeStyle = WHT;
            g.lineWidth = 2 * k;
            for (let i = -2; i <= 2; i++) {
              g.beginPath();
              g.moveTo(X + i * 7 * k, Y - hh * k);
              g.lineTo(X + i * 7 * k, Y + hh * 0.6 * k);
              g.stroke();
            }
          }
        } else if (type === 'ave') {
          const sz = o.s || 1,
            nk = o.neck || 10,
            lg = o.leg || 16;
          g.beginPath();
          g.ellipse(X, Y, 16 * k * sz, 10 * k * sz, -0.2, 0, 7);
          g.fill();
          g.lineWidth = 3.5 * k * sz;
          g.beginPath();
          g.moveTo(X + 10 * k * sz, Y - 5 * k * sz);
          g.lineTo(X + (12 + nk * 0.4) * k * sz, Y - (6 + nk) * k * sz);
          g.stroke();
          g.beginPath();
          g.arc(X + (12 + nk * 0.4) * k * sz, Y - (8 + nk) * k * sz, 5 * k * sz, 0, 7);
          g.fill();
          g.beginPath();
          g.moveTo(X + (16 + nk * 0.4) * k * sz, Y - (9 + nk) * k * sz);
          g.lineTo(X + (16 + nk * 0.4 + (o.beak || 7)) * k * sz, Y - (8 + nk + (o.bdown || 0)) * k * sz);
          g.stroke();
          g.beginPath();
          g.moveTo(X - 14 * k * sz, Y - 2 * k * sz);
          g.lineTo(X - 24 * k * sz, Y - (o.tailUp || 4) * k * sz);
          g.stroke();
          g.lineWidth = 2.5 * k * sz;
          g.beginPath();
          g.moveTo(X - 2 * k * sz, Y + 8 * k * sz);
          g.lineTo(X - 4 * k * sz, Y + (8 + lg) * k * sz);
          g.moveTo(X + 4 * k * sz, Y + 8 * k * sz);
          g.lineTo(X + 6 * k * sz, Y + (8 + lg) * k * sz);
          g.stroke();
          if (o.crest) {
            g.beginPath();
            g.moveTo(X + (12 + nk * 0.4) * k * sz, Y - (12 + nk) * k * sz);
            g.lineTo(X + (9 + nk * 0.4) * k * sz, Y - (20 + nk) * k * sz);
            g.stroke();
          }
        } else if (type === 'vuelo') {
          const sz = o.s || 1;
          g.lineWidth = 5 * k * sz;
          g.beginPath();
          g.moveTo(X - 38 * k * sz, Y - 14 * k * sz);
          g.quadraticCurveTo(X - 18 * k * sz, Y - 20 * k * sz, X, Y);
          g.quadraticCurveTo(X + 18 * k * sz, Y - 20 * k * sz, X + 38 * k * sz, Y - 14 * k * sz);
          g.stroke();
          g.beginPath();
          g.ellipse(X, Y + 2 * k * sz, 6 * k * sz, 9 * k * sz, 0, 0, 7);
          g.fill();
          if (o.tail) {
            g.beginPath();
            g.moveTo(X - 4 * k * sz, Y + 9 * k * sz);
            g.lineTo(X, Y + 20 * k * sz);
            g.lineTo(X + 4 * k * sz, Y + 9 * k * sz);
            g.fill();
          }
        } else if (type === 'serp') {
          g.lineWidth = 6 * k;
          g.beginPath();
          for (let i = 0; i <= 40; i++) {
            const t = i / 40,
              x = X - 40 * k + t * 80 * k,
              y = Y + Math.sin(t * 9) * 12 * k * (1 - t * 0.3);
            i ? g.lineTo(x, y) : g.moveTo(x, y);
          }
          g.stroke();
          g.beginPath();
          g.ellipse(X + 42 * k, Y + Math.sin(9) * 8 * k, 6 * k, 4 * k, 0, 0, 7);
          g.fill();
        } else if (type === 'lag') {
          const L = o.len || 1;
          g.beginPath();
          g.ellipse(X, Y, 22 * k * L, 7 * k, 0, 0, 7);
          g.fill();
          g.beginPath();
          g.ellipse(X + 26 * k * L, Y, 8 * k, 5 * k, 0, 0, 7);
          g.fill();
          g.lineWidth = 4 * k;
          g.beginPath();
          g.moveTo(X - 22 * k * L, Y);
          g.quadraticCurveTo(X - 36 * k * L, Y + 8 * k, X - 46 * k * L, Y - 2 * k);
          for (const [dx, s] of [
            [12, -1],
            [12, 1],
            [-12, -1],
            [-12, 1]
          ]) {
            g.moveTo(X + dx * k * L, Y);
            g.lineTo(X + (dx + 6) * k * L, Y + s * 12 * k);
            g.lineTo(X + (dx + 10) * k * L, Y + s * 12 * k);
          }
          g.stroke();
        } else if (type === 'tort') {
          g.beginPath();
          g.ellipse(X, Y, 20 * k, 15 * k, 0, 0, 7);
          g.fill();
          g.beginPath();
          g.ellipse(X + 24 * k, Y, 6 * k, 5 * k, 0, 0, 7);
          g.fill();
          g.lineWidth = 5 * k;
          g.beginPath();
          for (const [dx, dy] of [
            [12, 12],
            [12, -12],
            [-12, 12],
            [-12, -12]
          ]) {
            g.moveTo(X + dx * k, Y + dy * k);
            g.lineTo(X + dx * 1.4 * k, Y + dy * 1.5 * k);
          }
          g.stroke();
          g.strokeStyle = WHT;
          g.lineWidth = 2 * k;
          g.beginPath();
          g.moveTo(X - 12 * k, Y);
          g.lineTo(X + 12 * k, Y);
          g.moveTo(X, Y - 10 * k);
          g.lineTo(X, Y + 10 * k);
          g.stroke();
        } else if (type === 'sapo') {
          g.beginPath();
          g.ellipse(X, Y, 14 * k, 16 * k, 0, 0, 7);
          g.fill();
          g.beginPath();
          g.arc(X, Y - 18 * k, 8 * k, 0, 7);
          g.fill();
          g.lineWidth = 4 * k;
          g.beginPath();
          for (const s of [-1, 1]) {
            g.moveTo(X + s * 10 * k, Y - 8 * k);
            g.lineTo(X + s * 22 * k, Y - 16 * k);
            g.lineTo(X + s * 26 * k, Y - 24 * k);
            g.moveTo(X + s * 10 * k, Y + 10 * k);
            g.lineTo(X + s * 24 * k, Y + 14 * k);
            g.lineTo(X + s * 22 * k, Y + 28 * k);
          }
          g.stroke();
        } else if (type === 'arana') {
          g.beginPath();
          g.ellipse(X, Y + 6 * k, 10 * k, 13 * k, 0, 0, 7);
          g.fill();
          g.beginPath();
          g.arc(X, Y - 10 * k, 7 * k, 0, 7);
          g.fill();
          g.lineWidth = 3 * k;
          g.beginPath();
          for (let i = 0; i < 4; i++)
            for (const s of [-1, 1]) {
              const yy = Y - 14 * k + i * 6 * k;
              g.moveTo(X + s * 6 * k, yy);
              g.lineTo(X + s * 22 * k, yy - 10 * k + i * 5 * k);
              g.lineTo(X + s * 30 * k, yy + 6 * k + i * 4 * k);
            }
          g.stroke();
        } else if (type === 'cang') {
          g.beginPath();
          g.ellipse(X, Y, 16 * k, 10 * k, 0, 0, 7);
          g.fill();
          g.lineWidth = 3.5 * k;
          g.beginPath();
          for (let i = 0; i < 3; i++)
            for (const s of [-1, 1]) {
              g.moveTo(X + s * 12 * k, Y + (i - 1) * 5 * k);
              g.lineTo(X + s * 26 * k, Y + (i - 1) * 5 * k + 6 * k);
            }
          for (const s of [-1, 1]) {
            g.moveTo(X + s * 10 * k, Y - 8 * k);
            g.lineTo(X + s * 18 * k, Y - 20 * k);
          }
          g.stroke();
          for (const s of [-1, 1]) {
            g.beginPath();
            g.ellipse(X + s * 20 * k, Y - 24 * k, 6 * k, 4 * k, s * 0.5, 0, 7);
            g.fill();
          }
        }
      };
    const SP = {
      ostrero: ['ave', {neck: 4, leg: 12, beak: 9, c: DRK}],
      gaviotin: ['vuelo', {s: 0.9, c: WHT}],
      tucu: ['cuad', {len: 14, ht: 8, leg: 4, c: OCH}],
      lobofino: ['cuad', {len: 28, ht: 10, leg: 4, c: DRK}],
      tortugav: ['tort', {c: DRK}],
      tero: ['ave', {neck: 6, leg: 18, crest: 1}],
      garza: ['ave', {neck: 22, leg: 22, beak: 12, c: WHT}],
      zorro: ['cuad', {len: 24, ht: 10, leg: 14, tail: 24, ears: 1, c: OCH}],
      mulita: ['cuad', {len: 20, ht: 12, leg: 7, bands: 1, c: DRK}],
      yacare: ['lag', {len: 1.4, c: DRK}],
      lobito: ['cuad', {len: 30, ht: 8, leg: 7, tail: 22, c: DRK}],
      espatula: ['ave', {neck: 14, leg: 20, beak: 12, c: 'rgba(216,120,140,.9)'}],
      sirir: ['ave', {neck: 6, leg: 6, s: 0.9, c: OCH}],
      cuervo: ['vuelo', {s: 1.1, c: DRK}],
      aguila: ['vuelo', {s: 1.3, tail: 1, c: RED}],
      bigua: ['ave', {neck: 12, leg: 8, beak: 9, bdown: 3, c: DRK}],
      yarara: ['serp', {c: OCH}],
      arana: ['arana', {c: DRK}],
      cardenal: ['ave', {neck: 4, leg: 8, s: 0.8, crest: 1, c: OCH}],
      federal: ['ave', {neck: 4, leg: 8, s: 0.8, c: RED}],
      dragon: ['ave', {neck: 4, leg: 9, s: 0.75, c: OCH}],
      viudita: ['ave', {neck: 4, leg: 7, s: 0.75, c: WHT}],
      hornero: ['ave', {neck: 4, leg: 10, s: 0.85, c: OCH}],
      chaja: ['ave', {neck: 10, leg: 18, s: 1.2, crest: 1, c: DRK}],
      lagarto: ['lag', {len: 1.1, c: RED}],
      tortuga: ['tort', {c: OCH}],
      aperea: ['cuad', {len: 14, ht: 9, leg: 5, c: OCH}],
      martin: ['vuelo', {s: 0.7, c: RED}],
      lechucita: ['ave', {neck: 2, leg: 14, s: 0.85, c: OCH}],
      dormilon: ['vuelo', {s: 0.9, tail: 1, c: OCH}],
      picaflor: ['vuelo', {s: 0.5, c: RED}],
      zorrillo: ['cuad', {len: 18, ht: 10, leg: 8, tail: 18, stripe: 1, c: DRK}],
      comadreja: ['cuad', {len: 18, ht: 8, leg: 8, tail: 22, c: RED}],
      coipo: ['cuad', {len: 22, ht: 11, leg: 6, tail: 14, c: DRK}],
      sapito: ['sapo', {c: RED}],
      cangrejo: ['cang', {c: OCH}],
      puma: ['cuad', {len: 28, ht: 11, leg: 16, tail: 28, ears: 1, c: RED}]
    };
    window.ROCKART = {P, SP, MT};
    const ids = (typeof SPECIES !== 'undefined' ? SPECIES.map(s => s.id) : Object.keys(SP)).filter(id => SP[id]);
    MT._all = 1;
    const slots = [];
    for (const deg of [-80, -64, -48, -30, 30, 48, 64, 80]) slots.push([deg, 2.75]);
    for (const yy of [0.95, 1.95]) for (const deg of [-100, -116, -132, -148, 98, 112, 126, 140]) slots.push([deg, yy]);
    for (const deg of [-44, -22, 22, 44, -98, 98, -140, 134]) slots.push([deg, 0.32]);
    ids.forEach((id, i) => {
      if (i >= slots.length) return;
      const key = 'sp_' + id,
        d = SP[id];
      MT[key] = P(d[0], d[1]);
      const [deg, yy] = slots[i];
      art(key, deg, yy, yy < 0.5 ? 0.9 : 1.05, yy < 0.5 ? 0.65 : 0.8, 192, 144);
    });
  }
  // fuego en el centro de la sala
  {
    const fg = new THREE.Group();
    fg.position.set(CH.cx, 0.2, CH.cz);
    g.add(fg);
    const lg = M(0x3a2a1c, 1);
    for (let i = 0; i < 3; i++) {
      const l = part(CYL, lg, 0, 0.12, 0, 0.09, 1.3, 0.09, fg);
      l.rotation.set(Math.PI / 2 - 0.25, i * 2.1, 0);
    }
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * 6.28;
      part(
        jitter(new THREE.DodecahedronGeometry(1, 0), 0.2),
        M(0x5a534c, 1, {flatShading: true}),
        Math.cos(a) * 0.75,
        0.08,
        Math.sin(a) * 0.75,
        0.18,
        0.14,
        0.18,
        fg
      );
    }
    const fm = (c, o) =>
      new THREE.MeshBasicMaterial({
        color: c,
        transparent: true,
        opacity: o,
        depthWrite: false,
        blending: THREE.AdditiveBlending
      });
    FIRE.flames = [
      [0, 0.55, 0, 0.32, 1.1, fm(0xff7a1a, 0.85)],
      [0.12, 0.42, 0.08, 0.2, 0.75, fm(0xffc23a, 0.9)],
      [-0.12, 0.4, -0.06, 0.18, 0.7, fm(0xffd25a, 0.9)],
      [0, 0.35, 0, 0.12, 0.5, fm(0xfff2b0, 0.95)]
    ].map(p => {
      const m = new THREE.Mesh(CONE, p[5]);
      m.position.set(p[0], p[1], p[2]);
      m.scale.set(p[3], p[4], p[3]);
      m.userData.b = [p[3], p[4]];
      fg.add(m);
      return m;
    });
    FIRE.light = new THREE.PointLight(0xc4ccd4, 1.7, 11, 1.8);
    FIRE.light.position.set(0, 2.6, 0);
    fg.add(FIRE.light);
    FIRE.dead = true;
    fg.children.forEach(o => {
      if (o !== FIRE.light) o.visible = false;
    });
    // murciélagos: colgados del techo y algunos volando
    {
      const bm = M(0x2a2420, 0.95),
        wm = new THREE.MeshStandardMaterial({color: 0x332b26, roughness: 0.9, side: THREE.DoubleSide});
      FIRE.bats = [];
      for (let i = 0; i < 16; i++) {
        const a = i * 2.39,
          r = 0.6 + (i % 5) * 0.55,
          b = new THREE.Group();
        b.position.set(Math.cos(a) * r, 3.55 + (i % 3) * 0.25 - r * 0.12, Math.sin(a) * r);
        fg.add(b);
        part(SPH, bm, 0, -0.1, 0, 0.05, 0.1, 0.045, b);
        part(CONE, bm, 0, -0.24, 0, 0.06, 0.12, 0.04, b).rotation.x = Math.PI;
        part(CYL, bm, 0, 0.02, 0, 0.006, 0.06, 0.006, b);
      }
      const wg = new THREE.BufferGeometry();
      wg.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(
          [0, 0, -0.05, 0.22, 0, 0.02, 0, 0, 0.07, 0.22, 0, 0.02, 0.13, 0, 0.09, 0, 0, 0.07],
          3
        )
      );
      wg.computeVertexNormals();
      for (let i = 0; i < 5; i++) {
        const b = new THREE.Group();
        fg.add(b);
        part(SPH, bm, 0, 0, 0, 0.04, 0.035, 0.08, b);
        const L = new THREE.Mesh(wg, wm),
          R = new THREE.Mesh(wg, wm);
        R.scale.x = -1;
        b.add(L);
        b.add(R);
        FIRE.bats.push({b, L, R, ph: i * 1.3, r: 1.4 + i * 0.35, h: 2.4 + (i % 3) * 0.5, sp: 0.9 + i * 0.17});
      }
      fg.updateMatrixWorld(true);
      const bp = new THREE.Vector3(0, 3.55, 0);
      fg.localToWorld(bp);
      window.BATP = {
        sp: SPECIES.find(q => q.id === 'vampiro'),
        g: fg,
        x: bp.x,
        y: bp.y - 0.2,
        z: bp.z,
        state: 'idle',
        cave: true
      };
    }
    fg.updateMatrixWorld(true);
    FIRE.pos = new THREE.Vector3();
    fg.getWorldPosition(FIRE.pos);
  }
  CAVE.view = new THREE.Vector3(0, 1.8, 0.2);
  g.localToWorld(CAVE.view);
  grutaPos = new THREE.Vector3(1.2, 5.45, -2.0);
  g.localToWorld(grutaPos);
  for (const p of [
    [-3.2, -1.4, 1.2],
    [3.2, -1.4, 1.2],
    [0, 0.6, 1.6]
  ]) {
    const v = new THREE.Vector3(p[0], 0, p[1]);
    g.localToWorld(v);
    addObs(v.x, v.z, p[2]);
  }
}
// cascada donde nace el arroyo
const FALLS = {x: riverX(-263), z: -263};
const fallTex = (() => {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = 'rgba(215,230,236,.6)';
  g.fillRect(0, 0, 64, 256);
  for (let i = 0; i < 80; i++) {
    const x = Math.random() * 64,
      w = 1 + Math.random() * 3,
      y = Math.random() * 256,
      hh = 20 + Math.random() * 90;
    g.fillStyle = 'rgba(255,255,255,' + (0.4 + Math.random() * 0.55) + ')';
    g.fillRect(x, y, w, hh);
    g.fillRect(x, y - 256, w, hh);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
})();
const fallTex2 = fallTex.clone();
fallTex2.needsUpdate = true;
fallTex2.repeat.set(1.4, 0.8);
{
  const topY = 25.6,
    w = 6.8,
    hgt = topY + 0.4;
  for (const [tex, dz, op] of [
    [fallTex, 0, 0.97],
    [fallTex2, 0.4, 0.8]
  ]) {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, hgt),
      new THREE.MeshStandardMaterial({
        map: tex,
        transparent: true,
        opacity: op,
        roughness: 0.25,
        side: THREE.DoubleSide,
        depthWrite: false,
        emissive: 0x8a9aa2,
        emissiveIntensity: 0.3
      })
    );
    let zb = FALLS.z + 1;
    for (let z = FALLS.z; z < FALLS.z + 9; z += 0.2) {
      if (H(FALLS.x, z) < -0.4 && H(FALLS.x - 2, z) < 0 && H(FALLS.x + 2, z) < 0.3) {
        zb = z;
        break;
      }
    }
    zb = Math.max(zb, FALLS.z + 2.3) + 2.3;
    if (FALLS.alz === undefined) {
      const ax = FALLS.x + 2.2;
      let az = FALLS.z + 3;
      for (let z = FALLS.z; z < FALLS.z + 7; z += 0.1) {
        let mx = -9;
        for (const dx of [-2.1, -1, 0, 1, 2.1])
          for (const dz of [-1.05, -0.5, 0]) mx = Math.max(mx, H(ax + dx, z + dz));
        if (mx < 0.05) {
          az = z;
          break;
        }
      }
      FALLS.alz = az;
    }
    zb = Math.max(zb, FALLS.alz + 2.2);
    FALLS.zb = zb;
    const z0 = FALLS.z - 0.4,
      ang = Math.atan2(zb - z0, hgt);
    m.position.set(FALLS.x, topY - hgt / 2, (z0 + zb) / 2 + dz);
    m.rotation.x = -ang;
    m.scale.y = 1 / Math.cos(ang);
    scene.add(m);
    FALLS.zb = zb;
    if (dz === 0) {
      const veil = new THREE.Mesh(
        new THREE.PlaneGeometry(w * 0.98, hgt),
        new THREE.MeshBasicMaterial({
          color: 0xcdd6da,
          transparent: true,
          opacity: 0.62,
          depthWrite: false,
          side: THREE.DoubleSide
        })
      );
      veil.position.copy(m.position);
      veil.position.z += 0.2;
      veil.rotation.x = -ang;
      veil.scale.y = m.scale.y;
      scene.add(veil);
    }
  }
  const up = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), water.material);
  up.rotation.x = -Math.PI / 2;
  up.position.set(riverX(-282), topY, -284);
  scene.add(up);
}
// selva de quebrada junto a la cascada: helechos, chachíes, laureles, piedras con musgo y enredaderas
{
  const zoneD = (x, z) => {
    if (z < -266 || z > -218) return -1;
    return Math.abs(x - riverX(z)) - riverW(z) * 0.5;
  };
  const rosette = (NF, L, rise, droop, wd, S) => {
    const pos = [],
      nor = [];
    for (let f = 0; f < NF; f++) {
      const a = (f / NF) * 6.283 + (f % 2) * 0.3,
        ca = Math.cos(a),
        sa = Math.sin(a),
        Lf = L * (0.8 + ((f * 7) % 5) * 0.08);
      const P = t => [ca * Lf * t, rise * Math.sin(Math.PI * t * 0.7) - droop * t * t, sa * Lf * t];
      let prev = null;
      for (let i = 0; i <= S; i++) {
        const t = i / S,
          c = P(t),
          w = wd * (1 - t * 0.75) * (i === 0 ? 0.2 : i % 2 ? 1 : 0.4),
          k = w * 0.4,
          L1 = [c[0] - sa * w, c[1] - k, c[2] + ca * w],
          R1 = [c[0] + sa * w, c[1] - k, c[2] - ca * w];
        if (prev) {
          const [pc, pl, pr] = prev;
          const tri = (A, B, C) => {
            pos.push(...A, ...B, ...C, ...A, ...C, ...B);
            for (let q = 0; q < 6; q++) nor.push(ca * 0.3, 1, sa * 0.3);
          };
          tri(pc, pl, L1);
          tri(pc, L1, c);
          tri(pc, c, R1);
          tri(pc, R1, pr);
        }
        prev = [c, L1, R1];
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.normalizeNormals();
    return g;
  };
  // helechos de suelo
  {
    const MAX = 520,
      m = new THREE.InstancedMesh(rosette(9, 1, 0.45, 0.55, 0.17, 8), M(0xffffff, 0.85), MAX);
    let n = 0;
    for (let t = 0; t < 9000 && n < MAX; t++) {
      const z = -266 + rnd() * 48,
        x = riverX(z) + (rnd() < 0.5 ? -1 : 1) * (riverW(z) * 0.5 + 1 + rnd() * 30),
        d = zoneD(x, z),
        h = H(x, z);
      if (d < 1 || h < 0.3 || slopeAt(x, z) > 1.2 || (d > 4 && d < 8 && rnd() < 0.8)) continue;
      const s = 0.6 + rnd() * 0.9;
      dummy.position.set(x, h - 0.05, z);
      dummy.rotation.set((rnd() - 0.5) * 0.2, rnd() * 6.28, (rnd() - 0.5) * 0.2);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      m.setMatrixAt(n, dummy.matrix);
      tmpC.setRGB(0.15 + rnd() * 0.1, 0.36 + rnd() * 0.14, 0.1 + rnd() * 0.07);
      m.setColorAt(n, tmpC);
      n++;
    }
    m.count = n;
    m.receiveShadow = true;
    m.instanceMatrix.needsUpdate = true;
    m.instanceColor.needsUpdate = true;
    scene.add(m);
  }
  // chachí (helecho arborescente)
  {
    const MAX = 18,
      tg = new THREE.CylinderGeometry(0.14, 0.22, 1, 7);
    tg.translate(0, 0.5, 0);
    const tr = new THREE.InstancedMesh(tg, M(0x3b2d20, 1), MAX),
      cr = new THREE.InstancedMesh(rosette(12, 2.1, 0.6, 1.2, 0.32, 12), M(0xffffff, 0.8), MAX);
    let n = 0;
    for (let t = 0; t < 4000 && n < MAX; t++) {
      const z = -266 + rnd() * 44,
        x = riverX(z) + (rnd() < 0.5 ? -1 : 1) * (riverW(z) * 0.5 + 2 + rnd() * 22),
        d = zoneD(x, z),
        h = H(x, z);
      if (
        d < 2 ||
        h < 0.4 ||
        slopeAt(x, z) > 0.9 ||
        (d > 3.5 && d < 8.5) ||
        hitObs(x, z, 3.4) ||
        Math.hypot(x - (CAVE_X + 3), z - CAVE_Z) < 9
      )
        continue;
      const th = 1.4 + rnd() * 2.2,
        s = 0.8 + rnd() * 0.4;
      dummy.position.set(x, h - 0.1, z);
      dummy.rotation.set((rnd() - 0.5) * 0.15, rnd() * 6.28, (rnd() - 0.5) * 0.15);
      dummy.scale.set(s, th, s);
      dummy.updateMatrix();
      tr.setMatrixAt(n, dummy.matrix);
      const top = new THREE.Vector3(0, 1, 0).applyMatrix4(dummy.matrix);
      dummy.position.copy(top);
      dummy.rotation.set(0, rnd() * 6.28, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      cr.setMatrixAt(n, dummy.matrix);
      tmpC.setRGB(0.13 + rnd() * 0.06, 0.33 + rnd() * 0.1, 0.1 + rnd() * 0.05);
      cr.setColorAt(n, tmpC);
      addObs(x, z, 0.3, 1);
      n++;
    }
    for (const m of [tr, cr]) {
      m.count = n;
      m.castShadow = true;
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
      scene.add(m);
    }
  }
  // laureles y canelones: árboles altos de copa oscura
  {
    const MAX = 80,
      wood = mergeGeos([
        tf(new THREE.CylinderGeometry(0.16, 0.28, 4.6, 7), 0, 2.3, 0),
        tf(new THREE.CylinderGeometry(0.07, 0.11, 1.8, 5), 0.6, 3.8, 0, 1, 1, 1, 0, -0.6)
      ]),
      leaf = mergeGeos([
        tf(blob(1.6, 0.4), 0, 5.6, 0, 1.2, 0.75, 1.15),
        tf(blob(1.2, 0.35), 1.3, 4.9, 0.4, 1, 0.7, 1),
        tf(blob(1.1, 0.35), -1.2, 5.1, -0.5, 1, 0.75, 1),
        tf(blob(0.9, 0.3), 0.2, 6.6, 0.6, 1, 0.7, 1)
      ]);
    const wm = new THREE.InstancedMesh(wood, M(0x4a3d33, 0.95), MAX),
      lm = new THREE.InstancedMesh(leaf, M(0xffffff, 0.7, {flatShading: true}), MAX);
    let n = 0;
    for (let t = 0; t < 5000 && n < MAX; t++) {
      const z = -266 + rnd() * 48,
        x = riverX(z) + (rnd() < 0.5 ? -1 : 1) * (riverW(z) * 0.5 + 9 + rnd() * 28),
        d = zoneD(x, z),
        h = H(x, z);
      if (
        d < 8 ||
        h < 0.5 ||
        slopeAt(x, z) > 0.85 ||
        clearing(x, z) ||
        hitObs(x, z, 3.4) ||
        Math.hypot(x - (CAVE_X + 2), z - CAVE_Z) < 9
      )
        continue;
      const s = 0.8 + rnd() * 0.45;
      dummy.position.set(x, h - 0.1, z);
      dummy.rotation.set(0, rnd() * 6.28, 0);
      dummy.scale.set(s, s * (0.9 + rnd() * 0.3), s);
      dummy.updateMatrix();
      wm.setMatrixAt(n, dummy.matrix);
      lm.setMatrixAt(n, dummy.matrix);
      tmpC.setRGB(0.1 + rnd() * 0.05, 0.22 + rnd() * 0.07, 0.09 + rnd() * 0.04);
      lm.setColorAt(n, tmpC);
      addObs(x, z, 0.45 * s, 1);
      n++;
    }
    for (const m of [wm, lm]) {
      m.count = n;
      m.castShadow = true;
      m.receiveShadow = true;
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
      scene.add(m);
    }
  }
  // piedras con musgo alrededor del pozón y las orillas
  {
    const MAX = 150,
      m = new THREE.InstancedMesh(
        jitter(new THREE.DodecahedronGeometry(1, 1), 0.45),
        M(0xffffff, 0.95, {flatShading: true}),
        MAX
      );
    let n = 0;
    const put = (x, z, s) => {
      const h = H(x, z);
      dummy.position.set(x, Math.max(h, -1.5) + s * 0.1, z);
      dummy.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
      dummy.scale.set(s * (0.8 + rnd() * 0.5), s * (0.6 + rnd() * 0.4), s * (0.8 + rnd() * 0.5));
      dummy.updateMatrix();
      m.setMatrixAt(n, dummy.matrix);
      const g = 0.28 + rnd() * 0.1;
      tmpC.setRGB(g, g + 0.06 + rnd() * 0.06, g - 0.04);
      m.setColorAt(n, tmpC);
      n++;
    };
    for (let i = 0; i < 90 && n < 40; i++) {
      const a = rnd() * 6.28,
        r = 5 + rnd() * 9,
        px = FALLS.x + Math.cos(a) * r,
        pz = FALLS.z + 6 + Math.sin(a) * r * 0.7;
      if (pz < FALLS.z + 3 || slopeAt(px, pz) > 0.9) continue;
      put(px, pz, 0.5 + rnd() * 1.6);
    }
    for (let t = 0; t < 3000 && n < MAX; t++) {
      const z = -264 + rnd() * 44,
        x = riverX(z) + (rnd() < 0.5 ? -1 : 1) * (riverW(z) * 0.5 + rnd() * 28),
        d = zoneD(x, z);
      if (d < 0 || (d > 3.5 && d < 8.5) || rnd() < 0.5) continue;
      if (slopeAt(x, z) > 0.9 || z < FALLS.z + 2) continue;
      const s = 0.4 + rnd() * rnd() * 2.2;
      put(x, z, s);
      if (s > 1.6 && d > 8.5) addObs(x, z, s * 0.7, 2);
    }
    m.count = n;
    m.castShadow = true;
    m.receiveShadow = true;
    m.instanceMatrix.needsUpdate = true;
    m.instanceColor.needsUpdate = true;
    scene.add(m);
  }
  // pedregal del lado de la cueva: borde de la cascada, ladera y alrededor de la boca
  {
    const MAX = 150,
      m = new THREE.InstancedMesh(
        jitter(new THREE.DodecahedronGeometry(1, 1), 0.4),
        M(0xffffff, 0.95, {flatShading: true}),
        MAX
      );
    let n = 0;
    const x0 = riverX(-263);
    const mouthFree = (x, z) => x > CAVE_X - 1 && x < CAVE_X + 9 && Math.abs(z - CAVE_Z) < 3.6;
    const put = (x, z, s, col) => {
      if (n >= MAX || mouthFree(x, z)) return;
      const h = H(x, z);
      dummy.position.set(x, h + s * 0.2, z);
      dummy.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
      dummy.scale.set(s * (0.9 + rnd() * 0.4), s * (0.7 + rnd() * 0.5), s * (0.9 + rnd() * 0.4));
      dummy.updateMatrix();
      m.setMatrixAt(n, dummy.matrix);
      const g = 0.36 + rnd() * 0.12;
      tmpC.setRGB(g + 0.02, g, g - 0.03);
      m.setColorAt(n, tmpC);
      n++;
      if (col && s > 1.6) addObs(x, z, s * 0.7, 2);
    };
    for (let dx = -4; dx > -36; dx -= 1.6 + rnd() * 1.2) {
      const x = x0 + dx,
        L = lipZ(x);
      for (let k = 0; k < 3; k++)
        put(x + (rnd() - 0.5) * 1.2, L + 2.2 - k * 1.7 - rnd() * 0.8, 1.2 + rnd() * 2.1, false);
    }
    for (let i = 0; i < 45; i++) {
      const z = -262 + rnd() * 24,
        x = riverX(z) - (riverW(z) * 0.5 + 7 + rnd() * 28);
      if (H(x, z) < 0.5) continue;
      put(x, z, 0.8 + rnd() * rnd() * 2.4, true);
    }
    for (const sd of [-1, 1])
      for (let i = 0; i < 9; i++) {
        const x = CAVE_X - 1.5 + rnd() * 4,
          z = CAVE_Z + sd * (4 + rnd() * 4.5);
        put(x, z, 1 + rnd() * 1.8, false);
      }
    for (let i = 0; i < 7; i++) {
      put(CAVE_X - 3 - rnd() * 6, CAVE_Z + (rnd() - 0.5) * 9, 1.2 + rnd() * 1.6, false);
    }
    m.count = n;
    m.castShadow = true;
    m.receiveShadow = true;
    m.instanceMatrix.needsUpdate = true;
    m.instanceColor.needsUpdate = true;
    scene.add(m);
  }
  // paredón de piedras en la margen opuesta a la cueva
  {
    const MAX = 100,
      m = new THREE.InstancedMesh(
        jitter(new THREE.DodecahedronGeometry(1, 1), 0.4),
        M(0xffffff, 0.95, {flatShading: true}),
        MAX
      );
    let n = 0;
    const x0 = riverX(-263);
    for (let dx = 6.5; dx < 48 && n < MAX; dx += 1.6 + rnd() * 1.2) {
      const x = x0 + dx,
        L = lipZ(x);
      for (let k = 0; k < 3 && n < MAX; k++) {
        const z = L + 2.2 - k * 1.7 - rnd() * 0.8,
          h = H(x, z),
          s = 1.3 + rnd() * 2.2;
        dummy.position.set(x + (rnd() - 0.5) * 1.2, h + s * 0.2, z);
        dummy.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
        dummy.scale.set(s * (0.9 + rnd() * 0.4), s * (0.7 + rnd() * 0.5), s * (0.9 + rnd() * 0.4));
        dummy.updateMatrix();
        m.setMatrixAt(n, dummy.matrix);
        const g = 0.36 + rnd() * 0.12;
        tmpC.setRGB(g + 0.02, g, g - 0.03);
        m.setColorAt(n, tmpC);
        n++;
      }
    }
    m.count = n;
    m.castShadow = true;
    m.receiveShadow = true;
    m.instanceMatrix.needsUpdate = true;
    m.instanceColor.needsUpdate = true;
    scene.add(m);
  }
  // enredaderas con flores de mburucuyá colgando del paredón y las piedras
  {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 512;
    const x = c.getContext('2d');
    x.lineCap = 'round';
    for (let v = 0; v < 6; v++) {
      let px = 20 + v * 42 + rnd() * 10,
        py = 0;
      x.strokeStyle = 'rgba(52,74,34,1)';
      x.lineWidth = 5;
      x.beginPath();
      x.moveTo(px, py);
      const len = 280 + rnd() * 230;
      for (let y = 0; y < len; y += 8) {
        px += Math.sin(y * 0.04 + v) * 2.2;
        x.lineTo(px, y);
      }
      x.stroke();
      px = 20 + v * 42;
      for (let y = 8; y < len; y += 14 + rnd() * 8) {
        const lx = 20 + v * 42 + Math.sin(y * 0.04 + v) * 2.2 * (y / 8) * 0.3 + (rnd() - 0.5) * 6,
          s = 9 + rnd() * 6;
        x.fillStyle = `rgb(${(40 + rnd() * 30) | 0},${(90 + rnd() * 50) | 0},${(30 + rnd() * 25) | 0})`;
        x.beginPath();
        x.ellipse(lx + (rnd() < 0.5 ? -s : s), y, s, s * 0.6, rnd() * 3, 0, 7);
        x.fill();
        if (rnd() < 0.1) {
          const fx = lx + (rnd() - 0.5) * 14;
          x.fillStyle = '#efe9f2';
          x.beginPath();
          x.arc(fx, y, 12, 0, 7);
          x.fill();
          x.strokeStyle = '#6b3fa0';
          x.lineWidth = 2.2;
          x.beginPath();
          for (let k = 0; k < 16; k++) {
            const a = (k / 16) * 6.28;
            x.moveTo(fx + Math.cos(a) * 4, y + Math.sin(a) * 4);
            x.lineTo(fx + Math.cos(a) * 13, y + Math.sin(a) * 13);
          }
          x.stroke();
          x.fillStyle = '#e0c040';
          x.beginPath();
          x.arc(fx, y, 3, 0, 7);
          x.fill();
          x.lineWidth = 5;
        }
      }
    }
    const tex = new THREE.CanvasTexture(c);
    const vm = new THREE.MeshStandardMaterial({map: tex, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.8});
    // uña de gato: enredadera nativa de flores amarillas en forma de campana
    const c2 = document.createElement('canvas');
    c2.width = 256;
    c2.height = 512;
    const y2 = c2.getContext('2d');
    y2.lineCap = 'round';
    for (let v = 0; v < 6; v++) {
      const bx = 22 + v * 42 + rnd() * 8,
        len = 260 + rnd() * 240,
        ph = rnd() * 6,
        X = y => bx + Math.sin(y * 0.035 + ph) * 7;
      y2.strokeStyle = 'rgba(60,70,32,1)';
      y2.lineWidth = 4.5;
      y2.beginPath();
      y2.moveTo(X(0), 0);
      for (let y = 0; y < len; y += 6) y2.lineTo(X(y), y);
      y2.stroke();
      for (let y = 10; y < len; y += 14 + rnd() * 6) {
        const lx = X(y);
        for (const sd of [-1, 1]) {
          y2.fillStyle = `rgb(${(50 + rnd() * 30) | 0},${(100 + rnd() * 45) | 0},${(35 + rnd() * 20) | 0})`;
          y2.beginPath();
          y2.ellipse(lx + sd * 10, y + 2, 10, 5, sd * 0.6, 0, 7);
          y2.fill();
        }
        if (rnd() < 0.22) {
          y2.save();
          const fx0 = lx + (rnd() - 0.5) * 10;
          y2.translate(fx0, y + 4);
          y2.scale(1.7, 1.7);
          const fx = 0,
            fy = 0;
          y2.fillStyle = '#f3c614';
          y2.beginPath();
          y2.moveTo(fx - 2.5, fy);
          y2.lineTo(fx + 2.5, fy);
          y2.lineTo(fx + 7, fy + 14);
          for (let k = 0; k < 5; k++) {
            const ax = fx + 7 - k * 3.5;
            y2.quadraticCurveTo(ax - 0.5, fy + 19, ax - 3.5, fy + 14);
          }
          y2.closePath();
          y2.fill();
          y2.strokeStyle = '#d0870c';
          y2.lineWidth = 1.2;
          y2.beginPath();
          y2.moveTo(fx, fy + 3);
          y2.lineTo(fx, fy + 13);
          y2.moveTo(fx - 2.5, fy + 5);
          y2.lineTo(fx - 4, fy + 13);
          y2.moveTo(fx + 2.5, fy + 5);
          y2.lineTo(fx + 4, fy + 13);
          y2.stroke();
          y2.restore();
          y2.lineWidth = 4.5;
        }
      }
    }
    const vmY = new THREE.MeshStandardMaterial({
      map: new THREE.CanvasTexture(c2),
      alphaTest: 0.5,
      side: THREE.DoubleSide,
      roughness: 0.8
    });
    const hang = (px, py, pz, w, hh, ry, rx, mat) => {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), mat || vm);
      p.position.set(px, py - hh / 2, pz);
      p.rotation.set(rx || 0, ry || 0, 0, 'YXZ');
      scene.add(p);
    };
    const wall = (x, w, hh, mat) => {
      const zt = lipZ(x) - 0.1,
        yb = 26.6 - hh;
      let zb = zt;
      for (let z = zt; z < zt + 8; z += 0.1) {
        const m = Math.min(H(x - w * 0.35, z), H(x, z), H(x + w * 0.35, z));
        if (m <= yb) {
          zb = z;
          break;
        }
      }
      zb -= 0.25;
      const ang = Math.atan2(zb - zt, hh);
      const p = new THREE.Mesh(new THREE.PlaneGeometry(w, hh / Math.cos(ang)), mat || vm);
      p.position.set(x, 26.6 - hh / 2, (zt + zb) / 2);
      p.rotation.set(-ang, 0, 0);
      scene.add(p);
    };
    for (const [dx, w, hh] of [
      [-6, 3.2, 9],
      [-12.5, 3.4, 10],
      [6, 3.2, 10],
      [13, 3.4, 9]
    ])
      wall(FALLS.x + dx, w, hh);
    for (const [dx, w, hh] of [
      [-9.2, 2.8, 10],
      [9.4, 2.8, 9],
      [15.8, 2.6, 7]
    ])
      wall(FALLS.x + dx, w, hh, vmY);
    const cm = new THREE.Vector3(CAVE_X + 0.6, FLATS[2][3] + 5.4, CAVE_Z);
    hang(cm.x, cm.y, cm.z - 2.4, 2.2, 3.4, Math.PI / 2, 0.15);
    hang(cm.x, cm.y, cm.z + 2.6, 2.2, 3, Math.PI / 2, 0.15);
    hang(cm.x - 0.1, cm.y + 0.3, cm.z, 2.4, 2.6, Math.PI / 2, 0.15, vmY);
  }
}
let fallSnd = null;
function updateFalls(dt) {
  fallTex.offset.y += dt * 1.7;
  fallTex2.offset.y += dt * 2.4;
  const d = Math.hypot(car.x - FALLS.x, car.z - FALLS.z);
  if (d < 170) {
    for (let i = 0; i < 3; i++)
      emit(
        FALLS.x + (Math.random() - 0.5) * 7,
        0.3,
        (FALLS.zb || FALLS.z + 2) + 0.3 + Math.random() * 1.5,
        (Math.random() - 0.5) * 2.5,
        1.2 + Math.random() * 2.2,
        0.9 + Math.random() * 2,
        C_WATER,
        1.5,
        1.1
      );
  }
  if (AC) {
    if (!fallSnd) {
      try {
        const s = AC.createBufferSource();
        s.buffer = nzBuf();
        s.loop = true;
        const f = AC.createBiquadFilter();
        f.type = 'lowpass';
        f.frequency.value = 900;
        const g = AC.createGain();
        g.gain.value = 0;
        s.connect(f).connect(g).connect(AC.destination);
        s.start();
        fallSnd = g;
      } catch (e) {}
    }
    if (fallSnd) {
      const ds = DIVE.on ? Math.hypot(DIVE.pos.x - FALLS.x, DIVE.pos.z - FALLS.z) : d;
      fallSnd.gain.setTargetAtTime(
        muted
          ? 0
          : Math.pow(Math.max(0, 1 - ds / (DIVE.on ? 60 : 150)), 2) *
              (DIVE.on ? (DIVE.out ? 0.12 : 0.06) : 0.15) *
              (1 - (window.CAVEF || 0)),
        AC.currentTime,
        0.3
      );
    }
  }
}
// cueva de la mulita
const mulitaHome = SPECIES.find(s => s.id === 'mulita').spots[0];
const BURROW = {x: mulitaHome[0] + 1.2, z: mulitaHome[1]};
{
  const h = H(mulitaHome[0] + 1.2, mulitaHome[1]);
  const g = new THREE.Group();
  g.position.set(mulitaHome[0] + 1.2, h - 0.05, mulitaHome[1]);
  scene.add(g);
  part(SPH, M(0x6b5236, 1), 0, 0, 0, 0.9, 0.35, 0.8, g);
  part(SPH, M(0x120d09, 1), 0, 0.08, -0.55, 0.32, 0.22, 0.2, g);
}
