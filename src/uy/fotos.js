// ===== FOTOS =====
const thumbC = document.createElement('canvas');
thumbC.width = 240;
thumbC.height = 150;
function placeNameAt(x, z) {
  let best = null,
    bd = 1e9;
  for (const p of PLACES) {
    const d = Math.hypot(x - p.x, z - p.z) - p.r;
    if (d < bd) {
      bd = d;
      best = p;
    }
  }
  if (bd < 10) return best.name;
  if (typeof COASTZ === 'function') {
    const cz = COASTZ(x);
    if (z > cz + 2) return x < PUNTA.x ? 'El Río de la Plata' : 'El mar';
    if (z > cz - 40) return 'La costa';
  }
  const d = Math.abs(x - riverX(z));
  if (d < riverW(z) + 14) return 'Orilla del arroyo';
  if (z < -120) return 'La sierra';
  return x > riverX(z) ? 'Campo del este' : 'Campo del oeste';
}
function occluded(a, b) {
  for (let t = 0.06; t < 0.97; t += 0.03) {
    const x = a.x + (b.x - a.x) * t,
      y = a.y + (b.y - a.y) * t,
      z = a.z + (b.z - a.z) * t;
    if (H(x, z) > y + 0.15) return true;
  }
  return false;
}
const tmpV = new THREE.Vector3();
function grabThumb() {
  const src = renderer.domElement,
    sw = src.width * 0.6,
    sh = sw / 1.6;
  thumbC.getContext('2d').drawImage(src, (src.width - sw) / 2, (src.height - sh) / 2, sw, sh, 0, 0, 240, 150);
  try {
    return thumbC.toDataURL('image/jpeg', 0.72);
  } catch (e) {
    return '';
  }
}
function placeInShot() {
  let best = null,
    bs = 1e9;
  const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  for (const p of PLACES) {
    const dc = Math.hypot(car.x - p.x, car.z - p.z);
    if (dc < p.r) {
      const s = 0.5 + (0.5 * dc) / p.r;
      if (s < bs) {
        bs = s;
        best = p;
      }
      continue;
    }
    let v = null,
      pr = null;
    for (const hy of p.hs || [1.5]) {
      const w = new THREE.Vector3(p.x, H(p.x, p.z) + hy, p.z),
        q = w.clone().project(camera);
      if (q.z > 1 || Math.abs(q.x) > 0.5 || Math.abs(q.y) > 0.5) continue;
      if (occluded(camera.position, w)) continue;
      v = w;
      pr = q;
      break;
    }
    if (!v) continue;
    const dist = camera.position.distanceTo(v);
    if (dist > 280) continue;
    if ((p.r * 2) / (2 * dist * tanH) < 0.12) continue;
    const s = 0.3 + Math.hypot(pr.x, pr.y) * 1.4;
    if (s < bs) {
      bs = s;
      best = p;
    }
  }
  return best;
}
let shotLabel = '',
  lastShare = null,
  shareTimer = null;
const GAME_URL =
    (document.querySelector('meta[property="og:url"]') || {}).content || 'https://pavlko.github.io/4x4natural/',
  GAME_URL_S = GAME_URL.replace(/^https?:\/\//, '').replace(/\/$/, '');
function makeShare(label) {
  const src = renderer.domElement,
    cw = src.width * 0.8,
    ch = cw / 1.5,
    sx = (src.width - cw) / 2,
    sy = Math.max(0, (src.height - ch) / 2),
    W = Math.min(1600, Math.round(cw)),
    Hh = Math.round(W / 1.5),
    band = Math.round(Hh * 0.1);
  const c = document.createElement('canvas');
  c.width = W;
  c.height = Hh + band;
  const g = c.getContext('2d');
  g.drawImage(src, sx, sy, cw, Math.min(ch, src.height), 0, 0, W, Hh);
  g.fillStyle = '#23402F';
  g.fillRect(0, Hh, W, band);
  g.fillStyle = '#F3EBDD';
  g.textBaseline = 'middle';
  g.font = '700 ' + Math.round(band * 0.42) + 'px "Barlow Condensed",sans-serif';
  g.fillText((label ? label + ' · ' : '') + 'Safari Gaucho', band * 0.4, Hh + band / 2);
  g.font = '500 ' + Math.round(band * 0.3) + 'px "Barlow Condensed",sans-serif';
  g.fillStyle = '#D9B65E';
  g.textAlign = 'right';
  g.fillText('Insight Reality · ' + GAME_URL_S, W - band * 0.4, Hh + band / 2);
  lastShare = {label, blob: null, canvas: c};
  const ls = lastShare;
  try {
    c.toBlob(
      b => {
        ls.blob = b;
      },
      'image/jpeg',
      0.88
    );
  } catch (e) {}
  const btn = $('#shareBtn');
  btn.classList.add('show');
  clearTimeout(shareTimer);
  shareTimer = setTimeout(() => btn.classList.remove('show'), 7000);
}
function bandCanvas(src, sw, sh, label) {
  const W = Math.max(720, Math.min(1600, Math.round(sw))),
    Hh = Math.round((W * sh) / sw),
    band = Math.round(Math.max(54, W * 0.065));
  const c = document.createElement('canvas');
  c.width = W;
  c.height = Hh + band;
  const g = c.getContext('2d');
  g.imageSmoothingQuality = 'high';
  g.drawImage(src, 0, 0, sw, sh, 0, 0, W, Hh);
  g.fillStyle = '#23402F';
  g.fillRect(0, Hh, W, band);
  g.fillStyle = '#F3EBDD';
  g.textBaseline = 'middle';
  g.font = '700 ' + Math.round(band * 0.42) + 'px "Barlow Condensed",sans-serif';
  g.fillText((label ? label + ' · ' : '') + 'Safari Gaucho', band * 0.4, Hh + band / 2);
  g.font = '500 ' + Math.round(band * 0.3) + 'px "Barlow Condensed",sans-serif';
  g.fillStyle = '#D9B65E';
  g.textAlign = 'right';
  g.fillText('Insight Reality · ' + GAME_URL_S, W - band * 0.4, Hh + band / 2);
  return c;
}
function shareImg(srcURL, label) {
  const im = new Image();
  im.onload = () => {
    const c = bandCanvas(im, im.naturalWidth, im.naturalHeight, label);
    lastShare = {label, blob: null, canvas: c};
    doShare();
  };
  im.src = srcURL;
}
async function shareTxt(text, img) {
  track('compartir/logro', 'Compartió un logro o hallazgo');
  if (img) {
    const im = new Image();
    im.onload = () => {
      const c = bandCanvas(im, im.naturalWidth, im.naturalHeight, '');
      lastShare = {label: '', text, blob: null, canvas: c};
      doShare();
    };
    im.src = img;
    return;
  }
  try {
    if (navigator.share) {
      await navigator.share({text});
      return;
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
  }
  try {
    await navigator.clipboard.writeText(text);
    toast('📋 Mensaje copiado: pegalo donde quieras');
  } catch (e) {
    prompt('Copiá el mensaje:', text);
  }
}
function addShareBtns() {
  const mk = (host, fn) => {
    if (!host || host.querySelector(':scope > .shr2')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'shr2';
    b.textContent = '↗';
    b.title = 'Compartir';
    b.onclick = e => {
      e.stopPropagation();
      fn();
    };
    host.appendChild(b);
  };
  const LGM = {
    'El rápido de la pradera': '¡Le gané la carrera al ñandú en Safari Gaucho!',
    'El fantasma de la sierra': '¡Encontré al fantasma de la sierra! Jugá a Safari Gaucho',
    'Los huevos del tero': '¡Encontré el nido del tero! Jugá a Safari Gaucho',
    'Baqueano del barro': '¡Crucé el barrial sin empantanarme! Jugá a Safari Gaucho'
  };
  document.querySelectorAll('#book .logro.on').forEach(l => {
    const t = l.querySelector('h5');
    if (t)
      mk(l, () =>
        shareTxt(
          (LGM[t.textContent] || '¡Conseguí el logro «' + t.textContent + '» en Safari Gaucho!') + ' ' + GAME_URL
        )
      );
  });
  document.querySelectorAll('#book .medal.got').forEach(m => {
    const t = m.querySelector('span');
    if (!t) return;
    const nm = t.textContent;
    const isSp = Object.values(SP_LABEL).includes(nm);
    mk(m, () => {
      let img = null;
      if (isSp) {
        const id = Object.keys(SP_LABEL).find(k => SP_LABEL[k] === nm);
        const f = SAVE.found[id] || {};
        img = f.flyImg || (f.x2 && f.x2.img) || null;
        if (typeof img !== 'string' || !img.startsWith('data:')) img = null;
      }
      shareTxt(
        isSp
          ? '¡Saqué la foto especial «' + nm + '»! Jugá a Safari Gaucho: ' + GAME_URL
          : '¡Conseguí la medalla «' + nm + '» en Safari Gaucho! ' + GAME_URL,
        img
      );
    });
  });
  document.querySelectorAll('#book .hzc.got').forEach(h => {
    const t = h.querySelector('span');
    if (t)
      mk(h, () => shareTxt('¡Encontré «' + t.textContent + '» en Safari Gaucho! ¿Te animás a buscarlo? ' + GAME_URL));
  });
  document.querySelectorAll('#book .card.hz').forEach(c => {
    if (c.classList.contains('locked')) return;
    const t = c.querySelector('h3');
    if (t && !c.querySelector('.ph img'))
      mk(c, () => shareTxt('¡Encontré «' + t.textContent + '» en Safari Gaucho! ¿Te animás a buscarlo? ' + GAME_URL));
  });
  document.querySelectorAll('#book .card .ph img').forEach(img => {
    if (img.parentNode.querySelector('.shr')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'shr';
    b.textContent = '↗';
    b.title = 'Compartir esta foto';
    b.onclick = e => {
      e.stopPropagation();
      const card = img.closest('.card'),
        h = card && card.querySelector('h3');
      shareImg(img.src, h ? h.textContent : '');
    };
    img.parentNode.appendChild(b);
  });
}
setTimeout(() => {
  try {
    loadH2C().catch(() => {
      H2C = null;
    });
  } catch (e) {}
}, 6000);
let H2C = null;
function loadH2C() {
  if (window.html2canvas) return Promise.resolve();
  if (H2C) return H2C;
  H2C = new Promise((res, rej) => {
    const sc = document.createElement('script');
    sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';
    sc.onload = res;
    sc.onerror = rej;
    document.head.appendChild(sc);
  });
  return H2C;
}
async function screenShot() {
  const btn = $('#bShot');
  btn.disabled = true;
  toast('📸 Preparando la captura para compartir…');
  const cv = renderer.domElement;
  let ok = false;
  try {
    await loadH2C();
    renderer.render(scene, camera);
    const data = cv.toDataURL('image/jpeg', 0.92);
    const im = document.createElement('img');
    im.src = data;
    await new Promise(r => {
      im.onload = r;
    });
    const r = cv.getBoundingClientRect();
    im.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;z-index:0`;
    im.id = 'shotImg';
    document.body.insertBefore(im, cv);
    cv.style.visibility = 'hidden';
    const sc = Math.min(2, window.devicePixelRatio || 1),
      mw = $('#mapwrap'),
      mvis = mw && getComputedStyle(mw).display !== 'none',
      mr = mvis ? mw.getBoundingClientRect() : null,
      mcs = mvis ? getComputedStyle(mw) : null;
    const shot = await window.html2canvas(document.body, {
      backgroundColor: '#000',
      scale: sc,
      useCORS: true,
      logging: false,
      ignoreElements: el =>
        el.id === 'bShot' || el.id === 'toasts' || el.id === 'shareMenu' || el.id === 'shareBtn' || el.id === 'mapwrap'
    });
    if (mr) {
      const g = shot.getContext('2d'),
        cx = (mr.left + mr.width / 2) * sc,
        cy = (mr.top + mr.height / 2) * sc,
        rr = (Math.min(mr.width, mr.height) / 2) * sc,
        bw = (parseFloat(mcs.borderTopWidth) || 0) * sc;
      g.save();
      g.beginPath();
      g.arc(cx, cy, rr, 0, 7);
      g.closePath();
      g.fillStyle = mcs.backgroundColor || '#1f160e';
      g.fill();
      g.clip();
      const mc = $('#minimap');
      g.drawImage(mc, cx - rr + bw, cy - rr + bw, (rr - bw) * 2, (rr - bw) * 2);
      g.restore();
      if (bw) {
        g.lineWidth = bw;
        g.strokeStyle = mcs.borderTopColor;
        g.beginPath();
        g.arc(cx, cy, rr - bw / 2, 0, 7);
        g.stroke();
      }
    }
    im.remove();
    cv.style.visibility = '';
    const c = bandCanvas(shot, shot.width, shot.height, '');
    lastShare = {label: '', blob: null, canvas: c};
    ok = true;
    doShare();
  } catch (e) {
    const s2 = $('#shotImg');
    if (s2) s2.remove();
    cv.style.visibility = '';
  }
  if (!ok) {
    renderer.render(scene, camera);
    const c = bandCanvas(cv, cv.width, cv.height, '');
    lastShare = {label: '', blob: null, canvas: c};
    doShare();
  }
  btn.disabled = false;
}
function withArt(n) {
  const w = n.trim(),
    f = w.split(' ')[0].toLowerCase();
  if (/^(el|la|los|las) /i.test(w)) return w.charAt(0).toLowerCase() + w.slice(1);
  if (/s$/.test(f)) return (/as$/.test(f) ? 'unas ' : 'unos ') + w.charAt(0).toLowerCase() + w.slice(1);
  const fem = /a$/.test(f) && !/^(águila|mano)$/.test(f);
  return (fem ? 'una ' : 'un ') + w.charAt(0).toLowerCase() + w.slice(1);
}
function placeArt(w) {
  if (!w) return '';
  if (/^(El|La|Los|Las) /.test(w)) return w.charAt(0).toLowerCase() + w.slice(1);
  const f = w.split(' ')[0].toLowerCase();
  return (/a$/.test(f) ? 'la ' : 'el ') + w.charAt(0).toLowerCase() + w.slice(1);
}
const HZ_NAMES = [
  'El baúl del pescador',
  'El microscopio',
  'El microscopio del naturalista',
  'Detrás de la cascada',
  'Los primeros habitantes'
];
function shareText() {
  if (lastShare && lastShare.text) return lastShare.text;
  const L = (lastShare && lastShare.label) || '';
  if (HZ_NAMES.includes(L)) return '¡Encontré «' + L + '» en Safari Gaucho! ¿Te animás a buscarlo? ' + GAME_URL;
  if (typeof SP_LABEL !== 'undefined' && Object.values(SP_LABEL).includes(L))
    return '¡Saqué la foto especial «' + L + '»! Jugá a Safari Gaucho: ' + GAME_URL;
  const sp = SPECIES.find(q => q.name === L),
    fi = typeof FISH !== 'undefined' && FISH.find(q => q.name === L),
    pl = PLACES.find(q => q.name === L);
  if (sp || fi) {
    const f = SAVE.found[(sp || fi).id] || (SAVE.fish && SAVE.fish[(sp || fi).id]) || {};
    const w = f.where ? ' en ' + placeArt(f.where) : '';
    return '¡Encontré ' + withArt(L) + w + '! Jugá a Safari Gaucho: ' + GAME_URL;
  }
  if (pl) return '¡Llegué a ' + placeArt(L) + '! Jugá a Safari Gaucho: ' + GAME_URL;
  return '¡Jugá a Safari Gaucho! Encontrá los bichos del este uruguayo. ' + GAME_URL;
}
async function doShare() {
  if (!lastShare) return;
  const text = shareText();
  track('compartir/foto', 'Compartió una foto');
  try {
    if (!lastShare.blob && lastShare.canvas)
      lastShare.blob = await new Promise(r => lastShare.canvas.toBlob(r, 'image/jpeg', 0.88));
    if (lastShare.blob) {
      const file = new File([lastShare.blob], 'safari-gaucho.jpg', {type: 'image/jpeg'});
      if (navigator.canShare && navigator.canShare({files: [file]})) {
        await navigator.share({files: [file], text});
        return;
      }
    }
  } catch (e) {
    if (e && e.name === 'AbortError') return;
    shareReady();
    return;
  }
  shareReady();
}
function shareReady() {
  let b = $('#shotReady');
  if (!b) {
    b = document.createElement('div');
    b.id = 'shotReady';
    document.body.appendChild(b);
  }
  const url = lastShare && lastShare.canvas ? lastShare.canvas.toDataURL('image/jpeg', 0.8) : '';
  b.innerHTML =
    (url ? '<img src="' + url + '" alt="">' : '') +
    '<div><button type="button" id="srShare">↗ Compartir</button><button type="button" id="srWa">WhatsApp</button><a id="srSave" download="safari-gaucho.jpg" href="' +
    url +
    '">⬇ Guardar</a><button type="button" id="srX">✕</button></div>';
  b.classList.add('show');
  $('#srShare').onclick = async () => {
    try {
      const file = new File(
        [lastShare.blob || (await new Promise(r => lastShare.canvas.toBlob(r, 'image/jpeg', 0.88)))],
        'safari-gaucho.jpg',
        {type: 'image/jpeg'}
      );
      if (navigator.canShare && navigator.canShare({files: [file]}))
        await navigator.share({files: [file], text: shareText()});
      else shareWA();
    } catch (e) {}
    b.classList.remove('show');
  };
  $('#srWa').onclick = () => {
    shareWA();
    b.classList.remove('show');
  };
  $('#srX').onclick = () => b.classList.remove('show');
  $('#srSave').onclick = () => setTimeout(() => b.classList.remove('show'), 300);
}
async function shareCopy() {
  const sm = $('#shareMenu');
  try {
    const png = await new Promise(r => lastShare.canvas.toBlob(r, 'image/png'));
    await navigator.clipboard.write([new ClipboardItem({'image/png': png})]);
    toast('📋 Foto copiada: pegala donde quieras (Ctrl+V)');
  } catch (e) {
    try {
      await navigator.clipboard.writeText(shareText());
      toast('📋 Se copió el texto con el link (la foto no se pudo copiar acá)');
    } catch (e2) {
      toast('No se pudo copiar en este navegador');
    }
  }
  sm.classList.remove('show');
}
function shareMail() {
  window.open(
    'mailto:?subject=' +
      encodeURIComponent('Mirá lo que fotografié en Safari Gaucho') +
      '&body=' +
      encodeURIComponent(shareText()),
    '_blank'
  );
  $('#shareMenu').classList.remove('show');
}
function shareWA() {
  window.open('https://wa.me/?text=' + encodeURIComponent(shareText()), '_blank', 'noopener');
  $('#shareMenu').classList.remove('show');
}
function shoot() {
  shotLabel = '';
  if (DIVE.on && !DIVE.out) {
    shutterSound();
    shootDive();
  } else shootCore();
  if (photo) makeShare(shotLabel);
}
function shootCore() {
  if (photo && nestInShot()) {
    shotLabel = 'Nido del tero';
    SAVE.nest = {img: grabThumb()};
    save();
    shutterSound();
    chime();
    toast('🥚 ¡Encontraste el nido del tero! El tero grita en un lado y pone los huevos en otro.', 'place');
    return;
  }

  if (!photo) return;
  shutterSound();
  const fl = $('#flash');
  fl.style.transition = 'none';
  fl.style.opacity = 0.85;
  requestAnimationFrame(() => {
    fl.style.transition = '';
    fl.style.opacity = 0;
  });
  camera.updateMatrixWorld();
  const tanH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  let best = null,
    far = null,
    chickSeen = false,
    antA = null;
  for (const a of animals.concat(
    CHICKS.map(c => c.pseudo),
    window.BATP && window.BATP.sp ? [window.BATP] : []
  )) {
    if (!a.g.visible) continue;
    tmpV.set(a.x, a.y + a.sp.size * 0.45, a.z);
    const dist = camera.position.distanceTo(tmpV);
    if (dist > 260) continue;
    const v = tmpV.clone().project(camera);
    if (v.z > 1 || Math.abs(v.x) > 0.5 || Math.abs(v.y) > 0.5) continue;
    if (!a.cave && occluded(camera.position, tmpV)) continue;
    const frac = a.sp.size / (2 * dist * tanH);
    if (a.chick && frac > 0.02) chickSeen = true;
    if (a.sp.id === 'hormiga' && frac > 0.008 && (!antA || frac > antA.frac)) antA = {a, frac};
    if (frac < 0.035) {
      far = far || a;
      continue;
    }
    if (!best || frac > best.frac) best = {a, frac};
  }
  if (!antA && window.ANTS && ANTS.curve && ANTS.a) {
    for (let i = 0; i <= 24; i++) {
      const q = ANTS.curve.getPointAt(i / 24);
      tmpV.set(q.x, H(q.x, q.z) + 0.06, q.z);
      const d = camera.position.distanceTo(tmpV);
      if (d > 35) continue;
      const v = tmpV.clone().project(camera);
      if (v.z > 1 || Math.abs(v.x) > 0.5 || Math.abs(v.y) > 0.5) continue;
      if (occluded(camera.position, tmpV)) continue;
      const fr = ANTS.a.sp.size / (2 * d * tanH);
      if (!antA || fr > antA.frac) antA = {a: ANTS.a, frac: fr};
    }
    if (antA && !best && antA.frac >= 0.035) best = {a: antA.a, frac: antA.frac};
  }
  if (antA && window.ANTS && ANTS.mound && (!best || best.a.sp.id !== 'hormiga')) {
    const mp = ANTS.mound.position;
    tmpV.set(mp.x, mp.y + 0.5, mp.z);
    const v2 = tmpV.clone().project(camera);
    if (v2.z < 1 && Math.abs(v2.x) < 0.55 && Math.abs(v2.y) < 0.55 && camera.position.distanceTo(tmpV) < 40)
      best = {a: antA.a, frac: Math.max(antA.frac, 0.035)};
  }
  if (best) {
    const sp = best.a.sp,
      first = !SAVE.found[sp.id];
    shotLabel =
      sp.name +
      (best.a.chick || (sp.id === 'nandu' && chickSeen) ? ' (charabones)' : '') +
      (best.a.state === 'fly' && sp.flier ? ' en vuelo' : '');
    const img = grabThumb(),
      prev = SAVE.found[sp.id] || {},
      inFlight = best.a.state === 'fly' && !!sp.flier,
      isChick = !!best.a.chick || (best.a.sp.id === 'nandu' && chickSeen);
    {
      SAVE.found[sp.id] = {
        img,
        where: placeNameAt(best.a.x, best.a.z),
        q: best.frac,
        x: Math.round(best.a.x),
        z: Math.round(best.a.z),
        flyImg: inFlight ? img : prev.flyImg,
        x2: isChick ? {img, label: 'Charabones'} : prev.x2
      };
      save();
    }
    if (sp.id === 'hormiga' && window.ANTS && ANTS.mound) {
      const mp = ANTS.mound.position;
      tmpV.set(mp.x, mp.y + 0.5, mp.z);
      const v2 = tmpV.clone().project(camera);
      if (v2.z < 1 && Math.abs(v2.x) < 0.55 && Math.abs(v2.y) < 0.55 && camera.position.distanceTo(tmpV) < 40) {
        const o = SAVE.found.hormiga;
        const had = o && o.x2 && o.x2.img;
        if (o) {
          o.x2 = {img, label: 'Con su hormiguero'};
          save();
          if (!had)
            setTimeout(() => {
              chime();
              toast('✦ ¡Foto especial: las hormigas con su hormiguero!', 'place');
            }, 900);
        }
      }
    }
    if (sp.id === 'pava' && best.a.eat) {
      const o = SAVE.found.pava,
        had = o && o.x2 && o.x2.img;
      if (o) {
        o.x2 = {img, label: 'Comiendo frutos de pindó'};
        save();
        if (!had)
          setTimeout(() => {
            chime();
            toast('✦ ¡Foto especial: la pava de monte comiendo frutos de pindó!', 'place');
          }, 900);
      }
    }
    if (sp.id === 'viudita' || sp.id === 'dragon') {
      const other = sp.id === 'viudita' ? 'dragon' : 'viudita',
        oa = animals.find(o => o.sp.id === other);
      if (oa && oa.g.visible) {
        tmpV.set(oa.x, oa.y + 0.2, oa.z);
        const v2 = tmpV.clone().project(camera);
        if (
          v2.z < 1 &&
          Math.abs(v2.x) < 0.5 &&
          Math.abs(v2.y) < 0.5 &&
          camera.position.distanceTo(tmpV) < 90 &&
          !occluded(camera.position, tmpV)
        ) {
          const had = SAVE.found.viudita && SAVE.found.viudita.x2 && SAVE.found.viudita.x2.img;
          {
            const o = SAVE.found.viudita || {img, where: placeNameAt(best.a.x, best.a.z)};
            o.x2 = {img, label: 'Con los dragones'};
            SAVE.found.viudita = o;
            if (!SAVE.found.dragon) SAVE.found.dragon = {img, where: placeNameAt(best.a.x, best.a.z)};
          }
          save();
          refreshTally();
          if (!had)
            setTimeout(() => {
              chime();
              toast('✦ ¡Foto especial: la viudita blanca grande con los dragones!', 'place');
            }, 900);
        }
      }
    }
    if (isChick && !(prev.x2 && prev.x2.img))
      setTimeout(() => {
        chime();
        toast('✦ ¡Foto especial: charabones! El papá ñandú los cuida solo.', 'place');
      }, 900);
    checkComplete();
    if (inFlight && !prev.flyImg)
      setTimeout(() => {
        chime();
        toast('✦ ¡Foto especial: ' + sp.name.toLowerCase() + ' en vuelo!', 'place');
      }, 900);
    if (first) {
      chime();
      announceSp(sp);
      refreshTally();
      if (!sp.secret && GOAL.every(s => SAVE.found[s.id]))
        setTimeout(() => toast('¡Completaste el cuaderno de este ambiente!', 'place'), 1500);
    } else toast('Foto nueva de ' + sp.name.toLowerCase() + ' en el cuaderno');
  } else if (aleroInShot()) {
    aleroFound();
  } else if (hornoInShot()) {
    shotLabel = 'Nido del hornero';
    const fh = SAVE.found.hornero;
    fh.x2 = {img: grabThumb(), label: 'Su nido de barro'};
    save();
    chime();
    toast('✦ ¡Foto especial: el nido de barro del hornero!', 'place');
  } else if (burrowInShot()) {
    shotLabel = 'Cueva de la mulita';
    const fm = SAVE.found.mulita;
    if (fm) {
      fm.x2 = {img: grabThumb(), label: 'Su cueva'};
      save();
      chime();
      toast('✦ ¡Foto especial: la cueva de la mulita!', 'place');
    } else toast('Una cueva en la tierra blanda… ¿de quién será?');
  } else {
    const pl = placeInShot();
    if (pl) {
      shotLabel = pl.name;
      if (!SAVE.places.includes(pl.id)) {
        SAVE.places.push(pl.id);
        refreshTally();
        chime();
      }
      SAVE.placePics = SAVE.placePics || {};
      SAVE.placePics[pl.id] = grabThumb();
      save();
      checkComplete();
      toast(far ? 'No se ve ningún bicho, pero guardaste la foto de ' + pl.name : 'Foto guardada: ' + pl.name, 'place');
    } else
      offerSave(
        grabThumb(),
        far ? 'Está muy lejos. Acercate o hacé zoom.' : 'No hay ningún bicho ni lugar en el cuadro.'
      );
  }
}
function offerSave(img, msg) {
  const C = camera.position,
    L = [];
  for (const p of PLACES_AV()) {
    if (!SAVE.places.includes(p.id)) continue;
    const d = Math.hypot(p.x - C.x, p.z - C.z);
    if (d < Math.max(60, p.r * 2.2)) L.push({k: 'p', id: p.id, n: p.name, d});
  }
  if (SAVE.alero && typeof ALERO !== 'undefined') {
    const d = Math.hypot(ALERO.x - C.x, ALERO.z - C.z);
    if (d < 25) L.push({k: 'h', id: 'alero', n: 'Detrás de la cascada', d: d - 30});
  }
  const seen = new Set();
  for (const a of animals) {
    if (!SAVE.found[a.sp.id] || seen.has(a.sp.id) || !a.g.visible) continue;
    const d = Math.hypot(a.x - C.x, a.z - C.z);
    if (d < 35) {
      seen.add(a.sp.id);
      L.push({k: 'b', id: a.sp.id, n: a.sp.name, d: d + 5});
    }
  }
  L.sort((a, b) => a.d - b.d);
  const top = L.slice(0, 5);
  if (!top.length) {
    toast(msg);
    return;
  }
  const box = $('#saveAs');
  box.innerHTML =
    '<p>' +
    msg +
    ' ¿Guardarla como foto de…?</p><div class="sabtns">' +
    top
      .map((o, i) => `<button data-i="${i}">${o.k === 'p' ? '⛰️' : o.k === 'h' ? '✋' : '📷'} ${o.n}</button>`)
      .join('') +
    '<button data-i="-1" class="sano">No guardar</button></div>';
  box.classList.add('show');
  box.querySelectorAll('button').forEach(
    b =>
      (b.onclick = () => {
        const i = +b.dataset.i;
        box.classList.remove('show');
        if (i < 0) return;
        const o = top[i];
        if (o.k === 'p') {
          SAVE.placePics = SAVE.placePics || {};
          SAVE.placePics[o.id] = img;
        } else if (o.k === 'h') {
          SAVE.hzPics = SAVE.hzPics || {};
          SAVE.hzPics[o.id] = img;
        } else {
          SAVE.found[o.id].img = img;
        }
        save();
        toast('Foto guardada: ' + o.n, 'place');
      })
  );
  clearTimeout(box._t);
  box._t = setTimeout(() => box.classList.remove('show'), 9000);
}
