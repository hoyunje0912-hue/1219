'use strict';
(() => {
  const scene = document.querySelector('.scene');
  const live = scene.querySelector('[role=status]');
  const soundClip = new Audio();
  const chats = [
    ['你好呀！\n我是小石虎！', 'love'],
    ['我的藍積木呢？\n點點看！', 'shine', 3],
    ['猜猜我的頭上\n有幾片葉子？', 'love', 2],
    ['找找看，\n哪一塊是 1？', 'shine', 1],
    ['真想和你一起\n去田裡探險！', 'love'],
    ['找找紅積木！', 'shine', 2]
  ];
  let next = 0, target, timer;
  function reset() {
    clearTimeout(timer);
    delete scene.dataset.face;
    scene.querySelector('.lit')?.classList.remove('lit');
    live.textContent = '';
    target = null;
    soundClip.pause();
  }
  function say(text, face, goal) {
    reset();
    target = goal;
    // Replay short reactions even on consecutive taps.
    void scene.offsetWidth;
    scene.dataset.face = face;
    live.textContent = text;
    timer = setTimeout(reset, goal ? 12000 : 4600);
  }
  scene.querySelector('.cub').addEventListener('click', () => {
    say(...chats[next]);
    next = (next + 1) % chats.length;
    chime.play();
  });
  scene.querySelectorAll('.cube').forEach(button => {
    button.addEventListener('click', () => {
      const n = Number(button.dataset.digit);
      const accent = prefs.read('accent') === 'hailu' ? 'hailu' : 'sixian';
      const word = Shike.numbers[n];
      const again = target && n !== target;
      const reply = again ? '再找找 '+target+' 吧！' : target ? '答對了！' : '跟我念！';
      say(reply+'\n'+word.han+' '+word[accent], again ? 'shine' : 'love', again ? target : null);
      button.classList.add('lit');
      if (chime.enabled) {
        soundClip.src = Shike.audioPath(accent,n);
        soundClip.play().catch(()=>{ /* Keep the written pronunciation visible. */ });
      }
    });
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') reset() });
  document.querySelector('#sound').addEventListener('click', () => soundClip.pause());
  window.addEventListener('pagehide',reset);
})();
