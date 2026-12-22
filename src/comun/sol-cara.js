// ===== EL SOL QUE TE MIRA: si lo mirás 3 segundos le aparecen los ojos, guiña uno y otro, y se pone lentes negros hasta que dejes de mirarlo =====
{
  const cv = document.createElement('canvas');
  cv.width = cv.height = 256;
  const cx = cv.getContext('2d'),
    tex = new THREE.CanvasTexture(cv),
    cara = new THREE.Sprite(new THREE.SpriteMaterial({map: tex, transparent: true, depthWrite: false, fog: false})),
    D = 900,
    R = D * 0.0235,
    v = new THREE.Vector3();
  cara.scale.set(R * 2, R * 2, 1);
  cara.visible = false;
  scene.add(cara);
  let mira = 0,
    alfa = 0,
    clave = '',
    t0 = performance.now();
  const dibujar = (ojoI, ojoD, lentes, a) => {
    const k = ojoI + ojoD + lentes + Math.round(a * 20);
    if (k === clave) return;
    clave = k;
    const c = 128,
      r = 118;
    cx.clearRect(0, 0, 256, 256);
    cx.globalAlpha = a;
    cx.lineCap = 'round';
    cx.strokeStyle = 'rgba(150,80,20,0.9)';
    cx.lineWidth = r * 0.07;
    const ojo = (x, estado) => {
      const y = c - r * 0.12;
      cx.beginPath();
      if (estado === 'a') {
        // abierto: una rayita
        cx.moveTo(x, y - r * 0.14);
        cx.lineTo(x, y + r * 0.14);
      } else {
        // guiñando: un arquito
        cx.arc(x, y + r * 0.06, r * 0.13, Math.PI * 1.15, Math.PI * 1.85);
      }
      cx.stroke();
    };
    if (lentes === 'l') {
      // lentes negros con un brillito, puente y patillas
      for (const s of [-1, 1]) {
        const x = c + s * r * 0.33,
          y = c - r * 0.13;
        cx.fillStyle = '#121212';
        cx.beginPath();
        cx.ellipse(x, y, r * 0.24, r * 0.17, 0, 0, 6.283);
        cx.fill();
        cx.fillStyle = 'rgba(255,255,255,0.35)';
        cx.beginPath();
        cx.ellipse(x - r * 0.08, y - r * 0.06, r * 0.07, r * 0.035, -0.5, 0, 6.283);
        cx.fill();
      }
      cx.strokeStyle = '#121212';
      cx.lineWidth = r * 0.05;
      cx.beginPath();
      cx.moveTo(c - r * 0.1, c - r * 0.17);
      cx.quadraticCurveTo(c, c - r * 0.22, c + r * 0.1, c - r * 0.17);
      cx.moveTo(c - r * 0.57, c - r * 0.16);
      cx.lineTo(c - r * 0.8, c - r * 0.22);
      cx.moveTo(c + r * 0.57, c - r * 0.16);
      cx.lineTo(c + r * 0.8, c - r * 0.22);
      cx.stroke();
    } else {
      ojo(c - r * 0.3, ojoI);
      ojo(c + r * 0.3, ojoD);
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
    if (ang < 0.16) mira += dt;
    else if (ang > 0.21) mira = 0;
    const quiere = mira > 3 ? 1 : 0;
    alfa += (quiere - alfa) * Math.min(1, dt * (quiere ? 3 : 5));
    cara.visible = alfa > 0.02;
    if (!cara.visible) return;
    cara.position.copy(camera.position).addScaledVector(sunDir, D);
    const u = mira - 3,
      gI = (u > 0.9 && u < 1.25) || (u > 2.3 && u < 2.65) ? 'g' : 'a',
      gD = u > 1.6 && u < 1.95 ? 'g' : 'a';
    dibujar(gI, gD, u > 3.3 ? 'l' : '-', alfa);
  });
}
