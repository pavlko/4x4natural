// ===== PLANTAS (galería; después se usan en el mundo) =====
const PRND = (
  s => () =>
    (s = (s * 16807) % 2147483647) / 2147483647
)(4242);
const PICO = new THREE.IcosahedronGeometry(1, 0);
function crown(g, x, y, z, r, col, n, sq) {
  const m = M(col, 0.85, {flatShading: true});
  for (let i = 0; i < (n || 7); i++) {
    const a = PRND() * 6.28,
      e = PRND() * 0.9,
      rr = r * (0.55 + PRND() * 0.5);
    const k = new THREE.Mesh(PICO, m);
    k.position.set(
      x + Math.cos(a) * r * 0.6 * Math.cos(e),
      y + Math.sin(e) * r * 0.35 * (sq || 1),
      z + Math.sin(a) * r * 0.6 * Math.cos(e)
    );
    k.scale.set(rr, rr * (sq || 0.8), rr);
    k.rotation.set(PRND() * 3, PRND() * 3, 0);
    k.castShadow = true;
    g.add(k);
  }
}
function epiBarba(g, p, len) {
  const m = M(0x9aa494, 0.9, {side: THREE.DoubleSide});
  for (let i = 0; i < 7; i++) {
    const x = p[0] + (PRND() - 0.5) * 0.3,
      z = p[2] + (PRND() - 0.5) * 0.3,
      l = len * (0.5 + PRND() * 0.7);
    let a = [x, p[1], z];
    for (let k = 1; k <= 3; k++) {
      const b = [x + Math.sin(i + k) * 0.05, p[1] - (l * k) / 3, z + Math.cos(i * 2 + k) * 0.05];
      RODM(a, b, 0.012, 0.008, m, g);
      a = b;
    }
  }
}
function epiClavel(g, p, s0) {
  const c = new THREE.Group();
  c.position.set(...p);
  c.rotation.z = -1.15;
  c.rotation.y = PRND() * 6.28;
  g.add(c);
  const m = M(0x9aa8a0, 0.8, {side: THREE.DoubleSide});
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * 6.28,
      l = part(
        CONE,
        m,
        Math.cos(a) * 0.03 * s0,
        0.06 * s0,
        Math.sin(a) * 0.03 * s0,
        0.01 * s0,
        0.12 * s0,
        0.004 * s0,
        c
      );
    l.rotation.set(Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9);
  }
  part(CONE, M(0xc8306a, 0.5), 0, 0.13 * s0, 0, 0.016 * s0, 0.05 * s0, 0.016 * s0, c);
  part(SPH, M(0x5a3a9a, 0.5), 0, 0.165 * s0, 0, 0.01 * s0, 0.01 * s0, 0.01 * s0, c);
}
function epiPatito(g, p, s0) {
  const lm = M(0x3f7a34, 0.75, {side: THREE.DoubleSide}),
    st = M(0x6a7a3a, 0.8),
    fm = M(0xf2c81e, 0.45),
    bm = M(0x8a4a1a, 0.6);
  part(SPH, M(0x6a8a4a, 0.8), p[0], p[1] + 0.025 * s0, p[2], 0.025 * s0, 0.04 * s0, 0.022 * s0, g);
  for (const sd of [-1, 1]) {
    let a = [p[0], p[1] + 0.05 * s0, p[2]];
    for (let k = 1; k <= 4; k++) {
      const b = [
        p[0] + sd * k * 0.018 * s0,
        p[1] + 0.05 * s0 + k * 0.045 * s0 - k * k * 0.004 * s0,
        p[2] + sd * 0.01 * s0
      ];
      RODM(a, b, 0.012 * s0, 0.009 * s0, lm, g);
      a = b;
    }
  }
  let a = [p[0], p[1] + 0.04 * s0, p[2]];
  const main = [];
  for (let k = 1; k <= 6; k++) {
    const b = [
      p[0] + k * 0.04 * s0,
      p[1] + 0.04 * s0 + k * 0.03 * s0 - k * k * 0.006 * s0,
      p[2] + Math.sin(k * 0.8) * 0.015 * s0
    ];
    RODM(a, b, 0.004 * s0, 0.003 * s0, st, g);
    main.push(b);
    a = b;
  }
  main.forEach((m0, i) => {
    if (i < 1) return;
    for (const sd of [-1, 1]) {
      let c = m0;
      for (let j = 1; j <= 2; j++) {
        const d = [m0[0] + j * 0.012 * s0, m0[1] - j * 0.006 * s0, m0[2] + sd * j * 0.028 * s0];
        RODM(c, d, 0.0022 * s0, 0.002 * s0, st, g);
        part(SPH, fm, d[0], d[1] - 0.01 * s0, d[2], 0.017 * s0, 0.014 * s0, 0.01 * s0, g);
        part(SPH, bm, d[0], d[1] + 0.003 * s0, d[2], 0.006 * s0, 0.006 * s0, 0.005 * s0, g);
        c = d;
      }
    }
  });
}
function epiHelecho(g, p, ang, s0) {
  for (let i = 0; i < 5; i++) frond(g, p, ang + i * 1.25, 0.28 * s0, 0x5a8a3a, 0.5, 0.08 * s0);
}
function trunkTo(g, a, b, r0, r1, col) {
  return RODM(a, b, r0, r1, M(col || 0x6a5440, 0.9), g);
}
function dots(g, cx, cy, cz, r, col, n, s) {
  const m = M(col, 0.5);
  for (let i = 0; i < n; i++) {
    const a = PRND() * 6.28,
      e = (PRND() - 0.3) * 1.4;
    part(
      SPH,
      m,
      cx + Math.cos(a) * Math.cos(e) * r,
      cy + Math.sin(e) * r * 0.6,
      cz + Math.sin(a) * Math.cos(e) * r,
      s,
      s,
      s,
      g
    );
  }
}
function frond(g, base, ang, len, col, droop, pin) {
  const m = M(col, 0.8, {side: THREE.DoubleSide});
  const N = 10;
  let prev = null;
  for (let i = 0; i <= N; i++) {
    const t = i / N,
      x = base[0] + Math.cos(ang) * len * t,
      z = base[2] + Math.sin(ang) * len * t,
      y = base[1] + len * 0.45 * t - len * (droop || 0.7) * t * t;
    if (prev) {
      trunkTo(g, prev, [x, y, z], 0.025, 0.02, col);
      const pl = pin || 0.32;
      for (const sd of [-1, 1]) {
        const lf = part(
          BOX,
          m,
          x + Math.cos(ang + sd * 1.57) * pl * 0.5 * (1 - t * 0.6),
          y - 0.04,
          z + Math.sin(ang + sd * 1.57) * pl * 0.5 * (1 - t * 0.6),
          pl * (1 - t * 0.6),
          0.01,
          0.05,
          g
        );
        lf.rotation.y = -(ang + sd * 1.57);
        lf.rotation.z = sd * 0.4;
      }
    }
    prev = [x, y, z];
  }
}
const PLANTS = [
  {
    id: 'dibujante',
    name: 'Pasto dibujante',
    sci: 'Panicum racemosum',
    kind: 'Herbácea',
    build: g => {
      for (let i = 0; i < 14; i++) {
        const a = i * 2.4,
          l = 0.8 + (i % 4) * 0.15;
        const m = part(CYL, M(0x7d9a7a, 0.8), Math.cos(a) * 0.12, l / 2, Math.sin(a) * 0.12, 0.012, l / 2, 0.012, g);
        m.rotation.z = Math.cos(a) * 0.35;
        m.rotation.x = Math.sin(a) * 0.35;
      }
    }
  },
  {
    id: 'margarita_med',
    name: 'Margarita de los médanos',
    sci: 'Senecio crassiflorus',
    kind: 'Herbácea',
    build: g => {
      for (let i = 0; i < 5; i++) {
        const a = i * 1.3;
        part(SPH, M(0x8e9e80, 0.85), Math.cos(a) * 0.2, 0.14 + (i % 2) * 0.06, Math.sin(a) * 0.2, 0.22, 0.13, 0.22, g);
      }
      for (let i = 0; i < 6; i++) {
        const a = i * 1.05;
        part(CYL, M(0xf2c418, 0.5), Math.cos(a) * 0.24, 0.34, Math.sin(a) * 0.24, 0.045, 0.01, 0.045, g);
      }
    }
  },
  {
    id: 'ombu',
    name: 'Ombú',
    sci: 'Phytolacca dioica',
    kind: 'Árbol',
    build: g => {
      const b = 0x8a8070;
      part(SPH, M(b, 0.9), 0, 0.5, 0, 1.1, 0.7, 1.0, g);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * 6.28;
        trunkTo(
          g,
          [Math.cos(a) * 0.9, 0.15, Math.sin(a) * 0.9],
          [Math.cos(a) * 0.3, 1.6, Math.sin(a) * 0.3],
          0.25,
          0.18,
          b
        );
      }
      trunkTo(g, [0, 1, 0], [0, 3, 0], 0.6, 0.4, b);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * 6.28 + 0.3;
        trunkTo(g, [0, 2.6, 0], [Math.cos(a) * 2.2, 3.8, Math.sin(a) * 2.2], 0.22, 0.1, b);
      }
      crown(g, 0, 4.4, 0, 3.2, 0x2f5a2a, 14, 0.6);
    }
  },
  {
    id: 'ceibo',
    name: 'Ceibo',
    sci: 'Erythrina crista-galli',
    kind: 'Árbol',
    build: g => {
      const b = 0x7a6a58;
      trunkTo(g, [0, 0, 0], [0.3, 1.2, 0.1], 0.22, 0.17, b);
      trunkTo(g, [0.3, 1.2, 0.1], [-0.2, 2.2, 0], 0.17, 0.12, b);
      for (const [a, l] of [
        [0, 1.6],
        [2, 1.4],
        [4, 1.5]
      ])
        trunkTo(g, [-0.2, 2.2, 0], [Math.cos(a) * l, 3, Math.sin(a) * l], 0.1, 0.05, b);
      crown(g, 0, 3.1, 0, 1.7, 0x4f7a3a, 9, 0.6);
      dots(g, 0, 3.3, 0, 1.6, 0xd02a20, 40, 0.07);
    }
  },
  {
    id: 'coronilla',
    name: 'Coronilla',
    sci: 'Scutia buxifolia',
    kind: 'Árbol',
    build: g => {
      trunkTo(g, [0, 0, 0], [0, 1.2, 0], 0.15, 0.1, 0x4a4038);
      for (let i = 0; i < 4; i++) {
        const a = i * 1.6;
        trunkTo(g, [0, 0.9, 0], [Math.cos(a) * 0.8, 1.8, Math.sin(a) * 0.8], 0.07, 0.04, 0x4a4038);
      }
      crown(g, 0, 2.1, 0, 1.4, 0x1e3a1e, 12, 0.85);
    }
  },
  {
    id: 'tala',
    name: 'Tala',
    sci: 'Celtis tala',
    q: 'Celtis ehrenbergiana',
    kind: 'Árbol',
    build: g => {
      const b = 0x6a6058;
      let p = [0, 0, 0];
      for (let i = 0; i < 4; i++) {
        const q = [p[0] + (i % 2 ? 0.35 : -0.35), p[1] + 0.7, p[2] + (i % 2 ? 0.1 : -0.1)];
        trunkTo(g, p, q, 0.14 - i * 0.025, 0.12 - i * 0.025, b);
        p = q;
      }
      for (let i = 0; i < 7; i++) {
        const a = i * 0.9,
          y = 1.2 + i * 0.25;
        trunkTo(g, [0, y, 0], [Math.cos(a) * 1.1, y + 0.5, Math.sin(a) * 1.1], 0.04, 0.02, b);
        crown(g, Math.cos(a) * 1.1, y + 0.6, Math.sin(a) * 1.1, 0.45, 0x5a7a3a, 3, 0.7);
      }
    }
  },
  {
    id: 'espinillo',
    name: 'Espinillo',
    sci: 'Vachellia caven',
    kind: 'Árbol',
    build: g => {
      const b = 0x4a3a2c,
        Y = M(0xf0c818, 0.5);
      trunkTo(g, [0, 0, 0], [0.15, 1.1, 0], 0.12, 0.09, b);
      const tips = [];
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * 6.28 + PRND() * 0.4,
          m = [0.15 + Math.cos(a) * 0.7, 1.6 + PRND() * 0.2, Math.sin(a) * 0.7];
        trunkTo(g, [0.15, 1.05, 0], m, 0.05, 0.03, b);
        for (let k = 0; k < 3; k++) {
          const a2 = a + (k - 1) * 0.5,
            t = [m[0] + Math.cos(a2) * 0.65, m[1] + 0.2 + PRND() * 0.3, m[2] + Math.sin(a2) * 0.65];
          trunkTo(g, m, t, 0.025, 0.012, b);
          tips.push(m, t);
        }
      }
      for (let i = 0; i < 70; i++) {
        const p = tips[i % tips.length],
          q = tips[(i * 7 + 3) % tips.length],
          u = PRND();
        part(
          SPH,
          Y,
          p[0] + (q[0] - p[0]) * u * 0.3 + (PRND() - 0.5) * 0.12,
          p[1] + (PRND() - 0.3) * 0.12,
          p[2] + (q[2] - p[2]) * u * 0.3 + (PRND() - 0.5) * 0.12,
          0.045,
          0.045,
          0.045,
          g
        );
      }
    }
  },
  {
    id: 'sauce',
    name: 'Sauce criollo',
    sci: 'Salix humboldtiana',
    kind: 'Árbol',
    build: g => {
      trunkTo(g, [0, 0, 0], [0, 1.6, 0], 0.2, 0.15, 0x6a5a48);
      for (let i = 0; i < 5; i++) {
        const a = i * 1.3;
        trunkTo(g, [0, 1.4, 0], [Math.cos(a) * 0.7, 2.8, Math.sin(a) * 0.7], 0.08, 0.04, 0x6a5a48);
      }
      const m = M(0x86a850, 0.8, {side: THREE.DoubleSide});
      for (let i = 0; i < 34; i++) {
        const a = PRND() * 6.28,
          r = 0.5 + PRND() * 1.0,
          y = 2.2 + PRND() * 1.4,
          l = 0.6 + PRND() * 0.5;
        part(BOX, m, Math.cos(a) * r, y - l / 2, Math.sin(a) * r, 0.12, l, 0.03, g).rotation.y = a;
      }
      crown(g, 0, 3.1, 0, 1.1, 0x86a850, 6, 0.8);
    }
  },
  {
    id: 'sarandi',
    name: 'Sarandí blanco',
    sci: 'Phyllanthus sellowianus',
    kind: 'Arbusto',
    build: g => {
      for (let i = 0; i < 14; i++) {
        const a = PRND() * 6.28,
          l = 1.2 + PRND() * 0.8;
        trunkTo(
          g,
          [Math.cos(a) * 0.1, 0, Math.sin(a) * 0.1],
          [Math.cos(a) * 0.7, l, Math.sin(a) * 0.7],
          0.025,
          0.012,
          0x8a7a60
        );
        crown(g, Math.cos(a) * 0.75, l, Math.sin(a) * 0.75, 0.22, 0x6a9a50, 2, 0.6);
      }
    }
  },
  {
    id: 'canelon',
    name: 'Canelón',
    sci: 'Myrsine laetevirens',
    kind: 'Árbol',
    build: g => {
      const bk = M(0x8a8478, 0.9);
      for (let k = 0; k < 9; k++) {
        const r = 0.25 - k * 0.008;
        const ro = new THREE.Mesh(new THREE.TorusGeometry(r * 0.75, r * 0.4, 8, 16), bk);
        ro.rotation.x = Math.PI / 2;
        ro.position.y = 0.12 + k * 0.2;
        ro.castShadow = true;
        g.add(ro);
      }
      trunkTo(g, [0, 0, 0], [0, 1.9, 0], 0.2, 0.16, 0x8a8478);
      crown(g, 0, 2.7, 0, 1.2, 0x2f6a32, 9, 1.1);
    }
  },
  {
    id: 'tembetari',
    name: 'Tembetarí',
    sci: 'Zanthoxylum fagara',
    kind: 'Árbol',
    build: g => {
      const bk = M(0x7a7468, 0.95, {flatShading: true});
      trunkTo(g, [0, 0, 0], [0, 1.7, 0], 0.22, 0.16, 0x7a7468);
      for (let i = 0; i < 46; i++) {
        const a = PRND() * 6.28,
          y = 0.1 + PRND() * 1.55;
        const k = part(CONE, bk, Math.cos(a) * 0.2, y, Math.sin(a) * 0.2, 0.05, 0.09, 0.05, g);
        k.rotation.set(Math.sin(a) * 1.4, 0, -Math.cos(a) * 1.4);
      }
      for (let i = 0; i < 4; i++) {
        const a = i * 1.6;
        trunkTo(g, [0, 1.5, 0], [Math.cos(a) * 0.7, 2.3, Math.sin(a) * 0.7], 0.07, 0.04, 0x7a7468);
      }
      crown(g, 0, 2.6, 0, 1.0, 0x4a7a3a, 9, 0.8);
    }
  },
  {
    id: 'arrayan',
    name: 'Arrayán',
    sci: 'Blepharocalyx salicifolius',
    kind: 'Árbol',
    build: g => {
      trunkTo(g, [0, 0, 0], [0, 1.6, 0], 0.13, 0.09, 0x8a6a48);
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * 6.28;
        const m = M(0x4a7a3a, 0.85, {side: THREE.DoubleSide});
        for (let k = 0; k < 5; k++) {
          const t = k / 5;
          part(
            BOX,
            m,
            Math.cos(a) * (0.4 + t * 1.1),
            2.4 - t * t * 1.6,
            Math.sin(a) * (0.4 + t * 1.1),
            0.12,
            0.25,
            0.12,
            g
          );
        }
      }
      crown(g, 0, 2.4, 0, 0.9, 0x4a7a3a, 6, 0.6);
    }
  },
  {
    id: 'pitanga',
    name: 'Pitanga',
    sci: 'Eugenia uniflora',
    kind: 'Árbol',
    build: g => {
      trunkTo(g, [0, 0, 0], [0, 1, 0], 0.08, 0.06, 0x8a7a6a);
      crown(g, 0, 1.6, 0, 0.9, 0x3a6a2a, 9, 0.9);
      const C = [0xe8701e, 0xd02a1e, 0x7a1830, 0x2a0e18, 0x8ab040];
      for (let i = 0; i < 34; i++) {
        const a = (i / 34) * 6.28 * 3 + PRND() * 0.4,
          e = -0.2 + (((i * 7) % 10) / 10) * 1.2;
        part(
          SPH,
          M(C[i % 5], 0.35),
          Math.cos(a) * Math.cos(e) * 0.9,
          1.55 + Math.sin(e) * 0.5,
          Math.sin(a) * Math.cos(e) * 0.9,
          0.04,
          0.035,
          0.04,
          g
        );
      }
    }
  },
  {
    id: 'guayabo',
    name: 'Guayabo del país',
    sci: 'Acca sellowiana',
    kind: 'Árbol',
    build: g => {
      trunkTo(g, [0, 0, 0], [-0.1, 1.1, 0], 0.1, 0.07, 0x7a7068);
      crown(g, 0, 1.8, 0, 1.0, 0x6a7a5a, 9, 0.9);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * 6.28 * 2 + PRND() * 0.3,
          e = -0.3 + (((i * 5) % 8) / 8) * 1.1;
        part(
          SPH,
          M(0x6a8a3a, 0.6),
          Math.cos(a) * Math.cos(e) * 1.02,
          1.75 + Math.sin(e) * 0.5,
          Math.sin(a) * Math.cos(e) * 1.02,
          0.07,
          0.09,
          0.07,
          g
        );
      }
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * 6.28 + 0.2,
          e = (((i * 3) % 6) / 6) * 1.1,
          x = Math.cos(a) * Math.cos(e) * 0.98,
          y = 1.85 + Math.sin(e) * 0.5,
          z = Math.sin(a) * Math.cos(e) * 0.98;
        for (let k = 0; k < 4; k++)
          part(
            SPH,
            M(0xf6efe6, 0.6),
            x + Math.cos(k * 1.57) * 0.04,
            y,
            z + Math.sin(k * 1.57) * 0.04,
            0.035,
            0.01,
            0.035,
            g
          );
        part(SPH, M(0xc81e2a, 0.5), x, y + 0.02, z, 0.03, 0.03, 0.03, g);
      }
    }
  },
  {
    id: 'molle',
    name: 'Molle',
    sci: 'Schinus longifolia',
    kind: 'Árbol',
    build: g => {
      trunkTo(g, [0, 0, 0], [0.15, 1.1, 0], 0.11, 0.08, 0x5a4838);
      for (let i = 0; i < 5; i++) {
        const a = i * 1.3,
          e = [0.15 + Math.cos(a) * 0.75, 1.55, Math.sin(a) * 0.75];
        trunkTo(g, [0.15, 1.05, 0], e, 0.04, 0.025, 0x5a4838);
        for (let k = 0; k < 3; k++)
          part(
            SPH,
            M(k % 2 ? 0x8a7a4a : 0x6a7a3a, 0.7),
            0.15 + Math.cos(a) * (0.35 + k * 0.15),
            1.2 + k * 0.1,
            Math.sin(a) * (0.35 + k * 0.15),
            0.035,
            0.035,
            0.035,
            g
          );
      }
      crown(g, 0.1, 1.85, 0, 0.95, 0x4a6a3a, 9, 0.75);
      dots(g, 0.1, 1.9, 0, 0.9, 0xb04a6a, 18, 0.035);
    }
  },
  {
    id: 'butia',
    name: 'Butiá',
    sci: 'Butia odorata',
    kind: 'Palmera',
    build: g => {
      trunkTo(g, [0, 0, 0], [0, 2.2, 0], 0.3, 0.25, 0x7a7060);
      for (let i = 0; i < 11; i++) frond(g, [0, 2.25, 0], (i / 11) * 6.28, 1.8, 0x8aa0a0, 0.9, 0.35);
      for (let i = 0; i < 5; i++) frond(g, [0, 2.3, 0], (i / 5) * 6.28 + 0.3, 1.3, 0x8aa0a0, 0.25, 0.3);
      for (const sd of [-1, 1]) {
        trunkTo(g, [sd * 0.15, 2.1, 0.1], [sd * 0.45, 1.7, 0.3], 0.02, 0.015, 0xb08a40);
        dots(g, sd * 0.45, 1.65, 0.3, 0.14, 0xe8a020, 16, 0.045);
      }
    }
  },
  {
    id: 'pindo',
    name: 'Pindó',
    sci: 'Syagrus romanzoffiana',
    kind: 'Palmera',
    build: g => {
      trunkTo(g, [0, 0, 0], [0, 5, 0], 0.2, 0.17, 0x8a8478);
      for (let i = 0; i < 10; i++) frond(g, [0, 5.05, 0], (i / 10) * 6.28, 2.2, 0x3a7a3a, 1.1, 0.45);
      for (let i = 0; i < 4; i++) frond(g, [0, 5.1, 0], (i / 4) * 6.28 + 0.4, 1.6, 0x3a7a3a, 0.3, 0.4);
      trunkTo(g, [0.1, 4.9, 0.1], [0.5, 4.2, 0.4], 0.025, 0.02, 0xb08a40);
      dots(g, 0.5, 4.1, 0.4, 0.25, 0xe08020, 26, 0.05);
    }
  },
  {
    id: 'carqueja',
    name: 'Carqueja',
    sci: 'Baccharis trimera',
    kind: 'Arbusto',
    build: g => {
      const m = M(0x6a9a4a, 0.8, {side: THREE.DoubleSide});
      for (let i = 0; i < 18; i++) {
        const a = PRND() * 6.28,
          l = 0.5 + PRND() * 0.4,
          tp = [Math.cos(a) * 0.3, l, Math.sin(a) * 0.3];
        trunkTo(g, [0, 0, 0], tp, 0.015, 0.01, 0x6a9a4a);
        for (let k = 1; k < 4; k++) {
          const w = part(BOX, m, (tp[0] * k) / 4, (l * k) / 4, (tp[2] * k) / 4, 0.05, 0.08, 0.005, g);
          w.rotation.y = a;
        }
      }
    }
  },
  {
    id: 'chirca',
    name: 'Chirca',
    sci: 'Eupatorium buniifolium',
    kind: 'Arbusto',
    build: g => {
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * 6.28;
        trunkTo(g, [0, 0, 0], [Math.cos(a) * 0.4, 0.7, Math.sin(a) * 0.4], 0.02, 0.015, 0x7a6a50);
      }
      crown(g, 0, 0.85, 0, 0.65, 0x7a8a4a, 8, 0.7);
      dots(g, 0, 1, 0, 0.6, 0xe8e0c8, 24, 0.03);
    }
  },
  {
    id: 'miomio',
    name: 'Mío mío',
    sci: 'Baccharis coridifolia',
    kind: 'Arbusto',
    build: g => {
      for (let i = 0; i < 20; i++) {
        const a = PRND() * 6.28,
          l = 0.4 + PRND() * 0.4;
        trunkTo(g, [0, 0, 0], [Math.cos(a) * 0.35, l, Math.sin(a) * 0.35], 0.012, 0.008, 0x5a7a3a);
        part(SPH, M(0xd8d0b0, 0.7), Math.cos(a) * 0.35, l, Math.sin(a) * 0.35, 0.03, 0.04, 0.03, g);
      }
    }
  },
  {
    id: 'macachin',
    name: 'Macachín',
    sci: 'Oxalis articulata',
    kind: 'Herbácea',
    build: g => {
      const lm = M(0x5a9a4a, 0.7, {side: THREE.DoubleSide});
      for (let i = 0; i < 9; i++) {
        const a = i * 0.7,
          r = 0.05 + PRND() * 0.1,
          x = Math.cos(a) * r,
          z = Math.sin(a) * r;
        trunkTo(g, [x, 0, z], [x, 0.08, z], 0.004, 0.004, 0x5a8a3a);
        for (let k = 0; k < 3; k++) {
          const l = part(
            SPH,
            lm,
            x + Math.cos(k * 2.1) * 0.02,
            0.085,
            z + Math.sin(k * 2.1) * 0.02,
            0.02,
            0.004,
            0.018,
            g
          );
        }
      }
      for (let i = 0; i < 5; i++) {
        const a = i * 1.3,
          x = Math.cos(a) * 0.06,
          z = Math.sin(a) * 0.06;
        trunkTo(g, [x, 0, z], [x, 0.16, z], 0.003, 0.003, 0x5a8a3a);
        part(SPH, M(0xe070b0, 0.5), x, 0.165, z, 0.025, 0.012, 0.025, g);
      }
    }
  },
  {
    id: 'mburucuya',
    name: 'Mburucuyá',
    sci: 'Passiflora caerulea',
    kind: 'Enredadera',
    build: g => {
      part(BOX, M(0x8a7a60, 0.9), 0, 0.6, 0, 0.04, 1.2, 0.04, g);
      const lm = M(0x3a7a3a, 0.75, {side: THREE.DoubleSide});
      const leaf = (x, y, z, a) => {
        const lg = new THREE.Group();
        lg.position.set(x, y, z);
        lg.rotation.y = a;
        g.add(lg);
        for (let k = 0; k < 5; k++) {
          const l = part(
            SPH,
            lm,
            Math.sin((k - 2) * 0.55) * 0.07,
            Math.cos((k - 2) * 0.55) * 0.07,
            0,
            0.025,
            0.075,
            0.004,
            lg
          );
          l.rotation.z = -(k - 2) * 0.55;
        }
      };
      for (let i = 0; i < 7; i++) {
        const a = i * 1.9;
        leaf(Math.cos(a) * 0.13, 0.2 + i * 0.14, Math.sin(a) * 0.13, a);
      }
      const f = new THREE.Group();
      f.position.set(0.1, 0.9, 0.12);
      g.add(f);
      for (let k = 0; k < 10; k++) {
        const p = part(
          SPH,
          M(0xf2f0f8, 0.5),
          Math.cos(k * 0.63) * 0.06,
          0,
          Math.sin(k * 0.63) * 0.06,
          0.04,
          0.005,
          0.015,
          f
        );
        p.rotation.y = -k * 0.63;
      }
      for (let k = 0; k < 24; k++)
        part(
          BOX,
          M(k % 2 ? 0x3a3a9a : 0xf0f0f0, 0.5),
          Math.cos(k * 0.26) * 0.05,
          0.008,
          Math.sin(k * 0.26) * 0.05,
          0.004,
          0.004,
          0.04,
          f
        ).rotation.y = -k * 0.26;
      part(SPH, M(0xd8c840, 0.5), 0, 0.02, 0, 0.012, 0.02, 0.012, f);
      for (const [x, y, z] of [
        [-0.12, 0.55, 0.08],
        [0.1, 0.4, -0.1],
        [-0.06, 0.75, -0.12]
      ])
        part(SPH, M(0xe8861e, 0.4), x, y, z, 0.045, 0.06, 0.045, g);
    }
  },
  {
    id: 'caraguatafalso',
    name: 'Caraguatá falso',
    sci: 'Eryngium pandanifolium',
    kind: 'Herbácea',
    build: g => {
      const m = M(0x7a9a6a, 0.8, {side: THREE.DoubleSide});
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * 6.28,
          l = part(CONE, m, Math.cos(a) * 0.25, 0.12, Math.sin(a) * 0.25, 0.05, 0.6, 0.01, g);
        l.rotation.set(Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1);
      }
      trunkTo(g, [0, 0, 0], [0, 1.1, 0], 0.02, 0.012, 0x8a9a6a);
      dots(g, 0, 1.1, 0, 0.12, 0xd8d8c0, 8, 0.03);
    }
  },
  {
    id: 'clavel',
    name: 'Clavel del aire',
    sci: 'Tillandsia aeranthos',
    kind: 'Epífita',
    build: g => {
      trunkTo(g, [-0.3, 0, 0], [0.3, 0.05, 0], 0.04, 0.035, 0x6a5a48);
      const m = M(0x9aa8a0, 0.8, {side: THREE.DoubleSide});
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * 6.28,
          l = part(CONE, m, Math.cos(a) * 0.04, 0.1, Math.sin(a) * 0.04, 0.012, 0.14, 0.004, g);
        l.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6);
      }
      part(CONE, M(0xc8306a, 0.5), 0, 0.2, 0, 0.02, 0.06, 0.02, g);
      part(SPH, M(0x3a2a8a, 0.5), 0, 0.24, 0, 0.015, 0.015, 0.015, g);
    }
  },
  {
    id: 'higueron',
    name: 'Higuerón',
    sci: 'Ficus luschnathiana',
    kind: 'Árbol',
    build: g => {
      trunkTo(g, [0, 0, 0], [0, 1.6, 0], 0.32, 0.22, 0x8a8478);
      for (let r = 0; r < 7; r++) {
        const a = r * 0.9;
        trunkTo(
          g,
          [Math.cos(a) * 0.15, 0.5, Math.sin(a) * 0.15],
          [Math.cos(a) * 0.6, -0.02, Math.sin(a) * 0.6],
          0.1,
          0.04,
          0x8a8478
        );
      }
      for (let i = 0; i < 3; i++) {
        const a = i * 2.1;
        trunkTo(g, [0, 1.5, 0], [Math.cos(a) * 0.8, 2.2, Math.sin(a) * 0.8], 0.14, 0.08, 0x8a8478);
      }
      crown(g, 0, 2.7, 0, 1.5, 0x1f4a22, 10, 0.6);
    }
  },
  {
    id: 'barba',
    name: 'Barba de viejo',
    sci: 'Tillandsia usneoides',
    kind: 'Epífita',
    build: g => {
      trunkTo(g, [-0.5, 1.2, 0], [0.5, 1.3, 0], 0.05, 0.04, 0x6a5a48);
      epiBarba(g, [0, 1.22, 0], 1.0);
    }
  },
  {
    id: 'patito',
    name: 'Flor de patito',
    sci: 'Gomesa bifolia',
    kind: 'Epífita',
    build: g => {
      trunkTo(g, [-0.4, 0, 0], [0.4, 0.05, 0], 0.05, 0.045, 0x6a5a48);
      epiPatito(g, [-0.05, 0.05, 0], 3.2);
    }
  },
  {
    id: 'helechoepi',
    name: 'Helecho de los árboles',
    sci: 'Pleopeltis pleopeltifolia',
    kind: 'Epífita',
    build: g => {
      trunkTo(g, [-0.4, 0, 0], [0.4, 0.05, 0], 0.05, 0.045, 0x6a5a48);
      epiHelecho(g, [0, 0.06, 0], 0, 1.8);
    }
  },
  {
    id: 'junco',
    name: 'Junco',
    sci: 'Schoenoplectus californicus',
    kind: 'Herbácea',
    build: g => {
      const m = M(0x4a7a3a, 0.8);
      for (let i = 0; i < 26; i++) {
        const a = PRND() * 6.28,
          r = PRND() * 0.25,
          h = 1.2 + PRND() * 0.8;
        const s = part(CYL, m, Math.cos(a) * r, h / 2, Math.sin(a) * r, 0.012, h, 0.012, g);
        s.rotation.set((PRND() - 0.5) * 0.15, 0, (PRND() - 0.5) * 0.15);
        part(SPH, M(0x7a5a30, 0.8), Math.cos(a) * r, h - 0.05, Math.sin(a) * r, 0.02, 0.04, 0.02, g);
      }
    }
  },
  {
    id: 'totora',
    name: 'Totora',
    sci: 'Typha domingensis',
    kind: 'Herbácea',
    build: g => {
      const m = M(0x6a8a4a, 0.8, {side: THREE.DoubleSide});
      for (let i = 0; i < 14; i++) {
        const a = PRND() * 6.28,
          h = 1.4 + PRND() * 0.6,
          l = part(BOX, m, Math.cos(a) * 0.1, h / 2, Math.sin(a) * 0.1, 0.04, h, 0.005, g);
        l.rotation.set((PRND() - 0.5) * 0.2, a, (PRND() - 0.5) * 0.2);
      }
      for (let i = 0; i < 3; i++) {
        const x = (i - 1) * 0.12;
        trunkTo(g, [x, 0, 0], [x, 1.9, 0], 0.008, 0.006, 0x6a8a4a);
        part(CYL, M(0x5a3a1e, 0.9), x, 1.6, 0, 0.03, 0.22, 0.03, g);
      }
    }
  },
  {
    id: 'camalote',
    name: 'Camalote',
    sci: 'Pontederia crassipes',
    kind: 'Acuática',
    build: g => {
      const lm = M(0x3a8a3a, 0.6, {side: THREE.DoubleSide});
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * 6.28;
        trunkTo(g, [0, 0, 0], [Math.cos(a) * 0.12, 0.18, Math.sin(a) * 0.12], 0.03, 0.02, 0x5a9a4a);
        const l = part(SPH, lm, Math.cos(a) * 0.16, 0.22, Math.sin(a) * 0.16, 0.09, 0.01, 0.08, g);
        l.rotation.set(Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6);
      }
      trunkTo(g, [0, 0.1, 0], [0, 0.45, 0], 0.012, 0.01, 0x5a9a4a);
      for (let k = 0; k < 6; k++)
        part(SPH, M(0xa080d0, 0.5), Math.cos(k) * 0.04, 0.38 + k * 0.025, Math.sin(k) * 0.04, 0.03, 0.02, 0.03, g);
      const wt = new THREE.Mesh(new THREE.CircleGeometry(0.6, 20), M(0x5a8a9a, 0.3, {transparent: true, opacity: 0.5}));
      wt.rotation.x = -Math.PI / 2;
      g.add(wt);
    }
  },
  {
    id: 'caraguata',
    name: 'Caraguatá (banana do mato)',
    sci: 'Bromelia antiacantha',
    kind: 'Herbácea',
    build: g => {
      const m = new THREE.Mesh(bladeGeo(16, 1.1, 0.07, 0.75, 0.45, PRND), M(0x335c24, 0.7));
      m.scale.set(1.6, 1.28, 1.6);
      m.castShadow = true;
      g.add(m);
      for (let i = 0; i < 14; i++) {
        const a = i * 2.4,
          r = 0.04 + (i % 4) * 0.025,
          y = 0.3 + (i % 5) * 0.06;
        part(SPH, M(0xe8b820, 0.5), Math.cos(a) * r * 1.6, y * 1.28, Math.sin(a) * r * 1.6, 0.07, 0.09, 0.07, g);
      }
      trunkTo(g, [0, 0, 0], [0, 0.38, 0], 0.04, 0.03, 0x6a8a3a);
    }
  },
  {
    id: 'envira',
    name: 'Envira',
    sci: 'Daphnopsis racemosa',
    kind: 'Arbusto',
    build: g => {
      for (let i = 0; i < 6; i++) {
        const a = i;
        trunkTo(g, [0, 0, 0], [Math.cos(a) * 0.4, 0.6, Math.sin(a) * 0.4], 0.03, 0.02, 0x6a5a48);
      }
      crown(g, 0, 0.8, 0, 0.55, 0x3a5a2e, 12, 0.6);
      dots(g, 0, 0.85, 0, 0.55, 0xe8e0a0, 20, 0.022);
    }
  },
  {
    id: 'chachi',
    name: 'Chachí (helecho arborescente)',
    sci: 'Dicksonia sellowiana',
    kind: 'Helecho',
    build: g => {
      trunkTo(g, [0, 0, 0], [0, 2, 0], 0.18, 0.16, 0x4a3424);
      for (let k = 0; k < 12; k++)
        part(SPH, M(0x5a3e28, 0.95), (PRND() - 0.5) * 0.1, 0.3 + k * 0.14, (PRND() - 0.5) * 0.1, 0.2, 0.06, 0.2, g);
      for (let i = 0; i < 12; i++) frond(g, [0, 2.05, 0], (i / 12) * 6.28, 1.8, 0x4a8a3a, 1.0, 0.5);
    }
  },
  {
    id: 'laurel',
    name: 'Laurel',
    sci: 'Ocotea acutifolia',
    kind: 'Árbol',
    build: g => {
      trunkTo(g, [0, 0, 0], [0, 3.2, 0], 0.22, 0.14, 0x6a5a48);
      for (let i = 0; i < 4; i++) {
        const a = i * 1.6;
        trunkTo(g, [0, 2.4, 0], [Math.cos(a) * 0.8, 3.6, Math.sin(a) * 0.8], 0.08, 0.05, 0x6a5a48);
      }
      crown(g, 0, 4.3, 0, 1.5, 0x5a8a4a, 12, 1.35);
    }
  },
  {
    id: 'unagato',
    name: 'Uña de gato',
    sci: 'Dolichandra unguis-cati',
    kind: 'Enredadera',
    build: g => {
      part(BOX, M(0x8a8478, 0.95), 0, 0.8, 0.1, 1.4, 1.6, 0.2, g);
      const lm = M(0x3a7a3a, 0.75, {side: THREE.DoubleSide});
      for (let i = 0; i < 26; i++) {
        const x = (PRND() - 0.5) * 1.2,
          y = 0.1 + PRND() * 1.4;
        const lf = part(BOX, lm, x, y, -0.01, 0.09, 0.05, 0.005, g);
        lf.rotation.z = PRND() * 3;
      }
      for (let i = 0; i < 10; i++) {
        const x = (PRND() - 0.5) * 1.1,
          y = 0.3 + PRND() * 1.2;
        const c = part(CONE, M(0xf0c020, 0.5), x, y, -0.04, 0.035, 0.09, 0.035, g);
        c.rotation.x = -1.3;
      }
    }
  },
  {
    id: 'helecho',
    name: 'Calaguala',
    sci: 'Rumohra adiantiformis',
    kind: 'Helecho',
    build: g => {
      for (let i = 0; i < 9; i++) frond(g, [0, 0.02, 0], (i / 9) * 6.28 + PRND() * 0.3, 0.7, 0x2f6a2a, 0.7, 0.24);
    }
  },
  {
    id: 'helechosierra',
    name: 'Helecho de la sierra',
    sci: 'Polypodium lepidopteris',
    kind: 'Helecho',
    build: g => {
      part(SPH, M(0x8a8478, 0.95, {flatShading: true}), 0, 0.12, -0.15, 0.35, 0.22, 0.25, g);
      for (let i = 0; i < 8; i++) frond(g, [0, 0.04, 0.05], (i / 8) * 3.14 - 0.2, 0.5, 0x9aa494, 0.8, 0.16);
    }
  },
  {
    id: 'culantrillo',
    name: 'Culantrillo',
    sci: 'Adiantum raddianum',
    kind: 'Helecho',
    build: g => {
      const m = M(0x5a9a4a, 0.7, {side: THREE.DoubleSide});
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * 6.28;
        let p = [0, 0, 0];
        for (let k = 1; k <= 5; k++) {
          const t = k / 5,
            q = [Math.cos(a) * 0.35 * t, 0.35 * t - 0.2 * t * t, Math.sin(a) * 0.35 * t];
          trunkTo(g, p, q, 0.004, 0.004, 0x2a1a10);
          for (const sd of [-1, 1])
            part(
              SPH,
              m,
              q[0] + Math.cos(a + sd * 1.57) * 0.04,
              q[1],
              q[2] + Math.sin(a + sd * 1.57) * 0.04,
              0.025,
              0.006,
              0.025,
              g
            );
          p = q;
        }
      }
    }
  },
  {
    id: 'llanten',
    name: 'Llantén',
    sci: 'Plantago tomentosa',
    kind: 'Herbácea',
    build: g => {
      const m = M(0x6a9a4a, 0.75, {side: THREE.DoubleSide});
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * 6.28;
        const l = part(SPH, m, Math.cos(a) * 0.1, 0.02, Math.sin(a) * 0.1, 0.05, 0.008, 0.11, g);
        l.rotation.y = -a + Math.PI / 2;
      }
      for (let i = 0; i < 3; i++) {
        const x = (i - 1) * 0.04;
        trunkTo(g, [x, 0, 0], [x, 0.3, 0], 0.004, 0.004, 0x6a8a4a);
        part(CYL, M(0x7a8a5a, 0.8), x, 0.28, 0, 0.012, 0.1, 0.012, g);
      }
    }
  },
  {
    id: 'musgo',
    name: 'Musgo',
    sci: '?',
    kind: 'Musgo',
    unk: 1,
    build: g => {
      part(SPH, M(0x8a8478, 0.95, {flatShading: true}), 0, 0.2, 0, 0.5, 0.3, 0.45, g);
      for (let i = 0; i < 30; i++) {
        const a = PRND() * 6.28,
          e = PRND() * 1.2;
        part(
          SPH,
          M(i % 2 ? 0x4a7a2a : 0x5a8a32, 0.95),
          Math.cos(a) * Math.cos(e) * 0.48,
          0.2 + Math.sin(e) * 0.28,
          Math.sin(a) * Math.cos(e) * 0.43,
          0.08,
          0.03,
          0.08,
          g
        );
      }
    }
  },
  {
    id: 'orejapalo',
    name: 'Oreja de palo (hongo)',
    sci: 'Pycnoporus sanguineus',
    kind: 'Hongo',
    build: g => {
      const lg = part(CYL, M(0x6a5240, 0.95), 0, 0.12, 0, 0.12, 1.0, 0.12, g);
      lg.rotation.z = Math.PI / 2;
      for (let i = 0; i < 9; i++) {
        const x = -0.4 + i * 0.1,
          y = 0.14 + (i % 3) * 0.05,
          b = part(SPH, M(0xe8541e, 0.6), x, y, 0.11, 0.07, 0.012, 0.06, g);
        b.rotation.x = 0.2;
      }
    }
  },
  {
    id: 'paja',
    name: 'Paja estrelladora',
    sci: 'Saccharum angustifolium',
    kind: 'Herbácea',
    build: g => {
      const C = [0xc8a050, 0xd88838, 0x9a8a50];
      for (let i = 0; i < 36; i++) {
        const a = PRND() * 6.28,
          h = 0.7 + PRND() * 0.5,
          m = M(C[i % 3], 0.85, {side: THREE.DoubleSide});
        const lf = new THREE.Group();
        lf.position.set(Math.cos(a) * 0.12, 0, Math.sin(a) * 0.12);
        lf.rotation.y = -a;
        g.add(lf);
        const b1 = part(BOX, m, 0, h * 0.35, 0, 0.02, h * 0.7, 0.004, lf);
        b1.rotation.z = -0.25;
        const b2 = part(BOX, m, 0.18, h * 0.62, 0, 0.02, h * 0.4, 0.004, lf);
        b2.rotation.z = -1.2;
      }
      for (let i = 0; i < 5; i++) {
        const a = i * 1.25,
          x = Math.cos(a) * 0.1,
          z = Math.sin(a) * 0.1;
        trunkTo(g, [x, 0, z], [x * 1.6, 1.9, z * 1.6], 0.006, 0.004, 0xb09a60);
        part(SPH, M(0xe8dcc0, 0.8), x * 1.6, 1.95, z * 1.6, 0.05, 0.18, 0.05, g);
      }
    }
  },
  {
    id: 'pajabrava',
    name: 'Cola de zorro',
    sci: 'Cortaderia selloana',
    kind: 'Herbácea',
    build: g => {
      const m = M(0x7a8a5a, 0.8, {side: THREE.DoubleSide});
      for (let i = 0; i < 70; i++) {
        const a = PRND() * 6.28,
          r = PRND() * 0.3,
          h = 1.3 + PRND() * 0.5;
        let p = [Math.cos(a) * r, 0, Math.sin(a) * r];
        for (let k = 1; k <= 4; k++) {
          const t = k / 4,
            q = [Math.cos(a) * (r + h * 0.5 * t), h * (t - 0.35 * t * t), Math.sin(a) * (r + h * 0.5 * t)];
          part(BOX, m, (p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2, 0.025, h / 4, 0.004, g).rotation.set(
            Math.sin(a) * (0.3 + t * 0.6),
            a,
            -Math.cos(a) * (0.3 + t * 0.6)
          );
          p = q;
        }
      }
      for (let i = 0; i < 10; i++) {
        const a = i * 0.63,
          x = Math.cos(a) * 0.15,
          z = Math.sin(a) * 0.15;
        trunkTo(g, [x, 0, z], [x * 1.4, 2.3, z * 1.4], 0.008, 0.006, 0xb0a070);
        const p = part(SPH, M(0xeae4d4, 0.85), x * 1.4, 2.25, z * 1.4, 0.08, 0.42, 0.08, g);
      }
    }
  },
  {
    id: 'florpast',
    name: 'Bibí azul',
    sci: 'Herbertia lahue',
    kind: 'Herbácea',
    build: g => {
      for (let i = 0; i < 9; i++) {
        const x = (PRND() - 0.5) * 0.5,
          z = (PRND() - 0.5) * 0.5,
          h = 0.18 + PRND() * 0.12;
        trunkTo(g, [x, 0, z], [x, h, z], 0.004, 0.004, 0x5a8a3a);
        for (let k = 0; k < 6; k++)
          part(
            SPH,
            M(0x5a6ad8, 0.5),
            x + Math.cos(k * 1.05) * 0.02,
            h,
            z + Math.sin(k * 1.05) * 0.02,
            0.018,
            0.005,
            0.018,
            g
          );
        part(SPH, M(0xe8c020, 0.5), x, h + 0.005, z, 0.008, 0.008, 0.008, g);
      }
    }
  },
  {
    id: 'floramarilla',
    name: 'Bibí amarillo',
    sci: 'Cypella herbertii',
    kind: 'Herbácea',
    build: g => {
      for (let i = 0; i < 9; i++) {
        const x = (PRND() - 0.5) * 0.5,
          z = (PRND() - 0.5) * 0.5,
          h = 0.15 + PRND() * 0.12;
        trunkTo(g, [x, 0, z], [x, h, z], 0.004, 0.004, 0x5a8a3a);
        for (let k = 0; k < 6; k++)
          part(
            SPH,
            M(0xf0c820, 0.5),
            x + Math.cos(k * 1.05) * 0.02,
            h,
            z + Math.sin(k * 1.05) * 0.02,
            0.018,
            0.005,
            0.018,
            g
          );
      }
    }
  },
  {
    id: 'azucena',
    name: 'Azucenita roja',
    sci: 'Rhodophiala bifida',
    kind: 'Herbácea',
    build: g => {
      const lm = M(0x5a8a3a, 0.8, {side: THREE.DoubleSide});
      for (let i = 0; i < 5; i++) {
        const a = i * 1.2,
          l = part(BOX, lm, Math.cos(a) * 0.03, 0.1, Math.sin(a) * 0.03, 0.01, 0.2, 0.004, g);
        l.rotation.set(Math.sin(a) * 0.4, a, -Math.cos(a) * 0.4);
      }
      trunkTo(g, [0, 0, 0], [0, 0.34, 0], 0.006, 0.006, 0x5a8a3a);
      for (let f = 0; f < 3; f++) {
        const fa = f * 2.1,
          fg = new THREE.Group();
        fg.position.set(Math.cos(fa) * 0.04, 0.34, Math.sin(fa) * 0.04);
        fg.rotation.set(Math.sin(fa) * 0.7, 0, -Math.cos(fa) * 0.7);
        g.add(fg);
        for (let k = 0; k < 6; k++) {
          const p = part(
            SPH,
            M(0xc8201e, 0.5),
            Math.cos(k * 1.05) * 0.022,
            0.04,
            Math.sin(k * 1.05) * 0.022,
            0.012,
            0.04,
            0.009,
            fg
          );
          p.rotation.set(Math.sin(k * 1.05) * 0.5, 0, -Math.cos(k * 1.05) * 0.5);
        }
      }
    }
  },
  {
    id: 'pastomanantial',
    name: 'Pastos del manantial',
    sci: '?',
    kind: 'Herbácea',
    unk: 1,
    build: g => {
      const m = M(0x6aa04a, 0.8);
      for (let i = 0; i < 26; i++) {
        const a = PRND() * 6.28,
          h = 0.25 + PRND() * 0.25,
          l = part(BOX, m, Math.cos(a) * 0.12, h / 2, Math.sin(a) * 0.12, 0.012, h, 0.003, g);
        l.rotation.set(Math.sin(a) * 0.3, a, -Math.cos(a) * 0.3);
      }
    }
  },
  {
    id: 'sumergida',
    name: 'Cabomba',
    sci: 'Cabomba caroliniana',
    kind: 'Acuática',
    build: g => {
      const m = M(0x4a9a4a, 0.7, {side: THREE.DoubleSide});
      for (let i = 0; i < 8; i++) {
        const x = (PRND() - 0.5) * 0.4,
          z = (PRND() - 0.5) * 0.4;
        let p = [x, 0, z];
        for (let k = 1; k < 8; k++) {
          const q = [x + Math.sin(k * 0.7 + i) * 0.04, k * 0.11, z];
          trunkTo(g, p, q, 0.006, 0.006, 0x4a8a3a);
          for (let r = 0; r < 6; r++) {
            const a = r * 1.05;
            const f = part(BOX, m, q[0] + Math.cos(a) * 0.035, q[1], q[2] + Math.sin(a) * 0.035, 0.07, 0.004, 0.006, g);
            f.rotation.y = -a;
          }
          p = q;
        }
      }
      const wt = new THREE.Mesh(
        new THREE.CircleGeometry(0.5, 20),
        M(0x5a8a9a, 0.3, {transparent: true, opacity: 0.35})
      );
      wt.rotation.x = -Math.PI / 2;
      wt.position.y = 0.85;
      g.add(wt);
    }
  },
  {
    id: 'elodea',
    name: 'Elodea',
    sci: 'Egeria densa',
    kind: 'Acuática',
    build: g => {
      const m = M(0x3a8a3a, 0.7, {side: THREE.DoubleSide});
      for (let i = 0; i < 8; i++) {
        const x = (PRND() - 0.5) * 0.4,
          z = (PRND() - 0.5) * 0.4;
        let p = [x, 0, z];
        for (let k = 1; k < 9; k++) {
          const q = [x + Math.sin(k * 0.5 + i) * 0.05, k * 0.1, z];
          trunkTo(g, p, q, 0.008, 0.008, 0x3a7a3a);
          for (let r = 0; r < 4; r++) {
            const a = r * 1.57 + k;
            const f = part(SPH, m, q[0] + Math.cos(a) * 0.02, q[1], q[2] + Math.sin(a) * 0.02, 0.025, 0.005, 0.01, g);
            f.rotation.y = -a;
          }
          p = q;
        }
      }
      const wt = new THREE.Mesh(
        new THREE.CircleGeometry(0.5, 20),
        M(0x5a8a9a, 0.3, {transparent: true, opacity: 0.35})
      );
      wt.rotation.x = -Math.PI / 2;
      wt.position.y = 0.95;
      g.add(wt);
    }
  }
];
const BUILDH = {
  vasija: g => {
    const pr = [
      [0, 0],
      [0.12, 0],
      [0.2, 0.08],
      [0.23, 0.2],
      [0.2, 0.32],
      [0.13, 0.38],
      [0.14, 0.42],
      [0, 0.42]
    ].map(q => new THREE.Vector2(q[0], q[1]));
    const m = new THREE.Mesh(new THREE.LatheGeometry(pr, 24), M(0x9a5a34, 0.85, {side: THREE.DoubleSide}));
    g.add(m);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * 6.28;
      const z = part(
        BOX,
        M(0x3a2010, 0.8),
        Math.cos(a) * 0.226,
        0.22 + (i % 2 ? 0.03 : -0.03),
        Math.sin(a) * 0.226,
        0.07,
        0.012,
        0.006,
        g
      );
      z.rotation.set(0, -a + Math.PI / 2, i % 2 ? 0.6 : -0.6);
    }
  },
  campana: g => {
    const pr = [
      [0, 0],
      [0.16, 0],
      [0.15, 0.05],
      [0.11, 0.18],
      [0.08, 0.3],
      [0.06, 0.36],
      [0.03, 0.4],
      [0, 0.41]
    ].map(q => new THREE.Vector2(q[0], q[1]));
    g.add(new THREE.Mesh(new THREE.LatheGeometry(pr, 20), M(0xa8643a, 0.85, {side: THREE.DoubleSide})));
    for (const sd of [-1, 1]) {
      const e = part(new THREE.TorusGeometry(0.04, 0.012, 6, 10), M(0xa8643a, 0.85), sd * 0.07, 0.33, 0, 1, 1, 1, g);
      e.rotation.y = Math.PI / 2;
    }
  },
  zoopaloma: g => {
    const st = M(0x7c7b72, 0.45),
      hole = M(0x2a2620, 1);
    part(SPH, st, 0, 0.09, 0, 0.11, 0.09, 0.16, g);
    part(SPH, st, 0, 0.17, -0.14, 0.06, 0.06, 0.06, g);
    part(CONE, st, 0, 0.17, -0.21, 0.015, 0.05, 0.015, g).rotation.x = -Math.PI / 2;
    part(SPH, st, 0, 0.1, 0.17, 0.08, 0.025, 0.07, g);
    part(SPH, hole, 0, 0.175, 0, 0.055, 0.012, 0.07, g);
  },
  zoopajaro: g => {
    const st = M(0x7c7b72, 0.45),
      hole = M(0x2a2620, 1);
    part(SPH, st, 0, 0.08, 0, 0.09, 0.08, 0.14, g);
    part(SPH, st, 0, 0.16, -0.13, 0.05, 0.05, 0.05, g);
    part(CONE, st, 0, 0.16, -0.21, 0.012, 0.09, 0.012, g).rotation.x = -Math.PI / 2;
    part(BOX, st, 0, 0.1, 0.17, 0.03, 0.02, 0.1, g);
    part(SPH, hole, 0, 0.155, 0, 0.045, 0.01, 0.06, g);
  },
  zoolobo: g => {
    const st = M(0x7c7b72, 0.45),
      hole = M(0x2a2620, 1);
    part(SPH, st, 0, 0.07, 0, 0.09, 0.07, 0.24, g);
    part(SPH, st, 0, 0.11, -0.24, 0.06, 0.05, 0.06, g);
    for (const sd of [-1, 1]) {
      const fl = part(SPH, st, sd * 0.1, 0.03, -0.08, 0.07, 0.015, 0.04, g);
      fl.rotation.y = sd * 0.4;
    }
    part(SPH, st, 0, 0.04, 0.26, 0.08, 0.015, 0.04, g);
    part(SPH, hole, 0, 0.135, 0, 0.05, 0.012, 0.08, g);
  },
  zootiburon: g => {
    const st = M(0x7c7b72, 0.45),
      hole = M(0x2a2620, 1);
    part(SPH, st, 0, 0.07, 0, 0.07, 0.07, 0.26, g);
    part(CONE, st, 0, 0.16, 0, 0.035, 0.12, 0.06, g);
    const tl = part(CONE, st, 0, 0.08, 0.3, 0.05, 0.13, 0.02, g);
    tl.rotation.x = Math.PI / 2;
    for (const sd of [-1, 1]) {
      const p = part(SPH, st, sd * 0.08, 0.03, -0.05, 0.06, 0.012, 0.035, g);
      p.rotation.y = sd * 0.5;
    }
    part(SPH, hole, 0, 0.14, -0.05, 0.04, 0.01, 0.07, g);
  },
  remo: g => {
    const wd = M(0x8a6a44, 0.8);
    part(CYL, wd, 0, 0.75, 0, 0.025, 1.5, 0.025, g);
    part(SPH, wd, 0, 1.62, 0, 0.09, 0.32, 0.025, g);
    part(CYL, wd, 0, 0.02, 0, 0.05, 0.08, 0.03, g);
  },
  boleadoras: g => {
    const st = M(0x6a665c, 0.5, {flatShading: true}),
      cu = M(0x8a6a44, 0.9);
    const P = [
      [0, 0.06, 0],
      [0.35, 0.06, 0.12],
      [0.15, 0.06, -0.32]
    ];
    P.forEach(p => {
      part(SPH, st, p[0], p[1], p[2], 0.06, 0.06, 0.06, g);
      const gr = new THREE.Mesh(new THREE.TorusGeometry(0.061, 0.006, 4, 16), M(0x2a2620, 0.9));
      gr.position.set(p[0], p[1], p[2]);
      gr.rotation.x = Math.PI / 2;
      g.add(gr);
      RODM(p, [0.17, 0.02, -0.05], 0.006, 0.006, cu, g);
    });
  },
  punta: g => {
    const sh = new THREE.Shape();
    sh.moveTo(0, 0.22);
    sh.lineTo(0.06, 0.05);
    sh.lineTo(0.035, -0.02);
    sh.lineTo(0.05, -0.07);
    sh.lineTo(0, -0.05);
    sh.lineTo(-0.05, -0.07);
    sh.lineTo(-0.035, -0.02);
    sh.lineTo(-0.06, 0.05);
    sh.lineTo(0, 0.22);
    const geo = new THREE.ExtrudeGeometry(sh, {
      depth: 0.012,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.008,
      bevelSegments: 1
    });
    const m = new THREE.Mesh(geo, M(0xb8a888, 0.5, {flatShading: true}));
    m.rotation.x = -Math.PI / 2 + 0.3;
    m.position.y = 0.03;
    g.add(m);
  },
  mortero: g => {
    const st = M(0x7a766c, 0.6, {flatShading: true});
    const pr = [
      [0, 0],
      [0.24, 0],
      [0.28, 0.08],
      [0.26, 0.16],
      [0.2, 0.17],
      [0.14, 0.08],
      [0, 0.06]
    ].map(q => new THREE.Vector2(q[0], q[1]));
    g.add(new THREE.Mesh(new THREE.LatheGeometry(pr, 14), st));
    const mn = part(CYL, st, 0.08, 0.18, 0, 0.035, 0.24, 0.035, g);
    mn.rotation.z = 0.9;
  }
};
const BUILDZ = {
  gliptodonte: g => {
    const sh = M(0x9a8466, 0.85, {flatShading: true}),
      dk = M(0x6a5640, 0.9),
      soil = M(0x7a6a4e, 1);
    part(CYL, soil, 0, 0.03, 0, 1.0, 0.06, 0.8, g);
    const d = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 1.1, 0, Math.PI * 0.42), sh);
    d.scale.set(0.85, 0.45, 0.7);
    d.rotation.y = -0.5;
    d.position.y = 0.02;
    g.add(d);
    for (let i = 0; i < 46; i++) {
      const a = -0.5 + ((i % 9) / 9) * Math.PI * 1.1,
        e = (Math.floor(i / 9) / 5) * 1.2 + 0.1,
        x = Math.cos(a) * Math.cos(e) * 0.86,
        z = -Math.sin(a) * Math.cos(e) * 0.71,
        y = 0.02 + Math.sin(e) * 0.46;
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.015, 6), dk);
      h.position.set(x, y, z);
      h.lookAt(x * 2, y * 2, z * 2);
      h.rotateX(Math.PI / 2);
      g.add(h);
    }
    for (let k = 0; k < 5; k++)
      part(SPH, M(0x8a7a5a, 0.9, {flatShading: true}), 0.6 + k * 0.1, 0.05, 0.4 - k * 0.05, 0.07, 0.04, 0.06, g);
  },
  megaterio: g => {
    const b = M(0xe0d4b8, 0.7, {flatShading: true});
    part(CYL, b, 0, 0.08, 0, 0.11, 1.0, 0.11, g).rotation.z = Math.PI / 2;
    part(SPH, b, -0.55, 0.1, 0, 0.2, 0.16, 0.16, g);
    part(SPH, b, -0.62, 0.18, 0.06, 0.11, 0.1, 0.1, g);
    part(SPH, b, 0.52, 0.1, -0.06, 0.16, 0.13, 0.15, g);
    part(SPH, b, 0.52, 0.1, 0.09, 0.14, 0.12, 0.13, g);
    for (let k = 0; k < 3; k++) part(SPH, M(0xc8b896, 0.8), -0.2 + k * 0.2, 0.15, 0.06, 0.03, 0.02, 0.03, g);
  },
  smilodon: g => {
    const b = M(0xe8dcc0, 0.65, {flatShading: true}),
      dk = M(0x3a3024, 1);
    part(SPH, b, 0, 0.16, 0, 0.2, 0.15, 0.3, g);
    part(SPH, b, 0, 0.14, -0.26, 0.14, 0.1, 0.12, g);
    for (const sd of [-1, 1]) {
      part(SPH, dk, sd * 0.1, 0.2, -0.16, 0.05, 0.05, 0.04, g);
      const zy = part(SPH, b, sd * 0.17, 0.12, -0.08, 0.04, 0.05, 0.16, g);
      const t = part(CONE, M(0xf6efe0, 0.4), sd * 0.06, -0.02, -0.3, 0.022, 0.24, 0.022, g);
      t.rotation.x = Math.PI + 0.12;
    }
    part(SPH, dk, 0, 0.12, -0.36, 0.04, 0.03, 0.02, g);
    part(BOX, b, 0, 0.08, -0.06, 0.18, 0.03, 0.22, g);
  },
  mesosaurio: g => {
    const st = M(0x8a8478, 0.9, {flatShading: true}),
      bn = M(0x3a3430, 0.8);
    part(BOX, st, 0, 0.04, 0, 1.3, 0.08, 0.6, g);
    let p = [-0.5, 0.085, 0];
    for (let i = 1; i <= 18; i++) {
      const t = i / 18,
        q = [-0.5 + t * 1.05, 0.085, Math.sin(t * 5) * 0.06];
      RODM(p, q, 0.012, 0.012, bn, g);
      if (i > 3 && i < 12)
        for (const sd of [-1, 1]) {
          const r = [q[0], 0.085, q[2] + sd * 0.07];
          RODM(q, r, 0.004, 0.003, bn, g);
        }
      p = q;
    }
    RODM([-0.5, 0.085, 0], [-0.62, 0.085, 0.01], 0.02, 0.006, bn, g);
    for (const [x, sd] of [
      [-0.32, 1],
      [-0.32, -1],
      [0.12, 1],
      [0.12, -1]
    ]) {
      RODM([x, 0.085, 0], [x - 0.05, 0.085, sd * 0.12], 0.008, 0.006, bn, g);
      RODM([x - 0.05, 0.085, sd * 0.12], [x - 0.02, 0.085, sd * 0.17], 0.006, 0.004, bn, g);
    }
  },
  osteodermos: g => {
    const m = M(0x9a8466, 0.85, {flatShading: true});
    for (let i = 0; i < 7; i++) {
      const a = (i / 6) * 6.28,
        r = i ? 0.16 : 0;
      const h = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.03, 6), m);
      h.position.set(Math.cos(a) * r, 0.015, Math.sin(a) * r);
      g.add(h);
      for (let k = 0; k < 6; k++)
        part(
          SPH,
          M(0x6a5640, 0.9),
          h.position.x + Math.cos(k) * 0.045,
          0.032,
          h.position.z + Math.sin(k) * 0.045,
          0.012,
          0.006,
          0.012,
          g
        );
    }
  },
  garra: g => {
    const m = M(0xd8ccb0, 0.6, {flatShading: true});
    let p = [0, 0, 0];
    for (let i = 1; i <= 6; i++) {
      const q = [0, Math.sin(i * 0.35) * 0.3, -i * 0.08];
      RODM(p, q, 0.07 - i * 0.009, 0.065 - i * 0.009, m, g);
      p = q;
    }
    part(CONE, m, p[0], p[1], p[2] - 0.05, 0.015, 0.12, 0.015, g).rotation.x = -1.2;
  }
};
const ZOO = [
  [
    'gliptodonte',
    'Caparazón de gliptodonte',
    'Glyptodon',
    'Fósil',
    'Parte del caparazón de un gliptodonte, el pariente gigante de la mulita, del tamaño de un auto chico. Está hecho de placas soldadas entre sí. Vivió en Uruguay hasta hace unos 10.000 años.',
    'caparazón gliptodonte fósil'
  ],
  [
    'megaterio',
    'Fémur de megaterio',
    'Megatherium americanum',
    'Fósil',
    'El hueso del muslo de un perezoso gigante que caminaba por el suelo y se paraba en dos patas para comer hojas. Es más grande y grueso que el de un elefante.',
    'Megatherium fémur fósil'
  ],
  [
    'smilodon',
    'Cráneo de dientes de sable',
    'Smilodon populator',
    'Fósil',
    'El cráneo de un felino enorme con colmillos de más de 20 cm. Cazaba a los grandes herbívoros de la época.',
    'Smilodon populator cráneo'
  ],
  [
    'mesosaurio',
    'Laja con mesosaurio',
    'Mesosaurus tenuidens',
    'Fósil',
    'Una piedra con el esqueleto de un reptil chiquito que nadaba en un mar interior hace unos 280 millones de años. Aparece en Uruguay, en Brasil y en África: una de las pruebas de que los continentes estuvieron juntos.',
    'Mesosaurus fósil'
  ],
  [
    'osteodermos',
    'Placas de caparazón',
    'Osteodermos de gliptodonte',
    'Fósil',
    'Pedacitos sueltos del caparazón de un gliptodonte. Son los fósiles que más aparecen en las barrancas de los arroyos.',
    'osteodermo gliptodonte'
  ],
  [
    'garra',
    'Garra de perezoso gigante',
    'Garra fósil',
    'Fósil',
    'Una garra curva de perezoso gigante. Las usaba para arrancar ramas y defenderse.',
    'garra perezoso gigante fósil'
  ]
];
const HAB = [
  ['vasija', 'Vasija con zigzags', 'Cerámica de los primeros habitantes', 'cerámica indígena Uruguay'],
  ['campana', 'Campana de cerámica', 'Cerámica chaná', 'campana cerámica chaná'],
  ['zoopaloma', 'Zoolito: paloma', 'Escultura de piedra', 'zoolito'],
  ['zoopajaro', 'Zoolito: pájaro', 'Escultura de piedra', 'zoolito Uruguay'],
  ['zoolobo', 'Zoolito: lobo marino', 'Escultura de piedra', 'zoolito lobo marino'],
  ['zootiburon', 'Zoolito: tiburón', 'Escultura de piedra', 'zoolito'],
  ['remo', 'Remo de canoa', 'Madera tallada', 'remo canoa indígena'],
  ['boleadoras', 'Boleadoras (propuesta)', 'Piedras con surco y tientos', 'boleadoras'],
  ['punta', 'Punta cola de pescado (propuesta)', 'Punta de proyectil de piedra', 'fishtail point'],
  ['mortero', 'Mortero de piedra (propuesta)', 'Para moler semillas', 'mortero de piedra indígena']
];
function galItems() {
  const L = [];
  for (const sp of SPECIES)
    L.push({
      k: 'b',
      grp: sp.grp,
      id: sp.id,
      name: sp.name,
      sci: sp.sci,
      build: g => {
        (BUILDG[sp.id] || BUILD[sp.id])(g, []);
        addEyes(g, sp.id);
      }
    });
  for (const f of FISH)
    if (BUILDF[f.id]) L.push({k: 'f', id: f.id, name: f.name, sci: f.sci, build: g => BUILDF[f.id](g)});
  const MQ = {hidra: 'Hydra vulgaris', copepodo: 'Copepoda', ameba: 'Amoeba proteus'},
    MC = {fitolito: 'phytolith maize', almidon: 'starch grains microscope'};
  const INW = (window.PL_INW = new Set(
    ['espinillo'].concat([
      'ombu',
      'ceibo',
      'coronilla',
      'tala',
      'arrayan',
      'canelon',
      'espinillo',
      'butia',
      'pindo',
      'mburucuya',
      'caraguatafalso',
      'clavel',
      'junco',
      'caraguata',
      'envira',
      'chachi',
      'laurel',
      'unagato',
      'helecho',
      'musgo',
      'paja',
      'florpast',
      'pastomanantial',
      'sumergida',
      'elodea',
      'helechosierra',
      'barba',
      'patito',
      'helechoepi',
      'higueron'
    ])
  ));
  for (const p of PLANTS)
    L.push({
      k: 'p',
      id: p.id,
      name: p.name,
      sci: p.sci,
      q: p.q,
      unk: p.unk,
      kind: p.kind + (INW.has(p.id) ? ' · en el juego' : ' · propuesta'),
      build: g => p.build(g)
    });
  if (window.ROCKART) {
    const R = ROCKART;
    for (const sp of SPECIES) {
      const d = R.SP[sp.id];
      if (d)
        L.push({
          k: 'h',
          id: 'pint-' + sp.id,
          name: 'Pintura: ' + sp.name,
          sci: 'Pintura de la cueva',
          kind: 'Pintura',
          unk: 1,
          art: 1,
          bg: 'piedra',
          draw: (x, o, t) => {
            x.save();
            x.translate(-60, -55);
            R.P(d[0], d[1])(x, 120, 100);
            x.restore();
          },
          r: 40
        });
    }
    for (const k of Object.keys(R.MT))
      if (k !== '_all' && !k.startsWith('sp_') && typeof R.MT[k] === 'function')
        L.push({
          k: 'h',
          id: 'mot-' + k,
          name: 'Pintura: ' + k.charAt(0).toUpperCase() + k.slice(1).replace(/_/g, ' '),
          sci: 'Motivo de la cueva',
          kind: 'Pintura',
          unk: 1,
          art: 1,
          bg: 'piedra',
          draw: x => {
            x.save();
            x.translate(-60, -60);
            R.MT[k](x, 120, 120);
            x.restore();
          },
          r: 45
        });
  }
  for (const [id, n, sub, q] of HAB)
    L.push({
      k: 'h',
      id,
      name: n,
      sci: sub,
      kind: /propuesta/.test(n) ? 'Objeto · propuesta' : 'Objeto · en el juego',
      commons: q,
      build: g => BUILDH[id](g)
    });
  for (const [id, n, sci, kind, txt, q] of ZOO)
    L.push({
      k: 'z',
      id,
      name: n,
      sci,
      kind: kind + ' · propuesta',
      commons: q,
      fossil: 1,
      txt,
      build: g => BUILDZ[id](g)
    });
  for (const m of MICRO)
    if (DRAW[m.id])
      L.push({
        k: 'm',
        id: m.id,
        name: m.name,
        sci: m.sci,
        q: MQ[m.id],
        commons: MC[m.id],
        draw: DRAW[m.id],
        r: m.r || 34
      });
  return L;
}
function microThumb(it, W, t) {
  const c = document.createElement('canvas');
  c.width = c.height = W;
  const x = c.getContext('2d');
  const gr = x.createRadialGradient(W / 2, W / 2, W * 0.1, W / 2, W / 2, W * 0.5);
  gr.addColorStop(0, it.bg ? '#c8b49a' : '#f4f2e4');
  gr.addColorStop(1, it.bg ? '#8a7660' : '#c9d2bc');
  x.fillStyle = gr;
  x.fillRect(0, 0, W, W);
  x.save();
  x.translate(W / 2, W / 2);
  const sc = (W * 0.32) / (it.r || 34);
  x.scale(sc, sc);
  try {
    it.draw(x, {a: -0.5, s: 1, ph: 0, x: 0, y: 0, id: it.id}, t || 0);
  } catch (e) {}
  x.restore();
  return c;
}
let GITEMS = [];
const VOTES = (() => {
  try {
    return JSON.parse(localStorage.getItem('sg_votos') || '{}');
  } catch (e) {
    return {};
  }
})();
function saveVotes() {
  try {
    localStorage.setItem('sg_votos', JSON.stringify(VOTES));
  } catch (e) {}
}
function voteUI(d, it) {
  const v = VOTES[it.id] || (VOTES[it.id] = {});
  const box = document.createElement('div');
  box.className = 'vote';
  box.innerHTML =
    '<button data-v="si" title="Va">✅</button><button data-v="no" title="No va">❌</button><button data-v="c" title="Comentario">💬</button>';
  const paint = () => {
    box
      .querySelectorAll('[data-v]')
      .forEach(b => b.classList.toggle('on', b.dataset.v === 'c' ? !!v.c : v.r === b.dataset.v));
    d.classList.toggle('vsi', v.r === 'si');
    d.classList.toggle('vno', v.r === 'no');
  };
  box.addEventListener('click', e => {
    e.stopPropagation();
    const b = e.target.closest('[data-v]');
    if (!b) return;
    if (b.dataset.v === 'c') {
      const t = prompt(
        'Comentario sobre ' + it.name + ' (por ejemplo: en el este es otra especie, o cómo reconocerla):',
        v.c || ''
      );
      if (t !== null) v.c = t.trim();
    } else v.r = v.r === b.dataset.v ? null : b.dataset.v;
    saveVotes();
    paint();
  });
  paint();
  d.appendChild(box);
}
function voteSummary() {
  const nm = (VOTES._name || '').trim(),
    L = GITEMS.filter(x => x.k === 'p'),
    si = [],
    no = [],
    cm = [];
  for (const it of L) {
    const v = VOTES[it.id];
    if (!v) continue;
    if (v.r === 'si') si.push(it.name);
    if (v.r === 'no') no.push(it.name);
    if (v.c) cm.push('· ' + it.name + ': ' + v.c);
  }
  let t = '🌿 Plantas para Safari Gaucho' + (nm ? ' — opinión de ' + nm : '') + '\n\n';
  if (si.length) t += '✅ Van: ' + si.join(', ') + '\n\n';
  if (no.length) t += '❌ No van: ' + no.join(', ') + '\n\n';
  if (cm.length) t += '💬 Comentarios:\n' + cm.join('\n') + '\n\n';
  if ((VOTES._new || '').trim()) t += '➕ Propongo sumar: ' + VOTES._new.trim() + '\n';
  return t;
}
function voteBar(box) {
  const bar = document.createElement('div');
  bar.className = 'vbar';
  bar.innerHTML = `<div class="vcrit"><b>¿Qué plantas van en el juego?</b> Mirá cada una (tocala para verla en 3D con fotos reales) y marcá ✅ si va, ❌ si no va, o 💬 para comentar. Para elegir, pensá si:<ul><li>vive en las sierras y humedales del este de Uruguay;</li><li>se reconoce a simple vista (su forma, su flor, su fruto o su tronco);</li><li>tiene algo para contar (un uso, un bicho que depende de ella, algo curioso);</li><li>no se confunde con otra que ya esté.</li></ul></div><label>Tu nombre <input id="vName" placeholder="(opcional)"></label><label>¿Falta alguna? <input id="vNew" placeholder="nombre común o científico"></label><div class="vsend"><button id="vWa">📲 Mandarle mi opinión a Pablo por WhatsApp</button><button id="vMail">✉️ Por mail</button></div>`;
  box.insertBefore(bar, box.querySelector('.ggrid[data-k="p"]'));
  const n = bar.querySelector('#vName'),
    nw = bar.querySelector('#vNew');
  n.value = VOTES._name || '';
  nw.value = VOTES._new || '';
  n.oninput = () => {
    VOTES._name = n.value;
    saveVotes();
  };
  nw.oninput = () => {
    VOTES._new = nw.value;
    saveVotes();
  };
  bar.querySelector('#vWa').onclick = () => {
    track('plantas/envio', 'Envió opinión de plantas');
    window.open('https://wa.me/59898289414?text=' + encodeURIComponent(voteSummary()), '_blank');
  };
  bar.querySelector('#vMail').onclick = () =>
    window.open(
      'mailto:insightrealitycontact@gmail.com?subject=' +
        encodeURIComponent('Plantas para Safari Gaucho') +
        '&body=' +
        encodeURIComponent(voteSummary())
    );
}
function galTexts(it) {
  const esc = t =>
    String(t || '')
      .replace(/</g, '&lt;')
      .replace(/\{([a-z0-9]+)\|([^}]*)\}/g, (m, id, alt) => {
        const p = PLACES.find(q => q.id === id);
        return alt + (p ? ' ⟨' + p.name + '⟩' : '');
      });
  const row = (lab, t, draft) =>
    t ? `<div class="gtx"><span>${lab}</span><p${draft ? ' class="draft"' : ''}>${esc(t)}</p></div>` : '';
  let h = '';
  if (it.k === 'b') {
    const sp = SPECIES.find(q => q.id === it.id);
    if (sp) {
      h += row('🔎 Pista (antes de encontrarlo)', sp.hint);
      h += row('📖 Ficha (al encontrarlo)', sp.note);
      h += row('➕ Dato extra', sp.more);
      if (typeof SPECIALS !== 'undefined' && SPECIALS[it.id]) h += row('✦ Foto especial', SPECIALS[it.id]);
    }
  } else if (it.k === 'f') {
    const fi = FISH.find(q => q.id === it.id);
    if (fi) {
      h += row('🔎 Pista', fi.hint);
      h += row('📖 Ficha', fi.note);
    }
  } else if (it.k === 'm') {
    const m = MICRO.find(q => q.id === it.id);
    if (m) {
      h += row('📖 Ficha', m.note);
      h += row('🌿 Relación con lo grande', m.macro);
    }
  } else if (it.k === 'p') {
    const n = (typeof PNOTE !== 'undefined' && PNOTE[it.id]) || null;
    h += n
      ? row('📖 Ficha (borrador)', n[0], 1) + row('🔎 Pista (borrador)', n[1], 1)
      : row('✍️ Textos', 'Todavía sin escribir.', 1);
  } else if (it.k === 'z') {
    h += row('📖 Texto (borrador)', it.txt, 1);
    h += row(
      '🔎 Idea de juego (borrador)',
      'Aparecería en las barrancas del arroyo o en la cueva, con un pincel y un martillo de paleontólogo.',
      1
    );
  } else if (it.k === 'h') {
    h += row(
      '📖 Texto (borrador)',
      /^Pintura/.test(it.name)
        ? 'Pintada con pigmento rojo, ocre y blanco en la pared de la cueva del fogón.'
        : /propuesta/.test(it.name)
          ? 'Todavía no está en el juego: aparecería desparramado por el campo.'
          : 'Guardado en el alero detrás de la cascada.',
      1
    );
  }
  return h
    ? `<div class="gtxs"><h4>Textos del juego <small>(contenido a mejorar)</small></h4>${h}${/\{/.test((SPECIES.find(q => q.id === it.id) || {}).hint || '') ? '<p class="gtxn">⟨ ⟩ = nombre del lugar que aparece cuando ya lo descubriste.</p>' : ''}</div>`
    : '';
}
function galLinks(it) {
  const sci = (it.sci || '')
    .replace(/\s+sp\.?$/, '')
    .replace(/\s*\(.*\)$/, '')
    .trim();
  const bin = !it.unk && !it.fossil && /^[A-Z][a-z]+( [a-z\-]+)?$/.test(sci);
  let q = bin ? sci : it.commons || it.name.replace(/^Pintura: /, '').replace(/\s*\(propuesta\)/, '');
  if (it.art) q = 'arte rupestre Uruguay';
  const e = encodeURIComponent,
    qn = e((bin ? it.name.replace(/\s*\(.*\)/, '') + ' ' : '') + q);
  const fotos = bin
    ? `https://www.inaturalist.org/taxa/search?q=${e(q)}`
    : `https://commons.wikimedia.org/w/index.php?search=${e(q)}&title=Special:MediaSearch&type=image`;
  return (
    (it.k === 'b' && EBIRD[it.id]
      ? `<a href="https://ebird.org/species/${EBIRD[it.id]}/UY" target="_blank" rel="noopener">eBird: fotos y cantos</a>`
      : `<a href="${fotos}" target="_blank" rel="noopener">Fotos reales</a>`) +
    `<a href="https://es.wikipedia.org/w/index.php?search=${e(q)}" target="_blank" rel="noopener">Leer más</a><a href="https://www.youtube.com/results?search_query=${qn}" target="_blank" rel="noopener">Videos</a>`
  );
}
function openGallery(sec) {
  let box = $('#gallery');
  if (!box) {
    box = document.createElement('div');
    box.id = 'gallery';
    document.body.appendChild(box);
  }
  box.innerHTML =
    '<div class="gtop"><b>Galería</b> <span>bichos, peces, plantas y microorganismos, para revisar los modelos y compararlos con fotos reales</span><button id="gSheet" type="button">⬇ Descargar hoja</button><button id="gClose" type="button">Cerrar</button></div><div class="gtabs"><button data-gs="b">Bichos</button><button data-gs="f">Peces</button><button data-gs="m">Microorganismos</button><button data-gs="p">Herbario <small>en desarrollo</small></button><button data-gs="h">Primeros habitantes <small>en desarrollo</small></button><button data-gs="z">Paleontología <small>en desarrollo</small></button></div><div class="ggrid" data-k="b"></div><div class="ggrid" data-k="f"></div><div class="ggrid" data-k="p"></div><div class="ggrid" data-k="h"></div><div class="ggrid" data-k="z"></div><div class="ggrid" data-k="m"></div>';
  box.classList.add('show');
  GITEMS = galItems().filter(it => !AULA || 'bfm'.includes(it.k));
  if (AULA) {
    box.querySelectorAll('[data-gs=p],[data-gs=h],[data-gs=z]').forEach(b => b.remove());
    box.querySelector('.gtop span').textContent = 'bichos, peces y microorganismos, con fotos reales para comparar';
  }
  const W = 260,
    r2 = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true});
  r2.setSize(W, W);
  r2.setClearColor(0xe9e3d3);
  const sc = new THREE.Scene();
  sc.add(new THREE.HemisphereLight(0xffffff, 0x8a7a60, 1.15));
  const dl = new THREE.DirectionalLight(0xffffff, 0.9);
  dl.position.set(3, 5, 4);
  sc.add(dl);
  const cam = new THREE.PerspectiveCamera(32, 1, 0.01, 100),
    shots = [];
  GITEMS.forEach((it, idx) => {
    let im = '';
    if (it.draw) {
      im = microThumb(it, W, 0).toDataURL('image/png');
    } else {
      const g = new THREE.Group();
      try {
        it.build(g);
      } catch (e) {
        return;
      }
      sc.add(g);
      const bb = new THREE.Box3().setFromObject(g),
        c = bb.getCenter(new THREE.Vector3()),
        sz = bb.getSize(new THREE.Vector3()),
        R = Math.max(sz.x, sz.y, sz.z, 0.05);
      cam.position.set(c.x + R * 1.5, c.y + R * 0.9, c.z - R * 1.9);
      cam.lookAt(c);
      cam.near = R * 0.05;
      cam.far = R * 20;
      cam.updateProjectionMatrix();
      r2.render(sc, cam);
      im = r2.domElement.toDataURL('image/png');
      sc.remove(g);
    }
    shots.push([it, im]);
    const q = encodeURIComponent((it.sci || it.name).replace(/\s+(sp|spp)\.?$/, '').replace(/\s*\(.*\)$/, ''));
    const d = document.createElement('div');
    d.className = 'gcard';
    d.onclick = e => {
      if (e.target.tagName !== 'A') openViewer(idx);
    };
    d.innerHTML = `<img src="${im}" alt=""><b>${it.name}</b><i>${it.sci || ''}</i>${it.kind ? `<i>${it.kind}</i>` : ''}${it.unk ? '<i>especie por definir</i>' : ''}<span class="glk">${galLinks(it)}</span>`;
    let host = box.querySelector('.ggrid[data-k="' + it.k + '"]');
    if (it.k === 'b') {
      if (!host.dataset.pre) {
        host.dataset.pre = 1;
        for (const t of ['Aves', 'Mamíferos', 'Reptiles', 'Anfibios', 'Invertebrados']) {
          const h = document.createElement('h4');
          h.className = 'gsub';
          h.textContent = t;
          host.appendChild(h);
          const sb = document.createElement('div');
          sb.className = 'ggrid';
          sb.dataset.sub = t;
          host.appendChild(sb);
        }
      }
      const TG =
        {
          aves: 'Aves',
          mamiferos: 'Mamíferos',
          reptiles: 'Reptiles',
          anfibios: 'Anfibios',
          invertebrados: 'Invertebrados'
        }[it.grp] || 'Aves';
      host = host.querySelector('[data-sub="' + TG + '"]');
    } else if (it.k === 'p') {
      const tp = (it.kind || '').split(' · ')[0];
      const TG =
        {
          'Árbol': 'Árboles',
          'Palmera': 'Palmeras',
          'Arbusto': 'Arbustos',
          'Helecho': 'Helechos',
          'Musgo': 'Musgos',
          'Herbácea': 'Hierbas y flores',
          'Enredadera': 'Enredaderas y epífitas',
          'Epífita': 'Enredaderas y epífitas',
          'Acuática': 'Acuáticas',
          'Hongo': 'Hongos'
        }[tp] || 'Otras';
      let sub = host.querySelector('[data-sub="' + TG + '"]');
      if (!sub) {
        const h = document.createElement('h4');
        h.className = 'gsub';
        h.textContent = TG;
        host.appendChild(h);
        sub = document.createElement('div');
        sub.className = 'ggrid';
        sub.dataset.sub = TG;
        host.appendChild(sub);
      }
      host = sub;
    }
    if (window.VOTE && it.k === 'p') voteUI(d, it);
    host.appendChild(d);
  });
  r2.dispose();
  $('#gClose').onclick = () => box.classList.remove('show');
  if (window.VOTE) {
    voteBar(box);
    box.querySelector('.gtop b').textContent = '🌿 Plantas de Safari Gaucho';
    box.querySelector('.gtop span').textContent = '';
    $('#gSheet').style.display = 'none';
    box.querySelector('.gtabs').style.display = 'none';
  }
  const showSec = k => {
    box.querySelectorAll('.ggrid[data-k]').forEach(gd => (gd.style.display = gd.dataset.k === k ? '' : 'none'));
    box.querySelectorAll('[data-gs]').forEach(b => b.classList.toggle('on', b.dataset.gs === k));
  };
  box.querySelectorAll('[data-gs]').forEach(b => (b.onclick = () => showSec(b.dataset.gs)));
  showSec(typeof sec === 'string' ? sec : 'b');
  $('#gSheet').onclick = () => {
    const C = 6,
      Wc = 220,
      Hc = 250,
      cv = document.createElement('canvas');
    cv.width = C * Wc;
    cv.height = Math.ceil(shots.length / C) * Hc + 40;
    const x = cv.getContext('2d');
    x.fillStyle = '#f3ebdd';
    x.fillRect(0, 0, cv.width, cv.height);
    x.fillStyle = '#23402F';
    x.font = '700 26px sans-serif';
    x.fillText('Safari Gaucho — galería (' + (document.querySelector('[data-ver]') || {}).textContent + ')', 14, 28);
    let n = 0;
    const done = () => {
      const a = document.createElement('a');
      a.download = 'safari-gaucho-galeria.png';
      a.href = cv.toDataURL('image/png');
      a.click();
    };
    shots.forEach(([it, im], i) => {
      const img = new Image();
      img.onload = () => {
        const gx = (i % C) * Wc,
          gy = 40 + Math.floor(i / C) * Hc;
        x.drawImage(img, gx + 10, gy, 200, 200);
        x.fillStyle = '#1f160e';
        x.font = '700 16px sans-serif';
        x.fillText(it.name, gx + 10, gy + 218);
        x.font = 'italic 13px sans-serif';
        x.fillText(it.sci || '', gx + 10, gy + 236);
        if (++n === shots.length) done();
      };
      img.src = im;
    });
  };
}
const GV = {r: null, sc: null, cam: null, g: null, yaw: 0.6, pit: 0.25, dist: 1, auto: true, idx: 0, raf: 0};
function openViewer(i) {
  let v = $('#gview');
  if (!v) {
    v = document.createElement('div');
    v.id = 'gview';
    v.innerHTML =
      '<div class="gvhead"><button id="gvPrev" type="button">◀</button><div><b id="gvName"></b> <i id="gvSci"></i></div><button id="gvNext" type="button">▶</button>' +
      (AULA ? '' : '<button id="gvFix" type="button">✍️ Sugerir</button>') +
      '<button id="gvClose" type="button">Cerrar</button></div><div class="gvbody"><div class="gv3d"><canvas id="gvCv"></canvas><canvas id="gvMic"></canvas><p class="gvtip" id="gvTip"></p></div><div class="gvph"><div class="glk gvlk" id="gvLk"></div><div id="gvTx"></div><div id="gvPh"></div></div></div>';
    document.body.appendChild(v);
    const cv = $('#gvCv');
    GV.r = new THREE.WebGLRenderer({canvas: cv, antialias: true});
    GV.r.setClearColor(0xe9e3d3);
    GV.sc = new THREE.Scene();
    GV.sc.add(new THREE.HemisphereLight(0xffffff, 0x8a7a60, 1.15));
    const dl = new THREE.DirectionalLight(0xffffff, 0.9);
    dl.position.set(3, 5, 4);
    GV.sc.add(dl);
    GV.cam = new THREE.PerspectiveCamera(32, 1, 0.01, 100);
    const P = new Map();
    let pd = 0;
    cv.addEventListener('pointerdown', e => {
      cv.setPointerCapture(e.pointerId);
      P.set(e.pointerId, [e.clientX, e.clientY]);
      GV.auto = false;
    });
    cv.addEventListener('pointermove', e => {
      if (!P.has(e.pointerId)) return;
      const o = P.get(e.pointerId);
      if (P.size === 1) {
        GV.yaw -= (e.clientX - o[0]) * 0.01;
        GV.pit = Math.max(-1.2, Math.min(1.3, GV.pit + (e.clientY - o[1]) * 0.01));
      }
      P.set(e.pointerId, [e.clientX, e.clientY]);
      if (P.size === 2) {
        const [a, b] = [...P.values()],
          d = Math.hypot(a[0] - b[0], a[1] - b[1]);
        if (pd) GV.dist = Math.max(0.25, Math.min(4, (GV.dist * pd) / d));
        pd = d;
      }
    });
    const up = e => {
      P.delete(e.pointerId);
      pd = 0;
    };
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    cv.addEventListener(
      'wheel',
      e => {
        e.preventDefault();
        GV.dist = Math.max(0.25, Math.min(4, GV.dist * (e.deltaY > 0 ? 1.1 : 0.9)));
      },
      {passive: false}
    );
    $('#gvClose').onclick = () => {
      v.classList.remove('show');
      cancelAnimationFrame(GV.raf);
    };
    if ($('#gvFix'))
      $('#gvFix').onclick = () => {
        const it = GITEMS[GV.idx];
        const t = prompt(
          '¿Qué corregirías o sumarías sobre «' +
            it.name +
            '»? (nombre, especie, cómo se ve el modelo, una foto mejor con su link, un dato para la ficha…)'
        );
        if (!t) return;
        track('sugerencia', 'Envió una sugerencia');
        const msg = '✍️ Sugerencia para Safari Gaucho — ' + it.name + (it.sci ? ' (' + it.sci + ')' : '') + ':\n' + t;
        if (!AULA && confirm('¿Mandarla por WhatsApp? (Cancelar = por mail)'))
          window.open('https://wa.me/59898289414?text=' + encodeURIComponent(msg), '_blank');
        else
          window.open(
            'mailto:insightrealitycontact@gmail.com?subject=' +
              encodeURIComponent('Sugerencia: ' + it.name) +
              '&body=' +
              encodeURIComponent(msg)
          );
      };
    $('#gvPrev').onclick = () => showSp(GV.idx - 1);
    $('#gvNext').onclick = () => showSp(GV.idx + 1);
  }
  if (!GITEMS.length) GITEMS = galItems();
  v.classList.add('show');
  showSp(i);
  const loop = () => {
    const it = GITEMS[GV.idx],
      t = performance.now() / 1000;
    if (it && it.draw) {
      const mc = $('#gvMic'),
        w = mc.clientWidth,
        h = mc.clientHeight;
      if (mc.width !== w || mc.height !== h) {
        mc.width = w;
        mc.height = h;
      }
      const x = mc.getContext('2d'),
        S = Math.min(w, h);
      x.clearRect(0, 0, w, h);
      const gr = x.createRadialGradient(w / 2, h / 2, S * 0.05, w / 2, h / 2, S * 0.48);
      gr.addColorStop(0, it.bg ? '#c8b49a' : '#f4f2e4');
      gr.addColorStop(1, it.bg ? '#8a7660' : '#c9d2bc');
      x.fillStyle = gr;
      if (it.bg) x.fillRect(0, 0, w, h);
      else {
        x.beginPath();
        x.arc(w / 2, h / 2, S * 0.47, 0, 7);
        x.fill();
      }
      x.save();
      x.translate(w / 2, h / 2);
      const sc = ((S * 0.3) / (it.r || 34)) * GV.dist;
      x.scale(sc, sc);
      try {
        it.draw(x, {a: -0.5 + Math.sin(t * 0.4) * 0.3, s: 1, ph: 0, x: 0, y: 0, id: it.id}, t);
      } catch (e) {}
      x.restore();
    } else {
      const cv = $('#gvCv'),
        w = cv.clientWidth,
        h = cv.clientHeight;
      if (cv.width !== w || cv.height !== h) {
        GV.r.setSize(w, h, false);
        GV.cam.aspect = w / h;
        GV.cam.updateProjectionMatrix();
      }
      if (GV.auto) GV.yaw += 0.006;
      if (GV.g) {
        const c = GV.c,
          R = GV.R * 3.6 * GV.dist;
        GV.cam.position.set(
          c.x + Math.sin(GV.yaw) * Math.cos(GV.pit) * R,
          c.y + Math.sin(GV.pit) * R,
          c.z + Math.cos(GV.yaw) * Math.cos(GV.pit) * R
        );
        GV.cam.lookAt(c);
        GV.cam.near = GV.R * 0.02;
        GV.cam.far = GV.R * 40;
        GV.cam.updateProjectionMatrix();
      }
      GV.r.render(GV.sc, GV.cam);
    }
    GV.raf = requestAnimationFrame(loop);
  };
  cancelAnimationFrame(GV.raf);
  loop();
}
function showSp(i) {
  const n = GITEMS.length;
  i = (i + n) % n;
  GV.idx = i;
  const it = GITEMS[i];
  const mic = !!it.draw;
  $('#gvCv').style.display = mic ? 'none' : 'block';
  $('#gvMic').style.display = mic ? 'block' : 'none';
  $('#gvTip').textContent = mic
    ? it.bg
      ? 'Rueda o pellizco para acercar · pintada en la pared de la cueva'
      : 'Rueda o pellizco para acercar · así se ve en el microscopio'
    : 'Arrastrá para girar · rueda o pellizco para acercar';
  if (GV.g) {
    GV.sc.remove(GV.g);
    GV.g = null;
  }
  GV.dist = 1;
  GV.auto = true;
  GV.yaw = Math.PI - 0.6;
  if (!mic) {
    const g = new THREE.Group();
    try {
      it.build(g);
    } catch (e) {}
    GV.sc.add(g);
    GV.g = g;
    const bb = new THREE.Box3().setFromObject(g);
    GV.c = bb.isEmpty() ? new THREE.Vector3() : bb.getCenter(new THREE.Vector3());
    const sz = bb.isEmpty() ? new THREE.Vector3(0.3, 0.3, 0.3) : bb.getSize(new THREE.Vector3());
    GV.R = Math.max(sz.x, sz.y, sz.z, 0.05) * 0.6;
  } else {
    const mc = $('#gvMic');
    mc.onwheel = e => {
      e.preventDefault();
      GV.dist = Math.max(0.4, Math.min(3, GV.dist * (e.deltaY > 0 ? 0.9 : 1.1)));
    };
  }
  $('#gvName').textContent = it.name;
  {
    const lk = $('#gvLk');
    if (lk) lk.innerHTML = galLinks(it);
    const tx = $('#gvTx');
    if (tx) tx.innerHTML = galTexts(it);
  }
  $('#gvSci').textContent = it.sci || '';
  if (it.art) {
    $('#gvPh').innerHTML =
      '<p><b>Pintura inventada para el juego</b>, inspirada en el arte rupestre de la región.</p><p>Las de Chamangá (Flores), el mayor conjunto del país, son rojas y sobre todo geométricas.</p><p><a href="https://commons.wikimedia.org/w/index.php?search=Chamang%C3%A1&title=Special:MediaSearch&type=image" target="_blank" rel="noopener">Fotos de las pinturas de Chamangá</a></p>';
    return;
  }
  if (it.unk) {
    $('#gvPh').innerHTML =
      '<p><b>Especie por definir.</b> Todavía no elegimos cuál es: buscamos una especie local parecida y la ajustamos.</p>';
    return;
  }
  const ph = $('#gvPh'),
    q = encodeURIComponent(it.q || (it.sci || it.name).replace(/\s+(sp|spp)\.?$/, '').replace(/\s*\(.*\)$/, ''));
  ph.innerHTML = '<p class="gvload">Buscando fotos reales…</p>';
  const fallback = () => {
    ph.innerHTML = `<p>No se pudieron cargar las fotos acá.</p><p><a href="https://www.inaturalist.org/taxa/search?q=${q}" target="_blank" rel="noopener">Ver fotos reales en iNaturalist</a></p>`;
  };
  const show = (ps, t) => {
    ph.innerHTML =
      ps
        .map(
          p =>
            `<figure><img src="${(p.medium_url || p.url || '').replace('square', 'medium')}" alt="Foto de ${it.name}" loading="lazy"><figcaption>${(p.attribution || '').replace(/</g, '&lt;')}</figcaption></figure>`
        )
        .join('') +
      (t
        ? `<p><a href="https://www.inaturalist.org/taxa/${t.id}" target="_blank" rel="noopener">Más fotos en iNaturalist</a></p>`
        : '');
    ph.querySelectorAll('img').forEach(
      im =>
        (im.onerror = () => {
          im.parentNode.remove();
        })
    );
  };
  if (it.commons) {
    fetch(
      'https://commons.wikimedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrnamespace=6&gsrlimit=6&gsrsearch=' +
        encodeURIComponent(it.commons) +
        '&prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=500'
    )
      .then(r => r.json())
      .then(j => {
        if (GV.idx !== i) return;
        const pg = Object.values((j.query && j.query.pages) || {})
          .filter(p => p.imageinfo && /\.(jpe?g|png)$/i.test(p.imageinfo[0].url))
          .slice(0, 4);
        if (!pg.length) return fallback();
        ph.innerHTML =
          pg
            .map(p => {
              const ii = p.imageinfo[0],
                em = ii.extmetadata || {},
                art = ((em.Artist && em.Artist.value) || '').replace(/<[^>]*>/g, '').trim(),
                lic = (em.LicenseShortName && em.LicenseShortName.value) || '';
              return `<figure><img src="${ii.thumburl || ii.url}" alt="" loading="lazy"><figcaption>${art ? art.replace(/</g, '&lt;') + ' · ' : ''}${lic} · Wikimedia Commons</figcaption></figure>`;
            })
            .join('') +
          `<p><a href="https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(it.commons)}" target="_blank" rel="noopener">Más imágenes en Wikimedia Commons</a></p>`;
      })
      .catch(fallback);
    return;
  }
  fetch(
    'https://api.inaturalist.org/v1/taxa?q=' +
      q +
      '&per_page=1' +
      (it.k === 'f'
        ? '&iconic_taxa=Actinopterygii'
        : it.k === 'b'
          ? '&iconic_taxa=Animalia'
          : it.k === 'p'
            ? '&iconic_taxa=Plantae'
            : '')
  )
    .then(r => r.json())
    .then(j => {
      const t = j.results && j.results[0];
      if (!t) return fallback();
      return fetch('https://api.inaturalist.org/v1/taxa/' + t.id)
        .then(r => r.json())
        .then(k => {
          if (GV.idx !== i) return;
          const tt = k.results[0];
          let ps = (tt.taxon_photos || []).slice(0, 4).map(x => x.photo);
          if (!ps.length && tt.default_photo) ps = [tt.default_photo];
          if (ps.length) return show(ps, t);
          return fetch(
            'https://api.inaturalist.org/v1/observations?taxon_id=' +
              t.id +
              '&photos=true&quality_grade=research&per_page=4'
          )
            .then(r => r.json())
            .then(o => {
              const p2 = (o.results || []).map(r => r.photos && r.photos[0]).filter(Boolean);
              if (p2.length) show(p2, t);
              else fallback();
            });
        });
    })
    .catch(fallback);
}
function maskCard() {
  if (!SAVE.mask)
    return `<div class="card locked hz"><div class="ph">?</div><div><h3>Sin descubrir</h3><p>Dicen que un pescador vivía en una casita junto a una laguna, y que guardaba algo para mirar bajo el agua.</p></div></div>`;
  const fish = SAVE.fish || {},
    q = t => encodeURIComponent(t),
    lk = (href, t) => `<a href="${href}" target="_blank" rel="noopener">${t}</a>`;
  const list = FISH.map(
    fi => `<li>${fish[fi.id] ? '✓' : '·'} ${fi.name} <i>${fish[fi.id] ? '' : '(sin fotografiar)'}</i></li>`
  ).join('');
  return `<div class="card hz"><div class="ph" style="background:#e9dcbd">${MASK_SVG}</div><div><h3>El baúl del pescador</h3>
  <p>En la casita del pescador, junto a la laguna, había un baúl viejo con una máscara de buceo de vidrio ovalado y fleje de bronce, un mapa con los lugares para bucear y una lista de peces escrita a mano.</p>
  <p><b>La lista de peces del pescador</b> (las tildes son las tuyas):</p><ul class="hzfish">${list}</ul>
  
  <div class="links">${lk('https://www.youtube.com/results?search_query=' + q('peces de agua dulce Uruguay'), 'Videos: peces de agua dulce')}</div></div></div>`;
}
let mapOpen = false;
function toggleMap(force) {
  const want = force !== undefined ? force : !mapOpen;
  if (want && !SAVE.mapOk) {
    toastOnce('mapa', 'Todavía no tenés mapa. Fotografiá algunos bichos y vas a encontrar el del naturalista.', 6);
    return;
  }
  mapOpen = want;
  if (mapOpen) {
    if (bookOpen) toggleBook(false);
    if (photo) togglePhoto(false);
    checkTele();
    drawBigMap();
  }
  $('#bigmap').classList.toggle('show', mapOpen);
  $('#bMap').classList.toggle('on', mapOpen);
}
$('#book').addEventListener('click', e => {
  if (e.target === e.currentTarget && bookOpen) toggleBook(false);
});
function toggleBook(force) {
  const was = bookOpen;
  bookOpen = force !== undefined ? force : !bookOpen;
  if (was && !bookOpen && !INTRO && !(typeof DIVE !== 'undefined' && DIVE.on) && SAVE.introD) {
    const vb = NBK.find(n => n.id === VIEW_NB);
    if (vb && vb.has() && SAVE.openNb !== VIEW_NB) {
      SAVE.openNb = VIEW_NB;
      save();
      nbTally();
      try {
        updateBed();
      } catch (e) {}
    }
  }
  if (bookOpen) {
    trackOnce('cuaderno', 'Abrió el cuaderno');
    {
      const an = $('#announce');
      if (an) {
        an.classList.remove('show');
        clearTimeout(an._t);
      }
    }
    renderBook();
    try {
      applyNbView();
    } catch (e) {}
    if (photo) togglePhoto(false);
    if (mapOpen) toggleMap(false);
  }
  $('#book').classList.toggle('show', bookOpen);
  document.body.classList.toggle('bookon', bookOpen);
  $('#bBook').classList.toggle('on', bookOpen);
}
function togglePhoto(force) {
  photo = force !== undefined ? force : !photo;
  window.PHOFF = {x: 0, y: 0, z: 0};
  setTimeout(phJoyShow, 0);
  {
    const pe = $('#photoExit');
    if (pe) {
      pe.textContent = CANOE.on ? '🛶' : WALK.on ? '🚶' : '🚙';
      pe.title = CANOE.on ? 'Volver a remar' : WALK.on ? 'Volver a caminar' : 'Volver a la camioneta';
    }
  }
  if (photo && !caveView && !DIVE.on) {
    photoYaw = car.h;
    photoPitch = -0.04;
    photoFov = 55;
  }
  truck.visible = !photo;
  if (!photo && caveView) leaveCave();
  if (!photo && DIVE.on) endDive(false);
  document.body.classList.toggle('photo', photo);
  $('#finder').classList.toggle('show', photo);
  $('#bCam').classList.toggle('on', photo);
}
function setLow(v) {
  if (car.low === v) return;
  car.low = v;
  car.agT = performance.now();
  $('#gear').textContent = car.low ? '4L' : '4H';
  $('#gear').classList.toggle('low', car.low);
  $('#bLow').classList.toggle('on', car.low);
}
function autoGear() {
  const now = performance.now();
  if (now - (car.agT || 0) < 1500) return;
  const a = Math.abs(car.v),
    dir = car.v < -0.3 ? -1 : 1,
    fx = -Math.sin(car.h) * dir,
    fz = -Math.cos(car.h) * dir,
    h0 = H(car.x, car.z),
    climb = (H(car.x + fx * 4, car.z + fz * 4) - h0) / 4,
    mud = h0 > -0.1 && typeof mudAt === 'function' ? mudAt(car.x, car.z) : 0;
  const want = climb > 0.3 || mud > 0.3 || (a < 2 && Math.abs(car.thr) > 0.6 && climb > 0.12);
  if (want && !car.low) setLow(true);
  else if (!want && car.low && a > 7.5 && climb < 0.12 && mud < 0.15) setLow(false);
}
function toggleLow() {
  car.low = !car.low;
  $('#gear').textContent = car.low ? '4L' : '4H';
  $('#gear').classList.toggle('low', car.low);
  $('#bLow').classList.toggle('on', car.low);
  toast(car.low ? 'Tracción baja: sube casi todo, pero despacio' : 'Tracción alta: más velocidad');
}
function obsDepth(x, z, h) {
  const s = Math.sin(h),
    c = Math.cos(h);
  let m = 0;
  for (const off of [-1.7, 0, 1.7]) {
    const px = x - s * off,
      pz = z - c * off,
      ci = Math.floor(px / CELL),
      cj = Math.floor(pz / CELL);
    for (let a = -1; a <= 1; a++)
      for (let b = -1; b <= 1; b++) {
        const L = GRID.get(ci + a + ',' + (cj + b));
        if (!L) continue;
        for (const o of L) {
          if (passObs(o)) continue;
          const d = o.r + 1.0 - Math.hypot(px - o.x, pz - o.z);
          if (d > m) m = d;
        }
      }
  }
  return m;
}
function obsHit(x, z, h) {
  const s = Math.sin(h),
    c = Math.cos(h);
  let best = {d: 0, nx: 0, nz: 0};
  for (const off of [-1.7, 0, 1.7]) {
    const px = x - s * off,
      pz = z - c * off,
      ci = Math.floor(px / CELL),
      cj = Math.floor(pz / CELL);
    for (let a = -1; a <= 1; a++)
      for (let b = -1; b <= 1; b++) {
        const L = GRID.get(ci + a + ',' + (cj + b));
        if (!L) continue;
        for (const o of L) {
          if (passObs(o)) continue;
          const dd = Math.hypot(px - o.x, pz - o.z),
            d = o.r + 1.0 - dd;
          if (d > best.d) best = {d, nx: (px - o.x) / (dd || 1), nz: (pz - o.z) / (dd || 1)};
        }
      }
  }
  return best;
}
function freeSpot(x, z, h) {
  return (
    H(x, z) > -1.2 &&
    slopeAt(x, z) < 0.9 &&
    Math.abs(x) < HALF - 16 &&
    Math.abs(z) < HALF - 16 &&
    obsDepth(x, z, h) <= 0
  );
}