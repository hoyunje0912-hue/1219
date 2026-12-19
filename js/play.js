'use strict';
const COUNT=5;
const levels=['聽聲找積木','數字配對趣','小小運算家'];
const digits=Shike.numbers.map((_,i)=>i);
const park=$('#park'), game=$('#game'), task=$('#task'), start=$('#start');
const completed=new Set((prefs.read('finished')||'').split(',').map(Number).filter(x=>[1,2,3].includes(x)));
let level,questions,index,solved,finished,pictures;
const pick=values=>values[Math.floor(Math.random()*values.length)];
function shuffle(values) {
  const list=[...values];
  for (let i=list.length-1;i>0;i--) {
    const j=Math.floor(Math.random()*(i+1));
    [list[i],list[j]]=[list[j],list[i]];
  }
  return list;
}
// 一局採同一種作答方式。該腔調未備齊十個錄音時，改以數圖出題。
const needImages=()=>digits.some(n=>!Shike.audioPath(accent,n));
function refreshMap() {
  $$('.stop').forEach((b,i)=>{
    b.classList.toggle('done',completed.has(i+1));
    $('span',b).innerHTML=completed.has(i+1)?icon('check')+'已過關':'第 '+(i+1)+' 關';
  });
  $('#collection').innerHTML=icon('leaf')+'已收集 '+completed.size+' / 3 株小苗';
  $('#mode').textContent=needImages()?'第一關採看圖試玩 · '+Shike.accents[accent]+'錄音尚未備齊，先來數數小苗。':'選好腔調，三關都能聽客語！第一關也可以看圖試玩。';
}
function showMap() {
  voice.stop();
  park.hidden=false; game.hidden=true; task.innerHTML='';
  refreshMap(); replaceQuery({});
  window.scrollTo({top:0,behavior:'instant'});
  if(level) $('.stop[data-level="'+level+'"]').focus({preventScroll:true});
}
function introduce(which) {
  level=which;
  if(!game.hidden)showMap();
  let explanation,extra='';
  if(level===1) {
    explanation=needImages()?'數數看有幾株小苗，再找出一樣多的數字積木。':'按下喇叭聽一個客語數字，再選出正確的積木。想聽幾次都可以！';
    if(needImages())extra='<p class="notice">看圖試玩 · 這個腔調尚未備齊錄音</p>';
    else extra='<button id="as-image" class="text-link">改成看圖試玩</button>';
  } else if(level===2 && needImages()) explanation='看看客語拼音，找出它的數字朋友。不確定時，可以打開小提示。';
  else if(level===3 && needImages()) explanation='讀一讀算式，選出問號裡的數字。';
  else if(level===2) explanation='看看拼音、聽聽客語，找出它的數字朋友。想再聽一次，就按小喇叭！';
  else explanation='點算式裡的數字聽客語，選出問號裡的數字。答對後，跟著念一次答案！';
  start.innerHTML=`<div class="modal-inner">
    <button class="circle" data-close aria-label="關閉說明">${icon('close')}</button>
    <img src="${$('.stop[data-level="'+level+'"] img').getAttribute('src')}" alt="">
    <div class="kicker">第 ${level} 關 · 共 ${COUNT} 題 · ${Shike.accents[accent]}</div>
    <h2 id="start-title">${levels[level-1]}</h2><p>${explanation}</p>
    ${needImages()?extra:''}<button class="btn gold" id="begin">${icon('play')}開始遊戲</button>
    ${needImages()?'':extra}</div>`;
  $('#begin').onclick=()=>{start.close(); begin(level===1 && needImages())};
  if($('#as-image')) $('#as-image').onclick=()=>{start.close();begin(true)};
  openDialog(start);
  $('#begin').focus({preventScroll:true});
}
// 由有限範圍選題，保證結果在 0～9、沒有負數、餘數或除以零。
function mathQuestion(op) {
  let a,b,answer,hint;
  if(op==='＋'){
    a=pick(digits.slice(1,9)); b=pick(digits.slice(1,10-a));answer=a+b;
    hint=`先數到 ${a}，再往上數 ${b} 個。`;
  } else if(op==='－') {
    a=pick(digits.slice(2)); b=pick(digits.slice(1,a+1));answer=a-b;
    hint=`伸出 ${a} 根手指，再收起 ${b} 根。`;
  } else {
    const [size,groups]=pick([[2,2],[3,2],[2,3],[4,2],[2,4],[3,3]]);
    if(op==='×') {
      a=size; b=groups; answer=a*b;
      hint=`每盆有 ${a} 株小苗，${b} 盆合起來有幾株？`;
    } else {
      a=size*groups; b=groups; answer=size;
      hint=`把 ${a} 顆種子平分給 ${b} 人，每人有幾顆？`;
    }
  }
  return {a,b,op,answer,hint};
}
function begin(useImages) {
  voice.stop(); pictures=useImages; finished=false; index=0;
  const ops=['＋','－','×','÷'];
  questions=level===3 ? [...ops,pick(ops)].map(mathQuestion)
    : shuffle(digits).slice(0,COUNT).map(answer=>({answer}));
  questions.forEach(q=>{
    const others=shuffle(digits.filter(n=>n!==q.answer)).slice(0,2);
    q.options=shuffle([q.answer,...others]);
  });
  park.hidden=true; game.hidden=false;
  $('#restart').hidden=false;
  $('#game-title').textContent=levels[level-1];
  replaceQuery({level,accent});
  window.scrollTo({top:0,behavior:'instant'});
  showQuestion();
}
function progress() {
  $('.progress').innerHTML=`<span>第 ${Math.min(COUNT,index+1)} / ${COUNT} 題</span><div class="plants" aria-label="已答對 ${index+(solved?1:0)} 題">
    ${questions.map((_,i)=>`<span class="${i<index || (i===index && solved)?'grown':''}">${icon('leaf')}</span>`).join('')}</div>`;
}
function imagePrompt() {
  return `<div class="tag">${icon('photo')}看圖試玩</div><h2 tabindex="-1">有幾株小苗呢？</h2>${garden(questions[index].answer)}`;
}
// 題目和正解共用同一個重聽按鈕。算式中的數字則能逐一點讀。
function listenButton(n,label) {
  if(!Shike.audioPath(accent,n))return '';
  return `<button id="replay" class="btn" aria-pressed="false">${icon('audio')}${wave}${label}</button>`;
}
function operand(n) {
  if(!Shike.audioPath(accent,n))return String(n);
  return `<button class="operand" data-digit="${n}" aria-label="聽 ${n} 的客語發音" aria-pressed="false">${n}${icon('audio')}${wave}</button>`;
}
function readDigit(n,button) {
  $('#audio-note').textContent='';
  voice.play(n,button,blocked=>{
    if(blocked) {
      $('#audio-note').textContent='請點一下題目上的喇叭播放客語。';
    } else if(level===1 && !solved) {
      pictures=true;
      $('#prompt').innerHTML=imagePrompt();
      $('#response').textContent='錄音暫時無法播放，這一局換成看圖試玩吧！';
    } else {
      $('#audio-note').textContent='錄音暫時無法播放，可以再按一次。';
    }
  });
}
function showQuestion() {
  voice.stop(); solved=false; progress();
  const q=questions[index];
  let prompt;
  if (level===1) {
    prompt=pictures ? imagePrompt() : `<div class="tag">${Shike.accents[accent]}</div><h2 tabindex="-1">你聽到哪個數字？</h2>
      ${listenButton(q.answer,'聽發音')}`;
  } else if(level===2) {
    prompt=`<div class="tag">${Shike.accents[accent]}</div><h2 tabindex="-1">這個拼音是哪個數字？</h2>
      <div class="pair"><div class="pinyin">${Shike.numbers[q.answer][accent]}</div>${listenButton(q.answer,'聽發音')}</div>`;
  } else {
    prompt=`<div class="tag">${Shike.accents[accent]} · ${needImages()?'算一算':'點數字聽發音'}</div><h2 tabindex="-1">問號裡應該放幾呢？</h2>
      <div class="equation">${operand(q.a)} ${q.op} ${operand(q.b)} = <b>?</b></div>`;
  }
  task.innerHTML=`<div id="prompt">${prompt}</div>
    <p id="audio-note" class="note" role="status"></p>
    <div class="answers">${q.options.map(n=>block(n)).join('')}</div>
    <div id="response" role="status"></div>
    <div id="follow"><button class="hint">${icon('leaf')}給我小提示</button></div>`;
  $('#prompt h2').focus({preventScroll:true});
  $$('.operand').forEach(b=>b.onclick=()=>readDigit(Number(b.dataset.digit),b));
  const replay=$('#replay');
  if(replay) {
    replay.onclick=()=>readDigit(q.answer,replay);
    if(chime.enabled)replay.click();
  }
  $$('.answers .block').forEach(b=>b.onclick=()=>answer(b));
  $('.hint').onclick=()=>{
    const clue=level===3?q.hint:level===2?`找一找「${Shike.numbers[q.answer].han}」的積木。`:
      pictures?(q.answer===0?'沒有小苗就是 0。':`一起數一數，${digits.slice(1,q.answer+1).join('、')}！`):
      '拼音是 '+Shike.numbers[q.answer][accent]+'，再聽一次。';
    $('#response').textContent=clue;
  };
}
function answer(b) {
  if (solved) return;
  const q=questions[index], n=Number(b.dataset.value);
  $$('.answers .block').forEach(button=>button.classList.remove('retry'));
  if(n!==q.answer) {
    void b.offsetWidth;
    b.classList.add('retry');
    $('#response').textContent=level===1&&!pictures?'再聽一次，試試別塊積木！':'差一點點，再試一次吧！';
    return;
  }
  solved=true;
  $('#audio-note').textContent='';
  b.classList.add('correct');
  $$('.answers .block').forEach(button=>button.disabled=true);
  if(level===3){
    voice.stop();
    $('.equation b').innerHTML=operand(q.answer);
    const result=$('.equation b button');
    if(result)result.onclick=()=>readDigit(q.answer,result);
  }
  // 先讓孩子作答，才讀出算式答案。既有發音未結束時不重播或疊加音效。
  const answerVoice=level===3?$('.equation b button'):$('#replay');
  if(!answerVoice)chime.play();
  else if(chime.enabled && !voice.current)answerVoice.click();
  $('.plants span:not(.grown)').classList.add('grown');
  $('.plants').setAttribute('aria-label','已答對 '+(index+1)+' 題');
  const reading=level===3 ? `${q.a} ${q.op} ${q.b} = ${q.answer}` : `${q.answer} · ${Shike.numbers[q.answer][accent]}`;
  $('#response').innerHTML=icon('check')+' 答對了！ '+reading;
  $('#follow').innerHTML=`<button class="btn gold" id="advance">${index===COUNT-1?'看看小苗':'下一題'}${icon('right')}</button>`;
  $('#advance').onclick=()=>{
    if (!solved||finished)return;
    index++;
    if(index<COUNT) showQuestion(); else finish();
  };
  $('#advance').focus({preventScroll:true});
}
function finish() {
  voice.stop();
  finished=true;
  completed.add(level); prefs.save('finished',[...completed].join(','));
  $('#restart').hidden=true;
  chime.play([523,659,784,1046]);
  task.innerHTML=`<div class="win">
    <div class="seedling" aria-hidden="true"><div class="stem"><i></i><i></i></div><span></span></div>
    <h2 tabindex="-1">過關了！小苗長大了！</h2>
    <p>完成 ${COUNT} 題挑戰，已收集 ${completed.size} / 3 株小苗。</p>
    <div class="row"><button class="btn white" id="again">${icon('repeat')}再玩一次</button>
      <button class="btn gold" id="continue">${level===3?'回到地圖':'前往下一關'}${icon('right')}</button></div></div>`;
  $('.win h2').focus({preventScroll:true});
  $('#again').onclick=()=>begin(pictures);
  $('#continue').onclick=()=>level===3?showMap():introduce(level+1);
}
function askReset(exit) {
  if(finished){ showMap(); return }
  voice.stop();
  const confirm=$('#confirm'), label=exit?'回到地圖':'重新開始';
  confirm.innerHTML=`<div class="modal-inner"><h2 id="confirm-title">要${label}嗎？</h2>
    <p>這一局的答題進度會歸零。<br>已經得到的小苗會保留。</p>
    <div class="row"><button data-close class="btn white">繼續玩</button><button class="btn gold" id="yes">${label}</button></div></div>`;
  $('#yes').onclick=()=>{confirm.close(); if(exit)showMap();else begin(pictures)};
  openDialog(confirm);
}
$('#exit').onclick=()=>askReset(true);
$('#restart').onclick=()=>askReset(false);
$$('.stop').forEach(b=>b.onclick=()=>introduce(Number(b.dataset.level)));
mountAccent($('.accent'),()=>{ refreshMap();replaceQuery({accent}) });
refreshMap();
if(/^[123]$/.test(query.get('level')||'')) introduce(Number(query.get('level')));
start.addEventListener('close',()=>{if(!park.hidden)replaceQuery({accent})});
