// ===== PAVA DE MONTE: dos pavas al pie de la pared de piedra, abajo de la cascada, comiendo frutos de pindó =====
// Se ubican sin cambiar el mundo: se guarda la semilla de rnd() y se restaura al final.
BUILD.pava = g => {
  const L = 0.34,
    body = 0x3e3a2c,
    b = birdMesh({body, head: 0x4a4636, belly: 0x5a5340, wing: 0x35311f, tail: 0x2e2a1e, beak: 0x2a2a2a, len: L});
  // alas plegadas hacia abajo, a los costados; al volar aletea (flapW)
  b.userData.wingsAll.forEach(w => {
    w.scale.x = 0.35;
    w.rotation.z = -Math.sign(w.position.x) * 1.35;
  });
  g.userData.wingsAll = b.userData.wingsAll;
  // cabeza y pico más adelante, con cuello: se corren hacia adelante las piezas de la cabeza de birdMesh
  for (const c of b.children)
    if (c.position.y > L * 1.1 && c.position.z < -L * 0.3) {
      c.position.z -= L * 0.16;
      c.position.y += L * 0.02;
    }
  b.children
    .filter(c => c.position.y > L * 1.1 && c.position.z < -L * 0.5 && c.scale.x > L * 0.2)
    .forEach(c => (c.scale.z *= 1.45));
  b.children.filter(c => c.geometry === CONE && c.position.z < -L * 0.5).forEach(c => (c.position.z -= L * 0.12));
  part(SPH, M(0x4a4636, 0.7), 0, L * 1.12, -L * 0.42, L * 0.14, L * 0.2, L * 0.2, b);
  // cola larga, cuello largo y la garganta roja pelada
  // cola larga y abierta, como un abanico de plumas
  const cola = new THREE.Group();
  cola.position.set(0, L * 0.86, L * 0.42);
  cola.rotation.x = 0.85;
  for (let i = -2; i <= 2; i++) {
    const pl = new THREE.Group();
    pl.rotation.y = i * 0.13;
    part(BOX, M(i % 2 ? 0x2a261b : 0x332e22, 0.75), 0, 0, L * 0.65, L * 0.11, L * 0.035, L * 1.3, pl);
    cola.add(pl);
  }
  b.add(cola);
  part(SPH, M(0x4a4636, 0.7), 0, L * 1.05, -L * 0.25, L * 0.15, L * 0.28, L * 0.15, b);
  part(SPH, M(0xb8282a, 0.6), 0, L * 1.04, -L * 0.66, L * 0.07, L * 0.12, L * 0.06, b);
  // pecho con escamitas claras
  for (let i = 0; i < 7; i++)
    part(SPH, M(0x8a8064, 0.8), (i % 3) * 0.03 - 0.03, L * (0.72 + (i % 4) * 0.08), -L * 0.36, 0.012, 0.01, 0.006, b);
  // ojo con anillo de piel azulada
  for (const s of [-1, 1])
    part(SPH, M(0x5a6a78, 0.6), s * L * 0.15, L * 1.32, -L * 0.64, L * 0.06, L * 0.05, L * 0.04, b);
  g.add(b);
  // un fruto de pindó en el pico, un ratito cada vez que come
  const fr = part(SPH, M(0xe2862a, 0.55), 0, L * 1.2, -L * 1.05, 0.034, 0.038, 0.034, b);
  fr.visible = false;
  g.userData.tick = (tt, dt, a) => {
    a.eat = !!(a.perch && a.perch.eat && a.state !== 'fly');
    a.fruT = (a.fruT === undefined ? -2 - Math.random() * 3 : a.fruT) - dt;
    if (a.eat && a.fruT < -4) a.fruT = 2.5;
    fr.visible = a.fruT > 0;
    cola.rotation.x += ((a.state === 'fly' ? 0.25 : 0.85) - cola.rotation.x) * Math.min(1, dt * 6);
    // comiendo: baja la cabeza al racimo una y otra vez
    b.rotation.x = a.eat ? Math.max(0, Math.sin(tt * 2.2 + a.phase)) * 0.35 : 0;
  };
};
{
  const sp = SPECIES.find(s => s.id === 'pava');
  if (sp) {
    const semilla = seed,
      enZona = (x, z) => {
        const dx = x - FALLS.x,
          dz = z - FALLS.z;
        return dx > 4 && dx < 60 && dz > 12 && dz < 55 && x > riverX(z) + riverW(z) * 0.5 + 2;
      };
    // pindós de la zona (se reconocen por su tronco) y racimos de frutos naranjas en los más pegados a la pared
    const pindos = [];
    scene.traverse(o => {
      const p = o.geometry && o.geometry.parameters;
      if (!o.isInstancedMesh || !p || p.radiusTop !== 0.17 || p.radiusBottom !== 0.22) return;
      const m = new THREE.Matrix4(),
        v = new THREE.Vector3(),
        q = new THREE.Quaternion(),
        s = new THREE.Vector3();
      for (let i = 0; i < o.count; i++) {
        o.getMatrixAt(i, m);
        m.decompose(v, q, s);
        if (enZona(v.x, v.z)) pindos.push({x: v.x, y: v.y + s.y, z: v.z, s: s.x});
      }
    });
    pindos.sort((a, b) => a.z - b.z);
    const fruto = M(0xe2862a, 0.55),
      rama = M(0x9a7a40, 0.8),
      perchas = [];
    pindos.slice(0, 2).forEach((p, k) => {
      const an = 0.8 + k * 2.4,
        r = 0.5 * p.s,
        bx = p.x + Math.cos(an) * r,
        bz = p.z + Math.sin(an) * r,
        by = p.y - 1.15;
      const rac = new THREE.Group();
      rac.position.set(bx, by, bz);
      const eje = part(CYL, rama, 0, 0.2, 0, 0.02, 0.6, 0.02, rac);
      eje.rotation.z = 0.25;
      for (let i = 0; i < 34; i++) {
        const t = i / 34,
          a = i * 2.4;
        part(
          SPH,
          fruto,
          Math.cos(a) * 0.12 * (1 - t * 0.5),
          -t * 0.5,
          Math.sin(a) * 0.12 * (1 - t * 0.5),
          0.035,
          0.04,
          0.035,
          rac
        );
      }
      scene.add(rac);
      const pc = [bx + Math.cos(an) * 0.32, by + 0.05, bz + Math.sin(an) * 0.32, bx, by, bz];
      pc.eat = true;
      perchas.push(pc);
      // tallo del racimo, desde el tronco hasta donde se para la pava
      const dx = pc[0] - p.x,
        dz = pc[2] - p.z,
        d = Math.hypot(dx, dz),
        tallo = new THREE.Group();
      tallo.position.set(p.x, pc[1] - 0.03, p.z);
      tallo.rotation.y = Math.atan2(-dz, dx);
      const t = part(CYL, rama, d * 0.55, 0, 0, 0.035, d * 1.1, 0.035, tallo);
      t.rotation.z = Math.PI / 2;
      scene.add(tallo);
    });
    // copas de los árboles de la zona para rondar
    scene.updateMatrixWorld(true);
    const hojas = [];
    scene.traverse(o => {
      if (o.isInstancedMesh && o.count > 0 && o.material && o.material.vertexColors === false && o.instanceColor)
        hojas.push(o);
    });
    const rc = new THREE.Raycaster(),
      abajo = new THREE.Vector3(0, -1, 0),
      arboles = [];
    for (const [k, arr] of GRID) for (const o of arr) if (o.t === 1 && enZona(o.x, o.z)) arboles.push(o);
    arboles.sort((a, b) => a.z - b.z);
    for (const o of arboles) {
      if (perchas.length >= 9) break;
      if (perchas.some(p => Math.hypot(p[0] - o.x, p[2] - o.z) < 5)) continue;
      const gy = H(o.x, o.z);
      rc.set(new THREE.Vector3(o.x + 0.4, gy + 20, o.z + 0.3), abajo);
      rc.far = 19.5;
      const hit = rc.intersectObjects(hojas, false)[0];
      if (hit && hit.point.y > gy + 2) perchas.push([o.x + 0.4, hit.point.y - 0.05, o.z + 0.3]);
    }
    if (perchas.length) {
      [0, Math.min(1, perchas.length - 1)].forEach((i, n) => {
        const ini = perchas[i] || perchas[0],
          a = spawn(sp, ini[0], ini[2]);
        setPerch(a, perchas, ini);
        a.t = 6 + n * 5;
      });
    }
    seed = semilla;
  }
}
