// ===== JUGADORES =====
let posT = 0,
  BUCEO_PEND = null;
// si se cerró el juego buceando, al tocar Explorar se vuelve al agua en el mismo lugar
function retomarBuceo() {
  const b = BUCEO_PEND;
  BUCEO_PEND = null;
  if (!b || DIVE.on) return;
  const d = b.id === 'gen' ? (b.s ? genDive(b.s[0], b.s[1], false) : null) : DIVES.find(q => q.id === b.id);
  if (!d || (d.req && !SAVE[d.req])) return;
  startDive(d);
  DIVE.pos.set(b.x, b.y, b.z);
  photoYaw = b.g || photoYaw;
}
// se guardan la camioneta, la persona (si se estaba caminando) y la canoa (si no está en su orilla), con el modo
function savePos() {
  const r = q => ({x: +q.x.toFixed(1), z: +q.z.toFixed(1), h: +(q.h || 0).toFixed(2)}),
    d = r(WALK.on ? PARK : car);
  if (WALK.on) {
    d.m = CANOE.on ? 'canoa' : 'caminar';
    if (!CANOE.on) d.w = r(car);
  }
  if (CANOE.ok && !CANOE.moored) d.c = r(CANOE);
  if (DIVE.on && DIVE.d)
    d.b = {
      id: DIVE.d.generic ? 'gen' : DIVE.d.id,
      x: +DIVE.pos.x.toFixed(1),
      y: +DIVE.pos.y.toFixed(2),
      z: +DIVE.pos.z.toFixed(1),
      g: +photoYaw.toFixed(2),
      s: DIVE.d.generic ? [+DIVE.d.start[0].toFixed(1), +DIVE.d.start[1].toFixed(1)] : null
    };
  try {
    localStorage.setItem(curKey() + '_pos', JSON.stringify(d));
  } catch (e) {}
}
function posOk(p) {
  return (
    p && isFinite(p.x) && isFinite(p.z) && H(p.x, p.z) > -1 && Math.abs(p.x) < HALF - 15 && Math.abs(p.z) < HALF - 15
  );
}
function loadPos() {
  let p = null;
  try {
    p = JSON.parse(localStorage.getItem(curKey() + '_pos') || 'null');
  } catch (e) {}
  // primero se sale del modo en que estaba el jugador anterior
  if (CANOE.on) {
    CANOE.on = false;
    document.body.classList.remove('canoe');
  }
  if (WALK.on) {
    WALK.on = false;
    WALK.goto = null;
    AV.visible = false;
    document.body.classList.remove('walking');
  }
  try {
    canoeHome();
  } catch (e) {}
  BUCEO_PEND = p && p.b && isFinite(p.b.x) && isFinite(p.b.z) ? p.b : null;
  if (posOk(p)) {
    car.x = p.x;
    car.z = p.z;
    car.h = car.mh = p.h || 0;
  } else {
    car.x = START.x;
    car.z = START.z;
    car.h = car.mh = START.h;
  }
  car.v = 0;
  car.vy = 0;
  car.thr = 0;
  car.air = false;
  car.y = H(car.x, car.z);
  car.safe = [car.x, car.z, car.h];
  truck.position.set(car.x, car.y, car.z);
  camPos.set(car.x, car.y + 5, car.z + 12);
  if (!posOk(p)) return;
  // la canoa donde quedó
  if (p.c && isFinite(p.c.x) && isFinite(p.c.z) && CANOE.ok) {
    Object.assign(CANOE, {x: p.c.x, z: p.c.z, h: p.c.h || 0, v: 0, w: 0, moored: false});
    canoePose(0, 0);
  }
  // caminando o en la canoa: la camioneta queda estacionada y se sigue desde la persona o la canoa
  const enCanoa = p.m === 'canoa' && CANOE.ok && !CANOE.moored,
    caminando = p.m === 'caminar' && posOk(p.w);
  if (!enCanoa && !caminando) return;
  Object.assign(PARK, {x: car.x, y: car.y, z: car.z, h: car.h, mh: car.mh, low: car.low});
  WALK.on = true;
  document.body.classList.add('walking');
  if (enCanoa) {
    CANOE.on = true;
    canoeGear();
    document.body.classList.add('canoe');
    canoeSeat();
  } else {
    car.x = p.w.x;
    car.z = p.w.z;
    car.h = car.mh = p.w.h || 0;
    car.y = H(car.x, car.z);
    AV.visible = true;
  }
  camPos.set(car.x + Math.sin(car.h) * 5, car.y + 3, car.z + Math.cos(car.h) * 5);
}
const saveProfs = () => {
  try {
    localStorage.setItem(PROF_KEY, JSON.stringify(PROFS));
  } catch (e) {}
};
function fillProfiles() {
  const box = $('#profList');
  box.innerHTML = '';
  const solo = PROFS.list.length < 2 && !PROFS.list[0].name;
  $('#goCustom').hidden = false;
  {
    const cp = PROFS.list.find(q => q.id === PROFS.current);
    const cn = $('#profCurName');
    if (cn) cn.textContent = (cp && cp.name) || 'Jugador';
  }
  if (solo) {
    box.hidden = true;
    return;
  }
  box.hidden = false;
  for (const p of PROFS.list) {
    const ch = document.createElement('span');
    ch.className = 'pchip' + (p.id === PROFS.current ? ' on' : '');
    const cb = document.createElement('button');
    cb.className = 'pcus';
    cb.textContent = '🎨';
    cb.title = 'Personalizar camioneta y explorador';
    cb.onclick = () => {
      if (p.id !== PROFS.current) {
        switchProfile(p.id);
        fillProfiles();
      }
      openCustom();
    };
    const nb = document.createElement('button');
    nb.className = 'pname';
    nb.textContent = p.name || 'Sin nombre';
    nb.title = 'Jugar como ' + (p.name || 'Sin nombre');
    nb.onclick = () => {
      if (p.id !== PROFS.current) {
        switchProfile(p.id);
        fillProfiles();
      }
    };
    const rb = document.createElement('button');
    rb.className = 'pren';
    rb.textContent = '✎';
    rb.title = 'Renombrar';
    rb.onclick = () => {
      const inp = document.createElement('input');
      inp.maxLength = 16;
      inp.value = p.name;
      nb.replaceWith(inp);
      inp.focus();
      inp.select();
      const done = () => {
        p.name = inp.value.trim();
        saveProfs();
        fillProfiles();
      };
      inp.addEventListener('keydown', e => {
        e.stopPropagation();
        if (e.key === 'Enter') done();
        if (e.key === 'Escape') fillProfiles();
      });
      inp.addEventListener('blur', done);
    };
    const db = document.createElement('button');
    db.className = 'pdel';
    db.textContent = '🗑';
    db.title = 'Borrar jugador';
    db.onclick = () => {
      if (!db.classList.contains('sure')) {
        db.classList.add('sure');
        db.textContent = '¿Borrar?';
        setTimeout(() => {
          if (db.isConnected) {
            db.classList.remove('sure');
            db.textContent = '🗑';
          }
        }, 3000);
        return;
      }
      try {
        localStorage.removeItem(SAVE_KEY + '_' + p.id);
        localStorage.removeItem(SAVE_KEY + '_' + p.id + '_pos');
      } catch (e) {}
      PROFS.list = PROFS.list.filter(q => q.id !== p.id);
      if (!PROFS.list.length) PROFS.list = [{id: 'p' + Date.now().toString(36), name: ''}];
      saveProfs();
      if (PROFS.current === p.id || !PROFS.list.find(q => q.id === PROFS.current)) switchProfile(PROFS.list[0].id);
      fillProfiles();
    };
    ch.append(nb, rb, cb);
    if (PROFS.list.length > 1) ch.append(db);
    box.appendChild(ch);
  }
}
function switchProfile(id) {
  if (started) savePos();
  try {
    canoeOff(true);
  } catch (e) {}
  try {
    if (photo) togglePhoto(false);
  } catch (e) {}
  if (WALK.on) {
    WALK.on = false;
    WALK.goto = null;
    WALK.hold = false;
    AV.visible = false;
    document.body.classList.remove('walking');
  }
  if (typeof DIVE !== 'undefined' && DIVE.on) {
    try {
      endDive(true);
    } catch (e) {}
  }
  if (caveView) {
    caveView = null;
    document.body.classList.remove('cave');
  }
  try {
    bookOpen && toggleBook(false);
    mapOpen && toggleMap(false);
  } catch (e) {}
  camLock = false;
  camOrbit = 0;
  camTilt = 0;
  try {
    CAMPAN.x = CAMPAN.z = 0;
  } catch (e) {}
  if (typeof MUDCH !== 'undefined') {
    MUDCH.on = false;
    MUDCH.near = -1;
    if (MUDCH.marks) MUDCH.marks.visible = false;
    try {
      mudBanner('');
    } catch (e) {}
  }
  PROFS.current = id;
  saveProfs();
  SAVE = readSave();
  setTimeout(() => {
    try {
      updateBed();
    } catch (e) {}
  }, 0);
  setTimeout(applyCustom, 0);
  setTimeout(() => {
    try {
      checkMedals();
    } catch (e) {}
  }, 0);
  SAVE.fish = SAVE.fish || {};
  SAVE.dives = SAVE.dives || {};
  CHEST.t = SAVE.mask ? 1 : 0;
  CHEST.lid.rotation.x = SAVE.mask ? -1.9 : 0;
  NOTREES = !!(SAVE.settings && SAVE.settings.noTrees);
  $('#optTrees').checked = NOTREES;
  try {
    applyCfg();
  } catch (e) {}
  loadPos();
  refreshTally();
  try {
    colabBanner();
    devBanner();
    renderShelf();
  } catch (e) {}
  $('#go').textContent = Object.keys(SAVE.found).length || SAVE.places.length ? 'Seguir explorando' : 'Arrancar';
  const fg = fogC.getContext('2d');
  fg.fillStyle = '#2e271e';
  fg.fillRect(0, 0, MM, MM);
  loadFog();
}
// arranque
truck.position.set(car.x, car.y, car.z);
refreshTally();
$('#loading').remove();
if (Object.keys(SAVE.found).length || SAVE.places.length) $('#go').textContent = 'Seguir explorando';
let firstGo = true;
$('#go').onclick = () => {
  trackOnce('inicio', 'Empezó a jugar');
  started = true;
  document.body.classList.remove('onstart');
  camOrbit = 0;
  camTilt = 0;
  camZoom = 1;
  camLock = false;
  checkTele();
  $('#start').style.display = 'none';
  document.body.classList.remove('menu');
  $('#hud').style.display = 'block';
  if (!AC) initAudio();
  revealFog();
  const nuevo = !SAVE.introD && !Object.keys(SAVE.found || {}).length;
  const lib = !SAVE.openNb && !SAVE.nbTip0;
  if (lib) {
    SAVE.nbTip0 = 1;
    save();
  }
  if (nuevo) {
    INTRO = true;
    setTimeout(() => introDiary(lib), 500);
  } else {
    if (firstGo) toast('Fotografiá los bichos en su lugar: acercate despacio y tocá 📷.');
    if (lib) {
      INTRO = true;
      setTimeout(introNotebook, 1200);
    }
  }
  firstGo = false;
  if (BUCEO_PEND) setTimeout(retomarBuceo, 400);
};
$('#goBook').onclick = () => toggleBook(true);
document.querySelectorAll('.htabs [data-hb]').forEach(
  b =>
    (b.onclick = () => {
      document.querySelectorAll('.htabs [data-hb]').forEach(x => x.classList.toggle('on', x === b));
      document.querySelectorAll('.hbk').forEach(d => (d.hidden = d.dataset.hb !== b.dataset.hb));
      const h = document.querySelector('#help h2 em');
      if (h) h.textContent = b.dataset.hb === 'juego' ? 'Cómo se juega' : 'El proyecto';
      const p = document.querySelector('#help .pages');
      if (p) p.scrollTop = 0;
    })
);
function syncGauge() {
  const w = $('#wheel'),
    g = $('#gauge');
  if (!w || !g) return;
  if (w.offsetWidth > 0) {
    const r = w.getBoundingClientRect();
    g.style.width = r.width + 'px';
    g.style.left = r.left + 'px';
    g.style.boxSizing = 'border-box';
    g.style.justifyContent = 'center';
    g.style.gap = '10px';
  } else {
    g.style.width = '';
    g.style.left = '';
    g.style.justifyContent = '';
    g.style.gap = '';
  }
}
addEventListener('resize', () => setTimeout(syncGauge, 50));
setInterval(syncGauge, 1500);
{
  const j = document.createElement('div');
  j.id = 'phJoy';
  j.innerHTML = '<div class="pjk"></div><span>mover</span>';
  document.body.appendChild(j);
  const kn = j.querySelector('.pjk');
  let pid = null;
  const mv = e => {
    const r = j.getBoundingClientRect(),
      cx = r.left + r.width / 2,
      cy = r.top + r.height / 2,
      R = r.width * 0.36;
    let dx = e.clientX - cx,
      dy = e.clientY - cy;
    const l = Math.hypot(dx, dy);
    if (l > R) {
      dx *= R / l;
      dy *= R / l;
    }
    kn.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
    window.PJ = {x: dx / R, y: dy / R};
  };
  j.addEventListener('pointerdown', e => {
    e.preventDefault();
    e.stopPropagation();
    pid = e.pointerId;
    j.setPointerCapture(pid);
    mv(e);
  });
  j.addEventListener('pointermove', e => {
    if (e.pointerId !== pid) return;
    e.stopPropagation();
    mv(e);
  });
  const up = e => {
    if (e.pointerId !== pid) return;
    pid = null;
    kn.style.transform = '';
    window.PJ = {x: 0, y: 0};
  };
  j.addEventListener('pointerup', up);
  j.addEventListener('pointercancel', up);
}
function phJoyShow() {
  const j = $('#phJoy');
  if (!j) return;
  const on = photo && TOUCH && !DIVE.on && !caveView;
  j.classList.toggle('show', on);
  if (!on) window.PJ = {x: 0, y: 0};
}
// personalizar: arrastrando se mueve la cámara (alrededor y de arriba); la rueda acerca; solo se sale con Listo
{
  let cd = null,
    pinch = null;
  const cv = renderer.domElement,
    dedos = new Map(),
    sep = () => {
      const [a, b] = [...dedos.values()];
      return Math.hypot(a.x - b.x, a.y - b.y);
    };
  cv.addEventListener('pointerdown', e => {
    if (!CUST.on) return;
    dedos.set(e.pointerId, {x: e.clientX, y: e.clientY});
    if (dedos.size === 2) {
      // dos dedos: pellizcar acerca o aleja
      pinch = {d: sep(), z: CUST.zoom || 1};
      cd = null;
      return;
    }
    cd = {x: e.clientX, y: e.clientY, id: e.pointerId};
    try {
      cv.setPointerCapture(e.pointerId);
    } catch (_) {}
  });
  cv.addEventListener('pointermove', e => {
    if (!CUST.on) return;
    if (dedos.has(e.pointerId)) dedos.set(e.pointerId, {x: e.clientX, y: e.clientY});
    if (pinch && dedos.size === 2) {
      CUST.zoom = Math.max(0.4, Math.min(2, (pinch.z * pinch.d) / Math.max(20, sep())));
      return;
    }
    if (!cd || e.pointerId !== cd.id) return;
    const dx = e.clientX - cd.x,
      dy = e.clientY - cd.y;
    cd.x = e.clientX;
    cd.y = e.clientY;
    if (CUST.yaw == null) return;
    CUST.yaw -= dx * 0.008;
    CUST.pitch = Math.max(0.02, Math.min(1.45, CUST.pitch + dy * 0.006));
  });
  const end = e => {
    dedos.delete(e.pointerId);
    if (dedos.size < 2) pinch = null;
    cd = null;
  };
  cv.addEventListener('pointerup', end);
  cv.addEventListener('pointercancel', end);
  cv.addEventListener(
    'wheel',
    e => {
      if (!CUST.on) return;
      CUST.zoom = Math.max(0.4, Math.min(2, (CUST.zoom || 1) * (e.deltaY > 0 ? 1.08 : 0.93)));
    },
    {passive: true}
  );
}
{
  const rc = new THREE.Raycaster(),
    pv = new THREE.Vector2();
  let down = null,
    holdT = null,
    holdXY = null;
  const groundAt = (cx, cy) => {
    const r = renderer.domElement.getBoundingClientRect();
    pv.set(((cx - r.left) / r.width) * 2 - 1, (-(cy - r.top) / r.height) * 2 + 1);
    rc.setFromCamera(pv, camera);
    const o = rc.ray.origin,
      dv = rc.ray.direction;
    for (let t = 1; t < 120; t += 0.5) {
      const x = o.x + dv.x * t,
        y = o.y + dv.y * t,
        z = o.z + dv.z * t;
      if (y <= H(x, z)) return [x, z];
    }
    return null;
  };
  const holdTick = () => {
    if (!WALK.hold || !holdXY) return;
    const g = groundAt(holdXY[0], holdXY[1]);
    if (g) {
      WALK.goto = g;
      WALK.gotoT = 0;
      WALK.stuck = 0;
      WALK.lastD = undefined;
    }
    requestAnimationFrame(holdTick);
  };
  renderer.domElement.addEventListener('pointerdown', e => {
    down = [e.clientX, e.clientY, performance.now()];
    holdXY = [e.clientX, e.clientY];
    clearTimeout(holdT);
    if (started && WALK.on && !photo && !caveView && !bookOpen && !mapOpen && !DIVE.on) {
      holdT = setTimeout(() => {
        if (down && Math.hypot(holdXY[0] - down[0], holdXY[1] - down[1]) < 12) {
          WALK.hold = true;
          holdTick();
        }
      }, 280);
    }
  });
  renderer.domElement.addEventListener('pointermove', e => {
    if (down) holdXY = [e.clientX, e.clientY];
    if (down && !WALK.hold && Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 12) clearTimeout(holdT);
  });
  const endHold = () => {
    clearTimeout(holdT);
    if (WALK.hold) {
      WALK.hold = false;
      down = null;
      return true;
    }
    return false;
  };
  renderer.domElement.addEventListener('pointercancel', endHold);
  renderer.domElement.addEventListener('pointerup', e => {
    if (endHold()) return;
    if (!down || !started || photo || DIVE.on || caveView || bookOpen || mapOpen) return;
    const d = Math.hypot(e.clientX - down[0], e.clientY - down[1]),
      dt = performance.now() - down[2];
    down = null;
    if (d > 10 || dt > 500) return;
    const r = renderer.domElement.getBoundingClientRect();
    pv.set(((e.clientX - r.left) / r.width) * 2 - 1, (-(e.clientY - r.top) / r.height) * 2 + 1);
    rc.setFromCamera(pv, camera);
    if (WALK.on && !photo) {
      if (AV.visible) {
        const ah = rc.intersectObject(AV.userData.hat, true);
        if (ah.length) {
          openCustom();
          CUST.tab = 'avatar';
          renderCustom();
          return;
        }
      }
      if (typeof CANOE !== 'undefined' && CANOE.obj) {
        const chh = rc.intersectObject(CANOE.obj, true);
        if (chh.length && chh[0].distance < 40) {
          openCustom();
          CUST.tab = 'canoe';
          CUST.yaw = null;
          renderCustom();
          return;
        }
      }
      const o = rc.ray.origin,
        dv = rc.ray.direction;
      for (let t = 1; t < 120; t += 0.5) {
        const x = o.x + dv.x * t,
          y = o.y + dv.y * t,
          z = o.z + dv.z * t;
        if (y <= H(x, z)) {
          WALK.goto = [x, z];
          WALK.gotoT = 0;
          WALK.stuck = 0;
          WALK.lastD = undefined;
          break;
        }
      }
      return;
    }
    const hits = rc.intersectObjects([BED, ...(truck.userData.bedParts || [])], true);
    if (hits.length) {
      let o = hits[0].object,
        id = null;
      while (o && !id) {
        id = o.userData && o.userData.nb;
        o = o.parent;
      }
      const op = SAVE.openNb || null;
      VIEW_NB = id || op || 'mio';
      toggleBook(true);
      return;
    }
    const rh = rc.intersectObjects([ROOFG, ...(truck.userData.crates || [])], true);
    if (rh.length) {
      openCustom();
      CUST.tab = 'truck';
      renderCustom();
      return;
    }
    if (typeof CANOE !== 'undefined' && CANOE.obj) {
      const chh = rc.intersectObject(CANOE.obj, true);
      if (chh.length && chh[0].distance < 40) {
        openCustom();
        CUST.tab = 'canoe';
        CUST.yaw = null;
        renderCustom();
        return;
      }
    }
    if (AV.visible) {
      const ah = rc.intersectObject(AV.userData.hat, true);
      if (ah.length) {
        openCustom();
        CUST.tab = 'avatar';
        renderCustom();
      }
    }
  });
}
paintIcons();

function openNb() {
  if (DIVE && DIVE.on && SAVE.mask) return 'buceo';
  return SAVE.openNb || null;
}
function nbCount(id) {
  try {
    if (id === 'campo') return GOAL.filter(s => SAVE.found[s.id]).length + ' / ' + GOAL.length;
    if (id === 'mio') {
      const av = PLACES_AV();
      return av.filter(p => SAVE.places.includes(p.id)).length + ' / ' + av.length;
    }
    if (id === 'buceo') return Object.keys(SAVE.fish || {}).length + ' / ' + FISH.length;
    if (id === 'micro') return Object.keys(SAVE.microFound || {}).length + ' / ' + MICRO.length;
  } catch (e) {}
  return '';
}
function renderShelf() {
  let sh = $('#nbShelf');
  if (!sh) {
    sh = document.createElement('div');
    sh.id = 'nbShelf';
    const bk = $('#book .cover');
    bk.insertBefore(sh, bk.firstChild);
  }
  const av = NBK.filter(n => n.has());
  if (!av.find(n => n.id === VIEW_NB)) VIEW_NB = 'mio';
  const cur = NBK.find(n => n.id === VIEW_NB),
    op = SAVE.openNb || null;
  sh.innerHTML =
    NBK.map(n =>
      n.has()
        ? `<button class="nbsp${n.id === VIEW_NB ? ' on' : ''}" data-nb="${n.id}" style="--nb:${n.col}" title="${n.name}" aria-label="${n.name}">${ICON(NB_IC[n.id])}<span class="nbn">${n.name}</span><b class="nbc2">${nbCount(n.id)}</b></button>`
        : AULA && ['herbario', 'fosiles', 'habitantes'].includes(n.id)
          ? ''
          : `<span class="nbsp lock" title="Todavía no lo encontraste">?</span>`
    ).join('') + '';
  $('#nbOpen').classList.toggle('on', op === VIEW_NB);
  {
    const t = $('#nbOpenTx');
    if (t)
      t.textContent =
        op === VIEW_NB ? 'Lo llevás abierto: aparecen pistas de esto' : 'Para que aparezcan pistas de esto';
  }
  sh.querySelectorAll('[data-nb]').forEach(
    b =>
      (b.onclick = () => {
        VIEW_NB = b.dataset.nb;
        applyNbView();
      })
  );
  sh.querySelectorAll('.lock').forEach(
    b =>
      (b.onclick = () =>
        toast('❔ Hay más libretas escondidas por el campo. Seguí explorando y las vas a ir encontrando.'))
  );
  $('#nbOpen').textContent = op === VIEW_NB ? '📕 Dejar de llevarlo' : '📖 Llevar este abierto';
  $('#nbOpen').onclick = () => {
    if (SAVE.openNb === VIEW_NB) {
      SAVE.openNb = null;
      save();
      nbTally();
      try {
        updateBed();
      } catch (e) {}
      renderShelf();
      toast('📕 Ya no lo llevás abierto.');
      return;
    }
    SAVE.openNb = VIEW_NB;
    save();
    nbTally();
    try {
      updateBed();
    } catch (e) {}
    toggleBook(false);
    toast('📖 Llevás abierto: ' + NBK.find(n => n.id === SAVE.openNb).name + '. Sus pistas aparecen al acercarte.');
  };
  $('#bX').onclick = () => toggleBook(false);
  $('#bClose').onclick = () => {
    SAVE.openNb = null;
    save();
    nbTally();
    try {
      updateBed();
    } catch (e) {}
    toggleBook(false);
  };
  {
    let cb = $('#nbColab');
    if (!cb) {
      cb = document.createElement('div');
      cb.id = 'nbColab';
      $('#book header').appendChild(cb);
    }
    const GS = {campo: 'b', buceo: 'f', micro: 'm', herbario: 'p', habitantes: 'h', fosiles: 'z'};
    const on = !!SAVE.dev || COLAB();
    cb.style.display = on ? 'flex' : 'none';
    if (on) {
      cb.innerHTML =
        '<button type="button" id="nbGal">🖼️ Galería</button><button type="button" id="nbOut" class="out">' +
        (COLAB() ? '↩️ Salir de colaborar' : 'Salir del modo desarrollo') +
        '</button>';
      $('#nbGal').onclick = () => {
        window.VOTE = 0;
        toggleBook(false);
        openGallery(GS[VIEW_NB] || 'b');
      };
      $('#nbOut').onclick = () => {
        toggleBook(false);
        if (COLAB()) setColab(false);
        else {
          if (SAVE.dev) devRestore();
          devBanner();
        }
      };
    }
  }
  $('#book .cover').style.setProperty('--nbc', cur.col);
  const h = $('#book header h2');
  if (h) h.innerHTML = cur.name + '<em>' + cur.sub + '</em>';
}
const PNOTE = {
  ombu: [
    'Es el árbol más grande del campo, pero en realidad es una hierba gigante: su tronco es blando y guarda agua. Da sombra y refugio.',
    'Junto a la tapera, el árbol enorme.'
  ],
  ceibo: [
    'Es la flor nacional. Sus flores rojas dan néctar a picaflores y abejas.',
    'Cerca del agua, con flores rojas.'
  ],
  coronilla: [
    'Árbol de madera durísima y hojas chicas muy oscuras, con espinas. Arma montes cerrados.',
    'En el monte del arroyo, oscuro y compacto.'
  ],
  tala: [
    'Árbol de ramas en zigzag y espinas. Sus frutitos naranjas los comen las aves.',
    'En los montes y cerca de la tapera.'
  ],
  espinillo: [
    'Florece a fin de invierno con pompones amarillos y perfumados, antes de que salgan las hojas.',
    'En el campo abierto, con espinas.'
  ],
  arrayan: [
    'Árbol de ramas colgantes y corteza que se pela. Sus frutitos los comen las aves.',
    'En el monte junto al arroyo.'
  ],
  canelon: ['Su tronco parece hecho de rollos. Sus frutos violetas atraen aves.', 'En el monte del arroyo.'],
  tembetari: ['Su tronco está cubierto de verrugas con espinas, que lo protegen.', 'En el monte.'],
  pitanga: [
    'Da frutos acanalados de muchos colores: naranja, rojo, casi negro. Son comestibles.',
    'En el monte, buscá los frutos de colores.'
  ],
  guayabo: ['Sus pétalos blancos y dulces los comen las aves. El fruto verde es muy perfumado.', 'En el monte.'],
  molle: ['Sus ramas a veces tienen “matecitos”: bolitas que hacen pequeños insectos.', 'En el monte, mirá las ramas.'],
  butia: [
    'Palmera de hojas grises arqueadas. Sus frutos naranjas son dulces y se hacen licor y mermelada.',
    'En el palmar, al este de la laguna.'
  ],
  pindo: [
    'Palmera alta y fina de hojas verdes largas. Sus frutos naranjas los comen loros y zorros.',
    'En la quebrada.'
  ],
  chachi: ['Helecho grande como un árbol. Su tronco está cubierto de pelos.', 'En la quebrada húmeda.'],
  mburucuya: [
    'Enredadera de flor azul y blanca muy vistosa. Sus frutos naranjas se comen.',
    'Trepando en el paredón de la cascada.'
  ],
  caraguata: ['Planta de hojas largas con espinas y un racimo de frutos amarillos al centro.', 'En la quebrada.'],
  caraguatafalso: ['Hojas finas y duras con dientes. Su vara florida es muy alta.', 'Junto al arroyo.'],
  clavel: ['Vive sobre las ramas sin hacer daño: toma el agua y el alimento del aire.', 'En las ramas de los árboles.'],
  junco: ['Forma juncales en las orillas, refugio de aves y peces.', 'En las orillas de las lagunas.'],
  helecho: ['Helecho de hojas firmes y brillantes.', 'En lugares sombríos.'],
  higueron: [
    'Árbol enorme de las quebradas, de tronco grueso y gris, con raíces que abrazan las piedras. Sus higos chiquitos alimentan aves y murciélagos.',
    'Junto al arroyo: el árbol más grande, con la copa que tapa el cielo.'
  ],
  barba: [
    'No es un musgo ni un liquen: es una bromelia sin raíces que cuelga de las ramas y toma el agua del aire y de la lluvia.',
    'Colgando de los árboles grandes del monte.'
  ],
  patito: [
    'Orquídea que vive sobre los árboles. Sus flores amarillas parecen patitos en fila.',
    'En las ramas de los árboles grandes, mirá para arriba.'
  ],
  helechoepi: [
    'Helecho chico que crece sobre troncos y ramas. Cuando hay seca se enrolla y con la lluvia se abre de nuevo.',
    'Sobre las ramas de los árboles grandes.'
  ],
  helechosierra: [
    'Helecho de hojas peludas y grisáceas, que resiste la sequía entre las piedras.',
    'En las piedras de la sierra.'
  ]
};
function devHelp(book) {
  const msg = 'Hola Pablo, quiero ayudar a armar el libro «' + book + '» de Safari Gaucho:\n';
  return (
    '<div class="devhelp"><b>🙌 ¿Sabés de esto? Ayudanos a armar este libro</b><span>Contanos qué ' +
    (/habitantes/i.test(book) ? '' : 'especies, ') +
    'objetos, textos o fotos sumarías o corregirías.</span><div><a href="https://wa.me/59898289414?text=' +
    encodeURIComponent(msg) +
    '" target="_blank" rel="noopener" onclick="track(\'libro/ayuda\',\'Quiere ayudar con ' +
    book +
    '\')">📲 WhatsApp</a><a href="mailto:insightrealitycontact@gmail.com?subject=' +
    encodeURIComponent('Ayuda con el libro ' + book) +
    '&body=' +
    encodeURIComponent(msg) +
    '">✉️ Mail</a></div></div>'
  );
}
function PL_INW_F() {
  if (!window.PL_INW && typeof galItems === 'function') {
    try {
      galItems();
    } catch (e) {}
  }
  return window.PL_INW || new Set();
}
function renderDevBooks() {
  const hp = $('#herbPages');
  if (hp && typeof PLANTS !== 'undefined') {
    const GRP = [
      ['arbol', 'Árboles', 'Árbol', []],
      ['palmera', 'Palmeras', 'Palmera', []],
      ['arbusto', 'Arbustos', 'Arbusto', []],
      ['helecho', 'Helechos', 'Helecho', []],
      ['hierba', 'Hierbas y flores', 'Herbácea', []],
      ['epifita', 'Epífitas y enredaderas', 'Epífita', ['Enredadera']],
      ['acuatica', 'Acuáticas', 'Acuática', []],
      ['hongo', 'Hongos y musgos', 'Hongo', ['Musgo']]
    ];
    const inG = (p, g) => p.kind === g[2] || g[3].includes(p.kind);
    hp.innerHTML =
      devHelp('Herbario') +
      '<p class="ptip">Borrador: textos y pistas para revisar. Más adelante se registran con la lupa.</p><div class="hport">' +
      GRP.map(g => {
        const n = PLANTS.filter(p => inG(p, g)).length;
        return (
          '<div data-go="h_' +
          g[0] +
          '"><span><span class="ich" data-ic="h_' +
          g[0] +
          '"></span> ' +
          g[1] +
          '</span><b>0 / ' +
          n +
          '</b></div>'
        );
      }).join('') +
      '</div>';
    hp.querySelectorAll('[data-go]').forEach(d => (d.onclick = () => goTab(d.dataset.go)));
    GRP.forEach(g => {
      const el = $('#hg_' + g[0]);
      if (!el) return;
      el.innerHTML =
        '<div class="grid">' +
        PLANTS.filter(p => inG(p, g))
          .map(p => {
            const n = PNOTE[p.id] || ['(Texto por escribir.)', '(Pista por escribir.)'];
            const ic =
              {
                'Árbol': '🌳',
                'Palmera': '🌴',
                'Arbusto': '🌿',
                'Helecho': '🌿',
                'Herbácea': '🌱',
                'Enredadera': '🍃',
                'Epífita': '🍃',
                'Acuática': '💧',
                'Musgo': '🪨',
                'Hongo': '🍄'
              }[p.kind] || '🌱';
            return `<div class="card locked"><div class="ph" style="font-size:46px">${ic}</div><h3>${p.name}</h3><p><i>${p.sci}</i> · ${p.kind}</p><p>${n[0]}</p><p class="hint">🔎 ${n[1]}</p><p><small>${PL_INW_F().has(p.id) ? 'Sin registrar' : 'Sin integrar'}</small></p></div>`;
          })
          .join('') +
        '</div>';
    });
    try {
      paintIcons($('#book'));
    } catch (e) {}
  }
  const fp = $('#fosPages');
  if (fp && typeof ZOO !== 'undefined') {
    fp.innerHTML =
      devHelp('Libreta de fósiles') +
      '<p class="ptip">Borrador: restos que se encontrarían en las barrancas del arroyo o en la cueva, con pincel y martillo de paleontólogo.</p><div class="grid">' +
      ZOO.map(
        ([id, n, sci, kind, txt]) =>
          `<div class="card locked"><div class="ph" style="font-size:46px">🦴</div><h3>${n}</h3><p><i>${sci}</i></p><p>${txt}</p><p class="hint">🔎 En las barrancas del arroyo o en la cueva.</p><p><small>Sin integrar</small></p></div>`
      ).join('') +
      '</div>';
  }
  const hb = $('#habPages');
  if (hb) {
    const L = typeof galItems === 'function' ? galItems().filter(x => x.k === 'h') : [];
    hb.innerHTML =
      devHelp('Los primeros habitantes') +
      '<p class="ptip">Borrador: pinturas y objetos. Más adelante, con el “ojo de arqueólogo”, se registran uno por uno.</p><div class="grid">' +
      L.map(it => {
        const pint = /^Pintura/.test(it.name),
          prop = /propuesta/.test(it.name),
          seen = pint ? !!SAVE.hall : prop ? false : !!SAVE.alero;
        const txt = pint
          ? 'Pintada con pigmento rojo, ocre y blanco en la pared de la cueva del fogón.'
          : prop
            ? 'Todavía no está en el juego: aparecería desparramado por el campo.'
            : 'Guardado en el alero detrás de la cascada.';
        return `<div class="card${seen ? '' : ' locked'}"><div class="ph" style="font-size:46px">${pint ? '🎨' : '🏺'}</div><h3>${it.name}</h3><p>${it.sci || ''}</p><p>${txt}</p><p><small>${seen ? 'Visto' : prop ? 'Sin integrar' : 'Sin ver'}</small></p></div>`;
      }).join('') +
      '</div>';
  }
}
function applyNbView() {
  if (VIEW_NB === 'herbario' || VIEW_NB === 'habitantes' || VIEW_NB === 'fosiles') renderDevBooks();
  const cur = NBK.find(n => n.id === VIEW_NB);
  renderShelf();
  let first = null;
  document.querySelectorAll('#bookTabs button').forEach(b => {
    const ok = cur.tabs.includes(b.dataset.t) && b.style.display !== 'none';
    b.hidden = !ok;
    if (ok && !first) first = b.dataset.t;
  });
  const on = document.querySelector('#bookTabs button.on');
  if (!on || on.hidden) goTab(first || cur.tabs[0]);
}
function goTab(t) {
  let sw = false;
  {
    const cur = NBK.find(n => n.id === VIEW_NB);
    if (cur && !cur.tabs.includes(t)) {
      const ow = NBK.find(n => n.tabs.includes(t) && n.has());
      if (ow) {
        VIEW_NB = ow.id;
        sw = true;
      }
    }
  }
  document.querySelectorAll('#bookTabs button').forEach(x => x.classList.toggle('on', x.dataset.t === t));
  document.querySelectorAll('.pages .tp').forEach(p => p.classList.toggle('on', p.dataset.t === t));
  $('#book .pages').scrollTop = 0;
  if (sw) applyNbView();
}
document.querySelectorAll('#bookTabs button').forEach(b => (b.onclick = () => goTab(b.dataset.t)));
$('#helpClose').onclick = () => $('#help').classList.remove('show');
$('#help').addEventListener('click', e => {
  if (e.target.id === 'help') $('#help').classList.remove('show');
});
$('#partyOk').onclick = () => $('#party').classList.remove('show');
fillProfiles();
loadPos();
loadFog();
$('#profNew').onclick = () => {
  $('#profNewBox').hidden = false;
  $('#profNew').hidden = true;
  $('#profName').value = '';
  $('#profName').focus();
};
$('#profCancel').onclick = () => {
  $('#profNewBox').hidden = true;
  $('#profNew').hidden = false;
};
$('#creditInfo').onclick = () => {
  $('#help').classList.add('show');
  const pg = $('#help .pages');
  if (pg) pg.scrollTop = 0;
};
const makeProfile = () => {
  const name = ($('#profName').value || '').trim() || 'Jugador ' + (PROFS.list.length + 1);
  savePos();
  const id = 'p' + Date.now().toString(36);
  PROFS.list.push({id, name});
  $('#profNewBox').hidden = true;
  $('#profNew').hidden = false;
  fillProfiles();
  switchProfile(id);
  fillProfiles();
};
$('#profOk').onclick = makeProfile;
$('#profName').addEventListener('keydown', e => {
  if (e.key === 'Enter') makeProfile();
  e.stopPropagation();
});
// exportar / importar un jugador: un archivo .json con su progreso; al importar entra como jugador nuevo, sin pisar a nadie
{
  const VER = (document.querySelector('[data-ver]') || {}).textContent || '',
    lineOf = v => (/^uy/.test(v || '') ? 'uy' : 'sierra');
  $('#profExp').onclick = () => {
    try {
      savePos();
    } catch (e) {}
    try {
      localStorage.setItem(curKey(), JSON.stringify(SAVE));
    } catch (e) {}
    const p = PROFS.list.find(q => q.id === PROFS.current) || {},
      nm = p.name || 'Jugador';
    let pos = null;
    try {
      pos = JSON.parse(localStorage.getItem(curKey() + '_pos') || 'null');
    } catch (e) {}
    const data = {
      juego: 'Safari Gaucho',
      formato: 1,
      version: VER,
      fecha: new Date().toISOString(),
      nombre: nm,
      save: SAVE,
      pos
    };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], {type: 'application/json'}));
    a.download =
      'safari-gaucho-' +
      nm.replace(/[^\w\u00C0-\u017F-]+/g, '_') +
      '-' +
      VER +
      '-' +
      new Date().toISOString().slice(0, 10) +
      '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 3000);
    toast('Listo: se guardó el archivo de ' + nm);
  };
  $('#profImp').onclick = () => $('#profFile').click();
  $('#profFile').onchange = e => {
    const f = e.target.files && e.target.files[0];
    e.target.value = '';
    if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      let d = null;
      try {
        d = JSON.parse(r.result);
      } catch (_) {}
      if (!d || d.juego !== 'Safari Gaucho' || !d.save || typeof d.save.found !== 'object') {
        toast('Ese archivo no es un jugador de Safari Gaucho');
        return;
      }
      try {
        savePos();
      } catch (_) {}
      const id = 'p' + Date.now().toString(36);
      let base =
          String(d.nombre || 'Jugador')
            .trim()
            .slice(0, 13) || 'Jugador',
        nm = base,
        n = 2;
      while (PROFS.list.some(q => q.name === nm)) nm = base + ' ' + n++;
      try {
        localStorage.setItem(SAVE_KEY + '_' + id, JSON.stringify(d.save));
        if (d.pos && lineOf(d.version) === lineOf(VER))
          localStorage.setItem(SAVE_KEY + '_' + id + '_pos', JSON.stringify(d.pos));
      } catch (_) {
        toast('No hay lugar en el navegador para traer este jugador');
        return;
      }
      // el jugador de entrada sin nombre queda como estaba; si no tiene nombre, se le pone uno para que se vea en la lista
      if (PROFS.list.length === 1 && !PROFS.list[0].name) PROFS.list[0].name = 'Jugador 1';
      PROFS.list.push({id, name: nm});
      saveProfs();
      fillProfiles();
      switchProfile(id);
      fillProfiles();
      toast('Llegó ' + nm + (d.version && d.version !== VER ? ' (guardado en ' + d.version + ')' : ''));
    };
    r.readAsText(f);
  };
}

{
  const dd = $('#profDrop');
  $('#profCur').onclick = e => {
    e.stopPropagation();
    dd.hidden = !dd.hidden;
    if (!dd.hidden) {
      // que la lista entre en la pantalla (en el celular horizontal hay poco alto): el resto, con scroll
      const r = $('#profCur').getBoundingClientRect(),
        arriba = getComputedStyle(dd).top === 'auto';
      dd.style.maxHeight = Math.max(120, (arriba ? r.top : innerHeight - r.bottom) - 14) + 'px';
    }
  };
  dd.addEventListener('click', e => {
    if (e.target.closest('.pname'))
      setTimeout(() => {
        dd.hidden = true;
      }, 150);
  });
  document.addEventListener('pointerdown', e => {
    if (!dd.hidden && !e.target.closest('#profDrop') && !e.target.closest('#profCur')) dd.hidden = true;
  });
  const cf = $('#cfg');
  $('#goCfg').onclick = () => {
    cf.hidden = false;
  };
  $('#cfgOk').onclick = () => {
    cf.hidden = true;
  };
  cf.addEventListener('click', e => {
    if (e.target === cf) cf.hidden = true;
  });
  const ev = $('#optEvol');
  if (ev) {
    ev.value = EVOL;
    ev.oninput = () => {
      EVOL = +ev.value;
      try {
        localStorage.setItem('sg_evol', EVOL);
      } catch (_) {}
    };
  }
}

function applyCfg() {
  const st = SAVE.settings || {};
  NOTREES = !!st.noTrees;
  NOROCKS = !!st.noRocks;
  if (typeof st.bvol === 'number') BVOL = st.bvol;
  if (typeof st.evol === 'number') EVOL = st.evol;
  const q = id => document.getElementById(id);
  if (q('optTrees')) q('optTrees').checked = NOTREES;
  if (q('optRocks')) q('optRocks').checked = NOROCKS;
  if (q('optGear')) q('optGear').checked = !!st.autoGear;
  if (q('optBvol')) q('optBvol').value = BVOL;
  if (q('optEvol')) q('optEvol').value = EVOL;
}
{
  const setS = (k, v) => {
    SAVE.settings = Object.assign(SAVE.settings || {}, {[k]: v});
    save();
  };
  $('#optRocks').onchange = e => {
    NOROCKS = e.target.checked;
    setS('noRocks', NOROCKS);
  };
  $('#optGear').onchange = e => setS('autoGear', e.target.checked);
  $('#optBvol').addEventListener('input', e => setS('bvol', +e.target.value));
  $('#optEvol').addEventListener('input', e => setS('evol', +e.target.value));
  $('#cfgInfo').onclick = () => {
    $('#cfg').hidden = true;
    $('#creditInfo').click();
  };
  applyCfg();
}
{
  const ot = $('#optTrees');
  ot.checked = NOTREES;
  ot.onchange = () => {
    NOTREES = ot.checked;
    SAVE.settings = Object.assign(SAVE.settings || {}, {noTrees: NOTREES});
    save();
  };
}
function openMenu() {
  if (photo) togglePhoto(false);
  if (bookOpen) toggleBook(false);
  if (mapOpen) toggleMap(false);
  for (const c in keys) keys[c] = false;
  for (const t in T) T[t] = 0;
  car.v = 0;
  car.thr = 0;
  started = false;
  $('#hud').style.display = 'none';
  document.body.classList.add('menu');
  document.body.classList.add('onstart');
  $('#start').style.display = 'flex';
  $('#go').textContent = 'Seguir explorando';
}
$('#bMenu').onclick = openMenu;

function resetAll() {
  SAVE = {found: {}, places: [], placePics: {}, settings: SAVE.settings, fish: {}, dives: {}};
  CHEST.t = 0;
  CHEST.lid.rotation.x = 0;
  save();
  refreshTally();
  const go = $('#go');
  if (go) go.textContent = 'Arrancar';
  toast('🧹', 'place');
  const sup = $('#start sup');
  if (sup) {
    sup.style.transition = 'color .3s';
    sup.style.color = '#c0392b';
    setTimeout(() => (sup.style.color = ''), 900);
  }
}
function longPress(el, ms, fn) {
  if (!el) return;
  let tm = null;
  const stop = () => {
    clearTimeout(tm);
    tm = null;
  };
  el.addEventListener('pointerdown', () => {
    stop();
    tm = setTimeout(() => {
      tm = null;
      fn();
    }, ms);
  });
  el.addEventListener('pointerup', stop);
  el.addEventListener('pointerleave', stop);
  el.addEventListener('pointercancel', stop);
  el.addEventListener('contextmenu', e => e.preventDefault());
}

function unlockAll() {
  try {
    localStorage.setItem(curKey() + '_bak', JSON.stringify(SAVE));
  } catch (e) {}
  SAVE.dev = true;
  SAVE.mapOk = true;
  SAVE.alero = true;
  SAVE.mask = true;
  SAVE.micro = true;
  SAVE.zoomOk = true;
  SAVE.dives = SAVE.dives || {};
  for (const d of DIVES) SAVE.dives[d.id] = true;
  SAVE.fish = SAVE.fish || {};
  for (const fi of FISH) if (!SAVE.fish[fi.id]) SAVE.fish[fi.id] = {img: '', where: 'Desbloqueado'};
  SAVE.samples = SAVE.samples || {};
  SAVE.microFound = SAVE.microFound || {};
  for (const st of MSITES) SAVE.samples[st.id] = 1;
  for (const m of MICRO) if (!SAVE.microFound[m.id]) SAVE.microFound[m.id] = {where: 'Desbloqueado'};
  SAVE.cel = Object.assign(SAVE.cel || {}, {bichos: 1, lugares: 1, peces: 1, buceo: 1, micro: 1, migr: 1});
  CHEST.t = 1;
  CHEST.lid.rotation.x = -1.9;
  SAVE.placePics = SAVE.placePics || {};
  for (const sp of GOAL) if (!SAVE.found[sp.id]) SAVE.found[sp.id] = {img: '', where: 'Desbloqueado'};
  for (const p of PLACES) {
    if (!SAVE.places.includes(p.id)) SAVE.places.push(p.id);
    if (!(p.id in SAVE.placePics)) SAVE.placePics[p.id] = '';
  }
  if (!SAVE.hall) SAVE.hall = {img: ''};
  SAVE.teleOk = true;
  save();
  refreshTally();
  const go = $('#go');
  if (go) go.textContent = 'Seguir explorando';
  toast('✨', 'place');
  checkComplete();
  const sup = $('#start sup');
  if (sup) {
    sup.style.transition = 'color .3s';
    sup.style.color = '#F28C28';
    setTimeout(() => (sup.style.color = ''), 900);
  }
}
function devRestore() {
  let b = null;
  try {
    b = JSON.parse(localStorage.getItem(curKey() + '_bak') || 'null');
  } catch (e) {}
  if (b) {
    SAVE = b;
    delete SAVE.dev;
  } else {
    delete SAVE.dev;
  }
  save();
  try {
    localStorage.removeItem(curKey() + '_bak');
  } catch (e) {}
  if (!SAVE.mask) {
    CHEST.t = 0;
    CHEST.lid.rotation.x = 0;
  }
  refreshTally();
  if (typeof applyCustom === 'function') applyCustom();
  toast('↩️ Volviste a tu juego de antes', 'place');
  const sup = $('#start sup');
  if (sup) {
    sup.style.transition = 'color .3s';
    sup.style.color = '#9fe0ec';
    setTimeout(() => (sup.style.color = ''), 900);
  }
}
function devToggle() {
  if (SAVE.dev) devRestore();
  else {
    unlockAll();
    SAVE.devx = true;
    save();
    toastOnce('devx', '🛠️ Modo desarrollo: la camioneta puede ir por la arena y hasta por abajo del agua.', 20);
  }
  devBanner();
}
function DEVX() {
  return !!(SAVE && SAVE.dev && SAVE.devx) && !COLAB();
}
function setColab(on) {
  try {
    localStorage.setItem(colabKey(), on ? '1' : '0');
  } catch (e) {}
  if (on) {
    track('colaborador', 'Activó el modo colaborador');
    if (!SAVE.dev) {
      unlockAll();
    }
  } else if (SAVE.dev) {
    devRestore();
  }
  colabBanner();
  try {
    devBanner();
  } catch (e) {}
  try {
    renderShelf();
  } catch (e) {}
  toast(
    on
      ? '🤝 Modo colaborador: todo desbloqueado para revisar. Tu partida queda guardada; tocá «Volver a mi juego» para seguirla.'
      : '↩️ Volviste a tu juego.'
  );
}
let _ctN = 0,
  _ctT = null,
  _ctDone = false;
function colabTap() {
  if (AULA) return;
  _ctN++;
  clearTimeout(_ctT);
  if (_ctN === 7 && !_ctDone) {
    _ctDone = true;
    devToggle();
  }
  _ctT = setTimeout(
    () => {
      if (!_ctDone && _ctN > 0 && _ctN < 7) setColab(!COLAB());
      _ctN = 0;
      _ctDone = false;
    },
    _ctDone ? 1200 : 450
  );
}
function colabBanner() {
  let b = $('#colabBan');
  if (!b) {
    b = document.createElement('div');
    b.id = 'colabBan';
    b.innerHTML =
      '<span class="bl" title="Modo colaborador">🤝<i> Colaborador</i></span><button type="button" id="cbGal">🖼️ Galería</button><button type="button" id="cbOut">↩️ Volver a mi juego</button>';
    document.body.appendChild(b);
    b.querySelector('.bl').onclick = () => b.classList.toggle('open');
    $('#cbGal').onclick = () => {
      window.VOTE = 0;
      openGallery();
    };
    $('#cbOut').onclick = () => setColab(false);
  }
  b.style.display = COLAB() ? 'flex' : 'none';
  const bt = $('#colabBtn');
  if (bt) bt.textContent = COLAB() ? '🤝 Salir del modo colaborador' : '🤝 Quiero colaborar';
}
try {
  if (localStorage.getItem('sg_colab') === '1') {
    localStorage.setItem(colabKey(), '1');
  }
  localStorage.removeItem('sg_colab');
} catch (e) {}
setTimeout(() => {
  try {
    colabBanner();
  } catch (e) {}
}, 600);
function devBanner() {
  try {
    qHud();
  } catch (e) {}
  let b = $('#devBan');
  if (!b) {
    b = document.createElement('div');
    b.id = 'devBan';
    b.innerHTML =
      '<span class="bl" title="Modo desarrollo">🛠️<i> Modo desarrollo</i></span><button type="button" id="devGal">🖼️ Galería</button><button type="button" id="devOut">Salir</button>';
    document.body.appendChild(b);
    b.querySelector('.bl').onclick = () => b.classList.toggle('open');
    $('#devOut').onclick = () => {
      if (SAVE.dev) devRestore();
      devBanner();
    };
    $('#devGal').onclick = () => openGallery();
  }
  b.style.display = SAVE.dev && !COLAB() ? 'flex' : 'none';
}
setTimeout(() => {
  try {
    devBanner();
  } catch (e) {}
}, 500);
function multiTap(el, N, fn) {
  if (!el) return;
  let n = 0,
    t = 0;
  el.addEventListener('pointerdown', () => {
    const now = performance.now();
    n = now - t < 450 ? n + 1 : 1;
    t = now;
    if (n >= N) {
      n = 0;
      fn();
    }
  });
}
if (AULA) multiTap(document.querySelector('.firma'), 7, devToggle);
{
  let tmo = null,
    cnt = 0;
  $('#tally').addEventListener('pointerdown', e => {
    if (e.target.closest && e.target.closest('#tallyX')) return;
    cnt++;
    clearTimeout(tmo);
    tmo = setTimeout(() => {
      if (cnt === 1 && started && !bookOpen && !INTRO) {
        VIEW_NB = openNb() || 'campo';
        toggleBook(true);
        try {
          applyNbView();
        } catch (_) {}
      }
      cnt = 0;
    }, 480);
  });
  $('#tally').style.cursor = 'pointer';
}