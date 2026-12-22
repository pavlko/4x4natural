// ===== FESTEJO =====
const SP_ICON = {
  hormiga: '🏔️',
  viudita: '🤝',
  dragon: '🤝',
  hornero: '🏠',
  bigua: '🐟',
  garza: '🕊️',
  espatula: '🕊️',
  nandu: '🐣',
  mulita: '🕳️',
  tero: '🥚',
  lobito: '🌊',
  carpincho: '🌊',
  yacare: '🌊',
  sirir: '🌊'
};
const SP_LABEL = {
  hormiga: 'Hormigas con su hormiguero',
  pava: 'Pava comiendo frutos de pindó',
  viudita: 'Viudita con los dragones',
  hornero: 'Nido de barro del hornero',
  bigua: 'Biguá pescando bajo el agua',
  garza: 'Garza en vuelo',
  espatula: 'Espátula en vuelo',
  nandu: 'Ñandú con charabones',
  mulita: 'Cueva de la mulita',
  tero: 'Nido del tero',
  lobito: 'Lobito bajo el agua',
  carpincho: 'Carpincho nadando',
  yacare: 'Yacaré bajo el agua',
  sirir: 'Patos vistos desde abajo del agua'
};
function MEDALS() {
  const L = [
    {
      id: 'race',
      icon: '🏁',
      name: 'El rápido de la pradera',
      hint: 'Ganale una carrera al ñandú',
      got: !!SAVE.raceWins,
      go: 'portada',
      k: 'l'
    },
    {
      id: 'nest',
      icon: '🥚',
      name: 'Los huevos del tero',
      hint: 'Encontrá el nido de los teros',
      got: !!SAVE.nest,
      go: 'portada',
      k: 'l'
    },
    {
      id: 'puma',
      icon: '🐾',
      name: 'El fantasma de la sierra',
      hint: 'El fantasma de la sierra',
      got: !!SAVE.found.puma,
      go: 'portada',
      k: 'l'
    },
    {
      id: 'barro',
      icon: '🛞',
      name: 'Baqueano del barro',
      hint: 'Cruzá el barrial de punta a punta',
      got: !!SAVE.mudWin,
      go: 'portada',
      k: 'l'
    }
  ];
  for (const id of Object.keys(SPECIALS)) {
    const sp = SPECIES.find(q => q.id === id);
    if (!sp) continue;
    if (!SAVE.mask && ['bigua', 'lobito', 'yacare', 'sirir', 'carpincho'].includes(id)) continue;
    const f = SAVE.found[id];
    L.push({
      id: 'sp-' + id,
      icon: SP_ICON[id] || '✦',
      name: SP_LABEL[id] || sp.name,
      got: !!(f && (f.flyImg || (f.x2 && f.x2.img) || (id === 'tero' && SAVE.nest))),
      go: sp.grp || 'aves',
      k: 's'
    });
  }
  return L;
}
function medalSVG(m) {
  const id = 'mg' + m.id.replace(/[^a-z0-9]/gi, '');
  return `<svg viewBox="0 0 100 120" width="100%" height="100%"><defs><radialGradient id="${id}" cx="40%" cy="35%" r="70%"><stop offset="0" stop-color="${m.got ? '#fbe7a1' : '#9a958c'}"/><stop offset=".6" stop-color="${m.got ? '#d9a83a' : '#6e6a62'}"/><stop offset="1" stop-color="${m.got ? '#8a5f14' : '#4a4740'}"/></radialGradient></defs>${m.got ? `<path d="M30 70 L20 118 L36 108 L44 118 L50 74 Z" fill="${m.k === 'l' ? '#c8302a' : '#2f6f9a'}"/><path d="M70 70 L80 118 L64 108 L56 118 L50 74 Z" fill="${m.k === 'l' ? '#a82420' : '#245a80'}"/>` : ''}<circle cx="50" cy="48" r="40" fill="url(#${id})" stroke="${m.got ? '#7a5410' : '#3a3833'}" stroke-width="3"/><circle cx="50" cy="48" r="31" fill="none" stroke="${m.got ? '#fff3c4' : '#8a857c'}" stroke-width="1.5" stroke-dasharray="3 3"/><text x="50" y="60" text-anchor="middle" font-size="34">${m.got ? m.icon : '?'}</text></svg>`;
}
const PL_ICON = {
  vado: '🌊',
  tapera: '🌳',
  palmar: '🌴',
  quebrada: '🌿',
  gruta: '🔥',
  laguna: '🪷',
  valle: '⛰️',
  laguna2: '🦩',
  cascada: '💧',
  pozo: '🤿',
  manantial: '🫧',
  casita: '🛖',
  barrial: '🐸',
  monte: '🌲'
};
function stampSVG(p, got, i) {
  const rot = ((i * 37) % 13) - 6,
    col = got ? ['#2f6f5a', '#8a3a2a', '#2f4f8a', '#6a4a1a'][i % 4] : '#8a857c';
  return `<svg viewBox="0 0 100 100" width="100%" height="100%" style="transform:rotate(${rot}deg)"><circle cx="50" cy="50" r="44" fill="${got ? '#f6efdc' : '#d8d2c4'}" stroke="${col}" stroke-width="4" stroke-dasharray="${got ? '0' : '5 4'}"/><circle cx="50" cy="50" r="36" fill="none" stroke="${col}" stroke-width="1.5"/><text x="50" y="${got ? 55 : 62}" text-anchor="middle" font-size="${got ? 30 : 34}" fill="${col}">${got ? PL_ICON[p.id] || '📍' : '?'}</text>${got ? `<text x="50" y="80" text-anchor="middle" font-size="9" font-weight="700" fill="${col}" font-family="Barlow Condensed,sans-serif" letter-spacing="1">SAFARI GAUCHO</text>` : ''}</svg>`;
}
function stampGrid() {
  return (
    '<div class="stamps">' +
    PLACES_AV()
      .map((p, i) => {
        const got = SAVE.places.includes(p.id);
        return `<div class="stamp${got ? ' got' : ''}" data-go="lugares" role="button" tabindex="0"><div class="simg">${stampSVG(p, got, i)}</div><span>${got ? p.name : '¿?'}</span></div>`;
      })
      .join('') +
    '</div>'
  );
}
function hzCardsHTML() {
  const H = [
    {got: !!SAVE.mask, ic: '🧰', n: 'El baúl del pescador'},
    {got: !!SAVE.micro, ic: '🔬', n: 'El microscopio'},
    {got: !!SAVE.alero, ic: '🏺', n: 'Detrás de la cascada'},
    {got: !!SAVE.hall, ic: '🔥', n: 'Los primeros habitantes'}
  ];
  return (
    '<div class="hzrow">' +
    H.map(
      h =>
        `<div class="hzc${h.got ? ' got' : ''}" data-go="hallazgos" role="button" tabindex="0"><div class="hzi">${h.got ? h.ic : '?'}</div><span>${h.got ? h.n : 'Sin descubrir'}</span></div>`
    ).join('') +
    '</div>'
  );
}
function medalGrid(list) {
  return (
    '<div class="medals">' +
    list
      .map(
        m =>
          `<div class="medal${m.got ? ' got' : ''}" data-go="${m.go}" role="button" tabindex="0"><div class="mimg">${medalSVG(m)}</div><span>${m.got || m.k === 's' ? m.name : m.hint || '¿?'}</span></div>`
      )
      .join('') +
    '</div>'
  );
}
let medalT = null;
function checkMedals() {
  const got = MEDALS().filter(m => m.got);
  if (!SAVE.medalSeen) {
    SAVE.medalSeen = got.map(m => m.id);
    try {
      localStorage.setItem(curKey(), JSON.stringify(SAVE));
    } catch (e) {}
    return;
  }
  const nw = got.filter(m => !SAVE.medalSeen.includes(m.id));
  if (!nw.length) return;
  SAVE.medalSeen.push(...nw.map(m => m.id));
  try {
    localStorage.setItem(curKey(), JSON.stringify(SAVE));
  } catch (e) {}
  window._medal = nw[0];
  setTimeout(() => celebrate('medal'), 1600);
}
const PARTY = {
  hall: [
    '🔥✋🎨',
    '¡Nuevo hallazgo!',
    () => 'Los primeros habitantes',
    'En la cueva del fogón quedaron pinturas de gente que vivió acá hace miles de años. En el cuaderno te contamos quiénes eran.'
  ],
  alero: [
    '🪢🪨',
    '¡Nuevo hallazgo!',
    () => 'Detrás de la cascada',
    'Un alero de piedra con boleadoras, una piedra con hoyuelos y lascas talladas por los primeros habitantes.'
  ],
  medal: [
    '🏅',
    '¡Medalla nueva!',
    () => (window._medal ? (window._medal.k === 'l' ? 'Logro: ' : 'Foto especial: ') + window._medal.name : ''),
    'Mirala en la portada del cuaderno.'
  ],
  bichos: [
    '🦩🦫🦉🐊',
    '¡Completaste la Libreta de fauna!',
    () => GOAL.length + ' de ' + GOAL.length + ' bichos de la libreta',
    'Fotografiaste a todos los bichos de la Libreta de fauna. Bajo el agua hay peces y otros bichos para la Bitácora de buceo. ¿Te animás a buscar los logros escondidos?'
  ],
  lugares: [
    '🏞️⛰️🌊',
    '¡Conociste todos los lugares!',
    () => PLACES_AV().length + ' de ' + PLACES_AV().length + ' lugares',
    'Recorriste la sierra, la quebrada, las lagunas y la cueva. Sos un verdadero explorador.'
  ],
  peces: [
    '🐟🫧🐟',
    '¡Fotografiaste todos los peces!',
    () => FISH.length + ' de ' + FISH.length + ' peces',
    'Conociste lo que vive bajo el agua del arroyo y las lagunas.'
  ],
  buceo: [
    '🤿🌊🐟',
    '¡Conociste los cuatro lugares de buceo!',
    () => '4 de 4 lugares de buceo',
    'Ahora podés nadar y zambullirte en cualquier parte.'
  ],
  micro: [
    '🔬🦠🔬',
    '¡Encontraste todo lo invisible!',
    () => MICRO.length + ' de ' + MICRO.length + ' con el microscopio',
    'Lo que no se ve a simple vista también vive en la sierra, el arroyo y las lagunas.'
  ]
};
function checkComplete() {
  SAVE.cel = SAVE.cel || {};
  if (SAVE.celebrated && !SAVE.cel.migr) {
    SAVE.cel.migr = 1;
    if (PLACES.every(p => SAVE.places.includes(p.id))) SAVE.cel.lugares = 1;
  }
  const q = [];
  if (!SAVE.cel.bichos && GOAL.every(s => SAVE.found[s.id])) {
    SAVE.cel.bichos = 1;
    q.push('bichos');
  }
  if (!SAVE.cel.lugares && PLACES_AV().every(p => SAVE.places.includes(p.id))) {
    SAVE.cel.lugares = 1;
    q.push('lugares');
  }
  if (!SAVE.cel.peces && FISH.every(f => (SAVE.fish || {})[f.id])) {
    SAVE.cel.peces = 1;
    q.push('peces');
  }
  if (!SAVE.cel.buceo && diveAllOk()) {
    SAVE.cel.buceo = 1;
    q.push('buceo');
  }
  if (!SAVE.cel.micro && MICRO.every(m => (SAVE.microFound || {})[m.id])) {
    SAVE.cel.micro = 1;
    q.push('micro');
  }
  if (q.length) {
    save();
    q.forEach((k, i) => setTimeout(() => celebrate(k), 1300 + i * 7000));
  }
}
function celebrate(kind) {
  const P0 = PARTY[kind || 'bichos'],
    el = $('#party');
  el.dataset.kind = kind || 'bichos';
  el.querySelector('.partyemoji').textContent = P0[0];
  el.querySelector('h2').textContent = P0[1];
  $('#partySub').textContent = P0[2]();
  el.querySelector('.partynote').textContent = P0[3];
  el.classList.add('show');
  [0, 350, 700].forEach(t => setTimeout(chime, t));
  // la noche baja desde arriba: estrellas que se encienden y titilan, y estrellas fugaces
  const cv = $('#confetti'),
    g = cv.getContext('2d'),
    dpr = Math.min(2, devicePixelRatio || 1);
  cv.width = innerWidth * dpr;
  cv.height = innerHeight * dpr;
  const W = cv.width,
    Hc = cv.height,
    t0 = performance.now(),
    tonos = ['255,255,255', '210,225,255', '255,240,215', '190,210,255'],
    S = Array.from({length: Math.round((W * Hc) / (2600 * dpr * dpr)) + 90}, () => {
      const y = Math.pow(Math.random(), 1.4) * Hc * 0.8,
        m = Math.random();
      return {
        x: Math.random() * W,
        y,
        r: (m > 0.97 ? 1.7 : m > 0.85 ? 1.1 : 0.6 + Math.random() * 0.4) * dpr,
        b: m > 0.97 ? 1 : 0.45 + Math.random() * 0.5,
        f: 0.6 + Math.random() * 2.4,
        ph: Math.random() * 6.28,
        c: tonos[(Math.random() * tonos.length) | 0]
      };
    }),
    F = [],
    // luna creciente (iluminada a la izquierda, como se ve al atardecer desde Uruguay), con la parte oscura apenas visible
    R = Math.min(W, Hc) * 0.05,
    luna = document.createElement('canvas');
  luna.width = luna.height = Math.ceil(R * 2 + 4);
  {
    const lg = luna.getContext('2d'),
      c = R + 2;
    lg.fillStyle = '#fbf3d8';
    lg.beginPath();
    lg.arc(c, c, R, 0, 6.283);
    lg.fill();
    // esbozos de los mares y algunos cráteres
    lg.fillStyle = 'rgba(150,140,120,0.22)';
    for (const [mx, my, mr] of [
      [-0.45, -0.35, 0.3],
      [-0.6, 0.1, 0.24],
      [-0.35, 0.45, 0.2],
      [-0.1, -0.05, 0.18],
      [-0.75, -0.1, 0.12]
    ]) {
      lg.beginPath();
      lg.ellipse(c + mx * R, c + my * R, mr * R, mr * R * 0.8, 0.4, 0, 6.283);
      lg.fill();
    }
    for (const [mx, my, mr] of [
      [-0.55, 0.62, 0.07],
      [-0.78, 0.32, 0.05],
      [-0.2, 0.7, 0.05],
      [-0.85, -0.42, 0.06]
    ]) {
      lg.strokeStyle = 'rgba(140,130,110,0.22)';
      lg.lineWidth = Math.max(1, R * 0.02);
      lg.beginPath();
      lg.arc(c + mx * R, c + my * R, mr * R, 0, 6.283);
      lg.stroke();
    }
    lg.globalCompositeOperation = 'destination-out';
    lg.fillStyle = '#000';
    lg.beginPath();
    lg.arc(c + R * 0.55, c - R * 0.2, R * 0.98, 0, 6.283);
    lg.fill();
    lg.globalCompositeOperation = 'destination-over';
    lg.fillStyle = 'rgba(150,165,195,0.05)';
    lg.beginPath();
    lg.arc(c, c, R, 0, 6.283);
    lg.fill();
  }
  let prox = 700;
  const step = now => {
    if (!el.classList.contains('show')) {
      g.clearRect(0, 0, W, Hc);
      return;
    }
    const t = (now - t0) / 1000,
      baja = Math.min(1, t / 2.6),
      borde = Hc * (0.15 + 0.7 * (1 - Math.pow(1 - baja, 3)));
    g.clearRect(0, 0, W, Hc);
    // cielo: azul de noche arriba que se funde hacia el horizonte
    const cielo = g.createLinearGradient(0, 0, 0, borde);
    cielo.addColorStop(0, 'rgba(4,8,22,0.97)');
    cielo.addColorStop(0.55, 'rgba(10,18,40,0.9)');
    cielo.addColorStop(1, 'rgba(18,28,52,0)');
    g.fillStyle = cielo;
    g.fillRect(0, 0, W, borde);
    // la luna baja suave y queda arriba a la derecha
    {
      const u = Math.min(1, t / 6),
        e = 1 - Math.pow(1 - u, 3),
        lx = W * (W > Hc ? 0.9 : 0.8),
        ly = -R * 2 + (Hc * 0.17 + R * 2) * e,
        halo = g.createRadialGradient(lx, ly, R * 0.6, lx, ly, R * 4.5);
      halo.addColorStop(0, 'rgba(250,240,210,' + 0.18 * e + ')');
      halo.addColorStop(1, 'rgba(250,240,210,0)');
      g.fillStyle = halo;
      g.fillRect(lx - R * 4.5, ly - R * 4.5, R * 9, R * 9);
      g.globalAlpha = 0.4 + 0.6 * e;
      g.drawImage(luna, lx - luna.width / 2, ly - luna.height / 2);
      g.globalAlpha = 1;
    }
    // estrellas: aparecen a medida que las cubre la noche
    for (const s of S) {
      if (s.y > borde * 0.92) continue;
      const ap = Math.min(1, (borde * 0.92 - s.y) / (Hc * 0.08)),
        tw = 0.65 + 0.35 * Math.sin(t * s.f + s.ph),
        a = s.b * tw * ap;
      if (s.r > 1.4 * dpr) {
        const gl = g.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 4);
        gl.addColorStop(0, 'rgba(' + s.c + ',' + a * 0.5 + ')');
        gl.addColorStop(1, 'rgba(' + s.c + ',0)');
        g.fillStyle = gl;
        g.fillRect(s.x - s.r * 4, s.y - s.r * 4, s.r * 8, s.r * 8);
      }
      g.fillStyle = 'rgba(' + s.c + ',' + a + ')';
      g.beginPath();
      g.arc(s.x, s.y, s.r, 0, 6.283);
      g.fill();
    }
    // estrellas fugaces
    if (baja > 0.5 && now - t0 > prox) {
      prox = now - t0 + 600 + Math.random() * 1400;
      const an = 0.35 + Math.random() * 0.5,
        dir = Math.random() < 0.5 ? 1 : -1,
        v = (900 + Math.random() * 700) * dpr;
      F.push({
        x: Math.random() * W,
        y: Math.random() * borde * 0.45,
        vx: Math.cos(an) * v * dir,
        vy: Math.sin(an) * v,
        l: (90 + Math.random() * 140) * dpr,
        t: 0,
        d: 0.55 + Math.random() * 0.45
      });
    }
    for (let i = F.length - 1; i >= 0; i--) {
      const f = F[i];
      f.t += 1 / 60;
      if (f.t > f.d) {
        F.splice(i, 1);
        continue;
      }
      const x = f.x + f.vx * f.t,
        y = f.y + f.vy * f.t,
        n = Math.hypot(f.vx, f.vy),
        tx = x - (f.vx / n) * f.l,
        ty = y - (f.vy / n) * f.l,
        vida = Math.sin((f.t / f.d) * Math.PI),
        cola = g.createLinearGradient(x, y, tx, ty);
      cola.addColorStop(0, 'rgba(255,255,255,' + 0.95 * vida + ')');
      cola.addColorStop(0.25, 'rgba(210,225,255,' + 0.45 * vida + ')');
      cola.addColorStop(1, 'rgba(200,215,255,0)');
      g.strokeStyle = cola;
      g.lineWidth = 1.6 * dpr;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(tx, ty);
      g.stroke();
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
// junta todas las piezas fijas de un grupo en una malla por material (menos dibujos por cuadro)
function bakeGroup(g) {
  g.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(g.matrixWorld).invert(),
    by = new Map(),
    rm = [];
  g.traverse(o => {
    if (
      !o.isMesh ||
      o.isInstancedMesh ||
      o.isSkinnedMesh ||
      Array.isArray(o.material) ||
      o.material.map ||
      o.material.vertexColors
    )
      return;
    let gg = o.geometry;
    if (!gg.attributes.position || !gg.attributes.normal) return;
    gg = gg.index ? gg.toNonIndexed() : gg.clone();
    for (const k of Object.keys(gg.attributes)) if (k !== 'position' && k !== 'normal') gg.deleteAttribute(k);
    gg.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    const mt = o.material,
      key = [
        mt.type,
        mt.color && mt.color.getHex(),
        mt.roughness,
        mt.metalness,
        mt.side,
        mt.flatShading,
        mt.transparent,
        mt.opacity,
        mt.emissive && mt.emissive.getHex(),
        mt.map && mt.map.uuid
      ].join('|');
    if (!by.has(key)) by.set(key, {gs: [], cs: false, rs: false, mat: mt});
    const e = by.get(key);
    e.gs.push(gg);
    e.cs = e.cs || o.castShadow;
    e.rs = e.rs || o.receiveShadow;
    rm.push(o);
  });
  rm.forEach(o => o.parent.remove(o));
  for (const [, e] of by) {
    const mat = e.mat;
    let n = 0;
    e.gs.forEach(q => (n += q.attributes.position.count));
    const P = new Float32Array(n * 3),
      N = new Float32Array(n * 3);
    let off = 0;
    e.gs.forEach(q => {
      P.set(q.attributes.position.array, off * 3);
      N.set(q.attributes.normal.array, off * 3);
      off += q.attributes.position.count;
      q.dispose();
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(P, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(N, 3));
    geo.computeBoundingSphere();
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = e.cs;
    m.receiveShadow = e.rs;
    g.add(m);
  }
  // los grupos vacíos que quedaron
  const empt = [];
  g.traverse(o => {
    if (o !== g && o.isGroup && !o.children.length) empt.push(o);
  });
  empt.forEach(o => o.parent && o.parent.remove(o));
  return g;
}