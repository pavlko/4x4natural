// ===== INTERFAZ =====
const keys = {};
const T = {left: 0, right: 0, up: 0, down: 0};
let startA = 0.6,
  photo = false,
  bookOpen = false,
  started = false,
  photoYaw = 0,
  photoPitch = 0,
  photoFov = 55,
  camOrbit = 0,
  camTilt = 0,
  camZoom = 1,
  camLock = false,
  lastTap = [0, 0, 0],
  dragging = false;
function k(c) {
  return !!keys[c];
}
const toastsEl = $('#toasts');
{
  const goEl = $('#go');
  if (goEl && goEl.querySelector('span'))
    Object.defineProperty(goEl, 'textContent', {
      configurable: true,
      get() {
        return goEl.querySelector('span').textContent;
      },
      set(v) {
        goEl.querySelector('span').textContent = v;
      }
    });
}
const TOUCH = (() => {
  try {
    return matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;
  } catch (e) {
    return false;
  }
})();
if (TOUCH) document.documentElement.classList.add('touch');
function noKeys(t) {
  if (!TOUCH || !t) return t;
  return String(t)
    .replace(/tracción baja \(Q\)/g, 'tracción baja (tocá 4H)')
    .replace(/Mirá el mapa \(M\)/g, 'Tocá el minimapa para ver el mapa')
    .replace(/N abre el cuaderno con pistas\./g, 'Tocá el contador de arriba para abrir el cuaderno con pistas.')
    .replace(/ ?\((?:[A-Z]|Shift|Q|M|B|F|N|R)\)/g, '')
    .replace(/ o W\/S/g, '')
    .replace(/📷 o F /g, '📷 ')
    .replace(/ ?\(tecla [^)]*\)/g, '');
}
function toast(msg, cls = '') {
  msg = noKeys(msg);
  const d = document.createElement('div');
  d.className = 'toast ' + cls;
  d.textContent = msg;
  toastsEl.appendChild(d);
  while (toastsEl.children.length > 3) toastsEl.firstChild.remove();
  if (String(msg).length > 70) {
    d.classList.add('sticky');
    d._since = performance.now();
    d.title = 'Tocá para cerrar';
    d.onclick = () => d.remove();
    return;
  }
  setTimeout(() => d.remove(), 3400);
}
let lastMsg = {};
function toastOnce(key, msg, gap = 4) {
  const t = performance.now() / 1000;
  if (!lastMsg[key] || t - lastMsg[key] > gap) {
    lastMsg[key] = t;
    toast(msg);
  }
}
var INTRO = false;
// hallazgo del baúl: cartel que felicita y explica el buceo
function findCard(kind) {
  kind = kind || 'buceo';
  const nb = NBK.find(n => n.id === kind),
    band = '#' + nb.band.toString(16).padStart(6, '0');
  const T =
    kind === 'micro'
      ? {
          head: '🔬 ¡Un hallazgo! · El microscopio del naturalista',
          body: '<p>En la tapera, donde vivía el naturalista, quedó su <b>microscopio de bronce</b> y la <b>Libreta del microscopio</b>, para lo que no se ve a simple vista.</p><p>Buscá las <b>piedras paradas con células pintadas</b>, junto al agua y en el monte. Pasá despacio cerca y, cuando aparezca el botón <b>🔬</b>, tocalo para tomar una muestra. También hay una en el piso de la cueva.</p><p class="idh">Ahora la llevás abierta, arriba: te avisa cuando hay una piedra de muestras cerca.</p>',
          ver: '📗 Ver la Libreta del microscopio',
          btn: 'Seguir, llevándola abierta',
          tst: '📗 Llevás abierta la Libreta del microscopio.'
        }
      : {
          head: '🤿 ¡Un hallazgo! · El baúl del pescador',
          body: '<p>En el baúl había una <b>máscara de buceo</b> y la <b>Bitácora de buceo</b> del pescador, con sus lugares para bucear.</p><p>Los lugares están marcados en el <b>mapa</b>. Acercate despacio a la orilla y, cuando aparezca el botón <b>🤿</b>, tocalo para zambullirte. Abajo del agua sacás fotos a los peces igual que a los bichos.</p><p class="idh">Ahora la llevás abierta, arriba: te da pistas de lo que hay bajo el agua.</p>',
          ver: '📘 Ver la Bitácora de buceo',
          btn: 'Seguir, llevándola abierta',
          tst: '📘 Llevás abierta la Bitácora de buceo.'
        };
  const c = document.createElement('div');
  c.id = 'introD';
  c.className = 'find';
  c.innerHTML =
    '<div class="idbk" style="--nbc:' +
    nb.col +
    ';--nbb:' +
    band +
    '"><div class="idcv">' +
    nb.name +
    '</div><button type="button" class="idx" data-k="ok" aria-label="Cerrar">✕</button><div class="idp"><small>' +
    T.head +
    '</small><figure class="idst"><img alt="" src="' +
    stonePic(kind) +
    '"><figcaption>' +
    (kind === 'micro' ? 'Piedra de muestras: células pintadas' : 'Piedra de buceo: agua y pez pintados') +
    '</figcaption></figure>' +
    T.body +
    '<div class="idb"><button type="button" data-k="ver" class="pri">' +
    T.ver +
    '</button></div></div></div>';
  document.body.appendChild(c);
  if (!(typeof DIVE !== 'undefined' && DIVE.on)) {
    SAVE.openNb = kind;
    save();
    nbTally();
    try {
      updateBed();
    } catch (_) {}
    document.body.classList.add('nbintro');
    const tt = $('#tally');
    if (tt) {
      tt.classList.remove('bump');
      void tt.offsetWidth;
      tt.classList.add('bump');
    }
  }
  const close = k => {
    if (c._x) return;
    c._x = 1;
    document.body.classList.remove('nbintro');
    c.classList.add('out');
    setTimeout(() => c.remove(), 450);
    if (k === 'bit') {
      SAVE.openNb = kind;
      save();
      nbTally();
      try {
        updateBed();
      } catch (e) {}
      const t = $('#tally');
      if (t) {
        t.classList.remove('bump');
        void t.offsetWidth;
        t.classList.add('bump');
      }
      toast(T.tst);
    }
    if (k === 'ver')
      setTimeout(() => {
        VIEW_NB = kind;
        toggleBook(true);
        try {
          applyNbView();
        } catch (e) {}
      }, 120);
  };
  c.querySelectorAll('button').forEach(b => (b.onclick = () => close(b.dataset.k)));
  c.onclick = e => {
    if (e.target === c) close('ok');
  };
}

// jugador nuevo: primero una página del diario, después la libreta sale de la camioneta
function introBook(id, head, body, btn, done) {
  const nb = NBK.find(n => n.id === id),
    c = document.createElement('div');
  c.id = 'introD';
  c.className = 'find nbi';
  const band = '#' + nb.band.toString(16).padStart(6, '0');
  c.innerHTML =
    '<div class="idbk" style="--nbc:' +
    nb.col +
    ';--nbb:' +
    band +
    '"><div class="idcv">' +
    ICON(NB_IC[id]) +
    nb.name +
    '</div><div class="idp"><small>' +
    head +
    '</small>' +
    body +
    '<div class="idb"><button type="button" class="pri">' +
    btn +
    '</button></div></div></div>';
  document.body.appendChild(c);
  const go = () => {
    if (c._x) return;
    c._x = 1;
    c.classList.add('out');
    setTimeout(() => c.remove(), 450);
    done();
  };
  c.querySelector('button').onclick = go;
  c.onclick = e => {
    if (!e.target.closest('.idp')) go();
  };
}
// jugador nuevo: el cuaderno de campo sale de la camioneta, se abre en grande y al cerrarlo vuela arriba; después lo mismo con la libreta de fauna
function bedScreen() {
  let x0 = innerWidth / 2,
    y0 = innerHeight * 0.62;
  try {
    const v = new THREE.Vector3(0.58, 0.3, -0.27);
    BED.updateMatrixWorld(true);
    BED.localToWorld(v);
    v.project(camera);
    const a = ((v.x + 1) / 2) * innerWidth,
      b = ((1 - v.y) / 2) * innerHeight;
    if (v.z < 1 && a > 0 && a < innerWidth && b > 0 && b < innerHeight) {
      x0 = a;
      y0 = b;
    }
  } catch (e) {}
  return [x0, y0];
}
function flyBk(id, from, to, s0, s1, ms, done) {
  const n = NBK.find(q => q.id === id),
    b = document.createElement('div');
  b.className = 'bkFly';
  b.style.setProperty('--c', n.col);
  b.innerHTML = ICON(NB_IC[id]);
  b.style.left = from[0] + 'px';
  b.style.top = from[1] + 'px';
  b.style.transform = 'translate(-50%,-50%) scale(' + s0 + ')';
  document.body.appendChild(b);
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      b.style.transition =
        'left ' +
        ms +
        'ms cubic-bezier(.45,0,.3,1),top ' +
        ms +
        'ms cubic-bezier(.45,-.35,.3,1),transform ' +
        ms +
        'ms ease-in-out';
      b.style.left = to[0] + 'px';
      b.style.top = to[1] + 'px';
      b.style.transform = 'translate(-50%,-50%) scale(' + s1 + ')';
    })
  );
  setTimeout(() => {
    b.remove();
    if (done) done();
  }, ms + 60);
}
function tallyAt(id) {
  const o = SAVE.openNb;
  SAVE.openNb = id;
  nbTally();
  const r = $('#tally').getBoundingClientRect();
  SAVE.openNb = o;
  nbTally();
  return [r.left + r.width / 2, r.top + r.height / 2];
}
function bumpTally() {
  const t = $('#tally');
  if (t) {
    t.classList.remove('bump');
    void t.offsetWidth;
    t.classList.add('bump');
  }
  try {
    chime();
  } catch (e) {}
}
function introDiary(lib) {
  document.body.classList.add('nbintro', 'nbrowhide');
  ROWONLY = ['mio'];
  SAVE.openNb = 'mio';
  nbTally();
  const C = [innerWidth / 2, innerHeight * 0.48];
  flyBk('mio', bedScreen(), C, 0.35, 2.4, 850, () =>
    introBook(
      'mio',
      '✍️ Mi cuaderno de campo',
      '<p>Llegué a las sierras del este con la camioneta, la cámara y este cuaderno. Quiero fotografiar los bichos de acá, <b>en su lugar y sin molestarlos</b>.</p><p>En el cuaderno anoto los <b>lugares</b> que descubro, los <b>hallazgos</b> y mis mejores fotos. Lo llevo arriba, a mano: tocándolo se abre.</p>',
      'Cerrar',
      () => {
        SAVE.introD = 1;
        save();
        flyBk('mio', C, tallyAt('mio'), 2.4, 0.55, 750, () => {
          document.body.classList.remove('nbrowhide');
          bumpTally();
          setTimeout(introFauna, 450);
        });
      }
    )
  );
}
function introFauna() {
  ROWONLY = ['mio', 'campo'];
  nbTally();
  const C = [innerWidth / 2, innerHeight * 0.48];
  flyBk('campo', bedScreen(), C, 0.35, 2.4, 850, () =>
    introBook(
      'campo',
      '📖 La libreta del naturalista',
      '<p>Tengo también esta libreta vieja de un naturalista, llena de dibujos de bichos: la <b>Libreta de fauna</b>.</p><p>La llevo <b>abierta</b>, arriba al lado del cuaderno. Cuando haya un bicho cerca, me da una pista.</p><p class="idh">Para la foto: acercate despacio y tocá 📷.</p>',
      '¡A buscar bichos!',
      () => {
        flyBk('campo', C, tallyAt('campo'), 2.4, 0.55, 750, () => {
          SAVE.openNb = 'campo';
          save();
          ROWONLY = null;
          document.body.classList.remove('nbintro');
          nbTally();
          try {
            updateBed();
          } catch (e) {}
          bumpTally();
          INTRO = false;
        });
      }
    )
  );
}
function introNotebook(n) {
  if (SAVE.openNb) {
    INTRO = false;
    return;
  }
  const an = $('#announce'),
    zb = $('#zoneBan');
  if ((bookOpen || (an && an.classList.contains('show')) || (zb && zb.classList.contains('show'))) && (n | 0) < 20) {
    setTimeout(() => introNotebook((n | 0) + 1), 700);
    return;
  }
  const t = $('#tally');
  if (!t) {
    INTRO = false;
    return;
  }
  const v = new THREE.Vector3(0.58, 0.3, -0.27);
  try {
    BED.updateMatrixWorld(true);
    BED.localToWorld(v);
  } catch (e) {
    v.set(car.x, H(car.x, car.z) + 1.2, car.z);
  }
  v.project(camera);
  let x0 = ((v.x + 1) / 2) * innerWidth,
    y0 = ((1 - v.y) / 2) * innerHeight;
  if (!(v.z < 1) || x0 < 0 || x0 > innerWidth || y0 < 0 || y0 > innerHeight) {
    x0 = innerWidth / 2;
    y0 = innerHeight * 0.62;
  }
  const r = t.getBoundingClientRect(),
    x1 = r.left + r.width / 2,
    y1 = r.top + r.height / 2;
  const b = document.createElement('div');
  b.className = 'nbFly';
  b.innerHTML = '<i></i><i></i>';
  b.style.left = x0 + 'px';
  b.style.top = y0 + 'px';
  document.body.appendChild(b);
  requestAnimationFrame(() => {
    b.style.transform = 'translate(-50%,-50%) scale(1.6)';
    b.style.opacity = '1';
  });
  setTimeout(() => {
    b.style.transition =
      'left .9s cubic-bezier(.5,0,.3,1),top .9s cubic-bezier(.5,-.4,.3,1),transform .9s,opacity .4s .7s';
    b.style.left = x1 + 'px';
    b.style.top = y1 + 'px';
    b.style.transform = 'translate(-50%,-50%) scale(.6)';
    b.style.opacity = '0';
  }, 700);
  setTimeout(() => {
    b.remove();
    SAVE.openNb = 'campo';
    save();
    nbTally();
    try {
      updateBed();
    } catch (e) {}
    t.classList.remove('bump');
    void t.offsetWidth;
    t.classList.add('bump');
    try {
      chime();
    } catch (e) {}
    const c = document.createElement('div');
    c.className = 'nbTip';
    c.innerHTML =
      '📖 <b>Tu Libreta de fauna va abierta.</b> Cuando haya un bicho cerca, te da una pista. Tocala para leerla.';
    const rr = t.getBoundingClientRect();
    c.style.left = Math.max(8, rr.left) + 'px';
    c.style.top = Math.max(rr.bottom + 10, innerWidth > innerHeight && innerHeight <= 520 ? 0 : 150) + 'px';
    document.body.appendChild(c);
    const kill = () => {
      if (c._k) return;
      c._k = 1;
      c.classList.add('out');
      setTimeout(() => c.remove(), 500);
      INTRO = false;
    };
    c.onclick = kill;
    setTimeout(kill, 6500);
  }, 1650);
}

// fila de libros arriba: el abierto se ve ancho con sus contadores; los otros, lomos cerrados que se abren con un toque
var ROWONLY = null;
function nbRow() {
  const t = $('#tally');
  if (!t || typeof NBK === 'undefined') return;
  let row = $('#nbRow');
  if (!row) {
    row = document.createElement('div');
    row.id = 'nbRow';
    t.parentNode.insertBefore(row, t);
  }
  const op = openNb() || 'campo';
  let av = NBK.filter(n => n.has());
  if (ROWONLY) av = av.filter(n => ROWONLY.includes(n.id));
  const kids = [];
  av.forEach(n => {
    if (n.id === op) {
      kids.push(t);
      return;
    }
    let b = row.querySelector('.nbsp2[data-nb="' + n.id + '"]');
    if (!b) {
      b = document.createElement('button');
      b.type = 'button';
      b.className = 'nbsp2';
      b.dataset.nb = n.id;
      b.title = n.name;
      b.setAttribute('aria-label', 'Abrir ' + n.name);
      b.style.setProperty('--nb', n.col);
      b.innerHTML = ICON(NB_IC[n.id]);
      b.onclick = e => {
        e.stopPropagation();
        if (INTRO || (typeof DIVE !== 'undefined' && DIVE.on)) return;
        SAVE.openNb = n.id;
        save();
        nbTally();
        try {
          updateBed();
        } catch (_) {}
        const tt = $('#tally');
        tt.classList.remove('bump');
        void tt.offsetWidth;
        tt.classList.add('bump');
        toast(
          '📖 Pistas de ' +
            ({
              mio: 'lugares y hallazgos',
              campo: 'fauna',
              buceo: 'buceo',
              micro: 'microscopio',
              herbario: 'plantas',
              fosiles: 'fósiles',
              habitantes: 'los primeros habitantes'
            }[n.id] || n.name) +
            ' activas'
        );
      };
    }
    b.style.setProperty('--nb', n.col);
    kids.push(b);
  });
  if (!kids.includes(t)) kids.unshift(t);
  row.replaceChildren(...kids);
}
function nbTally() {
  if (!SAVE.openNb && SAVE.introD && !INTRO) SAVE.openNb = 'campo';
  const nb = openNb() || 'ninguno',
    n = (typeof NBK !== 'undefined' && NBK.find(q => q.id === nb)) || {col: '#7a4a26'};
  document.body.dataset.nb = nb;
  const t = $('#tally');
  if (t) t.style.setProperty('--tc', n.col);
  const ic = t && t.querySelector('svg path');
  if (ic) ic.setAttribute('fill', n.col);
  if (t) t.classList.toggle('open', nb !== 'ninguno');
  const x = $('#tallyX');
  if (x) {
    x.style.display = nb !== 'ninguno' && !(typeof DIVE !== 'undefined' && DIVE.on) ? 'flex' : 'none';
    x.onclick = e => {
      e.stopPropagation();
      SAVE.openNb = null;
      save();
      nbTally();
      try {
        updateBed();
      } catch (_) {}
      toast('📕 Cerraste el libro.');
    };
  }
  try {
    nbRow();
  } catch (e) {}
}
function refreshTally() {
  setTimeout(nbTally, 0);
  const nf = GOAL.filter(s => SAVE.found[s.id]).length;
  document.body.classList.toggle('nomap', !SAVE.mapOk);
  if (!SAVE.mapOk && nf >= 3) {
    SAVE.mapOk = true;
    const quiet = nf > 6;
    document.body.classList.remove('nomap');
    setTimeout(() => {
      save();
      if (!quiet) {
        chime();
        announce(
          'El mapa del naturalista',
          '🗺️ Encontraste su mapa: ahora tenés el minimapa abajo, y tocándolo se abre el mapa grande.'
        );
      }
    }, 1400);
  }
  const ns0 = 0,
    ns = SPECIES.filter(s => s.secret && SAVE.found[s.id]).length;
  const TL = (k, a, b, w) => ICON(k) + '<i>' + a + '<small>/' + b + '</small></i>';
  window._tPrev = window._tPrev || {};
  setTimeout(() => {
    document.querySelectorAll('#tally>b,#tally>span[id]').forEach(e => {
      const v = e.textContent,
        o = window._tPrev[e.id];
      if (o !== undefined && o !== v) {
        e.classList.remove('bump');
        void e.offsetWidth;
        e.classList.add('bump');
      }
      window._tPrev[e.id] = v;
    });
  }, 0);
  const tb = $('#tBichos');
  tb.innerHTML = TL('bichos', nf, GOAL.length) + (ns ? '<em>★</em>' : '');
  tb.title = nf + ' de ' + GOAL.length + ' bichos';
  {
    const av = PLACES_AV(),
      nl = av.filter(p => SAVE.places.includes(p.id)).length,
      tl = $('#tLugares');
    tl.innerHTML = TL('lugares', nl, av.length);
    tl.title = nl + ' de ' + av.length + ' lugares';
  }
  const tp = $('#tPeces'),
    tm = $('#tMicro');
  if (tp) {
    tp.hidden = !SAVE.mask;
    const a = Object.keys(SAVE.fish || {}).length;
    tp.innerHTML = TL('peces', a, FISH.length);
    tp.title = a + ' de ' + FISH.length + ' peces';
  }
  {
    const h = $('#tHz'),
      g = $('#tLog');
    if (h) {
      const a = [SAVE.mask, SAVE.micro, SAVE.alero, SAVE.hall].filter(Boolean).length;
      h.innerHTML = TL('hallazgos', a, 4);
      h.title = a + ' de 4 hallazgos';
    }
    if (g) {
      const ml = MEDALS().filter(m => m.k === 'l'),
        a = ml.filter(m => m.got).length;
      g.innerHTML = TL('logros', a, ml.length);
      g.title = a + ' de ' + ml.length + ' logros';
    }
  }
  if (tm) {
    tm.hidden = !SAVE.micro;
    const a = Object.keys(SAVE.microFound || {}).length;
    tm.innerHTML = TL('micro', a, MICRO.length);
    tm.title = a + ' de ' + MICRO.length + ' microorganismos';
  }
}
const EBIRD = {
  'lechuza': 'brnowl',
  'viudita': 'bawmon3',
  'sirir': 'wfwduc1',
  'cuervo': 'turvul',
  'aguila': 'bcbeag1',
  'bigua': 'neocor',
  'cardenal': 'yelcar1',
  'federal': 'schbla1',
  'dragon': 'sacbla2',
  'hornero': 'rufhor2',
  'chaja': 'souscr1',
  'martin': 'rinkin1',
  'lechucita': 'burowl',
  'dormilon': 'sctnig2',
  'picaflor': 'glbeme1',
  'bandurria': 'pluibi1',
  'chiricote': 'gycwor1',
  'juanchiviro': 'rubpep1',
  'pava': 'dulgua1',
  'tero': 'soulap1',
  'garza': 'greegr',
  'nandu': 'grerhe1',
  'espatula': 'rosspo1'
};
function links(sp) {
  const sc = sp.sci.replace(/\s+sp\.?$/, '').replace(/\s*\(.*\)$/, ''),
    q = encodeURIComponent(sc),
    qn = encodeURIComponent(sp.name + ' ' + sc);
  return (
    (EBIRD[sp.id]
      ? `<a href="https://ebird.org/species/${EBIRD[sp.id]}/UY" target="_blank" rel="noopener">eBird: fotos y cantos</a>`
      : `<a href="https://www.inaturalist.org/observations?taxon_name=${q}&photos=true" target="_blank" rel="noopener">Fotos reales</a>`) +
    `<a href="https://es.wikipedia.org/w/index.php?search=${q}" target="_blank" rel="noopener">Leer más</a><a href="https://www.youtube.com/results?search_query=${qn}" target="_blank" rel="noopener">Videos</a>`
  );
}
const SPECIALS = {
  hormiga: 'Falta una foto con su hormiguero',
  viudita: 'Falta una foto con los dragones',
  hornero: 'Falta una foto especial',
  bigua: 'Falta una foto especial',
  garza: 'Falta una foto en vuelo',
  espatula: 'Falta una foto en vuelo',
  nandu: 'Falta una foto especial',
  mulita: 'Falta una foto especial',
  tero: 'Falta una foto especial',
  lobito: 'Falta una foto especial',
  carpincho: 'Falta una foto especial',
  yacare: 'Falta una foto especial',
  sirir: 'Falta una foto especial',
  pava: 'Falta una foto comiendo frutos de pindó'
};
function specialHTML(sp, f) {
  const x = f.flyImg
    ? {img: f.flyImg, label: 'En vuelo'}
    : f.x2 && f.x2.img
      ? f.x2
      : sp.id === 'tero' && SAVE.nest && SAVE.nest.img
        ? {img: SAVE.nest.img, label: 'Su nido'}
        : null;
  if (x) return `<div class="fly"><img alt="${sp.name}: ${x.label}" src="${x.img}"><span>✦ ${x.label}</span></div>`;
  return SPECIALS[sp.id] ? `<div class="fly empty">✦ ${SPECIALS[sp.id]}</div>` : '';
}
function renderPortada() {
  const nf = GOAL.filter(s => SAVE.found[s.id]).length,
    fish = SAVE.fish || {},
    nfi = FISH.filter(x => fish[x.id]).length,
    ME = MEDALS(),
    ml = ME.filter(m => m.k === 'l'),
    ms = ME.filter(m => m.k === 's'),
    nhz = [SAVE.mask, SAVE.micro, SAVE.alero, SAVE.hall].filter(Boolean).length,
    av = PLACES_AV(),
    npl = av.filter(p => SAVE.places.includes(p.id)).length;
  const row = (l, a, b, go, nb) =>
      `<div class="prow" ${nb ? 'data-nb' : 'data-go'}="${nb || go}" role="button" tabindex="0"><span>${l}</span><div class="bar"><i style="width:${b ? Math.round((a / b) * 100) : 0}%"></i></div><b>${a} / ${b}</b></div>`,
    gc = k => GOAL.filter(s => s.grp === k),
    gf = k => gc(k).filter(s => SAVE.found[s.id]).length;
  const D = [
    'Llegué a las sierras del este con la camioneta, la cámara y este cuaderno. Quiero fotografiar los bichos de acá, en su lugar y sin molestarlos.',
    'Tengo esta libreta vieja de un naturalista, llena de dibujos de bichos: la <b>Libreta de fauna</b>. Si la llevo abierta, me va dando pistas de los bichos que hay cerca.'
  ];
  if (SAVE.mapOk) D.push('Encontré el mapa del naturalista. Ahora sé por dónde anduve y qué me falta recorrer.');
  if (SAVE.mask)
    D.push(
      'En el baúl del pescador había una máscara de buceo y una <b>Bitácora de buceo</b> para anotar lo que vive bajo el agua.'
    );
  if (SAVE.micro)
    D.push('En la casita del naturalista estaba su microscopio, con una libreta para lo que no se ve a simple vista.');
  if (SAVE.alero || SAVE.hall)
    D.push('Encontré rastros de los primeros habitantes: gente que vivió acá hace miles de años.');
  const fa = NBK.find(n => n.id === 'campo');
  const RES = [row(ICON('bichos') + ' ' + fa.name, nf, GOAL.length, '', 'campo')];
  RES.push(
    SAVE.mask
      ? row(ICON('agua') + ' Bitácora de buceo', nfi, FISH.length, '', 'buceo')
      : '<div class="prow lockrow"><span>❔ Una libreta por encontrar</span></div>'
  );
  RES.push(
    SAVE.micro
      ? row(
          ICON('micro') + ' Libreta del microscopio',
          Object.keys(SAVE.microFound || {}).length,
          MICRO.length,
          '',
          'micro'
        )
      : '<div class="prow lockrow"><span>❔ Una libreta por encontrar</span></div>'
  );
  for (const n of NBK)
    if (['herbario', 'fosiles', 'habitantes'].includes(n.id) && n.has())
      RES.push(
        `<div class="prow" data-nb="${n.id}" role="button" tabindex="0"><span>${ICON(NB_IC[n.id])} ${n.name}</span><b>en desarrollo</b></div>`
      );
  $('#portada').innerHTML = `<h3 class="medh">📚 Mis libretas</h3><div class="pstat">${RES.join('')}</div>
 <h3 class="medh">📓 En este cuaderno</h3><div class="pstat">${row(ICON('lugares') + ' Lugares', npl, av.length, 'lugares')}${row(ICON('hallazgos') + ' Hallazgos', nhz, 4, 'hallazgos')}${row(ICON('logros') + ' Logros', ml.filter(m => m.got).length, ml.length, 'logros')}${row(ICON('fotos') + ' Fotos especiales', ms.filter(m => m.got).length, ms.length, 'fotos')}</div>
 <h3 class="medh">✍️ Diario</h3><div class="diario">${D.map(t => '<p>' + t + '</p>').join('')}<img class="ddraw" alt="Mi dibujo" src="${(SAVE.custom && SAVE.custom.diaryDraw) || defaultDiaryDraw()}">${(() => {
   const p = PROFS.list.find(q => q.id === PROFS.current);
   return p && p.name ? '<p class="firma">— ' + p.name.replace(/[&<>]/g, '') + '</p>' : '';
 })()}</div>`;
  $('#faunaP').innerHTML = `<div class="pstat">${Object.keys(GRPN)
    .map(k => row(ICON(k) + ' ' + GRPN[k][1], gf(k), gc(k).length, k))
    .join('')}</div>`;
  $('#fotosP').innerHTML = medalGrid(ms);
  $('#fotH').textContent = 'Fotos especiales (' + ms.filter(m => m.got).length + ' de ' + ms.length + ')';
  $('#logMed').innerHTML = medalGrid(ml);
  $('#plStampTop').innerHTML = stampGrid();
  document
    .querySelectorAll('#portada [data-go],#faunaP [data-go]')
    .forEach(el => (el.onclick = () => goTab(el.dataset.go)));
  document.querySelectorAll('#portada [data-nb]').forEach(
    el =>
      (el.onclick = () => {
        VIEW_NB = el.dataset.nb;
        applyNbView();
      })
  );
  try {
    paintIcons($('#book'));
  } catch (e) {}
}
function renderMicro() {
  const el = $('#microPage');
  if (!el) return;
  if (!SAVE.micro) {
    el.innerHTML = '';
    return;
  }
  const f = SAVE.microFound || {},
    sm = SAVE.samples || {};
  let h =
    '<p class="ptip">🔬 Con el microscopio del naturalista podés tomar muestras donde veas una piedra parada con células pintadas, y en el piso de la cueva. Tocá cada bichito para identificarlo.</p>';
  h +=
    '<div class="dives">' +
    MSITES.map(
      st =>
        `<div class="dive${sm[st.id] ? ' on' : ''}"><h5>${sm[st.id] ? '✓ ' : '· '}${st.name}</h5><p>${st.sp.map(id => (f[id] ? MICRO.find(m => m.id === id).name : '?')).join(' · ')}</p>${sm[st.id] ? `<p class="sinfo">${st.info}</p><div class="links"><a href="${st.link[0]}" target="_blank" rel="noopener">${st.link[1]}</a>${st.id === 'cueva' ? '<a href="https://es.wikipedia.org/w/index.php?search=Cerritos+de+indios" target="_blank" rel="noopener">Leer: cerritos de indios</a>' : ''}</div>` : ''}</div>`
    ).join('') +
    '</div>';
  h +=
    '<div class="grid">' +
    MICRO.map(m =>
      f[m.id]
        ? `<div class="card" data-id="${m.id}"><div class="ph micro"><canvas data-m="${m.id}" width="150" height="150"></canvas></div><div><h3>${m.name}</h3><div class="sci">${m.sci}</div><p>${m.note}</p><p class="macro">🌿 ${m.macro}</p><div class="where">${f[m.id].where}</div><div class="links">${links(m)}</div></div></div>`
        : `<div class="card locked"><div class="ph">?</div><div><h3>Sin identificar</h3><p>Algo diminuto espera en una gota de agua o en un puñado de tierra.</p></div></div>`
    ).join('') +
    '</div>';
  el.innerHTML = h;
  el.querySelectorAll('canvas[data-m]').forEach(cv => {
    const x = cv.getContext('2d');
    x.fillStyle = '#dfeee6';
    x.fillRect(0, 0, 150, 150);
    x.save();
    x.translate(75, 75);
    x.scale(0.9, 0.9);
    DRAW[cv.dataset.m](x, {a: 0, ph: 1, s: 1}, 1.3);
    x.restore();
  });
}
function renderAgua() {
  const el = $('#agua'),
    fish = SAVE.fish || {};
  if (!SAVE.mask) {
    el.innerHTML =
      '<p class="ptip">Para mirar bajo el agua hace falta una máscara. ¿Habrá usado una alguien por acá?</p>';
    return;
  }
  let h =
    '<p class="ptip">🤿 Tenés la máscara del pescador. En el mapa' +
    (TOUCH ? '' : ' (M)') +
    ' están marcados los lugares donde se puede bucear.</p><h4>El mapa del naturalista</h4><div class="dives">' +
    DIVES.map(
      d =>
        `<div class="dive${SAVE.dives && SAVE.dives[d.id] ? ' on' : ''}"><h5>${SAVE.dives && SAVE.dives[d.id] ? '🤿 ' + d.name : '¿?'}</h5><p>“${d.note}”</p></div>`
    ).join('') +
    '</div><h4>Peces</h4><div class="grid">';
  h +=
    FISH.map(fi => {
      const f = fish[fi.id];
      return f
        ? `<div class="card" data-id="${fi.id}"><div class="ph">${f.img ? `<img alt="Foto de ${fi.name}" src="${f.img}">` : '📷'}</div><h3>${fi.name}</h3><div class="sci">${fi.sci}</div><p>${fi.note}</p><div class="where">Encontrado: ${f.where}</div><div class="links">${links(fi)}</div></div>`
        : `<div class="card locked"><div class="ph">?</div><h3>Sin descubrir</h3><p>${fi.hint}</p></div>`;
    }).join('') + '</div>';
  el.innerHTML = h;
}
function bookMap(pts) {
  const c = document.createElement('canvas');
  c.width = c.height = 400;
  const g = c.getContext('2d');
  g.drawImage(mBase, 0, 0, 400, 400);
  g.drawImage(fogC, 0, 0, 400, 400);
  g.font = "700 14px 'Barlow Condensed',sans-serif";
  g.textBaseline = 'middle';
  g.lineJoin = 'round';
  const P = pts.map(p => {
      const m = toMM(p.x, p.z);
      return Object.assign({}, p, {X: m[0] * 2, Y: m[1] * 2});
    }),
    boxes = P.map(p => [p.X - 8, p.Y - 8, 16, 16]),
    ov = (a, b) =>
      Math.max(0, Math.min(a[0] + a[2], b[0] + b[2]) - Math.max(a[0], b[0])) *
      Math.max(0, Math.min(a[1] + a[3], b[1] + b[3]) - Math.max(a[1], b[1]));
  for (const p of P) {
    g.fillStyle = p.col || '#F28C28';
    g.strokeStyle = '#1f160e';
    g.lineWidth = 2;
    g.beginPath();
    g.arc(p.X, p.Y, 7, 0, 7);
    g.fill();
    g.stroke();
  }
  for (const p of P) {
    if (!p.label) continue;
    const w = g.measureText(p.label).width + 6,
      h = 17,
      C = [
        [0, -17],
        [0, 17],
        [w / 2 + 11, 0],
        [-w / 2 - 11, 0]
      ];
    for (let k = 1; k < 6; k++)
      for (const sg of [-1, 1]) {
        C.push([w / 2 + 11, sg * 17 * k], [-w / 2 - 11, sg * 17 * k], [0, sg * 17 * (k + 1)]);
      }
    let best = null,
      bs = 1e9;
    for (const [dx, dy] of C) {
      const r = [p.X + dx - w / 2, p.Y + dy - h / 2, w, h];
      let sc = 0;
      if (r[0] < 2 || r[1] < 2 || r[0] + w > 398 || r[1] + h > 398) sc += 500;
      for (const b of boxes) sc += ov(r, b);
      sc += Math.hypot(dx, dy) * 0.05;
      if (sc < bs) {
        bs = sc;
        best = [r, dx, dy];
      }
      if (sc < 2) break;
    }
    const [r, dx, dy] = best;
    boxes.push(r);
    const cx = r[0] + w / 2,
      cy = r[1] + h / 2;
    if (Math.hypot(dx, dy) > 20) {
      g.strokeStyle = 'rgba(246,236,210,.75)';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(p.X, p.Y);
      g.lineTo(cx, cy + (dy < 0 ? h / 2 - 2 : dy > 0 ? -h / 2 + 2 : 0));
      g.stroke();
    }
    g.textAlign = 'center';
    g.lineWidth = 4;
    g.strokeStyle = 'rgba(20,16,12,.85)';
    g.strokeText(p.label, cx, cy);
    g.fillStyle = '#f6ecd2';
    g.fillText(p.label, cx, cy);
  }
  return '<img class="bmap" alt="Mapa con los lugares encontrados" src="' + c.toDataURL() + '">';
}
function splitBooks() {
  const vis = (t, on) => {
    const b = document.querySelector('#bookTabs [data-t=' + t + ']');
    if (b) b.style.display = on ? '' : 'none';
  };
  vis('aguamap', !!SAVE.mask);
  vis('micromap', !!SAVE.micro);
  {
    const am = $('#aguaMap'),
      ag = $('#agua');
    if (am && ag) {
      am.innerHTML = '';
      if (SAVE.mask) {
        am.insertAdjacentHTML(
          'beforeend',
          bookMap(
            DIVES.filter(d => SAVE.dives && SAVE.dives[d.id]).map(d => ({
              x: d.cx,
              z: d.cz,
              label: d.name,
              col: '#4fb0d8'
            }))
          )
        );
        [...ag.children].forEach(e => {
          if (e.matches('.ptip,.dives') || (e.tagName === 'H4' && /mapa/i.test(e.textContent))) am.appendChild(e);
        });
      } else am.innerHTML = ag.innerHTML;
    }
  }
  {
    const mm = $('#microMap'),
      mp = $('#microPage');
    if (mm && mp) {
      mm.innerHTML = '';
      if (SAVE.micro) {
        const sm = SAVE.samples || {};
        mm.insertAdjacentHTML(
          'beforeend',
          bookMap(
            MSITES.filter(st => sm[st.id] && st.x !== undefined).map(st => ({
              x: st.x,
              z: st.z,
              label: st.name,
              col: '#9ad07a'
            }))
          )
        );
        [...mp.children].forEach(e => {
          if (e.matches('.ptip,.dives')) mm.appendChild(e);
        });
      }
    }
  }
  {
    const ls = document.querySelector('.tp[data-t=lugares]');
    if (ls) {
      let pm = $('#plMap');
      if (!pm) {
        pm = document.createElement('div');
        pm.id = 'plMap';
        ls.querySelector('h4').after(pm);
      }
      pm.innerHTML = bookMap(
        PLACES_AV()
          .filter(p => SAVE.places.includes(p.id))
          .map(p => ({x: p.x, z: p.z, label: p.name}))
      );
    }
  }
}
function renderBook() {
  setTimeout(addShareBtns, 0);
  {
    const tb = document.querySelector('#bookTabs [data-t=agua]');
    if (tb) {
      tb.style.display = SAVE.mask ? '' : 'none';
      if (!SAVE.mask && tb.classList.contains('on')) goTab('portada');
    }
    const tm = document.querySelector('#bookTabs [data-t=micro]');
    if (tm) {
      tm.style.display = SAVE.micro ? '' : 'none';
      if (!SAVE.micro && tm.classList.contains('on')) goTab('portada');
    }
  }
  renderMicro();
  renderPortada();
  renderAgua();
  try {
    splitBooks();
  } catch (e) {}
  for (const gk in GRPN) $('#cards_' + gk).innerHTML = '';
  for (const sp of SPECIES) {
    const f = SAVE.found[sp.id];
    if (sp.secret && !f) continue;
    const d = document.createElement('div');
    d.className = 'card' + (f ? '' : ' locked') + (sp.secret ? ' secret' : '');
    d.dataset.id = sp.id;
    d.innerHTML = f
      ? `<div class="ph">${f.img ? `<img alt="Foto de ${sp.name}" src="${f.img}">` : '📷'}</div><h3>${sp.name}</h3><div class="sci">${sp.sci}</div><p>${sp.note}</p><p class="more">${sp.more}</p>${specialHTML(sp, f)}<div class="where">Encontrado: ${f.where}</div><div class="links">${links(sp)}</div>`
      : `<div class="ph">?</div><h3>Sin descubrir</h3><p>${hintTxt(sp.hint)}</p>`;
    $('#cards_' + sp.grp).appendChild(d);
  }
  for (const k of Object.keys(GRPN)) {
    const box = $('#cards_' + k);
    if (!box) continue;
    let bar = box.previousElementSibling;
    if (!bar || !bar.classList.contains('secbar')) {
      bar = document.createElement('div');
      bar.className = 'secbar';
      box.parentNode.insertBefore(bar, box);
    }
    const tot = GOAL.filter(q => q.grp === k),
      ok = tot.filter(q => SAVE.found[q.id]).length;
    bar.innerHTML = `<div class="prow" style="cursor:default"><span>${GRPN[k][1]}</span><div class="bar"><i style="width:${tot.length ? Math.round((ok / tot.length) * 100) : 0}%"></i></div><b>${ok} / ${tot.length}</b></div>`;
  }
  {
    const av = PLACES_AV(),
      nok = av.filter(p => SAVE.places.includes(p.id)).length;
    $('#plH').textContent = 'Lugares (' + nok + ' de ' + av.length + ')';
    const st = $('#plStamps');
    if (st) st.remove();
  }
  const ul = $('#plList');
  ul.innerHTML = '';
  const pics = SAVE.placePics || {};
  for (const p of PLACES_AV()) {
    const ok = SAVE.places.includes(p.id),
      d = document.createElement('div');
    d.className = 'card' + (ok ? '' : ' locked');
    d.dataset.id = p.id;
    d.innerHTML = ok
      ? `<div class="ph">${pics[p.id] ? `<img alt="Foto de ${p.name}" src="${pics[p.id]}">` : '📷'}<span class="phstamp">${stampSVG(p, true, PLACES.indexOf(p))}</span></div><h3>${p.name}</h3><p>${pics[p.id] ? '' : 'Sin foto todavía: volvé y sacale una con la cámara.'}</p>`
      : `<div class="ph">?</div><h3>Sin descubrir</h3>`;
    ul.appendChild(d);
  }
  const lg = $('#logros');
  if (lg) {
    const L = [
      [
        !!SAVE.raceWins,
        '🏁',
        'El rápido de la pradera',
        'Le ganaste una carrera.',
        SAVE.raceWins ? 'Carreras ganadas: ' + SAVE.raceWins : ''
      ],
      [!!SAVE.nest, '🥚', 'Los huevos del tero', 'Lo encontraste lejos de los gritos.', ''],
      [!!SAVE.found.puma, '★', 'El fantasma de la sierra', 'Fotografiaste al puma.', ''],
      [
        !!SAVE.mudWin,
        '🛞',
        'Baqueano del barro',
        'Cruzaste el barrial de punta a punta sin empantanarte.',
        SAVE.mudWin > 1 ? 'Cruces: ' + SAVE.mudWin : ''
      ]
    ];
    lg.innerHTML = L.map(l =>
      l[0]
        ? `<div class="logro on"><b>${l[1]}</b><div><h5>${l[2]}</h5><p>${l[3]} ${l[4]}</p></div></div>`
        : `<div class="logro"><b>?</b><div><h5>Logro escondido</h5></div></div>`
    ).join('');
    $('#logH').textContent = 'Logros especiales (' + L.filter(l => l[0]).length + ' de ' + L.length + ')';
  }
  const hz = $('#hzList');
  const H0 = SAVE.hall;
  const q = t => encodeURIComponent(t);
  const lk = (href, t) => `<a href="${href}" target="_blank" rel="noopener">${t}</a>`;
  hz.innerHTML =
    maskCard() +
    microCard() +
    aleroCard() +
    (H0
      ? `<div class="card hz"><div class="ph">${H0.img ? `<img alt="Pinturas en la cueva" src="${H0.img}">` : '🔥'}</div><div><h3>Los primeros habitantes</h3>
  <p>Mucho antes de que llegaran los europeos, en lo que hoy es Uruguay vivieron pueblos cazadores, pescadores y recolectores. Hay rastros de personas de hace más de 10.000 años.</p>
  <p><b>Pinturas en la roca.</b> En Chamangá, en Flores, está el mayor conjunto de pinturas rupestres del país, hechas con pigmento rojo sobre piedras de granito. La mayoría son dibujos geométricos: líneas, círculos y figuras que todavía no sabemos leer del todo.</p>
  <p><b>Cerritos de indios.</b> En los bañados del este, desde hace unos 5.000 años, se construyeron montículos de tierra para vivir por encima del agua y enterrar a sus muertos.</p>
  <p><b>Zoolitos.</b> Esculturas de piedra con forma de animales, como aves y mamíferos, pulidas con mucho cuidado. Se cree que tenían un uso ceremonial.</p>
  <p><b>Cerámica.</b> Los pueblos del litoral hacían vasijas y modelaban cabezas de aves y otros animales en los bordes. En el norte, los guaraníes hacían cerámica pintada o con marcas de dedos.</p>
  <p>Cuando llegaron los europeos vivían aquí charrúas, minuanes, guenoas, chanás y guaraníes, entre otros pueblos.</p>
  <p class="note">Las pinturas de esta cueva son una invención del juego, inspiradas en el arte rupestre. Las de Chamangá son sobre todo geométricas.</p>
  <div class="links">${lk('https://commons.wikimedia.org/w/index.php?search=' + q('Chamangá') + '&title=Special:MediaSearch&type=image', 'Fotos: pinturas de Chamangá')}${lk('https://commons.wikimedia.org/w/index.php?search=' + q('zoolito') + '&title=Special:MediaSearch&type=image', 'Fotos: zoolitos')}${lk('https://commons.wikimedia.org/w/index.php?search=' + q('cerámica Goya-Malabrigo') + '&title=Special:MediaSearch&type=image', 'Fotos: cerámica')}${lk('https://es.wikipedia.org/w/index.php?search=' + q('Chamangá'), 'Leer: Chamangá')}${lk('https://es.wikipedia.org/w/index.php?search=' + q('Cerritos de indios'), 'Leer: cerritos de indios')}${lk('https://es.wikipedia.org/w/index.php?search=' + q('Charrúas'), 'Leer: charrúas')}${lk('https://www.youtube.com/results?search_query=' + q('Chamangá pinturas rupestres Uruguay'), 'Videos: Chamangá')}${lk('https://www.youtube.com/results?search_query=' + q('cerritos de indios Uruguay arqueología'), 'Videos: cerritos')}${lk('https://www.youtube.com/results?search_query=' + q('zoólitos sambaqui escultura'), 'Videos: zoolitos (sambaquis del sur de Brasil)')}</div></div></div>`
      : `<div class="card locked hz"><div class="ph">?</div><div><h3>Sin descubrir</h3><p>Algo muy antiguo espera en la oscuridad de una cueva.</p></div></div>`);
}
const MASK_SVG =
  '<svg viewBox="0 0 120 80" width="100%" height="100%"><defs><linearGradient id="hzB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e2b46a"/><stop offset=".5" stop-color="#8a5a24"/><stop offset="1" stop-color="#c08a40"/></linearGradient></defs><path d="M6 40Q4 22 20 22" fill="none" stroke="#3a2a1a" stroke-width="4"/><path d="M114 40Q116 22 100 22" fill="none" stroke="#3a2a1a" stroke-width="4"/><ellipse cx="60" cy="40" rx="44" ry="28" fill="#3d5a52" stroke="url(#hzB)" stroke-width="7"/><ellipse cx="60" cy="40" rx="40" ry="24" fill="#5f8a7c" opacity=".6"/><path d="M34 28q10-8 26-8" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="54" y="64" width="12" height="7" rx="2" fill="url(#hzB)"/></svg>';
function microCard() {
  if (!SAVE.micro)
    return `<div class="card locked hz"><div class="ph">?</div><div><h3>Sin descubrir</h3><p>Dicen que un viejo naturalista vivía en la tapera. Tal vez quedó algo suyo.</p></div></div>`;
  const f = SAVE.microFound || {},
    sm = SAVE.samples || {},
    q = t => encodeURIComponent(t),
    lk = (href, t) => `<a href="${href}" target="_blank" rel="noopener">${t}</a>`;
  return `<div class="card hz" data-id="hz-micro"><div class="ph" style="background:#e9dcbd"><svg viewBox="0 0 120 80" width="100%" height="100%"><rect x="30" y="66" width="60" height="8" rx="2" fill="#2a2a2a"/><path d="M52 66 48 40" stroke="#b08d3a" stroke-width="7" stroke-linecap="round"/><path d="M48 40 C 50 24, 62 18, 70 22" stroke="#b08d3a" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="66" y="14" width="10" height="24" rx="2" fill="#2a2a2a" transform="rotate(-20 71 26)"/><rect x="60" y="30" width="22" height="4" rx="1" fill="#2a2a2a" transform="rotate(-20 71 32)"/><rect x="44" y="52" width="30" height="3" rx="1" fill="#2a2a2a"/><circle cx="60" cy="58" r="4" fill="#7a9ab0"/></svg></div><div><h3>El microscopio del naturalista</h3>
  <p>En la tapera donde vivía el naturalista, sobre una mesa, estaba su microscopio de bronce. Con él se puede mirar lo que vive en una gota de agua o en un puñado de tierra.</p>
  <p><b>Los naturalistas.</b> Recorrían el campo anotando y dibujando plantas y animales. Uno de los primeros en Uruguay fue Dámaso Antonio Larrañaga, que a principios del siglo XIX describió muchas especies del país. Gracias a cuadernos como estos sabemos qué vivía en cada lugar.</p>
  <p><b>Lugares donde tomó muestras</b> (las tildes son las tuyas):</p><ul class="hzfish">${MSITES.map(st => `<li>${sm[st.id] ? '✓' : '·'} ${st.name}</li>`).join('')}</ul>
  <p><b>Identificaste ${Object.keys(f).length} de ${MICRO.length}.</b></p>
  <div class="links">${lk('https://es.wikipedia.org/w/index.php?search=' + q('Dámaso Antonio Larrañaga'), 'Leer: Larrañaga')}${lk('https://www.youtube.com/results?search_query=' + q('microorganismos agua de charco microscopio'), 'Videos: una gota de agua al microscopio')}</div></div></div>`;
}
function aleroCard() {
  if (!SAVE.alero)
    return `<div class="card locked hz"><div class="ph">?</div><div><h3>Sin descubrir</h3><p>Dicen que detrás del agua que cae hay algo escondido.</p></div></div>`;
  const q = t => encodeURIComponent(t),
    lk = (href, t) => `<a href="${href}" target="_blank" rel="noopener">${t}</a>`;
  return `<div class="card hz" data-id="hz-alero"><div class="ph" style="background:#2a221a">${SAVE.hzPics && SAVE.hzPics.alero ? `<img src="${SAVE.hzPics.alero}" alt="" style="width:100%;height:100%;object-fit:cover">` : ''}<svg viewBox="0 0 120 80" width="100%" height="100%"><path d="M30 70c-8-2-10-14-6-22 3-6 2-10 1-14h18c-1 4-2 8 1 14 4 8 2 20-6 22z" fill="#9a5a34"/><path d="M62 70c-6-2-8-11-5-17 2-4 2-7 1-10h14c-1 3-1 6 1 10 3 6 1 15-5 17z" fill="#b0703e"/><path d="M88 70c-9-2-12-16-7-25 3-6 2-10 1-14h20c-1 4-2 8 1 14 5 9 2 23-7 25z" fill="#8a4a2a"/><path d="M24 50l4 4 4-4 4 4 4-4M84 48l4 4 4-4 4 4 4-4" stroke="#2a160c" fill="none" stroke-width="1.5"/><g fill="#b04828" opacity=".8"><ellipse cx="60" cy="16" rx="4" ry="5"/><rect x="57" y="4" width="2" height="7"/><rect x="60" y="3" width="2" height="8"/><rect x="63" y="5" width="2" height="7"/></g></svg></div><div><h3>Detrás de la cascada</h3>
  <p>Escondido detrás del agua que cae hay un alero de piedra. Adentro hay vasijas de barro cocido decoradas con zigzags, dos campanas de cerámica, zoolitos de piedra con forma de paloma, pájaro, lobo marino y tiburón, un remo de canoa, huesos de lobo marino, una mandíbula y dientes de tiburón, astas de ciervo y, en la pared, pinturas de manos.</p>
  <p><b>La cerámica de los primeros habitantes.</b> En el este de Uruguay se encontraron muchos restos de vasijas hechas a mano con barro, algunas decoradas con marcas hechas con palitos o con la uña. Servían para cocinar, guardar agua y semillas.</p>
  <p><b>Las cerámicas chaná del oeste.</b> En el litoral del río Uruguay y el delta del Paraná, los pueblos chaná y otros de la cultura llamada Goya-Malabrigo modelaban vasijas con cabezas de aves y otros animales en los bordes, y unas piezas huecas con forma de campana, las “campanas”, cuyo uso todavía se discute.</p>
  <p><b>Los zoolitos.</b> Son esculturas de piedra pulida con forma de animales —aves como palomas, peces, tiburones, lobos marinos— que suelen tener una cavidad en el lomo. Se encontraron en la costa sur de Brasil, en los sambaquis, y también en Uruguay.</p>
  <p><b>Herramientas y restos.</b> En los antiguos campamentos de la costa se encontraron huesos de lobos marinos y peces, dientes de tiburón usados como herramientas o adornos y astas de ciervo usadas para trabajar la piedra. Los pueblos del litoral también navegaban los ríos en canoas de madera, movidas a remo.</p>
  <p class="note">En la realidad, las campanas son del litoral oeste y los zoolitos de la costa atlántica; en el juego los juntamos en este alero.</p>
  <div class="links">${lk('https://es.wikipedia.org/w/index.php?search=' + q('cerámica indígena Uruguay'), 'Leer: cerámica indígena')}${lk('https://es.wikipedia.org/w/index.php?search=' + q('Goya-Malabrigo'), 'Leer: Goya-Malabrigo')}${lk('https://es.wikipedia.org/w/index.php?search=' + q('chanás'), 'Leer: los chaná')}${lk('https://www.youtube.com/results?search_query=' + q('cerámica chaná campanas Goya-Malabrigo'), 'Videos: campanas y cerámica chaná')}${lk('https://www.youtube.com/results?search_query=' + q('zoólitos sambaqui escultura'), 'Videos: zoolitos')}${lk('https://www.youtube.com/results?search_query=' + q('cerámica indígena Uruguay arqueología'), 'Videos: cerámica indígena')}</div></div></div>`;
}
function hintTxt(h) {
  return (h || '').replace(/\{([a-z0-9]+)\|([^}]*)\}/g, (m, id, alt) => {
    const p = PLACES.find(q => q.id === id);
    if (p && SAVE.places.includes(id)) {
      let n = p.name;
      if (!/^(La|El|Los|Las) /.test(n))
        n = (/^(Laguna|Quebrada|Cueva|Casita)/.test(n) ? 'La ' : 'El ') + n.charAt(0).toLowerCase() + n.slice(1);
      return n.charAt(0).toLowerCase() + n.slice(1);
    }
    return alt;
  });
}
const BUILDG = {
  cangrejo: g => {
    const b = M(0xa8603a, 0.6),
      d = M(0x5a3020, 0.7);
    part(SPH, b, 0, 0.05, 0, 0.09, 0.04, 0.075, g);
    for (const sd of [-1, 1]) {
      for (let k = 0; k < 4; k++) {
        const l = part(CYL, d, sd * 0.11, 0.03, -0.03 + k * 0.035, 0.008, 0.1, 0.008, g);
        l.rotation.z = sd * 1.1;
      }
      const c = part(SPH, b, sd * 0.07, 0.06, -0.11, 0.035, 0.025, 0.05, g);
      part(SPH, M(0x111111), sd * 0.025, 0.09, -0.07, 0.008, 0.012, 0.008, g);
    }
  },
  abeja: g => {
    const np = M(0x9a9282, 0.95, {flatShading: true});
    part(CYL, M(0x5a4632, 0.9), 0, 0.8, 0, 0.03, 0.4, 0.03, g);
    part(SPH, np, 0, 0.25, 0, 0.5, 0.6, 0.5, g);
    for (let k = 0; k < 26; k++) {
      const a = k * 2.4,
        yy = -0.2 + (k % 9) * 0.11,
        rr = 0.5 * Math.sqrt(Math.max(0, 1 - ((yy - 0.25) / 0.6) ** 2));
      part(SPH, np, Math.cos(a) * rr, yy + 0.0, Math.sin(a) * rr, 0.12, 0.06, 0.12, g);
    }
    part(SPH, M(0x1a1612, 1), 0, -0.33, 0, 0.08, 0.03, 0.08, g);
    const w = M(0x111111, 0.5);
    for (let k = 0; k < 14; k++) {
      const a = k * 1.7;
      part(
        SPH,
        w,
        Math.cos(a) * (0.75 + (k % 3) * 0.2),
        0.1 + (k % 5) * 0.15,
        Math.sin(a) * (0.75 + (k % 3) * 0.2),
        0.03,
        0.03,
        0.03,
        g
      );
    }
  }
};
const BUILDF = {
  mojarra: g => {
    const s = new THREE.Group();
    g.add(s);
    for (let i = 0; i < 5; i++) {
      const f = fishMesh(0.22, 0xd2dade, 0xd9b65e, false, true);
      f.position.set(((i % 3) - 1) * 0.14, (i % 2) * 0.1, (Math.floor(i / 2) - 1) * 0.18);
      s.add(f);
    }
  },
  vieja: g => {
    g.add(viejaMesh());
  },
  bagre: g => {
    const f = fishMesh(0.6, 0x3b3b3a, 0x2b2b2b, false, true);
    f.children[0].scale.set(0.075, 0.082, 0.34);
    f.userData.tail.position.z = 0.31;
    f.children.forEach(c => {
      if (c.geometry && c.geometry.type === 'ConeGeometry' && c.position.y > 0.05) c.position.y = 0.08;
    });
    part(BOX, M(0x2b2b2b, 0.7, {side: THREE.DoubleSide}), 0, 0.075, 0.15, 0.006, 0.04, 0.2, f);
    bagreBarbels(f);
    g.add(f);
  },
  castaneta: g => {
    const bm = M(0x6f6a3e, 0.5),
      line = M(0x5fd0ff, 0.3, {emissive: 0x2a8fc0, emissiveIntensity: 0.6}),
      fin = M(0xc8552c, 0.7, {side: THREE.DoubleSide});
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
    part(SPH, M(0x111111), 0.035, 0.03, -0.12, 0.008, 0.008, 0.008, g);
    part(SPH, M(0x111111), -0.035, 0.03, -0.12, 0.008, 0.008, 0.008, g);
    castExtras(g);
  },
  anguila: g => {
    const pts = [];
    for (let i = 0; i < 14; i++) pts.push(new THREE.Vector3(Math.sin(i * 0.6) * 0.12, 0, i * 0.07 - 0.45));
    const tg = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.028, 6, false);
    g.add(new THREE.Mesh(tg, M(0x2e261c, 0.55)));
    part(SPH, M(0x2e261c, 0.55), pts[0].x, 0, pts[0].z, 0.03, 0.028, 0.04, g);
    part(SPH, M(0x2e261c, 0.55), pts[13].x, 0, pts[13].z, 0.022, 0.022, 0.03, g);
    for (let i = 0; i < 10; i++)
      part(SPH, M(0x1e1810), Math.sin(i * 0.8) * 0.1, 0.02, i * 0.09 - 0.4, 0.015, 0.008, 0.02, g);
    part(SPH, M(0x111111), 0.02, 0.02, -0.44, 0.007, 0.007, 0.007, g);
    part(SPH, M(0x111111), -0.02, 0.02, -0.44, 0.007, 0.007, 0.007, g);
  },
  tararira: g => {
    const f = tarariraMesh();
    f.userData.jaw.rotation.x = -0.18;
    g.add(f);
  },
  tachuela: g => {
    for (let i = 0; i < 4; i++) {
      const f = tachuelaMesh();
      f.position.set(((i % 2) - 0.5) * 0.18, 0, (Math.floor(i / 2) - 0.5) * 0.2);
      g.add(f);
    }
  },
  bagrecito: g => g.add(bagrecitoMesh()),
  cabeza: g => g.add(cabezaMesh()),
  dientudo: g => g.add(dientudoMesh()),
  mojarrita: g => {
    for (let i = 0; i < 5; i++) {
      const f = mojarritaMesh();
      f.position.set(((i % 3) - 1) * 0.1, (i % 2) * 0.06, (Math.floor(i / 2) - 1) * 0.12);
      g.add(f);
    }
  },
  madrecita: g => {
    for (let i = 0; i < 8; i++) {
      const f = madrecitaMesh();
      f.position.set(((i % 4) - 1.5) * 0.06, (i % 2) * 0.03, (Math.floor(i / 4) - 0.5) * 0.08);
      g.add(f);
    }
  },
  anual: g => {
    const m = anualMesh(true);
    m.position.set(-0.07, 0.03, 0);
    g.add(m);
    const h = anualMesh(false);
    h.position.set(0.07, -0.03, 0.04);
    g.add(h);
  }
};