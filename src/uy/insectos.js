// ===== INSECTOS: hormigas cortadoras, araña tejedora y colmena =====
BUILD.hormiga = g => {
  const k = M(0x2a1608, 0.6);
  for (let i = 0; i < 6; i++) {
    const a = part(SPH, k, ((i % 3) - 1) * 0.25, 0.05, (Math.floor(i / 3) - 0.5) * 0.3, 0.05, 0.035, 0.08, g);
  }
};
BUILD.tejedora = g => {
  const sv = M(0xdedad0, 0.35, {metalness: 0.35}),
    ye = M(0xe8b818, 0.55),
    bk = M(0x141414, 0.6),
    pa = M(0xc8a060, 0.6);
  const ab = new THREE.Group();
  ab.position.set(0, -0.13, 0);
  g.add(ab);
  part(SPH, sv, 0, 0, 0, 0.075, 0.11, 0.03, ab);
  for (const [y, w, m] of [
    [0.05, 0.07, ye],
    [0.0, 0.075, bk],
    [-0.045, 0.065, ye],
    [-0.08, 0.045, bk]
  ]) {
    part(BOX, m, 0, y, 0.026, w * 1.6, 0.014, 0.006, ab);
  }
  for (const sd of [-1, 1])
    for (const y of [0.06, 0.02, -0.03]) part(SPH, sv, sd * 0.07, y, 0, 0.018, 0.016, 0.015, ab);
  part(SPH, sv, 0, 0, 0, 0.05, 0.055, 0.028, g);
  const leg = (ang, len) => {
    const p = new THREE.Group();
    p.rotation.z = ang;
    g.add(p);
    const n = 4;
    for (let k = 0; k < n; k++) {
      part(CYL, k % 2 ? bk : pa, 0, 0.02 + (len * (k + 0.5)) / n, 0, 0.007, len / n, 0.007, p);
    }
  };
  for (const sd of [-1, 1]) {
    leg(sd * 0.42, 0.26);
    leg(sd * 0.62, 0.24);
    leg(Math.PI - sd * 0.42, 0.25);
    leg(Math.PI - sd * 0.68, 0.2);
  }
};
BUILD.abeja = g => {};
{
  const ANTS = {on: false};
  // hormiguero y camino de hormigas cerca del camino del norte
  const A = [96, 126],
    B = [122, 90],
    pts = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40,
      x = A[0] + (B[0] - A[0]) * t + Math.sin(t * 7) * 4,
      z = A[1] + (B[1] - A[1]) * t + Math.cos(t * 5) * 3;
    pts.push(new THREE.Vector3(x, Hup(x, z) + 0.05, z));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  ANTS.curve = curve;
  ANTS.len = curve.getLength();
  {
    const N = 200,
      pos = [],
      idx = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N,
        p = curve.getPointAt(t),
        tg = curve.getTangentAt(t),
        nx = -tg.z,
        nz = tg.x,
        w = 0.28;
      for (const s of [-1, 1])
        pos.push(p.x + nx * w * s, Hup(p.x + nx * w * s, p.z + nz * w * s) + 0.03, p.z + nz * w * s);
      if (i < N) {
        const a = i * 2;
        idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, M(0x7a5a36, 1, {polygonOffset: true, polygonOffsetFactor: -2, side: THREE.DoubleSide}));
    m.receiveShadow = true;
    scene.add(m);
  }
  {
    const mg = new THREE.Group();
    mg.position.set(A[0], H(A[0], A[1]), A[1]);
    scene.add(mg);
    const mud = M(0x8a6a44, 0.95, {flatShading: true});
    const mound = new THREE.Mesh(new THREE.SphereGeometry(1.6, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), mud);
    mound.scale.set(1, 0.55, 1);
    mg.add(mound);
    for (let i = 0; i < 5; i++) {
      const a = i * 1.3,
        h = part(
          SPH,
          M(0x1a120a, 1),
          Math.cos(a) * 1.0,
          0.55 - ((0.1 * i) % 2),
          Math.sin(a) * 1.0,
          0.12,
          0.05,
          0.12,
          mg
        );
    }
    for (let i = 0; i < 40; i++) {
      const a = Math.random() * 6.28,
        r = 1.5 + Math.random() * 1.2;
      part(SPH, mud, Math.cos(a) * r, 0.02, Math.sin(a) * r, 0.12, 0.05, 0.12, mg);
    }
    ANTS.mound = mg;
  }
  const NA = 170,
    body = new THREE.InstancedMesh(new THREE.BoxGeometry(0.055, 0.04, 0.14), M(0x2a1608, 0.6), NA),
    leaf = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.16, 0.13), M(0x5fa02e, 0.7, {side: THREE.DoubleSide}), NA);
  body.frustumCulled = false;
  leaf.frustumCulled = false;
  body.userData.dyn = leaf.userData.dyn = true;
  scene.add(body, leaf);
  ANTS.body = body;
  ANTS.leaf = leaf;
  const ants = [];
  for (let i = 0; i < NA; i++)
    ants.push({
      t: Math.random(),
      dir: Math.random() < 0.5 ? -1 : 1,
      sp: 0.012 + Math.random() * 0.006,
      off: (Math.random() - 0.5) * 0.3
    });
  const dm = new THREE.Object3D();
  window.updateAnts = (dt, time) => {
    const d = Math.hypot(car.x - ANTS.curve.getPointAt(0.5).x, car.z - ANTS.curve.getPointAt(0.5).z);
    if (d > 110) {
      body.visible = leaf.visible = false;
      return;
    }
    body.visible = leaf.visible = true;
    let li = 0;
    for (let i = 0; i < NA; i++) {
      const a = ants[i];
      a.t += a.dir * a.sp * dt * (26 / ANTS.len);
      if (a.t > 1) {
        a.t = 1;
        a.dir = -1;
      }
      if (a.t < 0) {
        a.t = 0;
        a.dir = 1;
      }
      const p = ANTS.curve.getPointAt(a.t),
        tg = ANTS.curve.getTangentAt(a.t);
      const side = a.dir > 0 ? 0.08 : -0.08;
      dm.position.set(p.x - tg.z * (side + a.off * 0.4), p.y + 0.02, p.z + tg.x * (side + a.off * 0.4));
      dm.rotation.set(0, Math.atan2(tg.x * a.dir, tg.z * a.dir), 0);
      dm.scale.setScalar(1);
      dm.updateMatrix();
      body.setMatrixAt(i, dm.matrix);
      if (a.dir < 0) {
        dm.position.y += 0.09;
        dm.rotation.x = Math.sin(time * 6 + i) * 0.2;
        dm.updateMatrix();
        leaf.setMatrixAt(li++, dm.matrix);
      }
    }
    leaf.count = li;
    body.instanceMatrix.needsUpdate = true;
    leaf.instanceMatrix.needsUpdate = true;
  };
  const sp = SPECIES.find(s => s.id === 'hormiga');
  if (sp) {
    const p = ANTS.curve.getPointAt(0.35);
    const a = spawn(sp, p.x, p.z);
    ANTS.a = a;
  }
  window.ANTS = ANTS;
}
{
  // telaraña grande de la araña tejedora, junto a la tapera
  const P = PLACES.find(q => q.id === 'tapera');
  const wx = P.x + 13,
    wz = P.z - 9;
  const gy = H(wx, wz),
    g = new THREE.Group();
  g.position.set(wx, gy, wz);
  g.rotation.y = 0.5;
  scene.add(g);
  const cy = 4.3,
    R = 1.1,
    lines = [],
    sil = new THREE.LineBasicMaterial({color: 0xf4f4f0, transparent: true, opacity: 0.75});
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * 6.28;
    lines.push(0, cy, 0, Math.cos(a) * R * (1 + 0.08 * Math.sin(i * 3)), cy + Math.sin(a) * R, 0);
  }
  for (let r = 0.18; r < R; r += 0.075) {
    for (let i = 0; i < 64; i++) {
      const a1 = (i / 64) * 6.28,
        a2 = ((i + 1) / 64) * 6.28;
      lines.push(Math.cos(a1) * r, cy + Math.sin(a1) * r, 0, Math.cos(a2) * r, cy + Math.sin(a2) * r, 0);
    }
  }
  for (const sd of [-1, 1]) {
    lines.push(
      sd * 1.5,
      cy + 1.6,
      0,
      sd * R * 0.85,
      cy + R * 0.55,
      0,
      sd * 0.6,
      cy - 1.9,
      -0.3,
      sd * R * 0.8,
      cy - R * 0.6,
      0
    );
  }
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.Float32BufferAttribute(lines, 3));
  g.add(new THREE.LineSegments(lg, sil));
  sil.opacity = 0.7;
  const zz = M(0xffffff, 0.3, {emissive: 0x666666});
  for (const [a, b] of [
    [0.75, -2.35],
    [2.35, -0.75]
  ]) {
    for (let k = 0; k < 5; k++) {
      const t = 0.15 + k * 0.15,
        x = Math.cos(a) * t,
        y = cy + Math.sin(a) * t,
        x2 = Math.cos(b) * t,
        y2 = cy + Math.sin(b) * t;
      const z1 = part(BOX, zz, x, y, 0, 0.06, 0.012, 0.004, g);
      z1.rotation.z = a + (k % 2 ? 0.6 : -0.6);
      const z2 = part(BOX, zz, x2, y2, 0, 0.06, 0.012, 0.004, g);
      z2.rotation.z = b + (k % 2 ? 0.6 : -0.6);
    }
  }
  const sp = SPECIES.find(s => s.id === 'tejedora');
  if (sp) {
    const wp = new THREE.Vector3(0, cy, 0.01).applyMatrix4(g.matrixWorld.compose(g.position, g.quaternion, g.scale));
    const a = spawn(sp, wx, wz);
    a.y = gy + cy;
    a.g.position.set(wx, a.y, wz);
    a.g.rotation.y = 0.5;
  }
}
{
  // colmena silvestre en un tronco hueco, cerca del camino; cada tanto sale una nube de abejas
  const hx = 19,
    hz = 96,
    hy = H(hx, hz),
    g = new THREE.Group();
  g.position.set(hx, hy, hz);
  scene.add(g);
  const wd = M(0x5a4632, 0.9, {flatShading: true});
  part(CYL, wd, 0, 1.3, 0, 0.45, 2.6, 0.45, g);
  part(CYL, wd, 0, 2.7, 0, 0.38, 0.3, 0.38, g);
  const br = part(CYL, wd, 0.4, 2.2, 0, 0.12, 1.2, 0.12, g);
  br.rotation.z = -0.9;
  {
    const np = M(0x9a9282, 0.95, {flatShading: true}),
      nest = new THREE.Group();
    nest.position.set(0.95, 1.75, 0);
    g.add(nest);
    part(CYL, M(0x5a4632, 0.9), 0, 0.55, 0, 0.03, 0.4, 0.03, nest);
    part(SPH, np, 0, 0, 0, 0.5, 0.6, 0.5, nest);
    for (let k = 0; k < 26; k++) {
      const a = k * 2.4,
        yy = -0.45 + (k % 9) * 0.11,
        rr = 0.5 * Math.sqrt(Math.max(0, 1 - (yy / 0.6) ** 2));
      part(SPH, np, Math.cos(a) * rr, yy, Math.sin(a) * rr, 0.12, 0.06, 0.12, nest);
    }
    part(SPH, M(0x1a1612, 1), 0, -0.58, 0, 0.08, 0.03, 0.08, nest);
  }
  const NB = 90,
    bees = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 5, 4), M(0x111111, 0.5), NB);
  bees.frustumCulled = false;
  bees.userData.dyn = true;
  scene.add(bees);
  const B = [];
  for (let i = 0; i < NB; i++)
    B.push({
      a: Math.random() * 6.28,
      r: 0.3 + Math.random() * 1.4,
      h: 1 + Math.random() * 1.4,
      s: 1 + Math.random() * 2,
      ph: Math.random() * 6.28
    });
  const HV = {x: hx, y: hy, z: hz, t: 5, burst: 0};
  const dm = new THREE.Object3D();
  window.updateBees = (dt, time) => {
    const d = Math.hypot(car.x - hx, car.z - hz);
    if (d > 160) {
      bees.visible = false;
      return;
    }
    bees.visible = true;
    HV.t -= dt;
    if (HV.t <= 0) {
      HV.t = 20 + Math.random() * 14;
      HV.burst = 4;
    }
    HV.burst = Math.max(0, HV.burst - dt);
    const near = d < 6;
    for (let i = 0; i < NB; i++) {
      const b = B[i];
      const up = HV.burst > 0 && i < 55 ? Math.sin(Math.PI * (1 - HV.burst / 4)) * 5.5 : 0;
      const r = b.r * (near ? 1.8 : 1) + (up ? up * 0.25 : 0);
      const ang = b.a + time * b.s * (near ? 2 : 1);
      dm.position.set(
        hx + 0.95 + Math.cos(ang) * r,
        hy + b.h + 0.4 + up + Math.sin(time * 3 + b.ph) * 0.3,
        hz + Math.sin(ang) * r
      );
      dm.updateMatrix();
      bees.setMatrixAt(i, dm.matrix);
    }
    bees.instanceMatrix.needsUpdate = true;
  };
  const sp = SPECIES.find(s => s.id === 'abeja');
  if (sp) {
    const a = spawn(sp, hx + 0.95, hz);
    a.y = hy + 1.75;
    a.g.position.y = a.y;
  }
  window.HIVE = HV;
}

BUILD.tamandua = g => {
  const fur = M(0xd8bf86, 0.85),
    blk = M(0x1e1812, 0.85),
    skin = M(0x8a7a62, 0.8),
    cl = M(0x2a2420, 0.6);
  part(SPH, fur, 0, 0.22, 0, 0.15, 0.14, 0.28, g);
  for (const sd of [-1, 1]) {
    const v = part(SPH, blk, sd * 0.09, 0.25, 0.02, 0.07, 0.12, 0.22, g);
    v.rotation.set(0, 0, sd * 0.25);
  }
  part(SPH, blk, 0, 0.3, 0.08, 0.13, 0.07, 0.18, g);
  const hd = new THREE.Group();
  hd.position.set(0, 0.27, -0.27);
  g.add(hd);
  part(SPH, fur, 0, 0, 0, 0.08, 0.075, 0.1, hd);
  const sn = part(CONE, skin, 0, -0.015, -0.16, 0.03, 0.2, 0.03, hd);
  sn.rotation.x = -Math.PI / 2 + 0.08;
  part(SPH, M(0x111111), 0, -0.02, -0.26, 0.012, 0.012, 0.012, hd);
  for (const sd of [-1, 1]) {
    part(SPH, fur, sd * 0.05, 0.07, 0.01, 0.03, 0.04, 0.015, hd);
    part(SPH, M(0x111111), sd * 0.05, 0.02, -0.06, 0.012, 0.012, 0.012, hd);
  }
  const tg = part(CYL, M(0xc8506a, 0.6), 0, -0.03, -0.3, 0.004, 0.08, 0.004, hd);
  tg.rotation.x = Math.PI / 2;
  tg.visible = false;
  g.userData.tongue = tg;
  g.userData.head = hd;
  const legs = [];
  for (const [x, z] of [
    [-0.09, -0.15],
    [0.09, -0.15],
    [-0.09, 0.15],
    [0.09, 0.15]
  ]) {
    const lg = new THREE.Group();
    lg.position.set(x, 0.16, z);
    g.add(lg);
    part(CYL, z < 0 ? blk : fur, 0, -0.07, 0, 0.035, 0.14, 0.035, lg);
    for (let c = 0; c < 2; c++) {
      const k = part(CONE, cl, (c - 0.5) * 0.02, -0.15, -0.025, 0.008, 0.05, 0.008, lg);
      k.rotation.x = -1.1;
    }
    legs.push(lg);
  }
  g.userData.legs = legs;
  let p = [0, 0.24, 0.26];
  for (let i = 1; i <= 9; i++) {
    const t = i / 9,
      q = [0, 0.24 - t * 0.12 + Math.sin(t * 3) * 0.03, 0.26 + t * 0.42];
    RODM(p, q, 0.05 * (1 - t * 0.75), 0.05 * (1 - t * 0.75) - 0.004, i > 5 ? skin : fur, g);
    p = q;
  }
  {
    const e = [0, 0.06, 0.66];
    RODM(p, e, 0.012, 0.008, skin, g);
  }
};
BUILD.manopelada = (g, L) => {
  const b = M(0x7a7266, 0.85),
    d = M(0x2a2622, 0.8),
    w = M(0xe8e2d4, 0.8),
    bd = new THREE.Group();
  g.add(bd);
  part(SPH, b, 0, 0.33, 0, 0.15, 0.14, 0.28, bd);
  const hd = new THREE.Group();
  hd.position.set(0, 0.42, -0.3);
  bd.add(hd);
  part(SPH, b, 0, 0, 0, 0.1, 0.09, 0.1, hd);
  part(CONE, b, 0, -0.02, -0.12, 0.045, 0.1, 0.04, hd).rotation.x = -Math.PI / 2;
  part(SPH, d, 0, -0.02, -0.17, 0.016, 0.012, 0.012, hd);
  part(SPH, d, 0, 0.015, -0.075, 0.1, 0.03, 0.035, hd);
  for (const sd of [-1, 1]) {
    part(SPH, w, sd * 0.05, 0.05, -0.07, 0.035, 0.014, 0.02, hd);
    part(SPH, w, sd * 0.03, -0.04, -0.1, 0.028, 0.02, 0.02, hd);
    part(CONE, b, sd * 0.07, 0.08, 0.0, 0.03, 0.05, 0.02, hd);
    part(SPH, M(0x0e0e0e, 0.25), sd * 0.045, 0.018, -0.098, 0.012, 0.012, 0.01, hd);
  }
  const tl = new THREE.Group();
  tl.position.set(0, 0.36, 0.26);
  tl.rotation.x = 0.55;
  bd.add(tl);
  for (let k = 0; k < 6; k++)
    part(SPH, k % 2 ? d : b, 0, 0, 0.05 + k * 0.06, 0.055 - k * 0.004, 0.055 - k * 0.004, 0.04, tl);
  const LG = [];
  for (const [x, z] of [
    [0.08, -0.18],
    [-0.08, -0.18],
    [0.08, 0.18],
    [-0.08, 0.18]
  ]) {
    const p = legP(bd, d, x, 0.25, z, 0.25, 0.028);
    L.push(p);
    LG.push(p);
  }
  g.userData.tick = (t, dt, a) => {
    const ph = (t + a.phase * 2) % 6,
      u = ph < 2.5 ? Math.sin((Math.PI * ph) / 2.5) : 0;
    hd.rotation.x = u * 0.6;
    bd.rotation.x = u * 0.18;
    LG[0].rotation.x = -u * 0.5;
    LG[1].rotation.x = -u * 0.35;
  };
};
{
  const sp = SPECIES.find(s => s.id === 'manopelada');
  let pt = null;
  for (let k = 0; k < 48 && !pt; k++) {
    const an = (k / 48) * 6.28;
    for (let r = MPOOL.r * 0.6; r < MPOOL.r + 6; r += 0.25) {
      const x = MPOOL.x + Math.cos(an) * r,
        z = MPOOL.z + Math.sin(an) * r,
        h = H(x, z);
      if (h > MPOOL.wl - 0.12 && h < MPOOL.wl + 0.5 && slopeAt(x, z) < 0.5 && !hitObs(x, z, 0.8)) {
        pt = [x, z];
        break;
      }
    }
  }
  if (sp && pt) {
    const a = spawn(sp, pt[0], pt[1]);
    a.home = [pt[0], pt[1]];
  }
}
{
  const sp = SPECIES.find(s => s.id === 'lechuza');
  const a = spawn(sp, lechuzaPerch.x, lechuzaPerch.z);
  a.y = lechuzaPerch.y;
  a.g.position.y = a.y;
  a.h = Math.PI * 0.8;
}
{
  const a = animals.find(a => a.sp.id === 'gato');
  a.x = a.home[0] = grutaPos.x;
  a.z = a.home[1] = grutaPos.z;
  a.h = -Math.PI / 2;
  a.y = grutaPos.y - 0.2;
  a.g.position.set(a.x, a.y, a.z);
  a.g.rotation.y = a.h;
  a.legs.forEach((p, i) => {
    p.rotation.x = i < 2 ? -1.45 : 1.35;
  });
}

let FND = {t: 0, k: ''};
function finderCheck(dt) {
  FND.t -= dt;
  if (FND.t > 0) return;
  if (DIVE.on && !photo) {
  }
  FND.t = 0.12;
  const fr = document.querySelector('#finder .frame'),
    nm = $('#finderName');
  if (!fr) return;
  let cls = '',
    txt = '';
  if (photo && !DIVE.on) {
    camera.updateMatrixWorld();
    const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    let best = null;
    for (const a of animals.concat(
      CHICKS.map(c => c.pseudo),
      window.BATP && window.BATP.sp ? [window.BATP] : []
    )) {
      if (!a.g.visible) continue;
      tmpV.set(a.x, a.y + a.sp.size * 0.45, a.z);
      const dist = camera.position.distanceTo(tmpV);
      if (dist > 260) continue;
      const v = tmpV.clone().project(camera);
      if (v.z > 1 || Math.abs(v.x) > 0.5 || Math.abs(v.y) > 0.5) continue;
      const frac = a.sp.size / (2 * dist * tanH);
      if (frac < 0.035) continue;
      if (!a.cave && occluded(camera.position, tmpV)) continue;
      if (!best || frac > best.frac) best = {a, frac};
    }
    if (best) {
      const sp = best.a.sp;
      if (SAVE.found[sp.id]) {
        cls = 'known';
        txt = sp.name + (best.a.chick ? ' (charabones)' : '');
      } else cls = 'new';
    }
  } else if (DIVE.on && typeof UW !== 'undefined' && UW.ents) {
    camera.updateMatrixWorld();
    const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)),
      wp = new THREE.Vector3();
    let best = null;
    for (const e of UW.ents) {
      if (e.hidden && e.hidden()) continue;
      e.obj.getWorldPosition(wp);
      const dist = camera.position.distanceTo(wp);
      if (dist > 16) continue;
      const v = wp.clone().project(camera);
      if (v.z > 1 || Math.abs(v.x) > 0.45 || Math.abs(v.y) > 0.45) continue;
      const fr = e.size / (2 * dist * tanH);
      if (fr < 0.05) continue;
      if (!best || fr > best.fr) best = {e, fr};
    }
    if (best) {
      const e = best.e;
      if (e.fish) {
        const fi = FISH.find(q => q.id === e.fish);
        if (SAVE.fish && SAVE.fish[e.fish]) {
          cls = 'known';
          txt = fi ? fi.name : '';
        } else cls = 'new';
      } else if (e.spec) {
        const sp = SPECIES.find(q => q.id === e.spec);
        if (SAVE.found[e.spec]) {
          cls = 'known';
          txt = sp ? sp.name : '';
        } else cls = 'new';
      }
    }
  }
  const k = cls + '|' + txt;
  if (k === FND.k) return;
  FND.k = k;
  fr.classList.toggle('known', cls === 'known');
  fr.classList.toggle('new', cls === 'new');
  nm.textContent = txt;
  nm.style.display = txt ? 'block' : 'none';
}
function treeLife(a, dt, time) {
  const T = a.tree;
  if (!T) return;
  const g = T.g;
  a.tt += dt;
  const P = T.perch,
    lim = P[0],
    mid = P[1],
    top = T.top,
    tmL = T.termite;
  const rA = T.rAt || (() => 0.4),
    tTop = [-(rA(top[1] - 0.05) - 0.02), top[1] - 0.05, 0],
    tLick = [-(rA(tmL[1] + 0.55) - 0.02), tmL[1] + 0.55, 0];
  const route = [
    [mid.p, lim.p, 6],
    [lim.p, [top[0], top[1] + 0.3, top[2]], 4],
    [[top[0], top[1] + 0.3, top[2]], tTop, 2],
    [tTop, tLick, 5],
    ['lick', null, 8],
    [tLick, tTop, 5],
    [tTop, [top[0], top[1] + 0.3, top[2]], 2],
    [[top[0], top[1] + 0.3, top[2]], lim.p, 4],
    [lim.p, mid.p, 6],
    ['rest', null, 20]
  ];
  const tot = route.reduce((s0, r) => s0 + r[2], 0);
  let t = a.tt % tot,
    i = 0;
  while (t > route[i][2]) {
    t -= route[i][2];
    i++;
  }
  const R = route[i];
  const ud = a.g.userData;
  let pL,
    dir,
    lick = false,
    vert = false;
  if (R[0] === 'lick' || R[0] === 'rest') {
    const pv = route[i - 1][1];
    pL = pv;
    dir = R[0] === 'lick' ? [0, -1, 0] : [Math.cos(lim.dir), 0, Math.sin(lim.dir)];
    lick = R[0] === 'lick';
    vert = R[0] === 'lick';
  } else {
    const k = t / R[2],
      e = k * k * (3 - 2 * k);
    pL = R[0].map((v, j) => v + (R[1][j] - v) * e);
    dir = R[1].map((v, j) => v - R[0][j]);
    vert = Math.abs(dir[1]) > Math.hypot(dir[0], dir[2]);
  }
  const wp = g.localToWorld(new THREE.Vector3(...pL)),
    wd = g.localToWorld(new THREE.Vector3(pL[0] + dir[0], pL[1] + dir[1], pL[2] + dir[2])).sub(wp);
  const ax = g.localToWorld(new THREE.Vector3(0, pL[1], 0)),
    out = new THREE.Vector3(wp.x - ax.x, 0, wp.z - ax.z).normalize();
  const up = vert ? out : new THREE.Vector3(0, 1, 0);
  a.x = wp.x;
  a.y = wp.y + (vert ? 0 : 0.12);
  a.z = wp.z;
  a.g.position.set(a.x, a.y, a.z);
  const fw = wd.clone().normalize();
  const mm = new THREE.Matrix4().lookAt(new THREE.Vector3(0, 0, 0), fw, up);
  a.g.quaternion.setFromRotationMatrix(mm);
  a.h = Math.atan2(-fw.x, -fw.z);
  if (T.dots) {
    T.dotT = (T.dotT || 0) + dt;
    if (lick && T.dotT > 0.32) {
      T.dotT = 0;
      const v = T.dots.filter(d => d.visible);
      if (v.length) v[(Math.random() * v.length) | 0].visible = false;
    } else if (!lick && T.dotT > 0.9) {
      T.dotT = 0;
      const h = T.dots.filter(d => !d.visible);
      if (h.length) h[0].visible = true;
    }
  }
  const moving = !(R[0] === 'lick' || R[0] === 'rest');
  if (ud.legs) ud.legs.forEach((lg, j) => (lg.rotation.x = moving ? Math.sin(time * 5 + j * 1.6) * 0.5 : 0));
  if (ud.tongue) {
    ud.tongue.visible = lick && (time * 3) % 1 < 0.6;
  }
  if (ud.head) ud.head.rotation.y = R[0] === 'rest' ? Math.sin(time * 0.6) * 0.5 : 0;
}
// bichos muy lejos no se dibujan (se ven de un par de píxeles); con zoom se acerca el límite
let LODT = 0,
  LODK = 1;
function animalLOD(time) {
  if (time - LODT < 0.4) return;
  LODT = time;
  const cp = window.XRT && XRT.on ? XRT.dolly.position : camera.position,
    zf = photo ? Math.max(1, 55 / photoFov) : 1,
    lim = 118 * LODK * zf;
  for (const im of VEGCH) {
    const L = im.userData.lod,
      dx = Math.max(L.x0 - cp.x, 0, cp.x - (L.x0 + L.t)),
      dz = Math.max(L.z0 - cp.z, 0, cp.z - (L.z0 + L.t)),
      d = Math.hypot(dx, dz);
    im.visible = d < (L.g ? 75 : 100) * LODK * zf;
  }
  for (const a of animals) {
    if (a.sp.far || a.sp.size >= 2.5 || !a.g) continue;
    const d = Math.hypot(cp.x - a.x, cp.z - a.z),
      far = a.lodFar ? d > lim - 10 : d > lim;
    if (far !== !!a.lodFar) {
      a.lodFar = far;
      const L = far ? 7 : 0;
      a.g.traverse(o => o.layers.set(L));
    }
  }
}
function updateAnimals(dt, time) {
  try {
    updateMudChallenge(dt);
  } catch (e) {}
  try {
    finderCheck(dt);
  } catch (e) {}
  for (const f of DECO_UPS) f(time);
  animalLOD(time);
  for (const a of animals) {
    const sp = a.sp,
      dc = Math.hypot(car.x - a.x, car.z - a.z);
    if (dc > 260 && !sp.far) {
      continue;
    }
    if (a.g.userData.tick) a.g.userData.tick(time, dt, a);
    if (sp.hab === 'tree') {
      treeLife(a, dt, time);
      continue;
    }
    if (sp.id === 'rana' && a.g.userData.sac) {
      const sc = a.g.userData.sac;
      if (!sc.userData.b) sc.userData.b = sc.scale.clone();
      const s2 = a.g.visible && dc > 6 ? 1 + Math.max(0, Math.sin(time * 1.2 + a.phase)) * 0.6 : 1;
      sc.scale.copy(sc.userData.b).multiplyScalar(s2);
    }
    if (sp.id === 'zorrillo') {
      a.spr = (a.spr || 0) - dt;
      if (dc < 7 && a.spr <= 0 && a.g.visible) {
        a.spr = 25;
        for (let i = 0; i < 40; i++)
          emit(
            a.x + (Math.random() - 0.5) * 1.2,
            a.y + 0.3 + Math.random() * 0.4,
            a.z + (Math.random() - 0.5) * 1.2,
            (Math.random() - 0.5) * 1.6,
            0.3 + Math.random() * 0.8,
            (Math.random() - 0.5) * 1.6,
            [0.72, 0.78, 0.42],
            2.4 + Math.random() * 1.5,
            1.6
          );
        toast('🤢 ¡Uf! El zorrillo largó su olor. Mejor mirarlo de lejos.');
      }
    }
    if (a.g.userData.anim && dc < 70 && a.g.visible) a.g.userData.anim(time, a.state === 'walk' || a.state === 'flee');
    if (sp.id === 'puma') {
      pumaUpdate(a, dt, time, dc);
      continue;
    }
    if (sp.id === 'tortuga') {
      tortUpdate(a, dt, dc);
      continue;
    }
    if (SPUPD[sp.id]) {
      SPUPD[sp.id](a, dt, time, dc);
      continue;
    }
    if (sp.hop) {
      hopUpdate(a, dt, time, dc);
      continue;
    }
    if (sp.hab === 'perch') {
      const hd = a.g.userData.head;
      if (hd) {
        if (sp.id === 'lechuza') {
          const PXZ = playerXZ();
          let rel = Math.atan2(-(PXZ[0] - a.x), -(PXZ[1] - a.z)) - a.h;
          rel = Math.atan2(Math.sin(rel), Math.cos(rel));
          rel = Math.max(-2.35, Math.min(2.35, rel));
          hd.rotation.y += (rel - hd.rotation.y) * Math.min(1, dt * 3);
        } else hd.rotation.y = Math.sin(time * 0.4 + a.phase) * 1.1;
      }
      a.g.rotation.y = a.h;
      a.g.position.y = a.y + Math.sin(time * 1.3) * 0.005;
      if (a.g.userData.wings) {
        a.wt = (a.wt || 0) - dt;
        if (a.wt <= 0) {
          a.wopen = !a.wopen;
          a.wt = 6 + Math.random() * 9;
        }
        a.ws = (a.ws || 0) + ((a.wopen ? 1 : 0) - (a.ws || 0)) * Math.min(1, dt * 2);
        a.g.userData.wings.forEach(w => {
          const s = Math.sign(w.position.x);
          w.scale.set(0.3 + 0.7 * a.ws, 1, 1);
          w.rotation.z = s * (1.25 - 1.1 * a.ws);
        });
      }
      continue;
    }
    if (sp.hab === 'air') {
      a.ang += (dt * sp.walk) / a.R;
      a.x = a.home[0] + Math.cos(a.ang) * a.R;
      a.z = a.home[1] + Math.sin(a.ang) * a.R;
      a.h = Math.PI - a.ang;
      a.y = a.alt + Math.sin(time * 0.25 + a.phase) * 3;
      a.g.position.set(a.x, a.y, a.z);
      a.g.rotation.set(0, a.h, -0.3 + Math.sin(time * 0.7 + a.phase) * 0.08, 'YXZ');
      const ag = sp.id === 'aguila',
        flap = Math.sin(time * (ag ? 0.2 : 0.13) + a.phase) > (ag ? 0.85 : 0.93);
      a.legs.forEach(w => {
        const s = Math.sign(w.position.x);
        w.rotation.z = s * ((ag ? 0.04 : 0.18) + (flap ? Math.sin(time * 9) * 0.35 : 0));
      });
      continue;
    }
    if (a.state === 'hidden') {
      a.t -= dt;
      if (a.t <= 0 && dc > 24) {
        a.state = 'idle';
        a.g.visible = true;
        if (a.burrow) {
          a.x = a.burrow[0];
          a.z = a.burrow[1];
        } else {
          a.x = a.home[0];
          a.z = a.home[1];
        }
        a.t = 3;
      }
      continue;
    }
    if (a.state === 'toburrow') {
      const dx = a.burrow[0] - a.x,
        dz = a.burrow[1] - a.z,
        dd = Math.hypot(dx, dz);
      if (dd < 0.5) {
        a.state = 'hidden';
        a.t = 14;
        a.g.visible = false;
        toastOnce('lagcueva', 'El lagarto corrió y se metió en su cueva entre las piedras.', 60);
        continue;
      }
      const st = Math.min(dd, sp.run * dt);
      a.x += (dx / dd) * st;
      a.z += (dz / dd) * st;
      a.h = Math.atan2(-dx, -dz);
      a.y = H(a.x, a.z);
      a.g.position.set(a.x, a.y, a.z);
      a.g.rotation.y = a.h;
      a.phase += dt * sp.run * 5;
      a.legs.forEach(
        (p, i) => (p.rotation.x = Math.sin(a.phase + (i % 2 ? 0 : Math.PI) + (i > 1 ? Math.PI : 0)) * 0.7)
      );
      continue;
    }
    if (a.state === 'fly') {
      updateFly(a, dt, time);
      continue;
    }
    if (sp.id === 'tero' && NEST.x !== undefined) {
      const nearNest = Math.hypot(car.x - NEST.x, car.z - NEST.z) < 30;
      if (nearNest && !a.att) {
        a.att = 1;
        a.aa = Math.atan2(a.z - car.z, a.x - car.x) + (animals.indexOf(a) % 2) * Math.PI;
        a.g.userData.wings.forEach(w => (w.visible = true));
        a.legs.forEach(p => (p.rotation.x = -1.2));
        toastOnce('teros', '¡Los teros te atacan en vuelo! Debe haber un nido cerca…', 40);
      }
      if (a.att) {
        const dn = Math.hypot(car.x - NEST.x, car.z - NEST.z),
          close = 1 - ss(6, 28, dn);
        a.callT = Math.min(a.callT === undefined ? 1 : a.callT, 1.1 - close * 0.7);
        let tx, tz, ty;
        if (dn < 12)
          toastOnce(
            'nidocerca',
            'Los teros están desesperados: el nido tiene que estar muy cerca, en el suelo entre el pasto. Bajá a mirar con la cámara.',
            60
          );
        if (nearNest) {
          a.aa += dt * 1.9;
          const r = 4.5 + Math.sin(time * 0.9 + a.phase) * 1.5;
          tx = car.x + Math.cos(a.aa) * r;
          tz = car.z + Math.sin(a.aa) * r;
          ty =
            Math.max(H(tx, tz), car.y) +
            2.6 -
            close * 1.3 +
            Math.sin(time * (2.4 + close * 2) + a.phase) * (1.4 - close * 0.4);
        } else {
          tx = a.home[0];
          tz = a.home[1];
          ty = H(tx, tz);
        }
        const dx = tx - a.x,
          dz = tz - a.z,
          dd = Math.hypot(dx, dz),
          spd = nearNest ? 11 : 8,
          st = Math.min(dd, spd * dt);
        if (dd > 0.01) {
          a.x += (dx / dd) * st;
          a.z += (dz / dd) * st;
          a.h = Math.atan2(-dx, -dz);
        }
        a.y += (ty - a.y) * Math.min(1, dt * 3);
        a.g.position.set(a.x, a.y, a.z);
        a.g.rotation.set(0, a.h, nearNest ? -0.4 : 0, 'YXZ');
        a.g.userData.wings.forEach(w => {
          w.rotation.z = Math.sign(w.position.x) * Math.sin(time * 16 + a.phase) * 0.7;
        });
        if (!nearNest && dd < 0.6 && Math.abs(a.y - ty) < 0.2) {
          a.att = 0;
          a.g.userData.wings.forEach(w => (w.visible = false));
          a.legs.forEach(p => (p.rotation.x = 0));
          a.g.rotation.set(0, a.h, 0);
          a.state = 'idle';
          a.t = 2;
        }
        continue;
      }
    }
    if (sp.flier && a.returnT !== undefined) {
      a.returnT -= dt;
      if (a.returnT <= 0 && dc > 30) {
        startFly(a, true);
        continue;
      }
    }
    if (sp.flier && (dc < 10 || (dc < 24 && Math.abs(car.v) > 4))) {
      startFly(a, false);
      continue;
    }
    if (RACE.on && RACE.a === a) continue;
    if (a.returning) continue;
    if (
      sp.id === 'nandu' &&
      !RACE.on &&
      !RACE.back &&
      RACE.cool <= 0 &&
      // con la camioneta: cerca y rápido; a pie: alcanza con salir corriendo (tres toques) a menos de 30 m,
      // porque si no se asusta y se va antes (corre más rápido que el personaje)
      ((dc < 18 && Math.abs(car.v) > 8) || (WALK.on && !CANOE.on && WALK.sprint && dc < 30)) &&
      !photo &&
      !CHICKS.some(c => c.par === a)
    ) {
      startRace(a);
      continue;
    }
    if (
      sp.shy &&
      dc < sp.shy.d * (WALK.on ? (Math.abs(car.v) < 1.6 ? 0.45 : 0.8) : 1) &&
      Math.abs(car.v) > sp.shy.v &&
      a.state !== 'flee'
    ) {
      if (a.burrow) {
        a.state = 'toburrow';
        continue;
      }
      if (sp.hides) {
        a.state = 'hidden';
        a.t = 12;
        a.g.visible = false;
        toast(sp.hideMsg || 'Algo se metió en una cueva…');
        continue;
      }
      a.state = 'flee';
      a.t = 3 + rnd() * 2;
    }
    let speed = 0;
    if (a.state === 'flee') {
      a.t -= dt;
      a.tx = a.x + ((a.x - car.x) / Math.max(dc, 0.1)) * 10;
      a.tz = a.z + ((a.z - car.z) / Math.max(dc, 0.1)) * 10;
      if (sp.id === 'venado' && !a.fleeDir) {
        const ba = Math.atan2(a.z - car.z, a.x - car.x);
        let best = null,
          bh = 1e9;
        for (let k = -3; k <= 3; k++) {
          const an = ba + k * 0.3,
            x = a.x + Math.cos(an) * 30,
            z = a.z + Math.sin(an) * 30,
            h = H(x, z);
          if (h > 0.4 && h < bh && Math.abs(x) < HALF - 30 && Math.abs(z) < HALF - 30) {
            bh = h;
            best = [x, z];
          }
        }
        a.fleeDir = best;
      }
      if (sp.id === 'venado' && a.fleeDir) {
        a.tx = a.fleeDir[0];
        a.tz = a.fleeDir[1];
        a.t = Math.max(a.t, 0.5);
        if (Math.hypot(a.x - a.fleeDir[0], a.z - a.fleeDir[1]) < 2) {
          a.home = [a.x, a.z];
          a.fleeDir = null;
          a.state = 'idle';
          a.t = 3;
        }
      } else if (Math.hypot(a.tx - a.home[0], a.tz - a.home[1]) > sp.wander * 3) {
        a.tx = a.home[0];
        a.tz = a.home[1];
      }
      speed = sp.run;
      if (a.t <= 0) {
        a.state = 'idle';
        a.t = 2;
      }
    } else if (a.state === 'walk') {
      speed = sp.walk;
      if (Math.hypot(a.tx - a.x, a.tz - a.z) < 0.4) {
        a.state = 'idle';
        a.t = sp.rest ? sp.rest + rnd() * 14 : 2 + rnd() * 5;
      }
    } else {
      a.t -= dt;
      if (a.t <= 0) {
        let bh = -1e9;
        for (let q = 0; q < (sp.high ? 8 : 1); q++) {
          const ang = rnd() * 6.28,
            r = sp.high ? 8 + rnd() * 28 : rnd() * sp.wander,
            cx = sp.high ? a.x : a.home[0],
            cz = sp.high ? a.z : a.home[1],
            tx = cx + Math.cos(ang) * r,
            tz = cz + Math.sin(ang) * r,
            hh = sp.high
              ? validFor(sp, tx, tz) && Math.hypot(tx - a.home[0], tz - a.home[1]) < sp.wander
                ? H(tx, tz) + rnd() * 7
                : -99
              : 0;
          if (hh > bh) {
            bh = hh;
            a.tx = tx;
            a.tz = tz;
          }
        }
        a.state = 'walk';
      }
    }
    if (speed > 0) {
      const dx = a.tx - a.x,
        dz = a.tz - a.z,
        hd = Math.atan2(-dx, -dz);
      let df = hd - a.h;
      df = Math.atan2(Math.sin(df), Math.cos(df));
      a.h += df * Math.min(1, dt * (a.state === 'flee' ? 6 : 2.5));
      const nx = a.x - Math.sin(a.h) * speed * dt,
        nz = a.z - Math.cos(a.h) * speed * dt;
      const dd0 = Math.hypot(dx, dz);
      if (dd0 < 0.35 && a.state !== 'flee') {
        a.state = 'idle';
        a.t = sp.rest ? 4 + rnd() * 6 : 1 + rnd() * 2;
      } else if (validFor(sp, nx, nz)) {
        a.x = nx;
        a.z = nz;
      } else {
        let ok = false;
        if (a.state === 'flee') {
          for (const d of [0.8, -0.8, 1.6, -1.6, 2.6]) {
            const h2 = a.h + d,
              x2 = a.x - Math.sin(h2) * speed * dt,
              z2 = a.z - Math.cos(h2) * speed * dt;
            if (validFor(sp, x2, z2)) {
              a.h = h2;
              a.x = x2;
              a.z = z2;
              ok = true;
              break;
            }
          }
        }
        if (!ok) {
          a.state = 'idle';
          a.t = sp.rest ? 4 + rnd() * 6 : 1.5 + rnd() * 2;
        }
      }
      a.phase += (dt * speed * (sp.size < 0.6 ? 14 : 6)) / Math.max(sp.size, 0.4);
    }
    const mv = speed > 0 ? 1 : 0;
    a.legs.forEach((p, i) => {
      p.rotation.x = mv * Math.sin(a.phase + (i % 2 ? 0 : Math.PI) + (i > 1 ? Math.PI / 2 : 0)) * 0.55;
    });
    const ty = yFor(sp, a.x, a.z);
    a.y += (ty - a.y) * Math.min(1, dt * 8);
    a.cr = (a.cr || 0) + ((sp.rest && !mv ? 0.28 : 0) - (a.cr || 0)) * Math.min(1, dt * 1.5);
    a.g.position.set(a.x, a.y + mv * Math.abs(Math.sin(a.phase)) * 0.03 * sp.size - a.cr, a.z);
    a.g.rotation.y = a.h;
  }
}
