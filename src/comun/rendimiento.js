// ===== RENDIMIENTO =====

// cada bosque, pastizal y pedregal se parte en cuadrantes: solo se dibuja lo que entra en la cámara y en la sombra
const VEGCH = [];
function chunkInstances(m, tile) {
  const n = m.count;
  if (n < 120) return;
  const groups = new Map(),
    mat = new THREE.Matrix4(),
    col = new THREE.Color();
  {
    if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere();
    const b = m.geometry.boundingSphere,
      r = b.radius + b.center.length();
    m.getMatrixAt(0, mat);
    const sc = Math.hypot(mat.elements[0], mat.elements[1], mat.elements[2]);
    if (r * Math.max(1, sc) < 1.6) tile = 40;
  }
  for (let i = 0; i < n; i++) {
    m.getMatrixAt(i, mat);
    const key = Math.floor(mat.elements[12] / tile) + ',' + Math.floor(mat.elements[14] / tile);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(i);
  }
  if (!m.geometry.boundingSphere) m.geometry.computeBoundingSphere();
  const gb = m.geometry.boundingSphere,
    gr = gb.radius + gb.center.length();
  for (const [key, list] of groups) {
    const g2 = new THREE.BufferGeometry();
    for (const a in m.geometry.attributes) g2.setAttribute(a, m.geometry.attributes[a]);
    if (m.geometry.index) g2.setIndex(m.geometry.index);
    const im = new THREE.InstancedMesh(g2, m.material, list.length);
    let y0 = 1e9,
      y1 = -1e9,
      ms = 1;
    list.forEach((idx, j) => {
      m.getMatrixAt(idx, mat);
      im.setMatrixAt(j, mat);
      const e = mat.elements;
      y0 = Math.min(y0, e[13]);
      y1 = Math.max(y1, e[13]);
      ms = Math.max(ms, Math.hypot(e[0], e[1], e[2]), Math.hypot(e[4], e[5], e[6]));
      if (m.instanceColor) {
        m.getColorAt(idx, col);
        im.setColorAt(j, col);
      }
    });
    const k = key.split(',').map(Number);
    g2.boundingSphere = new THREE.Sphere(
      new THREE.Vector3((k[0] + 0.5) * tile, (y0 + y1) / 2, (k[1] + 0.5) * tile),
      Math.hypot(tile * 0.71, (y1 - y0) / 2) + gr * ms
    );
    im.frustumCulled = true;
    im.castShadow = m.castShadow;
    im.receiveShadow = m.receiveShadow;
    im.userData = Object.assign({}, m.userData);
    if (tile === 40) {
      im.userData.lod = {x0: k[0] * tile, z0: k[1] * tile, t: tile, g: !!m.userData.grass};
      VEGCH.push(im);
    }
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    scene.add(im);
  }
  scene.remove(m);
}
scene.children.filter(o => o.isInstancedMesh && !o.userData.dyn).forEach(m => chunkInstances(m, 110));
// si la máquina va lenta, baja la resolución, la sombra y el pasto (sin achicar la vista lejana)
let perfT0 = 0,
  perfN = 0,
  perfLvl = 0,
  perfUp = 0,
  perfUpAt = -1e9,
  perfNoUp = false,
  perfInit = false,
  perfMan = null,
  perfProbe = null,
  perfCap = false;
const PERF = [
  [0, 2048, 1, 1],
  [0.85, 1024, 1, 0.55],
  [0.7, 512, 0.7, 0.55],
  [0.7, 512, 0.55, 0.55],
  [0.55, 512, 0.45, 0.3]
];
function applyPerf(l) {
  const P = PERF[l],
    base = Math.min(1, window.devicePixelRatio || 1);
  renderer.setPixelRatio(l ? base * P[0] : Math.min(window.devicePixelRatio || 1, 1.75));
  sun.shadow.mapSize.set(P[1], P[1]);
  sun.castShadow = l < 3;
  LODK = P[2];
  scene.children.forEach(o => {
    if (o.userData && o.userData.grass) {
      if (o.userData.gc0 === undefined) o.userData.gc0 = o.count;
      o.count = Math.floor(o.userData.gc0 * P[3]);
    }
  });
  if (sun.shadow.map) {
    sun.shadow.map.dispose();
    sun.shadow.map = null;
  }
  resize();
  try {
    localStorage.setItem('sg_perf', String(l));
  } catch (e) {}
  qHud();
}
function qHud() {
  const q = $('#qHud');
  if (!q) return;
  const n = 5 - perfLvl;
  q.innerHTML =
    [0, 1, 2, 3, 4]
      .map(i => '<i class="' + (i < n ? 'on' : '') + '" style="height:' + (3 + i * 2) + 'px"></i>')
      .join('') + (perfMan === null ? '<b>A</b>' : '');
  q.title = 'Calidad ' + (perfMan === null ? 'automática' : 'fija') + ': ' + n + ' de 5';
  const dv = !!(SAVE.dev || (typeof COLAB === 'function' && COLAB()));
  q.classList.toggle('dv', dv);
}
function qCycle() {
  // automática → 4 → 3 → 2 → 1 → 5 (la mejor) → automática
  perfMan = perfMan === null ? 1 : perfMan >= 4 ? 0 : perfMan === 0 ? null : perfMan + 1;
  try {
    localStorage.setItem('sg_perfm', perfMan === null ? '' : String(perfMan));
  } catch (e) {}
  perfUp = 0;
  perfNoUp = false;
  if (perfMan !== null) {
    perfLvl = perfMan;
    applyPerf(perfLvl);
  } else qHud();
  toast(perfMan === null ? 'Calidad: automática' : 'Calidad fija: ' + (5 - perfMan) + ' de 5');
}
// si la máquina va lenta baja la calidad en 4 escalones; si después anda holgada vuelve a subir. Recuerda el escalón, pero al abrir arranca dos más arriba y baja sólo si hace falta.
// tope de 30 cuadros (ahorro de batería): si va clavada en ~30 se prueba bajar un escalón; si no mejora nada era el tope de la pantalla, se vuelve atrás y no se baja más en esa partida.
function perfCheck() {
  const now = performance.now();
  if (!perfInit) {
    perfInit = true;
    try {
      const m = localStorage.getItem('sg_perfm');
      if (m !== null && m !== '') perfMan = Math.max(0, Math.min(4, parseInt(m, 10) || 0));
    } catch (e) {}
    if (perfMan !== null) {
      perfLvl = perfMan;
      applyPerf(perfMan);
    } else {
      let l = 0;
      try {
        l = Math.max(0, Math.min(4, parseInt(localStorage.getItem('sg_perf') || '0', 10) || 0));
      } catch (e) {}
      l = Math.max(0, l - 2);
      if (l) {
        perfLvl = l;
        applyPerf(l);
      } else {
        try {
          localStorage.setItem('sg_perf', '0');
        } catch (e) {}
        qHud();
      }
    }
  }
  if (perfMan !== null) return;
  if (!perfT0) {
    perfT0 = now;
    perfN = 0;
    return;
  }
  perfN++;
  const el = (now - perfT0) / 1000;
  if (el < 5) return;
  const fps = perfN / el;
  perfT0 = now;
  perfN = 0;
  if (el > 8) return;
  if (fps >= 40) perfCap = false;
  if (fps < 34) {
    perfUp = 0;
    if (perfProbe) {
      const pr = perfProbe;
      perfProbe = null;
      if (fps >= 27 && Math.abs(fps - pr.fps) < 1.5) {
        perfCap = true;
        perfLvl = pr.from;
        applyPerf(perfLvl);
        return;
      }
    }
    if (perfCap && fps >= 25) return;
    if (perfLvl >= 4) return;
    if (fps >= 27) perfProbe = {from: perfLvl, fps};
    if (now - perfUpAt < 25000) perfNoUp = true;
    perfLvl++;
    if (perfLvl === 1) trackOnce('lento', 'Rendimiento bajo');
    if (perfLvl === 3) trackOnce('lento3', 'Rendimiento muy bajo');
    if (perfLvl === 4) trackOnce('lento4', 'Rendimiento mínimo');
    applyPerf(perfLvl);
    return;
  }
  perfProbe = null;
  if (fps >= 48 && perfLvl > 0 && !perfNoUp) {
    perfUp += el;
    if (perfUp >= 30) {
      perfUp = 0;
      perfLvl--;
      perfUpAt = now;
      applyPerf(perfLvl);
    }
  } else perfUp = 0;
}