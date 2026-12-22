// desktop layout: live game placed on top of the mockup art
if (innerWidth >= 900) {
  const $ = id => document.getElementById(id);
  document.body.classList.add('wide');
  const stage = document.createElement('div'); stage.id = 'stage';
  $('lens').before(stage);
  for (const id of ['lens','title','msg','narr','tools','act','bar']) stage.append($(id));
  const chap = document.createElement('div'); chap.id = 'chap'; chap.innerHTML = '<i></i>'; stage.before(chap);
  document.querySelector('main > .card:empty')?.remove();
  const mark = () => chap.firstChild.style.left = (($('dots').textContent.match(/●/g) || [1]).length - 1) * 20 + '%';
  new MutationObserver(mark).observe($('dots'), { childList:true }); mark();
  const home = $('home'), snd = $('snd');
  const at = (x, y, w, h) => `position:absolute;left:${(x-26)/11.78}%;top:${(y-105)/4.95}%;width:${w/11.78}%;height:${h/4.95}%;`;
  document.head.insertAdjacentHTML('beforeend', `<style>
.wide main{max-width:none;width:min(1280px,98vw,calc((100vh - 120px) * 2.38));padding:0}
.wide h1,.wide.playing h1{display:block;height:80px;margin:6px 0 0;font-size:0;background:url(assets/title.png) left/contain no-repeat;width:50%;text-shadow:none}
.wide #dots,.wide main>br{display:none}
#chap{position:relative;margin:-80px 0 4px auto;width:38%;aspect-ratio:550/76;background:url(assets/chapters.png) center/contain no-repeat}
#chap i{position:absolute;bottom:-3px;width:20%;height:4px;background:#ffc43d;box-shadow:0 0 10px #ffc43d}
#stage{position:relative;aspect-ratio:1178/495;background:url(assets/stage.jpg) center/100% 100%;container-type:inline-size;font-size:16px;margin-top:8px}
.wide #lens,.wide.playing #lens{${at(3,96,1069,475)}margin:0!important;filter:none;transform:none!important}
.wide #title{${at(993,240,192,48)}margin:0;display:grid;place-items:center;background:#f3cf9c;color:#2b1608;font-size:1.15cqw;line-height:1.1;overflow:hidden;z-index:2}
.wide #msg{${at(993,288,192,127)}margin:0;padding:4px;overflow:auto;background:#f3cf9c;color:#2b1608;font-size:1.25cqw;z-index:2}
.wide #narr{${at(176,488,338,90)}margin:0;display:block;overflow:auto;background:#1d1530;font-size:1.2cqw;padding:6px 10px;z-index:2}
.wide #narr::before{display:none}
.wide #tools,.wide.playing #tools{${at(532,478,526,106)}margin:0;display:grid;grid-template-columns:repeat(5,1fr);grid-auto-rows:1fr;gap:3px;padding:5px;background:#1d1530;border:3px solid #c9773a;border-radius:10px;z-index:3}
.wide #tools button,.wide.playing #tools button{width:auto;min-width:0;margin:0;padding:1px;border-width:2px;font-size:.95cqw;line-height:1;overflow:hidden}
.wide #tools img,.wide.playing #tools img{width:2.1cqw;height:2.1cqw}
.wide #act{display:contents}
.wide #act button,.wide #act input{${at(470,116,110,40)}margin:0;font-size:1.1cqw;padding:0;z-index:3}
.wide #act button+button{left:${(590-26)/11.78}%}
.wide #act .main{${at(1068,500,116,76)}font-size:1.7cqw;box-shadow:0 0 14px #ffc43d}
.wide #act input{${at(993,420,190,44)}}
.wide #bar{${at(330,590,560,8)}}
.wide #dots{display:none!important}
.wide #scene{-webkit-mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 320' preserveAspectRatio='none'%3E%3Crect x='91' y='79' width='218' height='162' rx='60'/%3E%3Crect x='411' y='79' width='218' height='162' rx='60'/%3E%3C/svg%3E") 0 0/100% 100%;mask:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 720 320' preserveAspectRatio='none'%3E%3Crect x='91' y='79' width='218' height='162' rx='60'/%3E%3Crect x='411' y='79' width='218' height='162' rx='60'/%3E%3C/svg%3E") 0 0/100% 100%}
.wide #home{${at(44,123,48,48)}font-size:.8cqw;padding:0;margin:0}
.wide #snd{${at(1130,121,58,50)}font-size:.8cqw;padding:0;margin:0}
.wide #tools img,.wide.playing #tools img{width:3.6cqw;height:3.6cqw}
</style>`);
  stage.append(...[home, snd].filter(Boolean));
}
