// ===== SONIDO =====
let AC = null,
  eng = null,
  engF = null,
  engG = null,
  rollG = null,
  rollF = null,
  muted = false;
function initAudio() {
  try {
    AC = new (window.AudioContext || window.webkitAudioContext)();
    eng = AC.createOscillator();
    eng.type = 'sine';
    const e2 = AC.createOscillator();
    e2.type = 'triangle';
    engF = AC.createBiquadFilter();
    engF.type = 'lowpass';
    engF.frequency.value = 1800;
    engG = AC.createGain();
    engG.gain.value = 0;
    const g2 = AC.createGain();
    g2.gain.value = 0.35;
    e2.connect(g2).connect(engF);
    eng.connect(engF).connect(engG).connect(AC.destination);
    eng.start();
    e2.start();
    eng.e2 = e2;
    const ns = AC.createBufferSource();
    ns.buffer = nzBuf();
    ns.loop = true;
    rollF = AC.createBiquadFilter();
    rollF.type = 'bandpass';
    rollF.frequency.value = 350;
    rollF.Q.value = 0.7;
    rollG = AC.createGain();
    rollG.gain.value = 0;
    ns.connect(rollF).connect(rollG).connect(AC.destination);
    ns.start();
  } catch (e) {
    AC = null;
  }
}
function toggleMute() {
  muted = !muted;
  $('#bSnd').firstChild.textContent = muted ? '🔇' : '🔊';
  try {
    localStorage.setItem('sg_mute', muted ? '1' : '');
  } catch (e) {}
}
try {
  if (localStorage.getItem('sg_mute') === '1') {
    muted = true;
    $('#bSnd').firstChild.textContent = '🔇';
  }
} catch (e) {}
function shutterSound() {
  if (!AC || muted) return;
  const len = AC.sampleRate * 0.09,
    buf = AC.createBuffer(1, len, AC.sampleRate),
    d = buf.getChannelData(0);
  for (let i = 0; i < len; i++)
    d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3) * (i < len * 0.3 || i > len * 0.55 ? 1 : 0.2);
  const s = AC.createBufferSource();
  s.buffer = buf;
  const g = AC.createGain();
  g.gain.value = 0.35;
  s.connect(g).connect(AC.destination);
  s.start();
}
function chime() {
  if (!AC || muted) return;
  [523, 659, 784].forEach((f, i) => {
    const o = AC.createOscillator(),
      g = AC.createGain();
    o.type = 'triangle';
    o.frequency.value = f;
    g.gain.setValueAtTime(0, AC.currentTime + i * 0.09);
    g.gain.linearRampToValueAtTime(0.12, AC.currentTime + i * 0.09 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, AC.currentTime + i * 0.09 + 0.6);
    o.connect(g).connect(AC.destination);
    o.start(AC.currentTime + i * 0.09);
    o.stop(AC.currentTime + i * 0.09 + 0.7);
  });
}
