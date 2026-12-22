// ===== FICHA GRANDE: tocar un bicho ya descubierto en los cuadernos (fauna, buceo, microscopio) lo
// muestra en grande, con las fotos reales elegidas para esa especie (fotos-reales.json, que se arma con
// herramientas/fotos-reales.html). Las fotos reales necesitan internet; sin conexión se avisa. =====
{
  const caja = document.createElement('div');
  caja.id = 'fichaG';
  caja.innerHTML =
    '<div class="fgIn" role="dialog" aria-modal="true"><button class="fgX" type="button" aria-label="Cerrar">✕</button><div class="fgC"></div></div>';
  document.body.appendChild(caja);
  const esc = t =>
      String(t || '').replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]),
    cerrar = () => caja.classList.remove('show'),
    // la atribución viene en inglés desde iNaturalist
    autor = t =>
      String(t || '')
        .replace(/some rights reserved/i, 'algunos derechos reservados')
        .replace(/all rights reserved/i, 'todos los derechos reservados')
        .replace(/no rights reserved/i, 'sin derechos reservados')
        .replace(/,?\s*uploaded by .*$/i, ''),
    reales = id => ((typeof FOTOS_REALES !== 'undefined' && FOTOS_REALES.fotos) || {})[id] || [],
    ids = () =>
      new Set(
        []
          .concat(SPECIES, typeof FISH !== 'undefined' ? FISH : [], typeof MICRO !== 'undefined' ? MICRO : [])
          .map(x => x.id)
      );
  caja.addEventListener('click', e => {
    if (e.target === caja || e.target.closest('.fgX')) cerrar();
  });
  addEventListener(
    'keydown',
    e => {
      if (e.key === 'Escape' && caja.classList.contains('show')) {
        cerrar();
        e.stopPropagation();
        e.preventDefault();
      }
    },
    true
  );
  window.abrirFicha = card => {
    const c = caja.querySelector('.fgC'),
      cl = card.cloneNode(true);
    cl.classList.add('fgCard');
    cl.querySelectorAll('.shr,.vote').forEach(x => x.remove());
    // los dibujos del microscopio están en un canvas: se copian
    const ori = card.querySelectorAll('canvas');
    cl.querySelectorAll('canvas').forEach((cv, i) => {
      try {
        cv.getContext('2d').drawImage(ori[i], 0, 0);
      } catch (e) {}
    });
    c.innerHTML = '';
    c.appendChild(cl);
    const R = reales(card.dataset.id);
    if (R.length) {
      const s = document.createElement('div');
      s.className = 'fgReal';
      s.innerHTML =
        '<h4>📷 Fotos reales</h4><div class="fgGrid n' +
        Math.min(R.length, 4) +
        '">' +
        R.map(
          p =>
            `<figure><img src="${esc(p.url)}" alt="Foto real" loading="lazy"><figcaption>${esc(autor(p.attr))} · <a href="${
              p.obs
                ? 'https://www.inaturalist.org/observations/' + encodeURIComponent(p.obs)
                : 'https://www.inaturalist.org/photos/' + encodeURIComponent(p.photo)
            }" target="_blank" rel="noopener">iNaturalist</a></figcaption></figure>`
        ).join('') +
        '</div><p class="fgOff" hidden>Las fotos reales se ven cuando hay internet.</p>';
      c.appendChild(s);
      let malas = 0;
      s.querySelectorAll('img').forEach(
        im =>
          (im.onerror = () => {
            im.parentNode.remove();
            if (++malas === R.length) s.querySelector('.fgOff').hidden = false;
          })
      );
    }
    caja.classList.add('show');
    caja.querySelector('.fgIn').scrollTop = 0;
  };
  document.addEventListener('click', e => {
    const card = e.target.closest('#book .card[data-id]:not(.locked)');
    if (!card || caja.contains(card) || e.target.closest('a,button,input,.shr,.vote')) return;
    if (!card.closest('[id^="cards_"],#agua,#microPage') || !ids().has(card.dataset.id)) return;
    abrirFicha(card);
  });
}
