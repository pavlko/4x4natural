// ===== FAUNA DE LA COSTA: ostrero, gaviotín, tucu-tucu, lobo fino, ballena franca, tortuga verde =====
const SHZ = {};
function shoreZ(x) {
  const k = Math.round(x * 2);
  if (SHZ[k] !== undefined) return SHZ[k];
  const c = COASTZ(x);
  let r = c;
  for (let u = -10; u < 8; u += 0.2) {
    if (H(x, c + u) < -0.08) {
      r = c + u;
      break;
    }
  }
  return (SHZ[k] = r);
}
function pDist(a) {
  const P = playerXZ();
  return Math.hypot(P[0] - a.x, P[1] - a.z);
}
function coastCall(a, d) {
  try {
    if (AC && !muted && CALL_R[a.sp.id] && d < CALL_R[a.sp.id]) playCall(a, d);
  } catch (e) {}
}
function splash(x, z, n, s) {
  for (let i = 0; i < n; i++)
    emit(
      x + (Math.random() - 0.5) * s,
      0.05,
      z + (Math.random() - 0.5) * s,
      (Math.random() - 0.5) * 2 * s,
      2 + Math.random() * 3 * s,
      (Math.random() - 0.5) * 2 * s,
      [0.9, 0.95, 0.97],
      1 + Math.random() * 0.6,
      9
    );
}
BUILD.ostrero = g => {
  const b = birdMesh({
    body: 0x26221f,
    head: 0x111111,
    throat: 0x111111,
    belly: 0xf7f6f2,
    beak: 0xe8642a,
    longBeak: 1,
    wing: 0x26221f,
    tip: 0xf7f6f2,
    tail: 0x1c1916,
    len: 0.3,
    eye: 1.2
  });
  const leg = M(0xe3a3a0, 0.7);
  b.children.filter(c => c.geometry === CYL && c.position.y < 0.15).forEach(c => (c.material = leg));
  for (const s of [-1, 1]) part(SPH, M(0xf2d21a, 0.4), s * 0.05, 0.39, -0.146, 0.02, 0.02, 0.012, b);
  b.userData.wingsAll.forEach(w => {
    w.scale.x = 0.35;
    w.rotation.z = Math.sign(w.position.x) * 1.25;
  });
  g.add(b);
  g.userData.body = b;
  g.userData.wingsAll = b.userData.wingsAll;
};
BUILD.gaviotin = g => {
  const b = birdMesh({
    body: 0xe6e9ec,
    head: 0xf6f6f4,
    belly: 0xf8f8f6,
    beak: 0xd8322a,
    longBeak: 1,
    wing: 0xd0d5da,
    tip: 0x6c7176,
    tail: 0xf2f2f2,
    len: 0.28
  });
  part(SPH, M(0x111111, 0.6), 0, 0.37, -0.12, 0.068, 0.05, 0.075, b);
  for (const s of [-1, 1]) {
    const t = part(BOX, M(0xf2f2f2, 0.7), s * 0.035, 0.24, 0.32, 0.025, 0.008, 0.2, b);
    t.rotation.y = s * 0.25;
  }
  b.userData.wingsAll.forEach(w => {
    w.children.forEach(c => {
      c.scale.x *= 1.45;
      c.position.x *= 1.45;
    });
  });
  g.add(b);
  g.userData.body = b;
  g.userData.wingsAll = b.userData.wingsAll;
};
BUILD.tucu = g => {
  const f = M(0x8a6a48, 0.9),
    d = M(0x6a5038, 0.9);
  const hd = new THREE.Group();
  g.add(hd);
  g.userData.head = hd;
  part(SPH, f, 0, 0.02, 0.02, 0.075, 0.085, 0.1, hd);
  part(SPH, f, 0, 0.1, -0.05, 0.07, 0.06, 0.075, hd);
  part(SPH, d, 0, 0.09, -0.12, 0.035, 0.03, 0.03, hd);
  part(BOX, M(0xe8892a, 0.4), 0, 0.06, -0.125, 0.022, 0.03, 0.008, hd);
  for (const s of [-1, 1]) {
    part(SPH, M(0x111111, 0.3), s * 0.04, 0.13, -0.09, 0.011, 0.011, 0.009, hd);
    part(SPH, d, s * 0.05, 0.15, -0.03, 0.014, 0.01, 0.01, hd);
    part(SPH, M(0xc8b498, 0.9), s * 0.06, 0.09, -0.02, 0.012, 0.03, 0.02, hd);
  }
};
BUILD.lobofino = g => {
  g.scale.setScalar(1.25);
  const f = M(0x3a2e24, 0.6),
    ch = M(0x5e4c3a, 0.7),
    k = M(0x1a1410, 0.5);
  part(SPH, f, 0, 0.28, 0.15, 0.32, 0.26, 0.7, g);
  part(SPH, ch, 0, 0.36, -0.32, 0.25, 0.3, 0.3, g);
  const hd = new THREE.Group();
  hd.position.set(0, 0.62, -0.52);
  g.add(hd);
  g.userData.head = hd;
  part(SPH, f, 0, 0, 0, 0.15, 0.15, 0.17, hd);
  part(SPH, f, 0, -0.03, -0.17, 0.07, 0.065, 0.1, hd);
  part(SPH, k, 0, -0.01, -0.27, 0.025, 0.02, 0.015, hd);
  for (const s of [-1, 1]) {
    part(SPH, k, s * 0.075, 0.05, -0.1, 0.022, 0.022, 0.018, hd);
    part(CONE, f, s * 0.1, 0.09, 0.02, 0.018, 0.05, 0.012, hd);
    for (let i = 0; i < 3; i++) {
      const w = part(BOX, M(0xd8d0c0, 0.6), s * (0.05 + i * 0.012), -0.04, -0.22, 0.09, 0.002, 0.002, hd);
      w.rotation.y = s * (0.3 + i * 0.15);
    }
  }
  for (const s of [-1, 1]) {
    const fl = part(BOX, f, s * 0.3, 0.06, -0.3, 0.14, 0.03, 0.3, g);
    fl.rotation.set(0, s * 0.5, s * 0.25);
    const rf = part(BOX, f, s * 0.12, 0.05, 0.82, 0.1, 0.025, 0.28, g);
    rf.rotation.y = s * 0.5;
  }
};
BUILD.ballena = g => {
  const f = M(0x1c1f24, 0.55),
    wt = M(0xe8e2d2, 0.8);
  const bd = new THREE.Group();
  g.add(bd);
  g.userData.bd = bd;
  part(SPH, f, 0, 0, 0, 1.7, 1.4, 6.6, bd);
  part(SPH, f, 0, 0.2, -4.6, 1.4, 1.2, 2.4, bd);
  part(SPH, M(0x2a2c30, 0.6), 0, -0.6, -4.4, 1.45, 0.7, 2.2, bd);
  for (let i = 0; i < 9; i++)
    part(
      SPH,
      wt,
      (Math.random() - 0.5) * 1.1,
      1.15 + Math.random() * 0.2,
      -5.2 - Math.random() * 1.4,
      0.15 + Math.random() * 0.15,
      0.08,
      0.15 + Math.random() * 0.15,
      bd
    );
  for (const s of [-1, 1]) {
    const p = part(BOX, f, s * 1.9, -0.6, -2.5, 1.6, 0.15, 0.9, bd);
    p.rotation.set(0, s * 0.4, s * 0.35);
  }
  const tl = new THREE.Group();
  tl.position.set(0, 0, 6.2);
  bd.add(tl);
  part(SPH, f, 0, 0, 0, 0.55, 0.45, 1.4, tl);
  for (const s of [-1, 1]) {
    const fk = part(BOX, f, s * 1.6, 0, 1.2, 3.2, 0.12, 1.2, tl);
    fk.rotation.y = -s * 0.35;
  }
  g.userData.tail = tl;
};
BUILD.tortugav = g => {
  const f = M(0x5c6a44, 0.6),
    sh = M(0x4a5536, 0.6);
  part(SPH, sh, 0, -0.18, 0.25, 0.42, 0.16, 0.5, g);
  for (const s of [-1, 1]) {
    const p = part(SPH, f, s * 0.55, -0.24, 0, 0.3, 0.04, 0.11, g);
    p.rotation.y = -s * 0.45;
  }
  part(SPH, f, 0, 0.02, -0.22, 0.1, 0.09, 0.13, g);
  part(SPH, f, 0, -0.06, -0.12, 0.07, 0.06, 0.1, g);
  for (const s of [-1, 1]) part(SPH, M(0x111111, 0.3), s * 0.06, 0.05, -0.28, 0.015, 0.015, 0.012, g);
};
// ---- comportamientos
SPUPD.ostrero = (a, dt, time, dc) => {
  const b = a.g.userData.body,
    dp = pDist(a);
  if (a.fl) {
    const F = a.fl;
    F.t += dt;
    const u = Math.min(1, F.t / F.dur);
    a.x = mix(F.fx, F.tx, u);
    a.z = shoreZ(a.x) - 0.6;
    a.y = Math.max(H(a.x, a.z), -0.05) + Math.sin(u * Math.PI) * 3.2 + (u < 1 ? 0.3 : 0);
    a.h = F.tx > F.fx ? -Math.PI / 2 : Math.PI / 2;
    a.g.position.set(a.x, a.y, a.z);
    a.g.rotation.y = a.h;
    flapW(a, time, u < 0.97);
    if (u >= 1) {
      a.fl = null;
      a.state = 'idle';
      a.t = 3;
      flapW(a, time, false);
    }
    return;
  }
  if (dp < 11 || (dc < 20 && Math.abs(car.v) > 3)) {
    const away = Math.sign(a.x - playerXZ()[0]) || 1;
    let tx = a.x + away * (35 + Math.random() * 20);
    if (tx > a.R[1] || tx < a.R[0]) tx = a.x - away * (35 + Math.random() * 20);
    tx = Math.max(a.R[0], Math.min(a.R[1], tx));
    a.fl = {fx: a.x, tx, t: 0, dur: Math.abs(tx - a.x) / 9 + 0.8};
    a.state = 'fly';
    coastCall(a, dp);
    return;
  }
  a.t -= dt;
  if (a.state === 'walk') {
    const dx = a.tx - a.x,
      st = Math.sign(dx) * Math.min(Math.abs(dx), 0.28 * dt);
    a.x += st;
    a.h = dx > 0 ? -Math.PI / 2 : Math.PI / 2;
    if (Math.abs(dx) < 0.1) {
      a.state = 'idle';
      a.t = 3 + Math.random() * 5;
    }
  } else if (a.t <= 0) {
    a.tx = Math.max(a.R[0], Math.min(a.R[1], a.x + (Math.random() < 0.5 ? -1 : 1) * (2 + Math.random() * 5)));
    a.state = 'walk';
  }
  const wv = Math.sin(time * 0.25 + a.phase) * 0.45;
  a.z = shoreZ(a.x) - 0.7 + wv;
  a.y = Math.max(H(a.x, a.z), -0.06);
  a.g.position.set(a.x, a.y, a.z);
  a.g.rotation.y = a.h;
  if (b) b.rotation.x = a.state === 'idle' ? Math.max(0, Math.sin(time * 2.2 + a.phase)) * 0.5 : 0;
};
SPUPD.gaviotin = (a, dt, time, dc) => {
  const b = a.g.userData.body,
    W = a.g.userData.wingsAll || [];
  a.m = a.m || 'cruise';
  a.t = (a.t || 0) - dt;
  const ws = (sp, amp) =>
    W.forEach((w, i) => {
      w.scale.x = 1;
      w.rotation.z = (Math.sign(w.position.x) || 1) * Math.sin(time * sp + i) * amp;
    });
  if (a.m === 'cruise') {
    a.x += a.dir * 4.5 * dt;
    if (a.x > a.R[1]) a.dir = -1;
    if (a.x < a.R[0]) a.dir = 1;
    a.zo = (a.zo || 14) + Math.sin(time * 0.3 + a.phase) * dt * 2;
    a.zo = Math.max(5, Math.min(16, a.zo));
    a.z = COASTZ(a.x) + a.zo;
    a.y += (5.5 + Math.sin(time * 0.8 + a.phase) * 1 - a.y) * Math.min(1, dt * 2);
    a.h = a.dir > 0 ? -Math.PI / 2 : Math.PI / 2;
    ws(7, 0.6);
    if (b) b.rotation.x = 0;
    if (a.t <= 0) {
      a.m = 'hover';
      a.t = 1.8 + Math.random() * 2.2;
    }
  } else if (a.m === 'hover') {
    ws(20, 0.75);
    if (b) b.rotation.x = -0.45;
    a.y += Math.sin(time * 6) * 0.01;
    if (a.t <= 0) {
      if (Math.random() < 0.7) {
        a.m = 'dive';
        a.t = 0.55;
        a.y0 = a.y;
      } else {
        a.m = 'cruise';
        a.t = 4 + Math.random() * 6;
      }
    }
  } else if (a.m === 'dive') {
    const u = 1 - a.t / 0.55;
    a.y = mix(a.y0, -0.05, u * u);
    if (b) b.rotation.x = -1.35;
    W.forEach(w => {
      w.scale.x = 0.4;
      w.rotation.z = Math.sign(w.position.x) * 1.2;
    });
    if (a.t <= 0) {
      splash(a.x, a.z, 14, 0.6);
      a.m = 'under';
      a.t = 0.6;
      a.g.visible = false;
    }
  } else if (a.m === 'under') {
    if (a.t <= 0) {
      a.g.visible = true;
      a.m = 'rise';
      a.t = 1.6;
    }
  } else if (a.m === 'rise') {
    a.y += (5.5 - a.y) * Math.min(1, dt * 1.6);
    ws(12, 0.75);
    if (b) b.rotation.x = 0.35;
    a.x += a.dir * 3 * dt;
    if (a.t <= 0) {
      a.m = 'cruise';
      a.t = 5 + Math.random() * 7;
    }
  }
  a.state = a.m === 'under' ? 'idle' : 'fly';
  a.g.position.set(a.x, a.y, a.z);
  a.g.rotation.set(0, a.h, a.m === 'cruise' ? -a.dir * 0.15 : 0, 'YXZ');
};
SPUPD.tucu = (a, dt, time, dc) => {
  const dp = pDist(a);
  a.t = (a.t || 3) - dt;
  const hd = a.g.userData.head;
  if (a.up) {
    a.u = Math.min(1, (a.u || 0) + dt * 2.5);
    if (dp < 7 || a.t <= 0) {
      a.up = false;
      a.t = 6 + Math.random() * 9;
    }
  } else {
    a.u = Math.max(0, (a.u || 0) - dt * 5);
    if (a.t <= 0 && dp > 8) {
      a.up = true;
      a.t = 3 + Math.random() * 3;
      const m = a.mounds[Math.floor(Math.random() * a.mounds.length)];
      a.x = m[0];
      a.z = m[1];
      a.h = Math.atan2(-(playerXZ()[0] - a.x), -(playerXZ()[1] - a.z)) + (Math.random() - 0.5);
      for (let i = 0; i < 6; i++)
        emit(
          a.x,
          H(a.x, a.z) + 0.1,
          a.z,
          (Math.random() - 0.5) * 0.8,
          0.6 + Math.random(),
          (Math.random() - 0.5) * 0.8,
          [0.85, 0.78, 0.6],
          0.8,
          6
        );
    }
  }
  a.g.visible = a.u > 0.02;
  a.y = H(a.x, a.z) + 0.08 - 0.32 * (1 - a.u);
  a.g.position.set(a.x, a.y, a.z);
  a.g.rotation.y = a.h;
  if (hd) hd.rotation.y = Math.sin(time * 1.7 + a.phase) * 0.5 * a.u;
  a.ct = (a.ct === undefined ? 2 + Math.random() * 4 : a.ct) - dt;
  if (a.ct <= 0) {
    a.ct = 7 + Math.random() * 7;
    if (dp < CALL_R.tucu) coastCall(a, dp);
  }
};
SPUPD.lobofino = (a, dt, time, dc) => {
  const dp = pDist(a),
    hd = a.g.userData.head;
  if (a.m === 'gone') {
    a.t -= dt;
    if (a.t <= 0 && dp > 30) {
      a.m = 'rest';
      a.x = a.rock[0];
      a.z = a.rock[1];
      a.g.visible = true;
    }
    return;
  }
  if (a.m === 'slide') {
    a.t += dt;
    const u = Math.min(1, a.t / 1.4);
    a.x = mix(a.rock[0], a.sea[0], u);
    a.z = mix(a.rock[1], a.sea[1], u);
    a.y = mix(a.ry !== undefined ? a.ry : H(a.rock[0], a.rock[1]), -0.6, u * u);
    a.g.position.set(a.x, a.y, a.z);
    a.g.rotation.set(u * 0.5, a.h, 0, 'YXZ');
    if (u >= 1) {
      splash(a.x, a.z, 22, 1);
      a.m = 'gone';
      a.t = 25 + Math.random() * 15;
      a.g.visible = false;
      a.g.rotation.set(0, a.h, 0);
    }
    return;
  }
  if (dp < 9 || (dp < 16 && WALK.on && WALK.goto)) {
    a.m = 'slide';
    a.t = 0;
    a.h = Math.atan2(-(a.sea[0] - a.rock[0]), -(a.sea[1] - a.rock[1]));
    coastCall(a, dp);
    return;
  }
  a.y = (a.ry !== undefined ? a.ry : H(a.x, a.z)) - 0.03;
  a.g.position.set(a.x, a.y, a.z);
  a.g.rotation.set(0, a.h, 0);
  if (hd) {
    a.ht = (a.ht || 0) - dt;
    if (a.ht <= 0) {
      a.hu = !a.hu;
      a.ht = a.hu ? 3 + Math.random() * 4 : 5 + Math.random() * 8;
    }
    hd.rotation.x += ((a.hu ? -0.5 : 0.35) - hd.rotation.x) * Math.min(1, dt * 2);
    hd.rotation.y = Math.sin(time * 0.4 + a.phase) * 0.6 * (a.hu ? 1 : 0.3);
  }
};
const _wv = new THREE.Vector3();
function bigSplash(a, x, z, k) {
  const n = Math.round(160 * k);
  for (let i = 0; i < n; i++) {
    const an = Math.random() * 6.28,
      r = Math.random() * 3 * k,
      sp = 2 + Math.random() * 4;
    emit(
      x + Math.cos(an) * r,
      0.1,
      z + Math.sin(an) * r * 1.8,
      Math.cos(an) * sp * 0.6,
      4 + Math.random() * 9 * k,
      Math.sin(an) * sp * 0.9,
      [0.93, 0.96, 0.98],
      1.4 + Math.random() * 1.2,
      9
    );
  }
  if (a.ring) {
    a.ring.position.set(x, -0.02, z);
    a.ring.userData.t = 0;
    a.ring.userData.k = k;
    a.ring.visible = true;
  }
  if (a.crown) {
    a.crown.position.set(x, 0, z);
    a.crown.userData.t = 0;
    a.crown.userData.k = k;
    a.crown.visible = true;
  }
}
SPUPD.ballena = (a, dt, time, dc) => {
  const g = a.g,
    tl = g.userData.tail;
  a.t = (a.t === undefined ? 4 : a.t) - dt;
  a.cx = (a.cx === undefined ? a.x : a.cx) + a.dir * 0.9 * dt;
  if (a.cx > a.R[1]) a.dir = -1;
  if (a.cx < a.R[0]) a.dir = 1;
  const cz = a.home[1] + Math.sin(time * 0.03 + a.phase) * 8;
  a.h = a.dir > 0 ? -Math.PI / 2 : Math.PI / 2;
  const set = (y, p, r) => {
    g.position.set(a.cx, y, cz);
    g.rotation.set(p, a.h, r || 0, 'YXZ');
    g.updateMatrixWorld(true);
  };
  let tx = a.cx,
    ty = 0.3,
    tz = cz;
  if (a.m === 'blow') {
    const u = 1 - a.t / a.D;
    set(mix(-2.6, -1.1, Math.sin(Math.PI * u)), 0);
    if (tl) tl.rotation.x = Math.sin(time * 1.2) * 0.15;
    if (u > 0.25 && u < 0.42) {
      const fx = a.cx - Math.sin(a.h) * 3.7,
        fz = cz - Math.cos(a.h) * 3.7;
      for (let i = 0; i < 4; i++) {
        const s = i % 2 ? 1 : -1;
        emit(
          fx + s * 0.12,
          0.35,
          fz,
          s * (0.18 + Math.random() * 0.25) * Math.cos(a.h),
          6 + Math.random() * 3.5,
          s * (0.18 + Math.random() * 0.25) * -Math.sin(a.h) + (Math.random() - 0.5) * 0.15,
          [0.95, 0.97, 1],
          1.4 + Math.random() * 0.7,
          3.2
        );
      }
      if (!a.sp1) {
        a.sp1 = 1;
        coastCall(a, pDist(a));
      }
    }
  } else if (a.m === 'fluke') {
    const u = 1 - a.t / a.D;
    set(mix(-1.4, -7.5, u), -mix(0.15, 1.3, Math.min(1, u * 1.7)));
    if (tl) {
      tl.rotation.x = -0.3;
      tl.getWorldPosition(_wv);
      tx = _wv.x;
      ty = Math.max(0.2, _wv.y);
      tz = _wv.z;
    }
    if (u > 0.9 && !a.sp1) {
      a.sp1 = 1;
      splash(tx, tz, 25, 1.2);
    }
  } else if (a.m === 'breach') {
    const u = 1 - a.t / a.D,
      yy = -7 + 44 * u * (1 - u);
    set(yy, mix(1.25, -0.4, u), u * 1.6);
    ty = Math.max(0.3, yy);
    if (u < 0.5 && yy > -1 && !a.sp2) {
      a.sp2 = 1;
      bigSplash(a, a.cx, cz, 0.6);
    }
    if (u > 0.5 && yy < 1.5 && !a.sp1) {
      a.sp1 = 1;
      bigSplash(a, a.cx, cz, 1);
      coastCall(a, pDist(a));
    }
  }
  if (a.t <= 0) {
    if (a.m && a.m !== 'under') {
      a.m = 'under';
      a.t = 10 + Math.random() * 16;
      g.visible = false;
    } else {
      const r = Math.random();
      a.m = r < 0.55 ? 'blow' : r < 0.85 ? 'fluke' : 'breach';
      a.D = a.t = a.m === 'blow' ? 6 : a.m === 'fluke' ? 7 : 3.6;
      a.sp1 = 0;
      a.sp2 = 0;
      g.visible = true;
    }
  }
  if (a.crown && a.crown.visible) {
    const C = a.crown,
      T = (C.userData.t += dt),
      k = C.userData.k,
      hh = Math.max(0.01, Math.min(1, T * 2.5) * 5 * k * (1 - Math.max(0, T - 0.7) * 0.6));
    C.scale.set((1 + T * 0.8) * k, 1, (1 + T * 0.8) * k * 1.5);
    C.position.y = -0.1;
    C.children.forEach(j => {
      j.scale.y = hh * j.userData.h;
      j.material.opacity = Math.max(0, 0.5 * (1 - T / 1.8));
    });
    if (T > 1.8) C.visible = false;
  }
  if (a.spout) {
    const on = a.m === 'blow' && g.visible;
    const u = on ? 1 - a.t / a.D : 0,
      v = on ? (u < 0.25 ? 0 : u < 0.35 ? (u - 0.25) / 0.1 : Math.max(0, 1 - (u - 0.35) / 0.3)) : 0;
    a.spout.visible = v > 0.01;
    if (v > 0.01) {
      a.spout.scale.set(1 + v * 0.6, 4.5 * Math.min(1, (u - 0.25) / 0.08), 1 + v * 0.6);
      a.spout.children.forEach(c => (c.material.opacity = 0.55 * v));
    }
  }
  if (a.ring && a.ring.visible) {
    const R = a.ring,
      T = (R.userData.t += dt);
    R.scale.setScalar(2 + T * 3.2 * R.userData.k);
    R.material.opacity = Math.max(0, 0.75 - T * 0.28);
    if (T > 2.7) R.visible = false;
  }
  a.x = tx;
  a.z = tz;
  a.y = g.visible ? ty - a.sp.size * 0.45 : -50;
};
SPUPD.tortugav = (a, dt, time, dc) => {
  if (DIVE.on) {
    a.g.visible = false;
    a.u = 0;
    a.up = false;
    return;
  }
  a.t = (a.t === undefined ? 5 : a.t) - dt;
  if (a.up) {
    a.u = Math.min(1, (a.u || 0) + dt * 0.45);
    if (a.t <= 0) {
      a.up = false;
      a.t = 14 + Math.random() * 14;
    }
  } else {
    a.u = Math.max(0, (a.u || 0) - dt * 0.4);
    if (a.t <= 0 && a.u <= 0) {
      a.up = true;
      a.t = 4 + Math.random() * 2;
      const an = Math.random() * 6.28,
        r = Math.random() * a.R;
      a.x = a.home[0] + Math.cos(an) * r;
      a.z = a.home[1] + Math.sin(an) * r * 0.6;
      a.h = Math.random() * 6.28;
      const dp = pDist(a);
      setTimeout(() => coastCall(a, dp), 400);
    }
  }
  const fl = Math.max(H(a.x, a.z) + 0.3, -2.2);
  a.g.visible = a.u > 0.01;
  a.y = mix(fl, -0.02, a.u);
  a.g.position.set(a.x, a.y, a.z);
  a.g.rotation.set(a.up ? -0.15 - (1 - a.u) * 0.5 : -0.15 + (1 - a.u) * 0.6, a.h, 0, 'YXZ');
};
// ---- espuma de las olas en la orilla (de la rama playa)
{
  const mk = (x0, x1, w) => {
    const P = [],
      I = [];
    let i = 0;
    for (let x = x0; x <= x1; x += 3) {
      const zz = shoreZ(x) + 0.4;
      P.push(x, 0, zz - w * 0.3, x, 0, zz + w);
      if (i) {
        const b = i * 2;
        I.push(b - 2, b - 1, b, b - 1, b + 1, b);
      }
      i++;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
    g.setIndex(I);
    return g;
  };
  const SURF = [],
    mat = () =>
      new THREE.MeshBasicMaterial({
        color: 0xf4f7f2,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
        side: THREE.DoubleSide,
        fog: true
      });
  for (const [x0, x1, amp, op] of [
    [PUNTA.x + 24, HALF, 1, 1],
    [-HALF, PUNTA.x - 24, 0.45, 0.55]
  ]) {
    for (let k = 0; k < 2; k++) {
      const m = new THREE.Mesh(mk(x0, x1, k ? 0.8 : 1.3), mat());
      m.position.y = k ? -0.035 : -0.03;
      m.renderOrder = 3;
      scene.add(m);
      SURF.push({m, k, amp, op});
    }
  }
  DECO_UPS.push(t => {
    SURF.forEach(({m, k, amp, op}, i) => {
      const ph = t * 0.55 + k * 2.2 + i * 0.7;
      m.position.z = (1.2 + Math.sin(ph) * 1.6 + k * 1.5) * amp;
      m.material.opacity = (0.15 + 0.4 * Math.max(0, Math.sin(ph + 1.2))) * op;
    });
  });
}
// ---- dónde viven
{
  const S = id => SPECIES.find(s => s.id === id);
  [
    [150, 128, 230],
    [205, 150, 265],
    [-20, -55, 25]
  ].forEach(([x, x0, x1]) => {
    const a = spawn(S('ostrero'), x, shoreZ(x) - 0.7);
    a.R = [x0, x1];
    a.home = [x, a.z];
  });
  [
    [30, -60, 100],
    [180, 125, 270]
  ].forEach(([x, x0, x1], i) => {
    const a = spawn(S('gaviotin'), x, COASTZ(x) + 14);
    a.R = [x0, x1];
    a.dir = i ? -1 : 1;
    a.y = 7;
  });
  {
    const ms = [];
    for (let t = 0; t < 3000 && ms.length < 5; t++) {
      const x = 135 + rnd() * 120,
        z = COASTZ(x) - 20 - rnd() * 9,
        h = H(x, z);
      if (h < 1 || slopeAt(x, z) > 0.35 || ms.some(m => Math.hypot(m[0] - x, m[1] - z) < 4)) continue;
      if (ms.length && Math.hypot(ms[0][0] - x, ms[0][1] - z) > 22) continue;
      ms.push([x, z]);
    }
    const mm = M(0xcdb98e, 0.95);
    ms.forEach(m => {
      const c = part(CONE, mm, m[0], H(m[0], m[1]) + 0.06, m[1], 0.38, 0.16, 0.38);
      c.receiveShadow = true;
      scene.add(c);
      const ho = part(CYL, M(0x3a3024, 0.9), m[0], H(m[0], m[1]) + 0.14, m[1], 0.07, 0.01, 0.07);
      scene.add(ho);
    });
    if (ms.length) {
      const a = spawn(S('tucu'), ms[0][0], ms[0][1]);
      a.mounds = ms;
      a.g.visible = false;
    }
  }
  {
    const rk = [];
    const cand = PROCKS.filter(r => r[3] > 1.1 && r[0] > PUNTA.x - 4 && r[1] > COASTZ(r[0]) + 2)
      .map(r => {
        let sea = null;
        for (let k = 0; k < 16 && !sea; k++) {
          const an = (k / 16) * 6.28;
          for (let d = r[3]; d < r[3] + 4; d += 0.5) {
            const sx = r[0] + Math.cos(an) * d,
              sz = r[1] + Math.sin(an) * d;
            if (H(sx, sz) < -0.7) {
              sea = [sx, sz];
              break;
            }
          }
        }
        return sea ? [r[0], r[1], sea, r[2]] : null;
      })
      .filter(Boolean)
      .sort((a, b) => b[0] - PUNTA.x - (a[0] - PUNTA.x));
    const rc = new THREE.Raycaster(),
      dn = new THREE.Vector3(0, -1, 0),
      ro = new THREE.Vector3();
    if (PROCKM.m) PROCKM.m.updateMatrixWorld(true);
    let NEAR = [];
    const m4 = new THREE.Matrix4(),
      bm = new THREE.MeshBasicMaterial();
    const nearRocks = (x, z) => {
      NEAR = [];
      if (!PROCKM.m) return;
      PROCKS.forEach((r, i) => {
        if (Math.hypot(r[0] - x, r[1] - z) < r[3] * 1.6 + 3) {
          const m = new THREE.Mesh(PROCKM.m.geometry, bm);
          PROCKM.m.getMatrixAt(i, m4);
          m.matrixAutoUpdate = false;
          m.matrix.copy(m4);
          m.matrixWorld.copy(m4);
          NEAR.push(m);
        }
      });
    };
    const topAt = (x, z) => {
      let y = H(x, z);
      if (NEAR.length) {
        rc.set(ro.set(x, 30, z), dn);
        const hit = rc.intersectObjects(NEAR, false);
        if (hit.length) y = Math.max(y, hit[0].point.y);
      }
      return y;
    };
    // busca en lo alto de cada roca un lugar parejo donde quepa el cuerpo entero
    const fit = (x, z, sea) => {
      const h = Math.atan2(-(sea[0] - x), -(sea[1] - z)),
        fx = -Math.sin(h),
        fz = -Math.cos(h),
        lx = -fz,
        lz = fx;
      let mn = 1e9,
        mx = -1e9;
      for (const f of [-0.95, -0.5, 0, 0.5, 0.95])
        for (const l of [-0.32, 0, 0.32]) {
          const y = topAt(x + fx * f + lx * l, z + fz * f + lz * l);
          mn = Math.min(mn, y);
          mx = Math.max(mx, y);
        }
      return {x, z, h, y: mx, d: mx - mn};
    };
    const all = [];
    for (const c of cand.slice(0, 10)) {
      let best = null;
      nearRocks(c[0], c[1]);
      for (let ox = -1.5; ox <= 1.5; ox += 0.5)
        for (let oz = -1.5; oz <= 1.5; oz += 0.5) {
          const f = fit(c[0] + ox, c[1] + oz, c[2]);
          if (f.y < 0.4) continue;
          if (!best || f.d < best.d - 0.02 || (Math.abs(f.d - best.d) < 0.02 && f.y > best.y)) best = f;
        }
      if (best) all.push(Object.assign(best, {sea: c[2]}));
    }
    for (const f of all.filter(f => f.d < 0.35).concat(all.slice().sort((p, q) => p.d - q.d))) {
      if (rk.length >= 2) break;
      if (rk.some(r => Math.hypot(r.x - f.x, r.z - f.z) < 5)) continue;
      rk.push(f);
    }
    rk.forEach(r => {
      const a = spawn(S('lobofino'), r.x, r.z);
      a.rock = [r.x, r.z];
      a.sea = r.sea;
      a.ry = r.y;
      a.m = 'rest';
      a.h = r.h;
    });
  }
  {
    renderer.localClippingEnabled = true;
    const WCLIP = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0.04);
    const a = spawn(S('ballena'), 90, COASTZ(90) + 85);
    a.g.traverse(o => {
      if (o.material) {
        o.material = o.material.clone();
        o.material.clippingPlanes = [WCLIP];
      }
    });
    a.cx = 90;
    a.ring = new THREE.Mesh(
      new THREE.RingGeometry(0.55, 1, 28),
      new THREE.MeshBasicMaterial({
        color: 0xf4f8f6,
        transparent: true,
        opacity: 0.7,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    );
    a.ring.rotation.x = -Math.PI / 2;
    a.ring.scale.set(1, 1.8, 1);
    a.ring.visible = false;
    scene.add(a.ring);
    {
      const wm = new THREE.MeshBasicMaterial({
        color: 0xf6f9fa,
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
        side: THREE.DoubleSide
      });
      a.crown = new THREE.Group();
      {
        const jg = new THREE.ConeGeometry(0.55, 1, 7, 1, true);
        jg.translate(0, 0.5, 0);
        for (let i = 0; i < 14; i++) {
          const an = (i / 14) * 6.28 + Math.random() * 0.3,
            j = new THREE.Mesh(jg, wm.clone());
          j.position.set(Math.cos(an) * 1.2, 0, Math.sin(an) * 1.2);
          j.rotation.set(Math.sin(an) * 0.45, 0, -Math.cos(an) * 0.45);
          j.userData.h = 0.6 + Math.random() * 0.7;
          a.crown.add(j);
        }
        const mid = new THREE.Mesh(jg, wm.clone());
        mid.userData.h = 1.3;
        mid.scale.x = mid.scale.z = 1.6;
        a.crown.add(mid);
      }
      a.crown.visible = false;
      scene.add(a.crown);
      const sg = new THREE.Group(),
        cg = new THREE.ConeGeometry(0.5, 1, 10, 1, true);
      cg.rotateX(Math.PI);
      cg.translate(0, 0.5, 0);
      for (const sd of [-1, 1]) {
        const c = new THREE.Mesh(cg, wm.clone());
        c.rotation.z = sd * 0.32;
        sg.add(c);
      }
      sg.position.set(0, 0.9, -3.7);
      sg.visible = false;
      a.g.add(sg);
      a.spout = sg;
    }
    a.R = [-30, 230];
    a.dir = 1;
    a.g.visible = false;
    a.m = 'under';
  }
  {
    const a = spawn(S('tortugav'), PUNTA.x + 40, COASTZ(PUNTA.x + 40) + 22);
    a.R = 16;
    a.g.visible = false;
  }
}
