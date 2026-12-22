// ===== TERRENO =====
function noiseCanvas(sz, lo, hi, sc) {
  const c = document.createElement('canvas');
  c.width = c.height = sz;
  const g = c.getContext('2d');
  const im = g.createImageData(sz, sz);
  for (let y = 0; y < sz; y++)
    for (let x = 0; x < sz; x++) {
      const p = (y * sz + x) * 4;
      const v = lo + (hi - lo) * (0.55 * Math.random() + 0.45 * vnoise(x / sc, y / sc));
      im.data[p] = im.data[p + 1] = im.data[p + 2] = v;
      im.data[p + 3] = 255;
    }
  g.putImageData(im, 0, 0);
  return c;
}
const detailTex = new THREE.CanvasTexture(noiseCanvas(256, 200, 255, 6));
detailTex.wrapS = detailTex.wrapT = THREE.RepeatWrapping;
detailTex.repeat.set(110, 110);
detailTex.anisotropy = 4;
{
  const tg = new THREE.PlaneGeometry(WORLD, WORLD, SEG, SEG);
  tg.rotateX(-Math.PI / 2);
  const pos = tg.attributes.position,
    col = new Float32Array(pos.count * 3);
  for (let k = 0; k < pos.count; k++) {
    const i = k % N,
      j = (k / N) | 0,
      h = HT[k];
    pos.setY(k, h);
    const x = -HALF + i * STEP,
      z = -HALF + j * STEP;
    const hx = HT[j * N + Math.min(SEG, i + 1)] - HT[j * N + Math.max(0, i - 1)],
      hz = HT[Math.min(SEG, j + 1) * N + i] - HT[Math.max(0, j - 1) * N + i];
    const sl = Math.hypot(hx, hz) / (2 * STEP);
    const c = colorAt(x, z, h, sl);
    col[k * 3] = c[0];
    col[k * 3 + 1] = c[1];
    col[k * 3 + 2] = c[2];
  }
  tg.setAttribute('color', new THREE.BufferAttribute(col, 3));
  tg.computeVertexNormals();
  const tm = new THREE.Mesh(
    tg,
    new THREE.MeshStandardMaterial({vertexColors: true, map: detailTex, roughness: 1, metalness: 0})
  );
  tm.receiveShadow = true;
  scene.add(tm);
}
const waterTex = new THREE.CanvasTexture(noiseCanvas(128, 90, 255, 4));
waterTex.wrapS = waterTex.wrapT = THREE.RepeatWrapping;
waterTex.repeat.set(160, 160);
const water = new THREE.Mesh(
  new THREE.PlaneGeometry(WORLD, WORLD),
  new THREE.MeshStandardMaterial({
    color: 0x3f6463,
    transparent: true,
    opacity: 0.84,
    roughness: 0.08,
    metalness: 0.35,
    bumpMap: waterTex,
    bumpScale: 0.04
  })
);
water.rotation.x = -Math.PI / 2;
water.position.y = -0.06;
water.receiveShadow = true;
scene.add(water);
{
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(2400, 1600), water.material);
  sea.rotation.x = -Math.PI / 2;
  sea.position.set(0, -0.06, HALF + 800 - 0.5);
  scene.add(sea);
  const sea2 = new THREE.Mesh(new THREE.PlaneGeometry(1600, 900), water.material);
  sea2.rotation.x = -Math.PI / 2;
  sea2.position.set(HALF + 800 - 0.5, -0.06, HALF - 150 + 450);
  scene.add(sea2);
}
