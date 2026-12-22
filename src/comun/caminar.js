// ===== MODO CAMINAR =====
const WALK = {on: false, run: true, ph: 0},
  PARK = {};
const AV = new THREE.Group();
scene.add(AV);
AV.visible = false;
{
  const skin = M(0x9a6440, 0.8),
    pon = M(0xc8553a, 0.85),
    pon2 = M(0xe8c06a, 0.85),
    pants = M(0x5a4a3a, 0.9),
    boot = M(0x4a3020, 0.8),
    hat = M(0x8a5a32, 0.85),
    hair = M(0x1e1612, 0.9),
    __m = (AV.userData.mats = {pon, pon2, hat, skin, hair}),
    blk = M(0x1e1e1e, 0.5),
    lens = M(0x3a4a5a, 0.2, {metalness: 0.5});
  const body = new THREE.Group();
  AV.add(body);
  AV.userData.body = body;
  const torso = new THREE.Group();
  torso.position.y = 0.62;
  body.add(torso);
  AV.userData.torso = torso;
  const legs = [-1, 1].map(s => {
    const p = new THREE.Group();
    p.position.set(s * 0.09, 0.52, 0);
    body.add(p);
    part(CYL, pants, 0, -0.22, 0, 0.065, 0.44, 0.065, p);
    part(SPH, boot, 0, -0.46, -0.05, 0.085, 0.07, 0.14, p);
    return p;
  });
  part(SPH, pon, 0, 0.22, 0, 0.215, 0.3, 0.185, torso);
  for (let i = 0; i < 3; i++) part(CYL, pon2, 0, 0.06 + i * 0.1, 0, 0.217 - i * 0.012, 0.025, 0.187 - i * 0.01, torso);
  const arms = [-1, 1].map(s => {
    const p = new THREE.Group();
    p.position.set(s * 0.2, 0.36, 0);
    p.rotation.z = s * 0.3;
    torso.add(p);
    part(CYL, pon, 0, -0.15, 0, 0.05, 0.3, 0.05, p);
    part(SPH, skin, 0, -0.33, 0, 0.055, 0.055, 0.055, p);
    return p;
  });
  const head = new THREE.Group();
  head.position.y = 0.6;
  torso.add(head);
  AV.userData.head = head;
  part(SPH, skin, 0, 0, 0, 0.185, 0.2, 0.18, head);
  part(SPH, hair, 0, 0.045, 0.045, 0.19, 0.165, 0.17, head);
  part(SPH, M(0x1a120c), 0.062, 0.015, -0.162, 0.022, 0.024, 0.016, head);
  part(SPH, M(0x1a120c), -0.062, 0.015, -0.162, 0.022, 0.024, 0.016, head);
  part(BOX, M(0x1a120c), 0.062, 0.05, -0.165, 0.05, 0.01, 0.01, head).rotation.z = -0.15;
  part(BOX, M(0x1a120c), -0.062, 0.05, -0.165, 0.05, 0.01, 0.01, head).rotation.z = 0.15;
  const nb = part(BOX, skin, 0, -0.005, -0.178, 0.032, 0.075, 0.045, head);
  nb.rotation.x = 0.32;
  part(SPH, skin, 0, -0.045, -0.198, 0.022, 0.026, 0.028, head);
  part(SPH, skin, 0, -0.012, -0.192, 0.02, 0.03, 0.02, head);
  const mo = part(BOX, M(0x4a2218, 0.8), 0, -0.095, -0.165, 0.055, 0.01, 0.01, head);
  const hg = new THREE.Group();
  hg.position.y = 0.15;
  head.add(hg);
  AV.userData.hat = hg;
  part(BOX, M(0x6a7a4a, 0.9), 0, 0.28, 0.18, 0.27, 0.32, 0.13, torso);
  part(BOX, blk, 0, 0.3, -0.2, 0.15, 0.1, 0.08, torso);
  part(CYL, lens, 0, 0.3, -0.25, 0.04, 0.06, 0.04, torso).rotation.x = Math.PI / 2;
  for (const s of [-1, 1]) {
    const st = part(BOX, M(0x5a3a22, 0.8), s * 0.065, 0.38, -0.2, 0.015, 0.11, 0.012, torso);
    st.rotation.z = -s * 0.35;
  }
  AV.userData.legs = legs;
  AV.userData.arms = arms;
  AV.traverse(o => {
    if (o.isMesh) o.castShadow = true;
  });
}
