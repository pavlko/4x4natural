// ===== EL SOL QUE TE MIRA: si lo mirás 3 segundos le aparecen los ojos (o o), guiña uno al azar (> o / o <), y se pone lentes negros hasta que dejes de mirarlo =====
{
  const cv = document.createElement('canvas');
  cv.width = cv.height = 256;
  const cx = cv.getContext('2d'),
    tex = new THREE.CanvasTexture(cv),
    cara = new THREE.Sprite(new THREE.SpriteMaterial({map: tex, transparent: true, depthWrite: false, fog: false})),
    D = 900,
    R = D * 0.0235,
    v = new THREE.Vector3();
  cara.scale.set(R * 8, R * 8, 1); // del tamaño del resplandor, no sólo del disco
  cara.visible = false;
  scene.add(cara);
  let mira = 0,
    alfa = 0,
    clave = '',
    lado = 1,
    t0 = performance.now();
  const dibujar = (ojoI, ojoD, lentes, a) => {
    const k = ojoI + ojoD + lentes + Math.round(a * 20);
    if (k === clave) return;
    clave = k;
    // r = radio del sprite; el disco del sol ocupa ~0.25 r y el resplandor ~0.75 r
    const c = 128,
      r = 118;
    cx.clearRect(0, 0, 256, 256);
    cx.globalAlpha = a;
    cx.lineCap = 'round';
    cx.strokeStyle = '#141414';
    cx.lineWidth = r * 0.06;
    cx.lineJoin = 'round';
    const ojo = (x, estado, s) => {
      const y = c - r * 0.08;
      cx.beginPath();
      if (estado === 'a') {
        // abierto: un circulito, como una o
        cx.arc(x, y, r * 0.085, 0, 6.283);
      } else {
        // guiñando: > en el ojo izquierdo, < en el derecho (la punta hacia la nariz)
        const w = r * 0.08,
          h = r * 0.09;
        cx.moveTo(x - s * w, y - h);
        cx.lineTo(x + s * w, y);
        cx.lineTo(x - s * w, y + h);
      }
      cx.stroke();
    };
    if (lentes === 'l') {
      // lentes negros con un brillito, puente y patillas
      for (const s of [-1, 1]) {
        const x = c + s * r * 0.27,
          y = c - r * 0.09;
        cx.fillStyle = '#121212';
        cx.beginPath();
        cx.ellipse(x, y, r * 0.2, r * 0.14, 0, 0, 6.283);
        cx.fill();
        cx.fillStyle = 'rgba(255,255,255,0.35)';
        cx.beginPath();
        cx.ellipse(x - r * 0.07, y - r * 0.05, r * 0.06, r * 0.03, -0.5, 0, 6.283);
        cx.fill();
      }
      cx.strokeStyle = '#121212';
      cx.lineWidth = r * 0.06;
      cx.beginPath();
      cx.moveTo(c - r * 0.07, c - r * 0.13);
      cx.quadraticCurveTo(c, c - r * 0.18, c + r * 0.07, c - r * 0.13);
      cx.moveTo(c - r * 0.46, c - r * 0.12);
      cx.lineTo(c - r * 0.66, c - r * 0.18);
      cx.moveTo(c + r * 0.46, c - r * 0.12);
      cx.lineTo(c + r * 0.66, c - r * 0.18);
      cx.stroke();
    } else {
      ojo(c - r * 0.24, ojoI, 1);
      ojo(c + r * 0.24, ojoD, -1);
    }
    cx.globalAlpha = 1;
    tex.needsUpdate = true;
  };
  DECO_UPS.push(() => {
    const now = performance.now(),
      dt = Math.min(0.1, (now - t0) / 1000);
    t0 = now;
    const libre = typeof DIVE === 'undefined' || (!DIVE.on && !caveView);
    camera.getWorldDirection(v);
    const ang = libre ? Math.acos(Math.min(1, v.dot(sunDir))) : 9;
    if (ang < 0.16) {
      if (mira === 0) lado = Math.random() < 0.5 ? -1 : 1; // cada mirada nueva elige qué ojo guiña
      mira += dt;
    } else if (ang > 0.21) mira = 0;
    const quiere = mira > 3 ? 1 : 0;
    alfa += (quiere - alfa) * Math.min(1, dt * (quiere ? 3 : 5));
    cara.visible = alfa > 0.02;
    if (!cara.visible) return;
    cara.position.copy(camera.position).addScaledVector(sunDir, D);
    const u = mira - 3,
      guina = u > 1 && u < 1.45,
      gI = guina && lado < 0 ? 'g' : 'a',
      gD = guina && lado > 0 ? 'g' : 'a';
    dibujar(gI, gD, u > 2.4 ? 'l' : '-', alfa);
  });
}
