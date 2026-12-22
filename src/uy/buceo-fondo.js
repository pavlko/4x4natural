function buildUnder(d) {
  if (UW.built[d.id]) return;
  const G = new THREE.Group();
  G.visible = false;
  scene.add(G);
  UW.built[d.id] = G;
  const K = d.kinds,
    ups = UW.ups,
    ents = UW.ents;
  if (K.includes('arrecife')) {
    buildPunta(d, G);
    return;
  }
  const rk = M(0x6a675e, 0.95, {flatShading: true}),
    rg = jitter(new THREE.DodecahedronGeometry(1, 1), 0.35),
    Hf = (x, z) => H(x, z);
  if (d.calm) {
    const pg = bladeGeo(10, 0.28, 0.012, 0.3, 0.15, Math.random),
      mos = M(0x4f7a3a, 0.95, {flatShading: true});
    for (let i = 0; i < 140; i++) {
      const [x, z] = waterPt(d.cx, d.cz, 0.3, d.pool + 0.6, 0.35, d.wl),
        y = H(x, z);
      if (i % 3 === 0) {
        const m = part(SPH, mos, x, y + 0.02, z, 0.12 + Math.random() * 0.2, 0.04, 0.12 + Math.random() * 0.2, G);
      } else {
        const m = new THREE.Mesh(
          pg,
          new THREE.MeshLambertMaterial({color: i % 2 ? 0x5f9a4a : 0x7aa85a, side: THREE.DoubleSide})
        );
        m.position.set(x, y, z);
        m.rotation.y = Math.random() * 6;
        const sc = 0.6 + Math.random() * 0.6;
        m.scale.set(sc, sc, sc);
        m.castShadow = false;
        m.receiveShadow = false;
        G.add(m);
        ups.push(t => {
          m.rotation.z = Math.sin(t * 1.2 + x * 3) * 0.08;
        });
      }
    }
    const pts = new THREE.BufferGeometry(),
      N = 160,
      P = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      P[i * 3] = d.cx + (Math.random() - 0.5) * d.pool * 1.8;
      P[i * 3 + 1] = d.wl - 0.2 - Math.random() * 1.1;
      P[i * 3 + 2] = d.cz + (Math.random() - 0.5) * d.pool * 1.8;
    }
    pts.setAttribute('position', new THREE.BufferAttribute(P, 3));
    const pp = new THREE.Points(
      pts,
      new THREE.PointsMaterial({color: 0xe8f2e0, size: 0.035, transparent: true, opacity: 0.8})
    );
    G.add(pp);
    ups.push((t, dt) => {
      for (let i = 0; i < N; i++) {
        P[i * 3 + 2] += dt * 0.45;
        P[i * 3] += Math.sin(t + i) * dt * 0.04;
        if (P[i * 3 + 2] > d.cz + d.pool * 0.9) P[i * 3 + 2] = d.cz - d.pool * 0.9;
      }
      pts.attributes.position.needsUpdate = true;
    });
  }
  for (let i = 0; i < (d.calm ? 14 : 16); i++) {
    const [x, z] = waterPt(d.cx, d.cz, 1, 12, 1.2, d.wl || 0),
      s = 0.3 + Math.random() * 0.8,
      m = new THREE.Mesh(rg, rk);
    m.position.set(x, Hf(x, z) + s * 0.25, z);
    m.scale.set(s, s * 0.7, s);
    m.rotation.set(Math.random() * 3, Math.random() * 3, 0);
    G.add(m);
  }
  if (K.includes('vieja')) {
    const [rx, rz] = waterPt(d.cx, d.cz, 1.5, 6, 1.6, d.wl || 0),
      ry = Hf(rx, rz),
      big = new THREE.Mesh(rg, rk);
    big.position.set(rx, ry + 0.35, rz);
    big.scale.set(1.1, 0.75, 1);
    G.add(big);
    big.updateMatrixWorld(true);
    const rc = new THREE.Raycaster(new THREE.Vector3(rx + 0.15, ry + 6, rz + 0.1), new THREE.Vector3(0, -1, 0)),
      hit = rc.intersectObject(big)[0],
      top = hit ? hit.point.y : ry + 1.1;
    const f = viejaMesh();
    f.position.set(rx + 0.15, top + 0.03, rz + 0.1);
    f.rotation.y = 0.6;
    G.add(f);
    ents.push({fish: 'vieja', obj: f, size: 0.75, G});
    ups.push(t => {
      f.userData.tail.rotation.y = Math.sin(t * 2) * 0.25;
    });
  }
  if (K.includes('bagre')) {
    const [bx, bz] = waterPt(d.cx, d.cz, 2, 8, 1.6, d.wl || 0),
      by = Hf(bx, bz);
    for (const o of [-0.75, 0.75]) {
      const r = new THREE.Mesh(rg, rk);
      r.position.set(bx + o, by + 0.2, bz);
      r.scale.set(0.45, 0.45, 0.45);
      G.add(r);
    }
    const slab = new THREE.Mesh(rg, rk);
    slab.position.set(bx, by + 0.72, bz);
    slab.scale.set(1.3, 0.25, 0.9);
    G.add(slab);
    const f = fishMesh(0.6, 0x3b3b3a, 0x2b2b2b, false, true);
    f.children[0].scale.set(0.075, 0.082, 0.34);
    f.userData.tail.position.z = 0.31;
    f.children.forEach(c => {
      if (c.geometry && c.geometry.type === 'ConeGeometry' && c.position.y > 0.05) c.position.y = 0.08;
    });
    part(BOX, M(0x2b2b2b, 0.7, {side: THREE.DoubleSide}), 0, 0.075, 0.15, 0.006, 0.04, 0.2, f);
    f.position.set(bx, by + 0.28, bz);
    f.rotation.y = 1.2;
    bagreBarbels(f);
    G.add(f);
    ents.push({fish: 'bagre', obj: f, size: 0.65, G});
    ups.push(t => {
      f.userData.tail.rotation.y = Math.sin(t * 3) * 0.3;
      f.position.x = bx + Math.sin(t * 0.3) * 0.12;
    });
  }
  if (K.includes('tachuela')) {
    const [tx, tz] = waterPt(d.cx, d.cz, 2, 8, 0.8, d.wl || 0),
      grp = new THREE.Group();
    G.add(grp);
    const fs = [];
    for (let i = 0; i < 5; i++) {
      const f = tachuelaMesh();
      f.userData.o = [i * 1.3, 0.25 + i * 0.08];
      grp.add(f);
      fs.push(f);
    }
    const c0 = new THREE.Object3D();
    G.add(c0);
    ents.push({fish: 'tachuela', obj: c0, size: 0.45, G});
    ups.push(t => {
      const cx = tx + Math.sin(t * 0.15) * 1.2,
        cz = tz + Math.cos(t * 0.12) * 1.2;
      const y = H(cx, cz) + 0.06;
      c0.position.set(cx, y, cz);
      grp.position.copy(c0.position);
      fs.forEach((f, i) => {
        const o = f.userData.o,
          a = o[0] + t * 0.4;
        f.position.set(Math.cos(a) * o[1], Math.max(0, Math.sin(t * 3 + i)) * 0.02, Math.sin(a) * o[1]);
        f.rotation.y = Math.PI - a;
        f.rotation.x = 0.25;
        f.userData.tail.rotation.y = Math.sin(t * 9 + i) * 0.4;
      });
    });
  }
  if (K.includes('bagrecito')) {
    for (let n = 0; n < 2; n++) {
      const [rx, rz] = waterPt(d.cx, d.cz, 2.5, 8, 0.9, d.wl || 0),
        ry = H(rx, rz);
      const rock = new THREE.Mesh(rg, rk);
      rock.position.set(rx, ry + 0.2, rz);
      rock.scale.set(0.7, 0.45, 0.6);
      G.add(rock);
      const f = bagrecitoMesh();
      G.add(f);
      const ph = n * 3;
      ents.push({fish: 'bagrecito', obj: f, size: 0.32, G, hidden: () => f.userData.hid});
      ups.push(t => {
        const c = ((t + ph) % 12) / 12,
          out = c < 0.75 ? Math.sin((Math.PI * c) / 0.75) : 0;
        f.userData.hid = out < 0.15;
        f.position.set(rx + 0.55 + 0.75 * out, ry + 0.12, rz + 0.15);
        f.rotation.y = -Math.PI / 2;
        f.userData.tail.rotation.y = Math.sin(t * 6) * 0.3;
      });
    }
  }
  if (K.includes('cabeza')) {
    const [cx, cz] = waterPt(d.cx, d.cz, 2, 9, 1, d.wl || 0),
      cy = H(cx, cz) + 0.22,
      f = cabezaMesh();
    G.add(f);
    f.position.set(cx, cy, cz);
    f.rotation.y = 1.2;
    const st = {x: cx, z: cz, d: 0};
    ents.push({fish: 'cabeza', obj: f, size: 0.45, G});
    ups.push((t, dt) => {
      f.userData.tail.rotation.y = Math.sin(t * 1.2) * 0.08;
      if (f.position.distanceTo(DIVE.pos) < 1.8 && st.d <= 0) {
        const p = waterPt(cx, cz, 1, 4, 1);
        st.x = p[0];
        st.z = p[1];
        st.d = 1.5;
      }
      if (st.d > 0) {
        st.d -= dt;
        f.position.x += (st.x - f.position.x) * Math.min(1, dt * 4);
        f.position.z += (st.z - f.position.z) * Math.min(1, dt * 4);
        f.position.y = H(f.position.x, f.position.z) + 0.22;
        f.userData.tail.rotation.y = Math.sin(t * 14) * 0.5;
      }
    });
  }
  if (K.includes('dientudo')) {
    const f = dientudoMesh();
    G.add(f);
    ents.push({fish: 'dientudo', obj: f, size: 0.4, G});
    let px = d.cx,
      pz = d.cz;
    ups.push(t => {
      const a = t * 0.25;
      const nx = d.cx + Math.cos(a) * 4.5,
        nz = d.cz + Math.sin(a * 1.3) * 3;
      if (inWater(nx, nz)) {
        px = nx;
        pz = nz;
      }
      const y = Math.min(-0.5, Math.max(H(px, pz) + 0.6, -1));
      const dx = px - f.position.x,
        dz = pz - f.position.z;
      f.position.set(px, y, pz);
      if (Math.hypot(dx, dz) > 1e-3) f.rotation.y = Math.atan2(-dx, -dz);
      f.userData.tail.rotation.y = Math.sin(t * 8) * 0.3;
    });
  }
  const shoreGroup = (id, mesh, n, depth, size, period, op) => {
    let pt = null;
    if (op && op.shallow) {
      const wl = d.wl || 0,
        en = d.anchors[0];
      let bd = 1e9;
      for (let k = 0; k < 600; k++) {
        const a = Math.random() * 6.283,
          r = 2 + Math.random() * 30,
          x = en[0] + Math.cos(a) * r,
          z = en[1] + Math.sin(a) * r,
          h = H(x, z);
        if (h < wl - 0.65 || h > wl - 0.38) continue;
        const dd = Math.hypot(x - en[0], z - en[1]);
        if (dd < bd) {
          bd = dd;
          pt = [x, z];
        }
      }
    }
    for (let k = 0; k < 40 && !pt; k++) {
      const [x, z] = waterPt(d.cx, d.cz, 3, 14, 0.6, d.wl || 0);
      if (H(x, z) > (d.wl || 0) - 0.9) pt = [x, z];
    }
    if (!pt) pt = waterPt(d.cx, d.cz, 3, 12, 0.6, d.wl || 0);
    const [sx, sz] = pt;
    const to = Math.atan2(d.cx - sx, d.cz - sz);
    const pm = new THREE.Mesh(
      bladeGeo(12, 0.6, 0.02, 0.5, 0.3, Math.random),
      M(0x4a7a3a, 0.85, {side: THREE.DoubleSide})
    );
    pm.position.set(sx, H(sx, sz), sz);
    pm.scale.setScalar(1.4);
    G.add(pm);
    const grp = new THREE.Group();
    G.add(grp);
    const fs = [];
    for (let i = 0; i < n; i++) {
      const f = mesh();
      f.userData.o = [Math.random() * 6.28, 0.12 + Math.random() * 0.25, (Math.random() - 0.5) * 0.15];
      grp.add(f);
      fs.push(f);
    }
    const c0 = new THREE.Object3D();
    G.add(c0);
    ents.push({fish: id, obj: c0, size, G, hidden: () => c0.userData.hid});
    const sh = !!(op && op.shallow),
      ow = sh ? 0.85 : 0.55;
    ups.push(t => {
      const c = (t % period) / period,
        out = c < ow ? Math.sin((Math.PI * c) / ow) : 0;
      c0.userData.hid = out < 0.3;
      const r = out * (sh ? 0.9 : 1.6);
      const x = sx + Math.sin(to) * r,
        z = sz + Math.cos(to) * r,
        y = sh
          ? Math.max(H(x, z) + 0.1, (d.wl || 0) - 0.12)
          : depth === null
            ? Math.max(H(x, z) + 0.15, (d.wl || 0) - 0.7)
            : (d.wl || 0) - depth;
      c0.position.set(x, y, z);
      grp.position.copy(c0.position);
      fs.forEach((f, i) => {
        const o = f.userData.o,
          a = o[0] + t * 1.4;
        f.position.set(Math.cos(a) * o[1], o[2] * 0.5, Math.sin(a) * o[1]);
        f.rotation.y = Math.PI - a;
        f.userData.tail.rotation.y = Math.sin(t * 14 + i) * 0.5;
        f.visible = out > 0.08 || i < 2;
      });
    });
  };
  if (K.includes('mojarrita')) shoreGroup('mojarrita', mojarritaMesh, 7, null, 0.5, 10);
  if (K.includes('madrecita')) shoreGroup('madrecita', madrecitaMesh, 16, 0.12, 0.35, 14, {shallow: 1});
  if (K.includes('anual')) {
    for (const male of [true, false]) {
      const f = anualMesh(male);
      G.add(f);
      const ph = male ? 0 : 2;
      const c0 = f;
      ents.push({fish: 'anual', obj: f, size: 0.22, G});
      ups.push(t => {
        const a = t * 0.5 + ph,
          x = d.cx + Math.cos(a) * 1.4,
          z = d.cz + Math.sin(a * 1.2) * 1.1;
        f.position.set(x, H(x, z) + 0.1, z);
        f.rotation.y = -a;
        f.userData.tail.rotation.y = Math.sin(t * 10) * 0.4;
      });
    }
  }
  if (K.includes('mojarra')) {
    const sch = new THREE.Group(),
      fs = [];
    G.add(sch);
    for (let i = 0; i < 16; i++) {
      const f = fishMesh(0.22, 0xd2dade, 0xd9b65e, false, true);
      f.userData.o = [Math.random() * 6.28, 0.5 + Math.random() * 0.8, (Math.random() - 0.5) * 0.6];
      sch.add(f);
      fs.push(f);
    }
    const c0 = new THREE.Object3D();
    G.add(c0);
    ents.push({fish: 'mojarra', obj: c0, size: 1.3, G});
    let cx = d.cx,
      cz = d.cz;
    ups.push(t => {
      const nx = d.cx + Math.sin(t * 0.13) * 3,
        nz = d.cz + Math.cos(t * 0.1) * 3;
      if (inWater(nx, nz)) {
        cx = nx;
        cz = nz;
      }
      const cy = Math.min(-0.6, Math.max(H(cx, cz) + 0.7, -1.3 + Math.sin(t * 0.3) * 0.3));
      c0.position.set(cx, cy, cz);
      sch.position.copy(c0.position);
      fs.forEach((f, i) => {
        const o = f.userData.o,
          a = o[0] + t * 1.2;
        f.position.set(Math.cos(a) * o[1], o[2] * 0.5 + Math.sin(t * 2 + i) * 0.06, Math.sin(a) * o[1]);
        f.rotation.y = Math.PI - a;
        f.userData.tail.rotation.y = Math.sin(t * 12 + i) * 0.4;
      });
    });
  }
  if (K.includes('plants')) {
    const pm = M(0x3f6a2a, 0.9, {side: THREE.DoubleSide}),
      reeds = [];
    for (let i = 0; i < 80; i++) {
      const [x, z] = waterPt(d.cx, d.cz, 2, 16, 0.9, d.wl || 0),
        y0 = Hf(x, z),
        hh = Math.max(0.4, Math.min(-y0 - 0.2, 0.8 + Math.random() * 1.6));
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.16, hh, 1, 3), pm);
      pl.geometry.translate(0, hh / 2, 0);
      pl.position.set(x, y0, z);
      pl.rotation.y = Math.random() * 3;
      G.add(pl);
      reeds.push(pl);
    }
    ups.push(t => reeds.forEach((r, i) => (r.rotation.z = Math.sin(t * 0.8 + i) * 0.12)));
  }
  if (K.includes('cuevas')) {
    const pcx = riverX(-257),
      pcz = -257,
      rk2 = M(0x4a4c46, 0.95, {flatShading: true}),
      dk2 = M(0x0e1210, 1),
      fin = M(0xc8552c, 0.7, {side: THREE.DoubleSide}),
      line = M(0x5fd0ff, 0.3, {emissive: 0x2a8fc0, emissiveIntensity: 0.6}),
      bm = M(0x6f6a3e, 0.5);
    const mk = () => {
      const g = new THREE.Group();
      part(SPH, bm, 0, 0, 0, 0.055, 0.1, 0.16, g);
      for (const sd of [-1, 1])
        for (const y of [-0.03, 0.01, 0.05]) part(BOX, line, sd * 0.05, y, 0, 0.004, 0.008, 0.2, g);
      const df = new THREE.Mesh(dorsalCastGeo(), fin);
      df.position.set(0, 0.1, 0.01);
      g.add(df);
      const tl = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.1, 3), fin);
      tl.rotation.x = -Math.PI / 2;
      tl.scale.set(0.15, 1, 1);
      tl.position.z = 0.2;
      g.add(tl);
      g.userData.tail = tl;
      return g;
    };
    for (let c = 0; c < 5; c++) {
      const an = (c / 5) * 6.28 + 0.4;
      let r = 3;
      for (let rr = 3; rr < 9; rr += 0.25) {
        if (H(pcx + Math.cos(an) * rr, pcz + Math.sin(an) * rr) < -3.3) r = rr;
      }
      const cx = pcx + Math.cos(an) * r,
        cz = pcz + Math.sin(an) * r,
        fy = H(cx, cz);
      if (fy > -3) continue;
      const out = an + Math.PI,
        ox = Math.cos(out),
        oz = Math.sin(out),
        px = -oz,
        pz = ox,
        cg = new THREE.Group();
      cg.position.set(cx, fy, cz);
      G.add(cg);
      for (const sd of [-1, 1]) {
        const b = new THREE.Mesh(rg, rk2);
        b.position.set(px * sd * 0.75, 0.45, pz * sd * 0.75);
        b.scale.set(0.65, 0.6, 0.7);
        cg.add(b);
      }
      const roof = new THREE.Mesh(rg, rk2);
      roof.position.set(-ox * 0.2, 1.05, -oz * 0.2);
      roof.scale.set(1.25, 0.32, 1.05);
      cg.add(roof);
      const back = new THREE.Mesh(rg, rk2);
      back.position.set(-ox * 0.9, 0.6, -oz * 0.9);
      back.scale.set(0.9, 0.75, 0.6);
      cg.add(back);
      const hole = new THREE.Mesh(new THREE.SphereGeometry(0.5, 10, 8), dk2);
      hole.position.set(-ox * 0.35, 0.42, -oz * 0.35);
      hole.scale.set(0.9, 0.6, 0.9);
      cg.add(hole);
      const pair = new THREE.Group(),
        a1 = mk(),
        a2 = mk();
      a1.position.x = -0.16;
      a2.position.set(0.16, 0.05, 0.1);
      pair.add(a1, a2);
      const home = new THREE.Vector3(cx + ox * 0.9, fy + 0.55, cz + oz * 0.9),
        hide = new THREE.Vector3(cx - ox * 0.35, fy + 0.35, cz - oz * 0.35);
      pair.position.copy(home);
      G.add(pair);
      ents.push({fish: 'castaneta', obj: pair, size: 0.6, G});
      ups.push((t, dt) => {
        const dd = pair.position.distanceTo(DIVE.pos),
          tg = dd < 3 ? hide : dd > 5 ? home : null;
        if (tg) pair.position.lerp(tg, Math.min(1, dt * (dd < 3 ? 3 : 0.7)));
        pair.rotation.y = Math.atan2(ox, oz) + Math.sin(t * 0.4 + c) * 0.7;
        a1.position.y = Math.sin(t * 1.7 + c) * 0.04;
        a2.position.y = 0.05 + Math.sin(t * 1.5 + 1 + c) * 0.04;
        [a1, a2].forEach((f, i) => (f.userData.tail.rotation.y = Math.sin(t * 9 + i + c) * 0.4));
      });
    }
  }
  if (K.includes('castaneta')) {
    const [hx, hz] = waterPt(d.cx, d.cz, 2, 9, 1.3, d.wl || 0),
      hy = H(hx, hz),
      rock = new THREE.Mesh(rg, rk);
    rock.position.set(hx + 0.5, hy + 0.25, hz);
    rock.scale.set(0.7, 0.55, 0.6);
    G.add(rock);
    const pm = M(0x4f7a30, 0.9, {side: THREE.DoubleSide});
    for (let i = 0; i < 7; i++) {
      const hh = 0.6 + Math.random() * 0.7,
        pl = new THREE.Mesh(new THREE.PlaneGeometry(0.14, hh), pm);
      pl.geometry.translate(0, hh / 2, 0);
      pl.position.set(hx - 0.3 + (Math.random() - 0.5) * 0.6, hy, hz + (Math.random() - 0.5) * 0.8);
      pl.rotation.y = Math.random() * 3;
      G.add(pl);
    }
    const mk = () => {
      const g = new THREE.Group(),
        b = M(0x6f6a3e, 0.5),
        line = M(0x5fd0ff, 0.3, {emissive: 0x2a8fc0, emissiveIntensity: 0.6}),
        fin = M(0xc8552c, 0.7, {side: THREE.DoubleSide});
      part(SPH, b, 0, 0, 0, 0.055, 0.1, 0.16, g);
      for (const s of [-1, 1])
        for (const y of [-0.03, 0.01, 0.05]) {
          const l = part(BOX, line, s * 0.05, y, 0, 0.004, 0.008, 0.2, g);
          l.rotation.x = y * 1.5;
        }
      part(BOX, line, 0.045, 0.04, -0.13, 0.004, 0.006, 0.06, g);
      part(BOX, line, -0.045, 0.04, -0.13, 0.004, 0.006, 0.06, g);
      const df = new THREE.Mesh(dorsalCastGeo(), fin);
      df.position.set(0, 0.1, 0.01);
      g.add(df);
      const tl = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.1, 3), fin);
      tl.rotation.x = -Math.PI / 2;
      tl.scale.set(0.15, 1, 1);
      tl.position.z = 0.2;
      g.add(tl);
      g.userData.tail = tl;
      part(SPH, M(0x111111), 0.04, 0.03, -0.12, 0.012, 0.012, 0.012, g);
      part(SPH, M(0x111111), -0.04, 0.03, -0.12, 0.012, 0.012, 0.012, g);
      castExtras(g);
      return g;
    };
    const pair = new THREE.Group(),
      a1 = mk(),
      a2 = mk();
    a1.position.x = -0.18;
    a2.position.set(0.18, 0.05, 0.1);
    pair.add(a1, a2);
    pair.position.set(hx, hy + 0.55, hz);
    G.add(pair);
    const hide = new THREE.Vector3(hx - 0.25, hy + 0.18, hz),
      home = new THREE.Vector3(hx, hy + 0.55, hz);
    ents.push({fish: 'castaneta', obj: pair, size: 0.6, G});
    ups.push((t, dt) => {
      const dd = pair.position.distanceTo(DIVE.pos),
        tg = dd < 3.2 ? hide : dd > 5.5 ? home : null;
      if (tg) pair.position.lerp(tg, Math.min(1, dt * (dd < 3.2 ? 3 : 0.8)));
      pair.rotation.y = Math.sin(t * 0.4) * 0.8;
      a1.position.y = Math.sin(t * 1.7) * 0.04;
      a2.position.y = 0.05 + Math.sin(t * 1.5 + 1) * 0.04;
      [a1, a2].forEach((f, i) => (f.userData.tail.rotation.y = Math.sin(t * 9 + i) * 0.4));
    });
  }
  if (K.includes('espesura')) {
    d.navR = 13;
    const pm = M(0x2f5a24, 0.9, {side: THREE.DoubleSide}),
      pm2 = M(0x3f6a2a, 0.9, {side: THREE.DoubleSide}),
      reeds = [];
    for (let i = 0; i < 420; i++) {
      const a = Math.random() * 6.28,
        r = 12.6 + Math.pow(Math.random(), 1.5) * 7,
        x = d.cx + Math.cos(a) * r,
        z = d.cz + Math.sin(a) * r,
        y0 = H(x, z);
      if (y0 > -0.3) continue;
      if (inCorr(d, x, z)) continue;
      const hh = -y0 + 0.15,
        pl = new THREE.Mesh(new THREE.PlaneGeometry(0.22 + Math.random() * 0.2, hh, 1, 3), i % 2 ? pm : pm2);
      pl.geometry.translate(0, hh / 2, 0);
      pl.position.set(x, y0, z);
      pl.rotation.y = Math.random() * 3;
      G.add(pl);
      reeds.push(pl);
    }
    ups.push(t => {
      for (let i = 0; i < reeds.length; i += 3) reeds[i].rotation.z = Math.sin(t * 0.6 + i) * 0.08;
    });
  }
  if (K.includes('anguila')) {
    const [ex, ez] = waterPt(d.cx, d.cz, 3, 9, 1.6, d.wl || 0),
      ey = H(ex, ez),
      hole = new THREE.Mesh(new THREE.CircleGeometry(0.18, 14), M(0x0d0b08, 1));
    hole.rotation.x = -Math.PI / 2;
    hole.position.set(ex, ey + 0.02, ez);
    G.add(hole);
    const em = M(0x2e261c, 0.55),
      eel = new THREE.Mesh(new THREE.BufferGeometry(), em),
      head = new THREE.Object3D(),
      pts = [];
    for (let i = 0; i < 12; i++) pts.push(new THREE.Vector3());
    eel.position.set(ex, ey, ez);
    eel.frustumCulled = false;
    G.add(eel);
    eel.add(head);
    const eye = part(SPH, M(0x111111), 0, 0, 0, 0.012, 0.012, 0.012, eel),
      cap1 = part(SPH, em, 0, 0, 0, 0.045, 0.045, 0.06, eel),
      cap2 = part(SPH, em, 0, 0, 0, 0.03, 0.03, 0.04, eel);
    const st = {out: 0, t: 0};
    ents.push({fish: 'anguila', obj: head, size: 0.9, G, hidden: () => st.out < 0.5});
    ups.push((t, dt) => {
      st.t -= dt;
      const near = head.getWorldPosition(new THREE.Vector3()).distanceTo(DIVE.pos) < 2.4;
      if (st.t <= 0) {
        st.want = !st.want;
        st.t = st.want ? 9 : 6;
      }
      const want = near ? 0 : st.want ? 1 : 0;
      st.out += (want - st.out) * Math.min(1, dt * (near ? 4 : 0.8));
      const L = st.out * 1.5;
      if (L < 0.06) {
        eel.visible = false;
        return;
      }
      eel.visible = true;
      for (let i = 0; i < 12; i++) {
        const u = i / 11,
          s = L * (1 - u),
          a = t * 1.4 - i * 0.55,
          up = Math.min(s, 0.45);
        pts[i].set(Math.sin(a) * 0.2 * Math.min(1, s * 2), up - 0.05, -(s > 0.45 ? s - 0.45 : 0) + Math.cos(a) * 0.06);
      }
      const curve = new THREE.CatmullRomCurve3(pts),
        old = eel.geometry;
      eel.geometry = new THREE.TubeGeometry(curve, 22, 0.045, 6, false);
      old.dispose();
      head.position.copy(pts[0]);
      cap1.position.copy(pts[0]);
      cap2.position.copy(pts[11]);
      eye.position.set(pts[0].x + 0.03, pts[0].y + 0.02, pts[0].z);
    });
  }
  if (K.includes('cangrejo')) {
    const CSP = {
      cascada: [
        [riverX(-241) + 1.5, -241],
        [riverX(-245.5) - 1.2, -245.5]
      ],
      medio: [
        [riverX(16) + 1.2, 16],
        [riverX(21) - 1.2, 21]
      ]
    }[d.id];
    for (let n = 0; n < 2; n++) {
      const [cx, cz] = CSP ? CSP[n] : waterPt(d.cx, d.cz, 1, 8, 1.0, d.wl || 0),
        cy = H(cx, cz),
        rock = new THREE.Mesh(rg, rk);
      rock.position.set(cx, cy + 0.1, cz);
      rock.scale.set(0.55, 0.22, 0.5);
      G.add(rock);
      const cr = new THREE.Group(),
        b = M(0xa8603a, 0.6);
      part(SPH, b, 0, 0.03, 0, 0.05, 0.025, 0.06, cr);
      const tl = part(SPH, b, 0, 0.02, 0.06, 0.035, 0.018, 0.035, cr);
      for (const s of [-1, 1]) {
        part(SPH, b, s * 0.06, 0.03, -0.06, 0.022, 0.014, 0.03, cr);
        for (let k = 0; k < 3; k++) {
          const l = part(BOX, b, s * 0.06, 0.015, -0.01 + k * 0.025, 0.05, 0.006, 0.006, cr);
          l.rotation.z = s * 0.4;
        }
      }
      part(SPH, M(0x111111), 0.015, 0.05, -0.055, 0.006, 0.006, 0.006, cr);
      part(SPH, M(0x111111), -0.015, 0.05, -0.055, 0.006, 0.006, 0.006, cr);
      cr.scale.setScalar(2.4);
      G.add(cr);
      const home = new THREE.Vector3(cx + 0.6, cy + 0.02, cz + 0.1),
        hide = new THREE.Vector3(cx + 0.38, cy, cz);
      cr.position.copy(home);
      ents.push({spec: 'cangrejo', label: 'Entre las piedras', obj: cr, size: 0.4, G});
      ups.push((t, dt) => {
        const dd = cr.position.distanceTo(DIVE.pos),
          tg = dd < 1.2 ? hide : dd > 2.5 ? home : null;
        if (tg) cr.position.lerp(tg, Math.min(1, dt * (dd < 1.2 ? 3 : 0.6)));
        cr.rotation.y = Math.sin(t * 0.5 + n) * 0.6;
      });
    }
  }
  if (K.includes('bigua')) {
    const bg = new THREE.Group(),
      k = M(0x1c1d1f, 0.5);
    part(SPH, k, 0, 0, 0, 0.1, 0.09, 0.28, bg);
    const nk = part(CYL, k, 0, 0.02, -0.32, 0.035, 0.22, 0.035, bg);
    nk.rotation.x = Math.PI / 2;
    part(SPH, k, 0, 0.02, -0.45, 0.05, 0.045, 0.07, bg);
    const bk = part(CONE, M(0x8a8a80), 0, 0.02, -0.55, 0.015, 0.1, 0.015, bg);
    bk.rotation.x = -Math.PI / 2;
    part(SPH, M(0xd9a43a), 0, -0.02, -0.44, 0.03, 0.025, 0.035, bg);
    const ft = [];
    for (const s of [-1, 1]) {
      const f = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 3), M(0x2a2b2e, 0.6, {side: THREE.DoubleSide}));
      f.rotation.x = Math.PI / 2;
      f.scale.set(1, 1, 0.2);
      f.position.set(s * 0.05, -0.04, 0.34);
      bg.add(f);
      ft.push(f);
    }
    G.add(bg);
    ents.push({spec: 'bigua', label: 'Pescando bajo el agua', obj: bg, size: 0.85, G});
    const cyc = {t: Math.random() * 10};
    ups.push((t, dt) => {
      cyc.t += dt;
      const T = 14,
        u = (cyc.t % T) / T,
        sch = UW.ents.find(e => e.fish === 'mojarra' && e.G === G),
        c = sch ? sch.obj.position : new THREE.Vector3(d.cx, -1.2, d.cz);
      let x, y, z;
      if (u < 0.15) {
        const a = u / 0.15;
        x = c.x + 5;
        z = c.z;
        y = -0.15 - a * (0.15 - c.y);
      } else if (u < 0.8) {
        const a = ((u - 0.15) / 0.65) * Math.PI * 4;
        x = c.x + Math.cos(a) * 1.6;
        z = c.z + Math.sin(a) * 1.6;
        y = c.y + Math.sin(a * 1.5) * 0.3;
      } else {
        const a = (u - 0.8) / 0.2;
        x = c.x + Math.cos(Math.PI * 4) * 1.6;
        z = c.z;
        y = c.y + (-0.15 - c.y) * a;
      }
      const px = bg.position.x,
        py = bg.position.y,
        pz = bg.position.z;
      bg.position.set(x, Math.min(-0.12, y), z);
      const dx = x - px,
        dz = z - pz;
      if (Math.hypot(dx, dz) > 1e-4) bg.rotation.y = Math.atan2(-dx, -dz);
      bg.rotation.x = Math.atan2(bg.position.y - py, Math.hypot(dx, dz) + 1e-4) * 0.8;
      ft.forEach((f, i) => (f.rotation.y = Math.sin(t * 10 + i * Math.PI) * 0.6));
    });
  }
  if (K.includes('tararira')) {
    const [tx, tz] = waterPt(d.cx, d.cz, 3, 9, 1.4, d.wl || 0),
      ty = Hf(tx, tz) + 0.45,
      f = tarariraMesh();
    f.position.set(tx, ty, tz);
    f.rotation.y = 2.2;
    G.add(f);
    const st = {x: tx, z: tz, dart: 0};
    ents.push({fish: 'tararira', obj: f, size: 0.8, G});
    ups.push((t, dt) => {
      f.userData.tail.rotation.y = Math.sin(t * 1.5) * 0.1;
      if (f.userData.jaw) {
        const ph = t % 7,
          o = ph < 1.2 ? Math.sin((Math.PI * ph) / 1.2) : 0;
        f.userData.jaw.rotation.x = -o * 0.45;
      }
      if (f.position.distanceTo(DIVE.pos) < 2.2 && st.dart <= 0) {
        const p = waterPt(tx, tz, 1, 5, 1.2);
        st.dart = 1.2;
        st.x = p[0];
        st.z = p[1];
      }
      if (st.dart > 0) {
        st.dart -= dt;
        f.position.x += (st.x - f.position.x) * Math.min(1, dt * 3);
        f.position.z += (st.z - f.position.z) * Math.min(1, dt * 3);
        f.position.y = H(f.position.x, f.position.z) + 0.45;
        f.userData.tail.rotation.y = Math.sin(t * 20) * 0.5;
      }
    });
  }
  if (K.includes('lobito')) {
    const f = new THREE.Group(),
      b = M(0x543a28, 0.6);
    part(SPH, b, 0, 0, 0, 0.14, 0.13, 0.5, f);
    part(SPH, b, 0, 0.03, -0.55, 0.11, 0.1, 0.13, f);
    part(SPH, M(0x9b8670), 0, -0.01, -0.62, 0.07, 0.05, 0.06, f);
    const t2 = part(CONE, b, 0, 0, 0.75, 0.08, 0.5, 0.06, f);
    t2.rotation.x = Math.PI / 2;
    otterDetail(f, b, 0, 0.03, -0.55);
    for (const sd of [-1, 1]) part(SPH, b, sd * 0.06, 0.11, -0.53, 0.022, 0.02, 0.014, f);
    G.add(f);
    ents.push({spec: 'lobito', label: 'Bajo el agua', obj: f, size: 1.1, G});
    ups.push(t => {
      const z = d.cz + Math.sin(t * 0.12) * 14,
        x = riverX(z) + Math.sin(t * 0.6) * 1.2,
        y = Math.min(-0.55, H(x, z) + 0.7 + Math.sin(t * 0.7) * 0.3);
      const px = f.position.x,
        pz = f.position.z;
      f.position.set(x, y, z);
      const dx = x - px,
        dz = z - pz;
      if (Math.hypot(dx, dz) > 1e-4) f.rotation.y = Math.atan2(-dx, -dz);
      f.rotation.z = Math.sin(t * 4) * 0.15;
      t2.rotation.y = Math.sin(t * 5) * 0.4;
    });
  }
  if (K.includes('patos')) {
    const ducks = new THREE.Group();
    G.add(ducks);
    const feet = [];
    for (let i = 0; i < 4; i++) {
      const dk = new THREE.Group();
      dk.position.set(i * 0.9 - 1.3, -0.12, (i % 2) * 0.7);
      part(SPH, M(0x7a4a2c, 0.8), 0, 0, 0, 0.14, 0.08, 0.22, dk);
      for (const s of [-1, 1]) {
        const ft = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.16, 3), M(0xd88a2a, 0.7, {side: THREE.DoubleSide}));
        ft.position.set(s * 0.06, -0.12, 0.05);
        ft.scale.set(1, 1, 0.2);
        dk.add(ft);
        feet.push([ft, i, s]);
      }
      ducks.add(dk);
    }
    ents.push({spec: 'sirir', label: 'Desde abajo', obj: ducks, size: 1.6, G});
    ups.push(t => {
      {
        const px = ducks.position.x,
          pz = ducks.position.z;
        ducks.position.set(d.cx + Math.sin(t * 0.08) * 5, 0, d.cz + Math.cos(t * 0.06) * 4);
        const vx = ducks.position.x - px,
          vz = ducks.position.z - pz;
        if (Math.hypot(vx, vz) > 1e-5) ducks.rotation.y = Math.atan2(-vx, -vz);
      }
      feet.forEach(([ft, i, s]) => {
        ft.rotation.x = Math.sin(t * 7 + i + s) * 0.7;
      });
    });
  }
  if (K.includes('carpincho')) {
    const c = new THREE.Group(),
      b = M(0x7a5a3b);
    part(SPH, b, 0, 0, 0, 0.42, 0.32, 0.62, c);
    part(SPH, b, 0, 0.06, -0.62, 0.24, 0.22, 0.3, c);
    const legs = [];
    for (const [x, z] of [
      [0.22, -0.35],
      [-0.22, -0.35],
      [0.22, 0.35],
      [-0.22, 0.35]
    ])
      legs.push(legP(c, M(0x4f3a28), x, -0.15, z, 0.35, 0.07));
    G.add(c);
    ents.push({spec: 'carpincho', label: 'Nadando', obj: c, size: 1.3, G});
    ups.push(t => {
      const a = t * 0.06,
        px = c.position.x,
        pz = c.position.z;
      c.position.set(d.cx + Math.cos(a) * 8, -0.25, d.cz + Math.sin(a) * 6);
      const vx = c.position.x - px,
        vz = c.position.z - pz;
      if (Math.hypot(vx, vz) > 1e-5) c.rotation.y = Math.atan2(-vx, -vz);
      legs.forEach((l, i) => (l.rotation.x = Math.sin(t * 4 + i * 1.6) * 0.7));
    });
  }
  if (K.includes('yacare')) {
    const y = new THREE.Group(),
      b = M(0x2e3424, 0.8);
    part(SPH, b, 0, 0, 0, 0.36, 0.16, 0.9, y);
    part(SPH, b, 0, 0, -1.05, 0.2, 0.1, 0.4, y);
    const tl = part(CONE, b, 0, 0, 1.45, 0.22, 1.4, 0.12, y);
    tl.rotation.x = Math.PI / 2;
    G.add(y);
    ents.push({spec: 'yacare', label: 'Bajo el agua', obj: y, size: 2.2, G});
    ups.push(t => {
      const a = t * 0.05,
        x = d.cx + Math.cos(a) * 8,
        z = d.cz + Math.sin(a) * 6.5;
      y.position.set(x, H(x, z) + 0.45, z);
      y.rotation.y = -a + Math.PI;
      tl.rotation.y = Math.sin(t * 1.2) * 0.25;
    });
  }
  if (K.includes('foam')) {
    const N = 140,
      pos = new Float32Array(N * 3),
      fx = FALLS.x,
      fz = FALLS.z + 2.5;
    for (let i = 0; i < N; i++) {
      pos[i * 3] = fx + (Math.random() - 0.5) * 5;
      pos[i * 3 + 1] = -Math.random() * 2.5;
      pos[i * 3 + 2] = fz + (Math.random() - 0.5) * 2;
    }
    const bg = new THREE.BufferGeometry();
    bg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const bub = new THREE.Points(
      bg,
      new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.12,
        transparent: true,
        opacity: 0.8,
        map: dotTex,
        depthWrite: false
      })
    );
    bub.frustumCulled = false;
    G.add(bub);
    ups.push((t, dt) => {
      const p = bub.geometry.attributes.position;
      for (let i = 0; i < p.count; i++) {
        let y = p.getY(i) + dt * (1 + (i % 5) * 0.3);
        if (y > -0.08) y = -2.5;
        p.setY(i, y);
      }
      p.needsUpdate = true;
    });
  }
}
const SAVEDENV = {};
function setUnderEnv(under) {
  if (under) {
    scene.fog = new THREE.FogExp2(DIVE.d.fog, 1.52 / DIVE.d.vis);
    scene.background = new THREE.Color(DIVE.d.fog);
    sky.visible = false;
    water.material.side = THREE.DoubleSide;
    camera.far = 60;
    UW.fx.visible = true;
  } else {
    scene.fog = SAVEDENV.fog;
    scene.background = SAVEDENV.bg || null;
    sky.visible = true;
    water.material.side = THREE.FrontSide;
    camera.far = SAVEDENV.far || 1400;
    UW.fx.visible = false;
  }
  camera.updateProjectionMatrix();
}
function startDive(d) {
  trackOnce('buceo/' + d.id, 'Buceó en ' + d.name);
  DIVE.fromCanoe = !!CANOE.on;
  {
    const bc = $('#backCar');
    if (bc) {
      bc.textContent = DIVE.fromCanoe ? '🛶' : '🚶';
      bc.title = DIVE.fromCanoe ? 'Volver a la canoa' : 'Salir del agua';
    }
  }
  for (const q of DIVES) buildUnder(q);
  DIVE.on = true;
  DIVE.out = false;
  document.body.classList.remove('headout');
  DIVE.d = d;
  DIVE.scene = null;
  DIVE.air = 40;
  DIVE.ents = UW.ents;
  DIVE.wl = d.wl || 0;
  const en0 = DIVE.entry || d.anchors[0],
    [px, pz] = d.start
      ? d.start
      : d.river
        ? waterPt(riverX(en0[1]), en0[1], 0, 3, 1.0)
        : waterPt(d.cx, d.cz, 0, d.pool ? 3 : 4, 1.0, DIVE.wl);
  DIVE.pos.set(px, DIVE.wl + (d.surface ? -0.3 : -0.9), pz);
  car.v = 0;
  togglePhoto(true);
  // se sigue mirando hacia donde miraba el personaje, la camioneta o la canoa
  photoYaw = car.h;
  photoPitch = -0.3;
  photoFov = 72;
  SAVEDENV.fog = scene.fog;
  SAVEDENV.bg = scene.background;
  SAVEDENV.far = camera.far;
  setUnderEnv(true);
  Object.values(UW.built).forEach(G => (G.visible = true));
  document.body.classList.add('cave', 'diving');
  $('#diveBtn').classList.remove('show');
  if (!d.generic && !SAVE.dives[d.id]) {
    SAVE.dives[d.id] = true;
    save();
    checkComplete();
  }
  if (engG) engG.gain.value = 0;
  if (rollG) rollG.gain.value = 0;
  toast(
    'Nadá con ▲▼ o W/S y girá con ◀▶ o arrastrando. ' +
      (d.sea ? 'Recorré el remanso y las rocas de la punta.' : 'Podés recorrer todo el arroyo por el agua.') +
      ' Subí a respirar antes de quedarte sin aire.'
  );
  try {
    nbTally();
    if (SAVE.mask) {
      const t = $('#tally');
      if (t) {
        t.classList.remove('bump');
        void t.offsetWidth;
        t.classList.add('bump');
      }
      toastOnce('bitbuceo', '📘 Bajo el agua se abre la Bitácora de buceo: te da pistas de lo que nada cerca.', 20);
    }
  } catch (e) {}
}
function shorePoint(x, z, wl) {
  let best = null,
    bd = 1e9;
  for (let r = 1; r <= 16; r += 1)
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * 6.28,
        px = x + Math.cos(a) * r,
        pz = z + Math.sin(a) * r,
        h = H(px, pz);
      if (h > wl + 0.05 && slopeAt(px, pz) < 0.7 && !hitObs(px, pz, 0.4)) {
        const dd = r;
        if (dd < bd) {
          bd = dd;
          best = [px, pz];
        }
      }
      if (best) break;
    }
  return best;
}
function endDive(noAir) {
  if (!DIVE.on) return;
  const fromC = !!DIVE.fromCanoe && CANOE.on;
  DIVE.fromCanoe = false;
  endDive0(noAir, fromC);
  if (fromC) {
    document.body.classList.add('canoe');
    CANOE.v = 0;
    CANOE.w = 0;
    canoeSeat();
    camPos.set(car.x + Math.sin(car.h) * 6, CWL + 2.5, car.z + Math.cos(car.h) * 6);
  }
}
function endDive0(noAir, fromC) {
  const toAlc = !noAir && Math.hypot(DIVE.pos.x - ALERO.x, DIVE.pos.z - (ALERO.z + 1.3)) < 3.2 && DIVE.pos.y > -2;
  {
    const sp = shorePoint(DIVE.pos.x, DIVE.pos.z, DIVE.wl || 0) || DIVE.entry || [car.x, car.z];
    if (!WALK.on) {
      Object.assign(PARK, {x: car.x, y: car.y, z: car.z, h: car.h, mh: car.mh, low: car.low});
      WALK.on = true;
      document.body.classList.add('walking');
    }
    car.x = sp[0];
    car.z = sp[1];
    car.y = H(sp[0], sp[1]);
    car.v = 0;
    // sale mirando hacia donde miraba el buzo (si vuelve a la canoa, la canoa conserva su rumbo)
    car.h = car.mh = photoYaw;
    AV.visible = true;
    camPos.set(car.x + Math.sin(car.h) * 5, car.y + 3, car.z + Math.cos(car.h) * 5);
  }
  DIVE.on = false;
  if (GENF) GENF.visible = false;
  DIVE.wl = 0;
  setUnderEnv(false);
  document.body.classList.remove('headout');
  Object.values(UW.built).forEach(G => (G.visible = false));
  document.body.classList.remove('cave', 'diving');
  if (noAir)
    toast(
      fromC
        ? 'Te quedaste sin aire y volviste a la canoa. ¡Subí a respirar más seguido!'
        : 'Te quedaste sin aire y saliste a la orilla. ¡Subí a respirar más seguido!'
    );
  if (toAlc) {
    AV.visible = false;
    setTimeout(enterAlcove, 30);
  }
  try {
    nbTally();
  } catch (e) {}
}
function swim(dt) {
  // teclado: W y S avanzan y retroceden hacia donde mirás, A y D de costado, Q baja y E sube;
  // las flechas (o el mouse) giran la cámara, como en los otros modos foto
  if (k('KeyA') || k('KeyD')) {
    T.moveX = (k('KeyD') ? 1 : 0) - (k('KeyA') ? 1 : 0);
    T._kq = 1;
  } else if (T._kq) {
    T.moveX = 0;
    T._kq = 0;
  }
  const vy = (k('KeyE') ? 1 : 0) - (k('KeyQ') ? 1 : 0);
  if (vy && !DIVE.rescue) DIVE.pos.y += vy * 1.6 * dt;
  const mv = Math.max(-1, Math.min(1, (k('KeyW') || T.up ? 1 : 0) - (k('KeyS') || T.down ? 1 : 0) + (T.moveY || 0))),
    sv = T.moveX || 0;
  if (Math.abs(sv) > 0.05) {
    const sp = 2.0 * dt * sv,
      nx = DIVE.pos.x + Math.cos(photoYaw) * sp,
      nz = DIVE.pos.z - Math.sin(photoYaw) * sp;
    if (
      H(nx, nz) < DIVE.wl - 0.75 &&
      seaOK(nx, nz) &&
      !(DIVE.d.pool && Math.hypot(nx - DIVE.d.cx, nz - DIVE.d.cz) > DIVE.d.pool)
    ) {
      DIVE.pos.x = nx;
      DIVE.pos.z = nz;
    }
  }
  if (mv) {
    const sp = 2.4 * dt * mv,
      cp = Math.cos(photoPitch),
      nx = DIVE.pos.x - Math.sin(photoYaw) * cp * sp,
      nz = DIVE.pos.z - Math.cos(photoYaw) * cp * sp;
    const plant = (x, z) => {
        for (const q of DIVES)
          if (q.navR) {
            const r = Math.hypot(x - q.cx, z - q.cz);
            if (r > q.navR && r < q.navR + 12 && !inCorr(q, x, z)) return true;
          }
        return false;
      },
      canGo = (x, z) =>
        H(x, z) < DIVE.wl - 0.75 &&
        seaOK(x, z) &&
        !plant(x, z) &&
        !(DIVE.d.pool && Math.hypot(x - DIVE.d.cx, z - DIVE.d.cz) > DIVE.d.pool);
    if (canGo(nx, nz)) {
      DIVE.pos.x = nx;
      DIVE.pos.z = nz;
    } else if (canGo(nx, DIVE.pos.z)) DIVE.pos.x = nx;
    else if (canGo(DIVE.pos.x, nz)) DIVE.pos.z = nz;
    else if (plant(nx, nz)) toastOnce('espesura', 'Las plantas acuáticas están muy cerradas: por acá no se pasa.', 20);
    DIVE.pos.y += Math.sin(photoPitch) * sp;
  }
  {
    const ic = inCurtain(DIVE.pos.x, DIVE.pos.z),
      c = canoeCur(DIVE.pos.x, DIVE.pos.z),
      hf = DIVE.pos.y - (H(DIVE.pos.x, DIVE.pos.z) + 0.4),
      kf = Math.max(0, Math.min(1, (hf - 0.25) / 1.1)),
      k = ic ? 0.06 + 0.8 * kf : 0.04 + 0.26 * kf;
    if (c[0] || c[1]) {
      const nx = DIVE.pos.x + c[0] * k * dt,
        nz = DIVE.pos.z + c[1] * k * dt;
      if (H(nx, nz) < DIVE.wl - 0.75) {
        DIVE.pos.x = nx;
        DIVE.pos.z = nz;
      }
    }
    if (ic && !DIVE.out)
      toastOnce('cortinab', '💦 ¡La cascada te empuja arroyo abajo! Pegado al fondo se puede pasar.', 30);
  }
  if (DIVE.rescue) {
    DIVE.pos.y += dt * 2.2;
    if (DIVE.pos.y > DIVE.wl - 0.4) {
      DIVE.rescue = false;
      DIVE.air = Math.max(DIVE.air, 1);
    }
  }
  const fl = H(DIVE.pos.x, DIVE.pos.z) + 0.4;
  DIVE.pos.y = Math.min(DIVE.wl - 0.22, Math.max(fl, DIVE.pos.y));
  const out = DIVE.pos.y > DIVE.wl - 0.45;
  if (out !== DIVE.out) {
    DIVE.out = out;
    setUnderEnv(!out);
    document.body.classList.toggle('headout', out);
    if (out)
      toastOnce('aire', 'Sacaste la cabeza: respirás y podés mirar afuera. Para salir del agua, tocá el botón.', 90);
  }
  if (out) DIVE.air = Math.min(40, DIVE.air + dt * 14);
  else DIVE.air -= dt;
  const el = $('#airFill');
  if (el) {
    el.style.width = Math.max(0, (DIVE.air / 40) * 100) + '%';
    el.style.background = DIVE.air < 10 ? '#d9534f' : '#7fd0e0';
  }
  UW.fx.position.set(DIVE.pos.x, DIVE.wl, DIVE.pos.z);
  if (!DIVE.out && scene.fog && scene.fog.isFogExp2) {
    let nd = null,
      bd = 1e9;
    for (const q of DIVES) {
      const dd = Math.hypot(DIVE.pos.x - q.cx, DIVE.pos.z - q.cz);
      if (dd < bd) {
        bd = dd;
        nd = q;
      }
    }
    const tc = nd.fogAt ? nd.fogAt(DIVE.pos.x, DIVE.pos.z) : new THREE.Color(nd.fog),
      k = Math.min(1, dt * 0.8);
    scene.fog.color.lerp(tc, k);
    scene.background.copy(scene.fog.color);
    {
      let vv = nd.visAt ? nd.visAt(DIVE.pos.x, DIVE.pos.z) : nd.vis;
      if (nd.kinds && nd.kinds.includes('turbio')) {
        const dep = (nd.wl || 0) - H(DIVE.pos.x, DIVE.pos.z);
        if (dep > 1.5) vv *= Math.max(0.35, 1 - (dep - 1.5) * 0.45);
      }
      scene.fog.density += (1.52 / vv - scene.fog.density) * k;
    }
  }
  if (DIVE.air <= 0 && !DIVE.out) {
    DIVE.rescue = true;
    toastOnce('sinaire', '¡Te quedaste sin aire! Subiendo a respirar…', 8);
  }
}
function shootDive() {
  camera.updateMatrixWorld();
  if (aleroInShot()) {
    aleroFound();
    return;
  }
  const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)),
    wp = new THREE.Vector3();
  let best = null,
    far = false;
  for (const e of UW.ents) {
    if (e.hidden && e.hidden()) continue;
    e.obj.getWorldPosition(wp);
    const dist = camera.position.distanceTo(wp);
    if (dist > 16) continue;
    const v = wp.clone().project(camera);
    if (v.z > 1 || Math.abs(v.x) > 0.45 || Math.abs(v.y) > 0.45) continue;
    const fr = e.size / (2 * dist * tanH);
    if (fr < 0.05) {
      far = true;
      continue;
    }
    if (!best || fr > best.fr) best = {e, fr};
  }
  if (!best) {
    offerSave(grabThumb(), far ? 'Está muy lejos. Acercate nadando o hacé zoom.' : 'No hay ningún pez en el cuadro.');
    return;
  }
  const e = best.e,
    img = grabThumb();
  let dn = DIVE.d.name;
  {
    let bd = 1e9;
    for (const d of DIVES) {
      const q = Math.hypot(camera.position.x - d.cx, camera.position.z - d.cz);
      if (q < bd) {
        bd = q;
        dn = q < 30 ? d.name : 'El arroyo';
      }
    }
  }
  if (e.fish) {
    const fi = FISH.find(f => f.id === e.fish),
      first = !SAVE.fish[e.fish];
    SAVE.fish[e.fish] = {img, where: dn};
    save();
    shotLabel = fi.name;
    if (first) {
      chime();
      announce(fi.name, '🐟 Nuevo pez en el cuaderno · ' + fi.sci, {tab: 'agua', id: fi.id});
      checkComplete();
    } else toast('Foto nueva de ' + fi.name.toLowerCase());
  } else {
    const sp = SPECIES.find(s => s.id === e.spec),
      f = SAVE.found[e.spec];
    shotLabel = sp.name + ' ' + e.label.toLowerCase();
    if (f) {
      f.x2 = {img, label: e.label};
    } else {
      SAVE.found[e.spec] = {img, where: dn, x2: {img, label: e.label}};
      refreshTally();
      checkComplete();
    }
    save();
    chime();
    toast('✦ ¡Foto especial: ' + sp.name.toLowerCase() + ' ' + e.label.toLowerCase() + '!', 'place');
  }
}
let diveT = 0;
const DIVE4 = ['cascada', 'medio', 'laguna2', 'escondida'],
  diveAllOk = () => !!SAVE.mask && DIVE4.every(id => SAVE.dives && SAVE.dives[id]);
function genDive(x, z, surface) {
  let nd = DIVES[0],
    bd = 1e9;
  for (const q of DIVES) {
    if (q.wl) continue;
    const dd = Math.hypot(x - q.cx, z - q.cz);
    if (dd < bd) {
      bd = dd;
      nd = q;
    }
  }
  return Object.assign({}, nd, {
    generic: true,
    start: [x, z],
    surface: !!surface,
    id: 'gen',
    pool: 0,
    wl: 0,
    river: false
  });
}
function deepNear(maxR) {
  for (let r = 1.5; r <= maxR; r += 1.5)
    for (let k = 0; k < 12; k++) {
      const a = (k / 12) * 6.28,
        x = car.x + Math.cos(a) * r,
        z = car.z + Math.sin(a) * r;
      if (H(x, z) < -1.2) return [x, z];
    }
  return null;
}
let GENF = null;
function genFish(dt, time) {
  if (!DIVE.d || !DIVE.d.generic || DIVE.d.sea) return;
  if (!GENF) {
    GENF = new THREE.Group();
    const fs = [];
    for (let i = 0; i < 14; i++) {
      const f = fishMesh(0.13, 0xb8c4b0, 0x9aa894, true);
      f.userData.o = [Math.random() * 6.28, 0.5 + Math.random() * 1.1, (Math.random() - 0.5) * 0.6];
      GENF.add(f);
      fs.push(f);
    }
    GENF.userData.fs = fs;
    scene.add(GENF);
    UW.ents.push({fish: 'mojarra', obj: GENF, size: 1.2, G: GENF});
  }
  GENF.visible = true;
  const c = GENF.position;
  if (c.distanceTo(DIVE.pos) > 14 || !GENF.userData.set) {
    const fx = -Math.sin(photoYaw) * 5,
      fz = -Math.cos(photoYaw) * 5,
      x = DIVE.pos.x + fx,
      z = DIVE.pos.z + fz;
    if (H(x, z) < -1.4) {
      c.set(x, Math.max(H(x, z) + 0.6, Math.min(-0.6, DIVE.pos.y)), z);
      GENF.userData.set = 1;
    }
  }
  GENF.userData.fs.forEach((f, i) => {
    const o = f.userData.o,
      a = o[0] + time * 0.6;
    f.position.set(Math.cos(a) * o[1], o[2] + Math.sin(time + i) * 0.05, Math.sin(a) * o[1]);
    f.rotation.y = Math.PI - a;
    f.userData.tail.rotation.y = Math.sin(time * 12 + i) * 0.4;
  });
}
function updateDiving(dt, time) {
  if (
    !SAVE.mask &&
    !DIVE.on &&
    !INTRO &&
    !bookOpen &&
    Math.hypot(car.x - CHEST.x, car.z - CHEST.z) < 12 &&
    Math.abs(car.v) < 6
  ) {
    SAVE.mask = true;
    save();
    chime();
    try {
      updateBed();
      nbTally();
    } catch (e) {}
    findCard();
  }
  if (SAVE.mask && CHEST.t < 1) {
    CHEST.t = Math.min(1, CHEST.t + dt * 0.8);
    CHEST.lid.rotation.x = -1.9 * ss(0, 1, CHEST.t);
  }
  for (const d of DIVES) d.ribbons.forEach((r, i) => (r.rotation.y = Math.sin(time * 3 + d.cx + i) * 0.5));
  diveT += dt;
  if (diveT > 0.12 && !DIVE.on) {
    diveT = 0;
    for (const d of DIVES) {
      if (Math.hypot(car.x - d.cx, car.z - d.cz) < 140) {
        emit(
          d.cx + (Math.random() - 0.5) * 2,
          0,
          d.cz + (Math.random() - 0.5) * 2,
          0,
          0.6 + Math.random() * 0.6,
          0,
          [0.92, 0.97, 1],
          0.5,
          0.2
        );
        if (Math.random() < 0.02) {
          for (let i = 0; i < 10; i++)
            emit(
              d.cx + (Math.random() - 0.5) * 6,
              0,
              d.cz + (Math.random() - 0.5) * 6,
              (Math.random() - 0.5) * 1.5,
              2 + Math.random() * 2,
              (Math.random() - 0.5) * 1.5,
              C_WATER,
              0.8
            );
        }
      }
    }
  }
  if (DIVE.on) {
    genFish(dt, time);
    for (const u of UW.ups) u(time, dt);
    UW.ct.offset.x = time * 0.02;
    UW.ct.offset.y = time * 0.015;
    UW.shafts.rotation.y = time * 0.03;
    return;
  }
  let near = null;
  if (!photo)
    for (const d of DIVES) {
      for (const an of d.anchors)
        if (Math.hypot(car.x - an[0], car.z - an[1]) < 8 && Math.abs(car.v) < 1.2) {
          near = d;
          DIVE.entry = an;
          break;
        }
      if (near) break;
    }
  if (!near && !photo && WALK.on && onAlero(car.x, car.z) && Math.abs(car.v) < 1.2) {
    near = genDive(ALERO.x, ALERO.z + 2.4, true);
    DIVE.entry = [car.x, car.z];
  }
  if (!near && !photo && diveAllOk() && Math.abs(car.v) < 1.2) {
    const p = deepNear(WALK.on ? 4.5 : 9);
    if (p) {
      near = genDive(p[0], p[1], WALK.on);
      DIVE.entry = [car.x, car.z];
    }
  }
  if (!near && !photo && CANOE.on && SAVE.mask && H(car.x, car.z) < -1.2 && Math.abs(CANOE.v) < 1.2) {
    near = genDive(car.x, car.z, true);
    DIVE.entry = [car.x, car.z];
  }
  DIVE.near = near;
  $('#diveBtn').classList.toggle('show', !!near && !!SAVE.mask);
  $('#diveBtn').textContent = '🤿';
  $('#diveBtn').title = WALK.on ? 'Ponerse la máscara' : 'Zambullirse';
  if (near && !SAVE.mask)
    toastOnce('nomask' + near.id, 'El agua acá es honda y clara… haría falta una máscara para mirar abajo.', 60);
}

let ANN_GO = null;
function announce(big, small, go) {
  small = noKeys(small);
  const el = $('#announce');
  el.classList.remove('sp');
  el.innerHTML = '<b></b><span></span>' + (go ? '<em>Tocá para verlo en el cuaderno</em>' : '');
  el.querySelector('b').textContent = big;
  el.querySelector('span').textContent = small;
  ANN_GO = go || null;
  el.classList.toggle('go', !!go);
  el.classList.remove('show');
  void el.offsetWidth;
  el.classList.add('show');
  clearTimeout(el._t);
  const sticky = (small || '').length > 60;
  el.classList.toggle('sticky', sticky);
  el._since = performance.now();
  if (sticky) {
    if (!go) el.insertAdjacentHTML('beforeend', '<em>Tocá para cerrar</em>');
    return;
  }
  el._t = setTimeout(
    () => {
      el.classList.remove('show');
      ANN_GO = null;
      el.classList.remove('go');
    },
    go ? 6000 : 3400
  );
}
function announceSp(sp) {
  const el = $('#announce');
  el.innerHTML =
    '<b></b><span></span><div class="anb"><button type="button" class="anbk"><i>+1</i>Ver en la libreta</button><button type="button" class="anshare">↗ Compartir foto</button></div>';
  {
    const fo = SAVE.found[sp.id];
    if (fo && fo.img) {
      const im = document.createElement('img');
      im.className = 'anph';
      im.alt = 'Tu foto de ' + sp.name;
      im.src = fo.img;
      el.querySelector('span').after(im);
    }
  }
  el.querySelector('b').textContent = sp.name;
  el.querySelector('span').textContent =
    (sp.secret ? '★ ¡Bicho secreto! Casi nadie lo ve' : 'Nuevo en la Libreta de fauna') + ' · ' + sp.sci;
  ANN_GO = {tab: sp.grp, id: sp.id};
  el.classList.remove('show');
  void el.offsetWidth;
  el.classList.add('go', 'sp', 'sticky', 'show');
  clearTimeout(el._t);
  el._since = performance.now();
}
function closeAnn() {
  const el = $('#announce');
  el.classList.remove('show', 'sticky', 'sp');
  ANN_GO = null;
  el.classList.remove('go');
}
document.addEventListener(
  'pointerdown',
  e => {
    const el = $('#announce');
    if (
      el &&
      el.classList.contains('sticky') &&
      el.classList.contains('show') &&
      performance.now() - el._since > 400 &&
      !e.target.closest('#announce')
    )
      closeAnn();
    document.querySelectorAll('.toast.sticky').forEach(t => {
      if (performance.now() - t._since > 400 && !e.target.closest('.toast.sticky')) t.remove();
    });
  },
  true
);
function openGoto(g) {
  if (!g) return;
  if (typeof SCOPE !== 'undefined' && SCOPE.on) closeScope();
  if (photo && !caveView && !DIVE.on) togglePhoto(false);
  if (!bookOpen) toggleBook(true);
  else renderBook();
  goTab(g.tab);
  if (g.id) {
    setTimeout(() => {
      const el = document.querySelector('.pages .tp[data-t="' + g.tab + '"] [data-id="' + g.id + '"]');
      if (el) {
        el.scrollIntoView({block: 'center', behavior: 'smooth'});
        el.classList.add('hl');
        setTimeout(() => el.classList.remove('hl'), 2200);
      }
    }, 60);
  }
  const an = $('#announce');
  an.classList.remove('show', 'go', 'sp', 'sticky');
  ANN_GO = null;
}