// ===== CUEVA =====
function enterCave() {
  caveDeep = false;
  car.v = 0;
  car.thr = 0;
  caveView = CAVE.view.clone();
  caveT = 0;
  togglePhoto(true);
  document.body.classList.add('cave');
  photoYaw = Math.PI / 2;
  photoPitch = -0.05;
  photoFov = 70;
  toast('Caminá con ▲▼ o W/S y girá con ◀▶ o arrastrando. 📷 o F para volver a la camioneta.');
}
function caveWalk(dt) {
  const mv = (k('KeyW') || k('ArrowUp') || T.up ? 1 : 0) - (k('KeyS') || k('ArrowDown') || T.down ? 1 : 0);
  if (!mv) return;
  if (caveView.alc) {
    const sp = 1.8 * dt * mv,
      nx = caveView.x - Math.sin(photoYaw) * sp,
      nz = caveView.z - Math.cos(photoYaw) * sp;
    if (nz - ALERO.z > 1.2) {
      togglePhoto(false);
      return;
    }
    if (Math.abs(nx - ALERO.x) < 1.85) caveView.x = nx;
    if (nz - ALERO.z > -0.75) caveView.z = nz;
    car.x = caveView.x;
    car.z = caveView.z;
    return;
  }
  const sp = 2.4 * dt * mv,
    nx = caveView.x - Math.sin(photoYaw) * sp,
    nz = caveView.z - Math.cos(photoYaw) * sp;
  const ok = (x, z) => {
    const L = toCaveL(x, z);
    return caveD(L[0], L[1]) > 1.2 && Math.hypot(x - FIRE.pos.x, z - FIRE.pos.z) > 1.3;
  };
  if (ok(nx, nz)) {
    caveView.x = nx;
    caveView.z = nz;
  } else if (ok(nx, caveView.z)) caveView.x = nx;
  else if (ok(caveView.x, nz)) caveView.z = nz;
  if (toCaveL(caveView.x, caveView.z)[1] < -1.0) togglePhoto(false);
}
function leaveCave() {
  if (
    caveView &&
    caveView.alc &&
    typeof CANOE !== 'undefined' &&
    CANOE.ok &&
    !CANOE.on &&
    WALK.on &&
    Math.hypot(CANOE.x - ALERO.x, CANOE.z - ALERO.z) < 8
  ) {
    caveView = null;
    document.body.classList.remove('cave');
    CANOE.on = true;
    document.body.classList.add('canoe');
    canoeSeat();
    camPos.set(car.x + Math.sin(car.h) * 6, CWL + 2.5, car.z + Math.cos(car.h) * 6);
    return;
  }
  if (caveView && caveView.alc) {
    caveView = null;
    document.body.classList.remove('cave');
    startDive(genDive(ALERO.x, ALERO.z + 2.6, true));
    return;
  }
  caveView = null;
  document.body.classList.remove('cave');
  caveCool = true;
  car.x = CAVE_X + 7;
  car.z = CAVE_Z;
  car.h = car.mh = -Math.PI / 2;
  car.v = 0;
  car.vy = 0;
  car.y = H(car.x, car.z);
  camPos.set(car.x - 4, car.y + 6, car.z + 7);
}
let fireSnd = null;
const ART_ANIM = {
  sp_yarara: (g, w, h, ph, on) => {
    const k = w / 120,
      X = w * 0.5,
      Y = h * 0.55;
    g.strokeStyle = g.fillStyle = 'rgba(178,94,42,.9)';
    g.lineCap = 'round';
    g.lineWidth = 6 * k;
    g.beginPath();
    for (let i = 0; i <= 40; i++) {
      const t = i / 40,
        x = X - 40 * k + t * 80 * k,
        y = Y + Math.sin(t * 9 - ph * 1.6) * 12 * k * (1 - t * 0.3);
      i ? g.lineTo(x, y) : g.moveTo(x, y);
    }
    g.stroke();
    g.beginPath();
    g.ellipse(X + 42 * k, Y + Math.sin(9 - ph * 1.6) * 8 * k, 6 * k, 4 * k, 0, 0, 7);
    g.fill();
  },
  buho: (g, w, h, ph, on, t, base) => {
    base(g, w, h);
    const bl = on > 0.5 && t % 3.6 < 0.22;
    if (bl) {
      g.fillStyle = 'rgba(178,94,42,.95)';
      for (const x of [0.42, 0.58]) {
        g.beginPath();
        g.arc(w * x, h * 0.35, w * 0.065, 0, 7);
        g.fill();
      }
      g.strokeStyle = 'rgba(112,34,20,.95)';
      g.lineWidth = w * 0.02;
      g.beginPath();
      g.moveTo(w * 0.37, h * 0.35);
      g.lineTo(w * 0.47, h * 0.35);
      g.moveTo(w * 0.53, h * 0.35);
      g.lineTo(w * 0.63, h * 0.35);
      g.stroke();
    }
  },
  venado: (g, w, h, ph, on, t, base) => {
    base(g, w, h);
    if (on < 0.5) return;
    const k = w / 115,
      x = w * 0.42 + 36 * k,
      y = h * 0.58 - 24 * k;
    g.save();
    g.globalCompositeOperation = 'destination-out';
    g.beginPath();
    g.ellipse(x, y, 11 * k, 8 * k, 0.3, 0, 7);
    g.fill();
    g.restore();
    g.fillStyle = 'rgba(150,48,28,.93)';
    g.beginPath();
    g.ellipse(x - 2 * k, y, 6.5 * k, 8 * k, 0, 0, 7);
    g.fill();
    for (const sd of [-1, 1]) {
      g.beginPath();
      g.moveTo(x - 2 * k + sd * 4 * k, y - 6 * k);
      g.lineTo(x - 2 * k + sd * 11 * k, y - 9 * k);
      g.lineTo(x - 2 * k + sd * 6 * k, y - 3 * k);
      g.fill();
    }
    g.fillStyle = 'rgba(226,214,188,.9)';
    for (const sd of [-1, 1]) {
      g.beginPath();
      g.arc(x - 2 * k + sd * 2.6 * k, y - 1.5 * k, 1.4 * k, 0, 7);
      g.fill();
    }
  },
  sp_puma: (g, w, h, ph, on, t, base) => {
    base(g, w, h);
    if (on < 0.5) return;
    const k = w / 120,
      x = w * 0.5 + 34 * k,
      y = h * 0.55 - 6 * k;
    g.save();
    g.globalCompositeOperation = 'destination-out';
    g.beginPath();
    g.arc(x, y, 11 * k, 0, 7);
    g.fill();
    g.restore();
    g.fillStyle = 'rgba(150,48,28,.93)';
    g.beginPath();
    g.arc(x, y, 8.5 * k, 0, 7);
    g.fill();
    for (const sd of [-1, 1]) {
      g.beginPath();
      g.moveTo(x + sd * 4 * k, y - 6 * k);
      g.lineTo(x + sd * 8 * k, y - 13 * k);
      g.lineTo(x + sd * 9 * k, y - 4 * k);
      g.fill();
    }
    g.fillStyle = 'rgba(226,214,188,.9)';
    for (const sd of [-1, 1]) {
      g.beginPath();
      g.arc(x + sd * 3.2 * k, y - 1.5 * k, 1.6 * k, 0, 7);
      g.fill();
    }
    g.beginPath();
    g.moveTo(x - 1.5 * k, y + 2.5 * k);
    g.lineTo(x + 1.5 * k, y + 2.5 * k);
    g.lineTo(x, y + 4.5 * k);
    g.fill();
  },
  pindo: (g, w, h, ph, on, t, base) => {
    g.save();
    g.translate(w * 0.5, h * 0.98);
    g.rotate(Math.sin(ph * 1.2) * 0.07 * on);
    g.translate(-w * 0.5, -h * 0.98);
    base(g, w, h);
    g.restore();
    if (on > 0.1) {
      g.strokeStyle = 'rgba(226,214,188,' + 0.75 * on + ')';
      g.lineWidth = w * 0.008;
      g.beginPath();
      for (let i = 0; i < 26; i++) {
        const x = (((i * 37.3) % 100) / 100) * w,
          y = (((i * 53.7 + t * 140) % 100) / 100) * h;
        g.moveTo(x, y);
        g.lineTo(x - w * 0.01, y + h * 0.05);
      }
      g.stroke();
    }
  }
};
function artsAnim(dt, time) {
  const A = window.ARTS;
  if (!A || !caveView || caveView.alc) return;
  const cp = camera.position,
    wp = new THREE.Vector3();
  for (const S of A) {
    S.m.getWorldPosition(wp);
    const d = Math.hypot(cp.x - wp.x, cp.z - wp.z);
    S.on += ((d < 2.4 ? 1 : 0) - S.on) * Math.min(1, dt * 2.5);
    S.ph += dt * S.on;
    if (S.on < 0.02 && !S.drawn) continue;
    if (!S.cv) {
      S.cv = document.createElement('canvas');
      S.cv.width = S.cw;
      S.cv.height = S.chh;
      S.tx = new THREE.CanvasTexture(S.cv);
      S.m.material.map = S.tx;
      S.m.material.needsUpdate = true;
      let sd = (S.key.length * 131 + 7) | 0;
      const r = () => {
        sd = (sd * 16807) % 2147483647;
        return sd / 2147483647;
      };
      S.spk = [];
      for (let i = 0; i < (S.cw * S.chh) / 80; i++)
        S.spk.push([r() * S.cw, r() * S.chh, 1 + r() * 3, 1 + r() * 3, r() * 0.55]);
    }
    const g = S.cv.getContext('2d');
    g.clearRect(0, 0, S.cw, S.chh);
    g.lineCap = g.lineJoin = 'round';
    const base = (window.ROCKART && ROCKART.MT[S.key]) || (() => {});
    ART_ANIM[S.key](g, S.cw, S.chh, S.ph, S.on, time, base);
    g.globalCompositeOperation = 'destination-out';
    for (const p of S.spk) {
      g.fillStyle = 'rgba(0,0,0,' + p[4] + ')';
      g.fillRect(p[0], p[1], p[2], p[3]);
    }
    g.globalCompositeOperation = 'source-over';
    S.tx.needsUpdate = true;
    S.drawn = S.on > 0.02;
  }
}
function updateCave(dt, time) {
  artsAnim(dt, time);
  {
    let f = 0;
    if (caveView && !caveView.alc) {
      try {
        f = Math.max(0, Math.min(1, toCaveL(caveView.x, caveView.z)[1] / 8));
      } catch (e) {}
    }
    window.CAVEF = f;
    if (AC) {
      if (!fireSnd) {
        try {
          const s = AC.createBufferSource();
          s.buffer = nzBuf();
          s.loop = true;
          const bp = AC.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.value = 1500;
          bp.Q.value = 0.6;
          const g = AC.createGain();
          g.gain.value = 0;
          s.connect(bp).connect(g).connect(AC.destination);
          s.start();
          fireSnd = g;
        } catch (e) {}
      }
      if (fireSnd) {
        const pop = Math.random() < 0.12 ? 1.8 : 1;
        fireSnd.gain.setTargetAtTime(
          FIRE.dead ? 0 : muted ? 0 : f * 0.035 * pop * (0.7 + Math.random() * 0.4),
          AC.currentTime,
          0.05
        );
      }
    }
  }
  if (FIRE.light) {
    const fl = Math.sin(time * 13) * 0.25 + Math.sin(time * 7.3 + 1) * 0.2 + Math.sin(time * 23) * 0.1;
    if (FIRE.dead) {
      FIRE.light.intensity = 1.7;
      if (FIRE.bats)
        for (const B of FIRE.bats) {
          const t = time * B.sp + B.ph;
          B.b.position.set(Math.cos(t) * B.r, B.h + Math.sin(t * 2.3) * 0.25, Math.sin(t) * B.r * 0.8);
          B.b.rotation.y = -t;
          const fl2 = Math.sin(time * 22 + B.ph) * 0.9;
          B.L.rotation.z = fl2;
          B.R.rotation.z = -fl2;
        }
    } else {
      FIRE.light.intensity = 3.2 + fl * 1.2;
      FIRE.flames.forEach((m, i) => {
        const b = m.userData.b,
          k = 1 + Math.sin(time * (9 + i * 3) + i) * 0.15 + fl * 0.2;
        m.scale.set(b[0] * (1 - fl * 0.1), b[1] * k, b[0] * (1 - fl * 0.1));
        m.rotation.y = time * (1 + i * 0.5);
      });
      if (Math.hypot(car.x - FIRE.pos.x, car.z - FIRE.pos.z) < 60 && Math.random() < 0.25)
        emit(
          FIRE.pos.x + (Math.random() - 0.5) * 0.4,
          FIRE.pos.y + 0.6,
          FIRE.pos.z + (Math.random() - 0.5) * 0.4,
          (Math.random() - 0.5) * 0.3,
          1 + Math.random() * 1.2,
          (Math.random() - 0.5) * 0.3,
          [1, 0.55, 0.15],
          1.2,
          -0.2
        );
    }
  }
  {
    const dark = caveView && !caveView.alc && toCaveL(caveView.x, caveView.z)[1] > 3;
    EYE += ((dark ? 1 : 0) - EYE) * Math.min(1, dt * (dark ? 0.55 : 0.5));
    renderer.toneMappingExposure = 1.08 * (1 + EYE * 2.2);
  }
  const dm = Math.hypot(car.x - (CAVE_X + 1), car.z - CAVE_Z);
  if (caveCool && dm > 8) caveCool = false;
  if (!photo && !caveCool && dm < 5) enterCave();
  hemi.intensity += ((caveView ? 0.1 : 0.62) - hemi.intensity) * Math.min(1, dt * 2.5);
  sun.intensity += ((caveView ? 0.16 : 1.25) - sun.intensity) * Math.min(1, dt * 2.5);
  if (caveView && photo) {
    const L = toCaveL(caveView.x, caveView.z);
    if (Math.hypot(L[0] - CH.cx, L[1] - CH.cz) < CH.r) caveT += dt;
    if (caveT > 1.5 && !SAVE.hall) {
      SAVE.hall = {img: grabThumb()};
      save();
      setTimeout(() => celebrate('hall'), 500);
    }
  }
}