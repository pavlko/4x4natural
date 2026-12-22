// ===== PARA PROFUNDIZAR: en cada grupo de la Libreta de fauna (y en la Bitácora de buceo) un link a
// todas las especies de ese grupo observadas en Uruguay: eBird para las aves, iNaturalist para el resto
// (lugar 7259 = Uruguay, vista de especies). Se agregan después de cada renderBook(). =====
{
  const INAT = t =>
      'https://www.inaturalist.org/observations?place_id=7259&view=species&iconic_taxa=' + encodeURIComponent(t),
    MAS = {
      aves: ['Todas las aves de Uruguay, con fotos', 'https://ebird.org/region/UY/media', 'eBird'],
      mamiferos: ['Todos los mamíferos de Uruguay', INAT('Mammalia'), 'iNaturalist'],
      reptiles: ['Todos los reptiles de Uruguay', INAT('Reptilia'), 'iNaturalist'],
      anfibios: ['Todos los anfibios de Uruguay', INAT('Amphibia'), 'iNaturalist'],
      invertebrados: [
        'Insectos, arañas, caracoles y otros invertebrados de Uruguay',
        INAT('Insecta,Arachnida,Mollusca,Animalia'),
        'iNaturalist'
      ],
      peces: ['Todos los peces de Uruguay', INAT('Actinopterygii'), 'iNaturalist']
    },
    link = k => `<a href="${MAS[k][1]}" target="_blank" rel="noopener">${MAS[k][0]} (${MAS[k][2]})</a>`,
    poner = (el, k, cls) => {
      if (!el || el.querySelector('.masuy')) return;
      const d = document.createElement('div');
      d.className = 'links masuy' + (cls ? ' ' + cls : '');
      d.innerHTML = '🔎 ' + (Array.isArray(k) ? k.map(link).join('') : link(k));
      el.appendChild(d);
    };
  const decorar = () => {
    for (const k of Object.keys(GRPN)) {
      const box = document.getElementById('cards_' + k),
        bar = box && box.previousElementSibling;
      if (MAS[k] && bar && bar.classList.contains('secbar')) poner(bar, k);
    }
    const fp = document.getElementById('faunaP');
    if (fp && !fp.querySelector('.masuy')) {
      const h = document.createElement('p');
      h.className = 'ptip masuyT';
      h.textContent = 'Para seguir conociendo: todos los bichos que se observan en Uruguay.';
      fp.appendChild(h);
      poner(
        fp,
        Object.keys(GRPN).filter(k => MAS[k])
      );
    }
    poner(document.getElementById('agua'), 'peces');
  };
  const rb = renderBook;
  renderBook = function () {
    const r = rb.apply(this, arguments);
    try {
      decorar();
    } catch (e) {}
    return r;
  };
}
