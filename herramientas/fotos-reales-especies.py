"""Regenera fotos-reales-especies.js (la lista de especies de herramientas/fotos-reales.html) desde el juego armado.
Uso (desde la raíz, con el juego armado): python herramientas/fotos-reales-especies.py
Necesita playwright (pip install playwright && playwright install chromium). Abre sierra (index.html) y uy
(prueba/index.html), lee galItems() y junta bichos, peces, microorganismos y plantas, con las líneas en que están.
THREE (opcional): ruta a un three.min.js r128 local si no hay internet."""
import asyncio, json, os, pathlib
from playwright.async_api import async_playwright
RAIZ = pathlib.Path(__file__).resolve().parent.parent
MQ = {'hidra': 'Hydra vulgaris', 'copepodo': 'Copepoda', 'ameba': 'Amoeba proteus'}  # como en la Galería
def copia(p):
    h = p.read_text(encoding='utf-8')
    if os.environ.get('THREE'):
        h = h.replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', pathlib.Path(os.environ['THREE']).resolve().as_uri())
    q = p.with_name('_prueba_recorrido.html'); q.write_text(h, encoding='utf-8'); return q.as_uri()
async def main():
    out = {}
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        for lin, f in [('sierra', RAIZ / 'index.html'), ('uy', RAIZ / 'prueba' / 'index.html')]:
            pg = await b.new_page(); await pg.goto(copia(f)); await pg.wait_for_timeout(6000)
            L = await pg.evaluate("galItems().filter(it=>!it.art&&!it.unk&&!it.commons&&'bfmp'.includes(it.k)).map(it=>({k:it.k,id:it.id,name:it.name,sci:it.sci||'',q:it.q||'',grp:it.grp||''}))")
            for x in L:
                e = out.setdefault(x['id'], {'id': x['id'], 'k': x['k'], 'nombre': x['name'], 'sci': x['sci'], 'q': MQ.get(x['id'], x['q']), 'grupo': x['grp'], 'lineas': []})
                e['lineas'].append(lin)
            await pg.close()
        await b.close()
    js = ('// Generado desde los datos del juego (sierra y uy) con herramientas/fotos-reales-especies.py.\n'
          '// k: b bicho, f pez, m microorganismo, p planta.\nconst ESPECIES = ' + json.dumps(list(out.values()), ensure_ascii=False) + ';\n')
    (RAIZ / 'herramientas' / 'fotos-reales-especies.js').write_text(js, encoding='utf-8')
    print(len(out), 'especies')
asyncio.run(main())
