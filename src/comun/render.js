// ===== RENDER BÁSICO =====
const $ = s => document.querySelector(s);
const renderer = new THREE.WebGLRenderer({canvas: $('#c'), antialias: true, preserveDrawingBuffer: true});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 1400);
function resize() {
  const w = innerWidth,
    h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
addEventListener('resize', resize);
resize();

const sunDir = new THREE.Vector3(-0.5, 0.38, -0.42).normalize();
const HOR = new THREE.Color(0xdcd9c6);
scene.fog = new THREE.Fog(HOR, 90, 520);
const sky = new THREE.Mesh(
  new THREE.SphereGeometry(1000, 32, 16),
  new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {top: {value: new THREE.Color(0x5d8fbd)}, hor: {value: HOR}, sun: {value: sunDir}},
    vertexShader:
      'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:
      'uniform vec3 top;uniform vec3 hor;uniform vec3 sun;varying vec3 vP;void main(){float h=max(vP.y,0.0);vec3 c=mix(hor,top,pow(h,0.5));float s=max(dot(vP,sun),0.0);c+=vec3(1.0,0.86,0.62)*pow(s,300.0)*1.2+vec3(1.0,0.8,0.5)*pow(s,8.0)*0.22;if(vP.y<0.0)c=hor*0.92;gl_FragColor=vec4(c,1.0);}'
  })
);
scene.add(sky);
const sun = new THREE.DirectionalLight(0xffe9c8, 1.25);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, {left: -70, right: 70, top: 70, bottom: -70, near: 1, far: 400});
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.03;
scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight(0xbcd4e6, 0x5a4c30, 0.62);
scene.add(hemi);

let seed = 12345;
function rnd() {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
