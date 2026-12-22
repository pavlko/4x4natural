"""Corre pasos.json en una pantalla y guarda las tomas.  Uso: python correr.py pc|phone|land"""
import sys, json, pathlib
from playwright.sync_api import sync_playwright
from comun import V, ARGS, url, toma
k = sys.argv[1]
steps = json.load(open(pathlib.Path(__file__).resolve().parent / 'pasos.json'))
with sync_playwright() as p:
    b = p.chromium.launch(args=ARGS)
    ctx = b.new_context(service_workers='block', **V[k])
    pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.goto(url(), wait_until='commit'); pg.wait_for_timeout(9000)
    for i, st in enumerate(steps):
        kind, arg = st[0], st[1]; wait = st[2] if len(st) > 2 else 1500
        try:
            if kind == 'click': pg.evaluate('s=>document.querySelector(s).click()', arg)
            elif kind == 'js':
                r = pg.evaluate(arg)
                if r not in (None, 0, '', True, False) and not isinstance(r, dict): print('paso', i, r)
        except Exception as e: print('ERROR paso', i, st[:2], str(e)[:200])
        pg.wait_for_timeout(wait)
        if len(st) > 3: pg.screenshot(path=toma(k, st[3]))
    print(k, 'errores', errs[:3]); b.close()
