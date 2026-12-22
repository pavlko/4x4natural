// ===== TERCERA TANDA =====
const SPUPD = {};
BUILD.martin = g => {
  const b = birdMesh({
    body: 0x5f7f9a,
    head: 0x56768f,
    belly: 0xb5532a,
    throat: 0xf2f0ea,
    crest: 0x56768f,
    beak: 0x2a2a2a,
    longBeak: 1,
    wing: 0x58748c,
    tail: 0x4f6a82,
    len: 0.3
  });
  {
    const cm = M(0x56768f, 0.7);
    for (const [x, y, z, r] of [
      [0, 0.47, -0.06, 0.5],
      [0.04, 0.45, -0.02, 0.7],
      [-0.04, 0.45, -0.02, 0.7],
      [0, 0.44, 0.02, 0.9]
    ]) {
      const c = part(CONE, cm, x, y, z, 0.035, 0.14, 0.03, b);
      c.rotation.x = r;
    }
  }
  b.userData.wingsAll.forEach(w => {
    w.scale.x = 0.35;
    w.rotation.z = Math.sign(w.position.x) * 1.25;
  });
  g.add(b);
  g.userData.wingsAll = b.userData.wingsAll;
};
BUILD.lechucita = g => {
  const b = M(0x8a6a48, 0.85),
    w = M(0xe8dcc4, 0.85),
    k = M(0x1a1410),
    y = M(0xe8c22a, 0.5);
  part(SPH, b, 0, 0.2, 0, 0.09, 0.12, 0.08, g);
  part(SPH, w, 0, 0.17, -0.05, 0.07, 0.09, 0.04, g);
  for (let i = 0; i < 22; i++) {
    const a = Math.random() * 6.28,
      yy = 0.12 + Math.random() * 0.16,
      rr = 0.085 * Math.sqrt(Math.max(0, 1 - ((yy - 0.2) / 0.13) ** 2));
    part(SPH, w, Math.cos(a) * rr, yy, Math.sin(a) * rr * 0.9, 0.011, 0.011, 0.008, g);
  }
  const hg = new THREE.Group();
  hg.position.set(0, 0.34, 0);
  g.add(hg);
  part(SPH, b, 0, 0, 0, 0.075, 0.065, 0.07, hg);
  part(SPH, y, 0.03, 0.005, -0.065, 0.016, 0.016, 0.01, hg);
  part(SPH, y, -0.03, 0.005, -0.065, 0.016, 0.016, 0.01, hg);
  part(SPH, k, 0.03, 0.005, -0.073, 0.007, 0.007, 0.005, hg);
  part(SPH, k, -0.03, 0.005, -0.073, 0.007, 0.007, 0.005, hg);
  part(SPH, w, 0, -0.03, -0.06, 0.04, 0.015, 0.02, hg);
  part(CONE, M(0x3a3028, 0.5), 0, -0.012, -0.074, 0.009, 0.028, 0.009, hg).rotation.x = Math.PI;
  const LL = [];
  for (const s of [-1, 1]) {
    const p = new THREE.Group();
    p.position.set(s * 0.03, 0.11, 0);
    g.add(p);
    part(CYL, M(0xc9b48a), 0, -0.06, 0, 0.01, 0.12, 0.01, p);
    part(SPH, M(0xc9b48a), 0, -0.115, -0.012, 0.018, 0.006, 0.022, p);
    LL.push(p);
  }
  g.userData.head = hg;
  g.userData.tick = (t, dt, a) => {
    const ph = (t + a.phase * 2) % 12,
      u = ph < 2.2 ? Math.sin((Math.PI * ph) / 2.2) : 0;
    LL[1].rotation.x = -u * 1.1;
    LL[1].position.y = 0.11 + u * 0.03;
  };
};
BUILD.dormilon = g => {
  const b = birdMesh({
    eye: 1.8,
    body: 0x7a6650,
    head: 0x6e5c48,
    belly: 0x8a7660,
    wing: 0x6a5642,
    tail: 0x5e4c3a,
    throat: 0xc9b48a,
    beak: 0x3a3028,
    len: 0.26
  });
  b.scale.set(1, 0.7, 1);
  b.userData.wingsAll.forEach(w => {
    w.scale.x = 0.35;
    w.rotation.z = Math.sign(w.position.x) * 1.25;
  });
  for (const s of [-1, 1]) {
    const t = part(BOX, M(0x5e4c3a, 0.8), s * 0.03, 0.2, 0.38, 0.03, 0.01, 0.35, b);
    t.rotation.y = s * 0.15;
  }
  g.add(b);
  g.userData.wingsAll = b.userData.wingsAll;
};
BUILD.picaflor = g => {
  const b = birdMesh({
    body: 0x2f7a3e,
    head: 0x3a9a50,
    belly: 0x48b860,
    throat: 0x2fb0a0,
    beak: 0xd8302a,
    longBeak: 1,
    wing: 0x2a3a30,
    tail: 0x1f2f5a,
    len: 0.11
  });
  {
    const L = 0.11,
      tip = part(CONE, M(0x141414, 0.4), 0, L * 1.22, -L * 1.02, L * 0.025, L * 0.12, L * 0.025, b);
    tip.rotation.x = -Math.PI / 2;
  }
  g.add(b);
  g.userData.wingsAll = b.userData.wingsAll;
};
BUILD.zorrillo = (g, L) => {
  const k = M(0x151515, 0.85),
    w = M(0xf2f2ee, 0.85);
  part(SPH, k, 0, 0.17, 0, 0.12, 0.11, 0.25, g);
  part(SPH, k, 0, 0.17, -0.27, 0.07, 0.065, 0.09, g);
  part(SPH, w, 0, 0.24, -0.28, 0.02, 0.03, 0.08, g);
  for (const s of [-1, 1]) part(BOX, w, s * 0.06, 0.26, 0.02, 0.03, 0.02, 0.4, g);
  const tg = new THREE.Group();
  tg.position.set(0, 0.2, 0.24);
  g.add(tg);
  part(SPH, k, 0, 0.04, 0.16, 0.08, 0.08, 0.2, tg);
  part(SPH, w, 0, 0.08, 0.26, 0.05, 0.05, 0.1, tg);
  g.userData.tail = tg;
  tg.rotation.x = 0.3;
  for (const [x, z] of [
    [0.07, -0.15],
    [-0.07, -0.15],
    [0.07, 0.14],
    [-0.07, 0.14]
  ])
    L.push(legP(g, k, x, 0.1, z, 0.1, 0.025));
};
BUILD.comadreja = (g, L) => {
  const gr = M(0x9a9a92, 0.9),
    w = M(0xf0ece2, 0.9),
    k = M(0x1a1a1a, 0.9),
    p = M(0xe8b8b0, 0.8);
  const bd = new THREE.Group();
  g.add(bd);
  part(SPH, gr, 0, 0.16, 0, 0.11, 0.1, 0.22, bd);
  part(SPH, w, 0, 0.17, -0.27, 0.06, 0.055, 0.1, bd);
  part(SPH, p, 0, 0.15, -0.37, 0.015, 0.015, 0.015, bd);
  part(SPH, k, 0.045, 0.24, -0.24, 0.03, 0.035, 0.01, bd);
  part(SPH, k, -0.045, 0.24, -0.24, 0.03, 0.035, 0.01, bd);
  const t = part(CONE, p, 0, 0.12, 0.45, 0.025, 0.45, 0.025, bd);
  t.rotation.x = Math.PI / 2;
  g.userData.body = bd;
  for (const [x, z] of [
    [0.07, -0.12],
    [-0.07, -0.12],
    [0.07, 0.12],
    [-0.07, 0.12]
  ])
    L.push(legP(bd, k, x, 0.09, z, 0.09, 0.02));
};
BUILD.coipo = g => {
  const b = M(0x6a4a30, 0.85);
  part(SPH, b, 0, 0.02, 0, 0.16, 0.1, 0.3, g);
  part(SPH, b, 0, 0.06, -0.3, 0.09, 0.08, 0.11, g);
  part(SPH, M(0xe0882a, 0.6), 0, 0.03, -0.4, 0.03, 0.02, 0.012, g);
  part(SPH, M(0x111111), 0.05, 0.1, -0.33, 0.012, 0.012, 0.012, g);
  part(SPH, M(0x111111), -0.05, 0.1, -0.33, 0.012, 0.012, 0.012, g);
  for (const s of [-1, 1]) {
    const wh = part(BOX, M(0xeeeeee), s * 0.07, 0.04, -0.38, 0.08, 0.003, 0.003, g);
    wh.rotation.y = s * 0.3;
    part(SPH, b, s * 0.06, 0.13, -0.27, 0.022, 0.022, 0.012, g);
    part(CYL, b, s * 0.1, -0.05, -0.16, 0.022, 0.1, 0.022, g);
    part(SPH, b, s * 0.1, -0.1, -0.19, 0.03, 0.01, 0.04, g);
    part(CYL, b, s * 0.11, -0.05, 0.17, 0.026, 0.1, 0.026, g);
    part(SPH, M(0x3a2818), s * 0.11, -0.1, 0.14, 0.045, 0.01, 0.06, g);
  }
};
BUILD.sapito = g => {
  g.scale.setScalar(1.6);
  const b = new THREE.Group();
  g.add(b);
  const k = M(0x151515, 0.6),
    y = M(0xe8c22a, 0.6),
    r = M(0xd8352a, 0.6);
  part(SPH, k, 0, 0.035, 0.008, 0.045, 0.03, 0.048, b);
  part(SPH, k, 0, 0.042, -0.048, 0.032, 0.022, 0.028, b);
  for (const sd of [-1, 1]) {
    part(SPH, k, sd * 0.02, 0.06, -0.055, 0.009, 0.009, 0.009, b);
    const th = part(SPH, k, sd * 0.043, 0.022, 0.035, 0.014, 0.012, 0.03, b);
    th.rotation.y = sd * 0.5;
    const sh = part(SPH, k, sd * 0.052, 0.012, 0.015, 0.009, 0.009, 0.026, b);
    sh.rotation.y = -sd * 0.4;
    const fa = part(CYL, k, sd * 0.034, 0.016, -0.045, 0.006, 0.028, 0.006, b);
    fa.rotation.z = sd * 0.4;
  }
  for (let i = 0; i < 7; i++)
    part(SPH, y, (Math.random() - 0.5) * 0.06, 0.06, (Math.random() - 0.5) * 0.08, 0.008, 0.005, 0.008, b);
  part(SPH, r, 0, 0.012, 0, 0.04, 0.012, 0.05, b);
  for (const [x, z] of [
    [0.04, -0.03],
    [-0.04, -0.03],
    [0.045, 0.04],
    [-0.045, 0.04]
  ])
    part(SPH, r, x, 0.01, z, 0.015, 0.008, 0.02, b);
  g.userData.body = b;
};
BUILD.cangrejo = g => {};
// ramas sobre el agua para el martín pescador
const RAMAS = [];
{
  const wd = M(0x6b5440, 0.95);
  for (let z = -140; z < 230; z += 20 + rnd() * 12) {
    const side = rnd() < 0.5 ? -1 : 1;
    let x = 0,
      h = -9;
    for (let o = riverW(z) * 0.4; o < riverW(z) * 0.5 + 30; o += 0.5) {
      x = riverX(z) + side * o;
      h = H(x, z);
      if (h > 0.15) {
        x += side * 0.8;
        h = H(x, z);
        break;
      }
    }
    if (h < 0.1 || h > 5) continue;
    const g = new THREE.Group();
    g.position.set(x, h, z);
    scene.add(g);
    deadTree(
      g,
      [
        [0, -0.1, 0],
        [side * 0.1, 1.5, 0],
        [-side * 2.25, 2.0, 0]
      ],
      x * 3.1 + z * 7.7,
      0.1
    );
    addObs(x, z, 0.2);
    RAMAS.push([x - side * 2.25, h + 2.0, z]);
  }
}
{
  const sp = SPECIES.find(s => s.id === 'martin'),
    LE = PLACES.find(q => q.id === 'laguna'),
    per = [],
    wd = M(0x5a4a3a, 0.95);
  for (let k = 0; k < 14 && per.length < 5; k++) {
    const an = (k / 14) * 6.28 + 0.2;
    let sh = null;
    for (let r = 6; r < 50; r += 0.5) {
      const x = LE.x + Math.cos(an) * r,
        z = LE.z + Math.sin(an) * r;
      if (H(x, z) > 0.08) {
        sh = [x, z, r];
        break;
      }
    }
    if (!sh) continue;
    const [x, z] = sh;
    if (hitObs(x, z, 1) || per.some(p => Math.hypot(p[0] - x, p[2] - z) < 12)) continue;
    const g = new THREE.Group();
    g.position.set(x, Hup(x, z), z);
    g.rotation.y = -an;
    scene.add(g);
    deadTree(
      g,
      [
        [0.95, -0.15, 0],
        [0.2, 1.1, 0],
        [-Math.sin(0.8) * 1.3, 1.1 + Math.cos(0.8) * 1.3, 0]
      ],
      x * 5.3 + z * 2.9,
      0.1
    );
    const tip = new THREE.Vector3(-Math.sin(0.8) * 1.3, 1.1 + Math.cos(0.8) * 1.3, 0);
    g.updateMatrixWorld(true);
    tip.applyMatrix4(g.matrixWorld);
    per.push([tip.x, tip.y + 0.02, tip.z]);
  }
  if (per.length > 2) {
    const a = spawn(sp, per[0][0], per[0][2]);
    setPerch(a, per, per[0]);
  } else if (RAMAS.length > 2) {
    const c = RAMAS[Math.floor(RAMAS.length / 2)],
      a = spawn(sp, c[0], c[2]);
    setPerch(a, RAMAS, c);
  }
}
// picaflor entre las flores de la quebrada
{
  const sp = SPECIES.find(s => s.id === 'picaflor'),
    pts = [],
    leaf = M(0x2f5a2a, 0.85, {flatShading: true}),
    fl = M(0xd8342a, 0.5, {emissive: 0x3a0a06}),
    fl2 = M(0xe85a8a, 0.5, {emissive: 0x3a0a1a});
  for (let t = 0; t < 1500 && pts.length < 9; t++) {
    const z = -262 + rnd() * 30,
      side = rnd() < 0.5 ? -1 : 1,
      x = riverX(z) + side * (riverW(z) * 0.5 + 2 + rnd() * 9),
      h = H(x, z);
    if (
      h < 0.25 ||
      h > 14 ||
      slopeAt(x, z) > 0.9 ||
      hitObs(x, z, 1.2) ||
      pts.some(p => Math.hypot(p[0] - x, p[2] - z) < 4)
    )
      continue;
    const g = new THREE.Group();
    g.position.set(x, h - 0.05, z);
    g.rotation.y = rnd() * 6;
    scene.add(g);
    part(SPH, leaf, 0, 0.55, 0, 0.55, 0.5, 0.5, g);
    part(SPH, leaf, 0.3, 0.4, 0.2, 0.35, 0.3, 0.35, g);
    const fls = [];
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * 6.28 + rnd() * 0.4,
        r = 0.5,
        y = 0.75 + rnd() * 0.25,
        c = part(CONE, k % 2 ? fl : fl2, Math.cos(a) * r, y, Math.sin(a) * r, 0.045, 0.16, 0.045, g);
      c.rotation.z = Math.cos(a) * 1.2;
      c.rotation.x = -Math.sin(a) * 1.2;
      fls.push([Math.cos(a) * 0.62, y, Math.sin(a) * 0.62]);
    }
    g.updateMatrixWorld(true);
    const f0 = new THREE.Vector3(...fls[Math.floor(rnd() * fls.length)]).applyMatrix4(g.matrixWorld),
      dx = f0.x - g.position.x,
      dz = f0.z - g.position.z,
      dl = Math.hypot(dx, dz) || 1;
    pts.push([f0.x + (dx / dl) * 0.14, f0.y - 0.135, f0.z + (dz / dl) * 0.14, f0.x, f0.y, f0.z]);
  }
  if (pts.length > 2) {
    const a = spawn(sp, pts[0][0], pts[0][2]);
    setPerch(a, pts, pts[0]);
  }
}
// tacurúes del campo; dos con lechucitas de las vizcacheras
const TACU = [];
{
  const geo = jitter(new THREE.SphereGeometry(1, 8, 6), 0.18);
  geo.scale(0.8, 0.55, 0.8);
  const m = new THREE.InstancedMesh(geo, M(0xffffff, 0.95, {flatShading: true}), 70);
  let n = 0;
  for (let t = 0; t < 6000 && n < 70; t++) {
    const x = -60 + rnd() * 300,
      z = -60 + rnd() * 300,
      h = H(x, z);
    if (
      h < 0.8 ||
      h > 7 ||
      slopeAt(x, z) > 0.25 ||
      clearing(x, z) ||
      roadD(x, z) < 5 ||
      sandAt(x, z) > 0.1 ||
      hitObs(x, z, 2.5)
    )
      continue;
    const s = 0.7 + rnd() * 0.6;
    dummy.position.set(x, h - 0.08, z);
    dummy.rotation.set(0, rnd() * 6.28, 0);
    dummy.scale.set(s, s * (0.8 + rnd() * 0.5), s);
    dummy.updateMatrix();
    m.setMatrixAt(n, dummy.matrix);
    tmpC.setRGB(0.45 + rnd() * 0.06, 0.36 + rnd() * 0.05, 0.26);
    m.setColorAt(n, tmpC);
    addObs(x, z, 0.55 * s);
    TACU.push([x, z, h - 0.08 + 0.55 * s * 0.8]);
    n++;
  }
  m.count = n;
  m.castShadow = true;
  m.receiveShadow = true;
  m.instanceMatrix.needsUpdate = true;
  m.instanceColor.needsUpdate = true;
  scene.add(m);
  const sp = SPECIES.find(s => s.id === 'lechucita');
  TACU.filter((p, i) => i % 25 === 3)
    .slice(0, 2)
    .forEach(p => {
      const a = spawn(sp, p[0], p[1]);
      a.y = p[2];
      a.g.position.y = a.y;
      a.perchY = p[2];
    });
}
{
  const sp = SPECIES.find(s => s.id === 'dormilon');
  spreadPts(
    3,
    40,
    (x, z) =>
      x > 40 &&
      x < 250 &&
      z < -130 &&
      z > -262 &&
      H(x, z) > 8 &&
      H(x, z) < 32 &&
      slopeAt(x, z) < 0.5 &&
      Math.hypot(x - 190, z + 110) > 70 &&
      !hitObs(x, z, 1.5)
  ).forEach(p => spawn(sp, p[0], p[1]));
}
{
  const sp = SPECIES.find(s => s.id === 'zorrillo');
  spreadPts(
    2,
    60,
    (x, z) => z > -80 && z < 200 && H(x, z) > 1.5 && slopeAt(x, z) < 0.35 && !clearing(x, z) && !hitObs(x, z, 1.5)
  ).forEach(p => spawn(sp, p[0], p[1]));
}
{
  const sp = SPECIES.find(s => s.id === 'comadreja'),
    P = PLACES.find(q => q.id === 'tapera');
  for (let t = 0, n = 0; t < 200 && n < 2; t++) {
    const a = rnd() * 6.28,
      r = 20 + rnd() * 30,
      x = P.x + Math.cos(a) * r,
      z = P.z + Math.sin(a) * r;
    if (H(x, z) < 0.5 || slopeAt(x, z) > 0.4 || hitObs(x, z, 1.5)) continue;
    spawn(sp, x, z);
    n++;
  }
}
{
  const sp = SPECIES.find(s => s.id === 'coipo');
  for (const [cx, cz, R] of [
    [LAG2.x, LAG2.z, 9],
    [riverX(30), 30, 0]
  ]) {
    const a = spawn(sp, cx, cz);
    a.home = [cx, cz];
    a.R = R;
    a.ang = rnd() * 6.28;
    a.mode = 'swim';
  }
}
{
  const sp = SPECIES.find(s => s.id === 'sapito'),
    pts = [];
  for (let r = 22; r < 52 && !pts.length; r += 1)
    for (const a of [0.15, 0, 0.3, -0.15, 0.45]) {
      const x = LAG2.x + Math.cos(a) * r,
        z = LAG2.z + Math.sin(a) * r,
        h = H(x, z);
      if (h > 0.3 && h < 2 && slopeAt(x, z) < 0.4) {
        pts.push([x, z]);
        break;
      }
    }
  for (let t = 0; t < 800 && pts.length < 3; t++) {
    const a = rnd() * 6.28,
      r = 26 + rnd() * 26,
      x = LAG2.x + Math.cos(a) * r,
      z = LAG2.z + Math.sin(a) * r,
      h = H(x, z);
    if (h < 0.3 || h > 2 || slopeAt(x, z) > 0.35 || pts.some(q => Math.hypot(q[0] - x, q[1] - z) < 14)) continue;
    pts.push([x, z]);
  }
  pts.forEach(p => spawn(sp, p[0], p[1]));
}
SPUPD.dormilon = (a, dt, time, dc) => {
  if (a.fl) {
    const F = a.fl;
    F.t += dt;
    const u = Math.min(1, F.t / F.dur);
    a.x = mix(F.fx, F.tx, u);
    a.z = mix(F.fz, F.tz, u);
    a.y = H(a.x, a.z) + Math.sin(u * Math.PI) * 1.6;
    a.h = Math.atan2(-(F.tx - F.fx), -(F.tz - F.fz));
    a.g.position.set(a.x, a.y, a.z);
    a.g.rotation.y = a.h;
    flapW(a, time, true);
    if (u >= 1) {
      a.fl = null;
      flapW(a, time, false);
    }
    return;
  }
  a.y = H(a.x, a.z);
  a.g.position.set(a.x, a.y, a.z);
  a.g.rotation.y = a.h;
  if (dc < 9) {
    const ang = Math.atan2(a.z - car.z, a.x - car.x) + (Math.random() - 0.5) * 1.2,
      d = 10 + Math.random() * 8;
    let tx = a.x + Math.cos(ang) * d,
      tz = a.z + Math.sin(ang) * d;
    if (H(tx, tz) < 0.5) {
      tx = a.x - Math.cos(ang) * d;
      tz = a.z - Math.sin(ang) * d;
    }
    a.fl = {fx: a.x, fz: a.z, tx, tz, t: 0, dur: 1.3};
  }
};
SPUPD.coipo = (a, dt, time, dc) => {
  if (a.mode === 'gone') {
    a.gt -= dt;
    if (a.gt <= 0 && dc > 22) {
      a.mode = 'swim';
      a.g.visible = true;
    }
    return;
  }
  if (dc < 14) {
    a.mode = 'gone';
    a.g.visible = false;
    a.gt = 15 + Math.random() * 10;
    return;
  }
  if (a.R > 0) {
    a.ang += dt * 0.12;
    a.x = a.home[0] + Math.cos(a.ang) * a.R;
    a.z = a.home[1] + Math.sin(a.ang) * a.R * 0.7;
    a.h = Math.PI - a.ang;
  } else {
    a.ang += dt * 0.25;
    const z = a.home[1] + Math.sin(a.ang) * 14;
    a.z = z;
    a.x = riverX(z) + Math.sin(a.ang * 2.3) * 1.2;
    a.h = Math.cos(a.ang) > 0 ? Math.PI : 0;
  }
  a.y = -0.1 + Math.sin(time * 2 + a.phase) * 0.02;
  a.g.position.set(a.x, a.y, a.z);
  a.g.rotation.y = a.h;
};
function postAnim(dt, time) {
  for (const a of animals) {
    const id = a.sp.id;
    if (id !== 'zorrillo' && id !== 'comadreja' && id !== 'sapito' && id !== 'lechucita') continue;
    const dc = Math.hypot(car.x - a.x, car.z - a.z);
    if (dc > 120) continue;
    if (id === 'zorrillo') {
      const near = dc < 10,
        t = a.g.userData.tail;
      if (near) {
        a.state = 'idle';
        a.t = 1;
        a.h = Math.atan2(car.x - a.x, car.z - a.z);
        a.g.rotation.y = a.h;
      }
      t.rotation.x += ((near ? -1.3 : 0.3) - t.rotation.x) * Math.min(1, dt * 5);
    } else if (id === 'comadreja') {
      const b = a.g.userData.body;
      if (dc < 8 && !a.dead) a.dead = 8;
      if (a.dead) {
        a.dead -= dt;
        a.state = 'idle';
        a.t = 1;
        if (a.dead <= 0 && dc < 8) a.dead = 1;
      }
      const tg = a.dead > 0 ? 1.45 : 0;
      b.rotation.z += (tg - b.rotation.z) * Math.min(1, dt * 6);
      b.position.y = a.dead > 0 ? 0.06 : 0;
    } else if (id === 'sapito') {
      const b = a.g.userData.body,
        un = dc < 5;
      if (un) {
        a.state = 'idle';
        a.t = 1;
      }
      b.rotation.z += ((un ? 2.7 : 0) - b.rotation.z) * Math.min(1, dt * 6);
      b.position.y = un ? 0.06 : 0;
    } else if (id === 'lechucita') {
      if (a.perchY !== undefined && a.g.visible) {
        a.g.position.y = a.perchY + Math.max(0, Math.sin(time * 2.5 + a.phase)) * 0.03;
      }
      const hd = a.g.userData.head;
      if (hd) {
        const PXZ = playerXZ();
        let rel = Math.atan2(-(PXZ[0] - a.x), -(PXZ[1] - a.z)) - a.h;
        rel = Math.atan2(Math.sin(rel), Math.cos(rel));
        hd.rotation.y = Math.max(-2.3, Math.min(2.3, rel));
      }
    }
  }
}
