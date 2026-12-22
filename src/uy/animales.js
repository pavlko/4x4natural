// ===== ANIMALES =====
const animals = [];
function legP(parent, mat, x, y, z, len, r) {
  const p = new THREE.Group();
  p.position.set(x, y, z);
  part(CYL, mat, 0, -len / 2, 0, r, len, r, p);
  parent.add(p);
  return p;
}
// lobito: patas de atrás estiradas hacia atrás con pies palmeados, manitos adelante y cara (ojos, nariz, bigotes, garganta clara)
function otterDetail(g, b, y0, hy, hz) {
  const dk = M(0x1a120c, 0.4),
    cr = M(0xcbb898, 0.8),
    wk = M(0xe8e0d0, 0.6);
  for (const sd of [-1, 1]) {
    part(SPH, b, sd * 0.1, y0 - 0.02, 0.34, 0.06, 0.05, 0.1, g);
    const sh = part(SPH, b, sd * 0.115, y0 - 0.06, 0.47, 0.035, 0.03, 0.09, g);
    sh.rotation.x = -0.25;
    const ft = part(SPH, b, sd * 0.13, y0 - 0.08, 0.6, 0.055, 0.014, 0.1, g);
    ft.rotation.y = -sd * 0.25;
    for (let k = -1; k <= 1; k++) part(SPH, dk, sd * 0.13 + k * 0.03, y0 - 0.08, 0.69, 0.012, 0.008, 0.02, g);
    const fa = part(CYL, b, sd * 0.115, y0 - 0.05, -0.33, 0.028, 0.1, 0.028, g);
    fa.rotation.x = 0.5;
    const pw = part(SPH, b, sd * 0.12, y0 - 0.1, -0.38, 0.035, 0.016, 0.045, g);
    for (let k = -1; k <= 1; k++) part(SPH, dk, sd * 0.12 + k * 0.017, y0 - 0.105, -0.42, 0.007, 0.006, 0.012, g);
    part(SPH, dk, sd * 0.06, hy + 0.042, hz - 0.1, 0.018, 0.018, 0.013, g);
    part(SPH, wk, sd * 0.063, hy + 0.048, hz - 0.11, 0.006, 0.006, 0.004, g);
    for (let k = 0; k < 3; k++) {
      const w = part(CYL, wk, sd * 0.07, hy - 0.015 + k * 0.012, hz - 0.16, 0.003, 0.09, 0.003, g);
      w.rotation.z = sd * (1.35 + k * 0.1);
      w.rotation.x = 0.2;
    }
  }
  part(SPH, dk, 0, hy + 0.005, hz - 0.2, 0.03, 0.022, 0.02, g);
  part(SPH, cr, 0, hy - 0.06, hz + 0.05, 0.08, 0.05, 0.1, g);
}
const BUILD = {
  tero(g, L) {
    const gr = M(0x8b877a),
      wh = M(0xf1efe8),
      bk = M(0x1d1d1d),
      rd = M(0xc0423a);
    part(SPH, gr, 0, 0.27, 0, 0.12, 0.1, 0.19, g);
    part(SPH, wh, 0, 0.23, -0.02, 0.1, 0.07, 0.15, g);
    part(SPH, bk, 0, 0.29, -0.13, 0.085, 0.07, 0.06, g);
    part(SPH, gr, 0, 0.38, -0.15, 0.065, 0.065, 0.07, g);
    part(CONE, bk, 0, 0.44, -0.11, 0.012, 0.1, 0.012, g).rotation.x = 0.9;
    for (const sd of [-1, 1]) {
      const t = part(BOX, bk, sd * 0.03, 0.29, 0.2, 0.06, 0.016, 0.13, g);
      t.rotation.set(0.35, sd * 0.1, 0);
    }
    part(CONE, rd, 0, 0.38, -0.24, 0.016, 0.07, 0.016, g).rotation.x = -Math.PI / 2;
    g.userData.wings = [-1, 1].map(s => {
      const w = new THREE.Group();
      w.position.set(s * 0.08, 0.3, 0);
      part(BOX, gr, s * 0.18, 0, 0, 0.36, 0.015, 0.16, w);
      part(BOX, bk, s * 0.33, -0.003, 0.02, 0.08, 0.012, 0.12, w);
      part(BOX, wh, s * 0.14, -0.005, 0.05, 0.2, 0.01, 0.05, w);
      w.visible = false;
      g.add(w);
      return w;
    });
    L.push(legP(g, rd, 0.04, 0.19, 0, 0.19, 0.012), legP(g, rd, -0.04, 0.19, 0, 0.19, 0.012));
  },
  carpincho(g, L) {
    const b = M(0x7a5a3b),
      d = M(0x4f3a28);
    part(SPH, b, 0, 0.58, 0, 0.42, 0.38, 0.62, g);
    part(SPH, b, 0, 0.72, -0.6, 0.24, 0.26, 0.3, g);
    part(BOX, d, 0, 0.68, -0.86, 0.26, 0.24, 0.12, g);
    part(SPH, d, 0.13, 0.95, -0.55, 0.05, 0.06, 0.04, g);
    part(SPH, d, -0.13, 0.95, -0.55, 0.05, 0.06, 0.04, g);
    for (const [x, z] of [
      [0.22, -0.35],
      [-0.22, -0.35],
      [0.22, 0.35],
      [-0.22, 0.35]
    ])
      L.push(legP(g, d, x, 0.35, z, 0.35, 0.075));
  },
  nandu(g, L) {
    const b = M(0x8a8173),
      n = M(0x9d958a),
      k = M(0x9a8b6c);
    part(SPH, b, 0, 1.08, 0, 0.38, 0.36, 0.52, g);
    part(SPH, M(0x6b6458), 0, 1.18, 0.3, 0.3, 0.28, 0.3, g);
    const nk = part(CYL, n, 0, 1.55, -0.36, 0.055, 0.9, 0.055, g);
    nk.rotation.x = -0.28;
    part(SPH, n, 0, 2.0, -0.48, 0.085, 0.075, 0.11, g);
    part(CONE, k, 0, 1.99, -0.6, 0.03, 0.1, 0.03, g).rotation.x = -Math.PI / 2;
    L.push(legP(g, k, 0.12, 0.82, 0, 0.82, 0.04), legP(g, k, -0.12, 0.82, 0, 0.82, 0.04));
  },
  garza(g, L) {
    const w = M(0xf5f4ef),
      k = M(0x1c1c1a),
      y = M(0xe0b23a);
    part(SPH, w, 0, 0.92, 0, 0.15, 0.15, 0.28, g);
    const ng = new THREE.Group(),
      nf = new THREE.Group();
    g.add(ng, nf);
    nf.visible = false;
    g.userData.neck = [ng, nf];
    RODM([0, 0.98, -0.16], [0, 1.3, -0.08], 0.05, 0.042, w, ng);
    RODM([0, 1.3, -0.08], [0, 1.58, -0.24], 0.042, 0.034, w, ng);
    part(SPH, w, 0, 1.3, -0.08, 0.044, 0.044, 0.044, ng);
    part(SPH, w, 0, 1.6, -0.27, 0.055, 0.05, 0.07, ng);
    part(CONE, y, 0, 1.59, -0.42, 0.02, 0.22, 0.02, ng).rotation.x = -Math.PI / 2;
    part(SPH, w, 0, 0.98, -0.2, 0.08, 0.08, 0.13, nf);
    part(SPH, w, 0, 1.0, -0.33, 0.055, 0.05, 0.07, nf);
    part(CONE, y, 0, 0.99, -0.48, 0.02, 0.22, 0.02, nf).rotation.x = -Math.PI / 2;
    L.push(legP(g, k, 0.05, 0.8, 0, 0.8, 0.016), legP(g, k, -0.05, 0.8, 0, 0.8, 0.016));
    g.userData.wings = [-1, 1].map(s => {
      const wg = new THREE.Group();
      wg.position.set(s * 0.12, 0.95, 0);
      part(BOX, w, s * 0.42, 0, 0.02, 0.84, 0.02, 0.34, wg);
      part(BOX, w, s * 0.9, 0, 0.06, 0.2, 0.015, 0.26, wg);
      wg.visible = false;
      g.add(wg);
      return wg;
    });
  },
  zorro(g, L) {
    const b = M(0x76695a),
      d = M(0x3b3129),
      l = M(0xb8ab98);
    part(SPH, b, 0, 0.48, 0, 0.17, 0.19, 0.42, g);
    part(SPH, b, 0, 0.6, -0.44, 0.14, 0.13, 0.16, g);
    part(CONE, d, 0, 0.57, -0.62, 0.06, 0.16, 0.06, g).rotation.x = -Math.PI / 2;
    part(CONE, d, 0.07, 0.76, -0.42, 0.04, 0.11, 0.03, g);
    part(CONE, d, -0.07, 0.76, -0.42, 0.04, 0.11, 0.03, g);
    const t = part(SPH, b, 0, 0.42, 0.52, 0.09, 0.09, 0.3, g);
    t.rotation.x = 0.6;
    part(SPH, d, 0, 0.28, 0.74, 0.06, 0.06, 0.08, g);
    part(SPH, l, 0, 0.4, -0.1, 0.12, 0.1, 0.3, g);
    for (const [x, z] of [
      [0.09, -0.28],
      [-0.09, -0.28],
      [0.09, 0.28],
      [-0.09, 0.28]
    ])
      L.push(legP(g, d, x, 0.33, z, 0.33, 0.035));
  },
  mulita(g, L) {
    const s = M(0x8e816c, 0.7),
      d = M(0x5d5345),
      p = M(0xb39b88);
    part(SPH, s, 0, 0.17, 0, 0.17, 0.14, 0.26, g);
    for (const z of [-0.08, -0.01, 0.06])
      part(
        SPH,
        d,
        0,
        0.17,
        z,
        0.178 * Math.sqrt(1 - (z / 0.27) ** 2),
        0.148 * Math.sqrt(1 - (z / 0.27) ** 2),
        0.022,
        g
      );
    part(CONE, p, 0, 0.15, -0.33, 0.06, 0.18, 0.06, g).rotation.x = -Math.PI / 2;
    part(CONE, p, 0.04, 0.23, -0.26, 0.025, 0.07, 0.02, g);
    part(CONE, p, -0.04, 0.23, -0.26, 0.025, 0.07, 0.02, g);
    const t = part(CONE, d, 0, 0.1, 0.38, 0.035, 0.3, 0.035, g);
    t.rotation.x = Math.PI / 2 + 0.3;
    for (const [x, z] of [
      [0.09, -0.13],
      [-0.09, -0.13],
      [0.09, 0.13],
      [-0.09, 0.13]
    ])
      L.push(legP(g, d, x, 0.09, z, 0.09, 0.03));
  },
  bigua(g, L) {
    const k = M(0x1c1d1f, 0.6),
      gul = M(0xd9a43a, 0.6),
      bl = M(0x8a8a80, 0.5);
    part(SPH, k, 0, 0.42, 0, 0.13, 0.22, 0.13, g);
    const n = part(CYL, k, 0, 0.7, -0.04, 0.04, 0.24, 0.04, g);
    n.rotation.x = -0.25;
    part(SPH, k, 0, 0.84, -0.08, 0.06, 0.055, 0.08, g);
    part(SPH, gul, 0, 0.8, -0.13, 0.035, 0.03, 0.04, g);
    const bk = part(CONE, bl, 0, 0.84, -0.2, 0.018, 0.12, 0.018, g);
    bk.rotation.x = -Math.PI / 2;
    part(SPH, M(0x5fa05f), 0.035, 0.86, -0.11, 0.012, 0.012, 0.012, g);
    part(SPH, M(0x5fa05f), -0.035, 0.86, -0.11, 0.012, 0.012, 0.012, g);
    const t = part(BOX, k, 0, 0.18, 0.12, 0.08, 0.2, 0.04, g);
    t.rotation.x = 0.4;
    g.userData.wings = [-1, 1].map(s => {
      const w = new THREE.Group();
      w.position.set(s * 0.1, 0.55, 0);
      const p = part(BOX, k, s * 0.3, -0.04, 0, 0.6, 0.26, 0.025, w);
      part(BOX, M(0x2a2b2e, 0.6), s * 0.56, -0.06, -0.005, 0.16, 0.22, 0.02, w);
      g.add(w);
      return w;
    });
    for (const s of [-1, 1]) {
      part(CYL, k, s * 0.05, 0.15, 0.02, 0.016, 0.26, 0.016, g);
      part(SPH, k, s * 0.05, 0.02, -0.03, 0.035, 0.008, 0.05, g);
    }
  },
  lechuza(g, L) {
    const b = M(0xcfae7c),
      w = M(0xf3ece0),
      k = M(0x1a1410);
    part(SPH, b, 0, 0.24, 0, 0.16, 0.24, 0.15, g);
    part(SPH, w, 0, 0.21, -0.06, 0.12, 0.17, 0.1, g);
    const hg = new THREE.Group();
    hg.position.set(0, 0.48, 0);
    g.add(hg);
    part(SPH, b, 0, 0, 0, 0.15, 0.13, 0.14, hg);
    part(SPH, w, 0, -0.01, -0.1, 0.13, 0.12, 0.05, hg);
    part(SPH, k, 0.045, 0, -0.145, 0.022, 0.022, 0.01, hg);
    part(SPH, k, -0.045, 0, -0.145, 0.022, 0.022, 0.01, hg);
    part(CONE, M(0x8a7a5a), 0, -0.035, -0.15, 0.012, 0.03, 0.012, hg).rotation.x = Math.PI;
    for (const sd of [-1, 1]) {
      const t = part(BOX, b, sd * 0.05, 0.13, 0.14, 0.07, 0.022, 0.17, g);
      t.rotation.set(0.55, sd * 0.12, 0);
    }
    g.userData.head = hg;
  },
  yacare(g, L) {
    const b = M(0x4c5636, 0.75),
      l = M(0x8a8a5a, 0.8);
    part(SPH, b, 0, 0.15, 0, 0.36, 0.15, 0.85, g);
    part(SPH, b, 0, 0.17, -1.05, 0.2, 0.075, 0.38, g);
    {
      const jw = new THREE.Group();
      jw.position.set(0, 0.13, -0.75);
      g.add(jw);
      part(SPH, b, 0, -0.005, -0.3, 0.18, 0.045, 0.35, jw);
      part(SPH, M(0xd8c8a0, 0.8), 0, 0.012, -0.3, 0.15, 0.02, 0.3, jw);
      const th = M(0xf2eee0, 0.5);
      for (let k = 0; k < 6; k++)
        for (const sd of [-1, 1])
          part(CONE, th, sd * 0.15, 0.13, -0.86 - k * 0.07, 0.012, 0.035, 0.012, g).rotation.x = Math.PI;
      g.userData.tick = (t, dt, a) => {
        const ph = (t + a.phase * 3) % 10,
          o = ph < 1.8 ? Math.sin((Math.PI * ph) / 1.8) : 0;
        jw.rotation.x = -o * 0.42;
      };
    }
    part(SPH, b, 0.1, 0.24, -0.82, 0.05, 0.05, 0.05, g);
    part(SPH, b, -0.1, 0.24, -0.82, 0.05, 0.05, 0.05, g);
    const t = part(CONE, b, 0, 0.12, 1.45, 0.22, 1.4, 0.12, g);
    t.rotation.x = Math.PI / 2;
    for (const z of [-0.6, -0.3, 0, 0.3, 0.6]) part(BOX, l, 0, 0.28, z, 0.4, 0.03, 0.08, g);
    for (const [x, z] of [
      [0.32, -0.45],
      [-0.32, -0.45],
      [0.32, 0.45],
      [-0.32, 0.45]
    ]) {
      const p = legP(g, b, x, 0.12, z, 0.14, 0.05);
      p.rotation.z = x > 0 ? 0.8 : -0.8;
      L.push(p);
    }
  },
  gato(g, L) {
    const b = M(0xb5a37a),
      d = M(0x2b241d);
    const G0 = g;
    g = new THREE.Group();
    G0.add(g);
    part(SPH, b, 0, 0.33, 0, 0.15, 0.16, 0.32, g);
    part(SPH, b, 0, 0.45, -0.34, 0.12, 0.11, 0.12, g);
    part(CONE, b, 0.06, 0.58, -0.32, 0.035, 0.08, 0.025, g);
    part(CONE, b, -0.06, 0.58, -0.32, 0.035, 0.08, 0.025, g);
    part(CONE, d, 0.06, 0.6, -0.315, 0.02, 0.05, 0.015, g);
    part(CONE, d, -0.06, 0.6, -0.315, 0.02, 0.05, 0.015, g);
    for (const sx of [-1, 1]) {
      part(SPH, M(0xd8c040, 0.4), sx * 0.048, 0.48, -0.44, 0.024, 0.02, 0.012, g);
      part(SPH, M(0x111111), sx * 0.048, 0.48, -0.452, 0.008, 0.016, 0.005, g);
    }
    part(SPH, M(0xe8dcc0, 0.8), 0, 0.41, -0.44, 0.06, 0.045, 0.04, g);
    part(SPH, M(0xc87a7a, 0.6), 0, 0.435, -0.462, 0.016, 0.012, 0.01, g);
    for (const sx of [-1, 1])
      for (const dy of [0, 0.012]) {
        const w = part(BOX, M(0xf0ece0, 0.6), sx * 0.07, 0.42 + dy, -0.44, 0.08, 0.003, 0.003, g);
        w.rotation.z = sx * (0.12 - dy * 8);
      }
    for (let i = 0; i < 12; i++)
      part(SPH, d, (rnd() - 0.5) * 0.26, 0.3 + rnd() * 0.15, (rnd() - 0.5) * 0.5, 0.03, 0.03, 0.03, g);
    RODM([0, 0.4, 0.27], [0, 0.3, 0.55], 0.04, 0.032, b, g);
    RODM([0, 0.3, 0.55], [0, 0.16, 0.78], 0.032, 0.026, b, g);
    part(SPH, d, 0, 0.16, 0.79, 0.03, 0.03, 0.04, g);
    const LG = [];
    for (const [x, z] of [
      [0.08, -0.2],
      [-0.08, -0.2],
      [0.08, 0.2],
      [-0.08, 0.2]
    ]) {
      const p = legP(g, b, x, 0.24, z, 0.24, 0.03);
      L.push(p);
      LG.push(p);
    }
    G0.userData.tick = (t, dt, a) => {
      const mv = Math.hypot(a.x - (a._lx ?? a.x), a.z - (a._lz ?? a.z)) > 0.002;
      a._lx = a.x;
      a._lz = a.z;
      a._lie = (a._lie || 0) + ((mv ? 0 : 1) - (a._lie || 0)) * Math.min(1, dt * 2);
      g.position.y = -0.17 * a._lie;
      LG.forEach(p => (p.scale.y = 1 - 0.72 * a._lie));
    };
  },
  lobito(g, L) {
    const b = M(0x543a28, 0.6),
      l = M(0x9b8670, 0.7);
    otterDetail(g, b, 0.1, 0.16, -0.52);
    part(SPH, b, 0, 0.1, 0, 0.14, 0.13, 0.5, g);
    part(SPH, b, 0, 0.16, -0.52, 0.11, 0.1, 0.13, g);
    part(SPH, l, 0, 0.12, -0.6, 0.07, 0.05, 0.06, g);
    const t = part(CONE, b, 0, 0.08, 0.75, 0.08, 0.5, 0.06, g);
    t.rotation.x = Math.PI / 2;
    for (const sd of [-1, 1]) part(SPH, b, sd * 0.06, 0.24, -0.5, 0.022, 0.02, 0.014, g);
  },
  espatula(g, L) {
    const pk = M(0xe58aa6),
      dp = M(0xc8456a),
      bl = M(0x9a9a8a),
      lg = M(0xb0505a);
    part(SPH, pk, 0, 0.62, 0, 0.14, 0.13, 0.24, g);
    part(SPH, dp, 0, 0.66, 0.1, 0.13, 0.08, 0.12, g);
    const ng = new THREE.Group(),
      nf = new THREE.Group();
    g.add(ng, nf);
    nf.visible = false;
    g.userData.neck = [ng, nf];
    const nm = M(0xf3eef0);
    RODM([0, 0.66, -0.14], [0, 0.95, -0.24], 0.04, 0.032, nm, ng);
    part(SPH, M(0xd9d0c8), 0, 0.96, -0.26, 0.05, 0.05, 0.06, ng);
    for (const sd of [-1, 1]) {
      part(SPH, M(0xc8302a, 0.4), sd * 0.035, 0.975, -0.29, 0.011, 0.011, 0.01, ng);
    }
    const b = part(BOX, bl, 0, 0.91, -0.36, 0.025, 0.02, 0.22, ng);
    b.rotation.x = -0.5;
    part(SPH, bl, 0, 0.85, -0.47, 0.045, 0.012, 0.05, ng);
    part(CYL, nm, 0, 0.66, -0.38, 0.035, 0.32, 0.035, nf).rotation.x = Math.PI / 2;
    part(SPH, M(0xd9d0c8), 0, 0.67, -0.56, 0.05, 0.05, 0.06, nf);
    part(BOX, bl, 0, 0.66, -0.7, 0.025, 0.02, 0.22, nf);
    part(SPH, bl, 0, 0.66, -0.82, 0.045, 0.012, 0.05, nf);
    L.push(legP(g, lg, 0.04, 0.52, 0, 0.52, 0.012), legP(g, lg, -0.04, 0.52, 0, 0.52, 0.012));
    g.userData.wings = [-1, 1].map(s => {
      const wg = new THREE.Group();
      wg.position.set(s * 0.1, 0.66, 0);
      part(BOX, pk, s * 0.34, 0, 0.03, 0.66, 0.02, 0.3, wg);
      part(BOX, dp, s * 0.3, 0.012, -0.06, 0.5, 0.01, 0.1, wg);
      wg.visible = false;
      g.add(wg);
      return wg;
    });
  },
  sirir(g, L) {
    const br = M(0x7a4a2c),
      bk = M(0x1c1a18),
      wh = M(0xf2efe8);
    part(SPH, br, 0, 0.12, 0, 0.13, 0.1, 0.22, g);
    part(SPH, bk, 0, 0.17, 0.08, 0.11, 0.06, 0.16, g);
    const n = part(CYL, bk, 0, 0.24, -0.14, 0.035, 0.14, 0.035, g);
    n.rotation.x = 0.3;
    part(SPH, wh, 0, 0.31, -0.18, 0.055, 0.055, 0.065, g);
    part(SPH, bk, 0, 0.35, -0.15, 0.03, 0.02, 0.03, g);
    part(BOX, M(0x55585a), 0, 0.29, -0.25, 0.03, 0.018, 0.07, g);
  },
  cuervo(g, L) {
    const d = M(0x2a2420),
      r = M(0xb3372c),
      gw = M(0x6a625a);
    part(SPH, d, 0, 0, 0, 0.14, 0.12, 0.36, g);
    part(SPH, r, 0, 0.04, -0.38, 0.06, 0.06, 0.08, g);
    part(CONE, M(0xe8e0d0), 0, 0.03, -0.47, 0.02, 0.06, 0.02, g).rotation.x = -Math.PI / 2;
    for (const s of [-1, 1]) {
      const w = new THREE.Group();
      w.position.set(s * 0.1, 0.02, 0);
      w.rotation.z = s * 0.18;
      part(BOX, d, s * 0.45, 0, -0.04, 0.9, 0.03, 0.24, w);
      part(BOX, M(0xc8c4bc, 0.8), s * 0.47, -0.002, 0.12, 0.86, 0.026, 0.16, w);
      part(BOX, M(0xd8d4cc, 0.8), s * 0.5, -0.017, 0.12, 0.8, 0.01, 0.16, w);
      part(BOX, d, s * 0.92, 0, 0.06, 0.1, 0.02, 0.3, w);
      g.add(w);
      L.push(w);
    }
    part(BOX, d, 0, 0, 0.42, 0.2, 0.025, 0.22, g);
  },
  aguila(g, L) {
    const dk = M(0x2c3034),
      bl = M(0x1c1f23),
      wh = M(0xf1efe9, 0.9, {emissive: 0x9a9890, emissiveIntensity: 0.55}),
      gy = M(0x50565c);
    const flat = (pts, mat, y, side) => {
      const sh = new THREE.Shape();
      sh.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) sh.lineTo(pts[i][0], pts[i][1]);
      const geo = new THREE.ShapeGeometry(sh);
      geo.rotateX(Math.PI / 2);
      const m = new THREE.Mesh(geo, mat.clone());
      m.material.side = side;
      m.position.y = y;
      m.castShadow = true;
      return m;
    };
    const S = 0.82,
      WING = [
        [0, -0.24],
        [0.35, -0.3],
        [0.7, -0.3],
        [0.95, -0.26],
        [1.3, -0.24],
        [1.12, -0.15],
        [1.42, -0.12],
        [1.16, -0.04],
        [1.42, 0.0],
        [1.15, 0.07],
        [1.36, 0.13],
        [1.1, 0.18],
        [1.2, 0.26],
        [0.95, 0.3],
        [0.7, 0.46],
        [0.4, 0.52],
        [0.15, 0.46],
        [0, 0.34]
      ].map(p => [p[0] * S, p[1] * S]);
    const COV = [
      [0.04, -0.2],
      [0.45, -0.25],
      [0.8, -0.22],
      [0.95, -0.16],
      [0.84, 0.08],
      [0.5, 0.2],
      [0.12, 0.2]
    ].map(p => [p[0] * S, p[1] * S]);
    for (const s of [-1, 1]) {
      const w = new THREE.Group();
      w.position.set(s * 0.13, 0.02, 0);
      w.rotation.z = s * 0.04;
      const m1 = flat(
          WING.map(p => [s * p[0], p[1]]),
          dk,
          0,
          THREE.DoubleSide
        ),
        m2 = flat(
          COV.map(p => [s * p[0], p[1]]),
          M(0x7d848a, 0.9),
          -0.006,
          THREE.DoubleSide
        );
      w.add(m1, m2);
      g.add(w);
      L.push(w);
    }
    part(SPH, bl, 0, 0.01, -0.2, 0.14, 0.12, 0.24, g);
    part(SPH, wh, 0, -0.015, 0.08, 0.1, 0.08, 0.22, g);
    part(SPH, bl, 0, 0.04, -0.42, 0.1, 0.09, 0.11, g);
    part(CONE, M(0x9aa0a4), 0, 0.02, -0.54, 0.025, 0.07, 0.025, g).rotation.x = -Math.PI / 2;
    g.add(
      flat(
        [
          [-0.08, 0.14],
          [0.08, 0.14],
          [0.15, 0.3],
          [0, 0.34],
          [-0.15, 0.3]
        ],
        bl,
        0.01,
        THREE.DoubleSide
      )
    );
  },
  puma(g, L) {
    const b = M(0xb58a5a),
      l = M(0xe6d6bd),
      d = M(0x2e241c);
    part(SPH, b, 0, 0.58, 0, 0.21, 0.23, 0.6, g);
    part(SPH, l, 0, 0.48, -0.05, 0.15, 0.12, 0.45, g);
    part(SPH, b, 0, 0.7, -0.62, 0.14, 0.13, 0.16, g);
    part(SPH, l, 0, 0.65, -0.75, 0.08, 0.06, 0.07, g);
    part(SPH, b, 0.08, 0.82, -0.6, 0.04, 0.045, 0.025, g);
    part(SPH, b, -0.08, 0.82, -0.6, 0.04, 0.045, 0.025, g);
    for (const sd of [-1, 1]) {
      part(SPH, d, sd * 0.08, 0.825, -0.585, 0.034, 0.04, 0.012, g);
      part(SPH, d, sd * 0.04, 0.66, -0.79, 0.022, 0.018, 0.012, g);
    }
    part(SPH, d, 0, 0.68, -0.825, 0.018, 0.012, 0.01, g);
    const tail = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 0.66, 0.42),
          new THREE.Vector3(0, 0.6, 0.72),
          new THREE.Vector3(0, 0.42, 0.98),
          new THREE.Vector3(0, 0.26, 1.1),
          new THREE.Vector3(0, 0.24, 1.26),
          new THREE.Vector3(0, 0.32, 1.36)
        ]),
        20,
        0.05,
        6,
        false
      ),
      b
    );
    tail.castShadow = true;
    g.add(tail);
    part(SPH, d, 0, 0.33, 1.38, 0.06, 0.07, 0.07, g);
    g.scale.setScalar(1.2);
    for (const [x, z] of [
      [0.12, -0.38],
      [-0.12, -0.38],
      [0.12, 0.38],
      [-0.12, 0.38]
    ])
      L.push(legP(g, b, x, 0.44, z, 0.44, 0.06));
  },
  venado(g, L) {
    const b = M(0xc09865),
      w = M(0xeee6d6),
      d = M(0x4a3a2a);
    part(SPH, b, 0, 1.0, 0, 0.25, 0.27, 0.55, g);
    part(SPH, w, 0, 0.9, 0, 0.2, 0.18, 0.45, g);
    const nk = part(CYL, b, 0, 1.32, -0.5, 0.08, 0.55, 0.08, g);
    nk.rotation.x = -0.6;
    part(SPH, b, 0, 1.6, -0.7, 0.1, 0.11, 0.2, g);
    part(SPH, d, 0, 1.57, -0.88, 0.045, 0.04, 0.04, g);
    part(CONE, b, 0.1, 1.74, -0.64, 0.05, 0.14, 0.03, g).rotation.z = -0.5;
    part(CONE, b, -0.1, 1.74, -0.64, 0.05, 0.14, 0.03, g).rotation.z = 0.5;
    {
      const am = M(0x8a7a62, 0.7);
      for (const s of [-1, 1]) {
        const b0 = [s * 0.05, 1.7, -0.66],
          b1 = [s * 0.1, 1.86, -0.62],
          tp = [s * 0.13, 2.06, -0.55];
        RODM(b0, b1, 0.018, 0.015, am, g);
        RODM(b1, tp, 0.015, 0.011, am, g);
        RODM(b1, [s * 0.1, 1.97, -0.8], 0.012, 0.008, am, g);
        RODM(tp, [s * 0.15, 2.2, -0.48], 0.01, 0.006, am, g);
        RODM(tp, [s * 0.12, 2.17, -0.66], 0.01, 0.006, am, g);
      }
    }
    part(SPH, w, 0, 1.08, 0.52, 0.07, 0.09, 0.05, g);
    for (const [x, z] of [
      [0.14, -0.38],
      [-0.14, -0.38],
      [0.14, 0.38],
      [-0.14, 0.38]
    ])
      L.push(legP(g, d, x, 0.84, z, 0.84, 0.04));
  }
};
function validFor(sp, x, z) {
  const h = H(x, z);
  switch (sp.hab) {
    case 'swim':
      return h < -0.35 && Math.hypot((x - LAG2.x) / 34, (z - LAG2.z) / 24) < 0.95;
    case 'water':
      return h < -0.9;
    case 'wade':
      return h > -0.42 && h < 1.0;
    case 'amph':
      return h < 0.7 && lagoonR(x, z) < 50;
    default:
      return (
        h > (sp.minH || 0.25) &&
        slopeAt(x, z) < 0.7 &&
        (!sp.minH || (Math.abs(x) < HALF - 75 && Math.abs(z) < HALF - 75))
      );
  }
}
function yFor(sp, x, z) {
  const h = H(x, z);
  if (sp.hab === 'swim') return -0.04;
  if (sp.hab === 'water') return -0.2;
  if (sp.hab === 'amph') return Math.max(h, -0.16);
  if (sp.hab === 'wade') return Math.max(h, -0.42) - 0.02;
  return h;
}
BUILD.mariposa = (g, col) => {
  const wm = new THREE.MeshStandardMaterial({color: col || 0xe8901e, roughness: 0.5, side: THREE.DoubleSide}),
    bk = M(0x1a1410, 0.6);
  part(CYL, bk, 0, 0, 0, 0.012, 0.12, 0.012, g).rotation.x = Math.PI / 2;
  const W = [];
  for (const sd of [-1, 1]) {
    const wg = new THREE.Group();
    g.add(wg);
    const sh = new THREE.Shape();
    sh.moveTo(0, 0);
    sh.bezierCurveTo(sd * 0.08, 0.07, sd * 0.16, 0.02, sd * 0.13, -0.03);
    sh.bezierCurveTo(sd * 0.15, -0.08, sd * 0.06, -0.1, 0, -0.02);
    const wgeo = new THREE.ShapeGeometry(sh);
    wgeo.rotateX(-Math.PI / 2);
    const w = new THREE.Mesh(wgeo, wm);
    wg.add(w);
    if (col === 0xe8901e)
      for (const [x, z] of [
        [0.06, -0.02],
        [0.1, 0.0],
        [0.08, 0.04],
        [0.12, -0.04]
      ])
        part(SPH, bk, sd * x, 0.001, z, 0.007, 0.002, 0.007, wg);
    const ed = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.008, 4, 14, 2.2), bk);
    ed.rotation.x = -Math.PI / 2;
    ed.position.set(sd * 0.03, 0.001, 0.0);
    ed.scale.set(sd, 0.6, 1);
    if (col === 0xe8901e) wg.add(ed);
    W.push([wg, sd]);
  }
  g.userData.W = W;
};
{
  const BF = [];
  const put = (x, z, col) => {
    const g = new THREE.Group();
    BUILD.mariposa(g, col);
    g.scale.setScalar(1.3);
    scene.add(g);
    BF.push({g, x, z, ph: rnd() * 6.28, r: 2 + rnd() * 3});
  };
  for (let i = 0; i < 5; i++) {
    const z = -30 + i * 35;
    put(riverX(z) + 10 + rnd() * 8, z, 0xe8901e);
  }
  for (let i = 0; i < 5; i++) {
    const z = 10 + i * 30;
    put(riverX(z) - 12 - rnd() * 8, z, 0xf0d020);
  }
  DECO_UPS.push(t => {
    for (const b of BF) {
      const a = t * 0.5 + b.ph,
        x = b.x + Math.cos(a) * b.r,
        z = b.z + Math.sin(a * 1.3) * b.r;
      b.g.position.set(x, Math.max(H(x, z), 0) + 1.1 + Math.sin(t * 1.7 + b.ph) * 0.4, z);
      b.g.rotation.y = -a;
      const f = Math.sin(t * 10 + b.ph) * 0.9;
      b.g.userData.W.forEach(([wg, sd]) => (wg.rotation.z = sd * f));
    }
  });
}
const EYES = {
  sirir: [0.035, 0.325, -0.215, 0.012],
  comadreja: [0.045, 0.24, -0.255, 0.011],
  coipo: [0.055, 0.1, -0.34, 0.016],
  tero: [0.045, 0.395, -0.2, 0.014, 0xc8302a],
  carpincho: [0.19, 0.83, -0.74, 0.03],
  nandu: [0.06, 2.02, -0.53, 0.016],
  zorro: [0.075, 0.645, -0.555, 0.02, 0xc89a3a],
  mulita: [0.035, 0.205, -0.3, 0.012],
  yacare: [0.1, 0.275, -0.84, 0.026, 0xc8b030],
  lobito: [0.06, 0.2, -0.6, 0.016],
  cuervo: [0.04, 0.065, -0.42, 0.011],
  puma: [0.065, 0.745, -0.755, 0.021, 0xc8a040],
  venado: [0.088, 1.645, -0.78, 0.019],
  zorrillo: [0.045, 0.2, -0.34, 0.012]
};
BUILD.vampiro = g => {
  const b = M(0x3a302a, 0.9),
    w = new THREE.MeshStandardMaterial({color: 0x2e2622, roughness: 0.9, side: THREE.DoubleSide});
  part(SPH, b, 0, 0.25, 0, 0.09, 0.12, 0.08, g);
  part(SPH, b, 0, 0.4, -0.02, 0.06, 0.06, 0.06, g);
  for (const sd of [-1, 1]) {
    part(CONE, b, sd * 0.035, 0.47, -0.02, 0.018, 0.05, 0.012, g);
    const wg = new THREE.Shape();
    wg.moveTo(0, 0);
    wg.lineTo(0.38, 0.12);
    wg.lineTo(0.34, -0.04);
    wg.lineTo(0.24, 0.02);
    wg.lineTo(0.18, -0.1);
    wg.lineTo(0.08, -0.02);
    wg.lineTo(0, -0.12);
    const m = new THREE.Mesh(new THREE.ShapeGeometry(wg), w);
    m.position.set(sd * 0.06, 0.3, 0);
    m.scale.x = sd;
    g.add(m);
  }
};
function addEyes(g, id) {
  const e = EYES[id];
  if (!e) return;
  const pu = M(0x0e0e0e, 0.25),
    ir = e[4] ? M(e[4], 0.4) : null,
    hl = M(0xffffff, 0.2, {emissive: 0x666666});
  for (const sd of [-1, 1]) {
    if (ir) part(SPH, ir, sd * e[0], e[1], e[2], e[3], e[3], e[3] * 0.8, g);
    part(
      SPH,
      pu,
      sd * e[0] * (ir ? 1.03 : 1),
      e[1],
      e[2] - (ir ? e[3] * 0.35 : 0),
      e[3] * (ir ? 0.6 : 1),
      e[3] * (ir ? 0.7 : 1),
      e[3] * 0.7,
      g
    );
    part(SPH, hl, sd * e[0] * 1.05, e[1] + e[3] * 0.35, e[2] - e[3] * 0.6, e[3] * 0.25, e[3] * 0.25, e[3] * 0.2, g);
  }
  if (id === 'espatula') {
  }
}
const HEADPIV = {
  venado: {p: [0, 1.42, -0.52], f: c => c.position.z < -0.5 && c.position.y > 1.38},
  puma: {p: [0, 0.64, -0.5], f: c => c.position.z < -0.5 && c.position.y > 0.56}
};
function playerXZ() {
  return typeof WALK !== 'undefined' && WALK.on && AV ? [AV.position.x, AV.position.z] : [car.x, car.z];
}
function setupLook(g, id) {
  const H0 = HEADPIV[id];
  if (!H0) return;
  const pv = new THREE.Group();
  pv.position.set(...H0.p);
  const mv = g.children.filter(c => c.isMesh && H0.f(c));
  mv.forEach(c => {
    g.remove(c);
    c.position.sub(pv.position);
    pv.add(c);
  });
  g.add(pv);
  const prev = g.userData.tick;
  g.userData.tick = (t, dt, a) => {
    if (prev) prev(t, dt, a);
    const [px, pz] = playerXZ(),
      d = Math.hypot(px - a.x, pz - a.z);
    let tgt = 0;
    if (d < 45 && a.state !== 'flee') {
      let r = Math.atan2(-(px - a.x), -(pz - a.z)) - a.g.rotation.y;
      r = Math.atan2(Math.sin(r), Math.cos(r));
      tgt = Math.max(-1.1, Math.min(1.1, r));
    }
    pv.rotation.y += (tgt - pv.rotation.y) * Math.min(1, dt * 3);
  };
}
function setupBlink(g) {
  const eyes = [];
  (g.userData.head || g).traverse(o => {
    if (o.isMesh && o.material && o.material.color) {
      const c = o.material.color;
      if (c.r + c.g + c.b < 0.35 && Math.max(o.scale.x, o.scale.y) < 0.06) eyes.push([o, o.scale.y]);
    }
  });
  if (!eyes.length) return;
  const prev = g.userData.tick;
  g.userData.tick = (t, dt, a) => {
    if (prev) prev(t, dt, a);
    const ph = (t + a.phase * 3) % 4.2,
      b = ph < 0.18 ? 0.12 : 1;
    eyes.forEach(([o, sy]) => (o.scale.y = sy * b));
  };
}
function spawn(sp, x, z) {
  if (sp.hab !== 'perch' && sp.hab !== 'air' && !validFor(sp, x, z)) {
    let ok = false;
    for (let r = 1; r < 30 && !ok; r += 1)
      for (let k = 0; k < 12 && !ok; k++) {
        const a = (k / 12) * 6.28,
          tx = x + Math.cos(a) * r,
          tz = z + Math.sin(a) * r;
        if (validFor(sp, tx, tz)) {
          x = tx;
          z = tz;
          ok = true;
        }
      }
  }
  const g = new THREE.Group(),
    L = [];
  BUILD[sp.id](g, L);
  addEyes(g, sp.id);
  setupLook(g, sp.id);
  if (sp.id === 'lechuza' || sp.id === 'lechucita') setupBlink(g);
  scene.add(g);
  const a = {
    sp,
    g,
    legs: L,
    x,
    z,
    home: [x, z],
    h: rnd() * 6.28,
    state: 'idle',
    t: rnd() * 3,
    tx: x,
    tz: z,
    phase: rnd() * 6,
    y: 0
  };
  a.y = yFor(sp, x, z);
  g.position.set(x, a.y, z);
  animals.push(a);
  return a;
}
for (const sp of SPECIES) {
  for (const s of sp.spots) {
    const a = spawn(sp, s[0], s[1]);
    if (sp.hab === 'air') {
      a.R = s[2];
      a.alt = s[3];
      a.ang = rnd() * 6.28;
    }
  }
}
// charabones: pichones de ñandú que siguen al padre
const CHICKS = [];
{
  const par = animals.find(a => a.sp.id === 'nandu'),
    NSP = Object.assign(
      {},
      SPECIES.find(s => s.id === 'nandu'),
      {size: 0.55}
    );
  [
    [0.9, 1.6],
    [-0.8, 2.1],
    [0.2, 2.8]
  ].forEach((off, i) => {
    const g = new THREE.Group(),
      L = [],
      b = M(0x8f8676),
      st = M(0x5e584e),
      k = M(0x9a8b6c);
    part(SPH, b, 0, 0.34, 0, 0.13, 0.12, 0.16, g);
    for (const z of [-0.06, 0.04]) part(BOX, st, 0, 0.42, z, 0.2, 0.025, 0.03, g);
    const nk = part(CYL, b, 0, 0.5, -0.1, 0.03, 0.25, 0.03, g);
    nk.rotation.x = -0.25;
    part(SPH, b, 0, 0.64, -0.15, 0.05, 0.045, 0.06, g);
    part(CONE, k, 0, 0.63, -0.21, 0.015, 0.05, 0.015, g).rotation.x = -Math.PI / 2;
    L.push(legP(g, k, 0.05, 0.25, 0, 0.25, 0.018), legP(g, k, -0.05, 0.25, 0, 0.25, 0.018));
    scene.add(g);
    const c = {g, legs: L, off, par, x: par.x + off[0], z: par.z + off[1], h: 0, y: 0, phase: i};
    c.pseudo = {sp: NSP, x: c.x, y: 0, z: c.z, g, state: 'idle', chick: true};
    CHICKS.push(c);
  });
}
function updateChicks(dt) {
  for (const c of CHICKS) {
    const p = c.par,
      ch = Math.cos(p.h),
      sh = Math.sin(p.h),
      tx = p.x + c.off[0] * ch + c.off[1] * sh,
      tz = p.z - c.off[0] * sh + c.off[1] * ch;
    const dx = tx - c.x,
      dz = tz - c.z,
      d = Math.hypot(dx, dz);
    let spd = 0;
    if (d > 0.4) {
      spd = Math.min(12, d * 1.6);
      c.h = Math.atan2(-dx, -dz);
      const st = Math.min(d, spd * dt);
      c.x += (dx / d) * st;
      c.z += (dz / d) * st;
    }
    c.phase += dt * spd * 6;
    c.legs.forEach((l, i) => (l.rotation.x = spd > 0.2 ? Math.sin(c.phase + (i ? Math.PI : 0)) * 0.7 : 0));
    c.y = H(c.x, c.z);
    c.g.position.set(c.x, c.y + (spd > 0.2 ? Math.abs(Math.sin(c.phase)) * 0.04 : 0), c.z);
    c.g.rotation.y = c.h;
    c.pseudo.x = c.x;
    c.pseudo.y = c.y;
    c.pseudo.z = c.z;
  }
}
// troncos secos con biguáes en las lagunas
{
  const sp = SPECIES.find(s => s.id === 'bigua');
  for (const [cx, cz, r0, r1] of [
    [LAG2.x, LAG2.z, 18, 40],
    [190, -110, 30, 44]
  ]) {
    let p = null;
    for (let t = 0; t < 200 && !p; t++) {
      const a = Math.random() * 6.28,
        r = r0 + Math.random() * (r1 - r0),
        x = cx + Math.cos(a) * r,
        z = cz + Math.sin(a) * r,
        h = H(x, z);
      if (h > -0.45 && h < 0.3 && !hitObs(x, z, 2)) p = [x, z];
    }
    if (!p) continue;
    const [x, z] = p,
      h = H(x, z),
      tg = new THREE.Group();
    tg.position.set(x, Math.max(h, -0.3) - 0.15, z);
    tg.rotation.y = Math.atan2(cx - x, cz - z);
    scene.add(tg);
    const wd = M(0x6b5440, 0.95),
      wd2 = M(0x5a4535, 0.95);
    part(CONE, wd2, 0, 0.25, 0, 0.28, 0.5, 0.28, tg);
    const piv = new THREE.Group();
    piv.rotation.x = -0.32;
    tg.add(piv);
    part(CYL, wd, 0, 1.1, 0, 0.11, 2.25, 0.11, piv);
    part(CYL, wd, 0, 2.25, 0, 0.08, 0.06, 0.08, piv);
    const br = part(CYL, wd2, Math.sin(0.9) * 0.45, 1.35 + Math.cos(0.9) * 0.45, 0, 0.05, 0.9, 0.05, piv);
    br.rotation.z = -0.9;
    const br2 = part(CYL, wd2, -Math.sin(0.7) * 0.3, 1.8 + Math.cos(0.7) * 0.3, 0, 0.035, 0.6, 0.035, piv);
    br2.rotation.z = 0.7;
    addObs(x, z, 0.4);
    tg.updateMatrixWorld(true);
    const tp = new THREE.Vector3(0, 2.27, 0).applyMatrix4(piv.matrixWorld);
    const a = spawn(sp, tp.x, tp.z);
    a.x = tp.x;
    a.z = tp.z;
    a.y = tp.y - 0.03;
    a.g.position.set(a.x, a.y, a.z);
    a.h = Math.atan2(-(cx - x), -(cz - z));
    a.wt = Math.random() * 5;
    a.wopen = Math.random() < 0.5;
  }
}