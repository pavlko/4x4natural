// ===== CAMIONETA =====
const car = {
  x: START.x,
  z: START.z,
  h: START.h,
  v: 0,
  y: H(START.x, START.z),
  vy: 0,
  air: false,
  steer: 0,
  low: false,
  pitch: 0,
  roll: 0,
  safe: [START.x, START.z, START.h],
  safeT: 0
};
Object.assign(car, {thr: 0, mh: START.h, pv: 0, rv: 0, hv: 0, hy: 0, gear: 0, shiftT: 0, accS: 0, pvel: 0, splT: 0});
const truck = new THREE.Group();
scene.add(truck);
const wheels = [];
{
  const paint = M(0xd2651f, 0.42, {metalness: 0.25}),
    dark = M(0x262624, 0.75),
    glass = M(0x1b252a, 0.12, {metalness: 0.6}),
    chrome = M(0xb9b4aa, 0.3, {metalness: 0.8}),
    light = M(0xfff3d6, 0.3, {emissive: 0xfff0cc, emissiveIntensity: 0.6});
  const b = new THREE.Group();
  truck.add(b);
  truck.userData.body = b;
  truck.userData.paint = paint;
  part(BOX, paint, 0, 1.05, -0.375, 1.92, 0.6, 3.05, b);
  part(BOX, paint, 0, 1.55, 0.2, 1.82, 0.8, 1.9, b);
  truck.userData.bedParts = [
    part(BOX, paint, 0, 0.93, 1.67, 1.92, 0.36, 1.06, b),
    part(BOX, dark, 0, 1.13, 1.67, 1.86, 0.04, 1.06, b),
    part(BOX, paint, 0, 1.15, 2.17, 1.92, 0.06, 0.06, b),
    part(
      BOX,
      new THREE.MeshStandardMaterial({
        color: 0xcfe6ee,
        transparent: true,
        opacity: 0.22,
        roughness: 0.1,
        metalness: 0.1,
        depthWrite: false
      }),
      0,
      1.3,
      2.17,
      1.8,
      0.26,
      0.03,
      b
    ),
    part(BOX, paint, 0, 1.44, 2.17, 1.92, 0.03, 0.06, b)
  ];
  for (const sd of [-1, 1]) truck.userData.bedParts.push(part(BOX, paint, sd * 0.93, 1.27, 1.67, 0.06, 0.3, 1.06, b));
  {
    const g0 = part(BOX, glass, 0, 1.62, -0.76, 1.66, 0.58, 0.04, b);
    g0.rotation.x = -0.18;
    truck.userData.glass = [
      g0,
      part(BOX, glass, 0.915, 1.66, 0.2, 0.03, 0.48, 1.6, b),
      part(BOX, glass, -0.915, 1.66, 0.2, 0.03, 0.48, 1.6, b),
      part(BOX, glass, 0, 1.66, 1.155, 1.6, 0.42, 0.03, b)
    ];
  }
  part(BOX, paint, 0, 1.42, -1.3, 1.86, 0.18, 1.5, b).rotation.x = 0.05;
  part(BOX, dark, 0, 0.78, -2.15, 2.08, 0.32, 0.3, b);
  part(BOX, dark, 0, 0.8, 2.27, 2.0, 0.3, 0.26, b);
  part(BOX, dark, 0, 1.1, -2.06, 1.2, 0.36, 0.06, b);
  part(CYL, light, 0.68, 1.13, -2.07, 0.13, 0.06, 0.13, b).rotation.x = Math.PI / 2;
  part(CYL, light, -0.68, 1.13, -2.07, 0.13, 0.06, 0.13, b).rotation.x = Math.PI / 2;
  truck.userData.roof = [part(BOX, dark, 0, 2.0, 0.2, 1.76, 0.06, 1.75, b)];
  for (const sx of [-0.82, 0.82]) truck.userData.roof.push(part(BOX, dark, sx, 2.08, 0.2, 0.06, 0.1, 1.75, b));
  truck.userData.crates = [
    part(BOX, M(0x3f5a34, 0.7), -0.45, 2.22, 0.55, 0.5, 0.3, 0.6, b),
    part(BOX, M(0x8d2b1e, 0.6), 0.4, 2.18, -0.2, 0.45, 0.24, 0.55, b)
  ];
  const tireM = M(0x1c1b1a, 0.92),
    rimM = M(0x9a958a, 0.5, {metalness: 0.5});
  const tire = new THREE.CylinderGeometry(0.5, 0.5, 0.4, 18);
  tire.rotateZ(Math.PI / 2);
  const rim = new THREE.CylinderGeometry(0.26, 0.26, 0.42, 10);
  rim.rotateZ(Math.PI / 2);
  const spare = new THREE.Group();
  spare.add(new THREE.Mesh(tire, tireM), new THREE.Mesh(rim, rimM));
  spare.rotation.set(0, 0, Math.PI / 2);
  spare.position.set(0, 1.72, -1.25);
  spare.children.forEach(c => (c.castShadow = true));
  b.add(spare);
  truck.userData.spare = spare;
  for (const [x, z, front] of [
    [0.98, -1.35, 1],
    [-0.98, -1.35, 1],
    [0.98, 1.4, 0],
    [-0.98, 1.4, 0]
  ]) {
    const st = new THREE.Group();
    st.position.set(x, 0.5, z);
    const sp = new THREE.Group();
    st.add(sp);
    const t = new THREE.Mesh(tire, tireM),
      r = new THREE.Mesh(rim, rimM);
    t.castShadow = true;
    sp.add(t, r);
    // tacos
    for (let k = 0; k < 8; k++) {
      const lug = new THREE.Mesh(BOX, tireM);
      lug.scale.set(0.42, 0.08, 0.16);
      const a = (k / 8) * Math.PI * 2;
      lug.position.set(0, Math.cos(a) * 0.5, Math.sin(a) * 0.5);
      lug.rotation.x = -a;
      sp.add(lug);
    }
    truck.add(st);
    wheels.push({st, sp, front});
  }
  truck.traverse(o => {
    if (o.isMesh) {
      o.castShadow = true;
    }
  });
}
