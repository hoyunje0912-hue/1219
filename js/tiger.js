'use strict';
(() => {
  const scene = document.querySelector('.scene');
  const live = scene.querySelector('[role=status]');
  const soundClip = new Audio();
  const cub = document.getElementById('cub');
  const canvas = document.getElementById('model');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  // Use frames of this same model when hardware acceleration is unavailable.
  function bakedRenderer() {
    canvas.hidden = true;
    const sprite = document.createElement('div');
    sprite.className = 'baked';
    canvas.after(sprite);
    let last;
    return ({yaw, wave, blink, lift, time, tilt}) => {
      let i = (Math.round(yaw * 12 / Math.PI) % 24 + 24) % 24;
      if (!i) {
        if (lift > .15) i = 27;
        else if (wave > .3) i = 24 + Math.floor(time * 6) % 3;
        else if (blink > .6) i = 28;
        else if (Math.abs(tilt) > .1) i = 29;
      }
      if (last !== i) sprite.style.backgroundPosition = (i%6)*20+'% '+Math.floor(i/6)*25+'%';
      last = i;
    };
  }
  let draw, frame, active = false, last = -100, turn = 0, yaw = 0, down = null;
  const gaze = {x:0,y:0}, aim = {x:0,y:0};
  let start = performance.now(), move = 'wave', pick = 0;
  function tick(now) {
    if (!active || !draw) return;
    frame = requestAnimationFrame(tick);
    const elapsed = (now-start)/1000;
    if (now-last < (down || elapsed<1.6 || Math.abs(turn-yaw)>.002 ? 16 : 40)) return;
    last=now;
    const calm=reduced.matches;
    yaw += (turn-yaw)*(calm ? 1 : .32);
    gaze.x += (aim.x-gaze.x)*.17;
    gaze.y += (aim.y-gaze.y)*.17;
    const time=calm ? 0 : now*.001;
    const bounce = (duration)=> !calm && elapsed>=0 && elapsed<duration ? Math.sin(Math.PI*elapsed/duration) : 0;
    const jump=move==='jump', wave=move==='wave', nod=move==='nod';
    const motion = calm ? (elapsed<1 ? 1 : 0) : bounce(1.4);
    draw({time,yaw,gaze:calm?{x:0,y:0}:gaze,
      lift: jump ? .235*bounce(.75) : 0,
      tilt:motion*(nod?.19*Math.cos(12*elapsed):wave?-.103:.09),
      wave:wave ? Math.min(1,motion*2.8) : 0,
      blink:calm?0:Math.max(0,1-Math.abs(time%3.71-2)/.105),
      speak:motion*(.65+.35*Math.sin(time*18)),pick,pop:bounce(.43)});
  }
  function watch() {
    cancelAnimationFrame(frame);
    if (active && draw) frame=requestAnimationFrame(tick);
  }
  new IntersectionObserver(([entry])=>{active=entry.isIntersecting;watch()}).observe(scene);
  function fallback() { if(!canvas.hidden){draw=bakedRenderer();watch()} }
  canvas.addEventListener('webglcontextlost',fallback);
  import('./leopard.js').then(({createCub})=>{
    draw=createCub(canvas);
    if(!pick && next===0) start=performance.now();
    watch();
  }).catch(fallback);

  const chats = [
    ['你好呀！\n我是小石虎！', 'wave'],
    ['我的藍積木呢？\n點點看！', 'nod', 3],
    ['猜猜我的頭上\n有幾片葉子？', 'wave', 2],
    ['找找看，\n哪一塊是 1？', 'nod', 1],
    ['一起跳一跳！', 'jump'],
    ['找找紅積木！', 'wave', 2]
  ];
  let next=0, target, timer;
  function reset() {
    clearTimeout(timer);
    scene.classList.remove('talking');
    scene.querySelector('.lit')?.classList.remove('lit');
    live.textContent='';
    target=null;
    soundClip.pause();
  }
  function faceFront(){
    turn=Math.round(yaw/(2*Math.PI))*2*Math.PI;
  }
  function say(text, action, goal, digit=0) {
    reset(); faceFront();
    start=performance.now();move=action;pick=digit;target=goal;
    void scene.offsetWidth;
    scene.classList.add('talking');
    live.textContent=text;
    timer=setTimeout(reset,goal?12000:4600);
  }
  let dragged=false;
  cub.addEventListener('pointerdown',e=>{
    if (!e.isPrimary || e.button!==0) return;
    dragged=false;
    down={x:e.clientX,turn:yaw,id:e.pointerId};
    cub.setPointerCapture(e.pointerId);
  });
  scene.addEventListener('pointermove',e=>{
    if (down && down.id===e.pointerId) {
      const dx=e.clientX-down.x;
      if (Math.abs(dx)>5) dragged=true;
      if(dragged) turn=down.turn+dx*2*Math.PI/cub.clientWidth;
    } else if(e.pointerType==='mouse') {
      const r=cub.getBoundingClientRect();
      const clamp=n=>Math.max(-1,Math.min(1,n));
      aim.x=clamp(2*(e.clientX-r.left)/r.width-1);
      aim.y=clamp(2*(e.clientY-r.top)/r.height-1);
    }
  });
  scene.addEventListener('pointerleave',()=>{aim.x=aim.y=0});
  cub.addEventListener('lostpointercapture',()=>{down=null});
  cub.addEventListener('keydown',e=>{
    if (['ArrowLeft','ArrowRight','Home'].includes(e.key)) {
      e.preventDefault();
      if(e.key==='Home')faceFront();
      else turn+=(e.key==='ArrowLeft'?-1:1)*Math.PI/6;
    }
  });
  cub.addEventListener('click',e=>{
    if(dragged && e.detail){dragged=false;return}
    say(...chats[next]);
    next = (next+1)%chats.length;
    chime.play();
  });
  scene.querySelectorAll('.cube').forEach(button=>{
    button.addEventListener('click',()=>{
      const n=Number(button.dataset.digit);
      const accent=prefs.read('accent')==='hailu'?'hailu':'sixian';
      const word=Shike.numbers[n];
      const again=target && n!==target;
      const reply=again?'再找找 '+target+' 吧！':target?'答對了！':'跟我念！';
      say(reply+'\n'+word.han+' '+word[accent],again?'nod':'jump',again?target:null,n);
      button.classList.add('lit');
      if (chime.enabled) {
        soundClip.src=Shike.audioPath(accent,n);
        soundClip.play().catch(()=>{ /* Keep the written pronunciation visible. */ });
      }
    });
  });
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){reset();faceFront()}});
  document.querySelector('#sound').addEventListener('click',()=>soundClip.pause());
  window.addEventListener('pagehide',reset);
})();
