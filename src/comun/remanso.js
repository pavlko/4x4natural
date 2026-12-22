// ===== EL REMANSO DEL ARROYO: agua quieta, camalotes contra una orilla, un sauce criollo y una laja para sentarse =====
const REMANSO = {};
{
  const dm = DIVES.find(d => d.id === 'medio');
  if (dm) {
    let sd = 4242;
    const R = () => {
      sd = (sd * 16807) % 2147483647;
      return sd / 2147483647;
    };
    const an = dm.anchors[0],
      side = -Math.sign(an[0] - riverX(an[1])) || 1;
    REMANSO.side = side;
    const bank = (z, ex) => {
      for (let o = riverW(z) * 0.3; o < riverW(z) * 0.5 + 14; o += 0.25) {
        const x = riverX(z) + side * o;
        if (H(x, z) > 0.12) return [x + side * (ex || 0), z];
      }
      return [riverX(z) + side * (riverW(z) * 0.5 + 1 + (ex || 0)), z];
    };
    // sauce criollo inclinado sobre el agua
    {
      const [bx, bz] = bank(dm.cz + 2, 1.6),
        g = new THREE.Group();
      g.position.set(bx, H(bx, bz) - 0.05, bz);
      g.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
      scene.add(g);
      addObs(bx, bz, 0.5);
      REMANSO.sauce = g;
      const bk = M(0x4e3d2e, 0.95),
        lf = M(0x9cb85a, 0.85, {side: THREE.DoubleSide}),
        lf2 = M(0x86a54a, 0.85, {side: THREE.DoubleSide});
      const tr = [
        [0, 0, 0],
        [0, 1.5, 0.6],
        [0, 2.8, 1.9],
        [0, 3.9, 3.4]
      ];
      for (let i = 0; i < 3; i++) seg(g, bk, tr[i], tr[i + 1], 0.3 - i * 0.07);
      const tips = [];
      for (let k = 0; k < 7; k++) {
        const a = (k / 7) * 6.283,
          p = tr[1 + (k % 3)],
          q = [p[0] + Math.cos(a) * (1.4 + R()), p[1] + 1 + R() * 0.9, p[2] + Math.sin(a) * (1.2 + R()) + 0.8];
        seg(g, bk, p, q, 0.09);
        tips.push(q);
      }
      const C = [0, 4.6, 3.6],
        lf3 = M(0x6f8f3e, 0.85, {side: THREE.DoubleSide}),
        LS = [lf, lf2, lf3];
      const LS0 = LS;
      part(SPH, lf2, C[0], C[1], C[2], 2.5, 0.85, 2.4, g);
      for (let k = 0; k < 4; k++) {
        const a = k * 1.7 + R(),
          r = 0.9 + R() * 0.9;
        part(
          SPH,
          LS0[k % 3],
          C[0] + Math.cos(a) * r,
          C[1] + 0.15 + R() * 0.45,
          C[2] + Math.sin(a) * r,
          1.1 + R() * 0.6,
          0.5 + R() * 0.25,
          1.1 + R() * 0.6,
          g
        );
      }
      for (let k = 0; k < 150; k++) {
        const a = R() * 6.283,
          r = 2.45 * Math.sqrt(0.15 + R() * 0.85),
          x = C[0] + Math.cos(a) * r,
          z = C[2] + Math.sin(a) * r * 0.95,
          yt = C[1] - 0.8 * Math.sqrt(Math.max(0, 1 - (r / 2.5) ** 2)) + 0.1,
          len = Math.min(0.8 + R() * R() * 3.4 + (r > 1.8 ? 0.8 : 0), yt - 0.35),
          c = part(BOX, LS[Math.floor(R() * 3)], x, yt - len / 2, z, 0.16, len, 0.02, g);
        c.rotation.y = a + Math.PI / 2 + (R() - 0.5) * 0.6;
        c.rotation.z = (R() - 0.5) * 0.1;
      }
    }
    // laja grande y plana en la orilla
    {
      const [lx, lz] = bank(dm.cz - 3.5, 0.4),
        rk = M(0x8a8478, 0.95, {flatShading: true}),
        r = part(jitter(new THREE.DodecahedronGeometry(1, 1), 0.12), rk, lx, H(lx, lz) + 0.12, lz, 1.6, 0.32, 1.1);
      r.rotation.y = 0.7;
      scene.add(r);
      addObs(lx, lz, 1.2, 2);
      REMANSO.laja = [lx, lz];
    }
    // camalotes flotando contra la misma orilla
    {
      const n = 70,
        lg = new THREE.SphereGeometry(1, 8, 5),
        im = new THREE.InstancedMesh(lg, M(0x3f7a34, 0.45), n),
        dm2 = new THREE.Object3D();
      let k = 0;
      for (let t = 0; t < 400 && k < n; t++) {
        const z = dm.cz - 7 + R() * 16,
          [ex, ez] = bank(z, 0),
          x = ex - side * (0.3 + R() * 2.4);
        if (H(x, z) > -0.25) continue;
        dm2.position.set(x, -0.02, z);
        dm2.rotation.set(0, R() * 6, 0);
        const s = 0.18 + R() * 0.16;
        dm2.scale.set(s, 0.06, s * 1.2);
        dm2.updateMatrix();
        im.setMatrixAt(k++, dm2.matrix);
        if (R() < 0.12) {
          const fl = part(CONE, M(0xb79ad8, 0.6), x + (R() - 0.5) * 0.2, 0.14, z + (R() - 0.5) * 0.2, 0.05, 0.24, 0.05);
          scene.add(fl);
        }
      }
      im.count = k;
      im.instanceMatrix.needsUpdate = true;
      scene.add(im);
    }
    REMANSO.x = dm.cx;
    REMANSO.z = dm.cz;
  }
}
// corriente visible sobre el pozo: espumitas que bajan hacia la cascada
const MCUR = [];
{
  const fm = new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.45, depthWrite: false});
  for (let i = 0; i < 26; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.06 + Math.random() * 0.08, 0.5 + Math.random() * 0.9), fm);
    m.rotation.x = -Math.PI / 2;
    m.userData.o = [(Math.random() - 0.5) * MPOOL.r * 1.3, Math.random() * MPOOL.r * 2];
    m.visible = false;
    scene.add(m);
    MCUR.push(m);
  }
}
function updateMCur(dt) {
  for (const m of MCUR) {
    const o = m.userData.o;
    o[1] += dt * 0.55;
    if (o[1] > MPOOL.r * 2) o[1] = 0;
    const z = MPOOL.z - MPOOL.r + o[1],
      x = MPOOL.x + o[0] * (1 - Math.abs(o[1] - MPOOL.r) / (MPOOL.r * 1.4));
    m.position.set(x, MPOOL.wl + 0.02, z);
    m.visible = H(x, z) < MPOOL.wl - 0.1;
  }
}
updateMCur(0);

// espuma que viaja con la corriente del arroyo (se ve más rápida en la quebrada y bajo la cascada) y burbujas bajo el agua
const FLOW = {};
{
  const N = 240,
    geo = new THREE.PlaneGeometry(1, 1);
  geo.rotateX(-Math.PI / 2);
  const im = new THREE.InstancedMesh(
    geo,
    new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0.5, depthWrite: false}),
    N
  );
  im.frustumCulled = false;
  im.userData.dyn = true;
  im.visible = false;
  scene.add(im);
  const P = [];
  for (let i = 0; i < N; i++) P.push({x: 0, z: 0, t: 0, life: 0, w: 0.06});
  const NB = 140,
    bi = new THREE.InstancedMesh(
      new THREE.SphereGeometry(1, 6, 4),
      new THREE.MeshBasicMaterial({color: 0xe8f6fa, transparent: true, opacity: 0.55, depthWrite: false}),
      NB
    );
  bi.frustumCulled = false;
  bi.userData.dyn = true;
  bi.visible = false;
  scene.add(bi);
  const B = [];
  for (let i = 0; i < NB; i++) B.push({x: 0, y: 99, z: 0, t: 0, life: 0, s: 0.03});
  const dm = new THREE.Object3D(),
    FZ = () => FALLS.zb || FALLS.z + 5;
  const spawn = (p, cx, cz) => {
    for (let k = 0; k < 6; k++) {
      let z = cz + (Math.random() - 0.5) * 110,
        x;
      if (Math.random() < 0.18 && Math.hypot(cx - FALLS.x, cz - FZ()) < 70) {
        z = FZ() - 1.6 + Math.random() * 2.5;
        x = FALLS.x + (Math.random() - 0.5) * 6.5;
      } else {
        if (z < -262 || z > LAG2.z - 14) continue;
        x = riverX(z) + (Math.random() - 0.5) * riverW(z) * 1.6;
      }
      if (H(x, z) > -0.4) continue;
      const c = canoeCur(x, z);
      if (Math.hypot(c[0], c[1]) < 0.15) continue;
      p.x = x;
      p.z = z;
      p.t = 0;
      p.life = 3 + Math.random() * 5;
      p.w = 0.05 + Math.random() * 0.07;
      return true;
    }
    p.life = 0;
    p.t = 0;
    return false;
  };
  FLOW.update = dt => {
    const cx = DIVE.on ? DIVE.pos.x : car.x,
      cz = DIVE.on ? DIVE.pos.z : car.z,
      under = DIVE.on && !DIVE.out;
    im.visible =
      !under && cz > -340 && cz < LAG2.z + 40 && Math.abs(cx - riverX(Math.max(-300, Math.min(LAG2.z, cz)))) < 90;
    if (im.visible) {
      for (let i = 0; i < N; i++) {
        const p = P[i];
        p.t += dt;
        if (p.t >= p.life || Math.abs(p.z - cz) > 75) {
          if (!spawn(p, cx, cz)) {
            dm.position.set(0, -99, 0);
            dm.scale.set(0, 0, 0);
            dm.updateMatrix();
            im.setMatrixAt(i, dm.matrix);
            continue;
          }
        }
        const c = canoeCur(p.x, p.z),
          sp = Math.hypot(c[0], c[1]);
        p.x += c[0] * dt;
        p.z += c[1] * dt;
        if (H(p.x, p.z) > -0.3 || sp < 0.05) p.life = p.t;
        const f = Math.max(0, Math.min(1, p.t / 0.6, (p.life - p.t) / 0.8));
        dm.position.set(p.x, CWL + 0.025, p.z);
        dm.rotation.set(0, Math.atan2(c[0], c[1]), 0);
        dm.scale.set(p.w * f, 1, (0.2 + sp * 0.3) * f);
        dm.updateMatrix();
        im.setMatrixAt(i, dm.matrix);
      }
      im.instanceMatrix.needsUpdate = true;
    }
    bi.visible = under;
    if (under) {
      const wl = DIVE.wl || 0;
      for (let i = 0; i < NB; i++) {
        const b = B[i];
        b.t += dt;
        if (b.t >= b.life || b.y > wl - 0.06) {
          b.y = 99;
          b.t = 0;
          b.life = 0.5;
          const nf = Math.hypot(DIVE.pos.x - FALLS.x, DIVE.pos.z - FZ()) < 25 && Math.random() < 0.45;
          const a = Math.random() * 6.28,
            r = 1 + Math.random() * 7;
          const x = nf ? FALLS.x + (Math.random() - 0.5) * 6 : DIVE.pos.x + Math.cos(a) * r,
            z = nf ? FZ() - 1.2 + Math.random() * 2 : DIVE.pos.z + Math.sin(a) * r,
            fl = H(x, z),
            c = canoeCur(x, z);
          if (fl < wl - 0.4 && (nf || Math.hypot(c[0], c[1]) > 0.2)) {
            b.x = x;
            b.z = z;
            b.y = fl + 0.2 + Math.random() * Math.max(0.1, wl - fl - 0.5);
            b.life = 2 + Math.random() * 4;
            b.s = 0.015 + Math.random() * 0.035;
          }
        }
        if (b.y < 50) {
          const c = canoeCur(b.x, b.z);
          b.x += c[0] * 0.8 * dt;
          b.z += c[1] * 0.8 * dt;
          b.y += dt * (0.25 + b.s * 6);
        }
        dm.position.set(b.x, b.y, b.z);
        dm.rotation.set(0, 0, 0);
        dm.scale.setScalar(b.y < wl - 0.06 ? b.s : 0);
        dm.updateMatrix();
        bi.setMatrixAt(i, dm.matrix);
      }
      bi.instanceMatrix.needsUpdate = true;
    }
  };
}