// ===== CÁMARA =====
const camPos = new THREE.Vector3(car.x, car.y + 5, car.z + 12);
function updateCamera(dt) {
  if (camera.view && camera.view.enabled) camera.clearViewOffset();
  if (photo) {
    const free = !caveView && !DIVE.on;
    const PJ = window.PJ || {x: 0, y: 0};
    const rot =
        -(DIVE.on ? (T.lookX || 0) * 0.9 : 0) +
        Math.max(
          -1,
          Math.min(
            1,
            (k('ArrowLeft') || (!free && !DIVE.on && k('KeyA')) || T.left ? 1 : 0) -
              (k('ArrowRight') || (!free && !DIVE.on && k('KeyD')) || T.right ? 1 : 0) +
              (T.steerA || 0)
          )
        ),
      // flechas arriba/abajo inclinan en todos los modos foto; los pedales en pantalla, solo en la camioneta
      // (caminando, el pedal hace avanzar al personaje)
      tilt = DIVE.on
        ? (T.lookY || 0) * 0.8 + (k('ArrowUp') ? 1 : 0) - (k('ArrowDown') ? 1 : 0)
        : caveView
          ? 0
          : (k('ArrowUp') ? 1 : 0) - (k('ArrowDown') ? 1 : 0) + (WALK.on ? 0 : (T.up ? 1 : 0) - (T.down ? 1 : 0));
    const f = photoFov / 55;
    photoYaw += rot * dt * 1.3 * f;
    photoPitch = Math.max(-1.35, Math.min(1.4, photoPitch + tilt * dt * 0.9 * f));
    // zoom: + y −, o 3 (acercar) y 1 (alejar), en todos los modos foto
    if (k('Equal') || k('NumpadAdd') || k('Digit3') || k('Numpad3') || Z.in)
      photoFov = Math.max(3.4, photoFov * (1 - dt * 1.4));
    if (k('Minus') || k('NumpadSubtract') || k('Digit1') || k('Numpad1') || Z.out)
      photoFov = Math.min(130, photoFov * (1 + dt * 1.4));
    const PO = window.PHOFF || (window.PHOFF = {x: 0, y: 0, z: 0});
    if (free) {
      const mf = (k('KeyW') ? 1 : 0) - (k('KeyS') ? 1 : 0) - PJ.y,
        ms = (k('KeyD') ? 1 : 0) - (k('KeyA') ? 1 : 0) + PJ.x,
        mu = (k('KeyE') ? 1 : 0) - (k('KeyQ') ? 1 : 0),
        sp = dt * 1.6;
      PO.x += (-Math.sin(photoYaw) * mf + Math.cos(photoYaw) * ms) * sp;
      PO.z += (-Math.cos(photoYaw) * mf - Math.sin(photoYaw) * ms) * sp;
      PO.y = Math.max(-0.9, Math.min(1.5, PO.y + mu * sp));
      const R = WALK.on ? 2 : 3,
        l = Math.hypot(PO.x, PO.z);
      if (l > R) {
        PO.x *= R / l;
        PO.z *= R / l;
      }
    }
    if (DIVE.on) {
      swim(dt);
      camera.position.copy(DIVE.pos);
      if (DIVE.out) camera.position.y = DIVE.wl + 0.32;
    } else if (caveView) {
      caveWalk(dt);
      if (caveView) camera.position.copy(caveView);
    } else {
      const PO = window.PHOFF || {x: 0, y: 0, z: 0};
      const px = car.x + PO.x,
        pz = car.z + PO.z;
      camera.position.set(
        px,
        Math.max(H(px, pz) + 0.4, car.y + (WALK.on ? (CANOE.on ? 0.95 : 1.62) : 2.75) + PO.y),
        pz
      );
    }
    tmpV
      .set(-Math.sin(photoYaw) * Math.cos(photoPitch), Math.sin(photoPitch), -Math.cos(photoYaw) * Math.cos(photoPitch))
      .add(camera.position);
    camera.lookAt(tmpV);
    camera.fov = photoFov;
    $('#zoomlbl').textContent = (55 / photoFov).toFixed(1).replace('.0', '') + '×';
  } else {
    if (window._camLk !== camLock) {
      window._camLk = camLock;
      const cb = $('#camMode');
      if (cb) {
        cb.textContent = camLock ? '🎥 Libre' : '🎥 Seguir';
        cb.classList.toggle('free', camLock);
      }
    }
    if (!dragging && !camLock) {
      camOrbit *= 1 - Math.min(1, dt * 1.2);
      camTilt *= 1 - Math.min(1, dt * 1.2);
    }
    const yaw = car.h + camOrbit,
      bx = Math.sin(yaw),
      bz = Math.cos(yaw);
    const inC = WALK.on || (car.x < -67 && car.x > -82 && Math.abs(car.z + 185) < 4.6);
    const cDist = (WALK.on ? (CANOE.on ? 6.4 : 4.6) : inC ? 5.6 : 11.35) * camZoom * (1 + Math.max(0, camTilt) * 0.7),
      cEl = Math.atan2(inC ? 2.5 : 4.3, inC ? 5 : 10.5) + camTilt,
      cB = Math.cos(cEl) * cDist,
      cU = Math.sin(cEl) * cDist;
    const pOff = WALK.on ? 0 : 1.4,
      pX = car.x + Math.sin(car.h) * pOff + CAMPAN.x,
      pZ = car.z + Math.cos(car.h) * pOff + CAMPAN.z;
    const want = new THREE.Vector3(pX + bx * cB, car.y + cU, pZ + bz * cB);
    // mirando hacia arriba (cámara baja): si quedaría bajo el suelo, se acerca a la persona o la camioneta
    // por la misma línea, en vez de subirse
    const baja = cEl < 0.12,
      tY = car.y + (WALK.on ? 1.3 : 1.5),
      sep = WALK.on ? 0.35 : 0.6;
    if (baja)
      for (let s = 1; s > 0.12; s -= 0.08) {
        const x = pX + bx * cB * s,
          z = pZ + bz * cB * s,
          y = tY + (want.y - tY) * s;
        want.set(x, y, z);
        if (y > H(x, z) + sep) break;
      }
    camPos.lerp(want, 1 - Math.exp(-dt * 4.5));
    const gh = H(camPos.x, camPos.z) + (baja ? sep : 1.4);
    if (camPos.y < gh) camPos.y = gh;
    if (camPos.y < 0.6) camPos.y = 0.6;
    camera.position.copy(camPos);
    // cuanto más baja la cámara, más se levanta la mirada
    const arriba = Math.max(0, 0.12 - cEl) * cDist * 1.1;
    camera.lookAt(pX - bx * (WALK.on ? 1.5 : 3), tY + arriba, pZ - bz * (WALK.on ? 1.5 : 3));
    camera.fov += (62 + Math.min(8, Math.abs(car.v) * 0.35) - camera.fov) * Math.min(1, dt * 3);
  }
  if (shake > 0) {
    camera.position.x += (Math.random() - 0.5) * shake;
    camera.position.y += (Math.random() - 0.5) * shake;
    shake = Math.max(0, shake - dt * 1.6);
  }
  camera.updateProjectionMatrix();
}
