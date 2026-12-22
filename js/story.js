'use strict';
const labels=["封面","小小的願望","跟阿婆去插秧","零・空空的田","一・種子","二・嫩葉","三・好朋友","四・油桐花","五・小秧苗","六・蝴蝶","七・柿子","八・橘子","九・稻子","阿婆的禮物","蒔客的話","封底"];const data={"title": "小石虎的數字田", "ratios": [1, 1, 1.970419063270337, 1.970419063270337, 1.9708299096138044, 1.970419063270337, 1.970419063270337, 1.970419063270337, 1.970419063270337, 1.9708299096138044, 1.970419063270337, 1.970419063270337, 1.970419063270337, 1.970419063270337, 1.0004108463434676, 1.0004108463434676], "pages": ["assets/story/00.webp", "assets/story/01.webp", "assets/story/02.webp", "assets/story/03.webp", "assets/story/04.webp", "assets/story/05.webp", "assets/story/06.webp", "assets/story/07.webp", "assets/story/08.webp", "assets/story/09.webp", "assets/story/10.webp", "assets/story/11.webp", "assets/story/12.webp", "assets/story/13.webp", "assets/story/14.webp", "assets/story/15.webp"], "movie": "assets/story/cover.mp4"}, pages=data.pages,n=pages.length,$=s=>document.querySelector(s),book=$('#book'),toc=$('#toc'),dots=$('#dots'),grid=$('#grid');


let index=0,start,anim;
const movie=document.createElement('video'),sound=$('#sound');
movie.muted=true;movie.defaultMuted=true;movie.loop=true;movie.playsInline=true;movie.preload='none';
movie.setAttribute('playsinline','');movie.setAttribute('aria-label','小石虎的數字田 動畫封面');
movie.poster=pages[0];
function resumeCover(){
 if(index!==0||document.hidden||toc.open||movie.error||reduceMotion.matches&&!motionRequested)return;
 movie.play().catch(()=>{if(!index&&movie.paused)sound.textContent='播放封面'});
}
sound.onclick=()=>{
 motionRequested=true;
 if(movie.paused){movie.muted=false;resumeCover()}else movie.muted=!movie.muted;
 sound.textContent=movie.muted?'開啟聲音':'靜音';
};
function activateCover(){
 if(index!==0||movie.error)return;
 if(!movie.src)movie.src=data.movie;
 movie.currentTime=0;book.firstChild.replaceChildren(movie);
 if(!reduceMotion.matches || motionRequested)resumeCover();
 else sound.textContent='播放封面'
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)movie.pause();else if(!index&&!anim)resumeCover()});
function turningFace(id,back){
 if(id!==0||back||movie.readyState<2)return page(id);
 const frame=document.createElement('canvas');frame.width=frame.height=1080;
 frame.getContext('2d').drawImage(movie,0,0,1080,1080);return frame;
}

function availableWidth(){
 const narrow=matchMedia('(max-height:540px) and (orientation:landscape)').matches;
 return narrow && index>=3 ? Math.max(140,innerWidth-224) : innerWidth*.924;
}
function size(){const r=data.ratios[index],w=Math.min(availableWidth(),$('main').clientHeight*r*.96);book.style.width=w+'px';book.style.height=w/r+'px'}
addEventListener('resize',()=>{if(anim)anim.onfinish();size()});size()
function page(k){let im=new Image();im.src=pages[k];im.alt=labels[k];im.draggable=false;return im}

function spread(i){return i>=2&&i<=13}

function directTurn(old,el,from,to){
 const forward=to>from,wide=spread(from)?from:spread(to)?to:null;
 const r=wide===null?2:data.ratios[wide];
 const fit=ratio=>Math.min(availableWidth(),$('main').clientHeight*ratio*.96);
 const width=fit(r),height=width/r;
 const sheet=document.createElement('div');
 sheet.className='sheet '+(forward?'forward':'backward');
 sheet.setAttribute('aria-hidden','true');
 book.classList.add('moving');
 book.style.width=width+'px';book.style.height=height+'px';
 const opts={duration:720,easing:'cubic-bezier(.36,.07,.24,1)',fill:'both'};
 const left='inset(0 50% 0 0)',right='inset(0 0 0 50%)';
 for(const back of [false,true]){
   const id=back?to:from,base=back?el:old,isRight=forward!==back;
   if(spread(id))base.style.clipPath=isRight?left:right;
   else base.style.visibility='hidden';
   const face=document.createElement('div');
   face.className='face '+(back?'back ':'front ')+(isRight?'right':'left')+(spread(id)?'':' single');
   face.append(turningFace(id,back));sheet.append(face);
 }
 book.append(sheet);
 function pose(i,sign){
   const w=fit(data.ratios[i]),h=w/data.ratios[i];
   return {transform:spread(i)?'scale(1,1) translateX(0%)':'scale('+2*w/width+','+h/height+') translateX('+(sign*25)+'%)'};
 }
 const side=forward?1:-1;
 const motion=book.animate([pose(from,-side),pose(to,side)],opts);
 const a=anim=sheet.animate([{transform:'rotateY(0deg)'},{transform:'rotateY('+(-180*side)+'deg)'}],opts);
 for(const face of sheet.children)face.animate([{filter:'brightness(1)'},{filter:'brightness(.78)'},{filter:'brightness(1)'}],opts);
 a.onfinish=()=>{a.onfinish=null;old.remove();sheet.remove();el.style.visibility='';el.style.clipPath='';book.classList.remove('moving');motion.cancel();a.cancel();anim=null;size();activateCover()}
}

const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let motionRequested=false;
const zoom=$('#zoom'), zoomed=$('#zoomed'), hear=$('#hear'), lesson=$('#lesson'), accent=$('#accent'), info=$('#info');
let voice=null;
try { if(localStorage.getItem('shike.accent')==='hailu') accent.value='hailu'; } catch {}
movie.onerror=()=>{
 sound.hidden=true;
 if(!index && !anim)book.firstChild.replaceChildren(page(0));
};
function stopVoice(){
 if(voice){voice.pause();voice=null}
 hear.setAttribute('aria-pressed','false');
}
function displayPage(){
 const num=index-3, numeric=num>=0 && num<=9;
 zoom.hidden=!index;
 accent.hidden=hear.hidden=lesson.hidden=!numeric;
 info.hidden=numeric;
 info.textContent=index===0?'點封面或向左滑，和小石虎一起下田。':labels[index];
 $('.play').hidden=index<13;
 if(numeric){
   hear.textContent='▶ 聽數字 '+num;
   lesson.href='learn.html?number='+num+'&accent='+accent.value;
 }
 if(location.protocol.startsWith('http'))history.replaceState(null,'',location.pathname+(index?'?page='+(index+1):''));
}
accent.onchange=()=>{
 stopVoice(); displayPage();
 try{localStorage.setItem('shike.accent',accent.value)}catch{}
};
hear.onclick=()=>{
 const num=index-3;
 if(num<0||num>9)return;
 stopVoice();
 const path=Shike.audioPath(accent.value,num);
 function unavailable(){stopVoice();hear.textContent='重試發音'}
 if(!path)return unavailable();
 const clip=voice=new Audio(path);
 clip.onended=()=>{if(voice===clip)stopVoice()};
 hear.setAttribute('aria-pressed','true');
 clip.play().catch(()=>{if(voice===clip)unavailable()});
};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoice()});
window.addEventListener('pagehide',()=>{stopVoice();movie.pause()});
function enlarge(on){
 if(anim)anim.onfinish();
 zoomed.replaceChildren();
 if(on){
   const img=page(index);
   img.style.width=Math.min(spread(index)?2560:1520,Math.max(spread(index)?1160:630,book.clientWidth*1.65))+'px';
   zoomed.append(img);
 }
 $('main').classList.toggle('zooming',on);
 zoomed.hidden=!on;
 zoomed.scrollLeft=zoomed.scrollTop=0;
 zoom.textContent=on?'整頁閱讀':'放大閱讀';
 zoom.setAttribute('aria-pressed',String(on));
 if(!on)size();
}
zoom.onclick=()=>enlarge(zoomed.hidden);
function jump(k){

if(k<0||k>=n||k===index&&book.firstChild)return;
if(anim)anim.onfinish();
if(!zoomed.hidden)enlarge(false);
stopVoice();
let old=book.firstChild,el=document.createElement('div');el.className=spread(k)?'leaf wide':'leaf';el.append(page(k));book.append(el)
const from=index;if(from===0)movie.pause();index=k;sound.hidden=k!==0||!!movie.error;displayPage();
if(old&&!matchMedia('(prefers-reduced-motion: reduce)').matches)directTurn(old,el,from,k);
else{old?.remove();size();activateCover()}
$('#prev').disabled=!k;$('#next').textContent=k===n-1?'↺':'→';$('#next').ariaLabel=k===n-1?'回封面':'下一頁';$('#count').textContent=(k+1)+' / '+n;
Array.from(grid.children).forEach((b,i)=>b.setAttribute('aria-current',i===k));
if(dots.firstChild?.tagName==='INPUT')dots.firstChild.value=k
}
pages.forEach((p,i)=>{let b=document.createElement('button');b.ariaLabel='第 '+(i+1)+' 頁，'+labels[i];b.onclick=()=>{toc.close();jump(i)};if(n<=10){let d=b.cloneNode();d.onclick=()=>jump(i);dots.append(d)}let im=new Image();im.alt='';im.loading='lazy';im.dataset.src=p.replace('story/','story/t');b.append(im,(i+1)+" "+labels[i]);grid.append(b)})
if(n>10){dots.innerHTML='<input aria-label="選頁" type=range min=0 max="'+(n-1)+'">';dots.firstChild.oninput=e=>jump(+e.target.value)}
$('#prev').onclick=()=>jump(index-1);$('#next').onclick=()=>jump((index+1)%n);$('#menu').onclick=()=>{stopVoice();movie.pause();grid.querySelectorAll('img[data-src]').forEach(im=>{im.src=im.dataset.src;delete im.dataset.src});toc.showModal();grid.children[index].scrollIntoView({block:'nearest'})}
$('#close').onclick=()=>toc.close();
toc.onclose=()=>{if(!index&&!anim)resumeCover()};
if(!document.fullscreenEnabled)$('#full').hidden=true;
$('#full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('#full').hidden=true}};
document.onfullscreenchange=()=>$('#full').textContent=document.fullscreenElement?'退出':'全螢幕';
document.onkeydown=e=>{if(toc.open||['INPUT','SELECT'].includes(e.target.tagName))return;if(e.key==='Escape'&&!zoomed.hidden)enlarge(false);if(e.key==='ArrowLeft')jump(index-1);if(e.key==='ArrowRight')jump(index+1);if(e.key==='Home')jump(0);if(e.key==='End')jump(n-1)}
book.onpointerdown=e=>{if(!e.isPrimary)return;start=e.clientX;book.setPointerCapture(e.pointerId)}
book.onpointercancel=()=>start=null;
book.onpointerup=e=>{if(start==null||!e.isPrimary)return;let dx=e.clientX-start;start=null;jump(index+(Math.abs(dx)>25?Math.sign(-dx):e.clientX<innerWidth/2?-1:1))}

const requested=Number(new URLSearchParams(location.search).get('page'));
jump(Number.isInteger(requested)&&requested>=1&&requested<=n?requested-1:0);
