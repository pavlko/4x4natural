// ===== AVES DE PERCHA, YARARÁ, ARAÑA Y PUMA =====
function birdMesh(o) {
  const g = new THREE.Group(),
    L = o.len || 0.2,
    b = M(o.body, 0.7),
    h = M(o.head || o.body, 0.7);
  part(SPH, b, 0, L * 0.9, 0, L * 0.3, L * 0.32, L * 0.5, g);
  if (o.belly) part(SPH, M(o.belly, 0.7), 0, L * 0.8, -L * 0.06, L * 0.25, L * 0.24, L * 0.38, g);
  part(SPH, h, 0, L * 1.25, -L * 0.4, L * 0.22, L * 0.22, L * 0.24, g);
  const bk = part(
    CONE,
    M(o.beak || 0x333333, 0.5),
    0,
    L * 1.22,
    -L * (o.longBeak ? 0.75 : 0.65),
    L * 0.06,
    L * (o.longBeak ? 0.42 : 0.22),
    L * 0.06,
    g
  );
  bk.rotation.x = -Math.PI / 2;
  if (o.throat) part(SPH, M(o.throat, 0.7), 0, L * 1.06, -L * 0.5, L * 0.16, L * 0.13, L * 0.12, g);
  if (!o.noEyes) {
    const pu = M(0x0e0e0e, 0.25);
    for (const s of [-1, 1]) {
      part(
        SPH,
        pu,
        s * L * 0.17,
        L * 1.3,
        -L * 0.5,
        L * 0.045 * (o.eye || 1),
        L * 0.045 * (o.eye || 1),
        L * 0.04 * (o.eye || 1),
        g
      );
      part(
        SPH,
        M(0xffffff, 0.2, {emissive: 0x666666}),
        s * L * 0.18,
        L * 1.32,
        -L * 0.53,
        L * 0.012,
        L * 0.012,
        L * 0.01,
        g
      );
    }
  }
  if (o.crest) {
    const c = part(CONE, M(o.crest, 0.7), 0, L * 1.5, -L * 0.32, L * 0.07, L * 0.28, L * 0.05, g);
    c.rotation.x = 0.5;
  }
  const t = part(BOX, M(o.tail || o.body, 0.7), 0, L * 0.85, L * 0.62, L * 0.22, L * 0.04, L * 0.5, g);
  t.rotation.x = 0.3;
  const wings = [-1, 1].map(s => {
    const w = new THREE.Group();
    w.position.set(s * L * 0.22, L * 1.0, 0);
    part(BOX, M(o.wing || o.body, 0.7), s * L * 0.4, 0, 0, L * 0.8, L * 0.03, L * 0.45, w);
    if (o.tip) part(BOX, M(o.tip, 0.7), s * L * 0.78, 0, L * 0.05, L * 0.2, L * 0.035, L * 0.35, w);
    if (o.shoulder) part(BOX, M(o.shoulder, 0.7), s * L * 0.12, 0.004, -L * 0.12, L * 0.25, L * 0.035, L * 0.18, w);
    g.add(w);
    return w;
  });
  for (const s of [-1, 1]) part(CYL, M(0x333333), s * L * 0.08, L * 0.3, 0, L * 0.02, L * 0.5, L * 0.02, g);
  g.userData.wingsAll = wings;
  return g;
}
function birdGroup(g, specs, offs) {
  const all = [];
  specs.forEach((o, i) => {
    const b = birdMesh(o);
    b.position.set(offs[i][0], offs[i][1] || 0, offs[i][2]);
    b.rotation.y = offs[i][3] || 0;
    g.add(b);
    all.push(...b.userData.wingsAll);
  });
  g.userData.wingsAll = all;
}
BUILD.cardenal = g =>
  birdGroup(
    g,
    [
      {body: 0xd9b81f, head: 0xe6c41f, crest: 0x111111, throat: 0x111111, wing: 0x7c7a32, tail: 0x3a3a26, len: 0.2},
      {body: 0xb9ab5a, head: 0xb9ab5a, crest: 0x2a2a2a, throat: 0x3a3a3a, wing: 0x6f6c40, tail: 0x3a3a2a, len: 0.19}
    ],
    [
      [-0.15, 0, 0, 0.3],
      [0.17, 0, 0.06, -0.4]
    ]
  );
BUILD.federal = g =>
  birdGroup(
    g,
    [
      {body: 0x151515, head: 0xe2552a, throat: 0xe2552a, longBeak: 1, len: 0.22},
      {body: 0x151515, head: 0xd94e24, throat: 0xd94e24, longBeak: 1, len: 0.21}
    ],
    [
      [-0.15, 0, 0, 0.2],
      [0.16, -0.05, 0.08, -0.3]
    ]
  );
BUILD.dragon = g =>
  birdGroup(
    g,
    Array.from({length: 5}, () => ({
      body: 0x1e1a12,
      head: 0xf7c800,
      throat: 0xf7c800,
      belly: 0xf7c800,
      wing: 0x1e1a12,
      shoulder: 0xf7c800,
      tail: 0x161410,
      len: 0.21
    })),
    [
      [0, 0, 0, 0],
      [0.5, 0, 0.3, 0.5],
      [-0.45, 0, 0.2, -0.4],
      [0.2, 0, -0.45, 1],
      [-0.3, 0, -0.4, 2]
    ]
  );
BUILD.viudita = g =>
  birdGroup(
    g,
    [{body: 0xf6f6f2, head: 0xf8f8f4, wing: 0x141414, tip: 0x0e0e0e, tail: 0x121212, len: 0.23}],
    [[0, 0, 0, 0]]
  );
BUILD.yarara = g => {
  g.scale.setScalar(1.45);
  const b = M(0x6a5e4a, 0.65),
    dk = M(0x1a120c, 0.8),
    N = 22,
    pts = Array.from({length: N}, () => new THREE.Vector3());
  let tube = new THREE.Mesh(new THREE.BufferGeometry(), b);
  tube.castShadow = true;
  tube.frustumCulled = false;
  g.add(tube);
  const hgeo = new THREE.CylinderGeometry(0.018, 0.07, 0.13, 3);
  hgeo.rotateX(-Math.PI / 2);
  hgeo.rotateZ(Math.PI);
  const head = new THREE.Mesh(hgeo, b);
  head.scale.set(1, 0.42, 1);
  head.castShadow = true;
  g.add(head);
  for (const sd of [-1, 1]) part(SPH, M(0x111111, 0.3), sd * 0.032, 0.075, -0.02, 0.008, 0.008, 0.008, head);
  const spots = [];
  for (let i = 0; i < 8; i++) spots.push(part(SPH, dk, 0, 0, 0, 0.032, 0.012, 0.03, g));
  g.userData.head = head;
  const shape = (t, mv) => {
    const amp = mv ? 0.13 : 0.07,
      k = mv ? 5.2 : 1.2;
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1),
        z = -0.62 + u * 1.3;
      pts[i].set(Math.sin(u * 9 - t * k) * amp * (0.35 + u * 0.65), 0.045, z);
    }
  };
  g.userData.anim = (t, mv) => {
    shape(t, mv);
    const old = tube.geometry;
    {
      const cv = new THREE.CatmullRomCurve3(pts),
        tg = new THREE.TubeGeometry(cv, 44, 0.042, 6, false),
        pa = tg.attributes.position,
        c = new THREE.Vector3();
      for (let i = 0; i < pa.count; i++) {
        const seg = Math.floor(i / 7),
          u = seg / 44;
        cv.getPointAt(Math.min(1, u), c);
        const f = u < 0.18 ? 0.55 + 0.45 * (u / 0.18) : u < 0.55 ? 1 : Math.max(0.12, 1 - ((u - 0.55) / 0.45) * 0.88);
        pa.setXYZ(i, c.x + (pa.getX(i) - c.x) * f, c.y + (pa.getY(i) - c.y) * f, c.z + (pa.getZ(i) - c.z) * f);
      }
      pa.needsUpdate = true;
      tg.computeVertexNormals();
      tube.geometry = tg;
    }
    old.dispose();
    head.position.set(pts[0].x, 0.055, pts[0].z - 0.04);
    spots.forEach((sp, i) => {
      const p = pts[2 + i * 2];
      sp.position.set(p.x, 0.08, p.z);
    });
  };
  g.userData.anim(0, false);
};
BUILD.arana = (g, L) => {
  const b = M(0x1c1612, 0.95),
    h = M(0x2a211a, 0.95),
    lg = M(0x18120e, 0.95);
  part(SPH, b, 0, 0.12, 0.1, 0.09, 0.075, 0.11, g);
  part(SPH, h, 0, 0.11, -0.05, 0.065, 0.05, 0.07, g);
  const t1 = 0.5,
    t2 = -1.15,
    l1 = 0.2,
    l2 = 0.21,
    e1 = [Math.cos(t1) * l1, Math.sin(t1) * l1];
  for (let i = 0; i < 8; i++) {
    const s = i < 4 ? -1 : 1,
      k = i % 4,
      fan = (k - 1.5) * 0.42,
      hip = new THREE.Group();
    hip.position.set(s * 0.045, 0.12, -0.07 + k * 0.035);
    hip.rotation.y = s > 0 ? -fan : Math.PI + fan;
    g.add(hip);
    const p = new THREE.Group();
    hip.add(p);
    const fem = part(CYL, lg, e1[0] / 2, e1[1] / 2, 0, 0.016, l1, 0.016, p);
    fem.rotation.z = t1 - Math.PI / 2;
    const tib = part(CYL, lg, e1[0] + (Math.cos(t2) * l2) / 2, e1[1] + (Math.sin(t2) * l2) / 2, 0, 0.013, l2, 0.013, p);
    tib.rotation.z = t2 - Math.PI / 2;
    part(SPH, lg, e1[0], e1[1], 0, 0.02, 0.02, 0.02, p);
    L.push(p);
  }
  part(SPH, M(0x111111), 0.02, 0.14, -0.11, 0.01, 0.01, 0.01, g);
  part(SPH, M(0x111111), -0.02, 0.14, -0.11, 0.01, 0.01, 0.01, g);
};
function flapW(a, time, on) {
  (a.g.userData.wingsAll || []).forEach((w, i) => {
    const s = Math.sign(w.position.x) || 1;
    const K = (a.sp.hop && a.sp.hop.wingK) || 1;
    if (on) {
      w.scale.set(K, 1, K);
      w.rotation.z = s * Math.sin(time * 18 + i) * 0.85;
    } else {
      w.scale.set(0.35, 1, 1);
      w.rotation.z = s * (a.sp.hop && a.sp.hop.fold !== undefined ? a.sp.hop.fold : 1.25);
    }
  });
}
function hopUpdate(a, dt, time, dc) {
  const hp = a.sp.hop;
  if (!a.perch) return;
  if (hp.roam && a.state !== 'fly' && a.perches && a.perches.length > 1) {
    a.rt = (a.rt === undefined ? 6 + Math.random() * 8 : a.rt) - dt;
    if (a.rt <= 0) {
      a.rt = 9 + Math.random() * 12;
      const opts = a.perches.filter(p => p !== a.perch),
        nx = opts[Math.floor(Math.random() * opts.length)];
      a.fl = {from: a.perch, to: nx, t: 0, dur: Math.max(1, Math.hypot(nx[0] - a.perch[0], nx[2] - a.perch[2]) / 6)};
      a.state = 'fly';
    }
  }
  if (a.followT !== undefined && a.state !== 'fly') {
    a.followT -= dt;
    if (a.followT <= 0) {
      const nx = a.followTo;
      delete a.followT;
      a.fl = {from: a.perch, to: nx, t: 0, dur: Math.max(1.2, Math.hypot(nx[0] - a.perch[0], nx[2] - a.perch[2]) / 7)};
      a.state = 'fly';
    }
  }
  if (a.state !== 'fly') {
    if (a.sallyT) {
      a.sallyT -= dt;
      const u = 1 - a.sallyT / 1.6;
      a.g.position.y = hp.dive
        ? a.perch[1] - Math.sin(u * Math.PI) * (a.perch[1] + 0.05)
        : a.perch[1] + Math.sin(u * Math.PI) * 1.6;
      flapW(a, time, true);
      if (a.sallyT <= 0) {
        a.sallyT = 0;
        a.t = 3 + Math.random() * 5;
        flapW(a, time, false);
        a.g.position.y = a.perch[1];
      }
      return;
    }
    a.t -= dt;
    // algunos (la pava) solo se dejan acercar caminando despacio
    const despacio = !!hp.slowD && WALK.on && Math.abs(car.v) < 2,
      fd = despacio ? hp.slowD : hp.fleeD,
      flee = dc < fd;
    if (flee && hp.slowD && !despacio && a.state !== 'fly')
      toastOnce(
        'despacio-' + a.sp.id,
        '🐢 La ' + a.sp.name.toLowerCase() + ' se espantó. Caminando despacio te deja acercar más.',
        40
      );
    if (hp.sally && !flee && a.t <= 0 && Math.random() < 0.5) {
      a.sallyT = 1.6;
      return;
    }
    if (flee || a.t <= 0) {
      let cand = a.perches.filter(p => p !== a.perch && Math.hypot(p[0] - a.perch[0], p[2] - a.perch[2]) < 50);
      if (flee) {
        const far = cand.filter(p => Math.hypot(p[0] - car.x, p[2] - car.z) > fd + 6);
        if (far.length) cand = far;
      }
      if (!cand.length) cand = a.perches.filter(p => p !== a.perch);
      if (!cand.length) {
        a.t = 5;
        return;
      }
      const nx = cand[Math.floor(Math.random() * cand.length)];
      a.fl = {from: a.perch, to: nx, t: 0, dur: Math.max(1.2, Math.hypot(nx[0] - a.perch[0], nx[2] - a.perch[2]) / 7)};
      a.state = 'fly';
      if (hp.alarm && flee) {
        playAlarm(a, dc);
        const dr = animals.find(o => o.sp.id === 'dragon');
        if (dr && dr.perches && dr.state !== 'fly') {
          const opts = dr.perches
            .filter(p => p !== dr.perch)
            .sort((p, q) => Math.hypot(p[0] - nx[0], p[2] - nx[2]) - Math.hypot(q[0] - nx[0], q[2] - nx[2]));
          if (opts.length) {
            dr.followT = 0.6 + Math.random() * 0.4;
            dr.followTo = opts[0];
          }
        }
      }
    } else if (hp.hover) {
      flapW(a, time * 3, true);
      a.g.position.y = a.perch[1] + Math.sin(time * 6 + a.phase) * 0.01;
    } else flapW(a, time, false);
    return;
  }
  const F = a.fl;
  F.t += dt;
  const u = Math.min(1, F.t / F.dur),
    e = u * u * (3 - 2 * u);
  a.x = mix(F.from[0], F.to[0], e);
  a.z = mix(F.from[2], F.to[2], e);
  a.y = mix(F.from[1], F.to[1], e) + Math.sin(u * Math.PI) * 2.5;
  a.h = Math.atan2(-(F.to[0] - F.from[0]), -(F.to[2] - F.from[2]));
  a.g.position.set(a.x, a.y, a.z);
  a.g.rotation.y = a.h;
  flapW(a, time, true);
  if (u >= 1) {
    a.perch = F.to;
    a.state = 'perched';
    a.t = 4 + Math.random() * 9;
    flapW(a, time, false);
    if (F.to.length > 3) {
      a.h = Math.atan2(-(F.to[3] - F.to[0]), -(F.to[5] - F.to[2]));
      a.g.rotation.y = a.h;
    }
  }
}
function setPerch(a, list, start) {
  a.perches = list;
  a.perch = start;
  a.x = start[0];
  a.y = start[1];
  a.z = start[2];
  a.g.position.set(a.x, a.y, a.z);
  if (start.length > 3) {
    a.h = Math.atan2(-(start[3] - start[0]), -(start[5] - start[2]));
    a.g.rotation.y = a.h;
  }
  a.state = 'perched';
  a.t = 2 + Math.random() * 6;
  flapW(a, 0, false);
}
// árboles secos y ramas para posarse: torcidos, ramificados, distintos entre sí (azar propio, no cambia el resto del mundo)
const SEGG = new THREE.CylinderGeometry(0.68, 1, 1, 7, 1);
SEGG.translate(0, 0.5, 0);
const DEADW = [M(0x6b5440, 0.95), M(0x7d6e5c, 0.95), M(0x5c4a3a, 0.95)];
function seg(g, m, a, b, r) {
  const d = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]),
    l = d.length();
  if (l < 1e-3) return null;
  const s = new THREE.Mesh(SEGG, m);
  s.position.set(a[0], a[1], a[2]);
  s.scale.set(r, l, r);
  s.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  s.castShadow = true;
  g.add(s);
  return s;
}
function deadTree(g, ctrl, seed, r0 = 0.065) {
  let sd = (Math.abs(Math.floor(seed * 9973)) % 2147483646) + 1;
  const R = () => {
    sd = (sd * 16807) % 2147483647;
    return sd / 2147483647;
  };
  const m = DEADW[Math.floor(R() * 3)];
  const path = [ctrl[0]];
  for (let i = 1; i < ctrl.length; i++) {
    const a = ctrl[i - 1],
      b = ctrl[i];
    for (let k = 1; k <= 2; k++) {
      const t = k / 2,
        p = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
      if (!(i === ctrl.length - 1 && k === 2)) {
        p[0] += (R() - 0.5) * 0.42;
        p[2] += (R() - 0.5) * 0.42;
        p[1] += (R() - 0.5) * 0.08;
      }
      path.push(p);
    }
  }
  const N = path.length - 1;
  for (let i = 0; i < N; i++) seg(g, m, path[i], path[i + 1], r0 * (i === 0 ? 1.35 : 1 - (0.45 * i) / N));
  const nb = 2 + Math.floor(R() * 3);
  for (let k = 0; k < nb; k++) {
    const i = 1 + Math.floor(R() * Math.max(1, N - 2)),
      p = path[i],
      a = R() * 6.283,
      len = 0.3 + R() * 0.6,
      up = 0.2 + R() * 0.7,
      q = [p[0] + Math.cos(a) * len, p[1] + up * len, p[2] + Math.sin(a) * len],
      rb = r0 * (1 - (0.5 * i) / N) * 0.55;
    seg(g, m, p, q, rb);
    if (R() < 0.65) {
      const a2 = a + (R() - 0.5) * 1.8,
        l2 = len * (0.35 + R() * 0.45);
      seg(g, m, q, [q[0] + Math.cos(a2) * l2, q[1] + l2 * (0.15 + R() * 0.7), q[2] + Math.sin(a2) * l2], rb * 0.6);
    }
  }
  // raíces o base engrosada
  for (let k = 0; k < 3; k++) {
    const a = R() * 6.283,
      p = ctrl[0];
    seg(g, m, [p[0], p[1] + 0.15, p[2]], [p[0] + Math.cos(a) * 0.28, p[1] - 0.05, p[2] + Math.sin(a) * 0.28], r0 * 0.6);
  }
}
function spreadPts(n, minD, test) {
  const out = [];
  for (let t = 0; t < 6000 && out.length < n; t++) {
    const x = (rnd() * 2 - 1) * (HALF - 40),
      z = (rnd() * 2 - 1) * (HALF - 40);
    if (!test(x, z)) continue;
    if (out.some(p => Math.hypot(p[0] - x, p[1] - z) < minD)) continue;
    out.push([x, z]);
  }
  return out;
}
{
  const sp = SPECIES.find(s => s.id === 'yarara');
  spreadPts(
    4,
    60,
    (x, z) =>
      z < -110 &&
      H(x, z) > 20 &&
      slopeAt(x, z) < 0.5 &&
      !hitObs(x, z, 2) &&
      Math.hypot(x - MPOOL.x, z - MPOOL.z) > 14 &&
      !(z < -262 && H(x, z) < 26.2 && Math.abs(x - riverX(z)) < riverW(z) * 0.5 + 4)
  ).forEach(p => spawn(sp, p[0], p[1]));
}
{
  const sp = SPECIES.find(s => s.id === 'arana');
  spreadPts(
    4,
    45,
    (x, z) =>
      x > 40 &&
      x < 250 &&
      z < -130 &&
      z > -262 &&
      H(x, z) > 10 &&
      slopeAt(x, z) < 0.6 &&
      Math.hypot(x - 190, z + 110) > 70 &&
      !hitObs(x, z, 2)
  ).forEach(p => spawn(sp, p[0], p[1]));
}
{
  const sp = SPECIES.find(s => s.id === 'cardenal');
  if (ESPIN.length > 2) {
    const c = ESPIN[Math.floor(ESPIN.length / 2)],
      list = ESPIN.filter(p => Math.hypot(p[0] - c[0], p[2] - c[2]) < 60);
    const a = spawn(sp, c[0], c[2]);
    setPerch(a, list.length > 2 ? list : ESPIN, c);
  }
}
{
  const sp = SPECIES.find(s => s.id === 'federal');
  const c = CFALSO.find(p => p[2] > 5 && p[2] < 130) || CFALSO[0];
  if (c) {
    const list = CFALSO.filter(p => Math.hypot(p[0] - c[0], p[2] - c[2]) < 45);
    const a = spawn(sp, c[0], c[2]);
    setPerch(a, list, c);
  }
}
{
  const wd = M(0x6b5440, 0.95),
    posts = [];
  for (let t = 0; t < 3000 && posts.length < 7; t++) {
    const x = 40 + rnd() * 160,
      z = -30 + rnd() * 170,
      h = H(x, z);
    if (
      h < 1.5 ||
      slopeAt(x, z) > 0.3 ||
      roadD(x, z) < 4 ||
      hitObs(x, z, 3) ||
      posts.some(p => Math.hypot(p[0] - x, p[2] - z) < 16)
    )
      continue;
    const ht = 1.9 + rnd() * 0.8,
      g = new THREE.Group();
    g.position.set(x, h, z);
    scene.add(g);
    deadTree(
      g,
      [
        [0, -0.1, 0],
        [0, ht * 0.5, 0],
        [0, ht + 0.04, 0]
      ],
      x * 7.1 + z * 1.3,
      0.095
    );
    addObs(x, z, 0.2);
    posts.push([x, h + ht + 0.04, z]);
  }
  const sv = SPECIES.find(s => s.id === 'viudita');
  if (posts.length > 2) {
    const a = spawn(sv, posts[0][0], posts[0][2]);
    setPerch(a, posts, posts[0]);
  }
  const sd = SPECIES.find(s => s.id === 'dragon'),
    grd = [];
  const near = posts;
  for (let t = 0; t < 6000 && grd.length < 16 && near.length; t++) {
    const po = grd.length === 0 ? near[0] : near[grd.length % near.length],
      an = rnd() * 6.28,
      r = 3 + rnd() * 12,
      x = po[0] + Math.cos(an) * r,
      z = po[2] + Math.sin(an) * r,
      h = H(x, z);
    if (h < 0.4 || slopeAt(x, z) > 0.35 || hitObs(x, z, 1.5) || grd.some(p => Math.hypot(p[0] - x, p[2] - z) < 9))
      continue;
    grd.push([x, h + 0.02, z]);
  }
  if (grd.length > 2) {
    const a = spawn(sd, grd[0][0], grd[0][2]);
    setPerch(a, grd, grd[0]);
  }
}
// puma: echado en lo alto del noroeste; si te acercás se va caminando hacia el borde
const PUMA_SPOTS = spreadPts(
  4,
  22,
  (x, z) => x < -150 && x > -250 && z < -190 && z > -250 && H(x, z) > 24 && slopeAt(x, z) < 0.5
);
function pumaUpdate(a, dt, time, dc) {
  if (a.gone) {
    a.goneT -= dt;
    if (a.goneT <= 0 && dc > 140 && PUMA_SPOTS.length) {
      const s = PUMA_SPOTS[Math.floor(Math.random() * PUMA_SPOTS.length)];
      a.x = s[0];
      a.z = s[1];
      a.gone = false;
      a.mode = 'rest';
      a.g.visible = true;
      a.h = Math.random() * 6.28;
    }
    return;
  }
  if (a.mode !== 'leave' && dc < 85) {
    a.mode = 'leave';
    const toW = Math.abs(a.x + HALF),
      toN = Math.abs(a.z + HALF);
    a.lx = toW < toN ? -1 : 0;
    a.lz = toW < toN ? 0 : -1;
  }
  if (a.mode === 'leave') {
    const sp = 2.2,
      want = Math.atan2(-a.lx, -a.lz);
    let df = want - a.h;
    df = Math.atan2(Math.sin(df), Math.cos(df));
    a.h += df * Math.min(1, dt * 3);
    a.x -= Math.sin(a.h) * sp * dt;
    a.z -= Math.cos(a.h) * sp * dt;
    a.phase += dt * sp * 4;
    a.legs.forEach(
      (p, i) => (p.rotation.x = Math.sin(a.phase + (i % 2 ? 0 : Math.PI) + (i > 1 ? Math.PI / 2 : 0)) * 0.5)
    );
    a.y = H(a.x, a.z);
    a.g.position.set(a.x, a.y, a.z);
    a.g.rotation.y = a.h;
    if (Math.abs(a.x) > HALF - 5 || Math.abs(a.z) > HALF - 5) {
      a.gone = true;
      a.goneT = 45;
      a.g.visible = false;
    }
    return;
  }
  a.legs.forEach(p => (p.rotation.x = 0));
  a.y = H(a.x, a.z);
  a.g.position.set(a.x, a.y - 0.32, a.z);
  a.g.rotation.y = a.h;
}
{
  const a = animals.find(a => a.sp.id === 'puma');
  if (a && PUMA_SPOTS.length) {
    const s = PUMA_SPOTS[0];
    a.x = s[0];
    a.z = s[1];
    a.mode = 'rest';
    a.h = Math.random() * 6.28;
  }
}
