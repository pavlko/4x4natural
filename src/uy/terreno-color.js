// ===== COLOR DEL TERRENO =====
function colorAt(x, z, h, sl) {
  const n = fbm(x * 0.018, z * 0.018, 3),
    n2 = fbm(x * 0.09 + 5, z * 0.09, 2);
  let r = mix(0.36, 0.7, ss(0.38, 0.66, n)),
    g = mix(0.46, 0.6, ss(0.38, 0.66, n)),
    b = mix(0.2, 0.33, ss(0.38, 0.66, n));
  const v = 0.9 + n2 * 0.2;
  r *= v;
  g *= v;
  b *= v;
  const d = Math.abs(x - riverX(z)),
    w = riverW(z);
  const monte = (1 - ss(w + 10, w + 34, d)) * ss(w * 0.6, w + 4, d) * 0.6;
  r = mix(r, 0.22, monte);
  g = mix(g, 0.33, monte);
  b = mix(b, 0.16, monte);
  const rock = Math.max(ss(0.55, 1.1, sl), ss(38, 70, h) * 0.45);
  r = mix(r, 0.37, rock);
  g = mix(g, 0.34, rock);
  b = mix(b, 0.29, rock);
  const wet = 1 - ss(0.2, 1.6, h);
  r = mix(r, 0.31, wet);
  g = mix(g, 0.26, wet);
  b = mix(b, 0.17, wet);
  {
    const cm = coastM(x, z);
    if (cm > 0 && h > -0.3) {
      const u = z - COASTZ(x);
      let t = cm * (u < -32 ? 0.25 : u < -18 ? 0.42 : 1);
      if (Math.abs(x - MEDANO.x) < 30 && u > -30 && u < -17)
        t = Math.max(t, 0.95 * cm * (1 - ss(20, 30, Math.abs(x - MEDANO.x))));
      r = mix(r, 0.86, t);
      g = mix(g, 0.79, t);
      b = mix(b, 0.62, t);
      const pt = puntaAt(x, z);
      if (pt > 0.25) {
        const q = ss(0.25, 0.6, pt);
        r = mix(r, 0.42, q);
        g = mix(g, 0.4, q);
        b = mix(b, 0.36, q);
      }
    }
  }
  if (h > -0.15) {
    const sa = sandAt(x, z);
    if (sa > 0) {
      r = mix(r, 0.8, sa);
      g = mix(g, 0.7, sa);
      b = mix(b, 0.5, sa);
    }
    const mu = mudAt(x, z);
    if (mu > 0) {
      r = mix(r, 0.22, mu);
      g = mix(g, 0.16, mu);
      b = mix(b, 0.1, mu);
    }
  }
  const rd = roadD(x, z);
  if (rd < 3 && h > -0.1) {
    const t = (1 - ss(1.2, 2.9, rd)) * 0.85;
    r = mix(r, 0.47, t);
    g = mix(g, 0.38, t);
    b = mix(b, 0.27, t);
  }
  if (h < -0.2) {
    const u = ss(-0.2, -2.5, h);
    r = mix(0.34, 0.22, u);
    g = mix(0.31, 0.22, u);
    b = mix(0.22, 0.17, u);
  }

  return [r, g, b];
}
