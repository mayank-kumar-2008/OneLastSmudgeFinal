const $ = id => document.getElementById(id);
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const el = (tag, css, parent) => { const e = parent.appendChild(document.createElement(tag)); e.style.cssText = css; return e; };
const P = { k:'#1a1026', b:'#3552b8', l:'#7fa4ff', w:'#fff4dc', a:'#ffc43d', c:'#c9773a', p:'#8b6fc0', s:'#f0b98d', g:'#b8b4c8' };
function sprite(rows) {
  const c = document.createElement('canvas'); c.width = c.height = rows.length;
  const x = c.getContext('2d');
  rows.forEach((r, j) => [...r].forEach((ch, i) => { if (P[ch]) { x.fillStyle = P[ch]; x.fillRect(i, j, 1, 1); } }));
  return c;
}
const art = s => sprite(s.split('/'));
const ICON = {
  swipe: art('........../...kkkk.../..kllllk../.klbbbblk./klbbbbbblk/kbbblbbbbk/.kbbblbbk./..kbbbbk../...kkkk.../..........'),
  circle: art('...aaaa.../.aa....aaa/.a......aa/a...bb..../a..bllb..a/a..bllb..a/....bb...a/aa......a./aaa....aa./...aaaa...'),
  shirt: art('........../.kkk..kkk./kwwwkkwwwk/kwwwwwwwwk/kkkwwwwkkk/..kwwwwk../..kwwwwk../..kwwwwk../..kkkkkk../..........'),
  fold: art('........../........../...kkkk.../.kklllkkk./kbbbbbbbbk/kkkkkkkkkk/kbbbbbbbbk/kkkkkkkkkk/........../..........'),
  water: art('....kk..../....kk..../...kllk.../..kllllk../.klwllllk./.kwlllllk./.klllllbk./..klllbk../...kkkk.../..........'),
  wait: art('.cccccccc./..kwwwwk../..kaaaak../...kaak.../....kk..../....kk..../...kwak.../..kwaawk../..kaaaak../.cccccccc.'),
  soap: art('...kkk..../....k...../..kkkkk.../..kwwwk.../.kwwwwwk../.kwpppwk../.kwpppwk../.kwwwwwk../.kwwwwwk../..kkkkk...'),
  flip: art('...aaaa.../..a....a../.a......a./aaa.....a./.a......../........a./.a.....aaa/.a......a./..a....a../...aaaa...'),
  frame: art('........../........../.ccc..ccc./cwwwccwwwc/cwwwc.cwwc/cwwwc.cwwc/.ccc...cc./....l...../..l...l.l./..........'),
  tilt: art('........a./.......aa./......a.a./.ccc....../cwwwc...../cwwwcccc../.ccc.cwwwc/.....cwwwc/.a....ccc./.aaa......')
};
const IDS = { Swipe:'swipe', Circle:'circle', Shirt:'shirt', 'Fold cloth':'fold', Rinse:'water', Wait:'wait', Soap:'soap', Flip:'flip', 'Wash frame':'frame', Tilt:'tilt' };
const TIPS = { swipe:'Wipe straight across', circle:'Wipe in loops', shirt:'Use your shirt', fold:'Turn to a new cloth face', water:'Rinse this side', wait:'Give it a moment', soap:'Soap this side', flip:'Turn the glasses round', frame:'Wash the frame', tilt:'Move the glare' };
const face = art('....gggg..../..gggggggg../.ggssssssgg./.gssssssssg./.skkkskkks../.skwkkkwks../..ssssssss../..gggssggg../...gggggg.../..cwwggwwc../.ccwwwwwwcc./.ccwwaawwcc.');

document.head.insertAdjacentHTML('beforeend', `<link href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;700&display=swap" rel="stylesheet"><style>
body{font:18px/1.4 'Pixelify Sans',monospace;color:#fff1d6;background:#150f24}
main{max-width:720px}
h1{font-size:clamp(1.6rem,7vw,3rem);margin:44px 0 6px}
#msg,#narr{margin:6px 0;min-height:0}
#title{margin:2px}
#lens{width:min(100%,64vh);margin-inline:auto!important}
@media(max-width:600px){#tools button{width:64px;font-size:12px}#tools img{width:28px;height:28px}}
h1{font-family:'Pixelify Sans',monospace;color:#ffdfae;rotate:none;text-shadow:4px 4px 0 #150f24;text-transform:uppercase}
.card,button,input{font-family:inherit;border:4px solid #c9773a;border-radius:4px;background:#241a38;color:#fff1d6;box-shadow:0 0 0 4px #150f24}
#lens{margin:14px 0;filter:drop-shadow(6px 8px 0 #0009)}
#tools{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:10px 0}
#tools button{width:92px;margin:0;padding:6px 2px;font-size:15px}
#tools img{display:block;width:40px;height:40px;margin:auto;image-rendering:pixelated}
#tools button:hover,#tools button:focus-visible{scale:1.1;border-color:#ffc43d;box-shadow:0 0 14px #ffc43d}
#tools button:hover img{animation:bob .5s steps(2) infinite}
button:disabled{opacity:.45}
@keyframes bob{50%{translate:0 -4px}}
.main{background:#ffc43d;color:#2b1608;font-weight:700}
#narr{display:flex;gap:12px;align-items:center;text-align:left;font-style:normal}
#narr::before{content:'';flex:none;width:64px;height:64px;background:url(${face.toDataURL()}) 0 0/cover;image-rendering:pixelated}
*{box-sizing:border-box}body{overflow-x:hidden}
main{width:100%;max-width:640px;padding:48px 8px 8px}
.card{max-width:100%;padding:4px 8px;margin:6px 0}#juke input{max-width:100%}
#home,#snd{position:fixed;top:8px;z-index:6;font-size:14px;padding:4px 10px;margin:0}#home{left:8px;display:none}#snd{right:8px}
.playing #home{display:block}.playing h1,.playing #juke,.playing #how,.playing #dots+br{display:none}
.playing main{font-size:15px}
.playing #lens{width:min(100%,66dvh);margin:6px auto!important}
.playing #narr::before{width:36px;height:36px}
.playing #tools{gap:6px;margin:6px 0}
.playing #tools button{width:clamp(56px,17vw,72px);font-size:12px;line-height:1.1;padding:3px 0}
.playing #tools img{width:26px;height:26px}
#act button,#act input{font-size:15px;padding:4px 10px;margin:3px}
#log{font-size:12px;margin:4px}
</style>`);

function decorate() {
  for (const b of $('tools').querySelectorAll('button')) {
    const id = IDS[b.textContent];
    if (!id || b.querySelector('img')) continue;
    const i = new Image(); i.src = ICON[id].toDataURL(); i.alt = ''; b.prepend(i); b.title = TIPS[id];
  }
}
new MutationObserver(decorate).observe($('tools'), { childList:true }); decorate();

// pixel backgrounds; an image at assets/bg1.jpg ... bg5.jpg replaces the drawn scene
const bg = el('canvas', 'position:fixed;inset:0;width:100%;height:100%;object-fit:cover;image-rendering:pixelated;z-index:-1', document.body);
bg.width = 960; bg.height = 540; const B = bg.getContext('2d'); B.scale(4, 4); B.imageSmoothingEnabled = false;
const photos = [1,2,3,4,5].map(k => { const i = new Image(); i.src = `assets/bg${k}.jpg`; return i; });
const SKY = [['#3b2f6b','#e8806a','#ffd66b'],['#0f3b3a','#1f7a5a','#a8d86a'],['#14204a','#27508a','#5a6fb0'],['#242a5c','#4a5296','#a98ab8'],['#0c0a26','#1c1a4a','#34327a']];
const box = (c, x, y, w, h) => { B.fillStyle = c; B.fillRect(x|0, y|0, w, h); };
function scene(k, t) {
  const im = photos[k];
  if (im.naturalWidth) {
    const z = Math.max(240 / im.naturalWidth, 135 / im.naturalHeight), w = im.naturalWidth * z, h = im.naturalHeight * z;
    B.drawImage(im, (240 - w) / 2, (135 - h) / 2, w, h);
    box('rgba(15,8,30,.25)', 0, 0, 240, 135);
  } else {
  SKY[k].forEach((c, i) => box(c, 0, i*30, 240, 135));
  if (k === 0 || k === 4) { B.fillStyle = k ? '#ffe2a0' : '#fff3a8'; B.beginPath(); B.arc(k ? 120 : 190, k ? 34 : 62, k ? 20 : 11, 0, 7); B.fill(); }
  if (k === 0 || k === 3) for (let x = 0; x < 240; x += 3) { const h = 22 + Math.abs((x % 80) - 40) * .8; box(k ? '#6f86d6' : '#4f7a55', x, 100 - h, 3, h); }
  if (k === 1) for (let i = 0; i < 14; i++) { box('#0a2628', i*19 + 4, 20, 6 + i%3, 100); box(i%2 ? '#1d6b4c' : '#2f8f55', i*19 - 8, (i%4)*6, 30, 26); }
  box(['#2f5a32','#12503f','#101a3a','#dfe6ff','#14223f'][k], 0, 100, 240, 35);
  if (k !== 1) for (let i = 0; i < 6; i++) {
    const x = i*42 + 4, h = k === 2 ? 40 + (i*17) % 35 : 18 + (i*7) % 12;
    box(k === 2 ? '#1b1c44' : '#4a2a30', x, 108 - h, 26, h);
    if (k !== 2) for (let r = 0; r < 8; r++) box(k === 3 ? '#eef2ff' : '#8a3434', x - 3 + r*2, 108 - h - r, 32 - r*4, 1);
    for (let w = 0; w < 4; w++) box((i + w) % 3 ? '#ffc43d' : '#ff8a4c', x + 4 + (w%2)*12, 108 - h + 5 + (w>>1)*10, 5, 5);
  }
  }
  for (let i = 0; i < 40; i++) {
    const x = (i*53) % 240;
    if (k === 2) box('#8fb6ff', x, (i*29 + t/6) % 135, 1, 5);
    else if (k === 3) box('#fff', x, (i*29 + t/60) % 135, 1, 1);
    else if (k === 4 && (i + (t/600|0)) % 5) box('#fff', x, (i*17) % 55, 1, 1);
    else if (k === 1) box('#ffe95a', x, 60 + (i*13) % 70 + Math.sin(t/700 + i)*3, 1, 1);
  }
}

// tool animations, drawn over the lens; the old dirt is wiped away to show the new state
const lens = $('lens'), fx = el('canvas', '', lens), F = fx.getContext('2d');
fx.width = 720; fx.height = 320; fx.style.pointerEvents = 'none';
const old = document.createElement('canvas'); old.width = 720; old.height = 320; const O = old.getContext('2d');
let anim = null, drag = null;
const snap = () => { O.clearRect(0, 0, 720, 320); O.drawImage($('dirt'), 0, 0); };
function play(id) {
  if (calm) return;
  anim = { id, start: performance.now() };
  if (id === 'flip') lens.animate([{ scale:'1 1' }, { scale:'0 1' }, { scale:'1 1' }], { duration:500, easing:'steps(10)' });
  if (id === 'tilt') lens.animate([{ rotate:'0deg' }, { rotate:'9deg' }, { rotate:'-3deg' }, { rotate:'0deg' }], { duration:900, easing:'ease-in-out' });
}
addEventListener('click', e => { const b = e.target.closest?.('#tools button'); if (b) { snap(); play(IDS[b.textContent]); } }, true);
const pos = e => { const r = lens.getBoundingClientRect(); return [(e.clientX - r.left) * 720 / r.width, (e.clientY - r.top) * 320 / r.height]; };
addEventListener('pointerdown', e => { if (lens.contains(e.target) && $('tools').children.length) drag = [pos(e)]; }, true);
addEventListener('pointermove', e => { if (drag) drag.push(pos(e)); }, true);
addEventListener('pointercancel', () => drag = null, true);
addEventListener('pointerup', () => {
  if (!drag) return;
  const d = (a, b) => Math.hypot(a[0]-b[0], a[1]-b[1]);
  const len = drag.reduce((s, p, i) => i ? s + d(p, drag[i-1]) : 0, 0), gap = d(drag[0], drag.at(-1));
  drag = null;
  if (len >= 80) { snap(); play(gap < len*.4 ? 'circle' : 'swipe'); }
}, true);

const put = (img, x, y, size, rot = 0) => { F.save(); F.translate(x, y); F.rotate(rot); F.imageSmoothingEnabled = false; F.drawImage(img, -size/2, -size/2, size, size); F.restore(); };
function frame(t) {
  requestAnimationFrame(frame);
  const k = ($('dots').textContent.match(/●/g) || [1]).length - 1;
  scene(k, calm ? 0 : t);
  F.clearRect(0, 0, 720, 320);
  if (drag) return put(ICON.swipe, ...drag.at(-1), 90, Math.sin(t/90) * .2);
  if (!anim) return;
  const u = (t - anim.start) / 1100, id = anim.id;
  if (u >= 1) return anim = null;
  F.globalAlpha = 1 - u; F.drawImage(old, 0, 0); F.globalAlpha = 1;
  if (['swipe','circle','shirt'].includes(id)) for (const cx of [200, 520]) {
    const x = id === 'circle' ? cx + Math.cos(u*19) * 80*(1-u/2) : cx - 110 + u*220;
    const y = id === 'circle' ? 160 + Math.sin(u*19) * 60*(1-u/2) : 160 + Math.sin(u*9) * 30;
    put(ICON[id === 'shirt' ? 'shirt' : 'swipe'], x, y, 90, id === 'circle' ? u*19 : Math.sin(u*12) * .25);
    for (let i = 0; i < 6; i++) put(ICON.wait, x - 30 - i*9, y + Math.sin(i*7 + u*20) * 30, 7);
  } else if (id === 'fold') put(ICON[u < .25 ? 'swipe' : u < .5 ? 'shirt' : 'fold'], 360, 160, 150 - Math.min(u, .75)*70 + Math.sin(u*25) * 6);
  else {
    if (id === 'water' || id === 'soap') put(ICON[id], 360, 45, 90, id === 'water' ? 2.4 : 0);
    if (['water','soap','frame'].includes(id)) for (let i = 0; i < 28; i++) {
      const side = i % 2 ? 520 : 200, x = side + Math.sin(i*91) * 120;
      const y = id === 'water' ? 50 + ((u*1.6 + i/28) % 1) * 240 : 160 + Math.cos(i*47) * 90 - u*40;
      F.strokeStyle = id === 'water' ? '#8fd0ff' : '#fff'; F.lineWidth = 4;
      F.strokeRect(x, y, id === 'water' ? 3 : 6 + u*14, id === 'water' ? 14 : 6 + u*14);
    }
    if (id === 'wait') put(ICON.wait, 360, 160, 90, u < .5 ? 0 : Math.PI);
  }
}
requestAnimationFrame(frame);
