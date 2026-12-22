// ===== NOVEDADES =====
const CHANGELOG_URL = 'https://github.com/pavlko/4x4natural/blob/main/CAMBIOS.md';
function openChangelog() {
  track('novedades', 'Vio las novedades');
  window.open(CHANGELOG_URL, '_blank', 'noopener');
}
setTimeout(() => {
  document.querySelectorAll('.ver[data-ver]').forEach(e => {
    e.style.cursor = 'pointer';
    e.title = 'Ver novedades';
    e.addEventListener('click', ev => {
      ev.stopPropagation();
      openChangelog();
    });
  });
  const cv = (document.querySelector('[data-ver]') || {}).textContent || '';
  let last = null;
  try {
    last = localStorage.getItem('sg_lastver');
    localStorage.setItem('sg_lastver', cv);
  } catch (e) {}
  if (last && last !== cv && !AULA) {
    const b = document.createElement('div');
    b.id = 'novBan';
    b.innerHTML = '✨ Actualizado a <b>' + cv + '</b> <button type="button">Ver novedades</button><span>✕</span>';
    document.body.appendChild(b);
    b.querySelector('button').onclick = () => {
      openChangelog();
      b.remove();
    };
    b.querySelector('span').onclick = () => b.remove();
    setTimeout(() => b.remove(), 15000);
  }
  new MutationObserver(() => {
    const u = document.getElementById('upd');
    if (u && !document.getElementById('updNov')) {
      const l = document.createElement('button');
      l.id = 'updNov';
      l.type = 'button';
      l.textContent = '¿Qué hay de nuevo?';
      l.onclick = openChangelog;
      document.body.appendChild(l);
    }
  }).observe(document.body, {childList: true});
}, 800);