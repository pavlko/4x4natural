// ===== SONIDOS DE BICHOS =====
let NZB = null;
function nzBuf() {
  if (!NZB) {
    const n = AC.sampleRate;
    NZB = AC.createBuffer(1, n, n);
    const d = NZB.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
  }
  return NZB;
}
function tn(dst, t, dur, f0, f1, vol, type = 'sine', vib = 0) {
  const pm = window.PITCH || 1;
  f0 *= pm;
  f1 *= pm;
  const o = AC.createOscillator(),
    g = AC.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  if (vib) {
    const l = AC.createOscillator(),
      lg = AC.createGain();
    l.frequency.value = vib;
    lg.gain.value = f0 * 0.04;
    l.connect(lg).connect(o.frequency);
    l.start(t);
    l.stop(t + dur + 0.05);
  }
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + Math.min(0.02, dur * 0.2));
  g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
  o.connect(g).connect(dst);
  o.start(t);
  o.stop(t + dur + 0.05);
}
function nz(dst, t, dur, f, q, vol, f1) {
  const s = AC.createBufferSource();
  s.buffer = nzBuf();
  const bp = AC.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(f, t);
  if (f1) bp.frequency.exponentialRampToValueAtTime(f1, t + dur);
  bp.Q.value = q;
  const g = AC.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
  s.connect(bp).connect(g).connect(dst);
  s.start(t, Math.random() * 0.5);
  s.stop(t + dur + 0.05);
}
const CALLS = {
  tero(d, t) {
    for (let i = 0; i < 5; i++) tn(d, t + i * 0.13, 0.09, 2600, 2100, 0.45, 'square');
  },
  carpincho(d, t) {
    for (let i = 0; i < 3; i++) tn(d, t + i * 0.16, 0.08, 420, 300, 0.6, 'triangle');
    tn(d, t + 0.6, 0.35, 1400, 1700, 0.25);
  },
  nandu(d, t) {
    tn(d, t, 0.55, 120, 95, 1);
    tn(d, t + 0.7, 0.8, 100, 72, 1);
  },
  garza(d, t) {
    tn(d, t, 0.32, 320, 220, 0.45, 'sawtooth');
    nz(d, t, 0.3, 900, 2, 0.4);
  },
  zorro(d, t) {
    tn(d, t, 0.18, 950, 620, 0.6, 'triangle');
    tn(d, t + 0.3, 0.2, 1000, 600, 0.6, 'triangle');
  },
  mulita(d, t) {
    for (let i = 0; i < 4; i++) nz(d, t + i * 0.18 + Math.random() * 0.05, 0.07, 2200, 3, 0.8);
  },
  lechuza(d, t) {
    nz(d, t, 0.9, 3600, 4, 1.1, 2600);
    nz(d, t, 0.9, 5200, 6, 0.5, 4000);
  },
  yacare(d, t) {
    tn(d, t, 0.9, 62, 50, 1, 'sawtooth', 9);
    nz(d, t, 0.8, 180, 1.5, 0.5);
  },
  gato(d, t) {
    for (let i = 0; i < 14; i++) tn(d, t + i * 0.07, 0.06, 48 + (i % 2) * 10, 44, 0.5, 'sawtooth');
    nz(d, t, 1, 220, 1, 0.18);
  },
  lobito(d, t) {
    for (let i = 0; i < 3; i++) tn(d, t + i * 0.22, 0.12, 1800, 2500, 0.35);
  },
  venado(d, t) {
    nz(d, t, 0.25, 700, 1, 0.7);
    tn(d, t + 0.3, 0.3, 1300, 1050, 0.3);
  },
  espatula(d, t) {
    tn(d, t, 0.12, 520, 420, 0.3, 'square');
    tn(d, t + 0.2, 0.12, 500, 400, 0.25, 'square');
  },
  sirir(d, t) {
    for (let i = 0; i < 3; i++) {
      tn(d, t + i * 0.3, 0.13, 2400, 3000, 0.3);
      tn(d, t + i * 0.3 + 0.14, 0.1, 2900, 2300, 0.25);
    }
  },
  cuervo(d, t) {
    nz(d, t, 0.5, 1200, 1, 0.3);
  },
  cardenal(d, t) {
    for (let i = 0; i < 3; i++) tn(d, t + i * 0.18, 0.14, 2600, 3100, 0.25);
  },
  federal(d, t) {
    tn(d, t, 0.3, 1900, 2400, 0.25);
    tn(d, t + 0.35, 0.25, 2300, 1800, 0.2);
  },
  dragon(d, t) {
    for (let i = 0; i < 5; i++)
      tn(d, t + i * 0.12 + Math.random() * 0.05, 0.1, 1500 + Math.random() * 700, 1200, 0.2, 'square');
  },
  viudita(d, t) {
    tn(d, t, 0.12, 3200, 3600, 0.15);
  },
  hornero(d, t) {
    for (let i = 0; i < 9; i++) tn(d, t + i * 0.07, 0.06, 2200 + i * 60, 2400, 0.18);
    for (let i = 0; i < 7; i++) tn(d, t + 0.05 + i * 0.09, 0.06, 1700, 1900, 0.12);
  },
  chaja(d, t) {
    tn(d, t, 0.35, 620, 880, 0.55, 'sawtooth');
    tn(d, t + 0.42, 0.5, 900, 560, 0.55, 'sawtooth');
  },
  martin(d, t) {
    for (let i = 0; i < 10; i++) tn(d, t + i * 0.05, 0.04, 1800, 1500, 0.2, 'square');
  },
  lechucita(d, t) {
    tn(d, t, 0.12, 1400, 1700, 0.2);
    tn(d, t + 0.18, 0.12, 1400, 1700, 0.2);
  },
  picaflor(d, t) {
    for (let i = 0; i < 10; i++) tn(d, t + i * 0.05, 0.05, 170 + (i % 2) * 25, 160, 0.22, 'sawtooth');
  },
  abeja(d, t) {
    for (let i = 0; i < 8; i++) tn(d, t + i * 0.12, 0.14, 220 + (i % 3) * 12, 230, 0.25, 'sawtooth');
  },
  bandurria(d, t) {
    for (let i = 0; i < 4; i++) {
      tn(d, t + i * 0.22, 0.13, 1150, 1050, 0.5, 'square');
      tn(d, t + i * 0.22, 0.13, 1720, 1600, 0.18, 'sawtooth');
    }
  },
  chiricote(d, t) {
    for (let r = 0; r < 3; r++) {
      const k = t + r * 0.62;
      tn(d, k, 0.07, 1350, 1500, 0.45, 'sawtooth');
      tn(d, k + 0.1, 0.07, 1500, 1250, 0.45, 'sawtooth');
      tn(d, k + 0.22, 0.24, 980, 720, 0.5, 'sawtooth');
    }
  },
  pava(d, t) {
    // gritos fuertes y roncos, de a varios
    for (let r = 0; r < 4; r++) {
      const k = t + r * 0.42;
      tn(d, k, 0.2, 520, 430, 0.55, 'sawtooth');
      tn(d, k + 0.03, 0.17, 1040, 860, 0.2, 'square');
    }
  },
  juanchiviro(d, t) {
    const ph = [
      [1700, 0.12],
      [2300, 0.12],
      [2000, 0.16],
      [2500, 0.12],
      [1900, 0.28]
    ];
    let k = t;
    for (const [f, du] of ph) {
      tn(d, k, du, f, f * 1.06, 0.35, 'sine');
      k += du + 0.05;
    }
  },
  rana(d, t) {
    tn(d, t, 0.35, 650, 1250, 0.4, 'sawtooth', 6);
    tn(d, t + 0.3, 5.7, 1250, 1080, 0.4, 'sawtooth', 7);
  },
  bigua(d, t) {
    tn(d, t, 0.25, 140, 110, 0.6, 'sawtooth');
    tn(d, t + 0.35, 0.2, 130, 100, 0.5, 'sawtooth');
  },
  ostrero(d, t) {
    for (let i = 0; i < 7; i++) tn(d, t + i * 0.15, 0.11, 3400, 2700, 0.5, 'triangle');
  },
  gaviotin(d, t) {
    tn(d, t, 0.3, 2900, 2100, 0.38, 'sawtooth');
    tn(d, t + 0.45, 0.24, 3100, 2300, 0.32, 'sawtooth');
  },
  lobofino(d, t) {
    for (let i = 0; i < 3; i++) {
      tn(d, t + i * 0.4, 0.3, 360, 230, 0.6, 'sawtooth', 8);
      nz(d, t + i * 0.4, 0.26, 600, 2, 0.4);
    }
  },
  tucu(d, t) {
    for (let i = 0; i < 5; i++) tn(d, t + i * 0.2, 0.06, 170, 110, 0.9, 'triangle');
  },
  ballena(d, t) {
    nz(d, t, 1.5, 700, 0.7, 1.2, 260);
    tn(d, t + 0.1, 1.2, 90, 60, 0.5, 'triangle');
  },
  tortugav(d, t) {
    nz(d, t, 0.45, 1100, 1, 0.4, 500);
  },
  aguila(d, t) {
    tn(d, t, 0.35, 1800, 2300, 0.35, 'sawtooth');
    tn(d, t + 0.45, 0.5, 2200, 1600, 0.35, 'sawtooth');
  }
};
const CALL_R = {
  ostrero: 90,
  gaviotin: 80,
  lobofino: 90,
  tucu: 28,
  ballena: 300,
  tortugav: 35,
  abeja: 45,
  bandurria: 110,
  chiricote: 95,
  juanchiviro: 70,
  pava: 90,
  rana: 45,
  martin: 50,
  lechucita: 30,
  picaflor: 18,
  hornero: 40,
  chaja: 110,
  cardenal: 45,
  federal: 50,
  dragon: 60,
  viudita: 35,
  bigua: 45,
  espatula: 55,
  sirir: 70,
  cuervo: 55,
  aguila: 170,
  nandu: 95,
  lechuza: 85,
  yacare: 75,
  mulita: 32,
  tero: 80,
  carpincho: 60,
  garza: 60,
  zorro: 75,
  gato: 60,
  lobito: 65,
  venado: 80
};
const CALL_SOFT = {
  tero: 0.5,
  chaja: 0.55,
  bandurria: 0.45,
  chiricote: 0.5,
  abeja: 0.55,
  cuervo: 0.7,
  rana: 0.65,
  picaflor: 0.7,
  gato: 0.8,
  lechucita: 0.75,
  martin: 0.75,
  yacare: 0.7,
  carpincho: 0.8
};
let EVOL = (() => {
  try {
    const v = parseFloat(localStorage.getItem('sg_evol'));
    return isNaN(v) ? 1 : v;
  } catch (e) {
    return 1;
  }
})();
let BVOL = (() => {
    try {
      const v = parseFloat(localStorage.getItem('sg_bvol'));
      return isNaN(v) ? 1 : v;
    } catch (e) {
      return 1;
    }
  })(),
  lastCallAt = 0;
function playCall(a, dist) {
  if (AC.currentTime - lastCallAt < 1.4) return;
  lastCallAt = AC.currentTime;
  window.PITCH = 0.93 + Math.random() * 0.14;
  const t = AC.currentTime + 0.02 + Math.random() * 0.15,
    vol =
      Math.pow(1 - dist / CALL_R[a.sp.id], 1.4) *
      0.55 *
      (1 - (window.CAVEF || 0) * 0.9) *
      (CALL_SOFT[a.sp.id] || 1) *
      BVOL;
  if (vol <= 0.003) return;
  const g = AC.createGain();
  g.gain.value = vol;
  let out = g;
  if (AC.createStereoPanner) {
    const p = AC.createStereoPanner();
    const ref = photo ? photoYaw : car.h + camOrbit;
    const d = Math.atan2(-(a.x - car.x), -(a.z - car.z)) - ref;
    p.pan.value = -Math.sin(d) * 0.85;
    g.connect(p);
    out = p;
  }
  out.connect(AC.destination);
  try {
    CALLS[a.sp.id](g, t);
  } catch (e) {}
  window.PITCH = 1;
  setTimeout(
    () => {
      try {
        out.disconnect();
        g.disconnect();
      } catch (e) {}
    },
    a.sp.id === 'rana' ? 7000 : 3000
  );
}
function playAlarm(a, dist) {
  if (!AC || muted) return;
  const t = AC.currentTime + 0.02,
    vol = Math.max(0.05, Math.pow(Math.max(0, 1 - dist / 90), 1.2) * 0.6);
  const g = AC.createGain();
  g.gain.value = vol;
  g.connect(AC.destination);
  try {
    for (let i = 0; i < 5; i++) tn(g, t + i * 0.11, 0.07, 2600, 3400, 0.6, 'square');
  } catch (e) {}
  setTimeout(() => {
    try {
      g.disconnect();
    } catch (e) {}
  }, 1500);
  toastOnce('viualarma', 'La viudita te vio primero: dio la alarma y voló… y los dragones la siguieron.', 40);
}
function updateCalls(dt) {
  if (!AC || muted || mapOpen || bookOpen) return;
  if (AC.state === 'suspended') AC.resume();
  for (const a of animals) {
    if (!a.g.visible || a.sp.hab === 'air' || !CALL_R[a.sp.id]) continue;
    const dist = Math.hypot(car.x - a.x, car.z - a.z),
      R = CALL_R[a.sp.id];
    if (dist > R) {
      a.callT = Math.min(a.callT === undefined ? 2 : a.callT, 1.5 + Math.random() * 2);
      continue;
    }
    a.callT = (a.callT === undefined ? Math.random() * 2 : a.callT) - dt;
    if (a.callT <= 0) {
      playCall(a, dist);
      a.callT =
        (8 + Math.random() * 8) * Math.sqrt(a.sp.spots.length || 1) * ((CALL_SOFT[a.sp.id] || 1) < 0.7 ? 1.5 : 1);
    }
  }
}