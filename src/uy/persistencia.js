// ===== PERSISTENCIA =====
const SAVE_KEY = (AULA ? 'aula_' : PRUEBA ? 'prueba_' : '') + 'natural4x4_v1',
  PROF_KEY = (AULA ? 'aula_' : PRUEBA ? 'prueba_' : '') + 'natural4x4_profiles';
let PROFS = null;
try {
  PROFS = JSON.parse(localStorage.getItem(PROF_KEY) || 'null');
} catch (e) {}
if (!PROFS || !PROFS.list || !PROFS.list.length) {
  PROFS = {current: 'p1', list: [{id: 'p1', name: ''}]};
  try {
    const old = localStorage.getItem(SAVE_KEY);
    if (old && !localStorage.getItem(SAVE_KEY + '_p1')) localStorage.setItem(SAVE_KEY + '_p1', old);
    localStorage.setItem(PROF_KEY, JSON.stringify(PROFS));
  } catch (e) {}
}
if (PROFS.list.length === 1 && PROFS.list[0].name === 'Jugador 1') PROFS.list[0].name = '';
const curKey = () => SAVE_KEY + '_' + PROFS.current;
function readSave() {
  let o = null;
  try {
    o = JSON.parse(localStorage.getItem(curKey()) || 'null');
  } catch (e) {}
  return o && o.found ? o : {found: {}, places: []};
}
let SAVE = readSave();