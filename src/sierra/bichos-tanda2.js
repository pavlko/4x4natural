// ===== SEGUNDA TANDA: hornero, chajá, lagarto overo, tortuga pintada, apereá =====
BUILD.hornero = g => {
  const b = birdMesh({
    body: 0xa8652f,
    head: 0x9a5e32,
    belly: 0xdcb58a,
    throat: 0xf0dcc0,
    beak: 0x6a5a48,
    tail: 0xb0703a,
    wing: 0x9a5a2c,
    len: 0.22
  });
  b.userData.wingsAll.forEach(w => {
    w.scale.x = 0.35;
    w.rotation.z = Math.sign(w.position.x) * 1.25;
  });
  g.add(b);
};
BUILD.chaja = (g, L) => {
  for (const off of [
    [-0.45, 0, 0],
    [0.5, 0, 0.35]
  ]) {
    const c = new THREE.Group();
    c.position.set(off[0], off[1], off[2]);
    c.rotation.y = off[0] * 0.6;
    g.add(c);
    const gr = M(0x8d8f93, 0.8),
      dk = M(0x3a3b3e, 0.8);
    part(SPH, gr, 0, 0.78, 0, 0.22, 0.22, 0.36, c);
    const n = part(CYL, gr, 0, 1.02, -0.22, 0.06, 0.3, 0.06, c);
    n.rotation.x = -0.3;
    part(CYL, M(0xf2f2ee), 0, 0.92, -0.25, 0.072, 0.05, 0.072, c);
    part(CYL, dk, 0, 0.98, -0.24, 0.074, 0.05, 0.074, c);
    part(SPH, gr, 0, 1.19, -0.28, 0.08, 0.07, 0.1, c);
    const bk = part(CONE, M(0xa8402e, 0.6), 0, 1.18, -0.4, 0.025, 0.09, 0.025, c);
    bk.rotation.x = -Math.PI / 2;
    part(SPH, M(0xc8302a), 0.052, 1.21, -0.3, 0.02, 0.02, 0.02, c);
    part(SPH, M(0xc8302a), -0.052, 1.21, -0.3, 0.02, 0.02, 0.02, c);
    const cr = part(CONE, gr, 0, 1.3, -0.24, 0.022, 0.1, 0.022, c);
    cr.rotation.x = 0.4;
    const t = part(BOX, dk, 0, 0.74, 0.34, 0.22, 0.06, 0.22, c);
    t.rotation.x = 0.25;
    part(BOX, dk, 0.2, 0.8, 0.05, 0.03, 0.18, 0.4, c);
    part(BOX, dk, -0.2, 0.8, 0.05, 0.03, 0.18, 0.4, c);
    L.push(
      legP(c, M(0xd2552e, 0.7), 0.08, 0.58, 0, 0.58, 0.026),
      legP(c, M(0xd2552e, 0.7), -0.08, 0.58, 0, 0.58, 0.026)
    );
  }
};
BUILD.lagarto = (g, L) => {
  const k = M(0x1d1d1a, 0.7),
    w = M(0xd9d2ad, 0.8);
  part(SPH, k, 0, 0.13, 0, 0.13, 0.085, 0.36, g);
  part(SPH, k, 0, 0.14, -0.42, 0.08, 0.06, 0.13, g);
  part(SPH, M(0xc8bf98, 0.75), 0, 0.12, -0.53, 0.05, 0.04, 0.06, g);
  for (let i = 0; i < 6; i++) part(BOX, w, 0, 0.2, -0.25 + i * 0.1, 0.2 - Math.abs(i - 2.5) * 0.02, 0.02, 0.022, g);
  for (let i = 0; i < 5; i++) {
    part(SPH, w, 0.1, 0.16, -0.2 + i * 0.1, 0.02, 0.015, 0.02, g);
    part(SPH, w, -0.1, 0.16, -0.2 + i * 0.1, 0.02, 0.015, 0.02, g);
  }
  const tl = part(CONE, k, 0, 0.11, 0.75, 0.075, 0.8, 0.075, g);
  tl.rotation.x = Math.PI / 2;
  for (let i = 0; i < 4; i++) part(BOX, w, 0, 0.12, 0.45 + i * 0.17, 0.13 - i * 0.025, 0.1 - i * 0.02, 0.02, g);
  part(SPH, M(0x111111), 0.05, 0.17, -0.45, 0.012, 0.012, 0.012, g);
  part(SPH, M(0x111111), -0.05, 0.17, -0.45, 0.012, 0.012, 0.012, g);
  for (const [x, z] of [
    [0.14, -0.22],
    [-0.14, -0.22],
    [0.14, 0.22],
    [-0.14, 0.22]
  ]) {
    const p = legP(g, k, x, 0.12, z, 0.12, 0.028);
    p.rotation.z = Math.sign(x) * 0.7;
    L.push(p);
  }
};
BUILD.tortuga = g => {
  const mk = (x, z, ry, s) => {
    const t = new THREE.Group();
    t.position.set(x, 0, z);
    t.rotation.y = ry;
    t.scale.setScalar(s);
    g.add(t);
    const sh = M(0x1e1a14, 0.5),
      ye = M(0xd8762a, 0.6);
    part(SPH, sh, 0, 0.07, 0, 0.16, 0.075, 0.2, t);
    part(SPH, M(0x6b6a3a, 0.7), 0, 0.04, 0, 0.15, 0.03, 0.19, t);
    for (let i = 0; i < 4; i++) {
      const l = part(BOX, ye, 0, 0.13, -0.12 + i * 0.08, 0.18 - Math.abs(i - 1.5) * 0.04, 0.006, 0.008, t);
      l.position.y = 0.135 - Math.abs(i - 1.5) * 0.012;
    }
    part(SPH, M(0x2a2a20, 0.7), 0, 0.06, -0.24, 0.045, 0.04, 0.06, t);
    for (const sd of [-1, 1])
      for (const yy of [0.055, 0.075]) part(BOX, ye, sd * 0.03, yy, -0.23, 0.004, 0.006, 0.08, t);
    part(SPH, M(0xd8642a, 0.6), 0.035, 0.07, -0.24, 0.012, 0.018, 0.025, t);
    part(SPH, M(0xd8642a, 0.6), -0.035, 0.07, -0.24, 0.012, 0.018, 0.025, t);
    for (const [x, z] of [
      [0.12, -0.12],
      [-0.12, -0.12],
      [0.12, 0.12],
      [-0.12, 0.12]
    ])
      part(SPH, M(0x3d4a2c, 0.7), x, 0.03, z, 0.04, 0.02, 0.03, t);
  };
  mk(-0.6, 0, Math.PI / 2 + 0.1, 1);
  mk(0.1, 0.01, Math.PI / 2 - 0.15, 0.85);
  mk(0.72, -0.01, -Math.PI / 2 + 0.2, 0.72);
};
BUILD.aperea = (g, L) => {
  const b = M(0x7a6248, 0.9),
    d = M(0x4a3a2a, 0.9);
  part(SPH, b, 0, 0.1, 0, 0.08, 0.075, 0.14, g);
  part(SPH, b, 0, 0.12, -0.14, 0.052, 0.048, 0.072, g);
  part(SPH, M(0x2a1e14), 0, 0.118, -0.205, 0.009, 0.007, 0.006, g);
  part(SPH, d, 0.035, 0.17, -0.12, 0.018, 0.02, 0.01, g);
  part(SPH, d, -0.035, 0.17, -0.12, 0.018, 0.02, 0.01, g);
  part(SPH, M(0x111111), 0.04, 0.135, -0.17, 0.01, 0.01, 0.01, g);
  part(SPH, M(0x111111), -0.04, 0.135, -0.17, 0.01, 0.01, 0.01, g);
  for (const [x, z] of [
    [0.05, -0.07],
    [-0.05, -0.07],
    [0.05, 0.07],
    [-0.05, 0.07]
  ])
    L.push(legP(g, d, x, 0.05, z, 0.05, 0.012));
};
{
  // naranjos criollos y una higuera cerca de la tapera
  const P = PLACES.find(q => q.id === 'tapera'),
    spots = [];
  for (let t = 0; t < 300 && spots.length < 5; t++) {
    const a = rnd() * 6.28,
      r = 12 + rnd() * 14,
      x = P.x + Math.cos(a) * r,
      z = P.z + Math.sin(a) * r;
    if (H(x, z) < 0.5 || slopeAt(x, z) > 0.35 || hitObs(x, z, 3.2)) continue;
    spots.push([x, z]);
    addObs(x, z, 0.35, 1);
  }
  const trunk = M(0x5a4636, 0.95),
    leaf = M(0x2f5a2a, 0.8, {flatShading: true}),
    fig = M(0x5d7a3a, 0.85, {flatShading: true}),
    orange = M(0xf08a1c, 0.5, {emissive: 0x3a1800});
  spots.forEach((p, i) => {
    const g = new THREE.Group();
    g.position.set(p[0], H(p[0], p[1]) - 0.05, p[1]);
    g.rotation.y = rnd() * 6.28;
    scene.add(g);
    if (i < 4) {
      part(CYL, trunk, 0, 0.6, 0, 0.09, 1.2, 0.09, g);
      const c = part(SPH, leaf, 0, 1.9, 0, 1.15, 1.05, 1.15, g);
      c.castShadow = true;
      part(SPH, leaf, 0.5, 1.6, 0.3, 0.7, 0.6, 0.7, g);
      for (let k = 0; k < 26; k++) {
        const a = rnd() * 6.28,
          e = rnd() * 1.1 - 0.35,
          ce = Math.cos(e);
        part(
          SPH,
          orange,
          Math.cos(a) * 1.16 * ce,
          1.9 + Math.sin(e) * 1.06,
          Math.sin(a) * 1.16 * ce,
          0.085,
          0.085,
          0.085,
          g
        );
      }
    } else {
      for (const [dx, rz] of [
        [0, 0],
        [0.25, -0.4],
        [-0.25, 0.45]
      ]) {
        const tr = part(CYL, M(0x8e8a80, 0.9), dx, 0.7, 0, 0.07, 1.4, 0.07, g);
        tr.rotation.z = rz;
      }
      const c = part(SPH, fig, 0, 1.85, 0, 1.5, 0.9, 1.4, g);
      c.castShadow = true;
      part(SPH, fig, 0.8, 1.6, 0.4, 0.8, 0.55, 0.8, g);
      part(SPH, fig, -0.7, 1.65, -0.3, 0.8, 0.55, 0.8, g);
    }
  });
}
// detrás de la cascada: un alero con cerámicas y pinturas
const ALERO = {};
{
  const ax = FALLS.x + 2.2,
    az = FALLS.alz !== undefined ? FALLS.alz : FALLS.z + 3,
    y0 = 0.22,
    g = new THREE.Group();
  g.position.set(ax, y0, az);
  scene.add(g);
  ALERO.x = ax;
  ALERO.y = y0 + 0.5;
  ALERO.z = az;
  const rk = M(0x55524a, 0.95, {flatShading: true}),
    rg = jitter(new THREE.DodecahedronGeometry(1, 1), 0.3);
  const ledge = new THREE.Mesh(rg, rk);
  ledge.scale.set(2.35, 0.3, 1.3);
  ledge.position.set(0, -0.32, 0.1);
  g.add(ledge);
  {
    const sp = M(0x4e4b44, 0.95, {flatShading: true});
    for (const [x, y, z, sx, sy, sz] of [
      [-1.6, -1.3, -0.3, 0.75, 1.2, 0.7],
      [-0.4, -1.6, 0.2, 0.8, 1.4, 0.75],
      [0.8, -1.4, -0.2, 0.7, 1.3, 0.7],
      [1.8, -1.2, 0.3, 0.65, 1.1, 0.65],
      [-2.1, -0.25, 1, 0.5, 0.32, 0.45],
      [-0.9, -0.2, 1.12, 0.55, 0.3, 0.42],
      [0.4, -0.22, 1.15, 0.6, 0.3, 0.42],
      [1.5, -0.2, 1.08, 0.5, 0.32, 0.45],
      [2.25, -0.15, 0.5, 0.42, 0.3, 0.55],
      [-2.3, -0.12, -0.2, 0.4, 0.3, 0.6],
      [2.3, -0.1, -0.7, 0.4, 0.28, 0.5]
    ]) {
      const r = new THREE.Mesh(rg, sp);
      r.scale.set(sx, sy, sz);
      r.position.set(x, y, z);
      r.rotation.y = x * 0.9 + z;
      r.castShadow = true;
      r.receiveShadow = true;
      g.add(r);
    }
  }
  part(BOX, M(0x5c5850, 0.95), 0, -0.06, 0.05, 4.3, 0.12, 2.0, g);
  ALERO.fl = y0;
  const roof = new THREE.Mesh(rg, rk);
  roof.scale.set(2.3, 0.45, 1.25);
  roof.position.set(0, 2.35, -0.1);
  g.add(roof);
  for (const sd of [1]) {
    const wl = new THREE.Mesh(rg, rk);
    wl.scale.set(0.4, 1.3, 0.9);
    wl.position.set(sd * 2.05, 1.05, -0.3);
    g.add(wl);
  }
  {
    const fr = M(0x4e4b44, 0.95, {flatShading: true});
    for (const [x, y, z, sx, sy, sz] of [
      [3.1, 1.2, -1.2, 1.3, 2.4, 2.6],
      [0, 3.35, -1.3, 3.9, 1.25, 2.6],
      [-2.2, 4.4, -2.2, 2.6, 1.6, 2.4],
      [2.4, 4.6, -2.3, 2.5, 1.7, 2.4],
      [0, 5.4, -3, 3.6, 1.6, 2.4],
      [-3.9, 1.6, -3.1, 1.3, 2.4, 1.4],
      [3.7, 3, -2.5, 1.4, 2, 2.2]
    ]) {
      const r = new THREE.Mesh(rg, fr);
      r.scale.set(sx, sy, sz);
      r.position.set(x, y, z);
      r.rotation.y = x * 0.3;
      r.castShadow = true;
      r.receiveShadow = true;
      g.add(r);
    }
  }
  {
    const dk = M(0x2a251f, 1, {side: THREE.DoubleSide});
    const bw = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.6), dk);
    bw.position.set(0, 1.4, -2.2);
    g.add(bw);
  }
  const cv = document.createElement('canvas');
  cv.width = 256;
  cv.height = 128;
  const x = cv.getContext('2d');
  x.clearRect(0, 0, 256, 128);
  x.fillStyle = 'rgba(176,72,40,.85)';
  for (const [hx, hy] of [
    [50, 60],
    [90, 48],
    [200, 64]
  ]) {
    x.beginPath();
    x.ellipse(hx, hy, 10, 13, 0, 0, 7);
    x.fill();
    for (let k = 0; k < 5; k++) {
      x.save();
      x.translate(hx, hy);
      x.rotate(-0.7 + k * 0.35);
      x.fillRect(-2.5, -30, 5, 18);
      x.restore();
    }
  }
  x.strokeStyle = 'rgba(200,150,70,.9)';
  x.lineWidth = 4;
  x.beginPath();
  for (let i = 0; i < 8; i++) x.lineTo(120 + i * 8, 30 + (i % 2) * 14);
  x.stroke();
  x.beginPath();
  x.arc(150, 90, 14, 0, 7);
  x.stroke();
  const pm = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 1.3),
    new THREE.MeshStandardMaterial({map: new THREE.CanvasTexture(cv), roughness: 1, alphaTest: 0.4})
  );
  pm.position.set(0, 1.05, -2.12);
  g.add(pm);
  const pot = (px, pz, s2, col) => {
    const pr = [
      [0, 0],
      [0.12, 0],
      [0.2, 0.08],
      [0.24, 0.2],
      [0.2, 0.32],
      [0.13, 0.38],
      [0.14, 0.44]
    ].map(q => new THREE.Vector2(q[0], q[1]));
    const cvs = document.createElement('canvas');
    cvs.width = 64;
    cvs.height = 32;
    const cx2 = cvs.getContext('2d');
    cx2.fillStyle = col;
    cx2.fillRect(0, 0, 64, 32);
    cx2.strokeStyle = 'rgba(40,22,12,.8)';
    cx2.lineWidth = 2;
    for (let i = 0; i < 64; i += 8) {
      cx2.beginPath();
      cx2.moveTo(i, 10);
      cx2.lineTo(i + 4, 18);
      cx2.lineTo(i + 8, 10);
      cx2.stroke();
    }
    const m = new THREE.Mesh(
      new THREE.LatheGeometry(pr, 14),
      new THREE.MeshStandardMaterial({map: new THREE.CanvasTexture(cvs), roughness: 0.9, side: THREE.DoubleSide})
    );
    m.position.set(px, 0.05, pz);
    m.scale.setScalar(s2);
    g.add(m);
  };
  pot(-0.6, -0.2, 1.1, '#9a5a34');
  pot(0.15, -0.35, 0.85, '#b0703e');
  pot(0.7, -0.1, 1.3, '#8a4a2a');
  const sh = part(SPH, M(0x9a5a34, 0.9), -0.15, 0.06, 0.25, 0.12, 0.05, 0.08, g);
  sh.rotation.z = 0.4;
  {
    const L = new THREE.PointLight(0xdfe8ee, 0, 6, 1.5);
    L.position.set(0, 1.9, 0.9);
    g.add(L);
    ALERO.light = L;
  }
  // campanas (cerámica chaná) y zoolitos de piedra
  const bell = (px, pz, s2) => {
    const pr = [
      [0, 0],
      [0.16, 0],
      [0.15, 0.05],
      [0.11, 0.18],
      [0.08, 0.3],
      [0.06, 0.36],
      [0.03, 0.4],
      [0, 0.41]
    ].map(q => new THREE.Vector2(q[0], q[1]));
    const m = new THREE.Mesh(new THREE.LatheGeometry(pr, 16), M(0xa8643a, 0.85, {side: THREE.DoubleSide}));
    m.position.set(px, 0.0, pz);
    m.scale.setScalar(s2);
    g.add(m);
    for (const sd of [-1, 1]) {
      const ear = part(
        (TOR = TOR || new THREE.TorusGeometry(0.04, 0.012, 6, 10)),
        M(0xa8643a, 0.85),
        px + sd * 0.07 * s2,
        0.33 * s2,
        pz,
        1,
        1,
        1,
        g
      );
      ear.rotation.y = Math.PI / 2;
    }
  };
  let TOR = null;
  bell(-1.3, 0.15, 1.2);
  bell(-0.95, 0.35, 0.9);
  const st = M(0x7c7b72, 0.45),
    hole = M(0x2a2620, 1);
  const zoo = (px, pz, ry, build) => {
    const z = new THREE.Group();
    z.position.set(px, 0.0, pz);
    z.rotation.y = ry;
    g.add(z);
    build(z);
  };
  zoo(0.35, 0.4, 0.4, z => {
    part(SPH, st, 0, 0.09, 0, 0.11, 0.09, 0.16, z);
    part(SPH, st, 0, 0.17, -0.14, 0.06, 0.06, 0.06, z);
    part(CONE, st, 0, 0.17, -0.21, 0.015, 0.05, 0.015, z).rotation.x = -Math.PI / 2;
    const t = part(SPH, st, 0, 0.1, 0.17, 0.08, 0.025, 0.07, z);
    part(SPH, hole, 0, 0.175, 0, 0.055, 0.012, 0.07, z);
  });
  zoo(0.95, 0.45, -0.3, z => {
    part(SPH, st, 0, 0.08, 0, 0.09, 0.08, 0.14, z);
    part(SPH, st, 0, 0.16, -0.13, 0.05, 0.05, 0.05, z);
    part(CONE, st, 0, 0.16, -0.21, 0.012, 0.09, 0.012, z).rotation.x = -Math.PI / 2;
    part(BOX, st, 0, 0.1, 0.17, 0.03, 0.02, 0.1, z);
    part(SPH, hole, 0, 0.155, 0, 0.045, 0.01, 0.06, z);
  });
  zoo(1.45, 0.2, 0.9, z => {
    part(SPH, st, 0, 0.07, 0, 0.09, 0.07, 0.24, z);
    part(SPH, st, 0, 0.11, -0.24, 0.06, 0.05, 0.06, z);
    for (const sd of [-1, 1]) {
      const fl = part(SPH, st, sd * 0.1, 0.03, -0.08, 0.07, 0.015, 0.04, z);
      fl.rotation.y = sd * 0.4;
    }
    const tl = part(SPH, st, 0, 0.04, 0.26, 0.08, 0.015, 0.04, z);
    part(SPH, hole, 0, 0.135, 0, 0.05, 0.012, 0.08, z);
  });
  zoo(0.1, 0.05, 1.7, z => {
    part(SPH, st, 0, 0.07, 0, 0.07, 0.07, 0.26, z);
    const df = part(CONE, st, 0, 0.16, 0, 0.035, 0.12, 0.06, z);
    const tl = part(CONE, st, 0, 0.08, 0.3, 0.05, 0.13, 0.02, z);
    tl.rotation.x = Math.PI / 2;
    for (const sd of [-1, 1]) {
      const p = part(SPH, st, sd * 0.08, 0.03, -0.05, 0.06, 0.012, 0.035, z);
      p.rotation.y = sd * 0.5;
    }
    part(SPH, hole, 0, 0.14, -0.05, 0.04, 0.01, 0.07, z);
  });
  // remo de canoa, huesos de lobo marino, mandíbula de tiburón y astas de ciervo
  {
    const wd = M(0x8a6a44, 0.8),
      bone = M(0xe8e0cc, 0.7),
      tooth = M(0xf4f0e4, 0.5);
    const rm = new THREE.Group();
    rm.position.set(1.75, 0.0, -0.55);
    rm.rotation.set(0, 0, 0.28);
    g.add(rm);
    part(CYL, wd, 0, 0.85, 0, 0.025, 1.5, 0.025, rm);
    const bl = part(SPH, wd, 0, 1.72, 0, 0.09, 0.32, 0.025, rm);
    part(CYL, wd, 0, 0.12, 0, 0.05, 0.08, 0.03, rm);
    for (let i = 0; i < 5; i++) {
      part(SPH, bone, -0.55 + i * 0.12, 0.05, -0.55, 0.045, 0.04, 0.05, g);
      part(CYL, bone, -0.55 + i * 0.12, 0.05, -0.55, 0.012, 0.14, 0.012, g).rotation.z = Math.PI / 2;
    }
    for (let i = 0; i < 4; i++) {
      const rb = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.012, 5, 12, Math.PI * 0.9), bone);
      rb.position.set(-0.55 + i * 0.1, 0.02, -0.35);
      rb.rotation.set(-Math.PI / 2, 0, i * 0.1);
      g.add(rb);
    }
    const jaw = new THREE.Group();
    jaw.position.set(0.0, 0.04, -0.62);
    jaw.rotation.x = -0.25;
    g.add(jaw);
    const jt = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.02, 6, 16, Math.PI), bone);
    jt.rotation.x = 0;
    jaw.add(jt);
    for (let i = 0; i < 9; i++) {
      const a = (i / 8) * Math.PI,
        t = part(CONE, tooth, Math.cos(a) * 0.16, Math.sin(a) * 0.16 - 0.02, 0, 0.014, 0.05, 0.01, jaw);
      t.rotation.z = a - Math.PI / 2;
    }
    for (let i = 0; i < 4; i++) {
      const t = part(CONE, tooth, 0.3 + i * 0.05, 0.02, 0.2 + (i % 2) * 0.04, 0.012, 0.04, 0.01, g);
      t.rotation.x = -Math.PI / 2 + 0.3;
    }
    const an = new THREE.Group();
    an.position.set(-1.7, 0.05, -0.4);
    an.rotation.set(0, 0.6, 0.1);
    g.add(an);
    const am = M(0xcab89a, 0.8);
    const beam = part(CYL, am, 0, 0.0, 0, 0.025, 0.7, 0.025, an);
    beam.rotation.z = 1.25;
    for (const [t, l, a] of [
      [0.15, 0.22, 0.9],
      [0.35, 0.18, 1.2],
      [0.55, 0.2, 0.7]
    ]) {
      const tine = part(CYL, am, -0.33 + t * 1.0, 0.06 + t * 0.1, 0, 0.016, l, 0.016, an);
      tine.rotation.z = a;
    }
    const an2 = an.clone();
    an2.position.set(-1.45, 0.04, 0.1);
    an2.rotation.set(0, -0.5, 0.05);
    g.add(an2);
  }
  g.traverse(o => {
    if (o.isMesh) o.receiveShadow = true;
  });
}
const onAlero = (x, z) => Math.abs(x - ALERO.x) < 1.9 && z - ALERO.z > -0.8 && z - ALERO.z < 1.15;
function aleroInShot() {
  if (SAVE.alero) return false;
  const p = new THREE.Vector3(ALERO.x, ALERO.y, ALERO.z),
    dist = camera.position.distanceTo(p);
  if (dist > 14) return false;
  const v = p.clone().project(camera);
  const aim = v.z < 1 && Math.abs(v.x) < 0.5 && Math.abs(v.y) < 0.5;
  if (!aim) return false;
  if (caveView && caveView.alc) return true;
  {
    const C = camera.position,
      z0 = FALLS.z - 0.4,
      zb = FALLS.zb || FALLS.z + 3,
      zs = y => zb - ((y + 0.4) / 26) * (zb - z0);
    let prev = null,
      blocked = false;
    for (let i = 0; i <= 40; i++) {
      const t = i / 40,
        x = C.x + (p.x - C.x) * t,
        y = C.y + (p.y - C.y) * t,
        z = C.z + (p.z - C.z) * t,
        sg = Math.sign(z - zs(y));
      if (prev !== null && sg !== prev && Math.abs(x - FALLS.x) < 3.5 && y > -0.4 && y < 25.6) {
        blocked = true;
        break;
      }
      prev = sg;
    }
    if (!blocked) return true;
  }
  toastOnce('aleroHint', 'Parece que hay algo escondido detrás del agua… habría que entrar a ver.', 20);
  return false;
}
function aleroFound() {
  SAVE.alero = true;
  save();
  chime();
  setTimeout(() => celebrate('alero'), 300);
}
// hornero con su nido de barro sobre un poste, cerca de la tapera
const HORNO = {};
{
  const P = PLACES.find(q => q.id === 'tapera');
  let px = P.x + 12,
    pz = P.z + 8;
  for (let t = 0; t < 60; t++) {
    const a = t * 0.7,
      r = 10 + t * 0.3,
      x = P.x + Math.cos(a) * r,
      z = P.z + Math.sin(a) * r;
    if (H(x, z) > 0.5 && slopeAt(x, z) < 0.3 && !hitObs(x, z, 2)) {
      px = x;
      pz = z;
      break;
    }
  }
  const h = H(px, pz),
    g = new THREE.Group();
  g.position.set(px, h, pz);
  scene.add(g);
  const wd = M(0x6b5440, 0.95),
    mud = M(0x9a6a42, 0.95);
  part(CYL, wd, 0, 0.85, 0, 0.08, 1.7, 0.08, g);
  part(BOX, wd, 0, 1.72, 0, 0.5, 0.06, 0.4, g);
  {
    const N = new THREE.Group();
    N.position.set(0, 1.75, 0);
    g.add(N);
    const mud2 = M(0x8a5e3a, 0.95, {flatShading: true}),
      dk = M(0x140d08, 1);
    const pc = document.createElement('canvas');
    pc.width = pc.height = 256;
    {
      const x = pc.getContext('2d');
      x.fillStyle = '#9a6a42';
      x.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 1800; i++) {
        const r = Math.random();
        x.fillStyle =
          r < 0.55
            ? 'rgba(70,42,22,' + (0.25 + Math.random() * 0.45) + ')'
            : 'rgba(190,150,105,' + (0.15 + Math.random() * 0.3) + ')';
        const s = 1 + Math.random() * (r < 0.55 ? 3.2 : 2.2);
        x.beginPath();
        x.arc(Math.random() * 256, Math.random() * 256, s, 0, 7);
        x.fill();
      }
    }
    const pt = new THREE.CanvasTexture(pc);
    pt.wrapS = pt.wrapT = THREE.RepeatWrapping;
    pt.repeat.set(2, 1.5);
    const dg = new THREE.SphereGeometry(1, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.55);
    {
      const p = dg.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i),
          y = p.getY(i),
          z = p.getZ(i),
          n =
            x > 0.55 && Math.abs(z) < 0.6 && y < 0.75
              ? 1
              : 1 + 0.035 * Math.sin(x * 9 + z * 7) + 0.025 * Math.sin(y * 13 + x * 5);
        p.setXYZ(i, x * n, y * n, z * n);
      }
      dg.computeVertexNormals();
    }
    const dome = new THREE.Mesh(dg, new THREE.MeshStandardMaterial({map: pt, roughness: 1, color: 0xffffff}));
    dome.scale.set(0.34, 0.3, 0.26);
    N.add(dome);
    part(CYL, mud2, 0, 0.015, 0, 0.34, 0.03, 0.26, N);
    const op = new THREE.Mesh(new THREE.CircleGeometry(1, 16, 0, Math.PI), dk);
    op.scale.set(0.085, 0.15, 1);
    op.rotation.y = Math.PI / 2;
    {
      const og = new THREE.Group();
      og.position.set(0.352, 0.03, 0.02);
      og.rotation.z = 0.3;
      og.add(op);
      N.add(og);
    }
    {
      const tn = new THREE.Mesh(
        new THREE.CylinderGeometry(1, 1, 1, 14, 1, true, 0, Math.PI),
        new THREE.MeshBasicMaterial({color: 0x080503, side: THREE.DoubleSide})
      );
      tn.scale.set(0.075, 0.16, 0.08);
      tn.rotation.set(0, 0, Math.PI / 2);
      tn.position.set(0.27, 0.03, 0.02);
      N.add(tn);
    }

    const sill = part(BOX, mud2, 0.35, 0.022, 0.02, 0.07, 0.025, 0.2, N);
  }
  addObs(px, pz, 0.3);
  HORNO.x = px;
  HORNO.z = pz;
  HORNO.y = h + 1.9;
  const sp = SPECIES.find(s => s.id === 'hornero');
  spawn(sp, px + 2, pz + 1.5);
}
function hornoInShot() {
  const f = SAVE.found.hornero;
  if (!f || f.x2) return false;
  const p = new THREE.Vector3(HORNO.x, HORNO.y, HORNO.z),
    dist = camera.position.distanceTo(p);
  if (dist > 22) return false;
  const v = p.clone().project(camera);
  if (v.z > 1 || Math.abs(v.x) > 0.35 || Math.abs(v.y) > 0.35) return false;
  return 0.7 / (2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) > 0.04;
}
// chajáes en la orilla húmeda de la laguna de las espátulas
{
  const sp = SPECIES.find(s => s.id === 'chaja');
  let p = null;
  for (let t = 0; t < 400 && !p; t++) {
    const a = rnd() * 6.28,
      r = 22 + rnd() * 30,
      x = LAG2.x + Math.cos(a) * r,
      z = LAG2.z + Math.sin(a) * r,
      h = H(x, z);
    if (h > 0.3 && h < 1.6 && slopeAt(x, z) < 0.3 && !hitObs(x, z, 2)) p = [x, z];
  }
  if (p) spawn(sp, p[0], p[1]);
}
{
  const sp = SPECIES.find(s => s.id === 'lagarto'),
    hm = M(0x15100b, 1),
    rk = M(0x77736a, 0.95, {flatShading: true}),
    rg = new THREE.DodecahedronGeometry(1, 0);
  spreadPts(
    3,
    50,
    (x, z) =>
      z > -210 &&
      z < -60 &&
      H(x, z) > 3 &&
      H(x, z) < 16 &&
      slopeAt(x, z) > 0.12 &&
      slopeAt(x, z) < 0.55 &&
      !hitObs(x, z, 1.5)
  ).forEach(p => {
    const a = spawn(sp, p[0], p[1]);
    let bp = null;
    for (let t = 0; t < 40 && !bp; t++) {
      const an = rnd() * 6.28,
        r = 4 + rnd() * 4,
        x = p[0] + Math.cos(an) * r,
        z = p[1] + Math.sin(an) * r;
      if (H(x, z) > 2 && slopeAt(x, z) < 0.6 && !hitObs(x, z, 1.2)) bp = [x, z];
    }
    bp = bp || [p[0] + 5, p[1]];
    a.burrow = bp;
    const h = H(bp[0], bp[1]),
      g = new THREE.Group();
    g.position.set(bp[0], h, bp[1]);
    g.rotation.y = rnd() * 6;
    scene.add(g);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.24, 12), hm);
    hole.rotation.x = -Math.PI / 2;
    hole.scale.set(1.4, 1, 1);
    hole.position.y = 0.03;
    g.add(hole);
    for (const [dx, dz, s2] of [
      [0.35, 0.1, 0.28],
      [-0.32, 0.15, 0.22],
      [0.05, -0.3, 0.2],
      [0.1, 0.32, 0.18]
    ]) {
      const m = new THREE.Mesh(rg, rk);
      m.position.set(dx, s2 * 0.4, dz);
      m.scale.set(s2, s2 * 0.7, s2);
      g.add(m);
    }
  });
}
{
  const sp = SPECIES.find(s => s.id === 'aperea');
  spreadPts(
    3,
    45,
    (x, z) =>
      z > -60 &&
      z < 220 &&
      Math.abs(x - riverX(z)) < riverW(z) * 0.5 + 24 &&
      H(x, z) > 0.3 &&
      H(x, z) < 1.8 &&
      !clearing(x, z) &&
      !hitObs(x, z, 1)
  ).forEach(p => spawn(sp, p[0], p[1]));
}
// tortugas pintadas tomando sol en un tronco caído de la laguna
const TORT = {};
{
  let p = null;
  for (let t = 0; t < 600 && !p; t++) {
    const a = rnd() * 6.28,
      r = 8 + rnd() * 30,
      x = LAG2.x + Math.cos(a) * r,
      z = LAG2.z + Math.sin(a) * r,
      h = H(x, z);
    if (h > -0.6 && h < -0.15) p = [x, z, a];
  }
  if (p) {
    const g = new THREE.Group();
    g.position.set(p[0], -0.12, p[1]);
    g.rotation.y = p[2];
    scene.add(g);
    const log = part(CYL, M(0x5e4836, 0.95), 0, 0, 0, 0.2, 2.6, 0.2, g);
    log.rotation.z = Math.PI / 2;
    log.rotation.y = 0.0;
    part(CYL, M(0x4f3c2c, 0.95), -0.6, 0.18, 0.12, 0.05, 0.5, 0.05, g).rotation.z = -0.7;
    TORT.x = p[0];
    TORT.z = p[1];
    const sp = SPECIES.find(s => s.id === 'tortuga');
    const a = spawn(sp, p[0], p[1]);
    a.y = -0.12 + 0.19;
    a.h = p[2];
    a.g.position.set(a.x, a.y, a.z);
    a.g.rotation.y = a.h;
    a.mode = 'sun';
  }
}
function tortUpdate(a, dt, dc) {
  if (a.mode === 'sun') {
    a.g.position.y = a.y;
    if (dc < 13 || (dc < 24 && Math.abs(car.v) > 6)) {
      a.mode = 'dive';
      a.dt = 0;
    }
    return;
  }
  if (a.mode === 'dive') {
    a.dt += dt;
    a.g.position.y = a.y - a.dt * 0.5;
    a.g.rotation.x = Math.min(0.6, a.dt);
    if (a.dt > 0.9) {
      a.mode = 'gone';
      a.g.visible = false;
      a.gt = 14 + Math.random() * 10;
      a.g.rotation.x = 0;
    }
    return;
  }
  a.gt -= dt;
  if (a.gt <= 0 && dc > 20) {
    a.mode = 'sun';
    a.g.visible = true;
    a.g.position.y = a.y;
  }
}
