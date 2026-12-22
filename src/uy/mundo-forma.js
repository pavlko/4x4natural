// ===== WORLD GEN (shared) =====
const WORLD = 640,
  SEG = 220,
  HALF = WORLD / 2,
  STEP = WORLD / SEG,
  N = SEG + 1;
function hash(x, y) {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function vnoise(x, y) {
  const xi = Math.floor(x),
    yi = Math.floor(y),
    xf = x - xi,
    yf = y - yi;
  const u = xf * xf * (3 - 2 * xf),
    v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi),
    b = hash(xi + 1, yi),
    c = hash(xi, yi + 1),
    d = hash(xi + 1, yi + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, y, o) {
  let s = 0,
    a = 0.5,
    f = 1,
    n = 0;
  for (let i = 0; i < o; i++) {
    s += a * vnoise(x * f + i * 17.3, y * f - i * 9.1);
    n += a;
    a *= 0.5;
    f *= 2.03;
  }
  return s / n;
}
const ss = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a + (b - a) * t;
function riverX(z) {
  return -20 + 35 * Math.sin(z * 0.011) + 12 * Math.sin(z * 0.031 + 1);
}
function riverW(z) {
  return mix(14, 8, ss(-110, -160, z));
}
function lipZ(x) {
  const dx = x - riverX(-263),
    ad = Math.abs(dx);
  return -263 + (fbm(x * 0.07 + 4, 1.3, 3) - 0.5) * 9 * ss(3.5, 10, ad) + ss(4, 24, dx) * 20;
}

function mudBumps(x, z) {
  const d = Math.hypot(x - 150, z - 140);
  if (d > 24) return 0;
  const f = Math.max(0, 1 - d / 24);
  return (Math.sin(x * 1.3) * Math.cos(z * 1.1) * 0.18 + Math.sin(x * 0.55 + z * 0.8) * 0.14) * f;
}
// costa sur: dunas primaria y secundaria, playa, mar; punta de piedra, barra del arroyo, laguna costera y un médano móvil
const COASTZ = x => 292 + (fbm(x * 0.016 + 30, 1.7, 3) - 0.5) * 8,
  PUNTA = {x: -100},
  LAGX = () => riverX(245) + 8,
  MEDANO = {
    get x() {
      return LAGX() + 70;
    }
  };
function coastM(x, z) {
  const zs = COASTZ(x);
  return ss(zs - 62, zs - 48, z);
}
function puntaAt(x, z) {
  const u = z - COASTZ(x),
    pw = 14 + (fbm(z * 0.05 + 3, 2.1, 2) - 0.5) * 8;
  return Math.exp(-((x - PUNTA.x) ** 2) / (2 * pw * pw)) * ss(-30, -12, u) * (1 - ss(16, 26, u));
}
function lag2E(x, z) {
  return Math.hypot((x - LAGX()) / 34, (z - 245) / 24);
}
// la barra: sale de la laguna, corre paralela al mar entre la duna primaria y la secundaria y desemboca más al este
function barZ(x) {
  return COASTZ(x) - 32 + (fbm(x * 0.04 + 5, 3.3, 2) - 0.5) * 3;
}
function barD(x, z) {
  const L = LAGX(),
    xa = L + 30,
    xb = L + 92,
    xm = L + 106;
  let d = 1e9;
  {
    const ax = L + 18,
      az = 255,
      bx = xa,
      bz = barZ(xa),
      dx = bx - ax,
      dz = bz - az,
      t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    d = Math.min(d, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  if (x >= xa && x <= xb) d = Math.min(d, Math.abs(z - barZ(x)));
  {
    const ax = xb,
      az = barZ(xb),
      bx = xm,
      bz = COASTZ(xm) + 3,
      dx = bx - ax,
      dz = bz - az,
      t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
    d = Math.min(d, Math.hypot(x - ax - dx * t, z - az - dz * t));
  }
  return d;
}
function coastProf(x, z, h0) {
  const zs = COASTZ(x),
    u = z - zs,
    n = fbm(x * 0.05 + 8, z * 0.05, 3),
    a = fbm(x * 0.021 + 3, 1.1, 3),
    b = fbm(x * 0.027 + 9, 4.2, 3),
    c = fbm(x * 0.033 + 17, 7.7, 3);
  const bw = 6.5 + (fbm(x * 0.03 + 40, 2.2, 2) - 0.5) * 7,
    hum = fbm(x * 0.11 + 21, z * 0.11 + 5, 3) - 0.5;
  let h;
  if (u < -bw) {
    const us = -26 + (b - 0.5) * 7,
      up = -bw - 5.5 + (c - 0.5) * 3;
    const base = mix(Math.max(h0, 1.2), 1.0 + 0.6 * a, ss(-50, -bw - 2, u));
    const sec = (1.4 + 4.2 * b * (0.6 + 0.8 * n)) * Math.exp(-((u - us) ** 2) / (2 * (3.6 + 2.2 * a) ** 2)),
      pri = (0.7 + 2.3 * c) * Math.exp(-((u - up) ** 2) / (2 * (2.1 + 0.9 * b) ** 2));
    h = base + sec + pri + hum * 1.6 * ss(-46, -30, u) * (1 - ss(-12, -bw, u));
  } else if (u < 0) h = mix(1.0 + 0.4 * c, 0.05, (u + bw) / bw) + hum * 0.25;
  else {
    const dk = Math.exp(-((x - PUNTA.x) ** 2) / (2 * 26 * 26));
    h = mix(-0.35, -4, ss(0, 16 + 8 * a, u)) - 4.5 * dk * ss(6, 30, u);
  }
  {
    const dx = x - MEDANO.x;
    if (Math.abs(dx) < 34) {
      const zc = zs - 24 + 2.8 * Math.sin(dx / 6.5),
        d = z - zc,
        w = (1 - ss(14, 34, Math.abs(dx))) * (1 - ss(-12, -8, u));
      h = mix(h, Math.max(h, 1.3 + 5.2 * Math.exp(-(d * d) / (2 * (d < 0 ? 3.6 : 2.4) ** 2))), w);
    }
  }
  {
    const pt = puntaAt(x, z);
    if (pt > 0.02)
      h = mix(h, Math.max(h, 1.2 + 4.5 * pt + (fbm(x * 0.12 + 9, z * 0.12, 3) - 0.5) * 3.5), ss(0.05, 0.5, pt));
  }
  return h;
}
function baseH(x, z) {
  let h = (fbm(x * 0.005 + 3, z * 0.005 + 7, 4) - 0.5) * 22 + (fbm(x * 0.03, z * 0.03, 3) - 0.5) * 2.2 + 6;
  if (h < 2) h = 2 - (2 - h) * 0.12;
  const sN = ss(-60, -230, z);
  const r = 1 - Math.abs(fbm(x * 0.012 + 11, z * 0.012 + 5, 4) * 2 - 1);
  h += sN * (r * r * 27 + 5);
  // valle alto (meseta)
  const dm = Math.hypot(x + 190, z + 215);
  h = mix(h, 22 + (fbm(x * 0.04, z * 0.04, 2) - 0.5) * 2, 1 - ss(30, 52, dm));
  // loma que tapa la tapera
  h += 14 * Math.exp(-((x + 118) ** 2 + (z - 80) ** 2) / (2 * 28 * 28));
  // laguna escondida: anillo de cerros con un paso al este
  const lx = x - 190,
    lz = z + 110,
    lr = Math.hypot(lx, lz),
    ang = Math.atan2(lz, lx);
  const gap = ss(0.86, 0.97, Math.cos(ang + Math.PI / 4));
  const h0 = h;
  {
    const ca = Math.cos(ang),
      sa = Math.sin(ang),
      rn = fbm(ca * 2 + 7, sa * 2 + 3, 3),
      hn = fbm(ca * 3 + 11, sa * 3 + 5, 3),
      jn = fbm(ca * 6 + 2, sa * 6 + 9, 2),
      rr = 58 + (rn - 0.5) * 14 + (jn - 0.5) * 9,
      sg = 3.4 + (hn - 0.5) * 1.4,
      hh = 9 + hn * 5,
      rg = Math.exp(-((lr - rr) ** 2) / (2 * sg * sg)),
      sf = ss(-0.15, 0.45, sa) * (1 - gap),
      out = lr > rr - 2 ? 1 - ss(rr, rr + 40, lr) : 0,
      ramp = 8 * out * sf * (0.65 + 0.7 * fbm(x * 0.045 + 3, z * 0.045, 3)),
      foot =
        out * (1 - gap) * (2.5 + 5 * fbm(x * 0.06 + 17, z * 0.06 + 2, 4)) * (0.6 + 0.4 * Math.sin(x * 0.11 + z * 0.07)),
      crest = (fbm(x * 0.13 + 5, z * 0.13, 3) - 0.5) * 4 * rg;
    h +=
      (hh * rg +
        crest +
        (fbm(x * 0.09 + 5, z * 0.09, 3) - 0.5) * 3 * Math.exp(-((lr - rr) ** 2) / (2 * (sg * 2.2) ** 2))) *
        (1 - gap * 0.9) +
      Math.max(ramp, foot);
  }
  const tgt = mix(-2.6, 1.4, ss(22, 40, lr));
  h = mix(h, tgt, 1 - ss(38, 50, lr));
  if (gap > 0 && lr < 100) {
    const ramp = mix(1.4, h0, ss(40, 95, lr));
    h = mix(h, ramp, gap * ss(34, 44, lr) * (1 - ss(90, 100, lr)));
  }
  {
    // lomerío alrededor de la laguna escondida: lomas como las del anillo, para que no se distinga
    const msk = ss(66, 82, lr) * (1 - ss(150, 175, lr)),
      gx = Math.cos(-Math.PI / 4),
      gz = Math.sin(-Math.PI / 4),
      al = lx * gx + lz * gz,
      pl = Math.abs(-lx * gz + lz * gx),
      corr = al > 40 ? 1 - ss(7, 13, pl) : 0;
    const bump =
      Math.max(0, fbm(x * 0.03 + 40, z * 0.03 + 12, 3) - 0.42) * 26 +
      Math.max(0, fbm(x * 0.07 + 3, z * 0.07 + 30, 2) - 0.5) * 8;
    h += msk * bump * (1 - corr);
    // loma que tapa la boca del paso, corrida hacia un costado
    const cx = 190 + gx * 84 + gz * -19,
      cz = -110 + gz * 84 - gx * -19;
    h += 9 * Math.exp(-((x - cx) ** 2 / (2 * 8 * 8) + (z - cz) ** 2 / (2 * 12 * 12)));
  }
  const hPre0 = 0;
  // cresta que une el anillo de la laguna escondida con el borde alto del sureste
  {
    const ax = 190 + Math.cos(0.8) * 60,
      az = -110 + Math.sin(0.8) * 60,
      bx = HALF - 8,
      bz = -38,
      dx = bx - ax,
      dz = bz - az,
      l = dx * dx + dz * dz;
    let t = ((x - ax) * dx + (z - az) * dz) / l;
    t = Math.max(0, Math.min(1, t));
    const dd = Math.hypot(x - (ax + dx * t), z - (az + dz * t)),
      hn = fbm(x * 0.05 + 21, z * 0.05 + 4, 3),
      sg = 3.4 + (hn - 0.5) * 1.4;
    const fade = ss(0.0, 0.2, t);
    h +=
      fade * (10 + hn * 6) * Math.exp(-(dd * dd) / (2 * sg * sg)) +
      (fbm(x * 0.09, z * 0.09 + 8, 3) - 0.5) * 3 * Math.exp(-(dd * dd) / (2 * (sg * 2.2) ** 2));
  }
  const hPre = h;
  // arroyo
  const w = riverW(z),
    d = Math.abs(x - riverX(z));
  let depth = -2.8;
  depth = mix(depth, -0.55, Math.exp(-((z - 55) ** 2) / (2 * 7 * 7))); // vado sur
  depth = mix(depth, -0.65, Math.exp(-((z + 115) ** 2) / (2 * 5 * 5))); // vado norte
  const rb = 1 - ss(w * 0.45, w + 8, d);
  h = mix(h, depth, rb);
  // quebrada escalonada: sendero junto al agua, cornisas y escalones hasta el borde
  const q = ss(-122, -150, z) * (1 - ss(-256, -265, z));
  if (q > 0 && d >= w * 0.5) {
    const side = x > riverX(z) ? 1 : 0,
      n1 = fbm(z * 0.045 + side * 31, x * 0.01 + 3, 3),
      n2 = fbm(x * 0.05 + side * 7, z * 0.05, 3);
    const rim = Math.min(hPre, 17 + n1 * 12),
      d0 = w * 0.5 + 7.5 + (n2 - 0.5) * 3,
      span = 50 + n1 * 16;
    let prof;
    if (d < d0) prof = 0.7;
    else {
      const dw = d + (fbm(z * 0.07 + side * 13, x * 0.03, 3) - 0.5) * 16 * ss(d0, d0 + 12, d),
        u = Math.max(0, Math.min(1, (dw - d0) / span)),
        raw = 0.7 + (rim - 0.7) * u;
      const sH = 2.6 + n2 * 2.6,
        r = Math.max(0, raw - 0.7) / sH,
        fi = Math.floor(r),
        fr = r - fi,
        stp = 0.7 + (fi + ss(0.25, 1, fr)) * sH;
      const tm = ss(0.3, 0.72, fbm(x * 0.035 + side * 5, z * 0.035 + 9, 3));
      prof = Math.min(rim, mix(raw, stp, tm)) + (fbm(x * 0.15, z * 0.15, 3) - 0.5) * 1.1 * ss(d0, d0 + 8, d);
    }
    prof = mix(prof, hPre, ss(d0 + span, d0 + span + 25, d));
    h = mix(h, prof, q);
  }
  // laguna del arroyo: el cauce se ensancha al sur
  {
    const LX = riverX(245) + 8,
      le = Math.hypot((x - LX) / 34, (z - 245) / 24);
    if (le < 1.15) {
      const tg = mix(-2.3, 0.9, ss(0.3, 1, le));
      h = mix(h, Math.min(h, tg), 1 - ss(0.8, 1.15, le));
    }
  }
  // cascada: paredón donde nace el arroyo y pozón al pie
  {
    const FZ = -263,
      dr = Math.abs(x - riverX(z)),
      LZ = lipZ(x);
    if (z < LZ + 3.5 && dr < 64) {
      const wall = ss(LZ + 2.5, LZ - 2, z) * (1 - ss(44, 64, dr));
      if (dr < 3.2 && z < FZ - 1) h = mix(h, 25, wall);
      else {
        const top = 26 + (fbm(x * 0.15, z * 0.15, 2) - 0.5) * 3 * ss(4, 12, x - riverX(z));
        h = mix(h, Math.max(h, top), wall);
      }
    }
    const pd = Math.hypot(x - riverX(FZ + 6), z - (FZ + 6));
    if (pd < 11.5) {
      const dep = mix(-6.2, -2.5, ss(2.5, 9.5, pd)) + (fbm(x * 0.3, z * 0.3, 2) - 0.5) * 0.8;
      h = mix(h, Math.min(h, dep), (1 - ss(8.5, 11.5, pd)) * ss(FZ + 0.5, FZ + 3.5, z));
    }
  }
  // bordes del mundo
  const e = Math.max(Math.abs(x), Math.abs(z));
  {
    const reg = ss(240, 275, x) * (1 - ss(-20, 20, z)) * ss(-250, -210, z),
      eh = mix(22, 12 + fbm(x * 0.05 + 9, z * 0.05 + 27, 3) * 9, reg);
    h += ss(HALF - 45, HALF - 5, e) * eh * (1 - ss(COASTZ(x) - 175, COASTZ(x) - 45, z));
  }
  {
    const cm = coastM(x, z);
    if (cm > 0) h = mix(h, coastProf(x, z, h), cm);
  }
  {
    // la laguna del arroyo queda detrás de las dunas y sale al mar por una barra corrida al este
    const le = lag2E(x, z);
    if (le < 1.25) {
      const tg = mix(-2.3, 0.9, ss(0.3, 1, le));
      h = mix(h, Math.min(h, tg), 1 - ss(0.85, 1.25, le));
    }
    if (z > 235) {
      const d = barD(x, z),
        L = LAGX(),
        toMouth = ss(L + 88, L + 104, x),
        w = mix(6, 4.2, toMouth),
        dep = mix(-1.3, -0.45, toMouth);
      if (d < w + 65) {
        const mm = z > barZ(x) ? 1 - ss(22, 34, Math.abs(x - MEDANO.x)) : 0,
          k = mix(0.2, 0.55, mm),
          e0 = Math.max(0, d - w * 0.55),
          cap = dep + 1.3 * ss(0, 5, e0) + k * Math.max(0, e0 - 4);
        h = mix(h, Math.min(h, cap), 1 - ss(w + 40, w + 65, d));
      }
    }
  }
  h += mudBumps(x, z);
  return h;
}
const BARRO = {x: 150, z: 140, r: 18};
BARRO.h0 = Math.max(1.2, baseH(150, 140));
const PUDDLES = [];
const MPOOL = {x: riverX(-287), z: -287, r: 8.5, wl: 25.6};
const CAVE_Z = -247,
  CAVE_X = riverX(-247) - 30,
  CAVE_OX = CAVE_X - 1.5,
  CH = {cx: 5.5, cz: 11.5, r: 6.5};
// forma de la cueva en coordenadas propias: túnel recto de 10 m y sala redonda a la izquierda (positivo = adentro)
function caveD(xl, zl) {
  const rx = 2.3 - Math.abs(xl),
    rz = Math.min(zl + 10, 12 - zl);
  let dR;
  if (rx > 0 && rz > 0) dR = Math.min(rx, rz);
  else dR = -Math.hypot(Math.max(-rx, 0), Math.max(-rz, 0));
  return Math.max(dR, CH.r - Math.hypot(xl - CH.cx, zl - CH.cz));
}
const toCaveL = (x, z) => [z - CAVE_Z, CAVE_OX - x];
const FLATS = [
  [90, 200, 16],
  [-160, 106, 24],
  [CAVE_X + 3, CAVE_Z, 5]
].map(f => [f[0], f[1], f[2], baseH(f[0], f[1])]);
function rawH(x, z) {
  let h = rawH0(x, z);
  {
    const d = Math.hypot(x - MPOOL.x, z - MPOOL.z);
    if (d < MPOOL.r) {
      const bed = MPOOL.wl - 0.25 - 1.15 * (1 - ss(MPOOL.r * 0.25, MPOOL.r, d));
      h = Math.min(h, mix(bed, h, ss(MPOOL.r * 0.82, MPOOL.r, d)));
    }
  }
  for (const p of PUDDLES) {
    const d = Math.hypot(x - p.x, z - p.z);
    if (d > p.r + 1.8) continue;
    const rim = Math.max(h, p.L + 0.06);
    if (d < p.r * 0.85) h = Math.min(h, p.L - 0.16);
    else if (d < p.r) h = mix(Math.min(h, p.L - 0.16), rim, ss(p.r * 0.85, p.r, d));
    else h = mix(rim, h, ss(p.r, p.r + 1.8, d));
  }
  return h;
}
function rawH0(x, z) {
  let h = baseH(x, z);
  for (const f of FLATS) {
    const d = Math.hypot(x - f[0], z - f[1]);
    if (d < f[2] * 1.6) h = mix(h, f[3], 1 - ss(f[2] * 0.6, f[2] * 1.6, d));
  }
  // barrial con desniveles
  {
    const db = Math.hypot(x - BARRO.x, z - BARRO.z);
    if (db < BARRO.r + 5) {
      const t = 1 - ss(BARRO.r - 4, BARRO.r + 5, db);
      h =
        mix(h, BARRO.h0, t * 0.85) +
        ((fbm(x * 0.22 + 9, z * 0.22, 3) - 0.5) * 2.6 + Math.sin(x * 0.5) * Math.cos(z * 0.45) * 0.45) * t;
    }
  }
  // cueva metida en la ladera: tierra por encima de toda la cueva y una muesca en la boca
  {
    const hc = FLATS[2][3],
      L = toCaveL(x, z),
      xl = L[0],
      zl = L[1];
    if (zl > 0.3 && zl < 23 && xl > -7 && xl < 16) {
      const cd = caveD(xl, zl),
        t = ss(-4.5, -1.5, cd) * ss(0.3, 2.4, zl);
      if (t > 0) h = Math.max(h, mix(h, hc + 7.4 + (fbm(x * 0.3, z * 0.3, 2) - 0.5) * 1.2, t));
    }
    if (zl < 2.5 && zl > -3.5 && Math.abs(xl) < 4.4) {
      const t = (1 - ss(3.1, 4.4, Math.abs(xl))) * (1 - ss(1.3, 2.5, zl)) * (1 - ss(-2.3, -3.5, zl));
      h = mix(h, hc, t);
    }
  }
  return h;
}
const HT = new Float32Array(N * N);
// charcos inundables en barriales y humedales
{
  const seeds = [
    [BARRO.x, BARRO.z, 24],
    [86, 168, 11.6],
    [26, 142, 21.7],
    [riverX(55) + 19, 60, 13],
    [riverX(55) - 19, 50, 11.6],
    [-42, -18, 17.4],
    [150, -58, 16],
    [-130, 190, 13]
  ];
  let k = 1;
  const hr = () => {
    k++;
    const v = Math.sin(k * 127.1 + 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  for (const [sx, sz, sr] of seeds) {
    const n = 2 + Math.floor(sr / 7);
    for (let i = 0; i < n; i++) {
      for (let t = 0; t < 12; t++) {
        const a = hr() * 6.28,
          rr = hr() * sr * 0.65,
          x = sx + Math.cos(a) * rr,
          z = sz + Math.sin(a) * rr,
          r = 1.6 + hr() * 2.6;
        if (PUDDLES.some(p => Math.hypot(p.x - x, p.z - z) < p.r + r + 1.5)) continue;
        const c = rawH0(x, z);
        if (c < 0.3) continue;
        let mn = c,
          mx = c;
        for (let j = 0; j < 8; j++) {
          const b = (j / 8) * 6.28,
            hh = rawH0(x + Math.cos(b) * r, z + Math.sin(b) * r);
          mn = Math.min(mn, hh);
          mx = Math.max(mx, hh);
        }
        if (mx - mn > 0.9) continue;
        PUDDLES.push({x, z, r, L: mn + 0.02});
        break;
      }
    }
  }
}
for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) HT[j * N + i] = rawH(-HALF + i * STEP, -HALF + j * STEP);
function H(x, z) {
  if (z > HALF - 1) return Hsea(x, z);
  return Hg(x, z);
}
function Hsea(x, z) {
  const e = Hg(x, HALF - 1.01),
    k = ss(HALF - 1, HALF + 45, z),
    dk = Math.exp(-((x - PUNTA.x) ** 2) / (2 * 30 * 30));
  return mix(e, -6 - 4 * dk + (fbm(x * 0.06 + 4, z * 0.06 + 2, 2) - 0.5) * 1.6, k);
}
function Hg(x, z) {
  let gx = (x + HALF) / STEP,
    gz = (z + HALF) / STEP;
  gx = Math.max(0, Math.min(SEG - 1e-4, gx));
  gz = Math.max(0, Math.min(SEG - 1e-4, gz));
  const i = gx | 0,
    j = gz | 0,
    fx = gx - i,
    fz = gz - j,
    k = j * N + i;
  const a = HT[k],
    b = HT[k + 1],
    c = HT[k + N],
    d = HT[k + N + 1];
  return a + (b - a) * fx + (c - a) * fz + (a - b - c + d) * fx * fz;
}
function Hup(x, z) {
  let gx = (x + HALF) / STEP,
    gz = (z + HALF) / STEP;
  gx = Math.max(0, Math.min(SEG - 1e-4, gx));
  gz = Math.max(0, Math.min(SEG - 1e-4, gz));
  const i = gx | 0,
    j = gz | 0,
    fx = gx - i,
    fz = gz - j,
    k = j * N + i;
  const a = HT[k],
    b = HT[k + 1],
    c = HT[k + N],
    d = HT[k + N + 1];
  const t1 = fx + fz <= 1 ? a + (b - a) * fx + (c - a) * fz : d + (c - d) * (1 - fx) + (b - d) * (1 - fz),
    t2 = fx >= fz ? a + (b - a) * fx + (d - b) * fz : a + (c - a) * fz + (d - c) * fx;
  return Math.max(t1, t2, H(x, z));
}
function slopeAt(x, z) {
  return Math.hypot(H(x + 1, z) - H(x - 1, z), H(x, z + 1) - H(x, z - 1)) / 2;
}