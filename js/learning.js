'use strict';
const query=new URLSearchParams(location.search);
const isAccent=value=>Object.hasOwn(Shike.accents,value);
let accent=[query.get('accent'),prefs.read('accent')].find(isAccent)||'sixian';
function replaceQuery(data){
  if(!/^https?:$/.test(location.protocol))return;
  const params=new URLSearchParams(data);
  history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));
}
function mountAccent(container, change) {
  container.innerHTML=Object.entries(Shike.accents).map(([key,name])=>
    `<button data-accent="${key}" aria-pressed="${key===accent}">${name}</button>`).join('');
  $$('button',container).forEach(btn=>btn.onclick=()=>{
    if (accent===btn.dataset.accent) return;
    voice.stop();
    accent=btn.dataset.accent;
    prefs.save('accent',accent);
    $$('button',container).forEach(b=>b.setAttribute('aria-pressed',b===btn));
    change();
  });
}
// 切換題目、數字或腔調時立即結束上一段音訊，避免前後重疊。
const voice={
  current:null,
  stop() {
    if(!this.current)return;
    const {audio,button}=this.current;
    this.current=null;
    audio.onended=audio.onerror=audio.onplaying=null;
    clearTimeout(this.timeout);
    audio.pause();
    button.classList.remove('speaking');
    button.setAttribute('aria-pressed','false');
  },
  play(n,button,onError){
    const again=this.current?.button===button;
    this.stop();
    if(again)return;
    const url=Shike.audioPath(accent,n);
    if(!url){onError(); return}
    const audio=new Audio(url);
    this.current={audio,button};
    const fail=error=>{
      if(this.current?.audio!==audio)return;
      this.stop();
      onError(error?.name==='NotAllowedError');
    };
    // 慢速網路不讓聽力題一直停在下載狀態。
    this.timeout=setTimeout(fail,8000);
    audio.onplaying=()=>clearTimeout(this.timeout);
    audio.onended=()=>{ if(this.current?.audio===audio)this.stop() };
    audio.onerror=fail;
    button.setAttribute('aria-pressed','true');
    button.classList.add('speaking');
    audio.play().catch(fail);
  }
};
window.addEventListener('pagehide',()=>voice.stop());
document.addEventListener('visibilitychange',()=>{ if(document.hidden)voice.stop() });
sound.addEventListener('click',()=>voice.stop());
const wave='<span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>';
function block(n,interactive=true) {
  const tag=interactive?'button':'span';
  return `<${tag} class="block tone-${n%5}" data-value="${n}">${n}</${tag}>`;
}
// 以具體的圖像表達數量，零保留空盤並加文字說明。
function garden(n) {
  return `<div class="garden" role="img" aria-label="${n} 株小苗">${n?icon('leaf').repeat(n):'<span>空空的，沒有小苗</span>'}</div>`;
}
