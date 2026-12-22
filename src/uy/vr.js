// ===== VR (WebXR) — en prueba: mirar 360°, tableta en la mano izquierda, foto con el gatillo derecho =====
const XRT = (window.XRT = {
  on: false,
  dolly: new THREE.Group(),
  yaw: 0,
  floor: true,
  msg: '',
  hand: {},
  snap: 0,
  fps: 0,
  fpsN: 0,
  fpsT: 0,
  hover: -1
});
{
  const tc = document.createElement('canvas');
  tc.width = 640;
  tc.height = 448;
  XRT.tc = tc;
  XRT.tt = new THREE.CanvasTexture(tc);
  XRT.tab = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.168),
    new THREE.MeshBasicMaterial({map: XRT.tt, transparent: true, side: THREE.DoubleSide})
  );
  XRT.tab.position.set(0, 0.07, -0.05);
  XRT.tab.rotation.set(-1.05, 0, 0);
  XRT.btns = [];
  const rg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1)]);
  XRT.ray = new THREE.Line(rg, new THREE.LineBasicMaterial({color: 0xf2c46b}));
  XRT.ray.scale.z = 4;
}
XRT.ctxBtns = () => {
  const L = [{t: '📷 Foto', k: 'foto'}],
    vis = id => {
      const e = $('#' + id);
      return e && e.classList.contains('show');
    };
  if (DIVE.on && !DIVE.out) L.push({t: DIVE.fromCanoe ? '🛶 A la canoa' : '⬆ Salir', k: '#backCar'});
  else {
    if (vis('diveBtn')) L.push({t: '🤿 Bucear', k: '#diveBtn'});
    if (vis('canoeBtn')) L.push({t: '🛶 Canoa', k: '#canoeBtn'});
    if (vis('carBtn')) L.push({t: '🚙 Auto', k: '#carBtn'});
    else if (vis('walkBtn')) L.push({t: '🚶 Caminar', k: '#walkBtn'});
  }
  L.splice(3);
  L.push({t: XRT.fp ? '👁 3ª' : '👁 1ª', k: 'view'}, {t: '⏏ Salir VR', k: 'exit'});
  const w = (616 - (L.length - 1) * 6) / L.length;
  L.forEach((b, i) => {
    b.x = 12 + i * (w + 6);
    b.y = 300;
    b.w = w;
    b.h = 120;
  });
  XRT.btns = L;
};
XRT.draw = () => {
  XRT.ctxBtns();
  const x = XRT.tc.getContext('2d'),
    W = 640,
    Hh = 448;
  x.clearRect(0, 0, W, Hh);
  x.fillStyle = 'rgba(36,28,20,.94)';
  x.beginPath();
  x.roundRect ? x.roundRect(0, 0, W, Hh, 28) : x.rect(0, 0, W, Hh);
  x.fill();
  x.strokeStyle = '#D9B65E';
  x.lineWidth = 8;
  x.stroke();
  x.fillStyle = '#f3ebdd';
  x.font = "700 40px 'Barlow Condensed',sans-serif";
  const n = GOAL.filter(s => SAVE.found[s.id]).length;
  x.fillText('🐾 ' + n + '/' + GOAL.length + '   ' + (placeNameAt ? placeNameAt(car.x, car.z) : ''), 24, 58);
  x.font = "28px 'Barlow Condensed',sans-serif";
  x.fillStyle = '#e6d3a8';
  const m =
    XRT.msg ||
    'Agarre derecho: cámara en la mano (joystick derecho arriba/abajo: zoom) y gatillo para sacar. Joystick izquierdo: moverse. Derecho: girar.';
  const words = m.split(' ');
  let line = '',
    yy = 104;
  for (const w of words) {
    if (x.measureText(line + w).width > 590) {
      x.fillText(line, 24, yy);
      line = '';
      yy += 34;
      if (yy > 240) break;
    }
    line += w + ' ';
  }
  if (yy <= 240) x.fillText(line, 24, yy);
  x.font = '20px monospace';
  x.fillStyle = '#8f8571';
  x.fillText(
    XRT.fps +
      ' fps · ' +
      XRT.dolly.position.x.toFixed(0) +
      ',' +
      XRT.dolly.position.z.toFixed(0) +
      (XRT.floor ? ' · piso' : ' · local'),
    24,
    284
  );
  XRT.btns.forEach((b, i) => {
    x.fillStyle = i === XRT.hover ? '#F28C28' : '#4a3c2c';
    x.fillRect(b.x, b.y, b.w, b.h);
    x.fillStyle = i === XRT.hover ? '#1f160e' : '#f3ebdd';
    x.font = '700 ' + (XRT.btns.length > 4 ? 26 : 30) + "px 'Barlow Condensed',sans-serif";
    x.textAlign = 'center';
    x.fillText(b.t, b.x + b.w / 2, b.y + b.h / 2 + 12);
    x.textAlign = 'left';
  });
  XRT.tt.needsUpdate = true;
};
XRT.fp = true;
XRT.hy = 1.3;
XRT.hx = 0;
XRT.hz = 0;
XRT.hyN = 0;
XRT.hide = on => {
  const u = truck.userData;
  [...(u.glass || []), ...(u.roof || []), ...(u.crates || [])].forEach(m => (m.visible = !on));
  if (u.spare) u.spare.visible = !on;
};
XRT.pose = () => {
  const d = XRT.dolly;
  const tgs = DIVE.on && DIVE.scene ? DIVE.scene : scene;
  if (d.parent !== tgs) tgs.add(d);
  if (DIVE.on && DIVE.pos) {
    XRT.hide(false);
    const now = performance.now();
    if (!XRT.wasDive) {
      XRT.wasDive = 1;
      XRT.dy = photoYaw;
    }
    const yaw = XRT.dy + XRT.yaw,
      c = Math.cos(yaw),
      sn = Math.sin(yaw),
      P = DIVE.pos;
    d.position.set(P.x - (XRT.hx * c + XRT.hz * sn), P.y - XRT.hy, P.z - (-XRT.hx * sn + XRT.hz * c));
    d.rotation.set(0, yaw, 0);
    d.updateMatrixWorld(true);
    const fq = camera.getWorldQuaternion(new THREE.Quaternion()),
      f = new THREE.Vector3(0, 0, -1).applyQuaternion(fq);
    photoYaw = Math.atan2(-f.x, -f.z);
    photoPitch = Math.asin(Math.max(-1, Math.min(1, f.y)));
    XRT.post();
    return;
  }
  if (XRT.wasDive) {
    XRT.wasDive = 0;
  }
  // primera persona: los ojos van en el asiento de la camioneta o en la cabeza del explorador/a (que se apaga)
  if (XRT.fp) {
    const now = performance.now();
    if (now - (XRT.t0 || 0) < 2500 || XRT.hyN < 20) {
      const p = camera.position;
      if (XRT.on && p.y > 0.3 && p.y < 2.3) {
        XRT.hy = XRT.hy * 0.85 + p.y * 0.15;
        XRT.hx = XRT.hx * 0.85 + p.x * 0.15;
        XRT.hz = XRT.hz * 0.85 + p.z * 0.15;
        XRT.hyN++;
      }
    }
    let ex, ey, ez, yaw;
    const onFoot = WALK.on && typeof AV !== 'undefined';
    if (onFoot) {
      if (!XRT.avT || now - XRT.avT > 500) {
        XRT.avT = now;
        const vis = AV.visible;
        AV.visible = true;
        const bb = new THREE.Box3().setFromObject(AV);
        AV.visible = vis;
        XRT.avTop = bb.max.y - AV.position.y;
      }
      ex = AV.position.x;
      ez = AV.position.z;
      ey = AV.position.y + (XRT.avTop || 1.7) - 0.18;
      yaw = AV.rotation.y;
      AV.visible = false;
      XRT.hide(false);
      const fx = -Math.sin(yaw),
        fz = -Math.cos(yaw);
      ex += fx * 0.08;
      ez += fz * 0.08;
    } else {
      const v = new THREE.Vector3(-0.42, 1.8, 0.3);
      truck.updateMatrixWorld();
      truck.localToWorld(v);
      ex = v.x;
      ey = v.y;
      ez = v.z;
      yaw = car.h;
      XRT.hide(true);
    }
    yaw += XRT.yaw;
    const c = Math.cos(yaw),
      sn = Math.sin(yaw);
    d.position.set(ex - (XRT.hx * c + XRT.hz * sn), ey - XRT.hy, ez - (-XRT.hx * sn + XRT.hz * c));
    d.rotation.set(0, yaw, 0);
    d.updateMatrixWorld(true);
    if (typeof sky !== 'undefined') sky.position.set(ex, ey, ez);
    XRT.post();
    return;
  }
  XRT.hide(false);
  if (WALK.on && typeof AV !== 'undefined') AV.visible = true;
  XRT.pose3();
  XRT.post();
};
XRT.pose3 = () => {
  const d = XRT.dolly;
  let x, z, y, h, back, up;
  const wk = WALK.on && typeof AV !== 'undefined';
  if (wk) {
    x = AV.position.x;
    z = AV.position.z;
    y = AV.position.y;
    h = AV.rotation.y;
    back = 3.2;
    up = 0.9;
  } else {
    x = car.x;
    z = car.z;
    y = H(x, z);
    h = car.h;
    back = 7;
    up = 2.6;
  }
  // tercera persona: atrás y arriba, girando suave con la camioneta o el personaje
  const dtp = Math.min(0.1, (performance.now() - (XRT.lt || performance.now())) / 1000);
  XRT.lt = performance.now();
  if (XRT.cy === undefined) XRT.cy = h;
  let dh = ((((h - XRT.cy + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
  XRT.cy += dh * Math.min(1, dtp * 1.6);
  const yy = XRT.cy + XRT.yaw;
  x += Math.sin(yy) * back;
  z += Math.cos(yy) * back;
  y = Math.max(y, H(x, z)) + up;
  if (!XRT.floor) y += 1.2;
  d.position.set(x, y, z);
  d.rotation.set(0, yy, 0);
  d.updateMatrixWorld(true);
  if (typeof sky !== 'undefined') sky.position.set(x, y + 1.5, z);
};
XRT.zf = 50;
XRT.frame = () => {
  const now = performance.now();
  if (!XRT.vf) {
    const c = document.createElement('canvas');
    c.width = 640;
    c.height = 400;
    XRT.fc = c;
    XRT.ft = new THREE.CanvasTexture(c);
    XRT.vrt = new THREE.WebGLRenderTarget(384, 240);
    XRT.pc = new THREE.PerspectiveCamera(50, 1.6, 0.1, 400);
    const g = new THREE.Group(),
      scr = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.125), new THREE.MeshBasicMaterial({map: XRT.vrt.texture})),
      ov = new THREE.Mesh(
        new THREE.PlaneGeometry(0.2, 0.125),
        new THREE.MeshBasicMaterial({map: XRT.ft, transparent: true, depthWrite: false})
      ),
      bz = new THREE.Mesh(new THREE.BoxGeometry(0.216, 0.141, 0.018), new THREE.MeshBasicMaterial({color: 0x1f1a14}));
    ov.position.z = 0.002;
    bz.position.z = -0.0095;
    g.add(bz, scr, ov);
    g.position.set(0, 0.085, -0.07);
    g.rotation.x = -0.35;
    XRT.vf = g;
  }
  const rc = XRT.hand.right,
    res = now - (XRT.resT || 0) < 2600,
    show = !!rc && (!!XRT.ph || res);
  if (show && XRT.vf.parent !== rc) rc.add(XRT.vf);
  if (!show && XRT.vf.parent) XRT.vf.parent.remove(XRT.vf);
  if (XRT.ray) XRT.ray.visible = !XRT.ph;
  if (!show) return;
  const pc = XRT.pc;
  rc.updateMatrixWorld(true);
  rc.matrixWorld.decompose(pc.position, pc.quaternion, pc.scale);
  pc.scale.set(1, 1, 1);
  pc.position.addScaledVector(new THREE.Vector3(0, 0, -1).applyQuaternion(pc.quaternion), 0.12);
  pc.fov = XRT.zf;
  pc.far = camera.far;
  pc.updateProjectionMatrix();
  pc.updateMatrixWorld(true);
  const scn = DIVE.on && DIVE.scene ? DIVE.scene : scene;
  if (XRT.ph && (XRT.vfN = (XRT.vfN || 0) + 1) % 2 === 0) {
    renderer.xr.enabled = false;
    renderer.setRenderTarget(XRT.vrt);
    renderer.render(scn, pc);
    renderer.setRenderTarget(null);
    renderer.xr.enabled = true;
  }
  if (XRT.ph && now - (XRT.tgT || 0) > 200) {
    XRT.tgT = now;
    const tanH = Math.tan(THREE.MathUtils.degToRad(XRT.zf / 2));
    let best = null;
    if (DIVE.on && !DIVE.out) {
      const wp = new THREE.Vector3();
      for (const e of UW.ents) {
        if (e.hidden && e.hidden()) continue;
        e.obj.getWorldPosition(wp);
        const dd = pc.position.distanceTo(wp);
        if (dd > 16) continue;
        const v = wp.clone().project(pc);
        if (v.z > 1 || Math.abs(v.x) > 0.45 || Math.abs(v.y) > 0.45) continue;
        const fr = e.size / (2 * dd * tanH);
        if (fr < 0.05) continue;
        if (!best || fr > best.fr) {
          const fi = e.fish && FISH.find(q => q.id === e.fish),
            sp = e.spec && SPECIES.find(q => q.id === e.spec);
          best = {
            fr,
            name: fi ? fi.name : sp ? sp.name : '',
            known: e.fish ? !!SAVE.fish[e.fish] : !!(SAVE.found[e.spec] && SAVE.found[e.spec].x2)
          };
        }
      }
    } else
      for (const a of animals.concat(typeof CHICKS !== 'undefined' ? CHICKS.map(c => c.pseudo) : [])) {
        if (!a.g || !a.g.visible) continue;
        const t = new THREE.Vector3(a.x, a.y + a.sp.size * 0.45, a.z),
          dd = pc.position.distanceTo(t);
        if (dd > 200) continue;
        const v = t.clone().project(pc);
        if (v.z > 1 || Math.abs(v.x) > 0.5 || Math.abs(v.y) > 0.5) continue;
        if (!a.cave && occluded(pc.position, t)) continue;
        const fr = a.sp.size / (2 * dd * tanH);
        if (fr < 0.035) continue;
        if (!best || fr > best.fr) best = {fr, name: a.sp.name, known: !!SAVE.found[a.sp.id]};
      }
    XRT.tg = best;
  }
  const x = XRT.fc.getContext('2d');
  x.clearRect(0, 0, 640, 400);
  const on = !!XRT.tg,
    col = res ? (XRT.resNew ? '#F28C28' : '#ffffff') : on ? '#F28C28' : 'rgba(255,255,255,.9)';
  if (res) {
    x.fillStyle = 'rgba(0,0,0,.35)';
    x.fillRect(0, 0, 640, 400);
  }
  x.strokeStyle = col;
  x.lineWidth = 7;
  const L = 50,
    x0 = 160,
    y0 = 100,
    x1 = 480,
    y1 = 300;
  [
    [x0, y0, 1, 1],
    [x1, y0, -1, 1],
    [x0, y1, 1, -1],
    [x1, y1, -1, -1]
  ].forEach(([cx, cy, sx, sy]) => {
    x.beginPath();
    x.moveTo(cx + sx * L, cy);
    x.lineTo(cx, cy);
    x.lineTo(cx, cy + sy * L);
    x.stroke();
  });
  x.textAlign = 'center';
  x.lineWidth = 6;
  x.strokeStyle = 'rgba(0,0,0,.7)';
  x.font = "700 40px 'Barlow Condensed',sans-serif";
  let t;
  if (res) t = XRT.resTxt;
  else if (on) t = XRT.tg.known ? XRT.tg.name : '¿? algo que no conocés';
  else t = 'Gatillo: sacar foto';
  {
    let fs = res && XRT.resNew ? 46 : 40;
    x.font = '700 ' + fs + "px 'Barlow Condensed',sans-serif";
    while (fs > 22 && x.measureText(t).width > 600) {
      fs -= 2;
      x.font = '700 ' + fs + "px 'Barlow Condensed',sans-serif";
    }
  }
  x.strokeText(t, 320, res ? 190 : 370);
  x.fillStyle = col;
  x.fillText(t, 320, res ? 190 : 370);
  if (res && XRT.resSub) {
    x.font = "30px 'Barlow Condensed',sans-serif";
    x.strokeText(XRT.resSub, 320, 240);
    x.fillStyle = '#fff';
    x.fillText(XRT.resSub, 320, 240);
  }
  if (!res) {
    x.font = "700 30px 'Barlow Condensed',sans-serif";
    x.textAlign = 'right';
    x.strokeText((50 / XRT.zf).toFixed(1) + '×', 620, 44);
    x.fillStyle = '#fff';
    x.fillText((50 / XRT.zf).toFixed(1) + '×', 620, 44);
  }
  x.textAlign = 'left';
  XRT.ft.needsUpdate = true;
};
XRT.post = () => {
  XRT.frame();
  const ses = renderer.xr.getSession && renderer.xr.getSession();
  if (ses) {
    let ii = 0;
    for (const src of ses.inputSources) {
      XRT.bind(ii++, src.handedness);
    }
  }
  XRT.dbg = [];
  if (ses) {
    let ii = 0;
    for (const src of ses.inputSources) {
      const g = src.gamepad,
        c = XRT.ctls && XRT.ctls[ii];
      XRT.dbg.push(
        (src.handedness || '?') +
          (src.hand ? ' mano' : '') +
          (g ? ' b' + g.buttons.length + ' a' + g.axes.length : ' sin gamepad') +
          (c ? (c.grip.visible ? ' grip✓' : ' grip✗') + (c.ctl.visible ? ' rayo✓' : ' rayo✗') : '')
      );
      if (g) {
        const tr = !!(g.buttons[0] && g.buttons[0].pressed),
          sq = !!(g.buttons[1] && g.buttons[1].pressed),
          k = 'b' + src.handedness;
        const was = XRT[k] || {};
        if (src.handedness === 'right' || src.hand) {
          XRT.ph = sq;
          if (tr && !was.tr) {
            if (XRT.ph) XRT.shoot();
            else if (XRT.hover >= 0) XRT.press(XRT.btns[XRT.hover].k);
          }
        }
        XRT[k] = {tr, sq};
      }
      ii++;
    }
  }
  if (!XRT.dtx) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 128;
    XRT.dcv = c;
    XRT.dtx = new THREE.CanvasTexture(c);
    XRT.dm = new THREE.Mesh(
      new THREE.PlaneGeometry(0.5, 0.125),
      new THREE.MeshBasicMaterial({map: XRT.dtx, transparent: true, depthTest: false})
    );
    XRT.dm.renderOrder = 999;
    XRT.dm.position.set(0, -0.32, -1.1);
  }
  if (XRT.dm.parent !== camera) camera.add(XRT.dm);
  if (ses)
    for (const src of ses.inputSources) {
      const g = src.gamepad;
      if (!g || g.axes.length < 4) continue;
      const ax = g.axes[2],
        ay = g.axes[3];
      if (src.handedness === 'left') {
        keys.KeyW = ay < -0.4;
        keys.KeyS = ay > 0.4;
        keys.KeyA = ax < -0.4;
        keys.KeyD = ax > 0.4;
        if (WALK.on) {
          T.moveY = Math.abs(ay) > 0.2 ? -ay : 0;
          T.moveX = Math.abs(ax) > 0.2 ? ax : 0;
        }
      } else if (src.handedness === 'right') {
        const tz = performance.now(),
          dz = Math.min(0.1, (tz - (XRT.zt || tz)) / 1000);
        XRT.zt = tz;
        if (XRT.ph) {
          if (Math.abs(ay) > 0.15) XRT.zf = Math.max(6, Math.min(60, XRT.zf * Math.exp(ay * dz * 1.8)));
        } else {
          if (Math.abs(ax) > 0.7) {
            if (!XRT.snap) {
              XRT.yaw -= (Math.sign(ax) * Math.PI) / 6;
              XRT.snap = 1;
            }
          } else if (Math.abs(ax) < 0.3) XRT.snap = 0;
        }
      }
    }
  // rayo de la mano derecha sobre la tableta
  {
    const lg = XRT.ctls && XRT.ctls.find(c => c.ctl.userData.hd === 'left');
    const ok = lg && lg.grip.visible;
    const anyLeft = XRT.ses && [...XRT.ses.inputSources].some(q => q.handedness === 'left');
    if (!ok && !anyLeft && XRT.tab.parent !== camera && performance.now() - XRT.t0 > 3000) {
      camera.add(XRT.tab);
      XRT.tab.position.set(0, -0.3, -0.55);
      XRT.tab.rotation.set(-0.5, 0, 0);
    } else if (ok && XRT.tab.parent !== lg.grip) {
      lg.grip.add(XRT.tab);
      XRT.tab.position.set(0, 0.07, -0.05);
      XRT.tab.rotation.set(-1.05, 0, 0);
    }
  }
  XRT.hover = -1;
  const rc = XRT.hand.right && XRT.hand.right.visible ? XRT.hand.right : camera;
  if (XRT.tab.parent) {
    const o = new THREE.Vector3(),
      dir = new THREE.Vector3(0, 0, -1);
    rc.getWorldPosition(o);
    dir.applyQuaternion(rc.getWorldQuaternion(new THREE.Quaternion()));
    const r = new THREE.Raycaster(o, dir, 0, 3);
    const hit = r.intersectObject(XRT.tab)[0];
    if (hit && hit.uv) {
      const px = hit.uv.x * 640,
        py = (1 - hit.uv.y) * 448;
      XRT.hover = XRT.btns.findIndex(b => px > b.x && px < b.x + b.w && py > b.y && py < b.y + b.h);
      XRT.ray.scale.z = hit.distance;
    } else XRT.ray.scale.z = 4;
  }
  if (XRT.fl && XRT.fl.material.opacity > 0) {
    XRT.fl.material.opacity = Math.max(0, 0.8 - (performance.now() - XRT.flT) / 250);
  }
  const now = performance.now();
  XRT.fpsN++;
  if (now - XRT.fpsT > 1000) {
    XRT.fps = XRT.fpsN;
    XRT.fpsN = 0;
    XRT.fpsT = now;
    XRT.draw();
    const x = XRT.dcv.getContext('2d');
    x.clearRect(0, 0, 512, 128);
    x.fillStyle = 'rgba(0,0,0,.55)';
    x.fillRect(0, 0, 512, 128);
    x.fillStyle = '#ffe9a8';
    x.font = '22px monospace';
    x.fillText(
      XRT.fps +
        ' fps · controles: ' +
        (XRT.dbg.length || 0) +
        ' · ' +
        (XRT.ses ? XRT.ses.visibilityState : '') +
        ' · ' +
        renderer.info.render.calls +
        ' dib.',
      10,
      28
    );
    if (!XRT.dbg.length) x.fillText('Sin controles: botón Meta y luego Reanudar', 10, 60);
    if (XRT.shotTxt && performance.now() - XRT.flT < 6000) x.fillText(XRT.shotTxt, 10, 120);
    XRT.dbg.slice(0, 2).forEach((t, i) => x.fillText(t, 10, 60 + i * 30));
    XRT.dtx.needsUpdate = true;
  } else if (XRT.hover !== XRT._lh) {
    XRT.draw();
  }
  XRT._lh = XRT.hover;
};
// foto en VR: lo que mira la cabeza, con una cámara de foto común
XRT.press = k => {
  if (k && k[0] === '#') {
    const e = $(k);
    if (e) e.click();
    setTimeout(() => XRT.draw(), 400);
    setTimeout(() => XRT.draw(), 1500);
    return;
  }
  if (k === 'view') {
    XRT.fp = !XRT.fp;
    XRT.cy = undefined;
    XRT.draw();
    return;
  }
  if (k === 'foto') XRT.shoot();
  else if (k === 'walk') {
    if (WALK.on) endWalk();
    else startWalk();
    XRT.draw();
  } else if (k === 'exit' && XRT.ses) XRT.ses.end();
};
XRT.setupCtl = () => {
  if (XRT.ctls) return;
  XRT.ctls = [];
  for (let i = 0; i < 2; i++) {
    const ctl = renderer.xr.getController(i),
      grip = renderer.xr.getControllerGrip(i);
    XRT.dolly.add(ctl);
    XRT.dolly.add(grip);
    XRT.ctls.push({ctl, grip});
    ctl.addEventListener('connected', e => {
      XRT.bind(i, e.data && e.data.handedness);
    });
  }
};
XRT.bind = (i, hd) => {
  const c = XRT.ctls && XRT.ctls[i];
  if (!c || !hd || c.ctl.userData.hd === hd) return;
  c.ctl.userData.hd = hd;
  if (hd === 'left') {
    c.grip.add(XRT.tab);
  } else if (hd === 'right') {
    XRT.hand.right = c.ctl;
    c.ctl.add(XRT.ray);
  }
  XRT.draw();
};
XRT.shoot = () => {
  const hc = XRT.ph && XRT.pc && XRT.hand.right,
    xc = hc ? XRT.pc : renderer.xr.getCamera(camera),
    M4 = xc.matrixWorld.clone(),
    par = camera.parent,
    fov = camera.fov,
    asp = camera.aspect;
  const scn = DIVE.on && DIVE.scene ? DIVE.scene : scene,
    uw = DIVE.on && !DIVE.out;
  const pos = new THREE.Vector3(),
    q = new THREE.Quaternion(),
    sc = new THREE.Vector3();
  M4.decompose(pos, q, sc);
  if (par) par.remove(camera);
  camera.position.copy(pos);
  camera.quaternion.copy(q);
  camera.fov = hc ? XRT.zf : 55;
  camera.aspect = 1.6;
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld(true);
  const rt = XRT.rt || (XRT.rt = new THREE.WebGLRenderTarget(640, 400));
  renderer.xr.enabled = false;
  renderer.setRenderTarget(rt);
  renderer.render(scn, camera);
  renderer.setRenderTarget(null);
  renderer.xr.enabled = true;
  const px = new Uint8Array(640 * 400 * 4);
  renderer.readRenderTargetPixels(rt, 0, 0, 640, 400, px);
  const c = document.createElement('canvas');
  c.width = 640;
  c.height = 400;
  const id = c.getContext('2d').createImageData(640, 400);
  for (let yy = 0; yy < 400; yy++) id.data.set(px.subarray((399 - yy) * 640 * 4, (400 - yy) * 640 * 4), yy * 640 * 4);
  c.getContext('2d').putImageData(id, 0, 0);
  const og = window.grabThumb;
  window.grabThumb = () => {
    thumbC.getContext('2d').drawImage(c, 0, 0, 640, 400, 0, 0, 240, 150);
    try {
      return thumbC.toDataURL('image/jpeg', 0.72);
    } catch (e) {
      return '';
    }
  };
  const before = new Set(Object.keys(SAVE.found)),
    beforeF = new Set(Object.keys(SAVE.fish || {}));
  const op = photo;
  photo = true;
  try {
    shotLabel = '';
    if (uw) shootDive();
    else shootCore();
  } catch (e) {
    XRT.msg = 'Error en la foto: ' + e.message;
  }
  photo = op;
  window.grabThumb = og;
  camera.fov = fov;
  camera.aspect = asp;
  camera.updateProjectionMatrix();
  if (par) par.add(camera);
  if (!XRT.fl) {
    XRT.fl = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: 0, depthTest: false})
    );
    XRT.fl.renderOrder = 1000;
    XRT.fl.position.set(0, 0, -0.5);
  }
  camera.add(XRT.fl);
  XRT.fl.material.opacity = 0.8;
  XRT.flT = performance.now();
  XRT.shotTxt = shotLabel ? '📷 ' + shotLabel : '📷 nada para registrar';
  {
    const nw = Object.keys(SAVE.found).filter(k => !before.has(k)),
      nf = Object.keys(SAVE.fish || {}).filter(k => !beforeF.has(k));
    XRT.resNew = nw.length + nf.length > 0;
    XRT.resT = performance.now();
    if (nf.length) {
      const fi = FISH.find(q => q.id === nf[0]);
      XRT.resTxt = '✦ ¡Pez nuevo! ' + (fi ? fi.name : shotLabel);
      XRT.resSub = 'Quedó en tu bitácora';
    } else if (nw.length) {
      const sp = SPECIES.find(q => q.id === nw[0]);
      XRT.resTxt = '✦ ¡Especie nueva! ' + (sp ? sp.name : shotLabel);
      XRT.resSub = 'Quedó en tu cuaderno';
    } else {
      XRT.resTxt = shotLabel ? '✓ ' + shotLabel : 'No había nada para registrar';
      XRT.resSub = shotLabel ? '' : 'Acercate o apuntá mejor';
    }
  }
  if (!XRT.msg.startsWith('Error'))
    XRT.msg = '📷 ' + (shotLabel ? shotLabel : 'Foto sacada (no había nada que registrar)');
  XRT.draw();
};
{
  const ot = window.toast;
  window.toast = function (m, c) {
    if (XRT.on) {
      XRT.msg = String(m).replace(/<[^>]*>/g, '');
      XRT.draw && XRT.draw();
    }
    return ot.apply(this, arguments);
  };
}
(async () => {
  try {
    if (!navigator.xr || !navigator.xr.isSessionSupported) return;
    if (!(await navigator.xr.isSessionSupported('immersive-vr'))) return;
    $('#xrBtn').hidden = false;
  } catch (e) {}
})();
$('#xrBtn').onclick = async () => {
  if (XRT.on || XRT.starting) return;
  XRT.starting = true;
  $('#xrBtn').textContent = '🥽 …';
  let ses;
  try {
    const old = renderer.xr.getSession && renderer.xr.getSession();
    if (old) {
      try {
        await old.end();
      } catch (_) {}
    }
    if (renderer.getContext().isContextLost()) {
      XRT.starting = false;
      $('#xrBtn').textContent = '🥽 VR';
      announce(
        'VR',
        'El dibujo del juego se perdió (pasa al cambiar de placa de video). Recargá la página y tocá VR de nuevo.'
      );
      return;
    }
    ses = await navigator.xr.requestSession('immersive-vr', {optionalFeatures: ['local-floor']});
  } catch (e) {
    XRT.starting = false;
    $('#xrBtn').textContent = '🥽 VR';
    announce(
      'VR',
      /already an active/i.test(String(e && e.message))
        ? 'Ya hay una sesión de VR abierta: mirá dentro del visor. Si no ves nada ahí, recargá la página y probá de nuevo.'
        : 'No se pudo entrar en VR: ' + ((e && e.message) || e)
    );
    return;
  }
  XRT.starting = false;
  $('#xrBtn').textContent = '🥽 VR';
  XRT.on = true;
  XRT.yaw = 0;
  XRT.cy = undefined;
  XRT.msg = '';
  XRT.hyN = 0;
  XRT.hy = 1.3;
  XRT.hx = 0;
  XRT.hz = 0;
  if (photo) togglePhoto(false);
  if (bookOpen) toggleBook(false);
  if (mapOpen) toggleMap(false);
  if (XRT.dolly.parent !== scene) scene.add(XRT.dolly);
  XRT.dolly.add(camera);
  camera.position.set(0, 0, 0);
  camera.rotation.set(0, 0, 0);
  XRT.ses = ses;
  XRT.t0 = performance.now();
  XRT.setupCtl();
  try {
    renderer.xr.setFramebufferScaleFactor(0.5);
  } catch (e) {}
  XRT.far = camera.far;
  camera.far = 170;
  if (typeof sky !== 'undefined') {
    XRT.ssc = sky.scale.x;
    sky.scale.setScalar(XRT.ssc * 0.155);
  }
  camera.updateProjectionMatrix();
  if (scene.fog && scene.fog.far) {
    XRT.ff = [scene.fog.near, scene.fog.far];
    scene.fog.near = Math.min(scene.fog.near, 90);
    scene.fog.far = 165;
  }
  XRT.lk = LODK;
  LODK = Math.min(LODK, 0.6);
  LODT = -9;
  if (typeof sun !== 'undefined') {
    XRT.sc = sun.castShadow;
    sun.castShadow = false;
  }
  renderer.xr.enabled = true;
  XRT.floor = true;
  renderer.xr.setReferenceSpaceType('local-floor');
  try {
    await renderer.xr.setSession(ses);
  } catch (e) {
    XRT.floor = false;
    renderer.xr.setReferenceSpaceType('local');
    try {
      await renderer.xr.setSession(ses);
    } catch (e2) {
      XRT.on = false;
      renderer.xr.enabled = false;
      try {
        ses.end();
      } catch (_) {}
      announce('VR', 'No se pudo empezar la VR: ' + ((e2 && e2.message) || e2));
      return;
    }
  }
  XRT.draw();
  XRT.frames = 0;
  XRT.errs = 0;
  renderer.setAnimationLoop(() => {
    XRT.frames++;
    try {
      loop();
    } catch (e) {
      XRT.errs++;
      if (XRT.errs < 4) {
        console.error(e);
        announce('VR (error)', String((e && e.stack) || e).slice(0, 300));
      }
    }
  });
  XRT.stat = setInterval(() => {
    const b = $('#xrBtn');
    if (!XRT.on) {
      clearInterval(XRT.stat);
      b.textContent = '🥽 VR';
      return;
    }
    b.textContent =
      '🥽 ' +
      XRT.frames +
      ' cuadros · ' +
      (XRT.ses && XRT.ses.visibilityState) +
      (XRT.errs ? ' · ' + XRT.errs + ' errores' : '');
  }, 1000);
  ses.addEventListener('end', () => {
    XRT.on = false;
    XRT.hide(false);
    XRT.wasDive = 0;
    XRT.ph = false;
    if (XRT.vf && XRT.vf.parent) XRT.vf.parent.remove(XRT.vf);
    if (XRT.dolly.parent !== scene) scene.add(XRT.dolly);
    if (typeof sky !== 'undefined' && XRT.ssc) sky.scale.setScalar(XRT.ssc);
    if (XRT.far) {
      camera.far = XRT.far;
      camera.updateProjectionMatrix();
    }
    if (XRT.ff && scene.fog) {
      scene.fog.near = XRT.ff[0];
      scene.fog.far = XRT.ff[1];
    }
    LODK = XRT.lk || LODK;
    LODT = -9;
    if (typeof sun !== 'undefined' && XRT.sc !== undefined) sun.castShadow = XRT.sc;
    if (XRT.tab.parent === camera) camera.remove(XRT.tab);
    if (XRT.dm && XRT.dm.parent) XRT.dm.parent.remove(XRT.dm);
    renderer.setAnimationLoop(null);
    renderer.xr.enabled = false;
    XRT.dolly.remove(camera);
    for (const c in keys) keys[c] = false;
    T.moveX = 0;
    T.moveY = 0;
    if (WALK.on && typeof AV !== 'undefined') AV.visible = true;
    requestAnimationFrame(loop);
    toast('Saliste de VR.');
    try {
      track('vr_salio', XRT.fps + ' fps');
    } catch (e) {}
  });
};

requestAnimationFrame(loop);
