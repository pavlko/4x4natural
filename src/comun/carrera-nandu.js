// ===== CARRERA CON EL ÑANDÚ =====
const RACE = {on: false, cool: 5, a: null, fx: 0, fz: 0, t: 0};
const flag = new THREE.Group();
{
  part(CYL, M(0xdedad0), 0, 3.5, 0, 0.08, 7, 0.08, flag);
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 40;
  const x = c.getContext('2d');
  for (let i = 0; i < 8; i++)
    for (let j = 0; j < 5; j++) {
      x.fillStyle = (i + j) % 2 ? '#1c1a18' : '#f3ebdd';
      x.fillRect(i * 8, j * 8, 8, 8);
    }
  const fm = new THREE.Mesh(
    new THREE.PlaneGeometry(1.8, 1.1),
    new THREE.MeshBasicMaterial({map: new THREE.CanvasTexture(c), side: THREE.DoubleSide})
  );
  fm.position.set(0.95, 6.4, 0);
  flag.add(fm);
  flag.userData.cloth = fm;
  const ring = new THREE.Mesh(new THREE.TorusGeometry(9, 0.25, 6, 40), new THREE.MeshBasicMaterial({color: 0xf28c28}));
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.3;
  flag.add(ring);
}
flag.visible = false;
scene.add(flag);
const RACEPATH = [
  [195, -20],
  [150, 15],
  [105, 45],
  [60, 100],
  [32, 64],
  [riverX(55) + 12, 55],
  [riverX(55) - 12, 55],
  [-32, 62],
  [-72, 82],
  [-108, 104],
  [-146, 108]
];
const pathRest = (P, i) => {
  let s = 0;
  for (let k = i; k < P.length - 1; k++) s += Math.hypot(P[k + 1][0] - P[k][0], P[k + 1][1] - P[k][1]);
  return s;
};
const pathDist = (P, x, z) => {
  let b = 1e9;
  for (let k = 0; k < P.length; k++) {
    const d = Math.hypot(x - P[k][0], z - P[k][1]) + pathRest(P, k);
    if (d < b) b = d;
  }
  return b;
};
function nearestOnPath(P, x, z) {
  let b = {d: 1e9, i: 0, px: P[0][0], pz: P[0][1]};
  for (let k = 0; k < P.length - 1; k++) {
    const ax = P[k][0],
      az = P[k][1],
      dx = P[k + 1][0] - ax,
      dz = P[k + 1][1] - az,
      l = dx * dx + dz * dz;
    let t = ((x - ax) * dx + (z - az) * dz) / l;
    t = Math.max(0, Math.min(1, t));
    const px = ax + dx * t,
      pz = az + dz * t,
      d = Math.hypot(x - px, z - pz);
    if (d < b.d) b = {d, i: k, px, pz};
  }
  return b;
}
const raceMarks = new THREE.InstancedMesh(
  new THREE.PlaneGeometry(0.5, 2.2),
  new THREE.MeshBasicMaterial({color: 0xf28c28, transparent: true, opacity: 0.9, depthWrite: false}),
  420
);
raceMarks.count = 0;
raceMarks.frustumCulled = false;
scene.add(raceMarks);
function layMarks(P) {
  let n = 0;
  dummy.scale.set(1, 1, 1);
  for (let k = 0; k < P.length - 1 && n < 418; k++) {
    const ax = P[k][0],
      az = P[k][1],
      bx = P[k + 1][0],
      bz = P[k + 1][1],
      L = Math.hypot(bx - ax, bz - az);
    if (L < 1) continue;
    const ux = (bx - ax) / L,
      uz = (bz - az) / L,
      th = Math.atan2(-ux, -uz);
    for (let d = 1.5; d < L && n < 418; d += 4.5)
      for (const sd of [-3.4, 3.4]) {
        const x = ax + ux * d - uz * sd,
          z = az + uz * d + ux * sd;
        dummy.position.set(x, Math.max(H(x, z), -0.05) + 0.07, z);
        dummy.rotation.set(-Math.PI / 2, th, 0, 'YXZ');
        dummy.updateMatrix();
        raceMarks.setMatrixAt(n++, dummy.matrix);
      }
  }
  raceMarks.count = n;
  raceMarks.instanceMatrix.needsUpdate = true;
}
function startRace(a) {
  const P = [[a.x, a.z]].concat(RACEPATH.slice(5));
  RACE.on = true;
  RACE.a = a;
  RACE.t = 0;
  RACE.path = P;
  RACE.wi = 1;
  RACE.cwi = 1;
  RACE.spd = 6;
  RACE.fx = P[P.length - 1][0];
  RACE.fz = P[P.length - 1][1];
  layMarks(P);
  $('#raceArrow').classList.add('show');
  flag.position.set(RACE.fx, H(RACE.fx, RACE.fz), RACE.fz);
  flag.visible = true;
  $('#race').classList.add('show');
  document.body.classList.add('racing');
  toast('¡El ñandú te desafía! Seguí la flecha hasta el paso del arroyo y la pista hasta la tapera 🏁', 'place');
}
function startRaceOld(a) {
  let bi = 0,
    bd = 1e9;
  RACEPATH.forEach((p, i) => {
    const d = Math.hypot(a.x - p[0], a.z - p[1]);
    if (d < bd) {
      bd = d;
      bi = i;
    }
  });
  if (bd < 80 && bi < RACEPATH.length - 2) {
    if (
      bi < RACEPATH.length - 1 &&
      Math.hypot(a.x - RACEPATH[bi + 1][0], a.z - RACEPATH[bi + 1][1]) <
        Math.hypot(RACEPATH[bi][0] - RACEPATH[bi + 1][0], RACEPATH[bi][1] - RACEPATH[bi + 1][1])
    )
      bi++;
    const P = RACEPATH.slice(bi);
    RACE.on = true;
    RACE.a = a;
    RACE.t = 0;
    RACE.path = P;
    RACE.wi = 0;
    RACE.fx = P[P.length - 1][0];
    RACE.fz = P[P.length - 1][1];
    flag.position.set(RACE.fx, H(RACE.fx, RACE.fz), RACE.fz);
    flag.visible = true;
    $('#race').classList.add('show');
    document.body.classList.add('racing');
    toast('¡El ñandú te desafía! Carrera por el camino hasta la tapera 🏁', 'place');
    return;
  }
  startRaceStraight(a);
}
function startRaceStraight(a) {
  const dx = -Math.sin(car.h) * Math.sign(car.v || 1),
    dz = -Math.cos(car.h) * Math.sign(car.v || 1);
  let best = null;
  for (const da of [0, 0.35, -0.35, 0.7, -0.7]) {
    const ux = dx * Math.cos(da) - dz * Math.sin(da),
      uz = dx * Math.sin(da) + dz * Math.cos(da);
    let L = 0;
    for (let d = 5; d <= 230; d += 5) {
      const x = a.x + ux * d,
        z = a.z + uz * d;
      if (
        H(x, z) < -0.4 ||
        Math.abs(x) > HALF - 30 ||
        Math.abs(z) > HALF - 30 ||
        slopeAt(x, z) > 0.6 ||
        hitObs(x, z, 2.6)
      )
        break;
      L = d;
    }
    if (!best || L > best.L) best = {L, ux, uz};
    if (L >= 230) break;
  }
  if (best.L < 80) return;
  RACE.on = true;
  RACE.a = a;
  RACE.t = 0;
  RACE.fx = a.x + best.ux * best.L;
  RACE.fz = a.z + best.uz * best.L;
  flag.position.set(RACE.fx, H(RACE.fx, RACE.fz), RACE.fz);
  flag.visible = true;
  $('#race').classList.add('show');
  document.body.classList.add('racing');
  toast('¡El ñandú te desafía! Llegá primero a la bandera 🏁', 'place');
}
function endRace(win, msg) {
  RACE.on = false;
  RACE.path = null;
  raceMarks.count = 0;
  $('#raceArrow').classList.remove('show');
  RACE.cool = 25;
  flag.visible = false;
  $('#race').classList.remove('show');
  document.body.classList.remove('racing');
  const a = RACE.a;
  RACE.a = null;
  if (a) {
    a.state = 'idle';
    a.t = 3;
    RACE.back = a;
    RACE.bt = 0;
  }
  if (win) {
    SAVE.raceWins = (SAVE.raceWins || 0) + 1;
    save();
    chime();
  }
  toast(msg, win ? 'place' : '');
}
function updateRace(dt, time) {
  if (!RACE.on) {
    RACE.cool -= dt;
    if (RACE.back) {
      const b = RACE.back,
        hx = b.home[0] - b.x,
        hz = b.home[1] - b.z,
        hd = Math.hypot(hx, hz);
      b.returning = true;
      if (hd < 3 || (Math.hypot(car.x - b.x, car.z - b.z) > 90 && hd > 40)) {
        if (hd >= 3) {
          b.x = b.home[0];
          b.z = b.home[1];
        }
        b.state = 'idle';
        b.t = 2;
        b.returning = false;
        RACE.back = null;
      } else {
        RACE.bt = (RACE.bt || 0) + dt;
        if (RACE.bt > 2.5) {
          const sp = 6.5,
            want = Math.atan2(-hx, -hz);
          let df = want - b.h;
          df = Math.atan2(Math.sin(df), Math.cos(df));
          b.h += df * Math.min(1, dt * 4);
          b.x -= Math.sin(b.h) * sp * dt;
          b.z -= Math.cos(b.h) * sp * dt;
          b.phase += dt * sp * 3.2;
          b.legs.forEach((p, i) => {
            p.rotation.x = Math.sin(b.phase + (i % 2 ? 0 : Math.PI)) * 0.7;
          });
          b.y = Math.max(H(b.x, b.z), -0.3);
          b.g.position.set(b.x, b.y + Math.abs(Math.sin(b.phase)) * 0.06, b.z);
          b.g.rotation.y = b.h;
        }
      }
    }
    return;
  }
  const a = RACE.a;
  RACE.t += dt;
  flag.userData.cloth.rotation.y = Math.sin(time * 4) * 0.3;
  if (RACE.path) {
    const P = RACE.path;
    let tg = P[RACE.wi];
    if (Math.hypot(tg[0] - a.x, tg[1] - a.z) < 5 && RACE.wi < P.length - 1) {
      RACE.wi++;
      tg = P[RACE.wi];
    }
    const dx = tg[0] - a.x,
      dz = tg[1] - a.z,
      dd = Math.hypot(dx, dz),
      dA = Math.hypot(a.x - tg[0], a.z - tg[1]) + pathRest(P, RACE.wi),
      dC = pathDist(P.slice(Math.max(0, RACE.cwi - 1)), car.x, car.z),
      gap = dC - dA,
      // a pie (corriendo, x3) el ñandú afloja: si no, al final siempre gana
      pie = WALK.on && !CANOE.on,
      want = dA < 45 ? (pie ? 9.4 : 12) : Math.max(pie ? 5 : 6, Math.min(pie ? 11 : 16, (pie ? 9.5 : 12) - gap * 0.14)),
      spd = Math.min(want, 4 + RACE.t * 4),
      hd = Math.atan2(-dx, -dz) + Math.sin(RACE.t * 1.6) * 0.3 * Math.min(1, dd / 20);
    let df = hd - a.h;
    df = Math.atan2(Math.sin(df), Math.cos(df));
    a.h += df * Math.min(1, dt * 5);
    a.x -= Math.sin(a.h) * spd * dt;
    a.z -= Math.cos(a.h) * spd * dt;
    a.phase += dt * spd * 3.2;
    a.legs.forEach((p, i) => {
      p.rotation.x = Math.sin(a.phase + (i % 2 ? 0 : Math.PI)) * 0.8;
    });
    a.y = Math.max(H(a.x, a.z), -0.3);
    a.g.position.set(a.x, a.y + Math.abs(Math.sin(a.phase)) * 0.08, a.z);
    a.g.rotation.y = a.h;
    const da = Math.hypot(a.x - tg[0], a.z - tg[1]) + pathRest(P, RACE.wi),
      dcar = pathDist(P.slice(Math.max(0, RACE.wi - 1)), car.x, car.z),
      fin = Math.hypot(RACE.fx - car.x, RACE.fz - car.z);
    $('#race').textContent = '🏁 Hasta la tapera · Vos ' + Math.round(dcar) + ' m · Ñandú ' + Math.round(da) + ' m';
    {
      let ct = P[RACE.cwi];
      if (Math.hypot(ct[0] - car.x, ct[1] - car.z) < 12 && RACE.cwi < P.length - 1) {
        RACE.cwi++;
        ct = P[RACE.cwi];
      }
      const yaw = car.h + camOrbit,
        rel = Math.atan2(-(ct[0] - car.x), -(ct[1] - car.z)) - yaw,
        deg = (Math.atan2(Math.sin(rel), Math.cos(rel)) * 180) / Math.PI;
      const ar = $('#raceArrow');
      ar.style.transform = 'translateX(-50%) rotate(' + (-90 - deg) + 'deg)';
      ar.classList.toggle('big', RACE.t < 6);
    }
    if (fin < 10) endRace(true, '¡Le ganaste al ñandú hasta la tapera! 🏆');
    else if (RACE.wi === P.length - 1 && dd < 3) endRace(false, '¡Ganó el ñandú! Cruzó el arroyo como si nada…');
    else if (RACE.t > 120 || dcar > da + 300) endRace(false, 'El ñandú se fue lejos. Otra vez será.');
    return;
  }
  const dx = RACE.fx - a.x,
    dz = RACE.fz - a.z,
    da = Math.hypot(dx, dz),
    dcar = Math.hypot(RACE.fx - car.x, RACE.fz - car.z);
  const spd = Math.min(14, 4 + RACE.t * 5);
  const hd = Math.atan2(-dx, -dz) + Math.sin(RACE.t * 1.6) * 0.55 * Math.min(1, da / 25);
  let df = hd - a.h;
  df = Math.atan2(Math.sin(df), Math.cos(df));
  a.h += df * Math.min(1, dt * 4);
  const nx = a.x - Math.sin(a.h) * spd * dt,
    nz = a.z - Math.cos(a.h) * spd * dt;
  if (H(nx, nz) > -0.4) {
    a.x = nx;
    a.z = nz;
  }
  a.phase += dt * spd * 3.2;
  a.legs.forEach((p, i) => {
    p.rotation.x = Math.sin(a.phase + (i % 2 ? 0 : Math.PI)) * 0.8;
  });
  a.y = H(a.x, a.z);
  a.g.position.set(a.x, a.y + Math.abs(Math.sin(a.phase)) * 0.08, a.z);
  a.g.rotation.y = a.h;
  $('#race').textContent = '🏁 Vos ' + Math.round(dcar) + ' m · Ñandú ' + Math.round(da) + ' m';
  if (dcar < 9) endRace(true, '¡Le ganaste al ñandú! 🏆');
  else if (da < 3) endRace(false, '¡Ganó el ñandú! Corre en zigzag a más de 50 km/h…');
  else if (RACE.t > 45 || dcar > da + 160) endRace(false, 'El ñandú se fue lejos. Otra vez será.');
}