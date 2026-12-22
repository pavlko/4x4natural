// ===== NIDO DEL TERO =====
const NEST = {};
{
  const AP = [];
  if (window.ANTS && ANTS.curve)
    for (let i = 0; i <= 20; i++) {
      const p = ANTS.curve.getPointAt(i / 20);
      AP.push([p.x, p.z]);
    }
  const antD = (x, z) => {
    let d = 1e9;
    for (const p of AP) d = Math.min(d, Math.hypot(x - p[0], z - p[1]));
    return d;
  };
  let nx = 106,
    nz = 144;
  for (let r = 0; r < 50; r += 2) {
    let ok = false;
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * 6.28,
        x = 106 + Math.cos(a) * r,
        z = 144 + Math.sin(a) * r;
      if (
        H(x, z) > 0.6 &&
        slopeAt(x, z) < 0.2 &&
        !hitObs(x, z, 3) &&
        roadD(x, z) > 6 &&
        mudAt(x, z) < 0.1 &&
        sandAt(x, z) < 0.1 &&
        antD(x, z) > 18
      ) {
        nx = x;
        nz = z;
        ok = true;
        break;
      }
    }
    if (ok) break;
  }
  NEST.x = nx;
  NEST.z = nz;
  const g = new THREE.Group();
  g.position.set(nx, Hup(nx, nz) - 0.01, nz);
  scene.add(g);
  {
    const P = [],
      Nn = [];
    for (let b = 0; b < 9; b++) {
      const a = (b / 9) * 6.283 + rnd() * 0.6,
        ca = Math.cos(a),
        sa = Math.sin(a),
        w = 0.04,
        lean = 0.2 + rnd() * 0.2,
        hh = 0.28 + rnd() * 0.18;
      P.push(
        sa * w,
        0,
        -ca * w,
        -sa * w,
        0,
        ca * w,
        ca * lean,
        hh,
        sa * lean,
        -sa * w,
        0,
        ca * w,
        sa * w,
        0,
        -ca * w,
        ca * lean,
        hh,
        sa * lean
      );
      for (let q = 0; q < 6; q++) Nn.push(ca * 0.2, 1, sa * 0.2);
    }
    const tg = new THREE.BufferGeometry();
    tg.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    tg.setAttribute('normal', new THREE.Float32BufferAttribute(Nn, 3));
    tg.normalizeNormals();
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * 6.28 + rnd() * 0.5,
        r = 0.55 + rnd() * 0.25,
        t = new THREE.Mesh(
          tg,
          M(new THREE.Color().setRGB(0.7 + rnd() * 0.08, 0.62 + rnd() * 0.06, 0.36), 1, {emissive: 0x2a2414})
        );
      t.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
      t.rotation.y = rnd() * 6.28;
      t.scale.setScalar(0.9 + rnd() * 0.5);
      g.add(t);
    }
  }
  g.scale.setScalar(1.35);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.07, 5, 14), M(0x6e5a34, 1));
  ring.rotation.x = Math.PI / 2;
  ring.scale.z = 0.6;
  g.add(ring);
  part(CYL, M(0x4a3c24, 1), 0, 0.01, 0, 0.24, 0.02, 0.24, g);
  const egg = M(0x8a8250, 0.7);
  for (const [ex, ez, ry] of [
    [0.06, 0.03, 0.4],
    [-0.06, 0.05, -0.6],
    [0.0, -0.07, 1.4],
    [0.08, -0.05, 2.2]
  ]) {
    const e = part(SPH, egg, ex, 0.05, ez, 0.045, 0.04, 0.065, g);
    e.rotation.y = ry;
  }
  for (let i = 0; i < 10; i++)
    part(SPH, M(0x2a2418, 1), (rnd() - 0.5) * 0.2, 0.07, (rnd() - 0.5) * 0.2, 0.008, 0.006, 0.008, g);
}
function burrowInShot() {
  const p = new THREE.Vector3(BURROW.x, H(BURROW.x, BURROW.z) + 0.2, BURROW.z),
    dist = camera.position.distanceTo(p);
  if (dist > 20) return false;
  const v = p.clone().project(camera);
  if (v.z > 1 || Math.abs(v.x) > 0.4 || Math.abs(v.y) > 0.4) return false;
  return 1.2 / (2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) > 0.03;
}
function nestInShot() {
  if (SAVE.nest) return false;
  const p = new THREE.Vector3(NEST.x, H(NEST.x, NEST.z) + 0.08, NEST.z),
    dist = camera.position.distanceTo(p);
  if (dist > 24) return false;
  const v = p.clone().project(camera);
  if (v.z > 1 || Math.abs(v.x) > 0.4 || Math.abs(v.y) > 0.4) return false;
  return 0.5 / (2 * dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) > 0.02;
}