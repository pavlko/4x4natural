// ===== ESTADÍSTICAS ANÓNIMAS (GoatCounter, sin cookies ni datos personales; solo en la versión publicada) =====
const GC_URL = 'https://safarigaucho.goatcounter.com/count';
const GC_ON = /github\.io$/.test(location.hostname);
function gcSend(path, title, ev) {
  if (!GC_ON) return;
  if (AULA || PRUEBA) {
    const pf = AULA ? 'aula' : 'prueba';
    path = '/' + pf + (path === '/' ? '/' : path);
    title = (AULA ? 'Aula · ' : 'Prueba · ') + (title || path);
  }
  try {
    const q =
      '?p=' +
      encodeURIComponent(path) +
      '&t=' +
      encodeURIComponent(title || path) +
      (ev ? '&e=true' : '') +
      '&s=' +
      encodeURIComponent(screen.width + ',' + screen.height + ',' + (window.devicePixelRatio || 1)) +
      '&r=' +
      encodeURIComponent(ev ? '' : document.referrer || '') +
      '&rnd=' +
      Math.random().toString(36).slice(2);
    const im = new Image();
    im.src = GC_URL + q;
  } catch (e) {}
}
function track(name, title) {
  gcSend('/e/' + name, title || name, true);
}
const TRK_ONCE = {};
function trackOnce(name, title) {
  if (TRK_ONCE[name]) return;
  TRK_ONCE[name] = 1;
  track(name, title);
}
setTimeout(() => {
  const app = (matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  gcSend(app ? '/app' : '/', app ? 'Abierto como app' : 'Abierto en el navegador', false);
}, 1500);
addEventListener('appinstalled', () => track('instalada', 'App instalada'));
addEventListener('error', () => trackOnce('error', 'Error del juego'));
{
  let mins = 0;
  setInterval(() => {
    if (started && !document.hidden) {
      mins++;
      if ([5, 15, 30, 60, 120].includes(mins)) track('tiempo/' + mins + 'min', 'Jugó ' + mins + ' minutos');
    }
  }, 60000);
}
function trkDiff() {
  if (!GC_ON || !SAVE) return;
  if (SAVE.dev) {
    window._trkP = null;
    return;
  }
  const P = window._trkP || (window._trkP = null);
  const cur = {
    f: Object.keys(SAVE.found || {}),
    p: (SAVE.places || []).slice(),
    fi: Object.keys(SAVE.fish || {}),
    m: Object.keys(SAVE.samples || {}),
    fl: {
      mask: !!SAVE.mask,
      micro: !!SAVE.micro,
      alero: !!SAVE.alero,
      hall: !!SAVE.hall,
      nest: !!SAVE.nest,
      race: !!SAVE.raceWins,
      barro: !!SAVE.mudWin,
      puma: !!(SAVE.found || {}).puma
    }
  };
  if (!P) {
    window._trkP = cur;
    return;
  }
  const nw = (a, b) => a.filter(x => !b.includes(x));
  nw(cur.f, P.f).forEach(id => {
    track('foto/' + id, 'Foto: ' + ((SPECIES.find(q => q.id === id) || {}).name || id));
    const n = cur.f.length;
    if (n % 5 === 0) track('bichos/' + n, n + ' bichos');
  });
  nw(cur.p, P.p).forEach(id => track('lugar/' + id, 'Lugar: ' + ((PLACES.find(q => q.id === id) || {}).name || id)));
  nw(cur.fi, P.fi).forEach(id => track('pez/' + id, 'Pez: ' + ((FISH.find(q => q.id === id) || {}).name || id)));
  nw(cur.m, P.m).forEach(id => track('muestra/' + id, 'Muestra: ' + id));
  const HN = {
    mask: 'Hallazgo: máscara',
    micro: 'Hallazgo: microscopio',
    alero: 'Hallazgo: alero',
    hall: 'Hallazgo: cueva',
    nest: 'Logro: nido del tero',
    race: 'Logro: carrera del ñandú',
    barro: 'Logro: baqueano del barro',
    puma: 'Logro: puma'
  };
  for (const k in cur.fl)
    if (cur.fl[k] && !P.fl[k])
      track((k === 'mask' || k === 'micro' || k === 'alero' || k === 'hall' ? 'hallazgo/' : 'logro/') + k, HN[k]);
  window._trkP = cur;
}
function save() {
  try {
    trkDiff();
  } catch (e) {}
  try {
    refreshTally();
  } catch (e) {}
  try {
    if (typeof updateBed === 'function') {
      const k = [SAVE.mask, SAVE.micro, SAVE.alero, SAVE.hall].map(Boolean).join() + '|' + SAVE.openNb;
      if (k !== window._bedK) {
        window._bedK = k;
        updateBed();
      }
    }
  } catch (e) {}
  clearTimeout(medalT);
  medalT = setTimeout(() => {
    try {
      checkMedals();
    } catch (e) {}
  }, 400);
  try {
    localStorage.setItem(curKey(), JSON.stringify(SAVE));
  } catch (e) {}
  checkTele();
}
function teleUnlocked() {
  const pics = SAVE.placePics || {};
  return GOAL.every(s => SAVE.found[s.id]) && PLACES.every(p => p.id in pics);
}
function teleProgress() {
  const pics = SAVE.placePics || {};
  return GOAL.filter(s => SAVE.found[s.id]).length + PLACES.filter(p => p.id in pics).length;
}
function checkTele() {
  if (!SAVE.teleOk && teleUnlocked()) {
    SAVE.teleOk = true;
    try {
      localStorage.setItem(curKey(), JSON.stringify(SAVE));
    } catch (e) {}
    setTimeout(() => {
      chime();
      toast('¡Desbloqueaste el teletransporte! Abrí el mapa y tocá un lugar.', 'place');
    }, 1800);
  }
}
