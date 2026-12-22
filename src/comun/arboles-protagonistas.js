// ===== ÁRBOLES PROTAGONISTAS (ramas visibles, epífitas; para bichos de árbol) =====
const HERO_TREES = [];
{
  const bark = 0x5e4c3c,
    leaf = [0x2f5e2c, 0x3a6a32, 0x2a5228];
  const cand = [];
  for (const z of [-60, -40, -20, 0, 20, 40, 60, 80, 100])
    for (const off of [12, -12, 16, -16, 20, -20]) {
      const x = riverX(z) + off;
      if (H(x, z) > 1.2 && slopeAt(x, z) < 0.4) cand.push([x, z]);
    }
  {
    const fz = FALLS.z + 30;
    for (const off of [10, -10, 14]) {
      const x = riverX(fz) + off;
      if (H(x, fz) > 1.2 && slopeAt(x, fz) < 0.45) {
        cand.push([x, fz]);
        break;
      }
    }
  }
  const pick = [];
  for (const c of cand) {
    if (pick.every(p => Math.hypot(p[0] - c[0], p[1] - c[1]) > 40)) pick.push(c);
    if (pick.length >= 3) break;
  }
  pick.forEach(([x, z], ti) => {
    const g = new THREE.Group();
    g.position.set(x, H(x, z) - 0.1, z);
    g.rotation.y = ti * 2.1;
    scene.add(g);
    const T = {x, z, g, perch: []};
    const HIG = ti === 0,
      rB = HIG ? 0.62 : 0.45,
      rTp = HIG ? 0.44 : 0.32;
    T.rB = rB;
    T.rT = rTp;
    const bk = HIG ? 0x8a8478 : bark,
      lf = HIG ? [0x1f4a22, 0x24522a, 0x1a401e] : leaf;
    const top = [0, 3.2, 0];
    trunkTo(g, [0, 0, 0], top, rB, rTp, bk);
    if (HIG) {
      for (let r = 0; r < 9; r++) {
        const a = r * 0.7;
        trunkTo(
          g,
          [Math.cos(a) * 0.3, 0.9, Math.sin(a) * 0.3],
          [Math.cos(a) * 1.25, -0.05, Math.sin(a) * 1.25],
          0.2,
          0.07,
          bk
        );
      }
      for (let r = 0; r < 7; r++) {
        const a = r * 0.9 + 0.3,
          y0 = 1.1 + r * 0.28;
        trunkTo(
          g,
          [Math.cos(a) * 0.5, y0, Math.sin(a) * 0.5],
          [Math.cos(a) * 0.62, y0 - 0.9, Math.sin(a) * 0.62],
          0.05,
          0.04,
          bk
        );
      }
    } else
      for (let r = 0; r < 5; r++) {
        const a = r * 1.26,
          rt = trunkTo(g, [0, 0.25, 0], [Math.cos(a) * 0.75, -0.05, Math.sin(a) * 0.75], 0.16, 0.06, bark);
      }
    const limbs = [
      [0.0, 1.6],
      [2.1, 1.5],
      [4.2, 1.7]
    ];
    limbs.forEach(([a, l], li) => {
      const m = [Math.cos(a) * l, 4.6 + li * 0.3, Math.sin(a) * l],
        e = [Math.cos(a) * l * 2.1, 5.6 + li * 0.25, Math.sin(a) * l * 2.1];
      trunkTo(g, top, m, HIG ? 0.36 : 0.3, HIG ? 0.24 : 0.2, bk);
      trunkTo(g, m, e, HIG ? 0.24 : 0.2, 0.1, bk);
      for (const da of [-0.7, 0.7]) {
        const b = [e[0] + Math.cos(a + da) * 1.1, e[1] + 0.7, e[2] + Math.sin(a + da) * 1.1];
        trunkTo(g, e, b, 0.1, 0.05, bk);
        crown(g, b[0], b[1] + 0.5, b[2], HIG ? 1.6 : 1.15, lf[(li + (da > 0 ? 1 : 0)) % 3], HIG ? 8 : 6, 0.7);
      }
      crown(g, e[0], e[1] + 1.1, e[2], HIG ? 1.5 : 1.0, lf[li % 3], HIG ? 7 : 5, 0.65);
      if (HIG) {
        crown(g, e[0] * 0.55, e[1] + 2.0, e[2] * 0.55, 1.8, lf[(li + 1) % 3], 8, 0.55);
      }
      T.perch.push({p: m, dir: a}, {p: [(m[0] + e[0]) / 2, (m[1] + e[1]) / 2, (m[2] + e[2]) / 2], dir: a});
      epiBarba(g, [(top[0] + m[0]) / 2, (top[1] + m[1]) / 2 - 0.15, (top[2] + m[2]) / 2], 1.1);
      epiBarba(g, [e[0] * 0.9, e[1] - 0.2, e[2] * 0.9], 1.3);
      epiClavel(g, [m[0], m[1] + 0.18, m[2]], 1.6);
      epiClavel(g, [(m[0] + e[0]) / 2, (m[1] + e[1]) / 2 + 0.13, (m[2] + e[2]) / 2], 1.4);
      if (li !== 1) epiPatito(g, [m[0] * 1.15, m[1] + 0.16, m[2] * 1.15], 2.4);
      else epiHelecho(g, [m[0], m[1] + 0.15, m[2]], a, 1.6);
    });
    if (HIG) crown(g, 0, 7.4, 0, 2.4, lf[0], 10, 0.45);
    epiHelecho(g, [0, 2.2, rB * 0.8], 0, 1.3);
    epiPatito(g, [rB * 0.8, 2.6, 0], 2.2);
    bakeGroup(g);
    addObs(x, z, 0.7);
    T.top = top;
    HERO_TREES.push(T);
  });
  if (HERO_TREES.length) {
    const T = HERO_TREES[0],
      g = T.g,
      tm = new THREE.Group(),
      rAt = y => T.rB + (T.rT - T.rB) * (y / 3.2);
    T.rAt = rAt;
    tm.position.set(-(rAt(2.3) + 0.08), 2.3, 0);
    g.add(tm);
    const tmm = M(0x4a3626, 0.95, {flatShading: true});
    part(SPH, tmm, 0, 0, 0, 0.18, 0.3, 0.22, tm);
    part(SPH, tmm, -0.02, 0.18, 0.02, 0.13, 0.16, 0.15, tm);
    part(SPH, tmm, 0, -0.2, 0, 0.12, 0.14, 0.14, tm);
    T.termite = [-(rAt(2.3) + 0.08), 2.3, 0];
    T.dots = [];
    const dm = M(0x1a120a, 0.6);
    for (let k = 0; k < 26; k++) {
      const a = Math.PI * 0.55 + ((k % 9) / 9) * Math.PI * 0.9,
        y = -0.2 + Math.floor(k / 9) * 0.15 + (k % 3) * 0.03,
        f = Math.sqrt(Math.max(0, 1 - (y / 0.3) ** 2));
      const d = part(SPH, dm, Math.cos(a) * 0.18 * f, y, Math.sin(a) * 0.22 * f, 0.012, 0.008, 0.012, tm);
      T.dots.push(d);
    }
    const sp = SPECIES.find(q => q.id === 'tamandua');
    if (sp) {
      const a = spawn(sp, T.x, T.z);
      a.tree = T;
      a.tt = 0;
      a.phaseT = 0;
    }
  }
}