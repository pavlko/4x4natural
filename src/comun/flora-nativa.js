// ===== FLORA NATIVA: caraguatá, caraguatá falso, envira, claveles del aire y flores de pastizal =====
function bladeGeo(n, len, w, lean, curl, rnd2) {
  const P = [],
    N = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283 + rnd2() * 0.4,
      ca = Math.cos(a),
      sa = Math.sin(a),
      L = len * (0.75 + rnd2() * 0.5),
      seg = 4;
    let prev = null;
    for (let k = 0; k <= seg; k++) {
      const t = k / seg,
        r = lean * L * t,
        y = L * (t - curl * t * t),
        cx = ca * r,
        cz = sa * r,
        ww = w * (1 - t * 0.9),
        A = [cx - sa * ww, y, cz + ca * ww],
        B = [cx + sa * ww, y, cz - ca * ww];
      if (prev) {
        const [pa, pb] = prev;
        P.push(...pa, ...pb, ...B, ...pa, ...B, ...A, ...pb, ...pa, ...A, ...pb, ...A, ...B);
        for (let q = 0; q < 12; q++) N.push(ca * 0.3, 1, sa * 0.3);
      }
      prev = [A, B];
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.normalizeNormals();
  return g;
}
function placeInst(geo, mat, max, tries, where, setup) {
  const m = new THREE.InstancedMesh(geo, mat, max);
  let n = 0;
  for (let t = 0; t < tries && n < max; t++) {
    const p = where();
    if (!p) continue;
    setup(m, n, p);
    n++;
  }
  m.count = n;
  m.instanceMatrix.needsUpdate = true;
  if (m.instanceColor) m.instanceColor.needsUpdate = true;
  scene.add(m);
  return m;
}
const quebradaPt = () => {
  const z = -268 + rnd() * 140,
    w = riverW(z),
    x = riverX(z) + (rnd() < 0.5 ? -1 : 1) * (w * 0.5 + 2 + rnd() * 40),
    h = H(x, z);
  return h > 0.4 && h < 22 && slopeAt(x, z) < 0.8 && !clearing(x, z) && !hitObs(x, z, 0.8) ? [x, z, h] : null;
};
const wetPt = () => {
  const z = -100 + rnd() * 370,
    x = riverX(z) + (rnd() < 0.5 ? -1 : 1) * (riverW(z) * 0.5 + 1 + rnd() * 22),
    h = H(x, z);
  return h > 0.05 && h < 1.8 && !clearing(x, z) && roadD(x, z) > 3 && !hitObs(x, z, 0.8) ? [x, z, h] : null;
};
{
  // caraguatá en la quebrada: roseta grande de hojas largas y arqueadas, racimo de frutos amarillos al centro
  const g1 = bladeGeo(16, 1.1, 0.07, 0.75, 0.45, rnd),
    fr = [];
  for (let i = 0; i < 14; i++) {
    const a = i * 2.4,
      r = 0.04 + (i % 4) * 0.025,
      y = 0.3 + (i % 5) * 0.06;
    fr.push(tf(new THREE.SphereGeometry(0.045, 7, 5), Math.cos(a) * r, y, Math.sin(a) * r, 1, 1.25, 1));
  }
  fr.push(tf(new THREE.CylinderGeometry(0.025, 0.035, 0.3, 5), 0, 0.15, 0));
  const g2 = mergeGeos(fr);
  const CL = {c: null, left: 0},
    clumpPt = () => {
      if (!CL.left) {
        let c = null;
        for (let t = 0; t < 40 && !c; t++) {
          const p = quebradaPt();
          if (p && hitObs(p[0], p[1], 5)) c = p;
        }
        if (!c) return null;
        CL.c = c;
        CL.left = 3 + Math.floor(rnd() * 5);
      }
      CL.left--;
      const a = rnd() * 6.28,
        r = 0.8 + rnd() * 2.6,
        x = CL.c[0] + Math.cos(a) * r,
        z = CL.c[1] + Math.sin(a) * r,
        h = H(x, z);
      return h > 0.4 && slopeAt(x, z) < 0.85 && !clearing(x, z) ? [x, z, h] : null;
    };
  const leaves = placeInst(g1, M(0xffffff, 0.7), 170, 4000, clumpPt, (m, i, p) => {
    const s = 1.2 + rnd() * 1;
    dummy.position.set(p[0], p[2] - 0.05, p[1]);
    dummy.rotation.set(0, rnd() * 6.28, 0);
    dummy.scale.set(s, s * 0.8, s);
    dummy.updateMatrix();
    m.setMatrixAt(i, dummy.matrix);
    tmpC.setRGB(0.16 + rnd() * 0.06, 0.32 + rnd() * 0.08, 0.14);
    m.setColorAt(i, tmpC);
  });
  const fruits = new THREE.InstancedMesh(g2, M(0xf0922a, 0.45, {emissive: 0x3a1a00}), leaves.count);
  const mt = new THREE.Matrix4();
  let nf = 0;
  for (let i = 0; i < leaves.count; i++) {
    if (rnd() < 0.7) {
      leaves.getMatrixAt(i, mt);
      fruits.setMatrixAt(nf++, mt);
    }
  }
  fruits.count = nf;
  fruits.castShadow = true;
  fruits.instanceMatrix.needsUpdate = true;
  scene.add(fruits);
}
{
  // caraguatá falso en el arroyo medio y bajo: hojas finas y rígidas, vara florida alta
  const g1 = bladeGeo(18, 1.3, 0.045, 0.35, 0.1, rnd),
    stalk = mergeGeos([
      tf(new THREE.CylinderGeometry(0.02, 0.03, 1.6, 5), 0, 0.8, 0),
      tf(new THREE.SphereGeometry(0.06, 6, 4), 0, 1.62, 0),
      tf(new THREE.SphereGeometry(0.045, 6, 4), 0.12, 1.45, 0),
      tf(new THREE.SphereGeometry(0.045, 6, 4), -0.1, 1.5, 0.05)
    ]);
  const put = (m, i, p, s) => {
    dummy.position.set(p[0], p[2] - 0.03, p[1]);
    dummy.rotation.set(0, rnd() * 6.28, 0);
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    m.setMatrixAt(i, dummy.matrix);
  };
  const L1 = [],
    add = p => {
      L1.push(p);
    };
  for (let t = 0; t < 9000 && L1.length < 420; t++) {
    const p = wetPt();
    if (p) add(p);
  }
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * 6.283;
    if (Math.abs(Math.cos(a)) > 0.94) continue;
    const r = BARRO.r + 1.5 + rnd() * 1.5,
      x = BARRO.x + Math.cos(a) * r,
      z = BARRO.z + Math.sin(a) * r;
    L1.push([x, z, H(x, z), 1]);
  }
  const lm = new THREE.InstancedMesh(g1, M(0xffffff, 0.8), L1.length),
    sm = new THREE.InstancedMesh(stalk, M(0xc9c7a0, 0.8), L1.length);
  let ns = 0;
  L1.forEach((p, i) => {
    const s = 0.8 + rnd() * 0.5;
    put(lm, i, p, s);
    tmpC.setRGB(0.42 + rnd() * 0.06, 0.5 + rnd() * 0.06, 0.4);
    lm.setColorAt(i, tmpC);
    if (rnd() < 0.55) {
      put(sm, ns, p, s);
      ns++;
      if (!p[3]) CFALSO.push([p[0], p[2] - 0.03 + 1.62 * s, p[1]]);
    }
  });
  lm.count = L1.length;
  sm.count = ns;
  lm.instanceMatrix.needsUpdate = true;
  lm.instanceColor.needsUpdate = true;
  sm.instanceMatrix.needsUpdate = true;
  scene.add(lm, sm);
}
{
  // espinillos en el pastizal: copa chata y flores amarillas
  const wood = mergeGeos([
      tf(new THREE.CylinderGeometry(0.06, 0.1, 1.6, 6), 0, 0.8, 0, 1, 1, 1, 0, 0.12),
      tf(new THREE.CylinderGeometry(0.04, 0.07, 1.2, 5), 0.35, 1.5, 0, 1, 1, 1, 0, -0.6),
      tf(new THREE.CylinderGeometry(0.04, 0.06, 1.1, 5), -0.3, 1.55, 0.1, 1, 1, 1, 0.2, 0.55)
    ]),
    crown = mergeGeos([
      tf(blob(1.2, 0.25), 0, 2.25, 0, 1.35, 0.32, 1.25),
      tf(blob(0.8, 0.2), 0.8, 2.05, 0.3, 1, 0.35, 1),
      tf(blob(0.8, 0.2), -0.7, 2.1, -0.3, 1, 0.35, 1)
    ]),
    fl = [];
  for (let i = 0; i < 26; i++) {
    const a = rnd() * 6.28,
      r = rnd() * 1.4;
    fl.push(tf(new THREE.SphereGeometry(0.07, 5, 4), Math.cos(a) * r, 2.35 + rnd() * 0.2, Math.sin(a) * r));
  }
  const flG = mergeGeos(fl),
    pts = [];
  for (let t = 0; t < 9000 && pts.length < 90; t++) {
    const x = 40 + rnd() * 190,
      z = -40 + rnd() * 230,
      h = H(x, z);
    if (
      h < 1.8 ||
      slopeAt(x, z) > 0.4 ||
      clearing(x, z) ||
      roadD(x, z) < 6 ||
      Math.hypot(x - BARRO.x, z - BARRO.z) < BARRO.r + 6 ||
      fbm(x * 0.025 + 60, z * 0.025, 3) < 0.5 ||
      hitObs(x, z, 4) ||
      Math.hypot(x - START.x, z - START.z) < 25
    )
      continue;
    pts.push([x, z, h]);
    addObs(x, z, 0.25, 1);
  }
  const wm = new THREE.InstancedMesh(wood, M(0x4a3a2c, 0.95), pts.length),
    cm = new THREE.InstancedMesh(crown, M(0xffffff, 0.9, {flatShading: true}), pts.length),
    fm = new THREE.InstancedMesh(flG, M(0xf2c522, 0.5, {emissive: 0x332600}), pts.length);
  pts.forEach((p, i) => {
    const s = 0.8 + rnd() * 0.5;
    dummy.position.set(p[0], p[2] - 0.05, p[1]);
    dummy.rotation.set(0, rnd() * 6.28, 0);
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    wm.setMatrixAt(i, dummy.matrix);
    cm.setMatrixAt(i, dummy.matrix);
    fm.setMatrixAt(i, dummy.matrix);
    tmpC.setRGB(0.38 + rnd() * 0.06, 0.5 + rnd() * 0.06, 0.24);
    cm.setColorAt(i, tmpC);
    ESPIN.push([p[0], p[2] - 0.05 + 2.45 * s, p[1]]);
  });
  for (const m of [wm, cm, fm]) {
    m.castShadow = true;
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    scene.add(m);
  }
}
{
  // envira en la sierra: arbustos bajos y tupidos
  const g = mergeGeos([
    tf(new THREE.CylinderGeometry(0.04, 0.06, 0.5, 5), 0, 0.25, 0),
    tf(blob(0.45, 0.18), 0, 0.7, 0, 1.1, 0.8, 1.1),
    tf(blob(0.35, 0.14), 0.32, 0.55, 0.1, 1, 0.8, 1),
    tf(blob(0.32, 0.14), -0.28, 0.58, -0.15, 1, 0.8, 1)
  ]);
  placeInst(
    g,
    M(0xffffff, 0.85, {flatShading: true}),
    420,
    9000,
    () => {
      const x = (rnd() * 2 - 1) * (HALF - 40),
        z = -110 - rnd() * 150,
        h = H(x, z);
      return h > 8 && slopeAt(x, z) < 0.9 && !clearing(x, z) && !hitObs(x, z, 1.2) ? [x, z, h] : null;
    },
    (m, i, p) => {
      const s = 0.8 + rnd() * 0.6;
      dummy.position.set(p[0], p[2] - 0.05, p[1]);
      dummy.rotation.set(0, rnd() * 6.28, 0);
      dummy.scale.set(s, s, s);
      dummy.updateMatrix();
      m.setMatrixAt(i, dummy.matrix);
      tmpC.setRGB(0.17 + rnd() * 0.05, 0.27 + rnd() * 0.06, 0.15);
      m.setColorAt(i, tmpC);
    }
  );
}
{
  // claveles del aire en los paredones: matitas plateadas con flores rosadas
  const g = bladeGeo(14, 0.22, 0.012, 0.9, 0.2, rnd),
    fl = new THREE.SphereGeometry(0.035, 6, 4);
  fl.translate(0, 0.06, 0);
  const pts = [];
  for (let t = 0; t < 40000 && pts.length < 500; t++) {
    const x = (rnd() * 2 - 1) * (HALF - 30),
      z = (rnd() * 2 - 1) * (HALF - 30),
      sl = slopeAt(x, z),
      h = H(x, z);
    if (sl > 1.05 && h > 1 && h < 40) pts.push([x, z, h]);
  }
  const tm = new THREE.InstancedMesh(g, M(0xb7bdb4, 0.8), pts.length),
    fm = new THREE.InstancedMesh(fl, M(0xe07aa8, 0.6), pts.length);
  let nf = 0;
  pts.forEach((p, i) => {
    const s = 0.8 + rnd() * 0.7;
    dummy.position.set(p[0], p[2] + 0.05, p[1]);
    dummy.rotation.set((rnd() - 0.5) * 1.2, rnd() * 6.28, (rnd() - 0.5) * 1.2);
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    tm.setMatrixAt(i, dummy.matrix);
    if (rnd() < 0.5) {
      fm.setMatrixAt(nf, dummy.matrix);
      nf++;
    }
  });
  tm.count = pts.length;
  fm.count = nf;
  tm.instanceMatrix.needsUpdate = true;
  fm.instanceMatrix.needsUpdate = true;
  scene.add(tm, fm);
}
{
  // flores y hierbas del pastizal, en manchones
  const stem = new THREE.CylinderGeometry(0.012, 0.016, 0.62, 4);
  stem.translate(0, 0.31, 0);
  const head = new THREE.SphereGeometry(0.1, 7, 4);
  head.scale(1, 0.5, 1);
  head.translate(0, 0.63, 0);
  const cols = [
      [1, 0.78, 0.1],
      [1, 1, 0.96],
      [0.62, 0.3, 0.85],
      [0.9, 0.18, 0.12],
      [0.4, 0.6, 1],
      [1, 0.5, 0.08]
    ],
    pts = [];
  for (let t = 0; t < 60000 && pts.length < 6000; t++) {
    const x = (rnd() * 2 - 1) * (HALF - 14),
      z = (rnd() * 2 - 1) * (HALF - 14),
      h = H(x, z);
    if (h < 1.6 || slopeAt(x, z) > 0.5) continue;
    const patch = fbm(x * 0.03 + 40, z * 0.03 + 9, 3);
    if (rnd() > 0.04 + ss(0.42, 0.6, patch) * 0.9) continue;
    if (roadD(x, z) < 2.5 || sandAt(x, z) > 0.2 || mudAt(x, z) > 0.2) continue;
    pts.push([x, z, h, Math.floor(fbm(x * 0.02 + 3, z * 0.02 + 70, 2) * cols.length * 1.6) % cols.length]);
  }
  const sm = new THREE.InstancedMesh(stem, M(0x5d7a35, 0.9), pts.length),
    hm = new THREE.InstancedMesh(head, M(0xffffff, 0.6, {emissive: 0x222222}), pts.length);
  pts.forEach((p, i) => {
    const s = 1 + rnd() * 0.7;
    dummy.position.set(p[0], p[2] - 0.02, p[1]);
    dummy.rotation.set((rnd() - 0.5) * 0.25, rnd() * 6.28, (rnd() - 0.5) * 0.25);
    dummy.scale.set(s, s * (0.8 + rnd() * 0.6), s);
    dummy.updateMatrix();
    sm.setMatrixAt(i, dummy.matrix);
    hm.setMatrixAt(i, dummy.matrix);
    const c = cols[p[3]];
    tmpC.setRGB(c[0], c[1], c[2]);
    hm.setColorAt(i, tmpC);
  });
  sm.count = hm.count = pts.length;
  sm.userData.grass = hm.userData.grass = true;
  sm.instanceMatrix.needsUpdate = true;
  hm.instanceMatrix.needsUpdate = true;
  hm.instanceColor.needsUpdate = true;
  scene.add(sm, hm);
}

{
  // agua de los charcos inundables, con juncos alrededor
  const pm = M(0x6a5236, 0.12, {transparent: true, opacity: 0.9, metalness: 0.2}),
    rg = bladeGeo(10, 0.7, 0.025, 0.25, 0.1, rnd),
    reeds = [];
  for (const p of PUDDLES) {
    const g = new THREE.CircleGeometry(p.r, 24),
      pos = g.attributes.position;
    for (let i = 1; i < pos.count; i++) {
      const a = Math.atan2(pos.getY(i), pos.getX(i)),
        k = 0.9 + 0.08 * Math.sin(a * 3 + p.x) + 0.05 * Math.sin(a * 5 + p.z);
      pos.setXY(i, pos.getX(i) * k, pos.getY(i) * k);
    }
    const cMix = new THREE.Color(0x6a5236).lerp(new THREE.Color(0x8ab0bc), 0.25 + Math.random() * 0.45),
      pmi = pm.clone();
    pmi.color = cMix;
    const m = new THREE.Mesh(g, pmi);
    m.rotation.x = -Math.PI / 2;
    m.position.set(p.x, p.L, p.z);
    m.receiveShadow = true;
    scene.add(m);
    for (let i = 0; i < Math.round(p.r * 4); i++) {
      const a = rnd() * 6.28,
        r = p.r * (0.92 + rnd() * 0.35);
      reeds.push([p.x + Math.cos(a) * r, p.z + Math.sin(a) * r]);
    }
  }
  const im = new THREE.InstancedMesh(rg, M(0x3f6a2a, 0.85), Math.max(1, reeds.length));
  reeds.forEach((q, i) => {
    const sc = 0.8 + rnd() * 0.7;
    dummy.position.set(q[0], H(q[0], q[1]) - 0.03, q[1]);
    dummy.rotation.set(0, rnd() * 6.28, 0);
    dummy.scale.set(sc, sc * 1.3, sc);
    dummy.updateMatrix();
    im.setMatrixAt(i, dummy.matrix);
  });
  im.count = reeds.length;
  im.instanceMatrix.needsUpdate = true;
  scene.add(im);
}
const SURF = [];

const CLOUDS = [];
{
  // nubes que el viento va moviendo; algunas bajas sobre la sierra, por debajo del vuelo del águila
  const cm = M(0xffffff, 1, {flatShading: true, emissive: 0x8a8f96, emissiveIntensity: 0.55});
  for (let i = 0; i < 20; i++) {
    const low = i < 6,
      parts = [];
    const n = 5 + Math.floor(rnd() * 5),
      sx = low ? 14 : 22 + rnd() * 18;
    for (let k = 0; k < n; k++) {
      const r = (0.5 + rnd() * 0.6) * sx * 0.42;
      parts.push(
        tf(
          new THREE.IcosahedronGeometry(1, 1),
          (rnd() - 0.5) * sx * 1.6,
          rnd() * sx * 0.15,
          (rnd() - 0.5) * sx * 0.7,
          r * 1.3,
          r * 0.6,
          r
        )
      );
    }
    const m = new THREE.Mesh(mergeGeos(parts), cm);
    const x = low ? -80 + (rnd() - 0.5) * 160 : (rnd() - 0.5) * WORLD * 1.3,
      z = low ? -215 + (rnd() - 0.5) * 120 : (rnd() - 0.5) * WORLD * 1.3,
      y = low ? 62 + rnd() * 12 : 115 + rnd() * 55;
    m.position.set(x, y, z);
    m.rotation.y = rnd() * 0.6;
    m.castShadow = false;
    m.receiveShadow = false;
    scene.add(m);
    CLOUDS.push({m, v: 1.2 + rnd() * 1.2, low});
  }
}
function updateClouds(dt) {
  const L = WORLD * 0.68;
  for (const c of CLOUDS) {
    c.m.position.x += c.v * dt;
    c.m.position.z += c.v * 0.35 * dt;
    if (c.low) {
      if (c.m.position.x > 60) {
        c.m.position.x = -220;
      }
      if (c.m.position.z > -120) c.m.position.z = -300;
    } else {
      if (c.m.position.x > L) c.m.position.x = -L;
      if (c.m.position.z > L) c.m.position.z = -L;
    }
  }
}