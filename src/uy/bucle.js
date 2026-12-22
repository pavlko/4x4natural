// ===== BUCLE =====
const clock = new THREE.Clock();
let fogT = 0,
  trailT = 0;
function checkPlaces() {
  for (const p of PLACES) {
    if (SAVE.places.includes(p.id) || (p.req && !SAVE[p.req])) continue;
    if (Math.hypot(car.x - p.x, car.z - p.z) < p.r) {
      SAVE.places.push(p.id);
      save();
      refreshTally();
      chime();
      announce(p.name, '⛰️ Lugar descubierto', {tab: 'lugares', id: p.id});
      checkComplete();
    }
  }
}
// zonas del mapa: cada una se parece a un lugar real del este
const ZONES = {
  sierra: ['Sierras y quebradas', 'Parecido a: Quebrada de los Cuervos y Sierras del Yerbal (Treinta y Tres)'],
  banado: ['Bañado y laguna', 'Parecido a: los bañados y lagunas del este (Rocha)'],
  palmar: ['Palmar de butiá', 'Parecido a: los palmares de Castillos (Rocha)'],
  costa: ['Costa atlántica', 'Parecido a: la costa de Maldonado y Rocha, con dunas como las de Valizas. A pie.'],
  plata: ['Costa del Río de la Plata', 'Parecido a: las playas al oeste de Punta del Este. A pie.'],
  campo: ['Campo y monte del arroyo', 'Parecido a: los campos serranos de Maldonado y Lavalleja']
};
function regionAt(x, z) {
  if (coastM(x, z) > 0.3) return x < PUNTA.x ? 'plata' : 'costa';
  if (Math.hypot(x - 185, z - 196) < 70) return 'palmar';
  if (lagoonR(x, z) < 100 || Math.hypot(x - LAG2.x, z - LAG2.z) < 60) return 'banado';
  if (z < -120) return 'sierra';
  return 'campo';
}
let ZN = {cur: null, cand: null, t: 0};
function updateZone() {
  if (caveView || DIVE.on || photo || INTRO) return;
  let z;
  try {
    z = regionAt(car.x, car.z);
  } catch (e) {
    return;
  }
  if (z === ZN.cur) {
    ZN.cand = null;
    return;
  }
  if (z !== ZN.cand) {
    ZN.cand = z;
    ZN.t = 0;
    return;
  }
  ZN.t += 0.5;
  if (ZN.t < 2 && ZN.cur !== null) return;
  ZN.cur = z;
  ZN.cand = null;
  const el = $('#zoneBan');
  if (!el) return;
  el.innerHTML = '<b>' + ZONES[z][0] + '</b><span>' + ZONES[z][1] + '</span>';
  el.classList.remove('show');
  void el.offsetWidth;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 4500);
}
let trK = '',
  trT = 0;
const TIC = {};
function trailIcon(id) {
  if (!TIC[id]) {
    const k = NB_IC[id] || 'bichos';
    TIC[id] =
      'url("data:image/svg+xml,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">' +
          (ICP[k] || '') +
          '</svg>'
      ) +
      '")';
  }
  return TIC[id];
}
function trailNb() {
  const el = $('#trail');
  if (!el) return;
  if (!el.classList.contains('show')) {
    trK = '';
    return;
  }
  const nb = openNb(),
    n = NBK.find(q => q.id === nb);
  if (n) {
    el.style.setProperty('--tc', n.col);
    el.style.setProperty('--tic', trailIcon(n.id));
  }
  {
    const t = el.textContent,
      m = t.match(/(adelante|atrás|a la izquierda|a la derecha)/);
    if (m && !el.querySelector('.tdir')) {
      const ar = {'adelante': '↑', 'atrás': '↓', 'a la izquierda': '←', 'a la derecha': '→'}[m[1]],
        rest = t.replace(/^\S+\s+/, '').replace(/[&<>]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;'})[c]);
      el.innerHTML = '<b class="tdir">' + ar + '</b>' + rest;
    }
  }
  el.classList.add('nbc');
  const k = nb + '|' + el.textContent.split(',')[0];
  if (k === trK) return;
  trK = k;
  const now = performance.now();
  if (now - trT < 4000) return;
  trT = now;
  const t = $('#tally');
  if (t) {
    t.classList.remove('bump');
    void t.offsetWidth;
    t.classList.add('bump');
  }
  SAVE.hintN = (SAVE.hintN | 0) + 1;
  if (SAVE.hintN >= 3 && !SAVE.nbTip2 && !INTRO && !bookOpen) nbTip2(n);
}
function nbTip2(n) {
  SAVE.nbTip2 = 1;
  save();
  const t = $('#tally'),
    tr = $('#trail');
  if (!t) return;
  const nm = !n ? 'tu libreta' : n.id === 'mio' ? 'tu cuaderno de campo' : 'tu ' + n.name;
  const c = document.createElement('div');
  c.className = 'nbTip';
  c.innerHTML =
    '📖 <b>Esta pista te la dio ' +
    nm +
    '.</b> Arriba están tus otros libros: tocá uno para abrirlo y te va a dar pistas de lo suyo.';
  const rr = t.getBoundingClientRect(),
    low = innerWidth > innerHeight && innerHeight <= 520,
    rt = tr && !low ? tr.getBoundingClientRect() : null;
  c.style.left = Math.max(8, rr.left) + 'px';
  c.style.top = Math.max(rr.bottom + 10, rt ? rt.bottom + 10 : 0, low ? 0 : 150) + 'px';
  document.body.appendChild(c);
  const kill = () => {
    if (c._k) return;
    c._k = 1;
    c.classList.add('out');
    setTimeout(() => c.remove(), 500);
  };
  c.onclick = kill;
  setTimeout(kill, 10000);
}
function diveTrail(el) {
  if (typeof UW === 'undefined' || !UW.ents) {
    el.className = '';
    return;
  }
  const wp = new THREE.Vector3(),
    cf = new THREE.Vector3();
  camera.getWorldDirection(cf);
  const cp = camera.position;
  let nd = 1e9,
    ne = null,
    kd = 1e9,
    ke = null;
  for (const e of UW.ents) {
    if (!e.fish && !e.spec) continue;
    if (e.hidden && e.hidden()) continue;
    if (e.obj && e.obj.visible === false) continue;
    e.obj.getWorldPosition(wp);
    const d = wp.distanceTo(cp);
    const kn = e.fish ? !!(SAVE.fish && SAVE.fish[e.fish]) : !!SAVE.found[e.spec];
    if (kn) {
      if (!e.G && d < kd) {
        kd = d;
        ke = [e, wp.clone()];
      }
    } else if (d < nd) {
      nd = d;
      ne = [e, wp.clone()];
    }
  }
  const dirU = p => {
    const v = p.clone().sub(cp),
      dy = v.y;
    const a = Math.atan2(cf.z * v.x - cf.x * v.z, cf.x * v.x + cf.z * v.z);
    return (
      (Math.abs(a) < 0.5 ? 'adelante' : Math.abs(a) > 2.6 ? 'atrás' : a > 0 ? 'a la izquierda' : 'a la derecha') +
      (dy > 2 ? ' y más arriba' : dy < -2 ? ' y más abajo' : '')
    );
  };
  const nm = e => {
    const q = e.fish ? FISH.find(x => x.id === e.fish) : SPECIES.find(x => x.id === e.spec);
    return q ? q.name : '';
  };
  if (ne && nd < 35) {
    el.textContent =
      nd < 16
        ? '🐟 Algo que no conocés nada muy cerca, ' + dirU(ne[1]) + '. Usá la cámara'
        : '🫧 Por acá nada algo nuevo';
    el.className = 'show new';
  } else if (ke && kd < 12) {
    el.textContent = '🐠 Por acá nada: ' + nm(ke[0]) + ', ' + dirU(ke[1]);
    el.className = 'show known';
  } else el.className = '';
}
function updateTrail() {
  updateTrail0();
  trailNb();
}
function updateTrail0() {
  const el = $('#trail');
  if (INTRO) {
    el.className = '';
    return;
  }
  const nb = openNb();
  if (DIVE.on && nb === 'buceo' && !caveView) {
    diveTrail(el);
    return;
  }
  if (caveView || DIVE.on || !nb) {
    el.classList.remove('show');
    el.className = '';
    return;
  }
  if (nb === 'micro') {
    let bd = 1e9,
      bs = null;
    for (const st of MSITES) {
      if (SAVE.samples && SAVE.samples[st.id]) continue;
      const d = Math.hypot(car.x - st.x, car.z - st.z);
      if (d < bd) {
        bd = d;
        bs = st;
      }
    }
    if (bs && bd < 45) {
      el.textContent =
        bd < 14
          ? '🔬 Hay una piedra de muestras muy cerca. Bajate a buscarla'
          : '🔬 Por acá se podría juntar una muestra';
      el.className = 'show new';
    } else el.className = '';
    return;
  }
  if (nb === 'habitantes') {
    let near = null,
      nd = 1e9;
    const P = [];
    if (!SAVE.alero && typeof ALERO !== 'undefined') P.push([ALERO.x, ALERO.z]);
    if (!SAVE.hall && typeof HALL !== 'undefined' && HALL.x !== undefined) P.push([HALL.x, HALL.z]);
    for (const p of P) {
      const d = Math.hypot(car.x - p[0], car.z - p[1]);
      if (d < nd) {
        nd = d;
        near = p;
      }
    }
    if (near && nd < 60) {
      el.textContent = '🏺 Algo de los primeros habitantes, cerca de acá';
      el.className = 'show new';
    } else el.className = '';
    return;
  }
  const dirM = a => {
    const ref = photo ? photoYaw : car.h;
    let d = Math.atan2(-(a.x - car.x), -(a.z - car.z)) - ref;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    return Math.abs(d) < 0.5 ? 'adelante' : Math.abs(d) > 2.6 ? 'atrás' : d > 0 ? 'a la izquierda' : 'a la derecha';
  };
  if (nb === 'mio') {
    const C = [];
    const add = (x, z, r, t) => {
      if (x === undefined) return;
      const d = Math.hypot(car.x - x, car.z - z);
      if (d < r) C.push([d, t, {x, z}]);
    };
    if (!SAVE.mask) add(CHEST.x, CHEST.z, 60, '🔎 Hay un hallazgo escondido cerca de acá');
    if (!SAVE.micro) add(CASITA.mx, CASITA.mz, 60, '🔎 Hay un hallazgo escondido cerca de acá');
    if (!SAVE.alero && typeof ALERO !== 'undefined')
      add(ALERO.x, ALERO.z, 60, '🔎 Hay un hallazgo escondido cerca de acá');
    if (!SAVE.hall && typeof HALL !== 'undefined') add(HALL.x, HALL.z, 60, '🔎 Hay un hallazgo escondido cerca de acá');
    if (!SAVE.nest) add(NEST.x, NEST.z, 45, '🏅 Por acá se puede ganar un logro: buscá con cuidado');
    if (!SAVE.mudWin) add(BARRO.x, BARRO.z, 50, '🏅 Por acá se puede ganar un logro: el barrial');
    for (const p of PLACES_AV())
      if (!SAVE.places.includes(p.id)) add(p.x, p.z, (p.r || 20) + 55, '📍 Cerca hay un lugar para descubrir');
    if (!C.length) {
      for (const a of animals) {
        if (!a.g.visible || !SPECIALS[a.sp.id]) continue;
        const f = SAVE.found[a.sp.id];
        if (!f || f.flyImg || (f.x2 && f.x2.img) || (a.sp.id === 'tero' && SAVE.nest)) continue;
        const d = Math.hypot(car.x - a.x, car.z - a.z);
        if (d < 26) C.push([d, '✦ Por acá anda: ' + a.sp.name + '. Se le puede sacar una foto especial', a]);
      }
    }
    if (C.length) {
      C.sort((a, b) => a[0] - b[0]);
      const c = C[0];
      el.textContent = c[1] + (c[0] > 8 ? ', ' + dirM(c[2]) : '');
      el.className = 'show new';
    } else el.className = '';
    return;
  }
  if (nb !== 'campo') {
    el.className = '';
    return;
  }
  let nd = 1e9,
    na = null,
    kd = 1e9,
    ka = null;
  for (const a of animals) {
    if (!a.g.visible || a.sp.hab === 'air' || a.sp.secret) continue;
    const d = Math.hypot(car.x - a.x, car.z - a.z);
    if (SAVE.found[a.sp.id]) {
      if (d < kd) {
        kd = d;
        ka = a;
      }
    } else if (d < nd) {
      nd = d;
      na = a;
    }
  }
  const dirTo = a => {
    const ref = photo ? photoYaw : car.h;
    let d = Math.atan2(-(a.x - car.x), -(a.z - car.z)) - ref;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    const dy = a.y - car.y;
    return (
      (Math.abs(d) < 0.5 ? 'adelante' : Math.abs(d) > 2.6 ? 'atrás' : d > 0 ? 'a la izquierda' : 'a la derecha') +
      (dy > 5 ? ' y más arriba' : dy < -5 ? ' y más abajo' : '')
    );
  };
  if (na && nd < 55) {
    el.textContent =
      nd < 25
        ? '✨ Algo que no conocés, muy cerca, ' + dirTo(na) + '. Frená y usá la cámara'
        : '✨ Huellas frescas de fauna por acá';
    el.className = 'show new';
  } else if (ka && kd < 22) {
    el.textContent = '🐾 Por acá anda: ' + ka.sp.name + ', ' + dirTo(ka);
    el.className = 'show known';
  } else el.className = '';
}
function loop() {
  const dt = Math.min(0.05, clock.getDelta()),
    time = clock.elapsedTime;
  if (started) perfCheck();
  // personalizando, el juego queda en pausa
  if (started && !CUST.on) {
    if (WALK.on) updateWalk(dt, time);
    else updateCar(dt, time);
    updateWalkUI(dt);
    updateAnimals(dt, time);
    postAnim(dt, time);
    updateCalls(dt);
    updateRace(dt, time);
    updateChicks(dt);
    posT += dt;
    if (posT > 4) {
      posT = 0;
      savePos();
    }
    updateParts(dt);
    updateFalls(dt);
    updateCave(dt, time);
    updateDiving(dt, time);
    updateSurf(time);
    updateClouds(dt);
    {
      let kl = k('KeyA') || k('ArrowLeft'),
        kr = k('KeyD') || k('ArrowRight'),
        ku = k('KeyW') || k('ArrowUp'),
        kd = k('KeyS') || k('ArrowDown');
      const sv = document.querySelector('#wheel svg');
      // (en foto las teclas mueven la cámara, no el volante ni los pedales)
      if (photo) kl = kr = ku = kd = false;
      if (sv && !T.steerA && (kl || kr || sv._k)) {
        sv._k = kl || kr;
        sv.style.transform = 'rotate(' + ((kr ? 1 : 0) - (kl ? 1 : 0)) * 70 + 'deg)';
      }
      const tu = $('#tU'),
        td = $('#tD');
      if (tu && !T.up) tu.classList.toggle('on', ku);
      if (td && !T.down) td.classList.toggle('on', kd);
    }
    if (window.updateAnts) updateAnts(dt, time);
    if (window.updateBees) updateBees(dt, time);
    if (ALERO.light) ALERO.light.intensity = caveView && caveView.alc ? 1.4 : 0;
    if (Math.hypot(car.x - MPOOL.x, car.z - MPOOL.z) < 120) updateMCur(dt);
    try {
      FLOW.update(dt);
    } catch (e) {}
    updateMicro(dt);
    truck.visible = !photo || DIVE.on || !!caveView || WALK.on;
    fogT += dt;
    if (fogT > 0.25) {
      fogT = 0;
      revealFog();
      checkPlaces();
    }
    fogSaveT += dt;
    if (fogSaveT > 8) {
      fogSaveT = 0;
      saveFog();
      checkZoomUnlock();
    }
    trailT += dt;
    if (trailT > 0.5) {
      trailT = 0;
      updateTrail();
      updateZone();
    }
  } else {
    if (!dragging) startA += dt * 0.04;
  }
  if (CUST.on && started) window._custCam = 1;
  if (started && !CUST.on) updateCamera(dt);
  else if (CUST.on) {
    const av = CUST.tab === 'avatar',
      tp = truck.position,
      fx = -Math.sin(truck.rotation.y),
      fz = -Math.cos(truck.rotation.y);
    let T, dd;
    if (av && typeof CANOE !== 'undefined' && CANOE.on && CUST.avPos) {
      AV.visible = true;
      AV.position.copy(CUST.avPos);
      AV.rotation.y = CUST.avRot;
      T = new THREE.Vector3(CUST.avPos.x, CUST.avPos.y + 0.3, CUST.avPos.z);
      dd = 3.4;
      if (CUST.yaw == null) {
        CUST.yaw = CUST.avRot + 0.5;
        CUST.pitch = 0.42;
      }
    } else if (av) {
      const ax0 = tp.x + fx * 4.5,
        az0 = tp.z + fz * 4.5;
      AV.visible = true;
      AV.position.set(ax0, H(ax0, az0), az0);
      AV.rotation.y = Math.atan2(-fx, -fz);
      T = new THREE.Vector3(ax0, AV.position.y + 0.15, az0);
      dd = 3.2;
      if (CUST.yaw == null) {
        CUST.yaw = Math.atan2(fx, fz) + 0.19;
        CUST.pitch = 0.34;
      }
    } else if (CUST.tab === 'nb') {
      const B = nbBook3D(),
        fx2 = -Math.sin(truck.rotation.y),
        fz2 = -Math.cos(truck.rotation.y),
        bx = tp.x + fx2 * 3.2 + fz2 * 1.5,
        bz = tp.z + fz2 * 3.2 - fx2 * 1.5,
        tt = performance.now() / 1000;
      if (CUST.yaw == null) {
        CUST.yaw = Math.atan2(fx2, fz2) + 0.15;
        CUST.pitch = 0.12;
        CUST.nbYaw = CUST.yaw;
      }
      B.visible = true;
      B.position.set(bx, Math.max(H(bx, bz), tp.y - 1.2) + 1.9 + Math.sin(tt * 1.3) * 0.05, bz);
      // el cuaderno queda quieto (apenas se mece) y la cámara orbita a su alrededor
      B.rotation.set(0, (CUST.nbYaw ?? CUST.yaw) + Math.sin(tt * 0.7) * 0.08, 0);
      const U = B.userData;
      U.open += (U.target - U.open) * 0.08;
      U.piv.rotation.y = -U.open * Math.PI * 0.92;
      T = new THREE.Vector3(bx, B.position.y - 0.35, bz);
      dd = 3.3;
      AV.visible = WALK.on;
    } else if (CUST.tab === 'canoe' && CANOE.obj) {
      AV.visible = WALK.on;
      if (CUST.yaw == null) {
        CUST.yaw = CANOE.h;
        CUST.pitch = 1.4;
      }
      const cp = CANOE.obj.position;
      T = new THREE.Vector3(cp.x + Math.sin(CUST.yaw) * 1.5, cp.y, cp.z + Math.cos(CUST.yaw) * 1.5);
      dd = 7.2;
    } else {
      AV.visible = WALK.on;
      T = new THREE.Vector3(tp.x, tp.y - 1.4, tp.z);
      dd = 10.5;
      if (CUST.yaw == null) {
        CUST.yaw = truck.rotation.y + 0.9;
        CUST.pitch = 0.43;
      }
    }
    dd *= CUST.zoom || 1;
    camera.position.set(
      T.x + Math.sin(CUST.yaw) * Math.cos(CUST.pitch) * dd,
      T.y + Math.sin(CUST.pitch) * dd,
      T.z + Math.cos(CUST.yaw) * Math.cos(CUST.pitch) * dd
    );
    const gh = H(camera.position.x, camera.position.z) + 0.4;
    if (camera.position.y < gh) camera.position.y = gh;
    camera.lookAt(T);
    // celular horizontal: el panel va a la derecha, así que la imagen se corre a la izquierda
    const W = renderer.domElement.clientWidth,
      Hh = renderer.domElement.clientHeight,
      pw = W > Hh && Hh <= 520 ? Math.min(W * 0.52, 440) : 0;
    if (pw) camera.setViewOffset(W, Hh, pw / 2, 0, W, Hh);
    else if (camera.view && camera.view.enabled) camera.clearViewOffset();
  } else {
    if (camera.view && camera.view.enabled) camera.clearViewOffset();
    const a = startA + camOrbit,
      el = Math.max(0.04, Math.min(1.35, 0.27 + camTilt)),
      dd = 22 * camZoom;
    camera.position.set(
      car.x + Math.sin(a) * Math.cos(el) * dd,
      car.y + 1.2 + Math.sin(el) * dd,
      car.z + Math.cos(a) * Math.cos(el) * dd
    );
    const gh = H(camera.position.x, camera.position.z) + 1;
    if (camera.position.y < gh) camera.position.y = gh;
    camera.lookAt(car.x, car.y + 1.2, car.z);
  }
  sky.position.copy(camera.position);
  sun.position.set(car.x + sunDir.x * 160, car.y + sunDir.y * 160, car.z + sunDir.z * 160);
  sun.target.position.set(car.x, car.y, car.z);
  waterTex.offset.x = time * 0.006;
  waterTex.offset.y = time * 0.004;
  if (window.XRT && XRT.on) XRT.pose();
  renderer.render(DIVE.on && DIVE.scene ? DIVE.scene : scene, camera);
  if (started) drawMinimap();
  if (mapOpen && fogT === 0) drawBigMap();
  if (!(window.XRT && XRT.on)) requestAnimationFrame(loop);
}