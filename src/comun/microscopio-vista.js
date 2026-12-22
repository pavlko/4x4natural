// ===== LA VISTA DEL MICROSCOPIO =====
const SCOPE = {on: false, site: null, orgs: [], t: 0};
// tiempos de la introducción: gota en la placa, la placa va al microscopio, y la vista redonda crece desde el ocular
const SC_MICRO = 2.05, // aparece el microscopio
  SC_VISTA = 3.05, // empieza a crecer la vista redonda (y a moverse los bichitos)
  SC_FIN = 3.85; // termina la introducción
let microT = 0;
function enterAlcove() {
  if (typeof PARK !== 'undefined' && PARK && Math.hypot(PARK.x - ALERO.x, PARK.z - ALERO.z) < 14) {
    const an = DIVES[0].anchors[0],
      sp = shorePoint(an[0], an[1]);
    PARK.x = sp[0];
    PARK.z = sp[1];
    PARK.y = H(sp[0], sp[1]);
    truck.position.set(sp[0], PARK.y, sp[1]);
  }
  car.x = ALERO.x;
  car.z = ALERO.z + 0.6;
  car.y = ALERO.fl;
  car.v = 0;
  caveView = new THREE.Vector3(ALERO.x, ALERO.fl + 1.5, ALERO.z + 0.75);
  caveView.alc = true;
  togglePhoto(true);
  document.body.classList.add('cave');
  photoYaw = 0;
  photoPitch = -0.18;
  photoFov = 70;
  toastOnce(
    'alero2',
    'Caminá con ▲▼ y girá con ◀▶ o arrastrando. Para volver al agua, caminá hacia el borde o tocá 📷.',
    30
  );
}
function climbAlero() {
  if (!DIVE.on) return;
  endDive(false);
  car.x = ALERO.x;
  car.z = ALERO.z + 0.5;
  car.y = ALERO.fl;
  car.v = 0;
  car.h = car.mh = 0;
  camPos.set(car.x, car.y + 2.5, car.z + 4.5);
  toastOnce('alero', 'Estás en el alero detrás de la cascada. Mirá las cerámicas y sacales una foto.', 60);
}
function updateMicro(dt) {
  if (!SAVE.micro) {
    if (!DIVE.on && !photo && Math.hypot(car.x - CASITA.mx, car.z - CASITA.mz) < 5.5 && Math.abs(car.v) < 3)
      microFound();
    return;
  }
  JARFLAGS.forEach((f, i) => (f.rotation.y = Math.sin(performance.now() * 0.003 + i) * 0.5));
  microT += dt;
  if (microT < 0.15) return;
  microT = 0;
  let near = null;
  if (caveView) {
    const cs = MSITES.find(s => s.cave);
    if (Math.hypot(caveView.x - cs.x, caveView.z - cs.z) < 2.6) near = cs;
  } else if (!DIVE.on && !photo && Math.abs(car.v) < 2.5) {
    for (const s of MSITES) {
      if (!s.cave && Math.hypot(car.x - s.x, car.z - s.z) < 10) {
        near = s;
        break;
      }
    }
  }
  SCOPE.near = near;
  $('#microBtn').classList.toggle('show', !!near && !SCOPE.on);
}
function openScope(site) {
  SCOPE.on = true;
  SCOPE.site = site;
  SCOPE.t = 0;
  SCOPE.ult = 0;
  SCOPE.acc = 0;
  SAVE.samples = SAVE.samples || {};
  if (!SAVE.samples[site.id]) {
    SAVE.samples[site.id] = 1;
    save();
  }
  $('#scopeTitle').textContent = 'Muestra: ' + site.name.toLowerCase();
  $('#scope').classList.add('show');
  $('#microBtn').classList.remove('show');
  const cv = $('#scopeCv'),
    S = Math.min(window.innerWidth, window.innerHeight) - 40,
    size = Math.max(260, Math.min(560, S));
  cv.width = cv.height = size * (window.devicePixelRatio > 1.5 ? 2 : 1);
  cv.style.width = cv.style.height = size + 'px';
  const W = cv.width,
    R = W / 2 - W * 0.03;
  SCOPE.W = W;
  SCOPE.R = R;
  SCOPE.orgs = [];
  for (const id of site.sp) {
    const sp = MICRO.find(m => m.id === id),
      n =
        id === 'espirogira' || id === 'hidra' || id === 'vorticela'
          ? 1
          : id === 'fitolito' || id === 'almidon' || id === 'diatomea'
            ? 3
            : 2;
    for (let i = 0; i < n; i++) {
      const a = Math.random() * 6.28,
        r = Math.random() * R * 0.6;
      SCOPE.orgs.push({
        sp,
        id,
        x: W / 2 + Math.cos(a) * r,
        y: W / 2 + Math.sin(a) * r,
        a: Math.random() * 6.28,
        ph: Math.random() * 6.28,
        s: W / 560,
        v: 0,
        k: i
      });
    }
  }
  scopeList();
  scopeFrame();
}
function closeScope() {
  SCOPE.on = false;
  $('#scope').classList.remove('show');
}
function scopeList() {
  const f = SAVE.microFound || {};
  $('#scopeList').innerHTML = SCOPE.site.sp
    .map(id => {
      const m = MICRO.find(x => x.id === id);
      return `<span class="${f[id] ? 'ok' : ''}" data-m="${f[id] ? id : ''}">${f[id] ? m.name + ' ›' : '?'}</span>`;
    })
    .join('');
  $('#scopeList')
    .querySelectorAll('span[data-m]')
    .forEach(el => {
      if (el.dataset.m) el.onclick = () => openGoto({tab: 'micro', id: el.dataset.m});
    });
}
const SAMPLE_LOOK = {
  laguna: ['#7f9a52', 'motas'],
  escondida: ['#4a4a2c', 'turbia'],
  arroyo: ['#a9c2b8', 'arena'],
  pozon: ['#9cc6cf', 'burbujas'],
  manantial: ['#cfe6ec', 'musgo'],
  charco: ['#6d6a3a', 'algas'],
  monte: ['#4a3424', 'tierra'],
  cueva: ['#8a7a62', 'polvo']
};
function scopeFrame() {
  if (!SCOPE.on) return;
  const cv = $('#scopeCv'),
    x = cv.getContext('2d'),
    W = SCOPE.W,
    R = SCOPE.R,
    dt = 1 / 60;
  // el tiempo corre con el reloj, no con los cuadros: en pantallas de 120 o 144 Hz va igual que a 60.
  // Los bichitos se mueven en pasos fijos de 1/60 s (pasos = cuántos tocan en este cuadro).
  const ahora = performance.now();
  SCOPE.acc += SCOPE.ult ? Math.min(0.1, (ahora - SCOPE.ult) / 1000) : dt;
  SCOPE.ult = ahora;
  let pasos = 0;
  while (SCOPE.acc >= dt && pasos < 6) {
    SCOPE.acc -= dt;
    pasos++;
  }
  if (pasos === 6) SCOPE.acc = 0;
  SCOPE.t += pasos * dt;
  const t = SCOPE.t,
    I = SC_FIN;
  cv.classList.toggle('intro', t < I - 0.15);
  if (t < I) {
    drawIntro(x, W, t);
    if (t > SC_VISTA) {
      const k = ss(SC_VISTA, I, t),
        c = SCOPE.drop || [W / 2, W / 2];
      x.save();
      x.beginPath();
      x.arc(mix(c[0], W / 2, k), mix(c[1], W / 2, k), Math.max(1, R * 1.2 * k), 0, 7);
      x.clip();
      drawView(x, W, R, t, dt, pasos);
      x.restore();
    }
    requestAnimationFrame(scopeFrame);
    return;
  }
  x.clearRect(0, 0, W, W);
  drawView(x, W, R, t, dt, pasos);
  x.lineWidth = W * 0.012;
  x.strokeStyle = '#1a1510';
  x.beginPath();
  x.arc(W / 2, W / 2, R + W * 0.006, 0, 7);
  x.stroke();
  requestAnimationFrame(scopeFrame);
}
function drawView(x, W, R, t, dt, pasos = 1) {
  x.save();
  x.beginPath();
  x.arc(W / 2, W / 2, R, 0, 7);
  x.clip();
  const L = SAMPLE_LOOK[SCOPE.site.id] || ['#cfe0d6'],
    tint = new THREE.Color(L[0]),
    bg = new THREE.Color(0xe9f2ea).lerp(tint, 0.18),
    bg2 = new THREE.Color(0xcfe0d6).lerp(tint, 0.25);
  const g = x.createRadialGradient(W / 2, W / 2, R * 0.2, W / 2, W / 2, R);
  g.addColorStop(0, '#' + bg.getHexString());
  g.addColorStop(0.85, '#' + bg2.getHexString());
  g.addColorStop(1, '#8fa89c');
  x.fillStyle = g;
  x.fillRect(0, 0, W, W);
  x.globalAlpha = 0.08;
  x.fillStyle = '#2a3a30';
  for (let i = 0; i < 40; i++) {
    const px = (Math.sin(i * 12.9) * 0.5 + 0.5) * W,
      py = (Math.sin(i * 78.2) * 0.5 + 0.5) * W;
    x.beginPath();
    x.arc(px + Math.sin(t * 0.3 + i) * 3, py + Math.cos(t * 0.2 + i) * 3, 1.5 + (i % 3), 0, 7);
    x.fill();
  }
  x.globalAlpha = 1;
  for (const o of SCOPE.orgs) {
    if (SCOPE.t > SC_VISTA) for (let i = 0; i < pasos; i++) moveOrg(o, dt, W, R);
    if (o.gone) continue;
    x.save();
    x.translate(o.x, o.y);
    x.scale(o.s, o.s);
    DRAW[o.id](x, o, t);
    x.restore();
  }
  x.restore();
}
function drawIntro(x, W, t) {
  const L = SAMPLE_LOOK[SCOPE.site.id] || ['#88a', 'motas'],
    col = L[0],
    tex = L[1],
    u = W / 100;
  const tb = x.createLinearGradient(0, 0, 0, W);
  tb.addColorStop(0, '#6b5038');
  tb.addColorStop(1, '#4a3524');
  x.fillStyle = tb;
  x.fillRect(0, 0, W, W);
  x.globalAlpha = 0.12;
  x.strokeStyle = '#2a1a0e';
  x.lineWidth = u * 0.4;
  for (let i = 0; i < 9; i++) {
    x.beginPath();
    x.moveTo(0, (i * W) / 8 + Math.sin(i) * u * 3);
    x.bezierCurveTo(W * 0.3, (i * W) / 8 + u * 4, W * 0.6, (i * W) / 8 - u * 3, W, (i * W) / 8 + u * 2);
    x.stroke();
  }
  x.globalAlpha = 1;
  // el microscopio aparece después de armar la placa
  const am = ss(SC_MICRO, SC_MICRO + 0.4, t);
  if (am > 0) dibujarMicroscopio(x, u, am);
  // frasco (se va cuando aparece el microscopio)
  const af = 1 - ss(SC_MICRO + 0.05, SC_MICRO + 0.4, t);
  x.save();
  x.globalAlpha = af;
  const jx = 30 * u,
    jy = 62 * u,
    jw = 26 * u,
    jh = 34 * u,
    lvl = 0.72;
  x.save();
  x.beginPath();
  x.roundRect(jx - jw / 2, jy - jh / 2, jw, jh, 4 * u);
  x.clip();
  x.fillStyle = 'rgba(220,235,235,.18)';
  x.fillRect(jx - jw / 2, jy - jh / 2, jw, jh);
  const ly = jy + jh / 2 - jh * lvl + Math.sin(t * 3) * 0.4 * u;
  const lg = x.createLinearGradient(0, ly, 0, jy + jh / 2);
  lg.addColorStop(0, col);
  lg.addColorStop(1, new THREE.Color(col).multiplyScalar(0.7).getStyle());
  x.fillStyle = lg;
  x.fillRect(jx - jw / 2, ly, jw, jh);
  const R2 = (i, k) => {
    const v = Math.sin(i * 127.1 + k * 311.7) * 43758.5;
    return v - Math.floor(v);
  };
  for (let i = 0; i < 46; i++) {
    const px = jx - jw / 2 + R2(i, 1) * jw,
      py = ly + R2(i, 2) * (jy + jh / 2 - ly);
    if (tex === 'motas') {
      x.fillStyle = 'rgba(60,90,30,.7)';
      x.beginPath();
      x.arc(px + Math.sin(t + i) * u * 0.6, py + Math.cos(t * 0.7 + i) * u * 0.6, u * 0.45, 0, 7);
      x.fill();
    } else if (tex === 'turbia') {
      x.fillStyle = 'rgba(30,25,10,.35)';
      x.beginPath();
      x.arc(px, py + Math.sin(t * 0.5 + i) * u, u * 1.4, 0, 7);
      x.fill();
    } else if (tex === 'arena' && py > jy + jh / 2 - 6 * u) {
      x.fillStyle = 'rgba(200,180,130,.95)';
      x.fillRect(px, jy + jh / 2 - R2(i, 3) * 5 * u, u * 0.9, u * 0.9);
    } else if (tex === 'burbujas') {
      const by = py - ((t * 12 * u + i * 7 * u) % (jy + jh / 2 - ly));
      x.strokeStyle = 'rgba(255,255,255,.75)';
      x.lineWidth = u * 0.25;
      x.beginPath();
      x.arc(px, Math.max(ly + u, by), u * (0.5 + R2(i, 4)), 0, 7);
      x.stroke();
    } else if (tex === 'musgo' && i < 14) {
      x.strokeStyle = 'rgba(70,120,40,.85)';
      x.lineWidth = u * 0.5;
      x.beginPath();
      x.moveTo(px, py);
      x.lineTo(px + u * 1.5, py - u * 2 + Math.sin(t + i) * u * 0.5);
      x.stroke();
    } else if (tex === 'algas' && i < 10) {
      x.strokeStyle = 'rgba(60,120,30,.8)';
      x.lineWidth = u * 0.6;
      x.beginPath();
      x.moveTo(px, jy + jh / 2);
      for (let k = 1; k < 6; k++) x.lineTo(px + Math.sin(k + t + i) * u * 1.5, jy + jh / 2 - k * u * 3.5);
      x.stroke();
    } else if (tex === 'tierra') {
      x.fillStyle = i % 3 ? 'rgba(40,25,15,.9)' : 'rgba(110,80,40,.9)';
      x.beginPath();
      x.arc(px, Math.max(py, jy + jh / 2 - jh * 0.45 + R2(i, 5) * jh * 0.45), u * (0.6 + R2(i, 6)), 0, 7);
      x.fill();
    } else if (tex === 'polvo') {
      x.fillStyle = 'rgba(60,50,40,.55)';
      x.beginPath();
      x.arc(px, py, u * 0.35, 0, 7);
      x.fill();
    }
  }
  x.restore();
  x.strokeStyle = 'rgba(235,245,245,.85)';
  x.lineWidth = u * 0.7;
  x.beginPath();
  x.roundRect(jx - jw / 2, jy - jh / 2, jw, jh, 4 * u);
  x.stroke();
  x.fillStyle = 'rgba(255,255,255,.25)';
  x.fillRect(jx - jw / 2 + 2 * u, jy - jh / 2 + 3 * u, 2 * u, jh - 8 * u);
  x.fillStyle = '#8a6a3a';
  x.fillRect(jx - jw / 2 + 2 * u, jy - jh / 2 - 4 * u, jw - 4 * u, 5 * u);
  x.fillStyle = '#efe4c8';
  x.fillRect(jx - jw / 2 + 3 * u, jy - 3 * u, jw - 6 * u, 7 * u);
  x.fillStyle = '#3a2a1a';
  x.font = `600 ${2.6 * u}px Newsreader, serif`;
  x.textAlign = 'center';
  x.fillText(
    {
      laguna: 'Laguna',
      escondida: 'L. escondida',
      arroyo: 'Arroyo',
      pozon: 'Pozón',
      manantial: 'Manantial',
      charco: 'Charco',
      monte: 'Suelo del monte',
      cueva: 'Cueva'
    }[SCOPE.site.id] || '',
    jx,
    jy + 1.6 * u
  );
  x.restore();
  // portaobjetos: queda a la derecha y, con la gota y el cubreobjetos, viaja a la platina del microscopio
  const kp = ss(SC_MICRO + 0.35, SC_MICRO + 0.85, t),
    sx = mix(70, MIC.x, kp) * u,
    sy = mix(70, MIC.platina, kp) * u,
    sw = 34 * u,
    sh = 12 * u;
  x.fillStyle = 'rgba(225,240,240,.55)';
  x.strokeStyle = 'rgba(255,255,255,.8)';
  x.lineWidth = u * 0.4;
  x.fillRect(sx - sw / 2, sy - sh / 2, sw, sh);
  x.strokeRect(sx - sw / 2, sy - sh / 2, sw, sh);
  // gotero: baja al frasco, toma, viaja y suelta la gota
  let px, py;
  const a = ss(0, 0.6, t),
    b = ss(0.7, 1.35, t);
  if (t < 0.7) {
    px = jx;
    py = mix(14 * u, ly + 2 * u, a);
  } else {
    px = mix(jx, sx, b);
    py = mix(ly + 2 * u, sy - 22 * u, ss(0.7, 0.95, t)) - (b > 0 && b < 1 ? Math.sin(b * Math.PI) * 8 * u : 0);
  }
  if (t > 1.35) {
    px = sx;
    py = sy - 22 * u;
  }
  SCOPE.drop = [MIC.x * u, MIC.ocular * u];
  const fill = t > 0.55 && t < 1.45;
  x.save();
  x.globalAlpha = 1 - ss(SC_MICRO, SC_MICRO + 0.25, t);
  x.translate(px, py);
  x.fillStyle = '#c8302a';
  x.beginPath();
  x.roundRect(-2.6 * u, -16 * u, 5.2 * u, 7 * u, 2 * u);
  x.fill();
  x.fillStyle = 'rgba(230,240,240,.7)';
  x.fillRect(-1.3 * u, -9 * u, 2.6 * u, 12 * u);
  if (fill) {
    x.fillStyle = col;
    x.fillRect(-1.1 * u, -2 * u, 2.2 * u, 4.6 * u);
  }
  x.beginPath();
  x.moveTo(-1.3 * u, 3 * u);
  x.lineTo(0, 6 * u);
  x.lineTo(1.3 * u, 3 * u);
  x.fill();
  x.restore();
  if (t > 1.45) {
    const k = ss(1.45, 1.7, t),
      dy = mix(sy - 15 * u, sy, k);
    if (k < 1) {
      x.fillStyle = col;
      x.beginPath();
      x.ellipse(sx, dy, 1.4 * u, 1.8 * u, 0, 0, 7);
      x.fill();
    } else {
      const sp = ss(1.7, 2, t);
      x.globalAlpha = 0.75;
      x.fillStyle = col;
      x.beginPath();
      x.ellipse(sx, sy, mix(1.6, 5.5, sp) * u, mix(1.2, 3, sp) * u, 0, 0, 7);
      x.fill();
      x.globalAlpha = 1;
      x.fillStyle = 'rgba(255,255,255,.5)';
      x.beginPath();
      x.ellipse(sx - 1.2 * u, sy - 0.8 * u, 1.2 * u, 0.6 * u, 0, 0, 7);
      x.fill();
    }
  }
  if (t > 1.85) {
    const k = ss(1.85, 2.05, t);
    x.fillStyle = 'rgba(235,250,250,.35)';
    x.strokeStyle = 'rgba(255,255,255,.9)';
    x.fillRect(sx - 7 * u, sy - 7 * u + (1 - k) * -10 * u, 14 * u, 14 * u);
    x.strokeRect(sx - 7 * u, sy - 7 * u + (1 - k) * -10 * u, 14 * u, 14 * u);
  }
  // pinzas sobre la placa cuando ya está en la platina
  if (kp >= 1) {
    x.strokeStyle = '#5e4216';
    x.lineWidth = u * 0.9;
    x.beginPath();
    x.moveTo(sx - 15 * u, sy - 2.4 * u);
    x.lineTo(sx - 9 * u, sy - 1.4 * u);
    x.moveTo(sx + 15 * u, sy - 2.4 * u);
    x.lineTo(sx + 9 * u, sy - 1.4 * u);
    x.stroke();
  }
}
// el microscopio dibujado (en unidades de 1/100 del lienzo): platina, objetivo y ocular arriba
const MIC = {x: 52, platina: 66, ocular: 9};
function dibujarMicroscopio(x, u, a) {
  const X = MIC.x;
  x.save();
  x.globalAlpha = a;
  x.translate(0, (1 - a) * 6 * u);
  // de bronce, como el del naturalista: cuerpo bronce oscuro, piezas claras y perillas más oscuras
  const metal = '#8a6326',
    claro = '#c9a04a',
    bronce = '#5e4216';
  // base
  x.fillStyle = metal;
  x.beginPath();
  x.roundRect((X - 20) * u, 88 * u, 44 * u, 7 * u, 3 * u);
  x.fill();
  // brazo curvo detrás
  x.strokeStyle = metal;
  x.lineWidth = 7 * u;
  x.lineCap = 'round';
  x.beginPath();
  x.moveTo((X + 18) * u, 88 * u);
  x.quadraticCurveTo((X + 26) * u, 52 * u, (X + 6) * u, 26 * u);
  x.stroke();
  // perillas de enfoque
  x.fillStyle = bronce;
  for (const [r, yy] of [
    [4.2, 62],
    [2.8, 72]
  ]) {
    x.beginPath();
    x.arc((X + 21) * u, yy * u, r * u, 0, 7);
    x.fill();
  }
  // espejo / luz bajo la platina
  x.fillStyle = '#f3e3a0';
  x.beginPath();
  x.ellipse(X * u, 79 * u, 6 * u, 2.4 * u, 0, 0, 7);
  x.fill();
  // platina
  x.fillStyle = claro;
  x.fillRect((X - 18) * u, (MIC.platina + 1.4) * u, 36 * u, 3.4 * u);
  x.fillStyle = metal;
  x.fillRect((X - 3) * u, (MIC.platina + 4.8) * u, 6 * u, 8 * u);
  // tubo, revólver y objetivo
  x.fillStyle = metal;
  x.fillRect((X - 4.5) * u, (MIC.ocular + 6) * u, 9 * u, 30 * u);
  x.fillStyle = claro;
  x.beginPath();
  x.roundRect((X - 8) * u, 44 * u, 16 * u, 6 * u, 2 * u);
  x.fill();
  x.fillStyle = bronce;
  x.fillRect((X - 2.6) * u, 50 * u, 5.2 * u, 9 * u);
  x.fillStyle = metal;
  x.fillRect((X - 1.8) * u, 59 * u, 3.6 * u, 3 * u);
  // ocular
  x.fillStyle = claro;
  x.beginPath();
  x.roundRect((X - 6) * u, MIC.ocular * u, 12 * u, 7 * u, 1.5 * u);
  x.fill();
  x.fillStyle = '#111';
  x.beginPath();
  x.ellipse(X * u, MIC.ocular * u, 5 * u, 1.4 * u, 0, 0, 7);
  x.fill();
  x.restore();
}
function moveOrg(o, dt, W, R) {
  const id = o.id;
  if (o.gone) {
    if (SCOPE.t < o.gone) return;
    o.gone = 0;
  }
  if (id === 'hidra' || id === 'vorticela' || id === 'espirogira') {
    o.x += Math.sin(o.ph + SCOPE.t * 0.2) * 0.05;
    return;
  }
  if (id === 'fitolito' || id === 'almidon' || id === 'diatomea') {
    o.a += dt * 0.05;
    o.x += Math.sin(SCOPE.t * 0.3 + o.ph) * 0.15;
    o.y += Math.cos(SCOPE.t * 0.25 + o.ph) * 0.15;
  } else if (id === 'dafnia' || id === 'copepodo' || id === 'colembolo') {
    o.v = Math.max(0, o.v - dt * 3);
    if (Math.random() < dt * (id === 'colembolo' ? 0.5 : 1.6)) {
      o.v = id === 'colembolo' ? 9 : 4;
      o.a += (Math.random() - 0.5) * 1.5;
    }
    o.x += Math.cos(o.a) * o.v * o.s * 2;
    o.y += Math.sin(o.a) * o.v * o.s * 2 - (id === 'dafnia' ? dt * 8 : 0);
  } else if (id === 'ameba' || id === 'tardigrado' || id === 'nematodo' || id === 'volvox') {
    o.a += (Math.random() - 0.5) * dt * 0.6;
    const v = id === 'volvox' ? 0.5 : id === 'nematodo' ? 0.9 : 0.25;
    o.x += Math.cos(o.a) * v * o.s;
    o.y += Math.sin(o.a) * v * o.s;
  } else {
    o.a += (Math.random() - 0.5) * dt * 1.4 + Math.sin(SCOPE.t * 2 + o.ph) * dt * 0.4;
    const v = id === 'paramecio' ? 1.8 : id === 'rotifero' ? 1.1 : 1.4;
    o.x += Math.cos(o.a) * v * o.s;
    o.y += Math.sin(o.a) * v * o.s;
  }
  const dx = o.x - W / 2,
    dy = o.y - W / 2,
    d = Math.hypot(dx, dy);
  if (d > R * 1.12) {
    o.gone = SCOPE.t + 2 + Math.random() * 5;
    const b = Math.random() * 6.28;
    o.x = W / 2 + Math.cos(b) * R * 1.1;
    o.y = W / 2 + Math.sin(b) * R * 1.1;
    o.a = b + Math.PI + (Math.random() - 0.5) * 0.9;
  }
}
const DRAW = {
  paramecio(x, o, t) {
    x.rotate(o.a);
    x.fillStyle = 'rgba(190,200,185,.75)';
    x.strokeStyle = '#5a6a5a';
    x.lineWidth = 1.2;
    x.beginPath();
    x.ellipse(0, 0, 34, 15, 0, 0, 7);
    x.fill();
    x.stroke();
    x.strokeStyle = 'rgba(60,80,60,.6)';
    x.lineWidth = 0.8;
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * 6.28,
        c = Math.cos(a),
        s = Math.sin(a),
        w = Math.sin(t * 25 + i) * 1.5;
      x.beginPath();
      x.moveTo(c * 34, s * 15);
      x.lineTo(c * 39 + w, s * 19);
      x.stroke();
    }
    x.fillStyle = 'rgba(90,110,90,.7)';
    x.beginPath();
    x.ellipse(-4, 0, 9, 5, 0, 0, 7);
    x.fill();
    x.fillStyle = 'rgba(255,255,255,.6)';
    x.beginPath();
    x.arc(16, -4, 3.5, 0, 7);
    x.fill();
    x.beginPath();
    x.arc(-18, 3, 3, 0, 7);
    x.fill();
  },
  ameba(x, o, t) {
    x.fillStyle = 'rgba(205,200,185,.75)';
    x.strokeStyle = '#7a7060';
    x.lineWidth = 1.3;
    x.beginPath();
    for (let i = 0; i <= 12; i++) {
      const a = (i / 12) * 6.28,
        r = 24 + 10 * Math.sin(a * 3 + t * 0.9 + o.ph) + 6 * Math.sin(a * 5 - t * 0.6);
      x.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    x.closePath();
    x.fill();
    x.stroke();
    x.fillStyle = 'rgba(110,100,80,.7)';
    x.beginPath();
    x.arc(3, -2, 6, 0, 7);
    x.fill();
    x.fillStyle = 'rgba(120,120,110,.5)';
    for (let i = 0; i < 5; i++) {
      x.beginPath();
      x.arc(Math.sin(i * 4 + 1) * 12, Math.cos(i * 3) * 10, 2.2, 0, 7);
      x.fill();
    }
  },
  euglena(x, o, t) {
    x.rotate(o.a);
    x.fillStyle = 'rgba(90,160,70,.85)';
    x.strokeStyle = '#2f6a28';
    x.lineWidth = 1.2;
    x.beginPath();
    x.moveTo(26, 0);
    x.quadraticCurveTo(10, -14, -18, -6);
    x.quadraticCurveTo(-26, 0, -18, 6);
    x.quadraticCurveTo(10, 14, 26, 0);
    x.fill();
    x.stroke();
    x.fillStyle = '#c8302a';
    x.beginPath();
    x.arc(17, -3, 2.6, 0, 7);
    x.fill();
    x.strokeStyle = 'rgba(60,90,50,.8)';
    x.lineWidth = 1;
    x.beginPath();
    x.moveTo(26, 0);
    for (let i = 1; i <= 14; i++) x.lineTo(26 + i * 3, Math.sin(i * 0.9 - t * 18) * 5);
    x.stroke();
  },
  volvox(x, o, t) {
    x.rotate(t * 0.4 + o.ph);
    x.fillStyle = 'rgba(140,200,120,.25)';
    x.strokeStyle = 'rgba(70,130,60,.9)';
    x.lineWidth = 1.5;
    x.beginPath();
    x.arc(0, 0, 42, 0, 7);
    x.fill();
    x.stroke();
    x.fillStyle = 'rgba(60,130,50,.9)';
    for (let i = 0; i < 48; i++) {
      const a = i * 0.618 * 6.28,
        r = 42 * Math.sqrt((i + 0.5) / 48);
      x.beginPath();
      x.arc(Math.cos(a) * r, Math.sin(a) * r, 1.6, 0, 7);
      x.fill();
    }
    x.strokeStyle = 'rgba(60,130,50,.7)';
    for (const [cx, cy, r] of [
      [-12, 8, 11],
      [14, -6, 9],
      [4, 16, 7]
    ]) {
      x.beginPath();
      x.arc(cx, cy, r, 0, 7);
      x.stroke();
    }
  },
  vorticela(x, o, t) {
    const c = Math.max(0, Math.sin(t * 0.7 + o.ph));
    const k = 1 - c * 0.55;
    x.strokeStyle = '#6a7a60';
    x.lineWidth = 1.4;
    x.beginPath();
    x.moveTo(0, 60);
    for (let i = 1; i <= 12; i++) x.lineTo(Math.sin(i * 1.4) * 4 * c, 60 - i * 5 * k);
    x.stroke();
    x.fillStyle = 'rgba(200,215,200,.8)';
    x.strokeStyle = '#5a6a5a';
    x.beginPath();
    x.moveTo(-14, 60 - 60 * k);
    x.quadraticCurveTo(-18, 60 - 60 * k - 22, -10, 60 - 60 * k - 30);
    x.lineTo(10, 60 - 60 * k - 30);
    x.quadraticCurveTo(18, 60 - 60 * k - 22, 14, 60 - 60 * k);
    x.closePath();
    x.fill();
    x.stroke();
    x.strokeStyle = 'rgba(60,80,60,.6)';
    for (let i = 0; i < 10; i++) {
      x.beginPath();
      x.moveTo(-10 + i * 2.2, 60 - 60 * k - 30);
      x.lineTo(-10 + i * 2.2 + Math.sin(t * 20 + i), 60 - 60 * k - 36);
      x.stroke();
    }
  },
  diatomea(x, o, t) {
    x.rotate(o.a);
    x.fillStyle = 'rgba(200,170,90,.55)';
    x.strokeStyle = '#8a6a2a';
    x.lineWidth = 1.3;
    x.beginPath();
    x.moveTo(-36, 0);
    x.quadraticCurveTo(-10, -11, 0, -11);
    x.quadraticCurveTo(10, -11, 36, 0);
    x.quadraticCurveTo(10, 11, 0, 11);
    x.quadraticCurveTo(-10, 11, -36, 0);
    x.fill();
    x.stroke();
    x.lineWidth = 0.7;
    for (let i = -30; i <= 30; i += 4) {
      const h = 10 * (1 - Math.abs(i) / 36);
      x.beginPath();
      x.moveTo(i, -h);
      x.lineTo(i, h);
      x.stroke();
    }
    x.beginPath();
    x.moveTo(-32, 0);
    x.lineTo(32, 0);
    x.stroke();
  },
  rotifero(x, o, t) {
    x.rotate(o.a);
    x.fillStyle = 'rgba(215,210,195,.8)';
    x.strokeStyle = '#6a6050';
    x.lineWidth = 1.2;
    x.beginPath();
    x.ellipse(0, 0, 24, 13, 0, 0, 7);
    x.fill();
    x.stroke();
    x.beginPath();
    x.moveTo(-22, 0);
    x.lineTo(-34, -5);
    x.moveTo(-22, 0);
    x.lineTo(-34, 5);
    x.stroke();
    for (const s of [-1, 1]) {
      x.save();
      x.translate(22, s * 7);
      x.rotate(t * 12 * s);
      x.strokeStyle = 'rgba(80,70,60,.8)';
      x.beginPath();
      x.arc(0, 0, 6, 0, 7);
      x.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * 6.28;
        x.beginPath();
        x.moveTo(Math.cos(a) * 6, Math.sin(a) * 6);
        x.lineTo(Math.cos(a) * 9, Math.sin(a) * 9);
        x.stroke();
      }
      x.restore();
    }
    x.fillStyle = 'rgba(120,100,80,.6)';
    x.beginPath();
    x.ellipse(2, 0, 9, 5, 0, 0, 7);
    x.fill();
  },
  dafnia(x, o, t) {
    x.fillStyle = 'rgba(215,220,210,.7)';
    x.strokeStyle = '#5a6050';
    x.lineWidth = 1.2;
    x.beginPath();
    x.moveTo(0, -26);
    x.quadraticCurveTo(22, -20, 18, 8);
    x.quadraticCurveTo(10, 26, 0, 30);
    x.quadraticCurveTo(-22, 22, -16, -10);
    x.quadraticCurveTo(-12, -24, 0, -26);
    x.fill();
    x.stroke();
    x.fillStyle = '#1a1a1a';
    x.beginPath();
    x.arc(-6, -16, 4.5, 0, 7);
    x.fill();
    x.fillStyle = 'rgba(110,130,80,.7)';
    x.beginPath();
    x.moveTo(2, -14);
    x.quadraticCurveTo(10, 0, 4, 18);
    x.quadraticCurveTo(-2, 2, 2, -14);
    x.fill();
    x.strokeStyle = '#4a5040';
    x.lineWidth = 1.5;
    const f = Math.sin(t * 14) * 8;
    x.beginPath();
    x.moveTo(-4, -20);
    x.lineTo(-24, -30 + f);
    x.lineTo(-30, -18 + f);
    x.moveTo(-4, -20);
    x.lineTo(-26, -8 + f * 0.5);
    x.stroke();
    x.fillStyle = 'rgba(200,80,80,.6)';
    x.beginPath();
    x.arc(6, -8, 2.5 + Math.sin(t * 9), 0, 7);
    x.fill();
  },
  hidra(x, o, t) {
    x.fillStyle = 'rgba(170,190,150,.8)';
    x.strokeStyle = '#5a7a4a';
    x.lineWidth = 1.5;
    x.beginPath();
    x.moveTo(-8, 60);
    x.quadraticCurveTo(-11, 20, -7, -10);
    x.lineTo(7, -10);
    x.quadraticCurveTo(11, 20, 8, 60);
    x.closePath();
    x.fill();
    x.stroke();
    x.lineWidth = 1.3;
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (i - 2.5) * 0.45;
      x.beginPath();
      x.moveTo(0, -10);
      for (let k = 1; k <= 10; k++) {
        const r = k * 5;
        x.lineTo(Math.cos(a) * r + Math.sin(t * 2 + i + k * 0.5) * 3, -10 + Math.sin(a) * r);
      }
      x.stroke();
    }
  },
  tardigrado(x, o, t) {
    x.rotate(o.a);
    x.fillStyle = 'rgba(205,195,170,.9)';
    x.strokeStyle = '#6a5a40';
    x.lineWidth = 1.3;
    x.beginPath();
    x.ellipse(0, 0, 30, 14, 0, 0, 7);
    x.fill();
    x.stroke();
    x.lineWidth = 0.8;
    for (let i = -18; i <= 18; i += 9) {
      x.beginPath();
      x.moveTo(i, -13 + Math.abs(i) * 0.2);
      x.lineTo(i, 13 - Math.abs(i) * 0.2);
      x.stroke();
    }
    x.lineWidth = 1.3;
    for (let i = 0; i < 4; i++)
      for (const s of [-1, 1]) {
        const px = -22 + i * 14,
          w = Math.sin(t * 4 + i * 1.5) * 3;
        x.beginPath();
        x.moveTo(px, s * 11);
        x.lineTo(px + w, s * 19);
        x.lineTo(px + w + 2, s * 22);
        x.stroke();
      }
    x.fillStyle = '#4a3a2a';
    x.beginPath();
    x.arc(24, -4, 1.8, 0, 7);
    x.fill();
    x.beginPath();
    x.arc(24, 4, 1.8, 0, 7);
    x.fill();
  },
  copepodo(x, o, t) {
    x.rotate(o.a);
    x.fillStyle = 'rgba(205,215,205,.8)';
    x.strokeStyle = '#5a6a5a';
    x.lineWidth = 1.2;
    x.beginPath();
    x.ellipse(6, 0, 16, 9, 0, 0, 7);
    x.fill();
    x.stroke();
    x.beginPath();
    x.moveTo(-10, 0);
    x.lineTo(-26, 0);
    x.moveTo(-26, 0);
    x.lineTo(-34, -5);
    x.moveTo(-26, 0);
    x.lineTo(-34, 5);
    x.stroke();
    const f = Math.sin(t * 10) * 6;
    x.beginPath();
    x.moveTo(18, -3);
    x.lineTo(46, -14 + f);
    x.moveTo(18, 3);
    x.lineTo(46, 14 - f);
    x.stroke();
    x.fillStyle = '#c8302a';
    x.beginPath();
    x.arc(18, 0, 2.2, 0, 7);
    x.fill();
    x.fillStyle = 'rgba(120,100,80,.6)';
    x.beginPath();
    x.ellipse(-16, -6, 5, 3, 0, 0, 7);
    x.fill();
    x.beginPath();
    x.ellipse(-16, 6, 5, 3, 0, 0, 7);
    x.fill();
  },
  espirogira(x, o, t) {
    x.rotate(o.ph * 0.5);
    x.fillStyle = 'rgba(190,230,170,.45)';
    x.strokeStyle = '#5a9a4a';
    x.lineWidth = 1.3;
    x.beginPath();
    x.rect(-110, -8, 220, 16);
    x.fill();
    x.stroke();
    for (let i = -80; i <= 80; i += 40) {
      x.beginPath();
      x.moveTo(i, -8);
      x.lineTo(i, 8);
      x.stroke();
    }
    x.strokeStyle = '#2f8a2a';
    x.lineWidth = 2.2;
    x.beginPath();
    for (let i = -110; i <= 110; i += 2) x.lineTo(i, Math.sin(i * 0.25 + t) * 6);
    x.stroke();
  },
  nematodo(x, o, t) {
    x.rotate(o.a);
    x.strokeStyle = 'rgba(120,120,100,.9)';
    x.lineWidth = 4;
    x.lineCap = 'round';
    x.beginPath();
    for (let i = -40; i <= 40; i += 3) x.lineTo(i, Math.sin(i * 0.12 + t * 6) * 9 * (1 - Math.abs(i) / 60));
    x.stroke();
    x.strokeStyle = 'rgba(255,255,255,.5)';
    x.lineWidth = 1.2;
    x.beginPath();
    for (let i = -40; i <= 40; i += 3) x.lineTo(i, Math.sin(i * 0.12 + t * 6) * 9 * (1 - Math.abs(i) / 60) - 1);
    x.stroke();
  },
  colembolo(x, o, t) {
    x.rotate(o.a);
    x.fillStyle = 'rgba(120,110,120,.95)';
    x.strokeStyle = '#3a3040';
    x.lineWidth = 1;
    x.beginPath();
    x.ellipse(0, 0, 16, 8, 0, 0, 7);
    x.fill();
    x.stroke();
    x.beginPath();
    x.arc(17, 0, 5, 0, 7);
    x.fill();
    x.stroke();
    x.beginPath();
    x.moveTo(20, -2);
    x.lineTo(30, -9);
    x.moveTo(20, 2);
    x.lineTo(30, 9);
    x.moveTo(-14, 2);
    x.quadraticCurveTo(-24, 6, -22, -6);
    x.stroke();
    for (let i = 0; i < 3; i++)
      for (const s of [-1, 1]) {
        x.beginPath();
        x.moveTo(8 - i * 8, s * 7);
        x.lineTo(6 - i * 8, s * 13);
        x.stroke();
      }
  },
  fitolito(x, o, t) {
    x.rotate(o.a);
    x.fillStyle = 'rgba(230,235,240,.9)';
    x.strokeStyle = '#6a7a88';
    x.lineWidth = 1.3;
    x.beginPath();
    x.moveTo(-18, -6);
    x.lineTo(-6, -6);
    x.lineTo(-6, -18);
    x.lineTo(6, -18);
    x.lineTo(6, -6);
    x.lineTo(18, -6);
    x.lineTo(18, 6);
    x.lineTo(6, 6);
    x.lineTo(6, 18);
    x.lineTo(-6, 18);
    x.lineTo(-6, 6);
    x.lineTo(-18, 6);
    x.closePath();
    x.fill();
    x.stroke();
    x.strokeStyle = 'rgba(100,120,140,.5)';
    x.beginPath();
    x.moveTo(-12, 0);
    x.lineTo(12, 0);
    x.moveTo(0, -12);
    x.lineTo(0, 12);
    x.stroke();
  },
  almidon(x, o, t) {
    x.fillStyle = 'rgba(245,245,235,.9)';
    x.strokeStyle = '#8a8a70';
    x.lineWidth = 1.2;
    x.beginPath();
    x.ellipse(0, 0, 18, 14, 0, 0, 7);
    x.fill();
    x.stroke();
    x.strokeStyle = 'rgba(120,120,100,.6)';
    x.lineWidth = 0.8;
    for (let r = 4; r < 16; r += 4) {
      x.beginPath();
      x.ellipse(0, 0, r * 1.2, r, 0, 0, 7);
      x.stroke();
    }
    x.strokeStyle = 'rgba(40,40,40,.55)';
    x.lineWidth = 2;
    x.beginPath();
    x.moveTo(-14, 0);
    x.lineTo(14, 0);
    x.moveTo(0, -11);
    x.lineTo(0, 11);
    x.stroke();
  }
};
function scopeTap(ev) {
  if (!SCOPE.on || SCOPE.t < SC_FIN) return;
  const cv = $('#scopeCv'),
    rc = cv.getBoundingClientRect(),
    k = cv.width / rc.width,
    px = (ev.clientX - rc.left) * k,
    py = (ev.clientY - rc.top) * k;
  let best = null,
    bd = 1e9;
  for (const o of SCOPE.orgs) {
    if (o.gone) continue;
    const d = Math.hypot(o.x - px, o.y - py) / o.s;
    if (d < o.sp.r * 1.3 && d < bd) {
      bd = d;
      best = o;
    }
  }
  if (!best) return;
  SAVE.microFound = SAVE.microFound || {};
  const m = best.sp,
    isNew = !SAVE.microFound[m.id];
  if (isNew) {
    SAVE.microFound[m.id] = {where: SCOPE.site.name};
    save();
    chime();
    announce(m.name, '🔬 ' + m.note, {tab: 'micro', id: m.id});
    checkComplete();
  } else toast('🔬 ' + m.name + ' — ya lo tenías anotado.');
  scopeList();
}

function updateSurf(t) {
  if (!SURF.length) return;
  SURF.forEach((m, i) => {
    const ph = t * 0.55 + i * 2.2;
    m.position.z = 1.2 + Math.sin(ph) * 1.6 + i * 1.5;
    m.material.opacity = 0.15 + 0.4 * Math.max(0, Math.sin(ph + 1.2));
  });
}