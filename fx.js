const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const c = document.body.appendChild(document.createElement('canvas')), x = c.getContext('2d');
c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:5';
const style = document.head.appendChild(document.createElement('style'));
style.textContent = '.shake{animation:sh .4s 2}@keyframes sh{25%{translate:-10px}75%{translate:10px}}#lens{transition:transform .15s}#snd{position:fixed;top:8px;right:8px;z-index:6}';
const level = () => ($('dots').textContent.match(/●/g) || [1]).length;
let ac, out, air, wind = 0, flash = 0, px = 0, py = 0, bits = [], muted = false;

function tone(f, dur, vol, type = 'sine') {
  if (!ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
  o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + dur * .2); g.gain.exponentialRampToValueAtTime(.001, t + dur);
  o.connect(g).connect(out); o.start(t); o.stop(t + dur);
}
function noise(freq, vol, loop) {
  const b = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
  s.buffer = b; s.loop = loop; f.type = 'bandpass'; f.frequency.value = freq; g.gain.value = vol;
  s.connect(f).connect(g).connect(out); s.start(); if (!loop) s.stop(ac.currentTime + .15);
  return { f, g };
}
let peal, rolling;
function thunder() {
  if (!peal || rolling || level() !== 3) return;
  const s = ac.createBufferSource(), g = ac.createGain();
  s.buffer = peal; g.gain.value = 2;
  s.connect(g).connect(out); s.start();
  rolling = { s, g }; s.onended = () => rolling = null;
}
function music() {
  if (ac) return;
  ac = new AudioContext(); out = ac.createGain(); out.connect(ac.destination);
  air = noise(500, .03, true);
  fetch('assets/thunder.mp3').then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b)).then(b => peal = b).catch(() => {});
  const chords = [[220,277,330],[196,247,294],[175,220,262],[196,247,330]];
  let beat = 0;
  setInterval(() => {
    if (window.songMode) { air.g.gain.value = .008; return; }
    if (ac.state !== 'running') return;
    const k = level(), ch = chords[(beat >> 3) % 4];
    if (beat % 8 === 0) ch.forEach(f => tone(f / 2, 4.5, .05, 'triangle'));
    if (Math.random() < .55) tone(ch[Math.random() * 3 | 0] * (k === 5 ? 1 : 2), 1.2, .045);
    air.f.frequency.value = [400, 900, 2500, 350, 250][k-1];
    air.g.gain.value = [.01, .025, .09, .05, .012][k-1];
    beat++;
  }, 500);
}
const snd = document.body.appendChild(document.createElement('button'));
snd.id = 'snd'; snd.textContent = 'Sound on';
snd.onclick = () => { music(); muted = !muted; out.gain.value = muted ? 0 : 1; snd.textContent = muted ? 'Sound off' : 'Sound on'; };
addEventListener('pointerdown', e => { if (e.target !== snd) { music(); ac.resume(); } });

document.addEventListener('visibilitychange', () => { if (ac) document.hidden ? ac.suspend() : ac.resume(); });
function burst(px, py, n, colors) {
  for (let i = 0; i < n; i++) bits.push({ x:px, y:py, vx:Math.random()*8-4, vy:Math.random()*-7, life:60, c:colors[i % colors.length] });
}
addEventListener('pointermove', e => {
  wind = Math.max(-6, Math.min(6, wind + e.movementX * .02));
  px = e.clientX / innerWidth - .5; py = e.clientY / innerHeight - .5;
  if (!calm) $('lens').style.transform = `perspective(900px) rotateY(${px*10}deg) rotateX(${-py*8}deg)`;
  if (e.buttons && $('lens').contains(e.target)) {
    burst(e.clientX, e.clientY, 2, ['#fff', '#bfeaff']);
    if (ac && Math.random() < .15) noise(3000, .08, false);
  }
});
addEventListener('click', e => { if (e.target.closest('#tools button')) { tone(520, .2, .12, 'square'); burst(e.clientX, e.clientY, 10, ['#ffc43d', '#fff']); } });
new MutationObserver(() => {
  const m = $('msg').textContent;
  if (m.includes('Your moves:')) { $('lens').classList.add('shake'); tone(90, .7, .3, 'sawtooth'); setTimeout(() => $('lens').classList.remove('shake'), 900); }
  if (m.startsWith('Clear.')) { [523,659,784,1047].forEach((f, i) => setTimeout(() => tone(f, .6, .15), i*110)); burst(innerWidth/2, innerHeight/2, 120, ['#ffc43d','#e4572e','#6ec6ff','#fff']); }
}).observe($('msg'), { childList:true });

(function frame() {
  requestAnimationFrame(frame);
  c.width = innerWidth; c.height = innerHeight; wind *= .97;
  const k = level();
  if (!calm && (k === 3 || k === 4)) for (let i = 0; i < 50; i++) {
    const t = performance.now(), y = (i*97 + t * (k === 3 ? .9 : .08)) % c.height;
    const sx = (((i*173 + wind * t * .02) % c.width) + c.width) % c.width;
    x.fillStyle = '#ffffff88';
    if (k === 3) x.fillRect(sx, y, 1.5, 22); else { x.beginPath(); x.arc(sx, y, 2 + i % 3, 0, 7); x.fill(); }
  }
  if (!calm && k === 3 && Math.random() < .002) { flash = .6; if (ac) setTimeout(thunder, 500); }
  if (rolling && k !== 3) { rolling.g.gain.setTargetAtTime(0, ac.currentTime, .3); rolling.s.stop(ac.currentTime + 1); rolling = null; }
  if (flash > .02) { x.fillStyle = `rgba(255,255,255,${flash})`; x.fillRect(0, 0, c.width, c.height); flash *= .85; }
  bits = bits.filter(b => b.life-- > 0);
  for (const b of bits) { b.x += b.vx; b.y += b.vy; b.vy += .25; x.fillStyle = b.c; x.fillRect(b.x, b.y, 5, 5); }
})();
