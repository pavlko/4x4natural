// ===== PARTÍCULAS =====
const PN = 700,
  pPos = new Float32Array(PN * 3),
  pCol = new Float32Array(PN * 3),
  pVel = new Float32Array(PN * 3),
  pLife = new Float32Array(PN),
  pGrav = new Float32Array(PN);
const pGeo = new THREE.BufferGeometry();
pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
const dotTex = (() => {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d');
  const gr = g.createRadialGradient(16, 16, 2, 16, 16, 15);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.6, 'rgba(255,255,255,.7)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 32, 32);
  return new THREE.CanvasTexture(c);
})();
const partsMesh = new THREE.Points(
  pGeo,
  new THREE.PointsMaterial({
    size: 0.55,
    map: dotTex,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    alphaTest: 0.05
  })
);
partsMesh.frustumCulled = false;
scene.add(partsMesh);
for (let i = 0; i < PN; i++) pPos[i * 3 + 1] = -999;
let pIdx = 0;
function emit(x, y, z, vx, vy, vz, c, life, grav = 9) {
  const i = pIdx;
  pIdx = (pIdx + 1) % PN;
  pPos[i * 3] = x;
  pPos[i * 3 + 1] = y;
  pPos[i * 3 + 2] = z;
  pVel[i * 3] = vx;
  pVel[i * 3 + 1] = vy;
  pVel[i * 3 + 2] = vz;
  const v = 0.88 + Math.random() * 0.24;
  pCol[i * 3] = c[0] * v;
  pCol[i * 3 + 1] = c[1] * v;
  pCol[i * 3 + 2] = c[2] * v;
  pLife[i] = life;
  pGrav[i] = grav;
}
function updateParts(dt) {
  for (let i = 0; i < PN; i++) {
    if (pLife[i] <= 0) continue;
    pLife[i] -= dt;
    if (pLife[i] <= 0) {
      pPos[i * 3 + 1] = -999;
      continue;
    }
    const j = i * 3;
    pVel[j + 1] -= pGrav[i] * dt;
    const k = 1 - dt * 1.6;
    pVel[j] *= k;
    pVel[j + 2] *= k;
    pPos[j] += pVel[j] * dt;
    pPos[j + 1] += pVel[j + 1] * dt;
    pPos[j + 2] += pVel[j + 2] * dt;
    if (pGrav[i] > 3 && pPos[j + 1] < H(pPos[j], pPos[j + 2]) - 0.05 && pPos[j + 1] < -0.02) {
      pLife[i] = 0;
      pPos[j + 1] = -999;
    }
  }
  pGeo.attributes.position.needsUpdate = true;
  pGeo.attributes.color.needsUpdate = true;
}
const C_WATER = [0.82, 0.88, 0.92],
  C_MUD = [0.26, 0.19, 0.12],
  C_SAND = [0.84, 0.75, 0.57],
  C_DUST = [0.7, 0.62, 0.48];