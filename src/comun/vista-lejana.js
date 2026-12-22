// ===== VISTA LEJANA Y MAPA PINTADO =====
let fogSaveT = 0;
const zoomMax = () => (started && !SAVE.zoomOk ? 1.0 : 5.2);
function saveFog() {
  try {
    localStorage.setItem(curKey() + '_fog', fogC.toDataURL('image/png'));
  } catch (e) {}
}
function loadFog() {
  try {
    const d = localStorage.getItem(curKey() + '_fog');
    if (!d) return;
    const im = new Image();
    im.onload = () => {
      const g = fogC.getContext('2d');
      g.globalCompositeOperation = 'copy';
      g.drawImage(im, 0, 0, MM, MM);
      g.globalCompositeOperation = 'source-over';
    };
    im.src = d;
  } catch (e) {}
}
function mapPainted() {
  const d = fogC.getContext('2d').getImageData(0, 0, MM, MM).data;
  let c = 0,
    t = 0;
  for (let y = 20; y < MM - 20; y += 3)
    for (let x = 20; x < MM - 20; x += 3) {
      t++;
      if (d[(y * MM + x) * 4 + 3] < 128) c++;
    }
  return c / t;
}
function checkZoomUnlock() {
  if (SAVE.zoomOk || !started) return;
  if (SAVE.places.length >= PLACES.length || (SAVE.places.length >= 3 && mapPainted() >= 0.18)) {
    SAVE.zoomOk = true;
    save();
    chime();
    announce('Vista lejana', '🔭 Ya podés alejar la cámara de la camioneta: rueda del mouse o pellizcar');
  }
}