// ===== VUELO DE GARZA Y ESPÁTULAS =====
function wadeSpotNear(cx, cz, rMin, rMax, sp) {
  for (let t = 0; t < 40; t++) {
    const a = rnd() * 6.28,
      r = rMin + rnd() * (rMax - rMin),
      x = cx + Math.cos(a) * r,
      z = cz + Math.sin(a) * r;
    if (validFor(sp, x, z)) return [x, z];
  }
  return null;
}
function startFly(a, goHome) {
  const sp = a.sp;
  let dest = null;
  if (sp.flier === 'loops') {
    const fx = riverX(55),
      side = Math.sign(a.x - fx) || 1;
    for (let t = 0; t < 40 && !dest; t++) {
      const z = 48 + rnd() * 14,
        x = fx - side * (3 + rnd() * 7);
      if (validFor(sp, x, z)) dest = [x, z];
    }
    if (!dest) dest = [a.x, a.z];
    a.fl = {
      type: 'loops',
      t: 0,
      x0: a.x,
      z0: a.z,
      y0: a.y,
      cx: fx,
      cz: 55,
      R: 14,
      th0: Math.atan2(a.z - 55, a.x - fx),
      dest
    };
  } else {
    dest = goHome ? a.home.slice() : wadeSpotNear(a.x, a.z, 22, 45, sp) || a.home.slice();
    const d = Math.hypot(dest[0] - a.x, dest[1] - a.z);
    a.fl = {type: 'hop', t: 0, x0: a.x, z0: a.z, y0: a.y, dest, dur: Math.max(3, d / 7)};
  }
  a.state = 'fly';
  a.returnT = undefined;
  a.goHome = goHome;
  (a.g.userData.wings || []).forEach(w => (w.visible = true));
  a.legs.forEach(p => (p.rotation.x = -1.25));
  const nk = a.g.userData.neck;
  if (nk) {
    nk[0].visible = false;
    nk[1].visible = true;
  }
}
function updateFly(a, dt, time) {
  const F = a.fl;
  F.t += dt;
  let x,
    z,
    y,
    done = false,
    roll = 0;
  const ease = u => u * u * (3 - 2 * u);
  if (F.type === 'hop') {
    const u = Math.min(1, F.t / F.dur);
    x = mix(F.x0, F.dest[0], ease(u));
    z = mix(F.z0, F.dest[1], ease(u));
    const yd = yFor(a.sp, F.dest[0], F.dest[1]);
    y = mix(F.y0, yd, u) + Math.sin(Math.PI * u) * 7;
    done = u >= 1;
  } else {
    const v = 10,
      tUp = 2,
      tLoop = (4 * Math.PI * F.R) / v,
      tDown = 3,
      th = F.th0 + (Math.max(0, F.t - tUp) * v) / F.R;
    const cx = F.cx + Math.cos(F.th0) * F.R,
      cz = F.cz + Math.sin(F.th0) * F.R;
    if (F.t < tUp) {
      const u = F.t / tUp;
      x = mix(F.x0, cx, ease(u));
      z = mix(F.z0, cz, ease(u));
      y = mix(F.y0, 8, u);
    } else if (F.t < tUp + tLoop) {
      x = F.cx + Math.cos(th) * F.R;
      z = F.cz + Math.sin(th) * F.R;
      y = 8 + Math.sin(F.t * 0.8) * 0.6;
      roll = -0.35;
    } else {
      const u = Math.min(1, (F.t - tUp - tLoop) / tDown),
        ex = F.cx + Math.cos(F.th0) * F.R,
        ez = F.cz + Math.sin(F.th0) * F.R;
      x = mix(ex, F.dest[0], ease(u));
      z = mix(ez, F.dest[1], ease(u));
      y = mix(8, yFor(a.sp, F.dest[0], F.dest[1]), ease(u));
      done = u >= 1;
    }
  }
  const dx = x - a.x,
    dz = z - a.z;
  if (Math.hypot(dx, dz) > 1e-4) {
    const hd = Math.atan2(-dx, -dz);
    let df = hd - a.h;
    df = Math.atan2(Math.sin(df), Math.cos(df));
    a.h += df * Math.min(1, dt * 6);
  }
  a.x = x;
  a.z = z;
  a.y = y;
  a.g.position.set(x, y, z);
  a.g.rotation.set(0, a.h, roll, 'YXZ');
  const fr = a.sp.flier === 'loops' ? 6 : 9;
  (a.g.userData.wings || []).forEach(w => {
    const s = Math.sign(w.position.x);
    w.rotation.z = s * Math.sin(time * fr + a.phase) * 0.55;
  });
  if (done) {
    a.state = 'idle';
    a.t = 2 + rnd() * 3;
    a.g.rotation.set(0, a.h, 0);
    (a.g.userData.wings || []).forEach(w => (w.visible = false));
    a.legs.forEach(p => (p.rotation.x = 0));
    const nk = a.g.userData.neck;
    if (nk) {
      nk[0].visible = true;
      nk[1].visible = false;
    }
    if (a.sp.flier === 'loops') {
      a.home = [a.x, a.z];
    } else if (!a.goHome) a.returnT = 25 + rnd() * 20;
  }
}