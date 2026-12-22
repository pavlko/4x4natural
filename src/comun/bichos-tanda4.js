// ===== CUARTA TANDA: bandurria mora, chiricote, juan chiviro, rana llorona =====
BUILD.bandurria = g => {
  const all = [];
  const mk = (ox, oz, ry) => {
    const b = new THREE.Group();
    b.position.set(ox, 0, oz);
    b.rotation.y = ry;
    g.add(b);
    const gr = M(0x7c7f80, 0.75),
      dk = M(0x3a3c3e, 0.75),
      lg = M(0xd8603a, 0.7),
      bl = M(0x2a2a2a, 0.6);
    part(SPH, gr, 0, 0.42, 0, 0.13, 0.12, 0.24, b);
    RODM([0, 0.48, -0.14], [0, 0.7, -0.24], 0.04, 0.033, gr, b);
    part(SPH, gr, 0, 0.7, -0.26, 0.06, 0.055, 0.07, b);
    part(SPH, dk, 0, 0.76, -0.24, 0.035, 0.04, 0.05, b);
    let px = 0,
      py = 0.69,
      pz = -0.31;
    for (let i = 0; i < 5; i++) {
      const a = -0.15 - i * 0.17,
        l = 0.05,
        c = part(CYL, bl, px, py, pz, 0.009, l, 0.009, b);
      c.rotation.x = Math.PI / 2 + a;
      pz -= Math.cos(a) * l;
      py += Math.sin(a) * l;
    }
    part(BOX, dk, 0, 0.42, 0.24, 0.12, 0.04, 0.16, b);
    for (const s of [-1, 1]) part(CYL, lg, s * 0.05, 0.17, 0, 0.014, 0.34, 0.014, b);
    const ws = [-1, 1].map(s => {
      const w = new THREE.Group();
      w.position.set(s * 0.1, 0.47, 0);
      part(BOX, dk, s * 0.18, 0, 0, 0.36, 0.02, 0.2, w);
      b.add(w);
      return w;
    });
    all.push(...ws);
  };
  mk(0, 0, 0);
  mk(0.6, 0.4, 0.6);
  mk(-0.55, 0.3, -0.5);
  g.userData.wingsAll = all;
};
BUILD.chiricote = (g, L) => {
  const br = M(0x6a6440, 0.8),
    ru = M(0xb0602e, 0.75),
    gy = M(0x74787a, 0.8),
    lg = M(0xd03a2a, 0.7);
  part(SPH, br, 0, 0.36, 0, 0.12, 0.11, 0.2, g);
  part(SPH, ru, 0, 0.36, -0.08, 0.1, 0.1, 0.12, g);
  part(SPH, gy, 0, 0.46, -0.15, 0.06, 0.08, 0.07, g);
  part(SPH, gy, 0, 0.53, -0.2, 0.055, 0.05, 0.06, g);
  part(SPH, M(0x1a1a18, 0.8), 0, 0.34, 0.14, 0.09, 0.08, 0.09, g);
  const bk = part(CONE, M(0xd8c030, 0.6), 0, 0.51, -0.28, 0.016, 0.09, 0.016, g);
  bk.rotation.x = -Math.PI / 2;
  part(SPH, M(0xd8202a), 0.04, 0.53, -0.23, 0.01, 0.01, 0.01, g);
  part(SPH, M(0xd8202a), -0.04, 0.53, -0.23, 0.01, 0.01, 0.01, g);
  const tg = new THREE.Group();
  tg.position.set(0, 0.38, 0.18);
  g.add(tg);
  const t = part(CONE, M(0x161616, 0.8), 0, 0, 0.05, 0.045, 0.12, 0.03, tg);
  t.rotation.x = -1.9;
  g.userData.tick = (tt, dt, a) => {
    tg.rotation.x = -0.35 + Math.max(0, Math.sin(tt * 5 + a.phase)) * 0.7;
  };
  L.push(legP(g, lg, 0.05, 0.27, 0, 0.27, 0.014), legP(g, lg, -0.05, 0.27, 0, 0.27, 0.014));
};
BUILD.juanchiviro = g => {
  const b = birdMesh({
    body: 0x7a8a3a,
    head: 0x7a7e80,
    belly: 0xd8d070,
    throat: 0xd8d070,
    beak: 0x6a5a48,
    wing: 0x6a7a34,
    len: 0.17
  });
  b.userData.wingsAll.forEach(w => {
    w.scale.x = 0.35;
    w.rotation.z = Math.sign(w.position.x) * 1.25;
  });
  for (const sd of [-1, 1]) {
    const e = part(BOX, M(0xc0562a, 0.7), sd * 0.032, 0.236, -0.078, 0.012, 0.008, 0.055, b);
    e.rotation.y = -sd * 0.25;
  }
  g.add(b);
};
BUILD.rana = g => {
  const b = M(0x8a7a58, 0.7),
    d = M(0x4a3e2a, 0.8),
    c = M(0xd8ccb0, 0.6),
    k = M(0x0e0e0e, 0.2);
  g.scale.setScalar(1.5);
  const G0 = g;
  g = new THREE.Group();
  g.position.y = 0.018;
  G0.add(g);
  const bd = part(SPH, b, 0, 0.038, 0.005, 0.042, 0.03, 0.05, g);
  bd.rotation.x = -0.25;
  part(SPH, b, 0, 0.05, -0.04, 0.031, 0.024, 0.03, g);
  part(SPH, c, 0, 0.03, -0.045, 0.026, 0.012, 0.022, g);
  for (let i = 0; i < 6; i++)
    part(SPH, d, (Math.random() - 0.5) * 0.055, 0.062, -0.01 + (Math.random() - 0.5) * 0.06, 0.012, 0.004, 0.014, g);
  for (const s of [-1, 1]) {
    part(SPH, b, s * 0.019, 0.066, -0.05, 0.011, 0.011, 0.011, g);
    part(SPH, k, s * 0.022, 0.068, -0.055, 0.009, 0.009, 0.008, g);
    part(SPH, M(0xffffff, 0.2, {emissive: 0x666666}), s * 0.024, 0.071, -0.06, 0.0025, 0.0025, 0.002, g);
    const th = part(SPH, b, s * 0.04, 0.022, 0.035, 0.013, 0.013, 0.03, g);
    th.rotation.y = s * 0.5;
    const sh = part(SPH, b, s * 0.05, 0.012, 0.018, 0.009, 0.009, 0.028, g);
    sh.rotation.y = -s * 0.4;
    part(SPH, b, s * 0.055, 0.004, 0.045, 0.014, 0.003, 0.012, g);
    const fa = part(CYL, b, s * 0.03, 0.016, -0.045, 0.006, 0.03, 0.006, g);
    fa.rotation.z = s * 0.35;
    part(SPH, b, s * 0.036, 0.003, -0.052, 0.01, 0.003, 0.009, g);
  }
  const sac = part(SPH, M(0xd8d0b8, 0.5), 0, 0.03, -0.07, 0.016, 0.016, 0.013, g);
  G0.userData.sac = sac;
};
{
  // bandurrias en el pastizal húmedo
  const sp = SPECIES.find(s => s.id === 'bandurria'),
    grd = [],
    LE = PLACES.find(q => q.id === 'laguna');
  for (let t = 0; t < 6000 && grd.length < 7; t++) {
    const an = rnd() * 6.28,
      r = 18 + rnd() * 28,
      x = LE.x + Math.cos(an) * r,
      z = LE.z + Math.sin(an) * r,
      h = H(x, z);
    if (
      h < 0.35 ||
      h > 6 ||
      slopeAt(x, z) > 0.35 ||
      hitObs(x, z, 1.5) ||
      grd.some(p => Math.hypot(p[0] - x, p[2] - z) < 10)
    )
      continue;
    grd.push([x, h + 0.02, z]);
  }
  if (grd.length > 2) {
    const a = spawn(sp, grd[0][0], grd[0][2]);
    setPerch(a, grd, grd[0]);
  }
}
{
  // chiricotes en el monte del arroyo
  const sp = SPECIES.find(s => s.id === 'chiricote');
  spreadPts(
    2,
    40,
    (x, z) =>
      z > -40 &&
      z < 150 &&
      Math.abs(x - riverX(z)) > riverW(z) * 0.5 + 3 &&
      Math.abs(x - riverX(z)) < riverW(z) * 0.5 + 16 &&
      H(x, z) > 0.3 &&
      slopeAt(x, z) < 0.45 &&
      hitObs(x, z, 5) &&
      !hitObs(x, z, 1)
  ).forEach(p => spawn(sp, p[0], p[1]));
}
{
  // juan chiviro escondido en la copa de árboles del monte
  const sp = SPECIES.find(s => s.id === 'juanchiviro'),
    cand = [];
  for (const [k, arr] of GRID)
    for (const o of arr) {
      if (o.t === 1 && o.z > -60 && o.z < 160 && Math.abs(o.x - riverX(o.z)) < riverW(o.z) * 0.5 + 30) cand.push(o);
    }
  const pick = [];
  for (let t = 0; t < 200 && pick.length < 2 && cand.length; t++) {
    const o = cand[Math.floor(rnd() * cand.length)];
    if (pick.some(p => Math.hypot(p.x - o.x, p.z - o.z) < 60)) continue;
    pick.push(o);
  }
  scene.updateMatrixWorld(true);
  const leafM = [];
  scene.traverse(o => {
    if (o.isInstancedMesh && o.count > 0 && o.material && o.material.vertexColors === false && o.instanceColor)
      leafM.push(o);
  });
  const rc = new THREE.Raycaster(),
    down = new THREE.Vector3(0, -1, 0);
  const canopy = o => {
    for (let k = 0; k < 6; k++) {
      const a = k * 1.05 + rnd(),
        r = 0.7 + rnd() * 0.5,
        x = o.x + Math.cos(a) * r,
        z = o.z + Math.sin(a) * r,
        g = H(x, z);
      rc.set(new THREE.Vector3(x, g + 20, z), down);
      rc.far = 19.5;
      const hit = rc.intersectObjects(leafM, false)[0];
      if (hit && hit.point.y > g + 1.6) return [x, hit.point.y - 0.05, z];
    }
    return null;
  };
  pick.forEach(o0 => {
    const trees = cand.filter(o => Math.hypot(o.x - o0.x, o.z - o0.z) < 32).slice(0, 10),
      per = [];
    for (const o of trees) {
      const c = canopy(o);
      if (c) per.push(c);
      if (per.length >= 6) break;
    }
    if (per.length) {
      const a = spawn(sp, per[0][0], per[0][2]);
      setPerch(a, per, per[0]);
      a.h = rnd() * 6.28;
    }
  });
}
{
  // ranas lloronas en los charcos
  const sp = SPECIES.find(s => s.id === 'rana');
  const ps = PUDDLES.slice()
    .sort((a, b) => b.r - a.r)
    .slice(0, 4);
  ps.forEach(p => {
    const an = rnd() * 6.28,
      x = p.x + Math.cos(an) * (p.r + 0.2),
      z = p.z + Math.sin(an) * (p.r + 0.2);
    const a = spawn(sp, x, z);
    a.home = [x, z];
  });
}
