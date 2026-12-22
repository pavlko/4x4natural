// ===== FÍSICA DE LA CAMIONETA =====
function updateCar(dt, time) {
  let tin = 0,
    st = 0;
  if (!photo && !bookOpen && !mapOpen) {
    tin = (k('KeyW') || k('ArrowUp') ? 1 : T.up ? T.thrA || 1 : 0) - (k('KeyS') || k('ArrowDown') || T.down ? 1 : 0);
    st = Math.max(
      -1,
      Math.min(
        1,
        (k('KeyA') || k('ArrowLeft') || T.left ? 1 : 0) -
          (k('KeyD') || k('ArrowRight') || T.right ? 1 : 0) +
          (T.steerA || 0)
      )
    );
  }
  // acelerador progresivo: apretar sube de a poco, soltar corta rápido
  const growing =
    tin !== 0 && (car.thr === 0 || Math.sign(tin) === Math.sign(car.thr)) && Math.abs(tin) > Math.abs(car.thr);
  const rate = growing ? 1.7 : 7;
  car.thr += Math.max(-rate * dt, Math.min(rate * dt, tin - car.thr));
  const thr = car.thr;
  car.steer += (st - car.steer) * Math.min(1, dt * 5);
  const fx = -Math.sin(car.h),
    fz = -Math.cos(car.h);
  const DX = DEVX(),
    h0 = H(car.x, car.z),
    inWater = h0 < -0.15 && !DX,
    mud = h0 > -0.1 ? mudAt(car.x, car.z) : 0,
    sand = h0 > -0.1 ? sandAt(car.x, car.z) : 0;
  const riverMud = h0 < 1.0 && Math.abs(car.x - riverX(car.z)) < riverW(car.z) + 12 ? 0.35 : 0;
  if (mud > 0.35) toastOnce('mud', 'Barro: la camioneta patina. Acelerá suave.', 40);
  if (sand > 0.4) toastOnce('sand', 'Arena: cuesta avanzar y se hunde un poco.', 40);
  if (SAVE.settings && SAVE.settings.autoGear) autoGear();
  const TB = devTurbo(car, tin, 2, 3),
    maxV = (car.low ? 9 : 25) * TB,
    trac = (car.low ? 0.95 : 0.52) * (1 - 0.4 * mud - 0.15 * sand);
  // cambios y curva de fuerza
  const G = car.low
    ? [
        [0, 5, 1.3],
        [5, 9, 0.95]
      ]
    : [
        [0, 6, 1.4],
        [6, 11, 1.1],
        [11, 16, 0.9],
        [16, 25, 0.75]
      ];
  const av = Math.abs(car.v);
  if (car.gear >= G.length) car.gear = G.length - 1;
  if (car.gear < G.length - 1 && av > G[car.gear][1]) {
    car.gear++;
    car.shiftT = 0.28;
  } else if (car.gear > 0 && av < G[car.gear][0] - 1.2) {
    car.gear--;
    car.shiftT = 0.15;
  }
  car.shiftT = Math.max(0, car.shiftT - dt);
  const gr = G[car.gear],
    rpm = Math.max(0, Math.min(1.1, (av - gr[0]) / (gr[1] - gr[0])));
  const torque =
    gr[2] * (0.72 + 0.38 * Math.sin(Math.PI * (0.25 + 0.7 * Math.min(1, rpm)))) * (car.shiftT > 0 ? 0.25 : 1);
  const surf = (1 - 0.55 * mud) * (1 - 0.35 * sand) * (inWater ? 0.7 : 1);
  const acc = 12 * torque * surf * TB;
  const gF = (H(car.x + fx * 1.5, car.z + fz * 1.5) - H(car.x - fx * 1.5, car.z - fz * 1.5)) / 3;
  let spin = false;
  if (!car.air) {
    if (!DX) car.v -= 9.8 * gF * 0.6 * dt;
    if (Math.abs(thr) > 0.02) {
      const up = thr > 0 ? gF : -gF;
      if (up > trac && !DX) {
        toastOnce('spin', car.low ? 'Muy empinado. Por acá no se sube.' : 'Patina… probá con tracción baja (Q)');
        car.v *= 1 - dt * 1.5;
        spin = true;
      } else if (thr > 0) {
        if (car.v < 0) car.v += 20 * thr * dt;
        else car.v += acc * thr * dt * Math.max(0, 1 - car.v / maxV);
      } else {
        if (car.v > 0) car.v += 20 * thr * dt;
        else car.v += acc * 0.6 * thr * dt * Math.max(0, 1 + car.v / (maxV * 0.4));
      }
      if (mud > 0.4 && Math.abs(thr) > 0.6) spin = true;
    } else {
      car.v *= 1 - dt * 0.7;
      if (Math.abs(car.v) < 0.6 && Math.abs(gF) < 0.42) car.v = 0;
    }
    if (photo) {
      car.v = 0;
      car.thr = 0;
    }
    car.v *= 1 - dt * (0.17 + (inWater ? 1.3 : 0) + riverMud * 0.6 + mud * 0.55 + sand * 0.9);
  }
  // giro y derrape: la dirección de avance sigue a la trompa según el agarre
  const yaw = ((car.steer * car.v * 0.21) / (1 + Math.abs(car.v) * 0.05)) * (1 - 0.15 * mud);
  car.h += yaw * dt;
  if (mud > 0.2 && av > 1.5)
    car.h += Math.sin(time * 7.3 + car.x * 1.3) * Math.sin(time * 2.1 + car.z) * mud * Math.min(1, av / 6) * dt * 1.5;
  let grip = 9 - Math.min(4, av * 0.18);
  grip = mix(grip, 0.4, mud);
  grip = mix(grip, 3.5, sand);
  {
    const dmG = typeof deepMud === 'function' ? deepMud(car.x, car.z) : 0;
    if (dmG > 0) grip = mix(grip, 0.16, Math.min(1, dmG));
  }
  if (inWater) grip *= 0.6;
  if (car.air) grip = 0.3;
  let dh = car.h - car.mh;
  dh = Math.atan2(Math.sin(dh), Math.cos(dh));
  car.mh += dh * Math.min(1, dt * grip);
  car.tin = tin;
  const mx = -Math.sin(car.mh),
    mz = -Math.cos(car.mh);
  {
    const sg = Math.sign(car.v) || 1,
      ha = H(car.x + mx * sg * 4, car.z + mz * sg * 4);
    if (!DEVX() && ha < -1.35 && h0 >= -1.35 && Math.abs(car.v) > 1.5) car.v *= Math.max(0, 1 - dt * 2.8);
  }
  const nx = car.x + mx * car.v * dt,
    nz = car.z + mz * car.v * dt,
    hn = H(nx, nz),
    d = Math.hypot(nx - car.x, nz - car.z);
  let blocked = false,
    obsB = null;
  if (d > 1e-5) {
    if (hn < -1.35 && (h0 >= -1.35 || hn < h0 - 0.005) && !DEVX()) {
      blocked = true;
      car.deepB = 1;
      toastOnce('deep', 'Muy hondo para cruzar. Buscá un paso.');
    } else if ((hn - h0) / d > 1.3 && !car.air && !DX) {
      blocked = true;
      toastOnce('wall', 'Es una pared de piedra.');
    } else if (nz > COASTZ(nx) - 38 && nz > car.z && !DEVX()) {
      blocked = true;
      toastOnce(
        'playa',
        '🚫 En Uruguay no se puede andar en auto por la playa ni por las dunas: las rompe. Dejá la camioneta acá y seguí a pie 🚶.'
      );
    } else if (Math.abs(nx) > HALF - 14 || Math.abs(nz) > HALF - 14) {
      blocked = true;
      toastOnce('edge', 'Hasta acá llega el mapa de prueba.');
    } else {
      const hit = obsHit(nx, nz, car.h);
      if (hit.d > 0 && hit.d >= obsDepth(car.x, car.z, car.h) - 1e-4) {
        blocked = true;
        obsB = hit;
      }
    }
  }
  if (blocked) car.blkT = performance.now();
  if (blocked && obsB) {
    const o = obsB,
      sg = Math.sign(car.v) || 1,
      fx2 = mx * sg,
      fz2 = mz * sg,
      dn = fx2 * o.nx + fz2 * o.nz;
    if (Math.abs(car.v) > 5) {
      shake = 0.25;
      car.hv -= Math.abs(car.v) * 0.15;
    }
    const cx = car.x + o.nx * (o.d + 0.2),
      cz = car.z + o.nz * (o.d + 0.2);
    if (H(cx, cz) > -1.3 && obsDepth(cx, cz, car.h) <= obsDepth(car.x, car.z, car.h) + 0.01) {
      car.x = cx;
      car.z = cz;
    }
    let tx = fx2 - dn * o.nx,
      tz = fz2 - dn * o.nz;
    const tl = Math.hypot(tx, tz);
    if (dn < -0.8 || tl < 0.25) {
      car.v = -car.v * 0.4;
      car.mh = car.h;
    } else {
      tx /= tl;
      tz /= tl;
      car.mh = Math.atan2(-tx * sg, -tz * sg);
      let dh = car.mh - car.h;
      dh = Math.atan2(Math.sin(dh), Math.cos(dh));
      car.h += dh * 0.4;
      car.v *= 0.7;
    }
  } else if (blocked && car.deepB) {
    car.deepB = 0;
    car.v *= 0.15;
    car.mh = car.h;
  } else if (blocked) {
    if (Math.abs(car.v) > 6) {
      shake = 0.35;
      car.hv -= Math.abs(car.v) * 0.25;
    }
    car.v *= -0.25;
    car.mh = car.h;
  } else {
    car.x = nx;
    car.z = nz;
  }
  // vertical
  const sink = sand * 0.12 + mud * 0.08;
  const target = H(car.x, car.z) - sink;
  if (car.air) {
    car.vy -= 22 * dt;
    car.y += car.vy * dt;
    if (car.y <= target) {
      if (car.vy < -7) shake = Math.min(0.5, -car.vy * 0.04);
      car.hv += car.vy * 0.32;
      car.pv += car.vy * 0.05 * (car.pitch > 0 ? -1 : 1);
      car.y = target;
      car.vy = 0;
      car.air = false;
    }
  } else {
    const pred = car.y + car.vy * dt - 11 * dt * dt;
    if (target < pred - 0.08 && Math.abs(car.v) > 7) {
      car.air = true;
      car.y = pred;
      car.vy -= 22 * dt;
    } else {
      car.vy = Math.max(-15, Math.min(10, (target - car.y) / Math.max(dt, 1e-3)));
      car.y = target;
    }
  }
  // suspensión: la carrocería sigue al terreno con resorte y amortiguador
  const lx = -Math.cos(car.h),
    lz = Math.sin(car.h);
  const hf = H(car.x + fx * 1.8, car.z + fz * 1.8),
    hb = H(car.x - fx * 1.8, car.z - fz * 1.8),
    hl = H(car.x + lx * 1.1, car.z + lz * 1.1),
    hr = H(car.x - lx * 1.1, car.z - lz * 1.1);
  if (!car.air) {
    const tp = Math.atan2(hf - hb, 3.6),
      tr = -Math.atan2(hl - hr, 2.2);
    car.pv += ((tp - car.pitch) * 85 - car.pv * 10) * dt;
    car.rv += ((tr - car.roll) * 85 - car.rv * 10) * dt;
  } else {
    car.pv *= 1 - dt * 2;
    car.rv *= 1 - dt * 2;
  }
  car.pitch += car.pv * dt;
  car.roll += car.rv * dt;
  const bump = (fbm(car.x * 0.55, car.z * 0.55, 2) - 0.5) * Math.min(1, av / 6) * (inWater ? 0.4 : 1) * (1 + mud * 0.8);
  car.hv += ((bump * 0.22 - car.hy) * 150 - car.hv * 13) * dt;
  car.hy += car.hv * dt;
  car.hy = Math.max(-0.3, Math.min(0.25, car.hy));
  car.accS += ((car.v - car.pvel) / Math.max(dt, 1e-3) - car.accS) * Math.min(1, dt * 6);
  car.pvel = car.v;
  truck.position.set(car.x, car.y, car.z);
  truck.rotation.set(car.pitch, car.h, car.roll, 'YXZ');
  const body = truck.userData.body;
  body.position.y = car.hy + (car.air ? 0 : Math.sin(time * 16) * 0.01 * Math.min(1, av / 6));
  body.rotation.x = Math.max(-0.09, Math.min(0.09, car.accS * 0.011));
  body.rotation.z = Math.max(-0.1, Math.min(0.1, -yaw * car.v * 0.012));
  // ruedas: cada una busca el piso
  const sr = Math.sin(car.roll),
    sp = Math.sin(car.pitch),
    cH = Math.cos(car.h),
    sH = Math.sin(car.h);
  for (const w of wheels) {
    const wxl = w.st.position.x,
      wzl = w.st.position.z;
    const wx = car.x + cH * wxl + sH * wzl,
      wz = car.z - sH * wxl + cH * wzl;
    const planeY = car.y + wxl * sr - wzl * sp;
    let off = car.air ? -0.24 : H(wx, wz) - sink - planeY;
    off = Math.max(-0.26, Math.min(0.3, off));
    w.oy = (w.oy || 0) + (off - (w.oy || 0)) * Math.min(1, dt * 16);
    w.st.position.y = 0.5 + w.oy;
    w.sp.rotation.x -= ((spin ? Math.sign(thr) * 14 : car.v) * dt) / 0.5;
    if (w.front) w.st.rotation.y = car.steer * 0.45;
  }
  // salpicaduras, barro y polvo
  const bx = Math.sin(car.h),
    bz = Math.cos(car.h),
    rx = Math.cos(car.h),
    rz = -Math.sin(car.h);
  const wheelPos = (sx, sz) => [car.x + rx * sx + bx * sz, car.z + rz * sx + bz * sz];
  {
    const pd = !inWater && av > 1.2 ? PUDDLES.find(p => Math.hypot(car.x - p.x, car.z - p.z) < p.r * 0.95) : null;
    if (pd) {
      const n = Math.min(6, (1 + av * 0.5) | 0);
      for (let i = 0; i < n; i++) {
        const sd = Math.random() < 0.5 ? -1 : 1,
          [px, pz] = wheelPos(sd * 1.05, Math.random() < 0.5 ? -1.35 : 1.4);
        emit(
          px,
          pd.L + 0.02,
          pz,
          rx * sd * (1.5 + Math.random() * 2) + mx * car.v * 0.4,
          2 + Math.random() * 2.5 + av * 0.15,
          rz * sd * (1.5 + Math.random() * 2) + mz * car.v * 0.4,
          [0.55, 0.5, 0.38],
          0.6 + Math.random() * 0.4
        );
      }
      car.v *= 1 - dt * 0.6;
    }
  }
  if (inWater && av > 1.2) {
    const n = Math.min(6, (1 + av * 0.5) | 0);
    for (let i = 0; i < n; i++) {
      const sd = Math.random() < 0.5 ? -1 : 1,
        [px, pz] = wheelPos(sd * 1.05, Math.random() < 0.5 ? -1.35 : 1.4);
      emit(
        px,
        -0.02,
        pz,
        rx * sd * (1.5 + Math.random() * 2) + mx * car.v * 0.4,
        2 + Math.random() * 2.5 + av * 0.15,
        rz * sd * (1.5 + Math.random() * 2) + mz * car.v * 0.4,
        C_WATER,
        0.6 + Math.random() * 0.4
      );
    }
    if (av > 4) {
      const [px, pz] = [car.x + mx * 2.3 * Math.sign(car.v), car.z + mz * 2.3 * Math.sign(car.v)];
      for (let i = 0; i < 3; i++)
        emit(
          px + (Math.random() - 0.5) * 2,
          0,
          pz + (Math.random() - 0.5) * 2,
          (Math.random() - 0.5) * 2 + mx * car.v * 0.6,
          2.5 + Math.random() * 2,
          (Math.random() - 0.5) * 2 + mz * car.v * 0.6,
          C_WATER,
          0.7
        );
    }
    car.splT -= dt;
    if (car.splT <= 0 && AC && !muted && typeof nz === 'function') {
      car.splT = 0.22;
      try {
        nz(AC.destination, AC.currentTime, 0.25, 900 + av * 60, 0.8, Math.min(0.18, av * 0.02));
      } catch (e) {}
    }
  } else if (mud > 0.25 && (av > 1 || spin)) {
    const n = spin ? 4 : Math.min(4, (av * 0.4) | 0);
    for (let i = 0; i < n; i++) {
      const sd = Math.random() < 0.5 ? -1 : 1,
        [px, pz] = wheelPos(sd * 0.98, 1.4);
      const sv = spin ? 7 : av;
      emit(
        px,
        car.y + 0.15,
        pz,
        bx * sv * (0.35 + Math.random() * 0.3) * Math.sign(thr || car.v || 1) + rx * sd * Math.random(),
        1.5 + Math.random() * 2.5,
        bz * sv * (0.35 + Math.random() * 0.3) * Math.sign(thr || car.v || 1) + rz * sd * Math.random(),
        C_MUD,
        0.7 + Math.random() * 0.3
      );
    }
  } else if (sand > 0.25 && av > 1.5) {
    const n = Math.min(4, (1 + av * 0.25) | 0);
    for (let i = 0; i < n; i++) {
      const sd = Math.random() < 0.5 ? -1 : 1,
        [px, pz] = wheelPos(sd * 0.98, 1.5);
      emit(
        px,
        car.y + 0.1,
        pz,
        bx * car.v * 0.15 + (Math.random() - 0.5),
        0.6 + Math.random() * 1.2,
        bz * car.v * 0.15 + (Math.random() - 0.5),
        C_SAND,
        1.1 + Math.random() * 0.6,
        0.6
      );
    }
  } else if (av > 9 && roadD(car.x, car.z) < 3) {
    const sd = Math.random() < 0.5 ? -1 : 1,
      [px, pz] = wheelPos(sd * 0.98, 1.5);
    emit(px, car.y + 0.1, pz, Math.random() - 0.5, 0.5 + Math.random(), Math.random() - 0.5, C_DUST, 1.2, 0.4);
  }
  stuckCheck(dt); // lugar seguro
  car.safeT += dt;
  if (
    car.safeT > 2 &&
    !car.air &&
    target > 0.2 &&
    Math.abs(car.v) > 1.5 &&
    Math.abs(car.v) < 15 &&
    obsDepth(car.x, car.z, car.h) <= 0 &&
    !hitObs(car.x, car.z, 3)
  ) {
    car.safeT = 0;
    car.safe = [car.x, car.z, car.h];
  }
  // sonido del motor según las vueltas
  if (AC && eng) {
    const live = !muted && !DIVE.on && !WALK.on,
      sp = Math.min(1, av / 17),
      f = 150 + av * (car.low ? 42 : 30) + (spin ? 60 : 0);
    eng.frequency.setTargetAtTime(f, AC.currentTime, 0.12);
    eng.e2.frequency.setTargetAtTime(f * 1.5, AC.currentTime, 0.12);
    engG.gain.setTargetAtTime(
      live ? ((0.004 + sp * 0.01 + Math.abs(thr) * 0.006) / 1.5) * EVOL : 0,
      AC.currentTime,
      0.15
    );
    const mudN = typeof mudAt === 'function' ? mudAt(car.x, car.z) : 0,
      sandN = typeof sandAt === 'function' ? sandAt(car.x, car.z) : 0,
      grip = car.air ? 0 : 1;
    rollF.frequency.setTargetAtTime(240 + av * 28 + sandN * 300, AC.currentTime, 0.2);
    rollG.gain.setTargetAtTime(
      live ? ((Math.pow(sp, 1.4) * 0.07) / 1.5) * (1 + mudN * 0.9 + sandN * 0.6 + (spin ? 0.6 : 0)) * grip * EVOL : 0,
      AC.currentTime,
      0.15
    );
  }
  {
    const dm = deepMud(car.x, car.z);
    if (dm > 0 && !car.air) {
      const fx = -Math.sin(car.h) * Math.sign(car.v || 1),
        fz = -Math.cos(car.h) * Math.sign(car.v || 1),
        sl = (H(car.x + fx * 1.5, car.z + fz * 1.5) - H(car.x - fx * 1.5, car.z - fz * 1.5)) / 3;
      const cap = Math.max(0, (car.low ? 2.9 - dm * 1.25 : 1.6 - dm * 2.2) - sl * 4);
      if (Math.abs(car.v) > cap) car.v = Math.sign(car.v) * Math.max(cap, Math.abs(car.v) - dt * 14 * dm);
      if (!car.low && dm > 0.5) car.v *= 1 - dt * 2.5 * dm;
    }
  }
  $('#spd').textContent = Math.round(av * 3.6);
  return thr;
}
let shake = 0;
