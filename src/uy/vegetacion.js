// ===== VEGETACIÓN =====
const M = (c, r = 0.88, o = {}) => new THREE.MeshStandardMaterial(Object.assign({color: c, roughness: r}, o));
const dummy = new THREE.Object3D(),
  tmpC = new THREE.Color();
function jitter(geo, amt) {
  const p = geo.attributes.position;
  const m = new Map();
  for (let i = 0; i < p.count; i++) {
    const kq = v => Math.round(v * 1000) || 0,
      key = kq(p.getX(i)) + ',' + kq(p.getY(i)) + ',' + kq(p.getZ(i));
    if (!m.has(key)) m.set(key, [(rnd() - 0.5) * amt, (rnd() - 0.5) * amt, (rnd() - 0.5) * amt]);
    const d = m.get(key);
    p.setXYZ(i, p.getX(i) + d[0], p.getY(i) + d[1], p.getZ(i) + d[2]);
  }
  geo.computeVertexNormals();
  return geo;
}
function nearPlace(x, z, id, r) {
  const p = PLACES.find(q => q.id === id);
  return Math.hypot(x - p.x, z - p.z) < r;
}
const lagoonR = (x, z) => Math.hypot(x - 190, z + 110);
// árboles autóctonos: coronilla, tala, arrayán, ceibo (+ ombúes sueltos)
function rod(a, b, r0, r1, seg) {
  const A = new THREE.Vector3(...a),
    B = new THREE.Vector3(...b),
    d = B.clone().sub(A),
    L = d.length(),
    g = new THREE.CylinderGeometry(r1, r0, L, seg || 6);
  g.translate(0, L / 2, 0);
  g.applyMatrix4(
    new THREE.Matrix4().makeRotationFromQuaternion(
      new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())
    )
  );
  g.translate(A.x, A.y, A.z);
  return g;
}
const RODM = (a, b, r0, r1, m, p) => {
  const x = new THREE.Mesh(rod(a, b, r0, r1, 8), m);
  x.castShadow = true;
  p.add(x);
  return x;
};
function mergeGeos(list) {
  let n = 0;
  const parts = list.map(g => (g.index ? g.toNonIndexed() : g));
  for (const g of parts) n += g.attributes.position.count;
  const P = new Float32Array(n * 3),
    Nn = new Float32Array(n * 3);
  let o = 0;
  for (const g of parts) {
    P.set(g.attributes.position.array, o);
    Nn.set(g.attributes.normal.array, o);
    o += g.attributes.position.count * 3;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(Nn, 3));
  return g;
}
function tf(geo, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, rz = 0) {
  geo.scale(sx, sy, sz);
  if (rx) geo.rotateX(rx);
  if (rz) geo.rotateZ(rz);
  geo.translate(x, y, z);
  return geo;
}
const blob = (r, j) => jitter(new THREE.IcosahedronGeometry(r, 1), j);
const TREES = {
  coronilla: {
    wood: mergeGeos([
      tf(new THREE.CylinderGeometry(0.13, 0.22, 1.4, 6), 0, 0.7, 0),
      tf(new THREE.CylinderGeometry(0.07, 0.1, 1, 5), 0.3, 1.3, 0, 1, 1, 1, 0, -0.7)
    ]),
    leaf: mergeGeos([
      tf(blob(1.5, 0.45), 0, 2.1, 0, 1.15, 0.72, 1.1),
      tf(blob(1, 0.35), 0.9, 1.7, 0.4, 1, 0.8, 1),
      tf(blob(0.95, 0.35), -0.8, 1.75, -0.5, 1, 0.8, 1)
    ]),
    woodC: 0x3b3631,
    col: () => [0.11 + rnd() * 0.04, 0.2 + rnd() * 0.05, 0.09 + rnd() * 0.03],
    r: 0.5
  },
  tala: {
    wood: mergeGeos([
      tf(new THREE.CylinderGeometry(0.1, 0.19, 2.6, 6), 0, 1.3, 0, 1, 1, 1, 0, 0.12),
      tf(new THREE.CylinderGeometry(0.05, 0.08, 1.6, 5), -0.55, 2.4, 0.1, 1, 1, 1, 0, 0.9),
      tf(new THREE.CylinderGeometry(0.05, 0.07, 1.4, 5), 0.45, 2.6, -0.2, 1, 1, 1, 0.3, -0.7)
    ]),
    leaf: mergeGeos([
      tf(blob(0.95, 0.45), -0.25, 3.4, 0, 1.1, 0.75, 1.1),
      tf(blob(0.8, 0.4), -1.25, 3.0, 0.3, 1, 0.7, 1),
      tf(blob(0.75, 0.4), 1.0, 3.2, -0.4, 1, 0.7, 1),
      tf(blob(0.6, 0.3), 0.2, 4.1, 0.5, 1, 0.7, 1)
    ]),
    woodC: 0x6d6458,
    col: () => [0.3 + rnd() * 0.07, 0.43 + rnd() * 0.07, 0.17 + rnd() * 0.04],
    r: 0.4
  },
  arrayan: {
    wood: mergeGeos([
      tf(new THREE.CylinderGeometry(0.12, 0.2, 3.4, 7), 0, 1.7, 0),
      tf(new THREE.CylinderGeometry(0.06, 0.08, 1.4, 5), 0.35, 2.9, 0, 1, 1, 1, 0, -0.5)
    ]),
    leaf: mergeGeos([
      tf(blob(1.2, 0.3), 0, 4.2, 0, 1, 1.45, 1),
      tf(blob(0.8, 0.25), 0.5, 3.4, 0.4, 1, 1.1, 1),
      tf(blob(0.7, 0.25), -0.45, 5.3, -0.2, 1, 1, 1)
    ]),
    woodC: 0x9a5a36,
    col: () => [0.19 + rnd() * 0.05, 0.34 + rnd() * 0.06, 0.14 + rnd() * 0.03],
    r: 0.35
  },
  ceibo: {
    wood: mergeGeos([
      rod([0, -0.1, 0], [-0.27, 1.6, 0], 0.3, 0.17, 7),
      rod([-0.27, 1.55, 0], [0.25, 2.7, -0.05], 0.15, 0.08, 6),
      rod([-0.27, 1.55, 0], [-1.05, 2.55, -0.2], 0.14, 0.07, 6),
      rod([-0.27, 1.55, 0], [-0.3, 2.6, 0.75], 0.12, 0.06, 5)
    ]),
    leaf: mergeGeos([
      tf(blob(0.85, 0.5), 0.2, 3.0, 0, 1.2, 0.55, 1.1),
      tf(blob(0.7, 0.45), -1.1, 2.85, -0.2, 1, 0.55, 1),
      tf(blob(0.6, 0.4), -0.35, 2.9, 0.85, 1, 0.55, 1)
    ]),
    extra: mergeGeos(
      [
        [0.5, 3.35, 0.3],
        [-0.2, 3.4, -0.3],
        [-1.2, 3.15, 0.1],
        [-0.9, 3.1, -0.6],
        [0.3, 3.2, 0.8],
        [-0.5, 3.35, 0.9],
        [0.9, 3.0, -0.2],
        [-1.5, 2.9, -0.3],
        [0, 3.45, 0.5]
      ].map(p => tf(new THREE.SphereGeometry(0.09, 6, 4), p[0], p[1], p[2], 1, 1.7, 1))
    ),
    extraC: 0xc4241b,
    woodC: 0x5f574e,
    col: () => [0.32 + rnd() * 0.06, 0.46 + rnd() * 0.06, 0.2 + rnd() * 0.04],
    r: 0.45
  }
};
{
  const MAX = 1500,
    IM = {};
  for (const [id, T] of Object.entries(TREES)) {
    IM[id] = {
      n: 0,
      meshes: [
        new THREE.InstancedMesh(T.wood, M(T.woodC, 0.95), MAX),
        new THREE.InstancedMesh(T.leaf, M(0xffffff, 0.92, {flatShading: true}), MAX)
      ]
    };
    if (T.extra) IM[id].meshes.push(new THREE.InstancedMesh(T.extra, M(T.extraC, 0.55, {emissive: 0x400806}), MAX));
  }
  for (let t = 0; t < 30000; t++) {
    const x = (rnd() * 2 - 1) * (HALF - 20),
      z = (rnd() * 2 - 1) * (HALF - 20),
      h = H(x, z);
    if (h < 0.5 || coastM(x, z) > 0.15) continue;
    const sl = slopeAt(x, z);
    if (sl > 0.85) continue;
    const d = Math.abs(x - riverX(z)),
      w = riverW(z),
      isleta = fbm(x * 0.02 + 40, z * 0.02, 3) > 0.62;
    let p = 0.012;
    if (d > w * 0.55 + 2 && d < w + 36) p = 0.5 * (1 - ss(w + 12, w + 36, d));
    if (isleta) p = Math.max(p, 0.32);
    if (z < -100) p = Math.max(p, 0.07 * (1 - ss(0.4, 0.8, sl)));
    if (
      clearing(x, z) ||
      mudAt(x, z) > 0.2 ||
      sandAt(x, z) > 0.2 ||
      Math.hypot(x - START.x, z - START.z) < 26 ||
      nearPlace(x, z, 'tapera', 20) ||
      nearPlace(x, z, 'gruta', 16) ||
      lagoonR(x, z) < 44 ||
      nearPlace(x, z, 'valle', 38) ||
      nearPlace(x, z, 'palmar', 50)
    )
      p = 0;
    if (rnd() > p) continue;
    // qué árbol va según la zona
    const W = {
      ceibo: d < w + 10 || h < 1.6 ? 1.3 : 0,
      arrayan: d > w + 3 && d < w + 34 ? 1.1 : 0,
      coronilla: z < -100 ? 1.4 : isleta ? 0.6 : 0.25,
      tala: z < -100 ? 0.5 : isleta ? 1.1 : 0.45
    };
    let tot = 0;
    for (const k in W) tot += W[k];
    let r = rnd() * tot,
      id = 'tala';
    for (const k in W) {
      r -= W[k];
      if (r <= 0) {
        id = k;
        break;
      }
    }
    const T = TREES[id],
      I = IM[id];
    if (I.n >= MAX || hitObs(x, z, 3.0)) continue;
    const s = 0.75 + rnd() * 0.6;
    dummy.position.set(x, h - 0.1, z);
    dummy.rotation.set((rnd() - 0.5) * 0.08, rnd() * 6.28, (rnd() - 0.5) * 0.08);
    dummy.scale.set(s, s * (0.85 + rnd() * 0.3), s);
    dummy.updateMatrix();
    for (const m of I.meshes) m.setMatrixAt(I.n, dummy.matrix);
    const c = T.col();
    tmpC.setRGB(c[0], c[1], c[2]);
    I.meshes[1].setColorAt(I.n, tmpC);
    addObs(x, z, 0.28 * s, 1);
    I.n++;
  }
  for (const id in IM) {
    const I = IM[id];
    I.meshes.forEach((m, i) => {
      m.count = I.n;
      m.castShadow = true;
      m.receiveShadow = i === 1;
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
      scene.add(m);
    });
  }
}
const PALMS = [],
  CFALSO = [],
  ESPIN = [];
const DECO_UPS = [];
// palmar de butiá
{
  const MAX = 170,
    trunkG = new THREE.CylinderGeometry(0.24, 0.32, 1, 7);
  trunkG.translate(0, 0.5, 0);
  const crownG = (() => {
    const pos = [],
      nor = [],
      NF = 15;
    for (let f = 0; f < NF; f++) {
      const a = (f / NF) * 6.283 + (f % 2) * 0.2,
        ca = Math.cos(a),
        sa = Math.sin(a),
        up = f % 4 === 0;
      const L = up ? 2.0 : 2.5 + ((f * 7) % 3) * 0.3,
        rise = up ? 1.5 : 0.85,
        droop = up ? 0.4 : 1.7;
      const P = t => [ca * L * t, rise * Math.sin(Math.PI * t * 0.7) - droop * t * t, sa * L * t];
      const S = 12;
      let prev = null;
      for (let i = 0; i <= S; i++) {
        const t = i / S,
          c = P(t),
          w = 0.5 * (1 - t * 0.8) * (i === 0 ? 0.25 : i % 2 ? 1 : 0.45),
          k = w * 0.5;
        const L1 = [c[0] - sa * w, c[1] - k, c[2] + ca * w],
          R1 = [c[0] + sa * w, c[1] - k, c[2] - ca * w];
        if (prev) {
          const [pc, pl, pr] = prev;
          const tri = (A, B, C) => {
            pos.push(...A, ...B, ...C, ...A, ...C, ...B);
            for (let q = 0; q < 6; q++) nor.push(ca * 0.35, 1, sa * 0.35);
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
  })();
  const trunks = new THREE.InstancedMesh(trunkG, M(0x6b5d4c), MAX),
    crowns = new THREE.InstancedMesh(crownG, M(0xffffff, 0.85), MAX);
  const P = PLACES.find(q => q.id === 'palmar');
  let n = 0;
  const FRT = [];
  for (let t = 0; t < 3000 && n < MAX; t++) {
    const a = rnd() * 6.28,
      r = Math.sqrt(rnd()) * 60,
      x = P.x + Math.cos(a) * r,
      z = P.z + Math.sin(a) * r * 0.8,
      h = H(x, z);
    if (
      h < 0.6 ||
      z > COASTZ(x) - 40 ||
      Math.hypot(x - BARRO.x, z - BARRO.z) < BARRO.r + 6 ||
      slopeAt(x, z) > 0.6 ||
      rnd() > 1 - r / 70
    )
      continue;
    const th = 3.2 + rnd() * 2.6,
      s = 0.8 + rnd() * 0.35;
    dummy.position.set(x, h - 0.1, z);
    dummy.rotation.set((rnd() - 0.5) * 0.12, rnd() * 6.28, (rnd() - 0.5) * 0.12);
    dummy.scale.set(s, th, s);
    dummy.updateMatrix();
    trunks.setMatrixAt(n, dummy.matrix);
    PALMS.push([x, h - 0.1 + th + 1.05 * s, z]);
    dummy.position.set(x, h - 0.1 + th, z);
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    crowns.setMatrixAt(n, dummy.matrix);
    tmpC.setRGB(0.2 + rnd() * 0.06, 0.29 + rnd() * 0.05, 0.22 + rnd() * 0.04);
    crowns.setColorAt(n, tmpC);
    addObs(x, z, 0.45, 1);
    if (rnd() < 0.35) FRT.push([x, h - 0.1 + th - 0.15 * s, z, s, rnd() * 6.28]);
    n++;
  }
  {
    const pts = [];
    for (let i = 0; i < 14; i++) {
      const g = new THREE.SphereGeometry(0.07, 6, 4);
      const a = i * 2.4,
        r = 0.06 + (i % 4) * 0.04;
      g.translate(Math.cos(a) * r, -i * 0.025, Math.sin(a) * r);
      pts.push(g);
    }
    const cg = mergeGeos(pts),
      fm = new THREE.InstancedMesh(cg, M(0xe8961e, 0.5), Math.max(1, FRT.length));
    FRT.forEach((p, i) => {
      dummy.position.set(p[0] + Math.cos(p[4]) * 0.35 * p[3], p[1], p[2] + Math.sin(p[4]) * 0.35 * p[3]);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(p[3], p[3], p[3]);
      dummy.updateMatrix();
      fm.setMatrixAt(i, dummy.matrix);
    });
    fm.count = FRT.length;
    scene.add(fm);
  }
  for (const m of [trunks, crowns]) {
    m.count = n;
    m.castShadow = true;
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    scene.add(m);
  }
}
// pindó en las quebradas: tronco alto y fino, hojas largas que cuelgan
{
  const crownG = (() => {
    const pos = [],
      nor = [],
      NF = 13;
    for (let f = 0; f < NF; f++) {
      const a = (f / NF) * 6.283 + (f % 2) * 0.25,
        ca = Math.cos(a),
        sa = Math.sin(a),
        up = f % 5 === 0;
      const L = up ? 2.6 : 3.3 + ((f * 5) % 3) * 0.3,
        rise = up ? 1.6 : 0.9,
        droop = up ? 0.6 : 2.6;
      const P = t => [ca * L * t, rise * Math.sin(Math.PI * t * 0.6) - droop * t * t * t, sa * L * t];
      const S = 14;
      let prev = null;
      for (let i = 0; i <= S; i++) {
        const t = i / S,
          c = P(t),
          w = 0.55 * (1 - t * 0.7) * (i === 0 ? 0.2 : i % 2 ? 1 : 0.35),
          k = w * 0.9;
        const L1 = [c[0] - sa * w, c[1] - k, c[2] + ca * w],
          R1 = [c[0] + sa * w, c[1] - k, c[2] - ca * w];
        if (prev) {
          const [pc, pl, pr] = prev;
          const tri = (A, B, C) => {
            pos.push(...A, ...B, ...C, ...A, ...C, ...B);
            for (let q = 0; q < 6; q++) nor.push(ca * 0.35, 1, sa * 0.35);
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
  })();
  const trunkG = new THREE.CylinderGeometry(0.17, 0.22, 1, 8);
  trunkG.translate(0, 0.5, 0);
  const MAX = 70,
    trunks = new THREE.InstancedMesh(trunkG, M(0x8a8478, 0.8), MAX),
    crowns = new THREE.InstancedMesh(crownG, M(0xffffff, 0.85), MAX);
  let n = 0;
  const putP = (x, z, h) => {
    const th = (7 + rnd() * 5) * mix(1, 0.5, ss(10, 40, Math.abs(x - riverX(z)))),
      s = 0.85 + rnd() * 0.3;
    dummy.position.set(x, h - 0.1, z);
    dummy.rotation.set((rnd() - 0.5) * 0.1, rnd() * 6.28, (rnd() - 0.5) * 0.1);
    dummy.scale.set(s, th, s);
    dummy.updateMatrix();
    trunks.setMatrixAt(n, dummy.matrix);
    const top = new THREE.Vector3(0, 1, 0).applyMatrix4(dummy.matrix);
    dummy.position.copy(top);
    dummy.rotation.set(0, rnd() * 6.28, 0);
    dummy.scale.set(s, s, s);
    dummy.updateMatrix();
    crowns.setMatrixAt(n, dummy.matrix);
    tmpC.setRGB(0.14 + rnd() * 0.05, 0.27 + rnd() * 0.06, 0.12 + rnd() * 0.04);
    crowns.setColorAt(n, tmpC);
    addObs(x, z, 0.35, 1);
    n++;
  };
  for (let t = 0; t < 9000 && n < 45; t++) {
    const z = -275 + rnd() * 175,
      w = riverW(z),
      sd = rnd() < 0.5 ? -1 : 1,
      x = riverX(z) + sd * (w * 0.6 + 2 + rnd() * 40),
      h = H(x, z);
    if (h < 0.4 || slopeAt(x, z) > 1.1 || clearing(x, z) || nearPlace(x, z, 'gruta', 12) || hitObs(x, z, 2.6)) continue;
    if (rnd() > 0.55) continue;
    putP(x, z, h);
  }
  for (let t = 0; t < 12000 && n < MAX; t++) {
    const z = -268 + rnd() * 150,
      x = riverX(z) + (rnd() < 0.5 ? -1 : 1) * (riverW(z) * 0.5 + 8 + rnd() * 50),
      h = H(x, z);
    if (
      h < 1 ||
      h > 24 ||
      slopeAt(x, z) > 0.65 ||
      clearing(x, z) ||
      nearPlace(x, z, 'valle', 30) ||
      nearPlace(x, z, 'gruta', 12) ||
      hitObs(x, z, 2.6) ||
      rnd() > 0.12
    )
      continue;
    putP(x, z, h);
  }
  for (const m of [trunks, crowns]) {
    m.count = n;
    m.castShadow = true;
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) m.instanceColor.needsUpdate = true;
    scene.add(m);
  }
  {
    const base = [],
      mm = new THREE.Matrix4(),
      pp = new THREE.Vector3(),
      qq = new THREE.Quaternion(),
      ss = new THREE.Vector3(),
      e = new THREE.Euler(),
      q2 = new THREE.Quaternion();
    for (let i = 0; i < n; i++) {
      crowns.getMatrixAt(i, mm);
      mm.decompose(pp, qq, ss);
      base.push([pp.clone(), new THREE.Euler().setFromQuaternion(qq), ss.clone(), Math.random() * 6.28]);
    }
    let fr = 0;
    DECO_UPS.push(t => {
      if (fr++ % 2) return;
      for (let i = 0; i < base.length; i++) {
        const [b, r, sc, ph] = base[i];
        if (Math.abs(b.x - car.x) > 140 || Math.abs(b.z - car.z) > 140) continue;
        const w = Math.sin(t * 0.9 + ph) * 0.06 + Math.sin(t * 2.3 + ph * 2) * 0.025 + 0.04;
        e.set(r.x + w, r.y, r.z + w * 0.6);
        q2.setFromEuler(e);
        mm.compose(b, q2, sc);
        crowns.setMatrixAt(i, mm);
      }
      crowns.instanceMatrix.needsUpdate = true;
    });
  }
}
// piedras
{
  const rg = jitter(new THREE.DodecahedronGeometry(1, 1), 0.45);
  const MAX = 900;
  const rocks = new THREE.InstancedMesh(rg, M(0xffffff, 0.95, {flatShading: true}), MAX);
  let n = 0;
  const put = (x, z, s, col = true) => {
    if (n >= MAX) return;
    if (Math.hypot(x - CAVE_X, z - CAVE_Z) < 11) return;
    const h = H(x, z);
    dummy.position.set(x, h + s * 0.15, z);
    dummy.rotation.set(rnd() * 3, rnd() * 3, rnd() * 3);
    dummy.scale.set(s * (0.8 + rnd() * 0.5), s * (0.6 + rnd() * 0.4), s * (0.8 + rnd() * 0.5));
    dummy.updateMatrix();
    rocks.setMatrixAt(n, dummy.matrix);
    const g = 0.42 + rnd() * 0.14;
    tmpC.setRGB(g + 0.03, g, g - 0.04);
    rocks.setColorAt(n, tmpC);
    if (col && s > 1.6) addObs(x, z, s * 0.75, 2);
    n++;
  };
  for (let t = 0; t < 14000 && n < 700; t++) {
    const x = (rnd() * 2 - 1) * (HALF - 15),
      z = (rnd() * 2 - 1) * (HALF - 15),
      h = H(x, z);
    const sl = slopeAt(x, z);
    let p = z < -90 ? 0.08 + sl * 0.25 : 0.006;
    if (sl > 0.6) p += 0.1;
    if (h < -0.2 || (coastM(x, z) > 0.2 && puntaAt(x, z) < 0.3)) p = 0;
    if (puntaAt(x, z) > 0.35 && h > -0.5) p = 0.35;
    if (Math.hypot(x - START.x, z - START.z) < 24 || nearPlace(x, z, 'vado', 22) || roadD(x, z) < 5 || clearing(x, z))
      p = 0;
    if (rnd() < p) put(x, z, 0.5 + rnd() * rnd() * 3.2);
  }
  // piedras que marcan los vados
  for (const fz of [55, -115]) {
    for (let k = -1; k <= 1; k += 2)
      for (let q = 0; q < 6; q++) {
        const z = fz + k * (9 + rnd() * 3),
          x = riverX(z) + (rnd() - 0.5) * 14;
        put(x, z, 0.35 + rnd() * 0.4, false);
      }
  }
  // quebrada: bloques en las orillas
  for (let z = -260; z < -150; z += 3) {
    const w = riverW(z);
    for (const sd of [-1, 1]) {
      if (rnd() < 0.6) put(riverX(z) + sd * (w * 0.55 + rnd() * 4), z, 0.6 + rnd() * 1.4, false);
    }
  }
  rocks.count = n;
  rocks.castShadow = true;
  rocks.receiveShadow = true;
  rocks.instanceMatrix.needsUpdate = true;
  rocks.instanceColor.needsUpdate = true;
  scene.add(rocks);
}
// pasto y pajonal
{
  const pos = [],
    nor = [];
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 6.283 + rnd() * 0.6,
      ca = Math.cos(a),
      sa = Math.sin(a),
      w = 0.07,
      lean = 0.22 + rnd() * 0.3,
      h = 0.65 + rnd() * 0.5;
    pos.push(
      sa * w,
      0,
      -ca * w,
      -sa * w,
      0,
      ca * w,
      ca * lean,
      h,
      sa * lean,
      -sa * w,
      0,
      ca * w,
      sa * w,
      0,
      -ca * w,
      ca * lean,
      h,
      sa * lean
    );
    for (let q = 0; q < 6; q++) nor.push(ca * 0.2, 1, sa * 0.2);
  }
  const gg = new THREE.BufferGeometry();
  gg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  gg.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  gg.normalizeNormals();
  const MAX = 32000;
  const grass = new THREE.InstancedMesh(gg, M(0xffffff, 1), MAX);
  let n = 0;
  for (let t = 0; t < 110000 && n < MAX; t++) {
    const x = (rnd() * 2 - 1) * (HALF - 12),
      z = (rnd() * 2 - 1) * (HALF - 12),
      h = H(x, z);
    if (h < -0.25 || coastM(x, z) > 0.5) continue;
    const sl = slopeAt(x, z);
    if (sl > 0.75) continue;
    const wet = h < 1.6 && !(z < -122 && z > -272);
    let p = wet ? 0.95 : 0.42 * (1 - ss(0.3, 0.75, sl));
    if (
      Math.hypot(x - START.x, z - START.z) < 7 ||
      roadD(x, z) < 2 ||
      (x < CAVE_X + 2 && x > CAVE_X - 5 && Math.abs(z - CAVE_Z) < 5.5) ||
      sandAt(x, z) > 0.35 ||
      mudAt(x, z) > 0.45 ||
      (x < -65 && x > -84 && Math.abs(z + 185) < 5.8)
    )
      p = 0;
    if (rnd() > p) continue;
    const s = wet ? 1.4 + rnd() * 1.3 : 0.6 + rnd() * 0.8;
    dummy.position.set(x, h - 0.05, z);
    dummy.rotation.set(0, rnd() * 6.28, 0);
    dummy.scale.set(s, s * (wet ? 1.5 : 0.8), s);
    dummy.updateMatrix();
    grass.setMatrixAt(n, dummy.matrix);
    if (wet) tmpC.setRGB(0.6 + rnd() * 0.12, 0.56 + rnd() * 0.08, 0.3 + rnd() * 0.06);
    else {
      const d = fbm(x * 0.018, z * 0.018, 3),
        v = 0.9 + rnd() * 0.25;
      tmpC.setRGB(
        mix(0.42, 0.78, ss(0.38, 0.66, d)) * v,
        mix(0.52, 0.66, ss(0.38, 0.66, d)) * v,
        mix(0.22, 0.36, ss(0.38, 0.66, d)) * v
      );
    }
    grass.setColorAt(n, tmpC);
    n++;
  }
  grass.count = n;
  grass.receiveShadow = true;
  grass.userData.grass = true;
  grass.instanceMatrix.needsUpdate = true;
  grass.instanceColor.needsUpdate = true;
  scene.add(grass);
  // matas de pastizal: manojos altos y dorados del campo natural
  {
    const P2 = [],
      N2 = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 6.283 + rnd() * 0.5,
        ca = Math.cos(a),
        sa = Math.sin(a),
        w = 0.06,
        lean = 0.3 + rnd() * 0.35,
        h = 0.9 + rnd() * 0.6;
      P2.push(
        sa * w,
        0,
        -ca * w,
        -sa * w,
        0,
        ca * w,
        ca * lean,
        h,
        sa * lean,
        -sa * w,
        0,
        ca * w,
        sa * w,
        0,
        -ca * w,
        ca * lean,
        h,
        sa * lean
      );
      for (let q = 0; q < 6; q++) N2.push(ca * 0.2, 1, sa * 0.2);
    }
    const g2 = new THREE.BufferGeometry();
    g2.setAttribute('position', new THREE.Float32BufferAttribute(P2, 3));
    g2.setAttribute('normal', new THREE.Float32BufferAttribute(N2, 3));
    g2.normalizeNormals();
    const MX = 7000,
      m = new THREE.InstancedMesh(g2, M(0xffffff, 1), MX);
    let k = 0;
    for (let t = 0; t < 60000 && k < MX; t++) {
      const x = (rnd() * 2 - 1) * (HALF - 14),
        z = (rnd() * 2 - 1) * (HALF - 14),
        h = H(x, z);
      if (h < 1.6 || slopeAt(x, z) > 0.55) continue;
      const open = fbm(x * 0.012 + 70, z * 0.012, 3);
      if (rnd() > 0.12 + ss(0.45, 0.7, open) * 0.5) continue;
      if (
        roadD(x, z) < 3 ||
        Math.hypot(x - START.x, z - START.z) < 9 ||
        sandAt(x, z) > 0.2 ||
        coastM(x, z) > 0.3 ||
        mudAt(x, z) > 0.2 ||
        hitObs(x, z, 1.2) ||
        (x < CAVE_X + 2 && x > CAVE_X - 5 && Math.abs(z - CAVE_Z) < 5.5)
      )
        continue;
      const s = 0.8 + rnd() * 0.9;
      dummy.position.set(x, h - 0.05, z);
      dummy.rotation.set(0, rnd() * 6.28, 0);
      dummy.scale.set(s, s * (0.8 + rnd() * 0.5), s);
      dummy.updateMatrix();
      m.setMatrixAt(k, dummy.matrix);
      const v = 0.85 + rnd() * 0.25;
      tmpC.setRGB((0.74 + rnd() * 0.08) * v, (0.64 + rnd() * 0.06) * v, (0.36 + rnd() * 0.06) * v);
      m.setColorAt(k, tmpC);
      k++;
    }
    m.count = k;
    m.receiveShadow = true;
    m.userData.grass = true;
    m.instanceMatrix.needsUpdate = true;
    m.instanceColor.needsUpdate = true;
    scene.add(m);
  }
}
