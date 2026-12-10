let ac, mg;
export function tone(f, t = 0, d = 0.5, v = 0.06, ty = 'sine') {
  if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t;
  o.type = ty; o.frequency.value = f;
  g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v, s + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, s + d);
  o.connect(g); g.connect(mg); o.start(s); o.stop(s + d + 0.1);
}
function whoosh() {
  const n = ac.sampleRate * 1.8, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((Math.PI * i) / n);
  const s = ac.createBufferSource(); s.buffer = b;
  const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2;
  f.frequency.setValueAtTime(200, ac.currentTime); f.frequency.exponentialRampToValueAtTime(3200, ac.currentTime + 1.6);
  const g = ac.createGain(); g.gain.value = 0.22;
  s.connect(f); f.connect(g); g.connect(mg); s.start();
}
function pad() {
  [110, 164.81, 220, 277.18].forEach((f, i) => {
    const o = ac.createOscillator(), g = ac.createGain(), l = ac.createOscillator(), lg = ac.createGain(), fl = ac.createBiquadFilter();
    o.type = 'triangle'; o.frequency.value = f; g.gain.value = 0.0001; g.gain.linearRampToValueAtTime(0.028, ac.currentTime + 6 + i);
    l.frequency.value = 0.07 + i * 0.03; lg.gain.value = 0.012; l.connect(lg); lg.connect(g.gain);
    fl.type = 'lowpass'; fl.frequency.value = 700; o.connect(fl); fl.connect(g); g.connect(mg); o.start(); l.start();
  });
}
const PENT = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
function bells() {
  setTimeout(() => { if (ac.state === 'running') tone(PENT[(Math.random() * PENT.length) | 0], 0, 3.2, 0.035); bells(); }, 4500 + Math.random() * 5000);
}
export function startAudio() {
  if (ac) return;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    mg = ac.createGain(); mg.gain.value = 0.9; mg.connect(ac.destination);
    whoosh(); [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.5 + i * 0.2, 2.4, 0.11)); pad(); bells();
    document.addEventListener('visibilitychange', () => (document.hidden ? ac.suspend() : ac.resume()));
  } catch (e) { /* audio unavailable */ }
}
