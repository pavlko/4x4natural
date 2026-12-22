// ===== CANOA DE TRONCO =====
// se rema por el arroyo (del pozo de la cascada a la laguna) y, donde hay salida, por el mar. Escondida entre pastizales en la orilla de enfrente a la casilla.
const CANOE = {
  ok: !AULA,
  on: false,
  x: 0,
  z: 0,
  h: Math.PI,
  v: 0,
  w: 0,
  ph: 0,
  side: 1,
  moored: true,
  home: null,
  obj: null,
  pad: null,
  y: -0.06
};
const CWL = -0.06;
function inCurtain(x, z) {
  const z0 = (FALLS.zb || FALLS.z + 5) - 1.8;
  return Math.abs(x - FALLS.x) < 3.9 && z > z0 && z < z0 + 6;
}
function canoeCur(x, z) {
  if (inCurtain(x, z)) {
    const z0 = (FALLS.zb || FALLS.z + 5) - 1.8,
      k = 1 - (z - z0) / 6;
    return [(x - FALLS.x) * 0.25, 3.4 + 6.5 * k];
  }
  if (z < -257 || z > LAG2.z - 20) return [0, 0];
  const w = riverW(z),
    d = Math.abs(x - riverX(z));
  if (d > w + 1.5) return [0, 0];
  const dr = 35 * 0.011 * Math.cos(z * 0.011) + 12 * 0.031 * Math.cos(z * 0.031 + 1),
    l = Math.hypot(dr, 1),
    strong = z < -245 ? 3.4 : z < -130 ? 3.2 : z < -110 ? mix(0.32, 3.2, (-110 - z) / 20) : 0.32,
    k =
      strong *
      (strong > 1 ? 1 - 0.25 * Math.min(1, (d / (w + 1)) ** 2) : 1 - Math.min(1, (d / (w + 1)) ** 2)) *
      (1 - 0.7 * (1 - ss(6, 16, Math.abs(z - 18))));
  return [(dr / l) * k, (1 / l) * k];
}
function canoeWet(x, z) {
  if (Math.abs(x) > HALF - 4 || z < -HALF + 4) return false;
  if (z > HALF - 4) return typeof seaOK === 'function' && z < COASTZ(x) + 74;
  if (z < -257) {
    if (z < FALLS.z + 1.5) return false;
    if (x - ALERO.x > -2.6 && x - ALERO.x < 4.3 && z < ALERO.z + 1.7 && z > ALERO.z - 1.3) return false;
  }
  if (H(x, z) > -0.38) return false;
  const o = hitObs(x, z, 0.45);
  if (o && o.t !== 1) return false;
  return true;
}
function canoeFits(x, z, h) {
  const fx = -Math.sin(h) * 1.7,
    fz = -Math.cos(h) * 1.7;
  return canoeWet(x, z) && canoeWet(x + fx, z + fz) && canoeWet(x - fx, z - fz);
}
if (CANOE.ok) {
  // lugar de la canoa: en tierra, en la orilla oeste donde empieza la laguna del arroyo (enfrente de la casilla)
  const hz = LAG2.z - 14;
  let ex = riverX(hz) - 3;
  for (let x = riverX(hz); x > riverX(hz) - 40; x -= 0.25) {
    if (H(x, hz) > 0.15) {
      ex = x;
      break;
    }
  }
  let hx = ex - 2.6,
    bq = 1e9;
  for (let d = 2.2; d < 7; d += 0.2) {
    const x = ex - d,
      hs = [H(x, hz), H(x - 2.1, hz), H(x + 2.1, hz), H(x, hz - 0.5), H(x, hz + 0.5)],
      lo = Math.min(...hs),
      hi = Math.max(...hs);
    if (lo > 0.08 && hi < 1.6 && !hitObs(x, hz, 1.3) && !hitObs(x - 2.1, hz, 1) && !hitObs(x + 2.1, hz, 1)) {
      const q = hi - lo;
      if (q < bq) {
        bq = q;
        hx = x;
      }
      if (q < 0.35) break;
    }
  }
  let lx = ex + 4;
  for (let x = ex; x < ex + 20; x += 0.25) {
    if (canoeFits(x, hz, -Math.PI / 2)) {
      lx = x + 1.4;
      break;
    }
  }
  CANOE.home = {x: hx, z: hz, h: -Math.PI / 2, lx: lx};
  {
    const rk = M(0x6b665c, 0.95, {flatShading: true}),
      rg = jitter(new THREE.DodecahedronGeometry(1, 1), 0.28);
    for (const [dx, dz, s1, s2, s3] of [
      [-3, -1.4, 1.1, 0.8, 1],
      [-0.6, 1.75, 0.95, 0.7, 0.85],
      [0.9, -1.75, 0.8, 0.55, 0.7],
      [-2.2, 2, 0.7, 0.5, 0.6]
    ]) {
      const x = hx + dx,
        z = hz + dz,
        r = new THREE.Mesh(rg, rk);
      r.scale.set(s1, s2, s3);
      r.rotation.y = dx * 1.7;
      r.position.set(x, H(x, z) + s2 * 0.35, z);
      r.castShadow = true;
      r.receiveShadow = true;
      scene.add(r);
      addObs(x, z, s1 * 0.8, 2);
    }
  }
  // escondida entre pastizales, bien pegada al agua
  {
    let sd = 9;
    const R = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const rg = new THREE.ConeGeometry(0.05, 1, 4);
    rg.translate(0, 0.5, 0);
    const N = 190,
      im = new THREE.InstancedMesh(rg, M(0xffffff, 0.9), N),
      col = new THREE.Color();
    let n = 0;
    const hz2 = CANOE.home.z;
    for (let t = 0; t < 900 && n < N; t++) {
      const a = R() * 6.28,
        r = 0.85 + R() * 4.2,
        x = hx + Math.cos(a) * r * 1.1,
        z = hz2 + Math.sin(a) * r * 1.45;
      const h = H(x, z);
      if (h < -1.1 || h > 1.8) continue;
      if (Math.abs(z - hz2) < 1.15 && x > hx - 2.9 && x < lx + 2.6) continue;
      if (
        Math.hypot(x - hx + 3, z - hz2 + 1.4) < 1.3 ||
        Math.hypot(x - hx + 0.6, z - hz2 - 1.75) < 1.1 ||
        Math.hypot(x - hx - 0.9, z - hz2 + 1.75) < 0.9
      )
        continue;
      dummy.position.set(x, Math.max(h, CWL - 0.05), z);
      dummy.rotation.set((R() - 0.5) * 0.35, R() * 6, (R() - 0.5) * 0.35);
      const sc = 1.9 + R() * 1.3;
      dummy.scale.set(1 + R(), sc, 1 + R());
      dummy.updateMatrix();
      im.setMatrixAt(n, dummy.matrix);
      col.setHSL(0.12 + R() * 0.08, 0.3 + R() * 0.25, 0.42 + R() * 0.18);
      im.setColorAt(n, col);
      n++;
    }
    im.count = n;
    im.castShadow = true;
    im.userData.dyn = 1;
    im.instanceMatrix.needsUpdate = true;
    if (im.instanceColor) im.instanceColor.needsUpdate = true;
    scene.add(im);
  }
  // canoa: tronco ahuecado, borde y asiento; remo corto
  const C = new THREE.Group();
  C.rotation.order = 'YXZ';
  const bark = M(0x553a24, 0.95),
    inner = M(0x33221a, 0.97, {side: THREE.BackSide}),
    hg = new THREE.SphereGeometry(1, 18, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
  CANOE.matBark = bark;
  CANOE.matInner = inner;
  const hull = new THREE.Mesh(hg, bark);
  hull.scale.set(0.46, 0.36, 2.2);
  hull.castShadow = true;
  C.add(hull);
  const hin = new THREE.Mesh(hg, inner);
  hin.scale.set(0.41, 0.13, 2.12);
  C.add(hin);
  {
    const cv = document.createElement('canvas');
    cv.width = 4096;
    cv.height = 160;
    const g2 = cv.getContext('2d'),
      SX = 296,
      SY = 491,
      red = 'rgba(158,52,30,.95)',
      och = 'rgba(190,108,48,.92)';
    const tri = (pts, c) => {
      g2.fillStyle = c;
      g2.beginPath();
      pts.forEach(p => g2.lineTo(p[0], p[1]));
      g2.closePath();
      g2.fill();
    };
    g2.setTransform(SX, 0, 0, SY, 0, 0);
    const W = 4096 / SX,
      MID = W / 2;
    for (let x = 0; x < W; x += 0.12) {
      tri(
        [
          [x, 0.006],
          [x + 0.06, 0.028],
          [x + 0.12, 0.006],
          [x + 0.12, 0.016],
          [x + 0.06, 0.038],
          [x, 0.016]
        ],
        red
      );
    }
    for (let x = 0.03; x < W; x += 0.12) {
      g2.fillStyle = och;
      g2.fillRect(x, 0.13, 0.03, 0.01);
    }
    // biguá volando visto desde arriba: cuerpo, cuello largo, alas abiertas en escalones
    const bigua = cx => {
      g2.save();
      g2.translate(cx, 0.098);
      tri(
        [
          [0, -0.075],
          [0.012, -0.05],
          [0.014, 0.03],
          [0, 0.07],
          [-0.014, 0.03],
          [-0.012, -0.05]
        ],
        red
      );
      tri(
        [
          [-0.006, -0.075],
          [0, -0.088],
          [0.006, -0.075]
        ],
        och
      );
      for (const sd of [-1, 1]) {
        tri(
          [
            [sd * 0.012, -0.02],
            [sd * 0.09, -0.04],
            [sd * 0.17, -0.03],
            [sd * 0.25, -0.012],
            [sd * 0.17, -0.002],
            [sd * 0.09, 0.006],
            [sd * 0.012, 0.012]
          ],
          red
        );
        tri(
          [
            [sd * 0.06, -0.022],
            [sd * 0.13, -0.03],
            [sd * 0.19, -0.02],
            [sd * 0.12, -0.012]
          ],
          och
        );
      }
      tri(
        [
          [-0.02, 0.06],
          [0.02, 0.06],
          [0.012, 0.085],
          [-0.012, 0.085]
        ],
        red
      );
      g2.restore();
    };
    const words = (x, al) => {
      g2.save();
      g2.fillStyle = och;
      g2.font = '700 .066px "Barlow Condensed", "Arial Narrow", sans-serif';
      g2.textAlign = al;
      g2.textBaseline = 'middle';
      g2.fillText('SAFARI GAUCHO', x, 0.1);
      g2.restore();
    };
    const tx = new THREE.CanvasTexture(cv);
    tx.anisotropy = 4;
    const bm = new THREE.MeshStandardMaterial({
      map: tx,
      transparent: true,
      depthWrite: false,
      roughness: 0.9,
      polygonOffset: true,
      polygonOffsetFactor: -2
    });
    const band = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 6, 0, Math.PI * 2, Math.PI / 2, 0.9), bm);
    band.scale.set(0.462, 0.362, 2.21);
    C.add(band);
  }
  {
    const cv = document.createElement('canvas');
    cv.width = 512;
    cv.height = 1190;
    const g = cv.getContext('2d'),
      S = 512 / 0.56,
      red = 'rgba(214,118,70,.95)',
      och = 'rgba(236,186,118,.95)';
    const tri = (pts, c) => {
      g.fillStyle = c;
      g.beginPath();
      pts.forEach(p => g.lineTo(p[0], p[1]));
      g.closePath();
      g.fill();
    };
    g.setTransform(S, 0, 0, S, 0, 0);
    g.translate(0.28, 0.3);
    g.scale(0.8, 0.8);
    // biguá volando visto desde arriba, la cabeza hacia la proa: flaco, cuello largo, alas angostas, cola larga
    tri(
      [
        [0, -0.07],
        [0.022, -0.02],
        [0.026, 0.07],
        [0.012, 0.15],
        [-0.012, 0.15],
        [-0.026, 0.07],
        [-0.022, -0.02]
      ],
      red
    );
    tri(
      [
        [-0.008, -0.07],
        [-0.007, -0.2],
        [0, -0.215],
        [0.007, -0.2],
        [0.008, -0.07]
      ],
      red
    );
    tri(
      [
        [-0.016, -0.205],
        [0, -0.235],
        [0.016, -0.205],
        [0, -0.195]
      ],
      red
    );
    tri(
      [
        [-0.004, -0.232],
        [0, -0.27],
        [0.004, -0.232]
      ],
      och
    );
    for (const sd of [-1, 1]) {
      tri(
        [
          [sd * 0.02, -0.03],
          [sd * 0.12, -0.035],
          [sd * 0.21, -0.02],
          [sd * 0.23, -0.008],
          [sd * 0.2, 0.0],
          [sd * 0.11, 0.01],
          [sd * 0.02, 0.03]
        ],
        red
      );
    }
    tri(
      [
        [-0.014, 0.14],
        [0.014, 0.14],
        [0.022, 0.24],
        [0, 0.255],
        [-0.022, 0.24]
      ],
      red
    );
    // estela en V hacia atrás
    for (const sd of [-1, 1])
      for (let k = 0; k < 7; k++) {
        const t0 = 0.04 + k * 0.085,
          t1 = t0 + 0.05,
          o = 0.05;
        tri(
          [
            [sd * (o + t0 * 0.25), t0],
            [sd * (o + t1 * 0.25), t1],
            [sd * (o + t1 * 0.25 + 0.012), t1],
            [sd * (o + t0 * 0.25 + 0.012), t0]
          ],
          och
        );
      }
    // guarda de triángulos y SAFARI GAUCHO, del lado del remero
    g.fillStyle = och;
    g.font = '700 .066px "Barlow Condensed", "Arial Narrow", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = '700 .075px "Barlow Condensed", "Arial Narrow", sans-serif';
    g.fillText('SAFARI', 0, 0.5);
    g.fillText('GAUCHO', 0, 0.585);
    const pl = new THREE.Mesh(
      new THREE.PlaneGeometry(0.56, 1.3),
      new THREE.MeshStandardMaterial({
        map: new THREE.CanvasTexture(cv),
        transparent: true,
        depthWrite: false,
        roughness: 0.95,
        polygonOffset: true,
        polygonOffsetFactor: -2
      })
    );
    pl.rotation.x = -Math.PI / 2;
    pl.position.set(0, -0.112, -0.72);
    C.add(pl);
    CANOE.artCv = cv;
    CANOE.artTex = pl.material.map;
    CANOE.artPl = pl;
    CANOE.artP0 = pl.position.clone();
    setTimeout(() => {
      try {
        const c = custom();
        drawCanoeArt(c.canoe || 'bigua', c.canoeDraw, c);
      } catch (e) {}
    }, 0);
    {
      const o = document.createElement('canvas');
      o.width = cv.width;
      o.height = cv.height;
      o.getContext('2d').drawImage(cv, 0, 0);
      CANOE.artOrig = o;
    }
  }
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.045, 6, 32), M(0x4a3220, 0.9));
  rim.rotation.x = Math.PI / 2;
  rim.scale.set(0.44, 2.17, 1);
  C.add(rim);
  {
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.86, 1.02, 48), M(0x4a3220, 0.95, {side: THREE.DoubleSide}));
    ring.rotation.x = -Math.PI / 2;
    ring.scale.set(0.46, 2.2, 1);
    ring.position.y = -0.004;
    C.add(ring);
  }
  const P = new THREE.Group();
  P.position.set(0.36, 0.32, 1.0);
  C.add(P);
  const pw = M(0xa47a4a, 0.8);
  part(CYL, pw, 0, -0.15, 0, 0.028, 0.85, 0.028, P);
  part(SPH, pw, 0, -0.66, 0, 0.075, 0.18, 0.016, P);
  part(BOX, pw, 0, 0.3, 0, 0.1, 0.03, 0.03, P);
  CANOE.obj = C;
  CANOE.pad = P;
  scene.add(C);
  canoeHome();
}
function devTurbo(o, tin, n, d) {
  const up = tin > 0,
    now = performance.now();
  if (up && !o.wasUp) {
    o.taps = now - (o.lastTap || 0) < 450 ? (o.taps || 0) + 1 : 1;
    o.lastTap = now;
  }
  o.wasUp = up;
  return up && o.taps >= 3 ? (SAVE.dev || (typeof COLAB === 'function' && COLAB()) ? d : n) : 1;
}
function canoeHome() {
  if (!CANOE.ok) return;
  if (CANOE.gear) {
    CANOE.obj.remove(CANOE.gear);
    CANOE.gear = null;
  }
  if (typeof BED !== 'undefined') BED.visible = true;
  Object.assign(CANOE, {x: CANOE.home.x, z: CANOE.home.z, h: CANOE.home.h, v: 0, w: 0, moored: true});
  canoePose(0, 0);
}
function padRest() {
  const P = CANOE.pad;
  if (!P) return;
  P.position.set(0.12, -0.06, -0.1);
  P.rotation.set(Math.PI / 2, 0, 0.08);
}
function canoePose(time, roll) {
  const C = CANOE.obj;
  if (!C) return;
  if (!CANOE.on) padRest();
  const g = H(CANOE.x, CANOE.z);
  if (g > CWL - 0.12) {
    const fx = -Math.sin(CANOE.h) * 1.9,
      fz = -Math.cos(CANOE.h) * 1.9,
      hb = H(CANOE.x + fx, CANOE.z + fz),
      hs = H(CANOE.x - fx, CANOE.z - fz);
    CANOE.y = Math.max(g, (hb + hs) / 2) + 0.38;
    C.position.set(CANOE.x, CANOE.y, CANOE.z);
    C.rotation.set(Math.atan2(hs - hb, 3.8) * -1, CANOE.h, 0);
    return;
  }
  const sea = g < -3.2 && CANOE.z > LAG2.z + 20,
    bob = Math.sin(time * 1.7 + CANOE.x) * (sea ? 0.09 : 0.025);
  CANOE.y = Math.max(CWL + 0.21 + (sea ? 0.1 : 0), g + 0.34) + bob;
  C.position.set(CANOE.x, CANOE.y, CANOE.z);
  C.rotation.set(
    Math.sin(time * 1.1) * (sea ? 0.05 : 0.015),
    CANOE.h,
    roll + Math.sin(time * 1.3) * (sea ? 0.07 : 0.02)
  );
}
function canoeLocal(lx, ly, lz) {
  const c = Math.cos(CANOE.h),
    s = Math.sin(CANOE.h);
  return [CANOE.x + lx * c + lz * s, CANOE.y + ly, CANOE.z - lx * s + lz * c];
}
function canoeNear() {
  if (!CANOE.ok || CANOE.on || !started || DIVE.on || photo || caveView || bookOpen || mapOpen) return false;
  const d = Math.hypot(car.x - CANOE.x, car.z - CANOE.z);
  return WALK.on ? d < 6.5 : d < 40 && Math.abs(car.v) < 1.5 && !car.air;
}
function canoeAlero() {
  return CANOE.on && Math.hypot(CANOE.x - ALERO.x, CANOE.z - (ALERO.z + 1.6)) < 7.5 && CANOE.z < -255;
}
function canoeShore() {
  if (!CANOE.on) return null;
  if (canoeAlero()) return [ALERO.x, ALERO.z + 0.6];
  for (let r = 1.2; r <= 4; r += 0.4)
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * 6.28,
        px = CANOE.x + Math.cos(a) * r,
        pz = CANOE.z + Math.sin(a) * r;
      if (H(px, pz) > CWL + 0.08 && slopeAt(px, pz) < 0.7 && !hitObs(px, pz, 0.35)) return [px, pz];
    }
  return null;
}
function canoeGear() {
  const C = CANOE.obj;
  if (!C) return;
  if (CANOE.gear) {
    C.remove(CANOE.gear);
    CANOE.gear = null;
  }
  const g = new THREE.Group();
  g.position.set(0, -0.115, 0.42);
  g.scale.setScalar(0.85);
  C.add(g);
  CANOE.gear = g;
  if (typeof BED !== 'undefined') BED.visible = false;
  const br = M(0xb08a3a, 0.35, {metalness: 0.7}),
    bk = M(0x1e1e1e, 0.5),
    op = SAVE.openNb || null;
  let k = 0;
  NBK.forEach(n => {
    if (!n.has() || n.id === op) return;
    const b = new THREE.Group();
    b.position.set(-0.12, 0.022 + k * 0.045, -0.62);
    b.rotation.y = k % 2 ? 0.12 : -0.1;
    g.add(b);
    part(BOX, M(n.b3, 0.7), 0, 0, 0, 0.24, 0.04, 0.3, b);
    part(BOX, M(n.band, 0.7), 0, 0, 0.12, 0.245, 0.042, 0.025, b);
    k++;
  });
  {
    const n = op && NBK.find(q => q.id === op && q.has());
    if (n) {
      const ob = new THREE.Group();
      ob.position.set(0.06, 0.03, -0.3);
      ob.rotation.set(0.12, -0.1, 0);
      g.add(ob);
      const cm = M(n.b3, 0.7),
        pg = M(0xf4ecd8, 0.9);
      for (const sd of [-1, 1]) {
        const half = new THREE.Group();
        half.rotation.z = -sd * 0.12;
        ob.add(half);
        part(BOX, cm, sd * 0.13, 0, 0, 0.26, 0.014, 0.34, half);
        part(BOX, pg, sd * 0.125, 0.012, 0, 0.24, 0.012, 0.31, half);
        const pp = new THREE.Mesh(
          new THREE.PlaneGeometry(0.22, 0.22),
          new THREE.MeshStandardMaterial({map: nbTex(n.id, n.col, true), roughness: 0.9})
        );
        pp.rotation.x = -Math.PI / 2;
        pp.position.set(sd * 0.125, 0.0195, 0);
        half.add(pp);
      }
      ob.scale.setScalar(0.75);
    }
  }
  // matera de madera con el termo y el mate, para que no se caigan
  {
    const mg = new THREE.Group();
    mg.position.set(0.12, 0, 0.02);
    g.add(mg);
    const side = M(0xa8845a, 1),
      W2 = 0.3,
      D2 = 0.18,
      H2 = 0.12;
    part(BOX, side, 0, 0.006, 0, W2, 0.012, D2, mg);
    for (const sd of [-1, 1]) {
      part(BOX, side, 0, H2 / 2, sd * (D2 / 2 - 0.006), W2, H2, 0.012, mg);
      part(BOX, side, sd * (W2 / 2 - 0.006), H2 / 2, 0, 0.012, H2, D2, mg);
    }
    const hd = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.009, 6, 16, Math.PI), M(0x7a5a38, 0.9));
    hd.position.set(0, H2 - 0.01, 0);
    mg.add(hd);
    const t = new THREE.Group();
    t.position.set(-0.07, 0, 0);
    mg.add(t);
    part(CYL, M(0x3f6a2a, 0.5), 0, 0.14, 0, 0.05, 0.28, 0.05, t);
    part(CYL, M(0x2a2a2a, 0.5), 0, 0.3, 0, 0.042, 0.04, 0.042, t);
    const m2 = new THREE.Group();
    m2.position.set(0.075, 0, 0);
    mg.add(m2);
    part(SPH, mateMat(0x9a7a4a), 0, 0.06, 0, 0.06, 0.07, 0.06, m2);
    part(CYL, M(0xc8b080, 0.4, {metalness: 0.4}), 0, 0.12, 0, 0.045, 0.015, 0.045, m2);
    part(CYL, M(0x3f6a2a, 0.9), 0, 0.128, 0, 0.04, 0.005, 0.04, m2);
    const bo = part(CYL, M(0xd8d4c8, 0.35, {metalness: 0.35}), 0.012, 0.17, 0, 0.006, 0.12, 0.006, m2);
    bo.rotation.z = -0.2;
  }
  let j = 0;
  NBK.forEach(n => {
    if (!n.has() || n.id === 'campo' || n.id === 'mio') return;
    const t = new THREE.Group();
    t.position.set(0.13 - (j % 3) * 0.15, 0, -0.9 - Math.floor(j / 3) * 0.16);
    g.add(t);
    try {
      bedTool(n.id, t, br, bk);
    } catch (e) {}
    j++;
  });
  g.traverse(o => {
    if (o.isMesh) o.castShadow = true;
  });
}
function canoeSeat() {
  car.x = CANOE.x;
  car.z = CANOE.z;
  car.h = car.mh = CANOE.h;
  car.v = CANOE.v;
  car.y = CWL + 0.1;
  AV.visible = !photo;
}
function enterCanoe() {
  if (!canoeNear()) return;
  trackOnce('canoa', 'Usó la canoa');
  if (!SAVE.canoaSubio) {
    SAVE.canoaSubio = 1;
    save();
  }
  const fd = $('#fade');
  fd.classList.add('show');
  setTimeout(() => {
    if (!WALK.on) {
      Object.assign(PARK, {x: car.x, y: car.y, z: car.z, h: car.h, mh: car.mh, low: car.low});
      WALK.on = true;
      document.body.classList.add('walking');
      if (engG) engG.gain.value = 0;
      if (rollG) rollG.gain.value = 0;
    }
    WALK.goto = null;
    CANOE.on = true;
    canoeGear();
    if (CANOE.moored && H(CANOE.x, CANOE.z) > -0.38)
      ((CANOE.v = 0), (CANOE.launch = {t: 0, x0: CANOE.x, z0: CANOE.z, x1: CANOE.home.lx, z1: CANOE.z}));
    CANOE.moored = false;
    CANOE.v = 0;
    CANOE.w = 0;
    document.body.classList.add('canoe');
    canoeSeat();
    camOrbit = 0;
    camPos.set(car.x + Math.sin(car.h) * 6, CWL + 2.5, car.z + Math.cos(car.h) * 6);
    setTimeout(() => fd.classList.remove('show'), 60);
    toastOnce(
      'canoa',
      '🛶 Remá con ▲▼ y girá con el remo de timón (◀▶). Contra la orilla te podés bajar 🚶. 🚙 te lleva de vuelta a la camioneta.',
      90
    );
  }, 260);
}
function avReset() {
  const U = AV.userData;
  U.legs.forEach(l => {
    l.rotation.order = 'XYZ';
    l.rotation.set(0, 0, 0);
  });
  U.torso.rotation.set(0, 0, 0);
  U.body.position.y = 0;
}
function leaveCanoe() {
  const sp = canoeShore();
  if (!sp) return;
  avReset();
  if (canoeAlero()) {
    CANOE.on = false;
    CANOE.v = 0;
    document.body.classList.remove('canoe');
    AV.userData.body.position.y = 0;
    enterAlcove();
    return;
  }
  CANOE.on = false;
  CANOE.v *= 0.3;
  document.body.classList.remove('canoe');
  car.x = sp[0];
  car.z = sp[1];
  car.y = H(sp[0], sp[1]);
  car.v = 0;
  car.h = car.mh = Math.atan2(-(sp[0] - CANOE.x), -(sp[1] - CANOE.z));
  AV.visible = true;
  AV.userData.body.position.y = 0;
  camPos.set(car.x + Math.sin(car.h) * 5, car.y + 3, car.z + Math.cos(car.h) * 5);
}
function canoeRescue() {
  const fl = canoeCur(CANOE.x, CANOE.z);
  for (let r = 0; r <= 36; r += 1.5)
    for (let k = 0; k < (r ? 20 : 1); k++) {
      const a = (k / 20) * 6.28,
        x = CANOE.x + Math.cos(a) * r,
        z = CANOE.z + Math.sin(a) * r;
      for (const h of [
        CANOE.h,
        Math.atan2(-(riverX(z + 2) - riverX(z - 2)), -4),
        Math.atan2(riverX(z + 2) - riverX(z - 2), 4),
        CANOE.h + Math.PI / 2
      ]) {
        if (
          canoeFits(x, z, h) &&
          canoeFits(x + 1, z, h) &&
          canoeFits(x - 1, z, h) &&
          canoeFits(x, z + 1, h) &&
          canoeFits(x, z - 1, h)
        ) {
          CANOE.x = x;
          CANOE.z = z;
          CANOE.h = h;
          CANOE.v = 0;
          CANOE.w = 0;
          CANOE.launch = null;
          canoeSeat();
          toast('🛶 La canoa pasó a un lugar libre.');
          return;
        }
      }
    }
}
function canoeOff(home) {
  if (!CANOE.ok) return;
  if (CANOE.on) {
    avReset();
    CANOE.on = false;
    document.body.classList.remove('canoe');
    AV.userData.body.position.y = 0;
  }
  if (home) canoeHome();
}
function updateCanoe(dt, time) {
  if (DIVE.on) {
    AV.visible = false;
    canoePose(time, 0);
    return;
  }
  let tin = 0,
    st = 0;
  if (CANOE.launch) {
    const L = CANOE.launch,
      fx = -Math.sin(CANOE.h),
      fz = -Math.cos(CANOE.h);
    CANOE.v = Math.min(2.6, CANOE.v + 2.8 * dt);
    CANOE.x += fx * CANOE.v * dt;
    CANOE.z += fz * CANOE.v * dt;
    CANOE.w = 0;
    L.t += dt;
    const done = (CANOE.x - L.x0) * fx + (CANOE.z - L.z0) * fz,
      need = (L.x1 - L.x0) * fx + (L.z1 - L.z0) * fz - 1.4;
    if ((done >= need && canoeFits(CANOE.x, CANOE.z, CANOE.h)) || L.t > 8) CANOE.launch = null;
  } else if (!photo && !bookOpen && !mapOpen) {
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
  if (CANOE.launch) {
    tin = 0;
    st = 0;
  }
  if (CANOE.stun > 0) {
    CANOE.stun -= dt;
    tin = 0;
    st = 0;
  }
  CANOE.turbo = devTurbo(CANOE, tin, 3, 5);
  if (CANOE.turbo > 1) toastOnce('remoFuerte', '💪 ¡Remando con todo!', 30);
  const want = tin > 0 ? 2.4 * tin * CANOE.turbo : tin < 0 ? -1 : 0;
  if (!CANOE.launch) CANOE.v += (want - CANOE.v) * Math.min(1, dt * (tin ? 0.9 : 0.35));
  const wt = st * (0.55 + 0.45 * Math.min(1, Math.abs(CANOE.v) / 1.5)) * (CANOE.v < -0.05 ? -1 : 1);
  CANOE.w += (wt - CANOE.w) * Math.min(1, dt * 3);
  if (!CANOE.launch) canoeStep(dt, CANOE.v, CANOE.w, true);
  {
    const cu = canoeCur(CANOE.x, CANOE.z);
    if (tin > 0 && CANOE.turbo === 1 && Math.hypot(cu[0], cu[1]) > 1.6) {
      CANOE.fight = (CANOE.fight || 0) + dt;
      if (CANOE.fight > 5) {
        CANOE.fight = -40;
        toast(
          '💪 La corriente es muy fuerte: tocá ▲ tres veces seguidas y dejalo apretado al tercero para remar con todo.'
        );
      }
    } else if (CANOE.fight > 0) CANOE.fight = 0;
  }
  if (tin) CANOE.ph += dt * 3.2 * (CANOE.turbo > 1 ? 2.2 : 1);
  const s = Math.sin(CANOE.ph);
  const P = CANOE.pad;
  if (P) {
    P.position.set(0.36, 0.32, 1.0);
    P.rotation.x = tin ? (tin < 0 ? -1 : 1) * s * 0.7 : 0.35;
    P.rotation.y = -st * 0.7;
    P.rotation.z = 0.32 + (tin ? 0.1 * Math.abs(s) : 0);
  }
  canoePose(time, -CANOE.w * 0.12);
  canoeSeat();
  if (!photo) {
    const [ax, ay, az] = canoeLocal(0, -0.11, 1.05);
    AV.position.set(ax, ay, az);
    AV.rotation.y = CANOE.h;
    const U = AV.userData,
      sk = s * (tin ? 1 : 0);
    U.legs.forEach((l, i) => {
      const sg = i ? 1 : -1;
      l.rotation.order = 'YXZ';
      l.rotation.set(1.66, -sg * 0.32, 0);
    });
    U.body.position.y = -0.5;
    U.body.rotation.y = 0;
    U.torso.rotation.set(0.18 + sk * 0.08, -0.55, 0);
    U.arms[0].rotation.set(0.95 + sk * 0.25, 0, 0.62);
    U.arms[1].rotation.set(0.7 + sk * 0.3, 0, 0.12);
    U.head.rotation.set(0, 0.45, 0);
    U.hat.rotation.set(0, 0, 0);
  }
  $('#spd').textContent = Math.round(Math.abs(CANOE.v) * 3.6);
}
// trabada contra la orilla: se separa sola un poquito hacia el agua libre, mirando a favor del arroyo si hace falta
function canoeUnstick() {
  const x0 = CANOE.x,
    z0 = CANOE.z,
    rd = Math.atan2(-(riverX(z0 + 2) - riverX(z0 - 2)), -4);
  for (let r = 0.3; r <= 2.4; r += 0.3)
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * 6.283,
        x = x0 + Math.cos(a) * r,
        z = z0 + Math.sin(a) * r;
      for (const h of [CANOE.h, CANOE.h + 0.4, CANOE.h - 0.4, rd, rd + Math.PI]) {
        if (canoeFits(x, z, h) && canoeFits(x + Math.cos(a) * 0.4, z + Math.sin(a) * 0.4, h)) {
          CANOE.x = x;
          CANOE.z = z;
          CANOE.h = h;
          CANOE.v = 0;
          CANOE.w = 0;
          return true;
        }
      }
    }
  return false;
}
function canoeStep(dt, v, w, player) {
  if (player && inCurtain(CANOE.x, CANOE.z) && !(CANOE.stun > 0)) {
    CANOE.stun = 2.6;
    CANOE.kick = [(CANOE.x - FALLS.x) * 0.5, 10];
    CANOE.v = 0;
    CANOE.w = 0;
    toastOnce('cortina', '💦 ¡La cascada te arrastra arroyo abajo!', 8);
  }
  if (w) {
    const h2 = CANOE.h + w * dt;
    if (canoeFits(CANOE.x, CANOE.z, h2)) CANOE.h = h2;
    else {
      const bx = -Math.sin(h2) * 0.3,
        bz = -Math.cos(h2) * 0.3;
      for (const sg of [-1, 1, -2, 2]) {
        if (canoeFits(CANOE.x + bx * sg, CANOE.z + bz * sg, h2)) {
          CANOE.h = h2;
          CANOE.x += bx * sg;
          CANOE.z += bz * sg;
          break;
        }
      }
    }
  }
  const cu = canoeCur(CANOE.x, CANOE.z),
    kk = CANOE.kick || [0, 0],
    fx = -Math.sin(CANOE.h),
    fz = -Math.cos(CANOE.h),
    dx = fx * v * dt + (cu[0] + kk[0]) * dt,
    dz = fz * v * dt + (cu[1] + kk[1]) * dt,
    nx = CANOE.x + dx,
    nz = CANOE.z + dz;
  if (CANOE.kick) {
    const dc = Math.max(0, 1 - dt * 0.9);
    kk[0] *= dc;
    kk[1] *= dc;
    if (Math.abs(kk[1]) < 0.3) CANOE.kick = null;
  }
  if (canoeFits(nx, nz, CANOE.h)) {
    CANOE.x = nx;
    CANOE.z = nz;
    CANOE.stuckT = 0;
    return;
  }
  if (canoeFits(nx, CANOE.z, CANOE.h)) {
    CANOE.x = nx;
    CANOE.stuckT = 0;
  } else if (canoeFits(CANOE.x, nz, CANOE.h)) {
    CANOE.z = nz;
    CANOE.stuckT = 0;
  } else if (player) {
    CANOE.stuckT = (CANOE.stuckT || 0) + dt;
    if (CANOE.stuckT > 0.7) {
      CANOE.stuckT = 0;
      canoeUnstick();
    }
  }
  CANOE.v *= -0.25;
  if (player) {
    if (nz < -252 && CANOE.z < -240 && Math.abs(nx - FALLS.x) < 3.8 && !inCurtain(nx, nz))
      toastOnce('canoacasc', 'Para llegar atrás de la cascada, rodeala por la izquierda.', 25);
    else if ((typeof seaOK === 'function' && nz > COASTZ(nx) + 72) || Math.abs(nx) > HALF - 6)
      toastOnce('canoamar', 'Más allá el mar es muy bravo para la canoa.', 25);
  }
}
function updateCanoeIdle(dt, time) {
  if (!window._stClr) {
    window._stClr = 1;
    try {
      clearSignStones();
    } catch (e) {
      console.warn(e);
    }
  }
  if (!CANOE.ok) return;
  if (!SAVE.canoa && started && !DIVE.on && Math.hypot(car.x - CANOE.x, car.z - CANOE.z) < 40) {
    SAVE.canoa = 1;
    save();
    toast('🛶 ¡Hay una canoa escondida entre los pastizales, en la orilla!', 'place');
  }
  if (CANOE.on) return;
  if (!CANOE.moored) {
    if (Math.hypot(car.x - CANOE.x, car.z - CANOE.z) > 260 && !DIVE.on) {
      canoeHome();
      return;
    }
    CANOE.v *= 1 - Math.min(1, dt * 0.6);
    canoeStep(dt, CANOE.v, 0, false);
  }
  canoePose(time, 0);
}
let walkUiT = 0;
function updateWalkUI(dt) {
  $('#walkBtn').classList.toggle('show', canWalk() || (CANOE.on && !DIVE.on && !photo && !!canoeShore()));
  $('#walkBtn').title = CANOE.on ? 'Bajarse a la orilla' : 'Bajarse a caminar (B)';
  const w = WALK.on && !DIVE.on && !caveView;
  $('#carBtn').classList.toggle('show', (w && !photo) || (DIVE.on && !!DIVE.fromCanoe));
  $('#slowBtn').classList.toggle('show', w && !photo && !CANOE.on);
  if (CANOE.on && !WALK.on && !DIVE.on) canoeOff(true);
  if (!CANOE.on && document.body.classList.contains('canoe')) document.body.classList.remove('canoe');
  $('#canoeBtn').classList.toggle('show', canoeNear());
  document.body.classList.toggle('canoaNueva', !SAVE.canoaSubio);
  updateCanoeIdle(dt, clock.elapsedTime);
  {
    const rb = $('#resetBtn'),
      pm = matchMedia('(orientation:portrait) and (max-width:700px)').matches;
    if (!pm && (CANOE.on || $('#wheel').offsetWidth > 0)) {
      const g = $('#gauge').getBoundingClientRect();
      if (g.width) {
        rb.style.setProperty('left', g.right + 10 + 'px', 'important');
        rb.style.setProperty('bottom', innerHeight - g.bottom + (g.height - 46) / 2 + 'px', 'important');
      }
    } else if (rb.style.left) {
      rb.style.removeProperty('left');
      rb.style.removeProperty('bottom');
    }
  }
  $('#slowBtn').classList.toggle('on', !WALK.run);
}
