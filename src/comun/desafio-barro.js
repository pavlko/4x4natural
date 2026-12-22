// ===== DESAFÍO: BAQUEANO DEL BARRO =====
const MUDCH = {on: false, cool: 0, t: 0, from: 0, stuck: 0, gates: [], prev: [0, 0], HW: 2.8};
const WETP = (() => {
  const L = [];
  let sd = 777;
  const r = () => {
    sd = (sd * 16807) % 2147483647;
    return sd / 2147483647;
  };
  for (let k = 0; k < 11; k++) {
    const a = r() * 6.28,
      d = r() * BARRO.r * 0.95;
    L.push([BARRO.x + Math.cos(a) * d, BARRO.z + Math.sin(a) * d, 2.5 + r() * 3.5, k % 3 === 0 ? -1 : 1]);
  }
  return L;
})();
function wetAt(x, z) {
  let w = 0;
  for (const p of WETP) {
    const d = Math.hypot(x - p[0], z - p[1]);
    if (d < p[2]) w += p[3] * (1 - d / p[2]);
  }
  return Math.max(-1, Math.min(1.4, w));
}
function rutAt(x, z) {
  if (!MUDCH.u) return 0;
  const [ax, az] = MUDCH.gates[0],
    dx = x - ax,
    dz = z - az,
    S = dx * MUDCH.u[0] + dz * MUDCH.u[1],
    L = dx * MUDCH.p[0] + dz * MUDCH.p[1];
  if (S < 0 || S > MUDCH.L) return 0;
  const w = Math.sin(S * 0.09) * 0.9;
  let r = 0;
  for (const o of [-1.05, 1.05]) {
    const dd = Math.abs(L - (o + w));
    if (dd < 0.38) r = Math.max(r, 1 - dd / 0.38);
  }
  return r;
}
const deepMud = (x, z) => {
  const d = Math.hypot(x - BARRO.x, z - BARRO.z);
  const b = Math.max(0, Math.min(1, (BARRO.r * 1.15 - d) / (BARRO.r * 0.4)));
  if (!b) return 0;
  return Math.max(0, Math.min(1.5, b * (0.5 + wetAt(x, z) * 0.6) * (1 - 0.7 * rutAt(x, z))));
};
{
  const R = BARRO.r * 1.45 + 7;
  let best = null;
  for (let a = 0; a < 6.28; a += 0.26) {
    const g = [0, 1].map(k => {
      const aa = a + k * Math.PI;
      return [BARRO.x + Math.cos(aa) * R, BARRO.z + Math.sin(aa) * R];
    });
    const sc = g.reduce(
      (s0, p) =>
        s0 + (slopeAt(p[0], p[1]) > 0.3 || H(p[0], p[1]) < 0.3 || hitObs(p[0], p[1], 3) ? 10 : slopeAt(p[0], p[1])),
      0
    );
    if (!best || sc < best.sc) best = {sc, g};
  }
  MUDCH.gates = best.g;
  const [ax, az] = MUDCH.gates[0],
    [bx, bz] = MUDCH.gates[1],
    L = Math.hypot(bx - ax, bz - az);
  MUDCH.L = L;
  MUDCH.u = [(bx - ax) / L, (bz - az) / L];
  MUDCH.p = [-MUDCH.u[1], MUDCH.u[0]];
  const pm = M(0xdedad0, 0.6);
  MUDCH.flags = MUDCH.gates.map(([x, z], k) => {
    const fg = new THREE.Group();
    fg.position.set(x, H(x, z), z);
    scene.add(fg);
    const ux = MUDCH.u[0] * (k ? -1 : 1),
      uz = MUDCH.u[1] * (k ? -1 : 1);
    fg.rotation.y = Math.atan2(ux, uz);
    for (const sd of [-1, 1]) {
      part(CYL, pm, sd * MUDCH.HW, 1.5, 0, 0.07, 3, 0.07, fg);
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 40;
      const g2 = c.getContext('2d');
      g2.fillStyle = '#7a4a22';
      g2.fillRect(0, 0, 64, 40);
      g2.fillStyle = '#e8c060';
      g2.font = 'bold 26px sans-serif';
      g2.fillText('🛞', 16, 30);
      const fl = new THREE.Mesh(
        new THREE.PlaneGeometry(0.9, 0.55),
        new THREE.MeshBasicMaterial({map: new THREE.CanvasTexture(c), side: THREE.DoubleSide})
      );
      fl.position.set(sd * MUDCH.HW + sd * 0.45, 2.7, 0);
      fg.add(fl);
    }
    return fg;
  });
  for (const p of WETP) {
    const wet = p[3] > 0,
      c = document.createElement('canvas');
    c.width = c.height = 64;
    const x2 = c.getContext('2d');
    const g3 = x2.createRadialGradient(32, 32, 4, 32, 32, 31);
    g3.addColorStop(0, wet ? 'rgba(40,28,16,.85)' : 'rgba(176,150,108,.8)');
    g3.addColorStop(1, wet ? 'rgba(40,28,16,0)' : 'rgba(176,150,108,0)');
    x2.fillStyle = g3;
    x2.fillRect(0, 0, 64, 64);
    if (!wet) {
      x2.strokeStyle = 'rgba(90,70,40,.5)';
      x2.lineWidth = 1;
      for (let k = 0; k < 9; k++) {
        x2.beginPath();
        x2.moveTo(32, 32);
        x2.lineTo(32 + Math.cos(k * 0.7) * 28, 32 + Math.sin(k * 0.7) * 28);
        x2.stroke();
      }
    }
    const pm = new THREE.Mesh(
      new THREE.PlaneGeometry(p[2] * 2.1, p[2] * 2.1),
      new THREE.MeshStandardMaterial({
        map: new THREE.CanvasTexture(c),
        transparent: true,
        depthWrite: false,
        roughness: wet ? 0.25 : 1,
        metalness: wet ? 0.2 : 0,
        polygonOffset: true,
        polygonOffsetFactor: -2
      })
    );
    pm.rotation.x = -Math.PI / 2;
    pm.position.set(p[0], H(p[0], p[1]) + 0.05, p[1]);
    scene.add(pm);
  }
  {
    const rm = new THREE.InstancedMesh(
      new THREE.PlaneGeometry(0.55, 1.1),
      new THREE.MeshStandardMaterial({
        color: 0x5a4630,
        roughness: 1,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -3
      }),
      600
    );
    let rn = 0;
    const th2 = Math.atan2(-MUDCH.u[0], -MUDCH.u[1]);
    for (let d = 0; d <= MUDCH.L && rn < 598; d += 1)
      for (const o of [-1.05, 1.05]) {
        const w = Math.sin(d * 0.09) * 0.9,
          x = MUDCH.gates[0][0] + MUDCH.u[0] * d + MUDCH.p[0] * (o + w),
          z = MUDCH.gates[0][1] + MUDCH.u[1] * d + MUDCH.p[1] * (o + w);
        if (Math.hypot(x - BARRO.x, z - BARRO.z) > BARRO.r * 1.25) continue;
        dummy.position.set(x, H(x, z) + 0.06, z);
        dummy.rotation.set(-Math.PI / 2, th2 + Math.cos(d * 0.09) * 0.08, 0, 'YXZ');
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        rm.setMatrixAt(rn++, dummy.matrix);
      }
    rm.count = rn;
    rm.frustumCulled = false;
    scene.add(rm);
  }
  const mk = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(0.35, 1.4),
    new THREE.MeshBasicMaterial({color: 0xf28c28, transparent: true, opacity: 0.85, depthWrite: false}),
    400
  );
  let n = 0;
  const th = Math.atan2(-MUDCH.u[0], -MUDCH.u[1]);
  for (let d = 0; d <= L && n < 398; d += 3)
    for (const sd of [-1, 1]) {
      const x = ax + MUDCH.u[0] * d + MUDCH.p[0] * sd * MUDCH.HW,
        z = az + MUDCH.u[1] * d + MUDCH.p[1] * sd * MUDCH.HW;
      dummy.position.set(x, Math.max(H(x, z), -0.05) + 0.07, z);
      dummy.rotation.set(-Math.PI / 2, th, 0, 'YXZ');
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      mk.setMatrixAt(n++, dummy.matrix);
    }
  mk.count = n;
  mk.frustumCulled = false;
  mk.visible = false;
  scene.add(mk);
  MUDCH.marks = mk;
}
{
  const bn = document.createElement('div');
  bn.id = 'mudBan';
  document.body.appendChild(bn);
}
function mudBanner(t) {
  const b = $('#mudBan');
  if (!b) return;
  b.innerHTML = t ? t + '<i aria-hidden="true">✕</i>' : '';
  b.classList.toggle('show', !!t);
  // mientras está el cartel no se muestra la pista, para que no se encimen; tocándolo se va
  document.body.classList.toggle('mudban', !!t);
  b.onclick = () => {
    MUDCH.banOff = MUDCH.near;
    mudBanner('');
  };
}
function mudLocal(k) {
  const [gx, gz] = MUDCH.gates[k],
    sg = k ? -1 : 1,
    ux = MUDCH.u[0] * sg,
    uz = MUDCH.u[1] * sg,
    px = MUDCH.p[0] * sg,
    pz = MUDCH.p[1] * sg,
    dx = car.x - gx,
    dz = car.z - gz;
  return [dx * ux + dz * uz, dx * px + dz * pz];
}
function mudReset() {
  const k = MUDCH.from,
    [gx, gz] = MUDCH.gates[k],
    sg = k ? -1 : 1,
    ux = MUDCH.u[0] * sg,
    uz = MUDCH.u[1] * sg;
  car.x = gx - ux * 9 + MUDCH.p[0] * sg * 4;
  car.z = gz - uz * 9 + MUDCH.p[1] * sg * 4;
  car.y = H(car.x, car.z) + 0.3;
  car.v = 0;
  car.thr = 0;
  car.h = Math.atan2(-ux, -uz);
  if (car.vy !== undefined) car.vy = 0;
}
function updateMudChallenge(dt) {
  if (!started || WALK.on || DIVE.on) return;
  MUDCH.cool -= dt;
  if (!MUDCH.on) {
    let near = -1;
    for (let k = 0; k < 2; k++) {
      const [s0, l0] = mudLocal(k);
      const fx = -Math.sin(car.h),
        fz = -Math.cos(car.h),
        sg = k ? -1 : 1,
        toward = fx * MUDCH.u[0] * sg + fz * MUDCH.u[1] * sg > 0.35;
      if (s0 < 0 && s0 > -30 && Math.abs(l0) < 12 && toward && MUDCH.cool <= 0) near = k;
      if (MUDCH.cool <= 0 && MUDCH.prev[k] < 0 && s0 >= 0 && Math.abs(l0) < MUDCH.HW && Math.abs(car.v) > 0.5) {
        MUDCH.on = true;
        track('barro/intento', 'Intentó cruzar el barrial');
        MUDCH.from = k;
        MUDCH.t = 0;
        MUDCH.stuck = 0;
        MUDCH.near = -1;
        mudBanner('');
        MUDCH.marks.visible = true;
      }
      MUDCH.prev[k] = s0;
    }
    if (!MUDCH.on) {
      if (near >= 0) {
        if (MUDCH.near !== near) {
          MUDCH.near = near;
          MUDCH.marks.visible = true;
          if (MUDCH.banOff !== near)
            mudBanner('<b>🛞 Baqueano del barro</b><span>Entrá entre las banderas · 4L</span>');
        }
      } else if (MUDCH.near >= 0) {
        MUDCH.near = -1;
        MUDCH.banOff = -1;
        MUDCH.marks.visible = false;
        mudBanner('');
      }
    }
    return;
  }
  MUDCH.t += dt;
  const [S, Lt] = mudLocal(MUDCH.from);
  if (deepMud(car.x, car.z) > 0.2 && Math.abs(car.v) < 0.35) MUDCH.stuck += dt;
  else MUDCH.stuck = Math.max(0, MUDCH.stuck - dt * 2);
  if (S >= MUDCH.L && Math.abs(Lt) < MUDCH.HW + 1) {
    MUDCH.on = false;
    MUDCH.cool = 4;
    MUDCH.prev = [1, 1];
    MUDCH.marks.visible = false;
    const first = !SAVE.mudWin;
    SAVE.mudWin = (SAVE.mudWin || 0) + 1;
    save();
    announce(
      first ? '🛞 ¡Baqueano del barro!' : '🛞 ¡Otra vez del otro lado!',
      first
        ? 'Cruzaste el barrial de punta a punta sin empantanarte. Ganaste el logro.'
        : 'Cruzaste el barrial de nuevo. Cruces: ' + SAVE.mudWin,
      first ? 'portada' : null
    );
    try {
      checkMedals();
    } catch (e) {}
    return;
  }
  if (Math.abs(Lt) > MUDCH.HW + 3 || S < -4) {
    MUDCH.on = false;
    MUDCH.cool = 2;
    MUDCH.marks.visible = false;
    toast('🛞 Saliste del camino marcado: se cancela el desafío.');
    return;
  }
  if (MUDCH.stuck > 4 || MUDCH.t > 120) {
    MUDCH.on = false;
    MUDCH.cool = 3;
    MUDCH.marks.visible = false;
    mudReset();
    MUDCH.prev = [-1, -1];
    toast(
      car.low
        ? '🛞 Te quedaste empantanado. Volviste a la entrada: probá con más envión.'
        : '🛞 Te quedaste empantanado. En 4H no se pasa: probá con la 4L. Volviste a la entrada.'
    );
  }
}