'use strict';
// 全站共用導覽與圖示
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const icons = {
  bag:'<path d="M4 8h16l1 12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="currentColor"/><path d="M8 10V6a4 4 0 1 1 8 0v4" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><path d="M9 13q3 5 6 0" stroke="#fffdf6" stroke-width="1.8" stroke-linecap="round"/>',
  cart:'<path d="M2 3h3l3 13h11l3-10H6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.1"/><circle cx="9" cy="20" r="1.8" fill="currentColor"/><circle cx="18" cy="20" r="1.8" fill="currentColor"/>',
  home: '<path fill="currentColor" d="M2 11a1.8 1.8 0 0 1 .4-2.3L10 2.4a3 3 0 0 1 4 0l7.6 6.3c1.6 1.4.3 3.4-1.6 3V19a2.5 2.5 0 0 1-2.5 2.5H14v-6.2a2 2 0 0 0-4 0v6.2H6.5A2.5 2.5 0 0 1 4 19v-7.3Q2.5 12 2 11"/>',
  leaf: '<path fill="currentColor" d="M11 22c.5-6-2-5.6-5.3-6.8C2 14 1 10 1 6.3c5-1 10 1.5 10.6 6.5C12 5 16 2.2 23 2.4c0 6-2.3 10.3-7.7 11.2-2.4.5-2.2 4.3-1.7 8.4Z"/>',
  cube: '<path fill="currentColor" d="M2 6.4 11 2a2.6 2.6 0 0 1 2 0l9 4.4-10 5Zm-.4 1.9 9.4 4.6v9.5l-8.5-4.2a2 2 0 0 1-.9-1.7ZM13 13l9.4-4.7v8.2a2 2 0 0 1-.9 1.7L13 22.4Z"/>',
  book:'<path fill="currentColor" d="M1 5q3-3 10 .3v15Q5 17 1 19Zm22 0q-3-3-10 .3v15Q19 17 23 19Z"/>',
  game:'<path fill="currentColor" fill-rule="evenodd" d="M5.6 5Q3 5.2 2 10L.6 16.7C0 21 4 22 7 18l1.2-1.4h7.6L17 18c3.4 4.2 7.1 3 6.4-1.3L22 10q-1-4.8-3.6-5C15 4.3 14 5.5 12 5.5S9 4.3 5.6 5M6 8.3v1.9H4.1v1.9H6V14h1.9v-1.9h1.9v-1.9H7.9V8.3Zm10 3.6a1.3 1.3 0 1 0 0 .01Zm3.6-2.2a1.3 1.3 0 1 0 0 .01Z"/>',
  mail:'<rect x="1" y="4" width="22" height="16" rx="3" fill="currentColor"/><path d="m3 6 9 7 9-7" stroke="#fffdf4" stroke-width="1.8" stroke-linejoin="round" fill="none"/>',
  audio:'<path fill="currentColor" d="M1.5 9q0-1 1-1h4L11 4q2-1.5 2 1v14q0 2.5-2 1l-4.5-4h-4q-1 0-1-1Z"/><path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>',
  muted:'<path fill="currentColor" d="M1.5 9q0-1 1-1h4L11 4q2-1.5 2 1v14q0 2.5-2 1l-4.5-4h-4q-1 0-1-1Z"/><path d="m17 9 5 6m0-6-5 6"/>',
  right:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  left:'<path d="M20 12H4m7-7-7 7 7 7"/>',
  next:'<path d="m9 5 7 7-7 7"/>',
  prev:'<path d="m15 5-7 7 7 7"/>',
  menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
  close:'<path d="m5 5 14 14m0-14L5 19"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  play:'<path fill="currentColor" d="M5 4q0-3 3-1l13 8q2 1 0 2L8 21q-3 2-3-1Z"/>',
  repeat:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>',
  flower:'<path d="M12 6c-2-7-11-2-6 3-8-1-6 10 1 7-3 7 7 8 5 1 4 7 12 0 5-3 9-2 3-12-3-6Q18 0 12 6Z" fill="currentColor"/><circle cx="12" cy="12" r="3" fill="#f6ce69"/>',
  star:'<path d="M12 0Q14 10 23 12 14 14 12 24 10 14 1 12 10 10 12 0" fill="currentColor"/>',
  photo:'<rect x="2" y="3" width="20" height="18" rx="4"/><path d="m3 18 6-6 3 3 4-4 5 5"/><circle cx="8" cy="8" r="1"/>'
};
function icon(name) {
  const line = /right|left|next|prev|menu|close|check|repeat|photo|audio|muted/.test(name);
  return `<svg class="icon i-${name}" viewBox="0 0 24 24" aria-hidden="true" fill="none" ${line ? 'stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"' : ''}>${icons[name]}</svg>`;
}
const pages = [
  ['index','首頁','home'], ['about','認識蒔客','leaf'], ['products','探索積木','cube'],
  ['story','親子繪本','book'], ['learn','客語學習','book'], ['play','遊戲樂園','game'], ['shop','蒔客小舖','bag'], ['contact','聯絡我們','mail']
];
const brand = '<a href="index.html" class="brand" aria-label="蒔客 SHI KE 首頁"><img src="assets/logo/shike.svg" alt="蒔客"><span>SHI KE</span></a>';
const page = document.body.dataset.page;
$('header').innerHTML = `<div class="bar">${brand}
  <nav id="navigation" aria-label="主要選單">${pages.map(([id,title,glyph]) =>
    `<a href="${id}.html" ${id===page?'aria-current="page"':''}>${icon(glyph)}${title}</a>`).join('')}</nav>
  <div class="actions"><a class="circle basket" href="shop.html#cart" aria-label="購物車">${icon("cart")}<b hidden></b></a><button id="sound" class="circle"></button>
    <button class="circle" id="menu" aria-controls="navigation" aria-expanded="false" aria-label="開啟選單">${icon('menu')}</button>
  </div></div>`;
$('footer').innerHTML = `<div class="wrap end">${brand}<span>碰一下，數一下，開口說客話！</span>
  <div>${pages.slice(1).map(([id,title])=>`<a href="${id}.html">${title}</a>`).join('')}</div></div>
  <p>© 2026 蒔客 SHI KE</p>`;
$$('[data-icon]').forEach(node=>node.outerHTML=icon(node.dataset.icon));
const menu = $('#menu');
function showMenu(open) {
  menu.setAttribute('aria-expanded',open);
  menu.setAttribute('aria-label',open ? '關閉選單' : '開啟選單');
  menu.innerHTML = icon(open?'close':'menu');
  $('nav').classList.toggle('open',open);
}
menu.onclick = () => showMenu(menu.getAttribute('aria-expanded') === 'false');
document.addEventListener('click', e=>{if (!e.target.closest('header')) showMenu(false)});
document.addEventListener('keydown',e=>{
  if (e.key === 'Escape' && $('nav').classList.contains('open')) { showMenu(false); menu.focus(); }
});
$('header').addEventListener('focusout',e=>{ if(e.relatedTarget && !$('header').contains(e.relatedTarget))showMenu(false) });

// 僅在本機儲存音效、腔調與通關紀錄。禁用儲存時仍能遊玩。
const prefs = {
  read(key) { try { return localStorage.getItem('shike.'+key) } catch { return null } },
  save(key,value) { try { localStorage.setItem('shike.'+key,value) } catch {} }
};
const chime = {
  enabled: prefs.read('chime') !== 'off',
  play(notes=[660,880]) {
    if (!this.enabled || !window.AudioContext) return;
    try {
      this.ctx ??= new AudioContext();
      const ctx = this.ctx;
      if (ctx.state==='suspended') ctx.resume().catch(()=>{});
      notes.forEach((pitch,i)=>{
        const osc=ctx.createOscillator(), gain=ctx.createGain(), time=ctx.currentTime+i*.115;
        osc.frequency.value=pitch;
        gain.gain.setValueAtTime(.0001,time);
        gain.gain.exponentialRampToValueAtTime(.065,time+.012);
        gain.gain.exponentialRampToValueAtTime(.0001,time+.31);
        osc.connect(gain).connect(ctx.destination);
        osc.start(time); osc.stop(time+.33);
      });
    } catch { /* 無法使用音效時保留視覺回饋 */ }
  }
};
const sound = $('#sound');
function showSound() {
  sound.innerHTML=icon(chime.enabled?'audio':'muted');
  sound.title=(chime.enabled?'關閉':'開啟')+'音效與自動朗讀';
  sound.setAttribute('aria-label',sound.title);
}
showSound();
sound.onclick=()=>{
  chime.enabled=!chime.enabled;
  prefs.save('chime',chime.enabled?'on':'off');
  chime.play(); showSound();
  const tip=document.createElement('span');
  tip.className='sound-tip';
  tip.textContent=chime.enabled?'音效與自動朗讀已開啟':'已靜音，仍可點按聽發音';
  tip.setAttribute('role','status');
  sound.append(tip);
  setTimeout(()=>tip.remove(),1650);
};
function openDialog(node) {
  node.showModal();
  node.scrollTop=0;
  node.onclick=e=>{if(e.target===node || e.target.closest('[data-close]')) node.close()};
}

const cartKey='cart-v1';
function cartCount(){
  const count=Number(prefs.read(cartKey));
  return Number.isInteger(count)&&count>0&&count<=99 ? count : 0;
}
function paintCart(n=cartCount()){
  const badge=$('.basket b');
  badge.textContent=n;
  badge.hidden=!n;
  $('.basket').setAttribute('aria-label','購物車，'+n+' 件');
}
paintCart();
window.addEventListener('pageshow',()=>paintCart());
window.addEventListener('storage',()=>paintCart());
