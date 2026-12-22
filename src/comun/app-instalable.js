// ===== APP INSTALABLE =====
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  let R = null;
  const reg = () =>
    navigator.serviceWorker
      .register('sw.js', {updateViaCache: 'none'})
      .then(r => {
        R = r;
      })
      .catch(() => {});
  if (document.readyState === 'complete') reg();
  else window.addEventListener('load', reg);
  const cur = () => {
    const e = document.querySelector('[data-ver]');
    return e ? e.textContent.trim() : '';
  };
  const check = () => {
    if (R) R.update().catch(() => {});
    fetch('version.json?t=' + Date.now(), {cache: 'no-store'})
      .then(r => r.json())
      .then(j => {
        if (j && j.v && j.v !== cur() && !document.getElementById('upd')) {
          const b = document.createElement('button');
          b.id = 'upd';
          b.textContent = '✨ Hay una versión nueva (' + j.v + '). Tocá para actualizar';
          b.style.cssText =
            'position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);transform:translateX(-50%);z-index:60;background:#D9B65E;color:#1f160e;border:0;border-radius:22px;padding:10px 18px;font-size:16px;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.4)';
          b.onclick = () => location.reload();
          document.body.appendChild(b);
        }
      })
      .catch(() => {});
  };
  window.addEventListener('load', () => setTimeout(check, 4000));
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') check();
  });
  setInterval(check, 20 * 60 * 1000);
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (reloaded) return;
    reloaded = true;
    if (!(typeof started !== 'undefined' && started)) location.reload();
  });
}
{
  const standalone =
    matchMedia('(display-mode: standalone)').matches ||
    matchMedia('(display-mode: fullscreen)').matches ||
    navigator.standalone;
  let deferred = null;
  const btn = $('#installBtn');
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferred = e;
    if (!standalone) btn.hidden = false;
  });
  btn.onclick = async () => {
    if (!deferred) return;
    deferred.prompt();
    try {
      await deferred.userChoice;
    } catch (e) {}
    deferred = null;
    btn.hidden = true;
  };
  window.addEventListener('appinstalled', () => {
    btn.hidden = true;
  });
  const ios =
    /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ios && !standalone) $('#iosHint').hidden = false;
}
