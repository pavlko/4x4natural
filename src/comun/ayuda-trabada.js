// ===== AYUDA SI LA CAMIONETA SE TRABA =====
// acelerando y casi sin moverse: a los 5 s explica 4H/4L (o «por acá no se pasa» si choca con algo); 10 s después, Destrabar.
const STK = {t: 0, x: 0, z: 0, ph: 0};
function stuckHide() {
  const c = $('#stuckCard');
  if (c) c.classList.remove('show');
  $('#gear') && $('#gear').classList.remove('pulse');
  $('#resetBtn') && $('#resetBtn').classList.remove('pulse');
}
function stuckReset() {
  if (STK.ph) stuckHide();
  STK.t = 0;
  STK.ph = 0;
}
function stuckCard(kind) {
  let c = $('#stuckCard');
  if (!c) {
    c = document.createElement('div');
    c.id = 'stuckCard';
    c.onclick = () => stuckHide();
    document.body.appendChild(c);
  }
  const touch = matchMedia('(pointer:coarse)').matches;
  stuckHide();
  if (kind === '4l') {
    c.innerHTML =
      '<b>¿Trabado?</b> <b>4H</b> es para andar rápido en lo llano. <b>4L</b> tiene más fuerza para el barro, el agua y las subidas, pero va más despacio. Cambiá ' +
      (touch ? 'tocando <b>4H/4L</b>.' : 'con la tecla <b>Q</b> o tocando <b>4H/4L</b>.');
    $('#gear').classList.add('pulse');
    track('ayuda/4l', 'Ayuda 4H/4L');
  } else if (kind === 'hit') {
    c.innerHTML = '<b>Por acá no se pasa.</b> Andá marcha atrás y buscá otro camino.';
  } else {
    c.innerHTML =
      '<b>¿No salís?</b> Tocá <b>↺ Destrabar</b>' +
      (touch ? '' : ' o apretá la tecla <b>R</b>') +
      ': la camioneta pasa a un lugar libre cerca.';
    $('#resetBtn').classList.add('pulse');
    track('ayuda/destrabar', 'Ayuda Destrabar');
  }
  void c.offsetWidth;
  c.classList.add('show');
}
function stuckCheck(dt) {
  const act =
    Math.abs(car.tin || 0) > 0.3 && !WALK.on && !DIVE.on && !photo && !bookOpen && !mapOpen && !INTRO && !caveView;
  if (!act) {
    if (WALK.on || DIVE.on || photo || bookOpen || mapOpen || INTRO || caveView) stuckReset();
    else STK.t = 0;
    return;
  }
  if (STK.t === 0) {
    STK.x = car.x;
    STK.z = car.z;
  }
  STK.t += dt;
  if (Math.hypot(car.x - STK.x, car.z - STK.z) > 1.5) {
    stuckReset();
    return;
  }
  const now = performance.now(),
    hit = now - (car.blkT || -1e9) < 1500;
  if (STK.ph === 0 && STK.t >= 5) {
    STK.ph = 1;
    if (car.low) {
      STK.ph = 2;
      stuckCard('reset');
    } else stuckCard(hit ? 'hit' : '4l');
  } else if (STK.ph === 1 && STK.t >= 15) {
    STK.ph = 2;
    stuckCard('reset');
  }
}
function resetCar() {
  if (typeof CANOE !== 'undefined' && CANOE.on) {
    if (!DIVE.on) canoeRescue();
    return;
  }
  stuckReset();
  resetCarX();
}
function resetCarX() {
  const fx = -Math.sin(car.h),
    fz = -Math.cos(car.h),
    rx = Math.cos(car.h),
    rz = -Math.sin(car.h);
  for (const [b, sd] of [
    [-2.5, 0],
    [-4, 0],
    [2.5, 0],
    [0, 2.5],
    [0, -2.5],
    [-3, 2.5],
    [-3, -2.5],
    [3, 2.5],
    [3, -2.5],
    [-6, 0],
    [0, 5],
    [0, -5]
  ]) {
    const x = car.x + fx * b + rx * sd,
      z = car.z + fz * b + rz * sd;
    if (freeSpot(x, z, car.h)) {
      car.x = x;
      car.z = z;
      car.mh = car.h;
      car.v = 0;
      car.vy = 0;
      car.air = false;
      car.y = H(x, z);
      toast('Destrabada');
      return;
    }
  }
  car.x = car.safe[0];
  car.z = car.safe[1];
  car.h = car.mh = car.safe[2];
  car.v = 0;
  car.vy = 0;
  car.air = false;
  car.y = H(car.x, car.z);
  toast('No había lugar cerca: de vuelta al último lugar seguro');
}
addEventListener('keydown', e => {
  if (!started || CUST.on) return;
  keys[e.code] = true;
  if (e.code === 'KeyF' && !e.repeat) togglePhoto();
  else if ((e.code === 'KeyN' || e.code === 'Tab') && !e.repeat) {
    e.preventDefault();
    toggleBook();
  } else if (e.code === 'Escape') {
    if (!mapOpen && !bookOpen && !photo) {
      openMenu();
      return;
    }
    if (mapOpen) toggleMap(false);
    else if (bookOpen) toggleBook(false);
    else if (photo) togglePhoto(false);
  } else if (e.code === 'KeyQ' && !e.repeat) {
    // en foto, Q y E bajan y suben la cámara
    if (!WALK.on && !photo) toggleLow();
  } else if (e.code === 'KeyR' && !e.repeat) {
    if ((!WALK.on || CANOE.on) && !photo) resetCar();
  } else if (e.code === 'KeyB' && !e.repeat) {
    if (WALK.on) endWalk();
    else startWalk();
  } else if (e.code === 'KeyM' && !e.repeat) toggleMap();
  else if (e.code === 'Space') {
    e.preventDefault();
    if (!e.repeat) {
      const an = $('#announce');
      if (an && an.classList.contains('sp') && an.classList.contains('show')) closeAnn();
      else if (photo) shoot();
    }
  }
  if (e.code.startsWith('Arrow')) e.preventDefault();
});
addEventListener('keyup', e => {
  keys[e.code] = false;
});
addEventListener('blur', () => {
  for (const c in keys) keys[c] = false;
});
$('#bCam').onclick = () => togglePhoto();
$('#bBook').onclick = () => toggleBook();
$('#bLow').onclick = toggleLow;
function camToggle() {
  if (camLock) {
    camLock = false;
    CAMPAN.x = CAMPAN.z = 0;
    camOrbit = 0;
    camTilt = 0;
  } else {
    camLock = true;
    toastOnce(
      'camlibre',
      '🎥 Cámara libre: queda donde la dejes. Girala arrastrando; otro toque (o doble toque en la pantalla) vuelve a seguir a la camioneta.',
      30
    );
  }
}
$('#camMode').onclick = e => {
  e.stopPropagation();
  camToggle();
};
{
  let qt = 0;
  $('#qHud').onclick = e => {
    e.stopPropagation();
    const n = performance.now();
    if (n - qt < 450) {
      qt = 0;
      qCycle();
    } else qt = n;
  };
}
$('#bSnd').onclick = () => toggleMute();
$('#bClose').onclick = () => toggleBook(false);
$('#shoot').addEventListener('pointerdown', e => {
  e.preventDefault();
  e.stopPropagation();
  shoot();
});
$('#diveBtn').onclick = () => {
  if (DIVE.near && SAVE.mask) startDive(DIVE.near);
};
$('#microBtn').onclick = () => {
  if (SCOPE.near) openScope(SCOPE.near);
};
$('#scopeClose').onclick = closeScope;
{
  const bc = $('#bigc'),
    tip = $('#mapTip');
  bc.addEventListener('mousemove', e => {
    const P = window._mapPts;
    if (!P) {
      tip.style.display = 'none';
      return;
    }
    const r = bc.getBoundingClientRect(),
      S = bc.width,
      wx = ((e.clientX - r.left) * S) / r.width,
      wy = ((e.clientY - r.top) * S) / r.height;
    let best = null,
      bd = 16 * (S / r.width);
    for (const q of P) {
      const d = Math.hypot(q.px - wx, q.py - wy);
      if (d < bd) {
        bd = d;
        best = q;
      }
    }
    if (best) {
      tip.textContent = best.t;
      tip.style.left = e.clientX + 'px';
      tip.style.top = e.clientY + 'px';
      tip.style.display = 'block';
      bc.style.cursor = 'pointer';
    } else {
      tip.style.display = 'none';
      bc.style.cursor = '';
    }
  });
  bc.addEventListener('mouseleave', () => {
    tip.style.display = 'none';
  });
}
const mkJoy = (id, fx, fy) => {
  const jy = $(id),
    kn = jy.querySelector('i');
  let pid = null;
  const upd = e => {
    const r = jy.getBoundingClientRect(),
      R = r.width / 2;
    let x = (e.clientX - (r.left + R)) / R,
      y = (e.clientY - (r.top + R)) / R;
    const l = Math.hypot(x, y);
    if (l > 1) {
      x /= l;
      y /= l;
    }
    T[fx] = x;
    T[fy] = -y;
    kn.style.transform = `translate(${x * R * 0.55}px,${y * R * 0.55}px)`;
  };
  jy.addEventListener('pointerdown', e => {
    e.preventDefault();
    e.stopPropagation();
    pid = e.pointerId;
    jy.setPointerCapture(pid);
    upd(e);
  });
  jy.addEventListener('pointermove', e => {
    if (e.pointerId === pid) {
      e.stopPropagation();
      upd(e);
    }
  });
  const up = e => {
    if (e.pointerId !== pid) return;
    pid = null;
    T[fx] = 0;
    T[fy] = 0;
    kn.style.transform = '';
  };
  jy.addEventListener('pointerup', up);
  jy.addEventListener('pointercancel', up);
};
// buceando: el joystick izquierdo mueve (como W A S D) y el derecho gira la cámara (como las flechas)
mkJoy('#joy', 'moveX', 'moveY');
mkJoy('#joyR', 'lookX', 'lookY');
{
  const wh = $('#wheel'),
    sv = wh.querySelector('svg');
  let pid = null,
    a0 = 0;
  const ang = e => {
    const r = wh.getBoundingClientRect();
    return Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2)));
  };
  const set = a => {
    const d = Math.max(-1.6, Math.min(1.6, a)),
      u = Math.min(1, Math.abs(d) / 1.35),
      c = u < 0.06 ? 0 : Math.pow((u - 0.06) / 0.94, 1.9);
    T.steerA = -Math.sign(d) * c;
    sv.style.transform = 'rotate(' + d * 57.3 + 'deg)';
  };
  let acc = 0,
    last = 0;
  const far = e => {
    const r = wh.getBoundingClientRect();
    return Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)) > r.width * 0.12;
  };
  let x0 = 0;
  wh.addEventListener('pointerdown', e => {
    e.preventDefault();
    e.stopPropagation();
    pid = e.pointerId;
    wh.setPointerCapture(pid);
    x0 = e.clientX;
    acc = 0;
    set(0);
  });
  wh.addEventListener('pointermove', e => {
    if (e.pointerId !== pid) return;
    e.stopPropagation();
    const r = wh.getBoundingClientRect();
    acc = Math.max(-1.6, Math.min(1.6, ((e.clientX - x0) / (r.width * 0.45)) * 1.6));
    set(acc);
  });
  const up = e => {
    if (e.pointerId !== pid) return;
    pid = null;
    T.steerA = 0;
    sv.style.transform = 'rotate(0deg)';
  };
  wh.addEventListener('pointerup', up);
  wh.addEventListener('pointercancel', up);
}
$('#partyBook').onclick = () => {
  const k = $('#party').dataset.kind,
    T = {
      bichos: 'portada',
      lugares: 'lugares',
      peces: 'agua',
      buceo: 'agua',
      micro: 'micro',
      medal: 'portada',
      hallazgos: 'hallazgos',
      hall: 'hallazgos',
      alero: 'hallazgos'
    };
  $('#party').classList.remove('show');
  if (photo) togglePhoto(false);
  if (SCOPE.on) closeScope();
  toggleBook(true);
  goTab(T[k] || 'portada');
};
$('#photoExit').onclick = () => togglePhoto(false);
$('#gear').onclick = () => {
  if (!WALK.on) toggleLow();
};
$('#resetBtn').onclick = () => {
  if (!WALK.on || CANOE.on) resetCar();
};
{
  const FB_MAIL = 'insightrealitycontact@gmail.com';
  const info = () => {
    const v = (document.querySelector('[data-ver]') || {}).textContent || '';
    return `\n\n— Safari Gaucho ${v} · ${navigator.userAgent} · ${innerWidth}×${innerHeight}`;
  };
  const txt = () => ($('#fbText').value || '').trim();
  $('#fbGit').onclick = () => {
    const t = txt();
    if (!t) {
      toast('Escribí algo primero 🙂');
      return;
    }
    const title = t.split('\n')[0].slice(0, 70);
    window.open(
      'https://github.com/pavlko/4x4natural/issues/new?title=' +
        encodeURIComponent(title) +
        '&body=' +
        encodeURIComponent(t + info()),
      '_blank'
    );
  };
  const sendShare = () => {
    const t = txt();
    if (!t) {
      toast('Escribí algo primero 🙂');
      return;
    }
    const body = t + info() + '\n\nPara: ' + FB_MAIL;
    if (navigator.share) {
      navigator.share({title: 'Safari Gaucho: sugerencia', text: body}).catch(() => {});
    } else {
      location.href =
        'mailto:' +
        FB_MAIL +
        '?subject=' +
        encodeURIComponent('Safari Gaucho: ' + t.split('\n')[0].slice(0, 60)) +
        '&body=' +
        encodeURIComponent(t + info());
    }
  };
  $('#fbShare').onclick = sendShare;
  const _m = () => {
    const t = txt();
    if (!t) {
      toast('Escribí algo primero 🙂');
      return;
    }
    location.href =
      'mailto:' +
      FB_MAIL +
      '?subject=' +
      encodeURIComponent('Safari Gaucho: ' + t.split('\n')[0].slice(0, 60)) +
      '&body=' +
      encodeURIComponent(t + info());
  };
  const _c = () => {
    const t = txt();
    if (!t) {
      toast('Escribí algo primero 🙂');
      return;
    }
    navigator.clipboard &&
      navigator.clipboard
        .writeText(t + info())
        .then(() => toast('Copiado ✓'))
        .catch(() => toast('No se pudo copiar'));
  };
  $('#fbText').addEventListener('keydown', e => e.stopPropagation());
}
$('#climbBtn').onclick = climbAlero;
$('#walkBtn').onclick = startWalk;
$('#canoeBtn').onclick = enterCanoe;
$('#carBtn').onclick = endWalk;
$('#slowBtn').onclick = () => {
  WALK.run = !WALK.run;
};
$('#announce').addEventListener('pointerdown', e => {
  if (e.target.closest && e.target.closest('.anshare')) {
    e.stopPropagation();
    closeAnn();
    try {
      doShare();
    } catch (_) {}
    return;
  }
  if (ANN_GO) {
    e.stopPropagation();
    openGoto(ANN_GO);
  } else if ($('#announce').classList.contains('sticky')) {
    e.stopPropagation();
    closeAnn();
  }
});
$('#scopeCv').addEventListener('pointerdown', scopeTap);
$('#backCar').onclick = () => {
  if (DIVE.on) togglePhoto(false);
};
$('#shareBtn').onclick = () => doShare();
$('#bShot').onclick = screenShot;
$('#smCopy').onclick = shareCopy;
$('#smMail').onclick = shareMail;
$('#smWA').onclick = shareWA;
$('#smX').onclick = () => $('#shareMenu').classList.remove('show');
$('#bMap').onclick = () => toggleMap();
$('#mapwrap').onclick = () => toggleMap();
$('#bMapClose').onclick = () => toggleMap(false);
$('#bReset').onclick = () => resetCar();
$('#bigmap').addEventListener('click', e => {
  if (e.target.id === 'bigmap') toggleMap(false);
});
// arrastrar para mirar
let lastP = null;
const cv = $('#c');
const PTR = new Map();
let pinch = null;
const CAMPAN = {x: 0, z: 0};
let panM = null;
cv.addEventListener('contextmenu', e => e.preventDefault());
function panBy(dx, dy) {
  const yaw = car.h + camOrbit,
    sc = 0.035 * camZoom * (WALK.on ? 0.5 : 1);
  const rx = Math.cos(yaw),
    rz = -Math.sin(yaw),
    fx = -Math.sin(yaw),
    fz = -Math.cos(yaw);
  CAMPAN.x += (-dx * rx + dy * fx) * sc;
  CAMPAN.z += (-dx * rz + dy * fz) * sc;
  const l = Math.hypot(CAMPAN.x, CAMPAN.z),
    R = WALK.on ? 12 : 25;
  if (l > R) {
    CAMPAN.x *= R / l;
    CAMPAN.z *= R / l;
  }
  camLock = true;
}
function pinchMid() {
  const p = [...PTR.values()];
  return [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2];
}
function pinchDist() {
  const p = [...PTR.values()];
  return Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]);
}
cv.addEventListener('pointerdown', e => {
  PTR.set(e.pointerId, [e.clientX, e.clientY]);
  if (PTR.size === 1) {
    const now = performance.now();
    if (now - lastTap[0] < 320 && Math.hypot(e.clientX - lastTap[1], e.clientY - lastTap[2]) < 40) {
      lastTap = [0, 0, 0];
      if (photo) shoot();
      else camToggle();
    } else lastTap = [now, e.clientX, e.clientY];
  }
  cv.setPointerCapture(e.pointerId);
  if (PTR.size === 2) {
    pinch = {d: pinchDist(), fov: photoFov, z: camZoom, m: pinchMid(), m0: pinchMid(), mode: null};
    dragging = false;
    lastP = null;
  } else if (e.button === 2 && !photo) {
    panM = [e.clientX, e.clientY];
    dragging = false;
  } else {
    dragging = true;
    lastP = [e.clientX, e.clientY];
  }
});
function ptrUp(e) {
  PTR.delete(e.pointerId);
  panM = null;
  if (PTR.size < 2) pinch = null;
  if (PTR.size === 0) {
    dragging = false;
    lastP = null;
  } else if (PTR.size === 1) {
    const p = [...PTR.values()][0];
    lastP = [p[0], p[1]];
    dragging = true;
  }
}
cv.addEventListener('pointermove', e => {
  if (PTR.has(e.pointerId)) PTR.set(e.pointerId, [e.clientX, e.clientY]);
  if (panM) {
    panBy(e.clientX - panM[0], e.clientY - panM[1]);
    panM = [e.clientX, e.clientY];
    return;
  }
  if (pinch && PTR.size === 2) {
    const d = pinchDist();
    if (photo) {
      photoFov = Math.max(3.4, Math.min(130, (pinch.fov * pinch.d) / Math.max(d, 1)));
    } else {
      const m = pinchMid();
      if (!pinch.mode) {
        const dd = Math.abs(d - pinch.d),
          dm = Math.hypot(m[0] - pinch.m0[0], m[1] - pinch.m0[1]);
        if (dd > 14 && dd > dm * 0.8) pinch.mode = 'zoom';
        else if (dm > 22 && dm > dd * 1.6) pinch.mode = 'pan';
      }
      if (pinch.mode === 'zoom') camZoom = Math.max(0.35, Math.min(zoomMax(), (pinch.z * pinch.d) / Math.max(d, 1)));
      else if (pinch.mode === 'pan') panBy(m[0] - pinch.m[0], m[1] - pinch.m[1]);
      pinch.m = m;
    }
    return;
  }
  if (!dragging || !lastP) return;
  const dx = e.clientX - lastP[0],
    dy = e.clientY - lastP[1];
  lastP = [e.clientX, e.clientY];
  if (WALK.hold) return;
  if (photo) {
    const f = photoFov / 55;
    photoYaw -= dx * 0.0042 * f;
    photoPitch = Math.max(-1.35, Math.min(1.4, photoPitch - dy * 0.0042 * f));
  } else if (WALK.on && !camLock) {
    car.h -= dx * 0.006;
    car.mh = car.h;
    camTilt = Math.max(-0.8, Math.min(1.12, camTilt + dy * 0.005));
  } else {
    camOrbit -= dx * 0.006;
    camTilt = Math.max(-0.8, Math.min(1.12, camTilt + dy * 0.005));
  }
});
cv.addEventListener('pointerup', ptrUp);
cv.addEventListener('pointercancel', ptrUp);
cv.addEventListener(
  'wheel',
  e => {
    e.preventDefault();
    if (photo) {
      photoFov = Math.max(3.4, Math.min(130, photoFov * (e.deltaY > 0 ? 1.12 : 0.89)));
    } else camZoom = Math.max(0.35, Math.min(zoomMax(), camZoom * (e.deltaY > 0 ? 1.1 : 0.91)));
  },
  {passive: false}
);
// táctil
if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
  $('#touch').classList.add('show');
  document.body.classList.add('tactil');
}
// mientras haya un cartel (aviso) arriba, la pista se esconde: los dos van en el mismo lugar
{
  const t = $('#toasts');
  if (t)
    new MutationObserver(() => document.body.classList.toggle('hayAviso', !!t.querySelector('.toast'))).observe(t, {
      childList: true
    });
}
// Botones de abajo, acomodados en fila sin huecos (los que no se ven no ocupan lugar):
// - modos: 📷, salir del agua (buceando), 🚙, 🚶, 🐢, bucear, micro, canoa, alineados a la izquierda;
// - Recargar, Seguir y Sonido como un conjunto: en la compu y en horizontal en una fila al lado del
//   cuentakilómetros (los modos arrancan encima de Recargar en horizontal); en vertical en dos líneas
//   entre el volante y los pedales, con Seguir solo arriba.
{
  const B = id => $('#' + id),
    modos = ['photoExit', 'bCam', 'backCar', 'carBtn', 'walkBtn', 'slowBtn', 'diveBtn', 'microBtn', 'canoeBtn']
      .map(B)
      .filter(Boolean),
    reset = B('resetBtn'),
    seguir = B('camMode'),
    sonido = B('bSnd'),
    gauge = B('gauge'),
    wheel = B('wheel'),
    tU = B('tU'),
    seVe = e => e && getComputedStyle(e).display !== 'none',
    fija = (e, prop, v) => {
      if (e.style.getPropertyValue(prop) !== v) e.style.setProperty(prop, v, 'important');
    },
    abajo = px => 'calc(env(safe-area-inset-bottom, 0px) + ' + Math.round(px) + 'px)',
    // con abajo: distancia al borde de abajo (más el margen seguro); con arriba: posición desde arriba
    poner = (e, left, {abajo: ab, arriba} = {}) => {
      fija(e, 'left', Math.round(left) + 'px');
      fija(e, 'right', 'auto');
      fija(e, 'top', arriba != null ? Math.round(arriba) + 'px' : 'auto');
      fija(e, 'bottom', arriba != null ? 'auto' : abajo(ab));
    },
    SEP = 8;
  const acomodar = () => {
    const tactil = document.body.classList.contains('tactil'),
      apaisado = tactil && innerWidth > innerHeight && innerHeight <= 520,
      vertical = tactil && innerWidth < innerHeight && innerWidth <= 700,
      g = seVe(gauge) ? gauge.getBoundingClientRect() : null,
      // caminando no hay cuentakilómetros: el conjunto va abajo a la izquierda, donde estaba él
      sinG = !g || !g.width,
      gv = {right: 2, top: innerHeight - 68, bottom: innerHeight - 12, height: 56};
    let x0 = 12,
      modosAbajo = null;
    // conjunto Recargar · Sonido · Seguir
    const grupo = [reset, sonido, seguir].filter(seVe);
    // pantalla táctil grande (compu con touch, tablet): volante encima del cuentakilómetros como en el
    // celular horizontal, pero con lugar de sobra: el conjunto va a la derecha del cuentakilómetros y
    // los modos quedan encima del volante
    const grande = tactil && !apaisado && !vertical;
    if (!tactil || apaisado || grande) {
      {
        const gg = sinG ? gv : g;
        let x = gg.right + 10;
        x0 = apaisado ? x : 12;
        // en horizontal apoyados abajo como el cuentakilómetros; en la compu centrados con él
        const arriba = apaisado ? gg.bottom - 56 : gg.top + gg.height / 2 - 28;
        for (const e of grupo) {
          poner(e, x, {arriba});
          x += e.getBoundingClientRect().width + SEP;
        }
      }
    } else if (vertical && tU) {
      // centro entre el volante y los pedales (si el volante no está, caminando, se usa dónde estaría)
      const wr = wheel ? wheel.getBoundingClientRect() : null;
      if (wr && wr.width) acomodar.volante = wr.right;
      const tr = tU.getBoundingClientRect(),
        cx = tr.width ? ((acomodar.volante || 164) + tr.left) / 2 : innerWidth / 2,
        linea = (fila, ab) => {
          const ancho =
            fila.reduce((a, e) => a + e.getBoundingClientRect().width, 0) + SEP * Math.max(0, fila.length - 1);
          let x = cx - ancho / 2;
          for (const e of fila) {
            poner(e, x, {abajo: ab});
            x += e.getBoundingClientRect().width + SEP;
          }
        };
      if (seVe(reset)) {
        // con Recargar: dos líneas, Seguir solo arriba
        linea([reset, sonido].filter(seVe), 148);
        if (seVe(seguir)) linea([seguir], 148 + 56 + SEP);
      } else if (sinG) {
        // caminando (sin Recargar ni cuentakilómetros): Sonido y Seguir en una línea, abajo a la izquierda
        // (si el minimapa quedaría debajo, la línea sube justo por encima de él)
        const fila = [sonido, seguir].filter(seVe), // Sonido primero, Seguir a su derecha
          ancho = fila.reduce((a, e) => a + e.getBoundingClientRect().width + SEP, 0),
          mw = B('mapwrap'),
          mr = seVe(mw) ? mw.getBoundingClientRect() : null,
          ab = mr && mr.width && mr.left < 12 + ancho ? innerHeight - mr.top + SEP : 12;
        let x = 12;
        for (const e of fila) {
          poner(e, x, {abajo: ab});
          x += e.getBoundingClientRect().width + SEP;
        }
        modosAbajo = ab + 56 + SEP; // y los modos justo encima
      } else linea([seguir, sonido].filter(seVe), 148);
    }
    // foto desde la canoa: el joystick «mover» va arriba del timón, y los modos (🛶) a su derecha
    const pj = document.getElementById('phJoy');
    if (pj) {
      const wr =
        document.body.classList.contains('canoe') && seVe(pj) && seVe(wheel) ? wheel.getBoundingClientRect() : null;
      if (wr && wr.width) {
        fija(pj, 'bottom', Math.round(innerHeight - wr.top + 24) + 'px');
        const jr = pj.getBoundingClientRect();
        x0 = jr.right + SEP;
        modosAbajo = innerHeight - (jr.top + jr.height / 2) - 28;
      } else if (pj.style.getPropertyValue('bottom')) pj.style.removeProperty('bottom');
    }
    // sin cuentakilómetros ni nada del conjunto abajo (por ejemplo en modo foto): los modos van abajo de todo a la izquierda
    if (modosAbajo == null && !vertical && sinG && !grupo.length) modosAbajo = 12;
    // buceando (asomado, con el botón para salir del agua): en el celular vertical justo encima del joystick
    // izquierdo (o a su lado si arriba no entra por la barra del aire); en las demás pantallas abajo de todo a la izquierda
    if (document.body.classList.contains('diving')) {
      const joy = document.getElementById('joy'),
        jr = vertical && joy && seVe(joy) ? joy.getBoundingClientRect() : null;
      if (jr && jr.width) {
        const aire = document.getElementById('air'),
          ar = aire && seVe(aire) ? aire.getBoundingClientRect() : {bottom: 0};
        if (jr.top - SEP - 56 > ar.bottom + SEP) modosAbajo = innerHeight - jr.top + SEP;
        else {
          x0 = jr.right + SEP;
          modosAbajo = innerHeight - jr.bottom;
        }
      } else {
        x0 = 12;
        modosAbajo = 12;
      }
    }
    // fila de modos
    const paso = apaisado ? 6 : 8;
    let x = x0;
    for (const e of modos) {
      if (!seVe(e)) continue;
      fija(e, 'left', Math.round(x) + 'px');
      if (modosAbajo != null) fija(e, 'bottom', abajo(modosAbajo));
      else if (e.style.getPropertyValue('bottom')) e.style.removeProperty('bottom');
      x += 56 + paso;
    }
  };
  let pend = 0;
  const pedir = () => {
    if (!pend) pend = requestAnimationFrame(() => ((pend = 0), acomodar()));
  };
  new MutationObserver(pedir).observe(document.body, {attributes: true, attributeFilter: ['class']});
  for (const e of [...modos, reset, seguir, sonido])
    if (e)
      new MutationObserver(pedir).observe(e, {
        attributes: true,
        attributeFilter: ['class'],
        childList: true,
        characterData: true,
        subtree: true
      });
  addEventListener('resize', pedir);
  setInterval(acomodar, 300);
  pedir();
}
for (const [id, key] of [
  ['tL', 'left'],
  ['tR', 'right'],
  ['tU', 'up'],
  ['tD', 'down']
]) {
  const el = $('#' + id);
  const thr = e => {
    if (key !== 'up') return;
    const r = el.getBoundingClientRect();
    const fr = 1 - (e.clientY - r.top) / r.height;
    T.thrA = Math.max(0.3, Math.min(1, 0.3 + fr * 1.0));
  };
  const on = e => {
      e.preventDefault();
      T[key] = 1;
      el.classList.add('on');
      try {
        el.setPointerCapture(e.pointerId);
      } catch (_) {}
      thr(e);
    },
    off = e => {
      T[key] = 0;
      el.classList.remove('on');
    };
  el.addEventListener('pointermove', e => {
    if (T[key]) thr(e);
  });
  el.addEventListener('pointerdown', on);
  el.addEventListener('pointerup', off);
  el.addEventListener('pointercancel', off);
  el.addEventListener('pointerleave', off);
}

const Z = {in: 0, out: 0};
for (const [id, key] of [
  ['zIn', 'in'],
  ['zOut', 'out']
]) {
  const el = $('#' + id);
  const on = e => {
      e.preventDefault();
      Z[key] = 1;
      el.classList.add('on');
    },
    off = () => {
      Z[key] = 0;
      el.classList.remove('on');
    };
  el.addEventListener('pointerdown', on);
  el.addEventListener('pointerup', off);
  el.addEventListener('pointercancel', off);
  el.addEventListener('pointerleave', off);
  el.addEventListener('contextmenu', e => e.preventDefault());
}