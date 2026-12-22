// ===== BUCEO EN LA PUNTA DE PIEDRA =====
const SEAX0 = PUNTA.x - 120,
  SEAX1 = PUNTA.x + 160,
  SEAZ1 = HALF + 58;
function seaOK(x, z) {
  return z < HALF - 2 || (z < SEAZ1 && x > SEAX0 + 3 && x < SEAX1 - 3);
}
// fondo del mar más allá del borde del mapa (solo cerca de la punta)
{
  const W = SEAX1 - SEAX0,
    D = SEAZ1 - (HALF - 4),
    g = new THREE.PlaneGeometry(W, D, Math.round(W / 2), Math.round(D / 2));
  g.rotateX(-Math.PI / 2);
  g.translate(SEAX0 + W / 2, 0, HALF - 4 + D / 2);
  const p = g.attributes.position,
    col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i),
      h = H(x, z);
    p.setY(i, h);
    const k = Math.min(1, Math.max(0, -h / 10)),
      n = fbm(x * 0.2, z * 0.2, 2) * 0.08;
    col[i * 3] = 0.72 - k * 0.25 + n;
    col[i * 3 + 1] = 0.66 - k * 0.2 + n;
    col[i * 3 + 2] = 0.5 - k * 0.1 + n;
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({vertexColors: true}));
  m.receiveShadow = true;
  scene.add(m);
}
function pejerreyMesh() {
  const f = fishMesh(0.3, 0xc4ced4, 0xaebcc2, false, true);
  f.children[0].scale.set(0.032, 0.042, 0.15);
  f.userData.tail.position.z = 0.14;
  for (const s of [-1, 1])
    part(
      BOX,
      M(0xeaf6ff, 0.25, {emissive: 0x6a8a9a, emissiveIntensity: 0.35}),
      s * 0.03,
      0.005,
      0,
      0.004,
      0.012,
      0.24,
      f
    );
  part(SPH, M(0x7a8c96, 0.5), 0, 0.03, 0, 0.02, 0.012, 0.13, f);
  return f;
}
function lenguadoMesh() {
  const g = new THREE.Group(),
    b = M(0xb09a72, 0.9),
    dk = M(0x6e5c40, 0.9);
  part(SPH, M(0x9c875e, 0.9), 0, 0, 0, 0.27, 0.012, 0.38, g);
  part(SPH, b, 0, 0.012, 0, 0.21, 0.03, 0.31, g);
  for (let i = 0; i < 14; i++)
    part(SPH, dk, (Math.random() - 0.5) * 0.3, 0.035, (Math.random() - 0.5) * 0.45, 0.025, 0.006, 0.025, g);
  for (const s of [-1, 1]) {
    part(SPH, M(0xe8e0c8, 0.3), s * 0.028, 0.05, -0.21, 0.018, 0.016, 0.018, g);
    part(SPH, M(0x111111, 0.2), s * 0.028, 0.062, -0.215, 0.009, 0.008, 0.009, g);
  }
  const tl = new THREE.Group();
  tl.position.z = 0.33;
  g.add(tl);
  const fan = part(SPH, M(0x9c875e, 0.9), 0, 0, 0.08, 0.1, 0.01, 0.09, tl);
  g.userData.tail = tl;
  return g;
}
function sargoMesh() {
  const f = fishMesh(0.34, 0xd2d8dc, 0x8f969a, false, true);
  f.children[0].scale.set(0.05, 0.11, 0.17);
  for (const s of [-1, 1]) {
    part(SPH, M(0x151515, 0.6), s * 0.03, 0.02, 0.13, 0.022, 0.03, 0.022, f);
    for (let i = 0; i < 5; i++) part(BOX, M(0xa9b0b4, 0.6), s * 0.047, 0, -0.08 + i * 0.045, 0.004, 0.15, 0.012, f);
  }
  part(BOX, M(0xd8b04a, 0.6), 0, -0.01, -0.15, 0.03, 0.02, 0.02, f);
  return f;
}
function sardaMesh() {
  const g = new THREE.Group(),
    b = M(0x7d7566, 0.6),
    bl = M(0xc9c2b2, 0.7),
    fn = M(0x6e6658, 0.7, {side: THREE.DoubleSide});
  part(SPH, b, 0, 0, 0, 0.24, 0.26, 1.0, g);
  part(SPH, bl, 0, -0.09, -0.1, 0.2, 0.17, 0.85, g);
  part(SPH, b, 0, 0.02, -0.92, 0.15, 0.13, 0.3, g);
  for (let i = 0; i < 22; i++) {
    const z = (Math.random() - 0.5) * 1.5,
      s = Math.random() < 0.5 ? -1 : 1;
    part(
      SPH,
      M(0x4e4536, 0.7),
      s * (0.2 * (1 - Math.abs(z) / 1.1)),
      0.05 + Math.random() * 0.12,
      z,
      0.03,
      0.03,
      0.03,
      g
    );
  }
  part(SPH, M(0x2a2420, 0.8), 0, -0.1, -0.95, 0.11, 0.03, 0.12, g);
  const th = M(0xf2efe6, 0.3);
  for (let k = 0; k < 7; k++)
    for (const s of [-1, 1]) {
      const t = part(CONE, th, s * (0.03 + k * 0.012), -0.085, -1.03 + k * 0.035, 0.007, 0.05, 0.007, g);
      t.rotation.x = Math.PI;
    }
  for (const s of [-1, 1]) {
    part(SPH, M(0x111111, 0.2), s * 0.1, 0.07, -0.86, 0.018, 0.018, 0.018, g);
    for (let k = 0; k < 5; k++) part(BOX, M(0x5a5246, 0.8), s * 0.17, 0.0, -0.62 + k * 0.05, 0.004, 0.1, 0.012, g);
    const pc = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.4, 3), fn);
    pc.scale.set(1, 1, 0.12);
    pc.rotation.set(-0.6, 0, s * 1.9);
    pc.position.set(s * 0.26, -0.12, -0.35);
    g.add(pc);
  }
  for (const [z, h] of [
    [-0.15, 0.42],
    [0.35, 0.38]
  ]) {
    const d = new THREE.Mesh(new THREE.ConeGeometry(0.16, h, 3), fn);
    d.scale.set(0.12, 1, 1.3);
    d.position.set(0, 0.26 + h * 0.35, z);
    d.rotation.x = 0.35;
    g.add(d);
  }
  const tl = new THREE.Group();
  tl.position.z = 0.95;
  g.add(tl);
  part(SPH, b, 0, 0.02, 0.15, 0.08, 0.09, 0.3, tl);
  const up = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.75, 3), fn);
  up.scale.set(0.12, 1, 1);
  up.position.set(0, 0.25, 0.6);
  up.rotation.x = 0.9;
  tl.add(up);
  const lo = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.42, 3), fn);
  lo.scale.set(0.12, 1, 1);
  lo.position.set(0, -0.12, 0.46);
  lo.rotation.x = 2.3;
  tl.add(lo);
  g.userData.tail = tl;
  return g;
}
function tortugaUWMesh() {
  const g = new THREE.Group(),
    sh = M(0x5a5a36, 0.6),
    sk = M(0x6f7848, 0.6),
    pl = M(0x3e3c24, 0.7);
  part(SPH, sh, 0, 0, 0, 0.42, 0.13, 0.52, g);
  part(SPH, M(0xd8cfa0, 0.8), 0, -0.07, 0, 0.36, 0.06, 0.46, g);
  for (let i = 0; i < 5; i++) part(SPH, pl, 0, 0.11, -0.3 + i * 0.15, 0.1, 0.03, 0.07, g);
  for (const s of [-1, 1])
    for (let i = 0; i < 4; i++) part(SPH, pl, s * 0.2, 0.08, -0.25 + i * 0.17, 0.08, 0.03, 0.07, g);
  const hd = new THREE.Group();
  hd.position.set(0, 0.02, -0.55);
  g.add(hd);
  part(SPH, sk, 0, 0, -0.08, 0.1, 0.08, 0.13, hd);
  for (const s of [-1, 1]) part(SPH, M(0x111111, 0.3), s * 0.06, 0.03, -0.14, 0.014, 0.014, 0.012, hd);
  g.userData.head = hd;
  const fm = M(0x55603a, 0.6),
    fl = [];
  for (const s of [-1, 1]) {
    const fr = new THREE.Group();
    fr.position.set(s * 0.34, -0.02, -0.26);
    g.add(fr);
    const p = part(SPH, fm, s * 0.3, 0, 0.08, 0.36, 0.05, 0.13, fr);
    p.rotation.y = -s * 0.45;
    for (let k = 0; k < 4; k++)
      part(SPH, M(0x3a4024, 0.7), s * (0.15 + k * 0.12), 0.04, 0.04 + k * 0.05, 0.05, 0.015, 0.035, fr);
    fl.push(fr);
    const bk = new THREE.Group();
    bk.position.set(s * 0.24, -0.03, 0.42);
    g.add(bk);
    const q = part(SPH, fm, s * 0.1, 0, 0.1, 0.13, 0.04, 0.15, bk);
    q.rotation.y = s * 0.4;
    fl.push(bk);
  }
  g.userData.fl = fl;
  return g;
}
Object.assign(BUILDF, {
  pejerrey: g => {
    for (let i = 0; i < 4; i++) {
      const f = pejerreyMesh();
      f.position.set(((i % 2) - 0.5) * 0.14, i > 1 ? 0.08 : 0, ((i % 3) - 1) * 0.12);
      g.add(f);
    }
  },
  lenguado: g => {
    const f = lenguadoMesh();
    f.rotation.x = 0.5;
    g.add(f);
  },
  sargo: g => {
    for (let i = 0; i < 2; i++) {
      const f = sargoMesh();
      f.position.set(i * 0.2 - 0.1, i * 0.08, i * 0.1);
      g.add(f);
    }
  },
  sarda: g => {
    const f = sardaMesh();
    f.scale.setScalar(0.3);
    g.add(f);
  }
});
function buildPunta(d, G) {
  const ents = UW.ents,
    ups = UW.ups,
    rk = M(0x5d5a52, 0.95, {flatShading: true}),
    rg = jitter(new THREE.DodecahedronGeometry(1, 1), 0.35),
    cz = x => COASTZ(x),
    near = (x, z) => Math.hypot(x - DIVE.pos.x, z - DIVE.pos.z);
  const R = () => Math.random();
  const rocks = [];
  // arrecife: bochas alrededor de la base de la punta
  for (let t = 0; t < 3000 && rocks.length < 70; t++) {
    const x = PUNTA.x + (R() - 0.5) * 90,
      z = cz(x) + 4 + R() * 60,
      h = H(x, z);
    if (h > -1 || h < -11 || !seaOK(x, z)) continue;
    const dk = Math.exp(-((x - PUNTA.x) ** 2) / (2 * 28 * 28));
    if (R() > dk + 0.08) continue;
    const s = 0.6 + R() * R() * 2.6,
      m = new THREE.Mesh(rg, rk);
    m.position.set(x, h + s * 0.3, z);
    m.scale.set(s, s * 0.7, s);
    m.rotation.set(R() * 3, R() * 3, 0);
    G.add(m);
    rocks.push([x, z, h, s]);
  }
  // mejillones pegados a las rocas más hondas
  {
    const sel = rocks.filter(r => r[2] < -3),
      mi = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 4), M(0x1d2230, 0.35, {metalness: 0.2}), 900);
    let n = 0;
    for (const r of sel)
      for (let k = 0; k < 26 && n < 900; k++) {
        const a = R() * 6.28,
          e = R() * 1.2;
        dummy.position.set(
          r[0] + Math.cos(a) * r[3] * 0.85 * Math.cos(e),
          r[2] + r[3] * 0.3 + Math.sin(e) * r[3] * 0.55,
          r[1] + Math.sin(a) * r[3] * 0.85 * Math.cos(e)
        );
        dummy.rotation.set(R() * 3, R() * 3, R() * 3);
        dummy.scale.set(0.03, 0.022, 0.07);
        dummy.updateMatrix();
        mi.setMatrixAt(n++, dummy.matrix);
      }
    mi.count = n;
    mi.instanceMatrix.needsUpdate = true;
    G.add(mi);
  }
  // algas verdes (lechuga de mar) en las rocas bajitas del lado del remanso
  const algae = [];
  {
    const am = M(0x5fb043, 0.7, {side: THREE.DoubleSide}),
      am2 = M(0x7cc25a, 0.7, {side: THREE.DoubleSide});
    for (const r of rocks.filter(r => r[2] > -3.7 && r[0] > PUNTA.x + 4)) {
      for (let k = 0; k < 6; k++) {
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.35 + R() * 0.3, 0.25 + R() * 0.25, 2, 2), k % 2 ? am : am2);
        const a = R() * 6.28;
        pl.position.set(
          r[0] + Math.cos(a) * r[3] * 0.6,
          r[2] + r[3] * 0.55 + R() * 0.15,
          r[1] + Math.sin(a) * r[3] * 0.6
        );
        pl.rotation.set(-1.2 + R() * 0.6, R() * 6, R() * 0.6);
        G.add(pl);
        algae.push(pl);
      }
    }
    ups.push(t => {
      for (let i = 0; i < algae.length; i += 2) algae[i].rotation.z = Math.sin(t * 0.9 + i) * 0.25;
    });
  }
  // pejerreyes cerca de la superficie, en el agua clara del remanso
  {
    const sch = new THREE.Group(),
      fs = [];
    G.add(sch);
    for (let i = 0; i < 18; i++) {
      const f = pejerreyMesh();
      f.userData.o = [R() * 6.28, 0.4 + R() * 1.2, (R() - 0.5) * 0.5];
      sch.add(f);
      fs.push(f);
    }
    const c0 = new THREE.Object3D();
    G.add(c0);
    ents.push({fish: 'pejerrey', obj: c0, size: 1.4, G});
    const ccx = PUNTA.x + 38,
      ccz = cz(PUNTA.x + 38) + 11;
    let px = ccx,
      pz = ccz;
    ups.push(t => {
      const nx = ccx + Math.sin(t * 0.11) * 9,
        nz = ccz + Math.sin(t * 0.17) * 4;
      if (H(nx, nz) < -1.4) {
        px = nx;
        pz = nz;
      }
      c0.position.set(px, -0.55 + Math.sin(t * 0.4) * 0.12, pz);
      sch.position.copy(c0.position);
      fs.forEach((f, i) => {
        const o = f.userData.o,
          a = o[0] + t * 1.1;
        f.position.set(Math.cos(a) * o[1], o[2] * 0.4, Math.sin(a) * o[1]);
        f.rotation.y = Math.PI - a;
        f.userData.tail.rotation.y = Math.sin(t * 13 + i) * 0.4;
      });
    });
  }
  // lenguado enterrado en la arena del fondo bajito
  {
    let p = null;
    for (let t = 0; t < 400 && !p; t++) {
      const x = PUNTA.x + 30 + R() * 45,
        z = cz(x) + 3 + R() * 10,
        h = H(x, z);
      if (h < -1.15 && h > -2.4 && !rocks.some(r => Math.hypot(r[0] - x, r[1] - z) < r[3] + 2)) p = [x, z];
    }
    if (!p) p = [PUNTA.x + 50, cz(PUNTA.x + 50) + 8];
    const f = lenguadoMesh();
    G.add(f);
    const st = {x: p[0], z: p[1], tx: p[0], tz: p[1], run: 0, h: R() * 6};
    f.position.set(p[0], H(p[0], p[1]) + 0.015, p[1]);
    f.rotation.y = st.h;
    const sand = new THREE.Mesh(new THREE.CircleGeometry(0.42, 14), M(0xbfae86, 1, {transparent: true, opacity: 0.75}));
    sand.rotation.x = -Math.PI / 2;
    G.add(sand);
    ents.push({
      fish: 'lenguado',
      obj: f,
      size: 0.55,
      G,
      hidden: () => st.run <= 0 && near(f.position.x, f.position.z) > 5.5
    });
    ups.push((t, dt) => {
      const dd = f.position.distanceTo(DIVE.pos);
      if (dd < 1.7 && st.run <= 0) {
        const a = R() * 6.28;
        st.tx = st.x + Math.cos(a) * 3;
        st.tz = st.z + Math.sin(a) * 3;
        if (H(st.tx, st.tz) > -1.1) {
          st.tx = st.x;
          st.tz = st.z + 2;
        }
        st.run = 1.2;
        for (let i = 0; i < 14; i++)
          emit(
            f.position.x,
            f.position.y + 0.05,
            f.position.z,
            (R() - 0.5) * 0.8,
            0.3 + R() * 0.5,
            (R() - 0.5) * 0.8,
            [0.8, 0.74, 0.58],
            0.7,
            4
          );
      }
      if (st.run > 0) {
        st.run -= dt;
        f.position.x += (st.tx - f.position.x) * Math.min(1, dt * 3);
        f.position.z += (st.tz - f.position.z) * Math.min(1, dt * 3);
        f.position.y = H(f.position.x, f.position.z) + 0.12 * Math.sin((Math.PI * Math.max(0, st.run)) / 1.2) + 0.015;
        f.userData.tail.rotation.x = Math.sin(t * 16) * 0.4;
        if (st.run <= 0) {
          st.x = f.position.x;
          st.z = f.position.z;
        }
      }
      sand.position.set(st.x, H(st.x, st.z) + 0.02, st.z);
      sand.visible = st.run <= 0;
    });
  }
  // tortuga verde comiendo algas
  {
    const tg = tortugaUWMesh();
    G.add(tg);
    const spots = rocks
      .filter(r => r[2] > -3.6 && r[2] < -1.7 && r[0] > PUNTA.x + 4 && H(r[0] - r[3] - 0.5, r[1]) < -1.5)
      .slice(0, 4);
    if (spots.length < 2)
      spots.push([PUNTA.x + 20, cz(PUNTA.x + 20) + 8, -2, 1], [PUNTA.x + 28, cz(PUNTA.x + 28) + 12, -2.5, 1]);
    const st = {i: 0, t: 0};
    ents.push({spec: 'tortugav', label: 'Comiendo algas', obj: tg, size: 1, G});
    const wp = new THREE.Vector3();
    const tgt = i => {
      const r = spots[i % spots.length];
      const x = r[0] - r[3] - 0.5,
        z = r[1];
      return wp.set(x, Math.min(-1.05, Math.max(H(x, z) + 0.35, r[2] + r[3] * 0.45 + 0.1)), z);
    };
    tg.position.copy(tgt(0));
    const tmpT = new THREE.Vector3();
    spots.forEach(r => {
      const am = M(0x62b848, 0.7, {side: THREE.DoubleSide});
      for (let k = 0; k < 4; k++) {
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.3, 2, 2), am);
        pl.position.set(
          r[0] - r[3] * 0.75,
          Math.min(-1.05, r[2] + r[3] * 0.45 + 0.1) + (Math.random() - 0.4) * 0.25,
          r[1] + (Math.random() - 0.5) * 0.6
        );
        pl.rotation.set(0, Math.PI / 2 + (Math.random() - 0.5) * 0.6, (Math.random() - 0.5) * 0.8);
        G.add(pl);
      }
    });
    ups.push((t, dt) => {
      st.t += dt;
      const T = tgt(st.i),
        r = spots[st.i % spots.length],
        hz = Math.hypot(T.x - tg.position.x, T.z - tg.position.z),
        fl = tg.userData.fl,
        hd = tg.userData.head;
      if (hz > 0.15 || Math.abs(T.y - tg.position.y) > 0.1) {
        tmpT.set(T.x, hz > 1.6 ? Math.max(-1.1, T.y) : T.y, T.z);
        const dir = tmpT.clone().sub(tg.position);
        const dd = dir.length();
        dir.normalize();
        tg.position.addScaledVector(dir, Math.min(dd, dt * 0.6));
        tg.position.y = Math.min(-0.35, Math.max(tg.position.y, H(tg.position.x, tg.position.z) + 0.35));
        if (hz > 0.3) tg.rotation.y = Math.atan2(-dir.x, -dir.z);
        fl.forEach(
          (f, k) => (f.rotation.z = Math.sin(t * 2.2 + (k % 2) * 0.8) * 0.45 * (k < 2 ? 1 : 0.5) * (k % 2 ? 1 : -1))
        );
        hd.rotation.x = 0;
        st.t = 0;
      } else {
        const want = Math.atan2(-(r[0] - tg.position.x), -(r[1] - tg.position.z));
        let dy = want - tg.rotation.y;
        dy = Math.atan2(Math.sin(dy), Math.cos(dy));
        tg.rotation.y += dy * Math.min(1, dt * 2);
        fl.forEach((f, k) => (f.rotation.z = Math.sin(t * 0.8 + k) * 0.1));
        const bite = Math.max(0, Math.sin(t * 3.2));
        hd.rotation.x = bite * 0.4;
        hd.position.z = -0.55 - bite * 0.08;
        if (bite > 0.98 && Math.random() < 0.3) {
          const hp = new THREE.Vector3();
          hd.getWorldPosition(hp);
          for (let q = 0; q < 3; q++)
            emit(
              hp.x,
              hp.y,
              hp.z,
              (Math.random() - 0.5) * 0.3,
              0.1 + Math.random() * 0.2,
              (Math.random() - 0.5) * 0.3,
              [0.4, 0.75, 0.3],
              1.5,
              0.3
            );
        }
        if (st.t > 9) {
          st.t = 0;
          st.i++;
        }
      }
    });
  }
  // cuevas hondas con mejillones y sargos
  {
    const caves = [];
    for (let t = 0; t < 600 && caves.length < 2; t++) {
      const x = PUNTA.x + (R() - 0.5) * 40,
        z = cz(x) + 14 + R() * 40,
        h = H(x, z);
      if (h > -4.6 || !seaOK(x, z) || caves.some(c => Math.hypot(c[0] - x, c[1] - z) < 10)) continue;
      caves.push([x, z, h]);
    }
    const dk2 = M(0x0c100f, 1),
      mus = M(0x1d2230, 0.35, {metalness: 0.2});
    caves.forEach((c, ci) => {
      const [cx, cz2, fy] = c,
        out = Math.atan2(PUNTA.x + 40 - cx, cz(PUNTA.x + 40) + 10 - cz2),
        ox = Math.sin(out),
        oz = Math.cos(out),
        px = -oz,
        pz = ox,
        cg = new THREE.Group();
      cg.position.set(cx, fy, cz2);
      G.add(cg);
      for (const sd of [-1, 1]) {
        const b = new THREE.Mesh(rg, rk);
        b.position.set(px * sd * 1.3, 0.8, pz * sd * 1.3);
        b.scale.set(1.1, 1.1, 1.2);
        cg.add(b);
      }
      const roof = new THREE.Mesh(rg, rk);
      roof.position.set(-ox * 0.3, 1.9, -oz * 0.3);
      roof.scale.set(2.2, 0.6, 1.9);
      cg.add(roof);
      const back = new THREE.Mesh(rg, rk);
      back.position.set(-ox * 1.6, 1, -oz * 1.6);
      back.scale.set(1.6, 1.3, 1);
      cg.add(back);
      const hole = new THREE.Mesh(new THREE.SphereGeometry(0.9, 10, 8), dk2);
      hole.position.set(-ox * 0.6, 0.75, -oz * 0.6);
      hole.scale.set(1, 0.65, 1);
      cg.add(hole);
      for (let k = 0; k < 60; k++) {
        const a = (R() - 0.5) * 2.6,
          e = R(),
          m = part(
            SPH,
            mus,
            Math.sin(out + Math.PI + a) * 1.3 * (0.6 + e * 0.6) + ox * 0.4,
            0.2 + R() * 1.9,
            Math.cos(out + Math.PI + a) * 1.3 * (0.6 + e * 0.6) + oz * 0.4,
            0.035,
            0.025,
            0.08,
            cg
          );
        m.rotation.set(R() * 3, R() * 3, 0);
      }
      const sch = new THREE.Group(),
        fs = [];
      for (let i = 0; i < 5; i++) {
        const f = sargoMesh();
        f.userData.o = [R() * 6.28, 0.3 + R() * 0.6, (R() - 0.5) * 0.5];
        sch.add(f);
        fs.push(f);
      }
      G.add(sch);
      const home = new THREE.Vector3(cx + ox * 1.6, fy + 1, cz2 + oz * 1.6),
        hide = new THREE.Vector3(cx - ox * 0.4, fy + 0.75, cz2 - oz * 0.4);
      sch.position.copy(home);
      ents.push({fish: 'sargo', obj: sch, size: 1.1, G});
      ups.push((t, dt) => {
        const dd = sch.position.distanceTo(DIVE.pos),
          tg = dd < 2.8 ? hide : dd > 5 ? home : null;
        if (tg) sch.position.lerp(tg, Math.min(1, dt * (dd < 2.8 ? 2.5 : 0.6)));
        fs.forEach((f, i) => {
          const o = f.userData.o,
            a = o[0] + Math.sin(t * 0.5 + i) * 1.2;
          f.position.set(Math.cos(a) * o[1], o[2] * 0.5 + Math.sin(t * 1.3 + i) * 0.05, Math.sin(a) * o[1]);
          f.rotation.y = Math.atan2(-ox, -oz) + Math.sin(t * 0.7 + i) * 0.9;
          f.rotation.x = Math.max(0, Math.sin(t * 2 + i * 1.7)) * 0.5;
          f.userData.tail.rotation.y = Math.sin(t * 9 + i) * 0.35;
        });
      });
    });
  }
  // sarda: hacia lo hondo de la punta, en agua más turbia, haciendo ochos despacio a media agua
  {
    let c = null,
      bd = 1e9;
    for (let t = 0; t < 800; t++) {
      const x = PUNTA.x + (R() - 0.5) * 50,
        z = cz(x) + 30 + R() * 25,
        h = H(x, z);
      if (h > -6.5 || !seaOK(x, z)) continue;
      const q = Math.hypot(x - PUNTA.x, z - (cz(PUNTA.x) + 36));
      if (q < bd) {
        bd = q;
        c = [x, z];
      }
    }
    if (!c) c = [PUNTA.x, HALF + 20];
    const s = sardaMesh();
    G.add(s);
    ents.push({fish: 'sarda', obj: s, size: 2.3, G});
    const P = new THREE.Vector3(),
      Q = new THREE.Vector3();
    const at = (a, v) => {
      const x = c[0] + Math.sin(a) * 7,
        z = c[1] + Math.sin(2 * a) * 3.2,
        fl = H(x, z);
      return v.set(x, Math.min(-1.6, fl + (0 - fl) * 0.45), z);
    };
    ups.push(t => {
      const a = t * 0.07;
      at(a, P);
      at(a + 0.02, Q);
      s.position.copy(P);
      const dx = Q.x - P.x,
        dz = Q.z - P.z;
      s.rotation.set(0, Math.atan2(-dx, -dz), -Math.sin(2 * a) * 0.15, 'YXZ');
      s.userData.tail.rotation.y = Math.sin(t * 2.2) * 0.3;
    });
  }
}
