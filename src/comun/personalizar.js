// ===== PERSONALIZAR CAMIONETA Y AVATAR =====
const TRUCK_COLORS = {
  naranja: 0xd2651f,
  rojo: 0xb5302a,
  azul: 0x2f5f9a,
  verde: 0x3f6a3a,
  amarillo: 0xe0b22a,
  celeste: 0x7fb8d8,
  rosa: 0xe08aa8,
  blanco: 0xe8e4da,
  negro: 0x2a2a2a
};
const PONCHOS = {
  rojo: [0xc8553a, 0xe8c06a],
  azul: [0x3a5a9a, 0xe8e0c0],
  verde: [0x4a7a3a, 0xe8c06a],
  violeta: [0x7a4a9a, 0xf0d080],
  amarillo: [0xe0b030, 0x8a3a2a],
  gris: [0x8a8478, 0xc8553a]
};
const DECOS = {
  nada: 'Nada',
  rayas: 'Rayas',
  llamas: 'Sierras',
  rupestre: 'Arte rupestre',
  nandu: 'Ñandú',
  carpincho: 'Carpincho',
  chaja: 'Chajá',
  yacare: 'Yacaré',
  mulita: 'Mulita',
  tero: 'Tero',
  flores: 'Flores',
  dibujo: 'Mi dibujo'
};
const CANOE_COLORS = {
  madera: 0x553a24,
  clara: 0x8a6440,
  roja: 0x7a2e1e,
  verde: 0x3f5a36,
  azul: 0x2f4f6a,
  negra: 0x262220
};
const CANOE_PAINT = {
  tierra: 0xd67646,
  ocre: 0xecba76,
  blanco: 0xf3ebdd,
  amarillo: 0xf2c94c,
  turquesa: 0x4fb0a8,
  negro: 0x1f160e
};
const CANOE_ART = {
  bigua: 'Biguá',
  yacare: 'Yacaré',
  tararira: 'Tararira',
  carpincho: 'Carpincho',
  nada: 'Sin dibujo',
  dibujo: 'Mi dibujo'
};
const NB_COLORS = {
  verde: 0x3f5a36,
  azul: 0x2f4f7a,
  rojo: 0x8a3a2a,
  violeta: 0x5a3f6a,
  mostaza: 0x8f6f22,
  negro: 0x2a2a2a
};
const ROOFS = {
  nada: 'Nada',
  sombrero: 'Sombrero vaquero',
  gorra: 'Gorra',
  boina: 'Boina',
  gorro: 'Gorro de lana',
  cuernos: 'Cuernos de vaca',
  mate: 'Mate',
  carpa: 'Carpa'
};
const HATS = {
  vaquero: 'Vaquero marrón',
  vaqueron: 'Vaquero negro',
  vaquerob: 'Vaquero blanco',
  gorra: 'Gorra con visera',
  boina: 'Boina',
  gorro: 'Gorro de lana',
  sin: 'Sin nada'
};
const SKINS = {
  indigena: 0x9a6440,
  morena: 0x7a4a2e,
  trigueña: 0xb87e52,
  clara: 0xe2b48c,
  rosada: 0xf0c8a8,
  oscura: 0x4e3020
};
const EXTRAS = {
  bigotes: 'Bigotes cortos',
  bigotesL: 'Bigotes largos',
  chivo: 'Barba de chivo',
  rastas: 'Rastas',
  anteojos: 'Anteojos',
  mate: 'Mate y termo',
  nido: 'Nido de hornero en la cabeza'
};
const HAIRS = {negro: 0x1e1612, castaño: 0x5a3a22, rubio: 0xc8a050, colorado: 0xa8482a, gris: 0x9a948a};
const colv = (v, T, d) =>
  typeof v === 'string' && v[0] === '#' ? parseInt(v.slice(1), 16) : T[v] !== undefined ? T[v] : d;
const hex6 = n => '#' + n.toString(16).padStart(6, '0');
const custom = () => {
  const c = Object.assign(
    {
      body: 'm',
      color: 'naranja',
      deco: 'nada',
      roof: 'nada',
      draw: null,
      poncho: 'rojo',
      hat: 'vaquero',
      skin: 'indigena',
      hair: 'negro',
      extras: []
    },
    SAVE.custom || {}
  );
  if (c.hat === 'ala') c.hat = 'vaquero';
  c.extras = (c.extras || []).map(e => (e === 'gallina' ? 'nido' : e));
  return c;
};
function cowboyHat(G, r, col, band) {
  const bg = new THREE.CylinderGeometry(r, r, r * 0.05, 36, 1),
    p = bg.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i),
      z = p.getZ(i);
    p.setY(i, p.getY(i) + Math.pow(Math.abs(x) / r, 2.2) * r * 0.32 - Math.pow(Math.abs(z) / r, 2) * r * 0.06);
  }
  bg.computeVertexNormals();
  const m = M(col, 0.8, {side: THREE.DoubleSide});
  G.add(new THREE.Mesh(bg, m));
  const pr = [
    [0, 0],
    [r * 0.46, 0],
    [r * 0.48, r * 0.28],
    [r * 0.42, r * 0.5],
    [r * 0.22, r * 0.55],
    [0, r * 0.46]
  ].map(q => new THREE.Vector2(q[0], q[1]));
  const cr = new THREE.Mesh(new THREE.LatheGeometry(pr, 18), m);
  cr.scale.set(1, 1, 1.18);
  G.add(cr);
  const bd = new THREE.Mesh(
    new THREE.CylinderGeometry(r * 0.475, r * 0.475, r * 0.09, 18, 1, true),
    M(band, 0.7, {side: THREE.DoubleSide})
  );
  bd.position.y = r * 0.07;
  bd.scale.set(1, 1, 1.18);
  G.add(bd);
}
const decoCv = document.createElement('canvas');
decoCv.width = 512;
decoCv.height = 96;
const decoTex = new THREE.CanvasTexture(decoCv);
const decoMat = new THREE.MeshStandardMaterial({
  map: decoTex,
  transparent: true,
  roughness: 0.5,
  polygonOffset: true,
  polygonOffsetFactor: -2
});
const DECOP = [1, -1].map(s => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.62), decoMat);
  m.position.set(s * 0.965, 1.06, 0.2);
  m.rotation.y = (s * Math.PI) / 2;
  truck.userData.body.add(m);
  return m;
});
const ROOFG = new THREE.Group();
ROOFG.position.set(0, 2.06, 0.2);
truck.userData.body.add(ROOFG);
function drawDeco(c, done) {
  const x = decoCv.getContext('2d');
  x.clearRect(0, 0, 512, 96);
  const W = 512,
    Hh = 96;
  if (c.deco === 'rayas') {
    x.fillStyle = '#f3ebdd';
    x.fillRect(0, 30, W, 10);
    x.fillStyle = '#1f160e';
    x.fillRect(0, 46, W, 6);
    x.fillStyle = '#f3ebdd';
    x.fillRect(0, 58, W, 10);
  } else if (c.deco === 'llamas') {
    const ridge = (pts, col) => {
      x.fillStyle = col;
      x.beginPath();
      x.moveTo(0, 96);
      pts.forEach(p => x.lineTo(p[0], p[1]));
      x.lineTo(512, 96);
      x.closePath();
      x.fill();
    };
    ridge(
      [
        [0, 60],
        [40, 48],
        [80, 56],
        [130, 30],
        [170, 42],
        [215, 22],
        [260, 40],
        [300, 30],
        [345, 50],
        [390, 34],
        [440, 52],
        [480, 40],
        [512, 50]
      ],
      'rgba(31,22,14,.45)'
    );
    ridge(
      [
        [0, 80],
        [50, 62],
        [95, 72],
        [150, 50],
        [200, 66],
        [250, 46],
        [290, 60],
        [340, 52],
        [390, 70],
        [440, 58],
        [490, 74],
        [512, 68]
      ],
      '#1f160e'
    );
    x.fillStyle = '#f3ebdd';
    x.font = '700 30px Barlow Condensed, sans-serif';
    x.fillText('SAFARI GAUCHO', 30, 30);
  } else if (c.deco === 'rupestre') {
    const R = '#a8432a',
      W2 = '#f3ebdd';
    x.lineCap = x.lineJoin = 'round';
    const L = (pts, col, w) => {
      x.strokeStyle = col;
      x.lineWidth = w || 3;
      x.beginPath();
      pts.forEach((p, i) => (i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])));
      x.stroke();
    };
    const nandu = (ox, oy, col) => {
        L(
          [
            [ox, oy + 14],
            [ox + 14, oy + 14],
            [ox + 18, oy + 2],
            [ox + 22, oy - 6]
          ],
          col
        );
        L(
          [
            [ox + 3, oy + 14],
            [ox + 1, oy + 26]
          ],
          col
        );
        L(
          [
            [ox + 11, oy + 14],
            [ox + 13, oy + 26]
          ],
          col
        );
        L(
          [
            [ox + 22, oy - 6],
            [ox + 27, oy - 5]
          ],
          col
        );
      },
      venado = (ox, oy, col) => {
        L(
          [
            [ox, oy],
            [ox + 24, oy]
          ],
          col
        );
        L(
          [
            [ox + 2, oy],
            [ox, oy + 14]
          ],
          col
        );
        L(
          [
            [ox + 8, oy],
            [ox + 8, oy + 14]
          ],
          col
        );
        L(
          [
            [ox + 18, oy],
            [ox + 18, oy + 14]
          ],
          col
        );
        L(
          [
            [ox + 24, oy],
            [ox + 22, oy + 14]
          ],
          col
        );
        L(
          [
            [ox + 24, oy],
            [ox + 30, oy - 8],
            [ox + 34, oy - 6]
          ],
          col
        );
        L(
          [
            [ox + 30, oy - 8],
            [ox + 28, oy - 16]
          ],
          col
        );
        L(
          [
            [ox + 30, oy - 8],
            [ox + 34, oy - 15]
          ],
          col
        );
      },
      lagarto = (ox, oy, col) => {
        L(
          [
            [ox, oy],
            [ox + 34, oy]
          ],
          col
        );
        L(
          [
            [ox + 8, oy - 7],
            [ox + 8, oy + 7]
          ],
          col
        );
        L(
          [
            [ox + 24, oy - 7],
            [ox + 24, oy + 7]
          ],
          col
        );
        L(
          [
            [ox + 34, oy],
            [ox + 40, oy - 2]
          ],
          col
        );
      },
      ave = (ox, oy, col) => {
        L(
          [
            [ox - 12, oy - 4],
            [ox, oy + 4],
            [ox + 12, oy - 4]
          ],
          col
        );
        L(
          [
            [ox, oy + 4],
            [ox, oy + 12]
          ],
          col
        );
      },
      sol = (ox, oy, col) => {
        x.strokeStyle = col;
        x.lineWidth = 3;
        x.beginPath();
        x.arc(ox, oy, 8, 0, 7);
        x.stroke();
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * 6.283;
          L(
            [
              [ox + Math.cos(a) * 12, oy + Math.sin(a) * 12],
              [ox + Math.cos(a) * 17, oy + Math.sin(a) * 17]
            ],
            col,
            2
          );
        }
      },
      huella = (ox, oy, col) => {
        x.fillStyle = col;
        x.beginPath();
        x.ellipse(ox, oy, 5, 4, 0, 0, 7);
        x.fill();
        for (const [a, b] of [
          [-6, -6],
          [-2, -9],
          [2, -9],
          [6, -6]
        ]) {
          x.beginPath();
          x.arc(ox + a, oy + b, 1.8, 0, 7);
          x.fill();
        }
      },
      persona = (ox, oy, col) => {
        x.strokeStyle = col;
        x.lineWidth = 3;
        x.beginPath();
        x.arc(ox, oy - 12, 3.5, 0, 7);
        x.stroke();
        L(
          [
            [ox, oy - 8],
            [ox, oy + 4]
          ],
          col
        );
        L(
          [
            [ox - 7, oy - 6],
            [ox, oy - 3],
            [ox + 7, oy - 6]
          ],
          col
        );
        L(
          [
            [ox, oy + 4],
            [ox - 5, oy + 14]
          ],
          col
        );
        L(
          [
            [ox, oy + 4],
            [ox + 5, oy + 14]
          ],
          col
        );
      },
      zig = (ox, oy, col) =>
        L(
          [
            [ox, oy],
            [ox + 8, oy - 6],
            [ox + 16, oy],
            [ox + 24, oy - 6],
            [ox + 32, oy],
            [ox + 40, oy - 6]
          ],
          col,
          2.5
        );
    [
      [nandu, 20, 40, R],
      [ave, 80, 16, W2],
      [venado, 110, 46, W2],
      [huella, 165, 22, R],
      [persona, 190, 58, R],
      [lagarto, 215, 30, W2],
      [sol, 290, 30, R],
      [zig, 320, 74, W2],
      [nandu, 350, 44, W2],
      [ave, 410, 20, R],
      [venado, 425, 52, R],
      [huella, 480, 30, W2],
      [zig, 40, 84, R],
      [huella, 140, 80, W2],
      [ave, 250, 82, R],
      [persona, 470, 74, W2]
    ].forEach(([fn, a, b, col]) => fn(a, b, col));
  } else if (c.deco === 'nandu') {
    x.fillStyle = '#1f160e';
    x.save();
    x.translate(256, 10);
    x.beginPath();
    x.ellipse(0, 50, 40, 22, 0, 0, 7);
    x.fill();
    x.fillRect(22, 0, 7, 44);
    x.beginPath();
    x.ellipse(32, 4, 10, 7, 0, 0, 7);
    x.fill();
    x.fillRect(-12, 66, 5, 24);
    x.fillRect(6, 66, 5, 24);
    x.beginPath();
    x.moveTo(40, 4);
    x.lineTo(52, 6);
    x.lineTo(40, 8);
    x.fill();
    x.restore();
    x.fillStyle = '#f3ebdd';
    x.font = '700 30px Barlow Condensed, sans-serif';
    x.fillText('SAFARI GAUCHO', 30, 60);
  } else if (['carpincho', 'chaja', 'yacare', 'mulita', 'tero'].includes(c.deco)) {
    const D = '#1f160e',
      E = (cx, cy, rx, ry, r) => {
        x.beginPath();
        x.ellipse(cx, cy, rx, ry, r || 0, 0, 7);
        x.fill();
      },
      P = pts => {
        x.beginPath();
        pts.forEach(p => x.lineTo(p[0], p[1]));
        x.closePath();
        x.fill();
      },
      L = (a, b, c2, d, w) => {
        x.lineWidth = w;
        x.lineCap = 'round';
        x.beginPath();
        x.moveTo(a, b);
        x.lineTo(c2, d);
        x.stroke();
      };
    x.fillStyle = x.strokeStyle = D;
    x.save();
    x.translate({yacare: 120}[c.deco] || 100, 0);
    if (c.deco === 'carpincho') {
      E(248, 56, 64, 26);
      E(312, 44, 28, 19, -0.2);
      P([
        [322, 34],
        [350, 40],
        [350, 56],
        [326, 60]
      ]);
      E(300, 27, 6, 7);
      [
        [204, 70],
        [230, 74],
        [266, 74],
        [292, 70]
      ].forEach(p => x.fillRect(p[0], p[1], 11, 20));
    } else if (c.deco === 'chaja') {
      E(236, 50, 44, 20, -0.1);
      P([
        [196, 46],
        [168, 60],
        [200, 58]
      ]);
      L(266, 42, 284, 14, 11);
      E(290, 12, 11, 9);
      P([
        [298, 10],
        [312, 14],
        [298, 17]
      ]);
      L(284, 6, 276, 0, 3);
      L(232, 66, 228, 94, 4);
      L(250, 66, 256, 94, 4);
    } else if (c.deco === 'yacare') {
      E(250, 60, 74, 14);
      P([
        [312, 52],
        [372, 58],
        [372, 66],
        [312, 70]
      ]);
      P([
        [182, 54],
        [110, 64],
        [182, 68]
      ]);
      [
        [210, 70],
        [236, 72],
        [270, 72],
        [296, 70]
      ].forEach((p, i) => {
        L(p[0], p[1], p[0] + (i % 2 ? 8 : -8), p[1] + 14, 7);
      });
      x.fillStyle = '#f3ebdd';
      for (let i = 0; i < 7; i++)
        P([
          [196 + i * 17, 47],
          [203 + i * 17, 40],
          [210 + i * 17, 47]
        ]);
      x.fillStyle = D;
      E(338, 55, 3, 3);
    } else if (c.deco === 'mulita') {
      x.beginPath();
      x.ellipse(250, 70, 52, 40, 0, Math.PI, 0);
      x.fill();
      P([
        [298, 56],
        [338, 70],
        [298, 72]
      ]);
      E(300, 48, 5, 8, 0.3);
      P([
        [200, 62],
        [160, 72],
        [200, 70]
      ]);
      [
        [214, 70],
        [236, 70],
        [262, 70],
        [284, 70]
      ].forEach(p => x.fillRect(p[0], p[1], 10, 18));
      x.strokeStyle = '#f3ebdd';
      x.lineWidth = 3;
      for (const dx of [-16, 0, 16]) {
        x.beginPath();
        x.moveTo(250 + dx, 32);
        x.lineTo(250 + dx, 70);
        x.stroke();
      }
    } else if (c.deco === 'tero') {
      E(246, 48, 34, 16, -0.15);
      P([
        [214, 48],
        [188, 56],
        [216, 56]
      ]);
      E(282, 32, 10, 9);
      L(276, 26, 258, 18, 3);
      L(290, 32, 306, 35, 4);
      L(242, 62, 238, 94, 4);
      L(254, 62, 260, 94, 4);
    }
    x.restore();
    x.fillStyle = '#f3ebdd';
    x.font = '700 30px Barlow Condensed, sans-serif';
    x.fillText('SAFARI GAUCHO', 30, 60);
  } else if (c.deco === 'flores') {
    const C = ['#ff3fa4', '#ff8a1a', '#ffd23a', '#29c4b4', '#8a4dff'];
    x.lineCap = 'round';
    x.strokeStyle = '#29c4b4';
    x.lineWidth = 5;
    x.beginPath();
    for (let px = 0; px <= W; px += 4) {
      const py = 56 + Math.sin(px / 38) * 20;
      px ? x.lineTo(px, py) : x.moveTo(px, py);
    }
    x.stroke();
    x.strokeStyle = '#8a4dff';
    x.lineWidth = 3;
    x.beginPath();
    for (let px = 0; px <= W; px += 4) {
      const py = 40 + Math.sin(px / 38 + 2.4) * 22;
      px ? x.lineTo(px, py) : x.moveTo(px, py);
    }
    x.stroke();
    const spi = (cx, cy, r, col) => {
      x.strokeStyle = col;
      x.lineWidth = 3;
      x.beginPath();
      for (let a = 0; a < 15; a += 0.2) {
        const rr = (r * a) / 15;
        x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
      }
      x.stroke();
    };
    const flor = (cx, cy, r, k) => {
      for (let ring = 0; ring < 3; ring++) {
        const n = 7 + ring * 3,
          rr = r * (1 - ring * 0.3),
          col = C[(k + ring * 2) % 5];
        x.fillStyle = col;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * 6.283 + ring * 0.35;
          x.beginPath();
          x.ellipse(cx + Math.cos(a) * rr * 0.55, cy + Math.sin(a) * rr * 0.55, rr * 0.46, rr * 0.2, a, 0, 7);
          x.fill();
        }
      }
      x.fillStyle = C[(k + 1) % 5];
      x.beginPath();
      x.arc(cx, cy, r * 0.3, 0, 7);
      x.fill();
      x.strokeStyle = '#1f160e';
      x.lineWidth = 2;
      x.beginPath();
      x.arc(cx, cy, r * 0.22, 0, 7);
      x.stroke();
      x.fillStyle = '#1f160e';
      x.beginPath();
      x.ellipse(cx, cy, r * 0.15, r * 0.09, 0, 0, 7);
      x.fill();
      x.fillStyle = C[(k + 3) % 5];
      x.beginPath();
      x.arc(cx, cy, r * 0.06, 0, 7);
      x.fill();
    };
    spi(122, 22, 14, '#ff3fa4');
    spi(392, 76, 15, '#ffd23a');
    spi(300, 84, 10, '#ff8a1a');
    spi(196, 16, 10, '#29c4b4');
    [
      [160, 50, 42, 0],
      [258, 44, 48, 1],
      [356, 50, 42, 2],
      [210, 80, 17, 3],
      [312, 18, 16, 4]
    ].forEach(q => flor(...q));
    for (let i = 0; i < 26; i++) {
      const px = 140 + ((i * 53) % 230),
        py = 8 + ((i * 37) % 80);
      x.fillStyle = C[i % 5];
      x.beginPath();
      x.arc(px, py, 2.5, 0, 7);
      x.fill();
    }
  } else if (c.deco === 'dibujo' && c.draw) {
    const im = new Image();
    im.onload = () => {
      x.clearRect(0, 0, W, Hh);
      x.drawImage(im, 0, 0, W, Hh);
      decoTex.needsUpdate = true;
    };
    im.src = c.draw;
  }
  decoTex.needsUpdate = true;
}
function buildRoof(type, rc) {
  if (['vaqueron', 'vaquerob', 'lona', 'lonacountry', 'lonapescador'].includes(type)) type = 'sombrero';
  while (ROOFG.children.length) ROOFG.remove(ROOFG.children[0]);
  const G = ROOFG,
    RC = d => (rc ? colv(rc, {}, d) : d);
  (truck.userData.crates || []).forEach((c, i) => {
    c.visible = type === 'nada';
    if (!c.userData.c0) c.userData.c0 = c.material.color.getHex();
    c.material.color.setHex(rc ? RC(0) : c.userData.c0);
  });
  if (type === 'sombrero') {
    const hg2 = new THREE.Group();
    hg2.position.y = 0.08;
    G.add(hg2);
    cowboyHat(hg2, 1.3, RC(0x8a5a32), 0x3a2414);
  } else if (type === 'cuernos') {
    const hm = M(0xf2ead8, 0.6);
    for (const s of [-1, 1]) {
      const c1 = part(CONE, hm, s * 0.75, 0.32, -0.4, 0.12, 0.7, 0.12, G);
      c1.rotation.z = -s * 1.05;
      const c2 = part(CONE, M(0x3a2a1a, 0.6), s * 1.06, 0.6, -0.4, 0.06, 0.18, 0.06, G);
      c2.rotation.z = -s * 0.35;
    }
    part(BOX, M(RC(0x6a4a2e), 0.8), 0, 0.08, -0.4, 1.3, 0.14, 0.3, G);
  } else if (['gorra', 'boina', 'gorro', 'lona', 'lonacountry', 'lonapescador'].includes(type)) {
    const hg = new THREE.Group();
    hg.scale.setScalar(3.6);
    hg.position.set(
      0,
      {gorra: 0.3, boina: 0.16, gorro: 0.6, lona: 0.36, lonacountry: 0.36, lonapescador: 0.36}[type],
      0
    );
    G.add(hg);
    hatShape(hg, type, rc);
    hg.traverse(o => {
      if (o.isMesh) o.castShadow = true;
    });
  } else if (type === 'mate') {
    const gm = mateMat(RC(0x9a7a4a));
    part(SPH, gm, 0, 0.5, 0, 0.55, 0.62, 0.55, G);
    part(CYL, M(0x5a3a22, 0.8), 0, 0.03, 0, 0.32, 0.06, 0.32, G);
    part(CYL, M(0xc8b080, 0.6, {metalness: 0.4}), 0, 1.02, 0, 0.4, 0.12, 0.4, G);
    part(CYL, M(0x3f6a2a, 0.9), 0, 1.1, 0, 0.36, 0.04, 0.36, G);
    const bo = part(CYL, M(0xd8d0c0, 0.3, {metalness: 0.8}), 0.15, 1.4, 0, 0.035, 1.0, 0.035, G);
    bo.rotation.z = -0.3;
  } else if (type === 'carpa') {
    const tm = M(RC(0x4a7a5a), 0.8, {side: THREE.DoubleSide});
    const geo = new THREE.CylinderGeometry(0.7, 0.7, 2, 3, 1, false);
    geo.rotateZ(Math.PI / 2);
    geo.rotateX(Math.PI / 2);
    const m = new THREE.Mesh(geo, tm);
    m.rotation.set(Math.PI, 0, 0);
    m.position.set(0, 0.36, 0);
    m.scale.set(1, 0.85, 1);
    G.add(m);
  }
  G.traverse(o => {
    if (o.isMesh) o.castShadow = true;
  });
}
function buildHat(type, hc) {
  const hg = AV.userData.hat;
  while (hg.children.length) hg.remove(hg.children[0]);
  hatShape(hg, type, hc);
}
function hatShape(hg, type, hc) {
  if (['lona', 'lonacountry', 'lonapescador'].includes(type)) type = 'vaquero';
  const HC = d => (hc ? colv(hc, {}, d) : d);
  if (type === 'vaquero' || type === 'ala') cowboyHat(hg, 0.36, HC(0x8a5a32), 0x3a2414);
  else if (type === 'vaqueron') cowboyHat(hg, 0.36, HC(0x1e1c1a), 0xb08a4a);
  else if (type === 'vaquerob') cowboyHat(hg, 0.36, HC(0xe8dcc0), 0x5a3a22);
  else if (type === 'lonacountry' || type === 'lonapescador' || type === 'lona') {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const x = c.getContext('2d');
    x.fillStyle = '#fff';
    x.fillRect(0, 0, 128, 128);
    x.strokeStyle = 'rgba(0,0,0,.18)';
    x.setLineDash([5, 4]);
    x.lineWidth = 2;
    for (let k = 16; k < 128; k += 38) {
      x.beginPath();
      x.moveTo(0, k);
      x.lineTo(128, k + 6);
      x.stroke();
    }
    x.setLineDash([]);
    x.fillStyle = 'rgba(0,0,0,.06)';
    for (let k = 0; k < 30; k++) x.fillRect(Math.random() * 128, Math.random() * 128, 6, 2);
    const tx = new THREE.CanvasTexture(c);
    const base = hc ? colv(hc, {}, 0x6e7a66) : 0x6e7a66;
    cowboyHat(hg, 0.36, base, 0x3e4636);
    hg.traverse(o => {
      if (o.isMesh && o.material && o.material.color && o.material.color.getHex() === new THREE.Color(base).getHex()) {
        o.material = o.material.clone();
        o.material.map = tx;
        o.material.roughness = 0.9;
        o.material.needsUpdate = true;
      }
    });
  } else if (type === 'gorra') {
    const cm = M(HC(0x2f5f9a), 0.8);
    const cg = new THREE.SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2);
    const cr = new THREE.Mesh(cg, cm);
    cr.scale.set(0.2, 0.15, 0.21);
    cr.position.y = -0.05;
    cr.castShadow = true;
    hg.add(cr);
    const vg = new THREE.CylinderGeometry(0.19, 0.19, 0.012, 20, 1, false, Math.PI * 0.62, Math.PI * 0.76);
    const vs = new THREE.Mesh(vg, cm);
    vs.scale.set(1.05, 1, 1.6);
    vs.position.set(0, -0.045, 0.02);
    vs.rotation.x = -0.12;
    vs.castShadow = true;
    hg.add(vs);
    part(CYL, M(0xf3ebdd, 0.8), 0, 0.1, 0, 0.018, 0.015, 0.018, hg);
  } else if (type === 'boina') {
    const bm = M(HC(0x1f2430), 0.9);
    part(CYL, bm, 0, -0.01, 0, 0.23, 0.06, 0.23, hg);
    part(SPH, bm, 0, 0.03, 0, 0.22, 0.06, 0.22, hg);
    part(CYL, bm, 0, 0.08, 0, 0.015, 0.04, 0.015, hg);
  } else if (type === 'gorro') {
    const wm = M(HC(0xc8553a), 0.95);
    part(SPH, wm, 0, -0.02, 0, 0.215, 0.17, 0.215, hg);
    part(CYL, M(0xe8c06a, 0.95), 0, -0.08, 0, 0.218, 0.05, 0.218, hg);
    part(SPH, M(0xf3ebdd, 0.95), 0, 0.16, 0, 0.06, 0.06, 0.06, hg);
  }
}
function buildExtras(list) {
  const U = AV.userData;
  if (!U.extras) {
    U.extras = new THREE.Group();
    U.head.add(U.extras);
    U.handX = new THREE.Group();
    U.handX.position.y = -0.36;
    U.arms[1].add(U.handX);
  }
  [U.extras, U.handX].forEach(g => {
    while (g.children.length) g.remove(g.children[0]);
  });
  const E = U.extras,
    k = M(0x2a1a10, 0.8);
  const hm = AV.userData.mats.hair;
  if (list.includes('bigotes'))
    for (const s of [-1, 1]) {
      const b = part(SPH, hm, s * 0.04, -0.07, -0.18, 0.045, 0.016, 0.02, E);
      b.rotation.z = s * 0.35;
    }
  if (list.includes('bigotesL'))
    for (const s of [-1, 1]) {
      const b = part(SPH, hm, s * 0.035, -0.07, -0.18, 0.04, 0.016, 0.02, E);
      b.rotation.z = s * 0.25;
      const l = part(CYL, hm, s * 0.065, -0.12, -0.17, 0.011, 0.11, 0.011, E);
      l.rotation.z = -s * 0.12;
    }
  if (list.includes('chivo')) {
    const c = part(CONE, hm, 0, -0.15, -0.15, 0.035, 0.1, 0.03, E);
    c.rotation.x = Math.PI + 0.25;
  }
  if (list.includes('rastas'))
    for (let i = 0; i < 14; i++) {
      const a = Math.PI * (0.15 + (i / 13) * 0.7),
        x = Math.cos(a) * 0.17,
        z = Math.sin(a) * 0.15 + 0.02,
        r = part(CYL, hm, x, -0.1, z, 0.022, 0.32, 0.022, E);
      r.rotation.z = x * 0.6;
      r.rotation.x = -0.15;
    }
  if (list.includes('anteojos')) {
    const gm = M(0x1a1a1a, 0.4);
    for (const s of [-1, 1]) {
      const r = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.008, 6, 14), gm);
      r.position.set(s * 0.062, 0.015, -0.18);
      E.add(r);
    }
    part(BOX, gm, 0, 0.017, -0.185, 0.04, 0.008, 0.008, E);
  }
  if (list.includes('nido')) {
    const top =
        {vaquero: 0.36, vaqueron: 0.36, vaquerob: 0.36, gorra: 0.27, boina: 0.26, gorro: 0.33, sin: 0.2}[
          custom().hat
        ] || 0.3,
      ng = new THREE.Group();
    ng.position.set(0, top, 0);
    E.add(ng);
    const mud = M(0x9a6a42, 0.95);
    part(SPH, mud, 0, 0.07, 0, 0.13, 0.1, 0.11, ng);
    part(SPH, mud, 0.05, 0.05, 0.02, 0.1, 0.07, 0.08, ng);
    part(SPH, M(0x1a120c, 1), 0.12, 0.07, -0.02, 0.01, 0.035, 0.03, ng);
    const hb = new THREE.Group();
    hb.position.set(-0.1, 0.13, 0.02);
    ng.add(hb);
    part(SPH, M(0xa8652f, 0.7), 0, 0, 0, 0.025, 0.025, 0.04, hb);
    part(SPH, M(0x9a5e32, 0.7), 0, 0.025, -0.03, 0.018, 0.018, 0.018, hb);
    part(CONE, M(0x5a4a3a), 0, 0.025, -0.055, 0.005, 0.02, 0.005, hb).rotation.x = -Math.PI / 2;
  }
  if (list.includes('mate')) {
    const gm = mateMat(0x9a7a4a),
      mt = new THREE.Group();
    mt.position.set(0, -0.03, -0.1);
    mt.rotation.x = -0.75;
    U.handX.add(mt);
    part(SPH, gm, 0, 0, 0, 0.065, 0.075, 0.065, mt);
    part(CYL, M(0xc8b080, 0.4, {metalness: 0.5}), 0, 0.06, 0, 0.048, 0.02, 0.048, mt);
    part(CYL, M(0x5f9a2e, 0.9), 0, 0.07, 0, 0.043, 0.012, 0.043, mt);
    const bm = M(0xd8d4c8, 0.35, {metalness: 0.35}),
      bo = part(CYL, bm, 0.02, 0.15, -0.02, 0.011, 0.2, 0.011, mt);
    bo.rotation.set(-0.2, 0, -0.18);
    part(CYL, bm, 0.04, 0.25, -0.04, 0.014, 0.022, 0.014, mt);
    if (!U.termo) {
      U.termo = new THREE.Group();
      U.torso.add(U.termo);
    }
    while (U.termo.children.length) U.termo.remove(U.termo.children[0]);
    U.termo.position.set(-0.17, 0.14, -0.16);
    U.termo.rotation.set(-0.15, 0, 0.32);
    part(CYL, M(0x3f7a4a, 0.5, {metalness: 0.3}), 0, 0, 0, 0.043, 0.26, 0.043, U.termo);
    part(CYL, M(0xd8d0c0, 0.3, {metalness: 0.8}), 0, 0.15, 0, 0.034, 0.05, 0.034, U.termo);
    part(CYL, M(0x2a2a2a, 0.6), 0, 0.185, 0, 0.03, 0.03, 0.03, U.termo);
  } else if (U.termo) {
    while (U.termo.children.length) U.termo.remove(U.termo.children[0]);
  }
  AV.traverse(o => {
    if (o.isMesh) o.castShadow = true;
  });
}
function applyBody(c) {
  const U = AV.userData;
  if (!U.fem) {
    U.fem = new THREE.Group();
    U.head.add(U.fem);
  }
  const F = U.fem;
  while (F.children.length) F.remove(F.children[0]);
  const f = c.body === 'f';
  U.torso.scale.set(f ? 0.9 : 1, 1, f ? 0.92 : 1);
  if (!f) return;
  const hm = U.mats.hair;
  part(SPH, hm, 0, -0.02, 0.08, 0.19, 0.22, 0.15, F);
  const tr = new THREE.Group();
  tr.position.set(0, -0.05, 0.17);
  tr.rotation.x = 0.35;
  F.add(tr);
  for (let k = 0; k < 5; k++) part(SPH, hm, 0, -k * 0.07, 0, 0.045 - k * 0.004, 0.045, 0.045 - k * 0.004, tr);
  part(SPH, M(0xc8302a, 0.6), 0, -0.36, 0, 0.03, 0.02, 0.03, tr);
  part(SPH, M(0xb0504a, 0.6), 0, -0.1, -0.172, 0.03, 0.009, 0.008, F);
  for (const sd of [-1, 1]) {
    const l = part(BOX, M(0x1a120c), sd * 0.072, 0.035, -0.168, 0.03, 0.004, 0.004, F);
    l.rotation.z = sd * 0.25;
  }
}

function canoeEstela() {
  const L = [];
  for (const sd of [-1, 1])
    for (let kk = 0; kk < 7; kk++) {
      const t0 = 0.04 + kk * 0.085,
        t1 = t0 + 0.05,
        o = 0.05;
      L.push(
        [
          [sd * (o + t0 * 0.25), t0],
          [sd * (o + t1 * 0.25), t1],
          [sd * (o + t1 * 0.25 + 0.012), t1],
          [sd * (o + t0 * 0.25 + 0.012), t0]
        ].map(([x, t]) => [x * 0.8, -1.07 + t * 0.8])
      );
    }
  return L;
}
const estBig = ([x, z]) => [256 + (x / (0.56 * 1.5)) * 512, ((z + 1.69) / 3.38) * 1190],
  estStrip = p => {
    const [cx, cy] = estBig(p);
    return [((560 - cy + 540) * 512) / 1080, ((cx - 256 + 175) * 96) / 350];
  };
function drawCanoeArt(k, dr, c) {
  if (!CANOE.artCv) return;
  c = c || {};
  const cv = CANOE.artCv,
    g = cv.getContext('2d'),
    rgba = (v, a) => 'rgba(' + ((v >> 16) & 255) + ',' + ((v >> 8) & 255) + ',' + (v & 255) + ',' + a + ')',
    red = rgba(colv(c.canoep, CANOE_PAINT, 0xd67646), 0.95),
    och = rgba(colv(c.canoep2, CANOE_PAINT, 0xecba76), 0.95);
  if (CANOE.matBark) {
    const v = colv(c.canoec, CANOE_COLORS, 0x553a24);
    CANOE.matBark.color.setHex(v);
    CANOE.matInner.color.setHex(
      ((((v >> 16) & 255) * 0.6) << 16) | ((((v >> 8) & 255) * 0.6) << 8) | (((v & 255) * 0.6) | 0)
    );
  }
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.clearRect(0, 0, cv.width, cv.height);
  const big = k === 'dibujo' && !!dr;
  if (CANOE.artPl) {
    CANOE.artPl.scale.set(big ? 1.5 : 1, big ? 2.6 : 1, 1);
    CANOE.artPl.position.copy(CANOE.artP0);
    CANOE.artPl.position.y = -0.095;
    if (big) CANOE.artPl.position.z = 0;
  }
  const tri = (pts, col) => {
      g.fillStyle = col;
      g.beginPath();
      pts.forEach(p => g.lineTo(p[0], p[1]));
      g.closePath();
      g.fill();
    },
    el = (x, y, rx, ry, col) => {
      g.fillStyle = col;
      g.beginPath();
      g.ellipse(x, y, rx, ry, 0, 0, 7);
      g.fill();
    };
  if (big) {
    g.fillStyle = och;
    for (const q of canoeEstela()) {
      g.beginPath();
      q.forEach(p => {
        const m = estBig(p);
        g.lineTo(m[0], m[1]);
      });
      g.closePath();
      g.fill();
    }
    const im = new Image();
    im.onload = () => {
      g.save();
      g.translate(256, 560);
      g.rotate(-Math.PI / 2);
      g.drawImage(im, -540, -175, 1080, 350);
      g.restore();
      CANOE.artTex.needsUpdate = true;
    };
    im.src = dr;
    CANOE.artTex.needsUpdate = true;
    return;
  }
  const S = 512 / 0.56;
  g.setTransform(S, 0, 0, S, 0, 0);
  g.translate(0.28, 0.3);
  g.scale(0.8, 0.8);
  if (!k || k === 'bigua') {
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
    for (const sd of [-1, 1])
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
  } else if (k === 'yacare') {
    el(0, 0.02, 0.05, 0.13, red);
    el(0, -0.15, 0.04, 0.06, red);
    el(0, -0.225, 0.022, 0.05, red);
    for (const sx of [-1, 1]) {
      el(sx * 0.03, -0.15, 0.012, 0.012, red);
      el(sx * 0.03, -0.15, 0.005, 0.005, och);
      tri(
        [
          [sx * 0.04, -0.09],
          [sx * 0.1, -0.13],
          [sx * 0.115, -0.11],
          [sx * 0.05, -0.06]
        ],
        red
      );
      tri(
        [
          [sx * 0.04, 0.08],
          [sx * 0.1, 0.1],
          [sx * 0.11, 0.13],
          [sx * 0.05, 0.12]
        ],
        red
      );
    }
    tri(
      [
        [-0.03, 0.12],
        [0, 0.36],
        [0.03, 0.12]
      ],
      red
    );
    for (let i = 0; i < 8; i++) {
      const y = -0.06 + i * 0.045,
        w = 0.012 - i * 0.0008;
      tri(
        [
          [-w, y],
          [0, y - 0.022],
          [w, y]
        ],
        och
      );
    }
  } else if (k === 'tararira') {
    el(0, 0.02, 0.048, 0.19, red);
    el(0, -0.16, 0.058, 0.075, red);
    el(0, 0.23, 0.05, 0.045, red);
    for (const sx of [-1, 1])
      tri(
        [
          [sx * 0.04, -0.08],
          [sx * 0.1, -0.05],
          [sx * 0.045, -0.02]
        ],
        red
      );
    for (const sx of [-1, 1])
      tri(
        [
          [sx * 0.035, 0.1],
          [sx * 0.08, 0.13],
          [sx * 0.035, 0.15]
        ],
        red
      );
    g.strokeStyle = och;
    g.lineWidth = 0.008;
    g.beginPath();
    g.moveTo(-0.04, -0.205);
    g.quadraticCurveTo(0, -0.24, 0.04, -0.205);
    g.stroke();
    el(-0.026, -0.17, 0.008, 0.008, och);
    el(0.026, -0.17, 0.008, 0.008, och);
    for (let i = 0; i < 6; i++) el(i % 2 ? 0.018 : -0.018, -0.06 + i * 0.05, 0.01, 0.014, och);
  } else if (k === 'carpincho') {
    el(0, 0.03, 0.09, 0.16, red);
    el(0, -0.16, 0.055, 0.075, red);
    el(-0.035, -0.21, 0.014, 0.014, red);
    el(0.035, -0.21, 0.014, 0.014, red);
    for (const sx of [-1, 1]) for (const y of [-0.06, 0.13]) el(sx * 0.085, y, 0.025, 0.03, red);
    el(-0.02, -0.19, 0.007, 0.007, och);
    el(0.02, -0.19, 0.007, 0.007, och);
  }
  if (k !== 'nada')
    for (const sd of [-1, 1])
      for (let kk = 0; kk < 7; kk++) {
        const t0 = 0.04 + kk * 0.085,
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
  g.fillStyle = och;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.font = '700 .075px "Barlow Condensed", "Arial Narrow", sans-serif';
  g.fillText('SAFARI', 0, 0.5);
  g.fillText('GAUCHO', 0, 0.585);
  CANOE.artTex.needsUpdate = true;
}
function applyNbCol(c) {
  if (typeof NBK === 'undefined') return;
  const n = NBK.find(q => q.id === 'mio');
  if (!n) return;
  if (!n.col0) n.col0 = [n.col, n.b3, n.band];
  if (!c.nbcol) {
    [n.col, n.b3, n.band] = n.col0;
  } else {
    const v = colv(c.nbcol, NB_COLORS, 0x3f5a36),
      d = ((((v >> 16) & 255) * 0.45) << 16) | ((((v >> 8) & 255) * 0.45) << 8) | (((v & 255) * 0.45) | 0);
    n.col = '#' + v.toString(16).padStart(6, '0');
    n.b3 = v;
    n.band = d;
  }
  try {
    nbTally();
    updateBed();
  } catch (e) {}
}

let DEF_DIARY = null;
function defaultDiaryDraw() {
  if (DEF_DIARY) return DEF_DIARY;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 96;
  const x = c.getContext('2d');
  x.lineCap = x.lineJoin = 'round';
  const R = '#a8432a',
    O = '#c8903a',
    K = '#2a1a10';
  x.strokeStyle = K;
  x.lineWidth = 4;
  x.beginPath();
  x.moveTo(20, 78);
  x.lineTo(90, 44);
  x.lineTo(130, 60);
  x.lineTo(200, 24);
  x.lineTo(255, 56);
  x.lineTo(300, 38);
  x.lineTo(360, 70);
  x.stroke();
  x.strokeStyle = O;
  x.lineWidth = 3;
  x.beginPath();
  x.moveTo(60, 82);
  x.lineTo(130, 66);
  x.lineTo(180, 74);
  x.stroke();
  x.strokeStyle = R;
  x.lineWidth = 4;
  x.beginPath();
  x.arc(430, 38, 18, 0, 7);
  x.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 6.283;
    x.beginPath();
    x.moveTo(430 + Math.cos(a) * 25, 38 + Math.sin(a) * 25);
    x.lineTo(430 + Math.cos(a) * 34, 38 + Math.sin(a) * 34);
    x.stroke();
  }
  x.strokeStyle = K;
  x.lineWidth = 3;
  for (const [bx, by] of [
    [230, 14],
    [255, 8]
  ]) {
    x.beginPath();
    x.moveTo(bx - 8, by);
    x.quadraticCurveTo(bx - 4, by - 5, bx, by);
    x.quadraticCurveTo(bx + 4, by - 5, bx + 8, by);
    x.stroke();
  }
  x.strokeStyle = O;
  x.lineWidth = 3;
  x.beginPath();
  for (let px = 380; px <= 500; px += 4) {
    const py = 84 + Math.sin(px / 9) * 3;
    px === 380 ? x.moveTo(px, py) : x.lineTo(px, py);
  }
  x.stroke();
  DEF_DIARY = c.toDataURL();
  return DEF_DIARY;
}
function wrapTx(g, t, x, y, w, lh) {
  const ws = t.replace(/<[^>]+>/g, '').split(' ');
  let ln = '';
  for (const wd of ws) {
    const tt = ln ? ln + ' ' + wd : wd;
    if (g.measureText(tt).width > w && ln) {
      g.fillText(ln, x, y);
      y += lh;
      ln = wd;
    } else ln = tt;
  }
  if (ln) {
    g.fillText(ln, x, y);
    y += lh;
  }
  return y;
}
function nbBookTex() {
  const B = CUST.book;
  if (!B) return;
  const c = custom(),
    col = hex6(colv(c.nbcol, NB_COLORS, 0x3f5a36)),
    dr = c.diaryDraw || defaultDiaryDraw(),
    p = PROFS.list.find(q => q.id === PROFS.current),
    nm = (p && p.name) || '';
  const im = new Image();
  im.onload = () => {
    {
      const g = B.userData.cg;
      g.fillStyle = col;
      g.fillRect(0, 0, 512, 683);
      g.fillStyle = 'rgba(0,0,0,.25)';
      g.fillRect(0, 0, 34, 683);
      g.fillStyle = 'rgba(0,0,0,.45)';
      g.fillRect(430, 0, 22, 683);
      g.fillStyle = '#f3ebdd';
      g.textAlign = 'center';
      g.font = "700 54px 'Barlow Condensed',sans-serif";
      g.fillText('Cuaderno', 240, 110);
      g.fillText('de campo', 240, 168);
      g.fillStyle = '#f3e8cc';
      g.fillRect(70, 250, 340, 90);
      g.drawImage(im, 74, 254, 332, 82);
      if (nm) {
        g.fillStyle = '#f3ebdd';
        g.font = 'italic 34px Georgia,serif';
        g.fillText(nm, 240, 600);
      }
      B.userData.ct.needsUpdate = true;
    }
    {
      const g = B.userData.pg;
      g.fillStyle = '#f3e8cc';
      g.fillRect(0, 0, 512, 683);
      g.fillStyle = '#3a2a1a';
      g.textAlign = 'left';
      g.font = "700 40px 'Barlow Condensed',sans-serif";
      g.fillText('✍ Diario', 40, 70);
      g.font = 'italic 24px Georgia,serif';
      let y = 118;
      const D = [
        'Llegué a las sierras del este con la camioneta, la cámara y este cuaderno. Quiero fotografiar los bichos de acá, en su lugar y sin molestarlos.',
        'Tengo esta libreta vieja de un naturalista, llena de dibujos de bichos: la Libreta de fauna. Si la llevo abierta, me va dando pistas de los bichos que hay cerca.'
      ];
      for (const t of D) {
        y = wrapTx(g, t, 40, y, 432, 31) + 14;
      }
      g.drawImage(im, 40, y, 432, 81);
      y += 120;
      if (nm) {
        g.textAlign = 'right';
        g.fillText('— ' + nm, 472, y);
      }
      B.userData.pt.needsUpdate = true;
    }
  };
  im.src = dr;
}
function nbBook3D() {
  if (CUST.book) return CUST.book;
  const G = new THREE.Group(),
    W = 0.9,
    HH = 1.2,
    TK = 0.09;
  const mkC = () => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 683;
    return c;
  };
  const cc = mkC(),
    pc = mkC(),
    ct = new THREE.CanvasTexture(cc),
    pt = new THREE.CanvasTexture(pc);
  const coverM = new THREE.MeshStandardMaterial({map: ct, roughness: 0.85}),
    edgeM = M(0x2a2420, 0.9),
    inM = M(0xe8dcc0, 0.95),
    pageM = new THREE.MeshStandardMaterial({map: pt, roughness: 0.95});
  const back = new THREE.Mesh(new THREE.BoxGeometry(W, HH, 0.025), [edgeM, edgeM, edgeM, edgeM, inM, coverM]);
  back.position.z = -TK / 2;
  G.add(back);
  const pages = new THREE.Mesh(new THREE.BoxGeometry(W * 0.96, HH * 0.96, TK * 0.8), M(0xf3ebdd, 0.95));
  G.add(pages);
  const pp = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.94, HH * 0.94), pageM);
  pp.position.z = TK * 0.41;
  G.add(pp);
  const piv = new THREE.Group();
  piv.position.set(-W / 2, 0, TK / 2);
  G.add(piv);
  const fr = new THREE.Mesh(new THREE.BoxGeometry(W, HH, 0.025), [edgeM, edgeM, edgeM, edgeM, coverM, inM]);
  fr.position.x = W / 2;
  piv.add(fr);
  G.userData = {piv, cg: cc.getContext('2d'), pg: pc.getContext('2d'), ct, pt, open: 0, target: 0};
  G.visible = false;
  scene.add(G);
  CUST.book = G;
  nbBookTex();
  return G;
}
{
  const cv = renderer.domElement;
  let td = null;
  cv.addEventListener('pointerdown', e => {
    td = [e.clientX, e.clientY, performance.now()];
  });
  cv.addEventListener('pointerup', e => {
    if (!td || !CUST.on || CUST.tab !== 'nb' || !CUST.book) return;
    const d = Math.hypot(e.clientX - td[0], e.clientY - td[1]),
      dt = performance.now() - td[2];
    td = null;
    if (d > 10 || dt > 600) return;
    const r = cv.getBoundingClientRect(),
      v = new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, (-(e.clientY - r.top) / r.height) * 2 + 1),
      rc = new THREE.Raycaster();
    rc.setFromCamera(v, camera);
    if (rc.intersectObject(CUST.book, true).length) {
      CUST.book.userData.target = CUST.book.userData.target ? 0 : 1;
    }
  });
}
function applyCustom() {
  const c = custom();
  truck.userData.paint.color.setHex(colv(c.color, TRUCK_COLORS, TRUCK_COLORS.naranja));
  AV.userData.mats.hair.color.setHex(colv(c.hair, HAIRS, HAIRS.negro));
  try {
    drawCanoeArt(c.canoe || 'bigua', c.canoeDraw, c);
    applyNbCol(c);
    nbBookTex();
  } catch (e) {}
  drawDeco(c);
  DECOP.forEach(m => (m.visible = c.deco !== 'nada' && (c.deco !== 'dibujo' || !!c.draw)));
  buildRoof(c.roof, c.roofc);
  AV.userData.mats.skin.color.setHex(colv(c.skin, SKINS, SKINS.indigena));
  const P = PONCHOS[c.poncho] || [colv(c.poncho, {}, 0xc8553a), 0xe8c06a];
  AV.userData.mats.pon.color.setHex(P[0]);
  AV.userData.mats.pon2.color.setHex(c.poncho2 ? colv(c.poncho2, {}, P[1]) : P[1]);
  buildHat(c.hat, c.hatc);
  applyBody(c);
  buildExtras(c.extras || []);
}
// panel
const CUST = {on: false, tab: 'truck', a: 0};
function setCustom(k, v) {
  SAVE.custom = Object.assign(custom(), {[k]: v});
  save();
  applyCustom();
  renderCustom();
}
function renderCustom() {
  const c = custom(),
    el = $('#custBody');
  const sw = (obj, key, col) =>
    Object.keys(obj)
      .map(
        k =>
          `<button class="sw${c[key] === k ? ' on' : ''}" data-k="${key}" data-v="${k}" ${col ? `style="background:#${obj[k].toString(16).padStart(6, '0')}"` : ''} title="${k}">${col ? '' : obj[k]}</button>`
      )
      .join('');
  const pk = (key, def) =>
    `<label class="cpick" title="Elegir cualquier color">🎨<input type="color" data-p="${key}" value="${typeof c[key] === 'string' && c[key][0] === '#' ? c[key] : hex6(def)}"></label>`;
  if (CUST.tab === 'truck')
    el.innerHTML = `<h4>Color</h4><div class="swrow">${sw(TRUCK_COLORS, 'color', 1)}${pk('color', colv(c.color, TRUCK_COLORS, 0xd2651f))}</div><h4>Dibujo en las puertas</h4><div class="swrow">${sw(DECOS, 'deco')}</div><button id="custDraw" class="cbtn">✏️ Dibujar el mío</button><h4>En el techo</h4><div class="swrow">${sw(ROOFS, 'roof')}${pk('roofc', {nada: 0x3f5a34, sombrero: 0x8a5a32, cuernos: 0x6a4a2e, mate: 0x9a7a4a, carpa: 0x4a7a5a, gorra: 0x2f5f9a, boina: 0x1f2430, gorro: 0xc8553a, lona: 0x6e7a66}[c.roof] || 0x8a5a32)}</div>`;
  else if (CUST.tab === 'canoe')
    el.innerHTML = `<h4>Color de la canoa</h4><div class="swrow">${sw(CANOE_COLORS, 'canoec', 1)}${pk('canoec', colv(c.canoec, CANOE_COLORS, 0x553a24))}</div><h4>Dibujo de la canoa</h4><div class="swrow">${sw(CANOE_ART, 'canoe')}</div><button id="custDraw3" class="cbtn">✏️ Dibujar el mío</button><h4>Colores de la pintura</h4><div class="swrow">${sw(CANOE_PAINT, 'canoep', 1)}${pk('canoep', colv(c.canoep, CANOE_PAINT, 0xd67646))}</div><div class="swrow" style="margin-top:8px">${sw(CANOE_PAINT, 'canoep2', 1)}${pk('canoep2', colv(c.canoep2, CANOE_PAINT, 0xecba76))}<span class="plab">estela y letras</span></div>`;
  else if (CUST.tab === 'nb')
    el.innerHTML = `<p class="ptip" style="margin:4px 0 6px">👆 Tocá el cuaderno para abrirlo y leer tu diario.</p><h4>Color del cuaderno de campo</h4><div class="swrow">${sw(NB_COLORS, 'nbcol', 1)}${pk('nbcol', colv(c.nbcol, NB_COLORS, 0x3f5a36))}</div><h4>Dibujo para el diario</h4><button id="custDraw2" class="cbtn">✏️ ${c.diaryDraw ? 'Cambiar el dibujo' : 'Dibujar'}</button>`;
  else
    el.innerHTML = `<h4>Personaje</h4><div class="swrow"><button class="sw${c.body !== 'f' ? ' on' : ''}" data-k="body" data-v="m">Explorador</button><button class="sw${c.body === 'f' ? ' on' : ''}" data-k="body" data-v="f">Exploradora</button></div><h4>Piel</h4><div class="swrow">${sw(SKINS, 'skin', 1)}${pk('skin', colv(c.skin, SKINS, 0x9a6440))}</div><h4>Pelo, barba y bigotes</h4><div class="swrow">${sw(HAIRS, 'hair', 1)}${pk('hair', colv(c.hair, HAIRS, 0x1e1612))}</div><h4>Poncho</h4><div class="swrow">${Object.keys(
      PONCHOS
    )
      .map(
        k =>
          `<button class="sw${c.poncho === k ? ' on' : ''}" data-k="poncho" data-v="${k}" style="background:linear-gradient(#${PONCHOS[k][0].toString(16).padStart(6, '0')} 60%,#${PONCHOS[k][1].toString(16).padStart(6, '0')} 60%)" title="${k}"></button>`
      )
      .join(
        ''
      )}${pk('poncho', (PONCHOS[c.poncho] || [0xc8553a])[0])}<span class="plab">rayas</span>${pk('poncho2', (PONCHOS[c.poncho] || [0, 0xe8c06a])[1])}</div><h4>En la cabeza</h4><div class="swrow">${sw(HATS, 'hat')}${pk('hatc', {vaquero: 0x8a5a32, vaqueron: 0x1e1c1a, vaquerob: 0xe8dcc0, gorra: 0x2f5f9a, boina: 0x1f2430, gorro: 0xc8553a, lona: 0x6e7a66}[c.hat] || 0x8a5a32)}</div><h4>Cosas graciosas</h4><div class="swrow">${Object.keys(
      EXTRAS
    )
      .map(
        k => `<button class="sw tog${(c.extras || []).includes(k) ? ' on' : ''}" data-x="${k}">${EXTRAS[k]}</button>`
      )
      .join('')}</div>`;
  el.querySelectorAll('[data-k]').forEach(b => (b.onclick = () => setCustom(b.dataset.k, b.dataset.v)));
  el.querySelectorAll('input[data-p]').forEach(inp => {
    inp.oninput = () => {
      SAVE.custom = Object.assign(custom(), {[inp.dataset.p]: inp.value});
      applyCustom();
    };
    inp.onchange = () => {
      save();
      renderCustom();
    };
  });
  el.querySelectorAll('[data-x]').forEach(
    b =>
      (b.onclick = () => {
        const L = (custom().extras || []).slice(),
          k = b.dataset.x,
          i = L.indexOf(k);
        if (i >= 0) L.splice(i, 1);
        else L.push(k);
        setCustom('extras', L);
      })
  );
  {
    const d3 = $('#custDraw3');
    if (d3)
      d3.onclick = () => {
        CUST.drawFor = 'canoa';
        openDraw();
        setTimeout(() => {
          const b = $('#drawBox');
          if (b) b.scrollIntoView({behavior: 'smooth', block: 'nearest'});
        }, 30);
      };
  }
  {
    const d2 = $('#custDraw2');
    if (d2)
      d2.onclick = () => {
        CUST.drawFor = 'diario';
        openDraw();
        setTimeout(() => {
          const b = $('#drawBox');
          if (b) b.scrollIntoView({behavior: 'smooth', block: 'nearest'});
        }, 30);
      };
  }
  const db = $('#custDraw');
  if (db)
    db.onclick = () => {
      CUST.drawFor = 'truck';
      openDraw();
      setTimeout(() => {
        const b = $('#drawBox');
        if (b) b.scrollIntoView({behavior: 'smooth', block: 'nearest'});
      }, 30);
    };
  if (!['truck', 'nb', 'canoe'].includes(CUST.tab)) closeDraw();
  document.querySelectorAll('#custTabs button').forEach(b => b.classList.toggle('on', b.dataset.t === CUST.tab));
  if (CUST.book && CUST.tab !== 'nb') CUST.book.visible = false;
}
function openCustom() {
  {
    const p = PROFS.list.find(q => q.id === PROFS.current),
      ni = $('#custName');
    if (ni && p) {
      ni.value = p.name || '';
      ni.onkeydown = e => e.stopPropagation();
      ni.oninput = () => {
        p.name = ni.value.trim();
        saveProfs();
        fillProfiles();
      };
    }
  }
  trackOnce('personalizar', 'Abrió personalizar');
  if (typeof photo !== 'undefined' && photo) togglePhoto(false);
  CUST.on = true;
  CUST.tab = 'truck';
  CUST.yaw = null;
  CUST.zoom = 1;
  CUST.avPos = AV.position.clone();
  CUST.avRot = AV.rotation.y;
  $('#start').style.display = 'none';
  $('#custom').classList.add('show');
  document.body.classList.add('custon');
  {
    // acercar y alejar la cámara (también con la rueda o pellizcando)
    let z = $('#custZoom');
    if (!z) {
      z = document.createElement('div');
      z.id = 'custZoom';
      z.innerHTML =
        '<button type="button" data-z="1.18" aria-label="Alejar">−</button><button type="button" data-z="0.85" aria-label="Acercar">+</button>';
      z.querySelectorAll('button').forEach(
        b => (b.onclick = () => (CUST.zoom = Math.max(0.4, Math.min(2, (CUST.zoom || 1) * +b.dataset.z))))
      );
      document.body.appendChild(z);
    }
  }
  renderCustom();
  AV.visible = false;
}
function closeCustom() {
  if (CUST.book) {
    CUST.book.visible = false;
    CUST.book.userData.target = 0;
    CUST.book.userData.open = 0;
  }
  CUST.on = false;
  $('#custom').classList.remove('show');
  document.body.classList.remove('custon');
  $('#start').style.display = started ? 'none' : 'flex';
  if (CUST.avPos) {
    AV.position.copy(CUST.avPos);
    AV.rotation.y = CUST.avRot;
  }
  AV.visible = WALK.on;
  closeDraw();
}
// dibujar
const PEN = {col: '#1f160e', size: 8, down: false};
function openDraw() {
  const box = $('#drawBox');
  box.hidden = false;
  {
    const gc = $('#drawGuide'),
      gx = gc.getContext('2d');
    gx.clearRect(0, 0, 512, 96);
    if (CUST.drawFor === 'diario' || CUST.drawFor === 'canoa') gx.setLineDash([1, 1e6]);
    {
      const c0 = custom(),
        dc = $('#drawCv');
      if (dc)
        dc.style.background =
          CUST.drawFor === 'diario'
            ? '#f3e8cc'
            : CUST.drawFor === 'canoa'
              ? hex6(colv(c0.canoec, CANOE_COLORS, 0x553a24))
              : hex6(colv(c0.color, TRUCK_COLORS, 0xd2651f));
    }
    {
      const pal =
        CUST.drawFor === 'canoa'
          ? ['#d67646', '#ecba76', '#8a4a2a', '#3a2414', '#f3e8cc', '#1f160e', '#b8342a']
          : ['#1f160e', '#f3ebdd', '#c8302a', '#ffd23a', '#3f8a3a', '#2f6fc8', '#ff7ab0'];
      document.querySelectorAll('#drawPal button[data-c]').forEach((b, i) => {
        if (b.dataset.c === 'erase' || i >= pal.length) return;
        b.dataset.c = pal[i];
        b.style.background = pal[i];
        b.classList.toggle('on', i === 0);
      });
      PEN.col = pal[0];
      const pp = $('#penPick');
      if (pp) pp.value = pal[0];
    }
    gx.strokeStyle = 'rgba(200,60,40,.85)';
    gx.fillStyle = 'rgba(200,60,40,.12)';
    gx.setLineDash([6, 5]);
    gx.lineWidth = 2;
    for (const u of [0.1, 0.9]) {
      gx.beginPath();
      gx.ellipse(u * 512, 96 + 39, 88, 90, 0, 0, 7);
      gx.fill();
      gx.stroke();
    }
    gx.setLineDash([]);
  }
  if (CUST.drawFor === 'diario' || CUST.drawFor === 'canoa') {
    const gx = $('#drawGuide').getContext('2d');
    gx.clearRect(0, 0, 512, 96);
    if (CUST.drawFor === 'canoa') {
      gx.save();
      gx.setLineDash([7, 6]);
      gx.strokeStyle = 'rgba(243,226,176,.75)';
      gx.lineWidth = 2;
      gx.beginPath();
      gx.moveTo(6, 48);
      gx.quadraticCurveTo(256, -30, 506, 48);
      gx.quadraticCurveTo(256, 126, 6, 48);
      gx.stroke();
      gx.fillStyle = 'rgba(236,186,118,.9)';
      gx.setLineDash([]);
      for (const q of canoeEstela()) {
        gx.beginPath();
        q.forEach(p => {
          const m = estStrip(p);
          gx.lineTo(m[0], m[1]);
        });
        gx.closePath();
        gx.fill();
      }
      gx.restore();
    }
  }
  const cv = $('#drawCv'),
    x = cv.getContext('2d');
  x.clearRect(0, 0, cv.width, cv.height);
  const c = custom(),
    src =
      CUST.drawFor === 'diario' ? c.diaryDraw || defaultDiaryDraw() : CUST.drawFor === 'canoa' ? c.canoeDraw : c.draw;
  {
    const p = box.querySelector('p');
    if (p)
      p.textContent =
        CUST.drawFor === 'diario'
          ? 'Dibujá lo que va en tu diario'
          : CUST.drawFor === 'canoa'
            ? 'Dibujá lo que va en el fondo de la canoa: de la proa (derecha) a la popa (izquierda)'
            : 'Dibujá lo que va en las puertas de la camioneta';
  }
  if (src) {
    const im = new Image();
    im.onload = () => x.drawImage(im, 0, 0, cv.width, cv.height);
    im.src = src;
  }
}
function closeDraw() {
  const b = $('#drawBox');
  if (b) b.hidden = true;
}
{
  const cv = $('#drawCv'),
    x = cv.getContext('2d');
  let last = null;
  const pos = e => {
    const r = cv.getBoundingClientRect();
    return [((e.clientX - r.left) * cv.width) / r.width, ((e.clientY - r.top) * cv.height) / r.height];
  };
  cv.addEventListener('pointerdown', e => {
    PEN.down = true;
    cv.setPointerCapture(e.pointerId);
    last = pos(e);
    x.fillStyle = PEN.col;
    x.beginPath();
    x.arc(last[0], last[1], PEN.size / 2, 0, 7);
    if (PEN.col === 'erase') {
      x.globalCompositeOperation = 'destination-out';
      x.fill();
      x.globalCompositeOperation = 'source-over';
    } else x.fill();
  });
  cv.addEventListener('pointermove', e => {
    if (!PEN.down) return;
    const p = pos(e);
    x.lineCap = 'round';
    x.lineWidth = PEN.size;
    if (PEN.col === 'erase') {
      x.globalCompositeOperation = 'destination-out';
      x.strokeStyle = '#000';
    } else x.strokeStyle = PEN.col;
    x.beginPath();
    x.moveTo(last[0], last[1]);
    x.lineTo(p[0], p[1]);
    x.stroke();
    x.globalCompositeOperation = 'source-over';
    last = p;
  });
  const up = () => {
    PEN.down = false;
  };
  cv.addEventListener('pointerup', up);
  cv.addEventListener('pointercancel', up);
  document.querySelectorAll('#drawPal button').forEach(
    b =>
      (b.onclick = () => {
        PEN.col = b.dataset.c;
        {
          const pp = $('#penPick');
          if (pp && b.dataset.c[0] === '#') pp.value = b.dataset.c;
        }
        document.querySelectorAll('#drawPal button').forEach(o => o.classList.toggle('on', o === b));
      })
  );
  $('#drawSize').oninput = e => {
    PEN.size = +e.target.value;
  };
  $('#penPick').addEventListener('click', e => {
    PEN.col = e.target.value;
    document.querySelectorAll('#drawPal button').forEach(o => o.classList.remove('on'));
  });
  $('#penPick').oninput = e => {
    PEN.col = e.target.value;
    document.querySelectorAll('#drawPal button').forEach(o => o.classList.remove('on'));
  };
  $('#drawClear').onclick = () => x.clearRect(0, 0, cv.width, cv.height);
  $('#drawOk').onclick = () => {
    SAVE.custom = Object.assign(
      custom(),
      CUST.drawFor === 'diario'
        ? {diaryDraw: cv.toDataURL('image/png')}
        : CUST.drawFor === 'canoa'
          ? {canoeDraw: cv.toDataURL('image/png'), canoe: 'dibujo'}
          : {draw: cv.toDataURL('image/png'), deco: 'dibujo'}
    );
    save();
    applyCustom();
    renderCustom();
    closeDraw();
  };
  $('#drawCancel').onclick = closeDraw;
}
setTimeout(() => {
  try {
    checkMedals();
  } catch (e) {}
}, 0);
$('#goCustom').onclick = openCustom;
if (/[?&]galeria/.test(location.search)) setTimeout(openGallery, 500);
{
  const r = $('#optBvol');
  if (r) {
    r.value = BVOL;
    r.oninput = () => {
      BVOL = +r.value;
      try {
        localStorage.setItem('sg_bvol', BVOL);
      } catch (e) {}
    };
  }
}
$('#goShare').onclick = () => {
  const url = GAME_URL,
    text = '¡Jugá a Safari Gaucho! Encontrá los bichos del este uruguayo.';
  if (navigator.share) navigator.share({title: 'Safari Gaucho', text, url}).catch(() => {});
  else if (navigator.clipboard)
    navigator.clipboard
      .writeText(text + ' ' + url)
      .then(() => toast('Link copiado ✓'))
      .catch(() => toast(url));
  else toast(url);
};
$('#custClose').onclick = closeCustom;
document.querySelectorAll('#custTabs button').forEach(
  b =>
    (b.onclick = () => {
      if (CUST.tab !== b.dataset.t) CUST.yaw = null;
      CUST.tab = b.dataset.t;
      renderCustom();
    })
);
applyCustom();

{
  // lugares nuevos que aparecen con la máscara y con el microscopio
  const add = (id, name, x, z, r, req) => {
    if (isFinite(x) && isFinite(z) && !PLACES.some(p => p.id === id)) PLACES.push({id, name, x, z, r, req});
  };
  try {
    const dm = DIVES.find(d => d.id === 'medio');
    if (dm) add('pozo', 'El remanso del arroyo', dm.cx, dm.cz, 16, 'mask');
  } catch (e) {}
  try {
    add('manantial', 'El manantial', MPOOL.x, MPOOL.z, 14, 'mask');
  } catch (e) {}
  try {
    add('casita', 'La casita del pescador', CASITA.x, CASITA.z, 12);
  } catch (e) {}
  try {
    const ch = MSITES.find(q => q.id === 'charco');
    if (ch) add('barrial', 'El barrial', ch.x, ch.z, 22, 'micro');
  } catch (e) {}
  try {
    const mo = MSITES.find(q => q.id === 'monte');
    if (mo) add('monte', 'El monte del arroyo', mo.x, mo.z, 18, 'micro');
  } catch (e) {}
}
function canWalk() {
  return (
    started && !WALK.on && !photo && !DIVE.on && !caveView && !bookOpen && !mapOpen && !car.air && Math.abs(car.v) < 2.2
  );
}
function startWalk() {
  if (CANOE.on) {
    leaveCanoe();
    return;
  }
  trackOnce('caminar', 'Caminó');
  if (!canWalk()) return;
  Object.assign(PARK, {x: car.x, y: car.y, z: car.z, h: car.h, mh: car.mh, low: car.low});
  const fx = -Math.sin(car.h),
    fz = -Math.cos(car.h);
  let sx = car.x - fz * 2.4,
    sz = car.z + fx * 2.4;
  if (H(sx, sz) < -0.5 || hitObs(sx, sz, 0.3)) {
    sx = car.x + fz * 2.4;
    sz = car.z - fx * 2.4;
  }
  car.x = sx;
  car.z = sz;
  car.y = H(sx, sz);
  car.v = 0;
  car.thr = 0;
  car.steer = 0;
  WALK.on = true;
  camOrbit = 0;
  AV.visible = true;
  document.body.classList.add('walking');
  if (engG) engG.gain.value = 0;
  if (rollG) rollG.gain.value = 0;
  camPos.set(car.x + Math.sin(car.h) * 5, car.y + 3, car.z + Math.cos(car.h) * 5);
  toastOnce(
    'caminar',
    'Caminás con ▲▼ y girás con ◀▶. Mantené Shift (o 🐢) para ir despacio y espantar menos a los bichos; tocá ▲ tres veces seguidas para correr. 🚙 para volver a la camioneta.',
    90
  );
}
// los dos pasos del arroyo (vado sur en z 55 y vado norte en z −115): ahí se puede cruzar caminando
function enVado(x, z) {
  return (
    typeof riverX === 'function' && (Math.abs(z - 55) < 9 || Math.abs(z + 115) < 6) && Math.abs(x - riverX(z)) < 25
  );
}
function endWalk() {
  if (!WALK.on) return;
  if (DIVE.on && DIVE.fromCanoe) {
    DIVE.fromCanoe = false;
    endDive(false);
  }
  if (CANOE.on) canoeOff(true);
  const fd = $('#fade');
  fd.classList.add('show');
  setTimeout(() => {
    if (photo) togglePhoto(false);
    car.x = PARK.x;
    car.y = PARK.y;
    car.z = PARK.z;
    car.h = PARK.h;
    car.mh = PARK.mh;
    car.v = 0;
    car.vy = 0;
    car.thr = 0;
    WALK.on = false;
    AV.visible = false;
    document.body.classList.remove('walking');
    camPos.set(car.x + Math.sin(car.h) * 11, car.y + 5, car.z + Math.cos(car.h) * 11);
    setTimeout(() => fd.classList.remove('show'), 60);
  }, 260);
}
function updateWalk(dt, time) {
  if (CANOE.on) {
    updateCanoe(dt, time);
    return;
  }
  let tin = 0,
    st = 0;
  if (photo && !bookOpen && !mapOpen && !caveView) {
    tin = (T.up ? T.thrA || 1 : 0) - (T.down ? 1 : 0);
    car.h = photoYaw;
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
  if (WALK.goto) {
    if (tin || st || photo || caveView) {
      WALK.goto = null;
    } else {
      const gx = WALK.goto[0] - car.x,
        gz = WALK.goto[1] - car.z,
        gd = Math.hypot(gx, gz);
      if (gd < 0.7 || (WALK.gotoT = (WALK.gotoT || 0) + dt) > 25) {
        WALK.goto = null;
      } else {
        let dh = Math.atan2(-gx, -gz) - car.h;
        dh = Math.atan2(Math.sin(dh), Math.cos(dh));
        st = Math.max(-1, Math.min(1, dh * 2.5));
        tin = Math.abs(dh) < 0.9 ? 1 : 0.2;
        if (WALK.lastD !== undefined && gd > WALK.lastD - 0.0005 && Math.abs(dh) < 0.3) {
          WALK.stuck = (WALK.stuck || 0) + dt;
          if (WALK.stuck > 1.2) WALK.goto = null;
        } else WALK.stuck = 0;
        WALK.lastD = gd;
      }
    }
  }
  // tres toques en ▲: corre (×3) y se saca la 🐢
  WALK.sprint = devTurbo(WALK, tin, 3, 3) > 1 && !photo;
  if (WALK.sprint && !WALK.run) WALK.run = true;
  const slow = !WALK.sprint && (k('ShiftLeft') || k('ShiftRight') || !WALK.run),
    want = tin > 0 ? (WALK.sprint ? 10.2 : slow ? 1.4 : 3.4) * Math.min(1, tin) : tin < 0 ? -1 : 0;
  car.v += (want - car.v) * Math.min(1, dt * 6);
  car.h += st * dt * 2.3;
  car.mh = car.h;
  // en el agua se camina más lento (en los vados se puede cruzar con el agua a las rodillas)
  const enAgua = H(car.x, car.z) < -0.25 ? 0.6 : 1,
    fx = -Math.sin(car.h),
    fz = -Math.cos(car.h),
    nx = car.x + fx * car.v * enAgua * dt,
    nz = car.z + fz * car.v * enAgua * dt,
    H0 = H(car.x, car.z),
    H1 = H(nx, nz),
    step = Math.hypot(nx - car.x, nz - car.z) || 1e-6;
  let ok = true;
  if (Math.abs(nx) > HALF - 14 || Math.abs(nz) > HALF - 14) ok = false;
  const onP = onAlero(nx, nz);
  if (ok && !onP && (H1 - H0) / step > 0.95 && H1 > H0 && !onAlero(car.x, car.z)) {
    ok = false;
    toastOnce('empinado', 'Muy empinado para subir caminando.', 25);
  }
  if (ok && H1 < (enVado(nx, nz) ? -1.0 : -0.55) && !onP) {
    ok = false;
    if (!diveAllOk() && !onAlero(car.x, car.z)) toastOnce('hondo', 'El agua es muy honda para seguir caminando.', 25);
  }
  if (ok) {
    const o = hitObs(nx, nz, 0.28);
    if (o && !passObs(o)) ok = false;
  }
  if (ok && Math.hypot(nx - PARK.x, nz - PARK.z) < 2.1) ok = false;
  if (ok) {
    car.x = nx;
    car.z = nz;
  } else car.v *= 0.3;
  car.y = onAlero(car.x, car.z) ? ALERO.fl : H(car.x, car.z);
  AV.visible = !photo && !DIVE.on && !caveView;
  AV.position.set(car.x, car.y, car.z);
  AV.rotation.y = car.h;
  const sp = Math.abs(car.v);
  const run = sp > 5;
  WALK.ph += dt * (sp > 0.1 ? (run ? 9 + sp * 0.9 : sp * (sp > 2 ? 3 : 4.2)) : 0);
  const mv = Math.min(1, sp / 1.2),
    sw = mv * (run ? 1.25 : sp > 2 ? 0.9 : 0.6),
    U = AV.userData,
    ph = WALK.ph,
    tt = time;
  U.legs[0].rotation.x = Math.sin(ph) * sw;
  U.legs[1].rotation.x = -Math.sin(ph) * sw;
  U.arms[0].rotation.x = -Math.sin(ph) * sw * 1.1;
  U.arms[1].rotation.x = Math.sin(ph) * sw * 1.1;
  U.arms[0].rotation.z = -0.35 - mv * 0.15 * Math.abs(Math.sin(ph));
  U.arms[1].rotation.z = 0.35 + mv * 0.15 * Math.abs(Math.cos(ph));
  U.body.position.y = Math.abs(Math.sin(ph)) * (run ? 0.13 : 0.07) * mv + (1 - mv) * Math.sin(tt * 2) * 0.008;
  U.torso.rotation.z = Math.sin(ph) * 0.09 * mv;
  U.torso.rotation.x = run ? 0.34 : sp > 2 ? 0.12 : 0.04 * mv;
  if (run) {
    // corriendo: brazos que bombean más y cerca del cuerpo
    U.arms[0].rotation.x = -Math.sin(ph) * 1.5 - 0.3;
    U.arms[1].rotation.x = Math.sin(ph) * 1.5 - 0.3;
    U.arms[0].rotation.z = -0.2;
    U.arms[1].rotation.z = 0.2;
  }
  U.body.rotation.y = Math.sin(ph) * 0.08 * mv;
  U.head.rotation.z = -Math.sin(ph - 0.6) * 0.07 * mv;
  U.head.rotation.y = (1 - mv) * Math.sin(tt * 0.5) * 0.5;
  U.hat.rotation.z = Math.sin(ph * 2 - 1) * 0.06 * mv;
  U.hat.rotation.x = Math.sin(ph * 2) * 0.04 * mv;
  $('#spd').textContent = Math.round(sp * 3.6);
}