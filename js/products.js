'use strict';
const library = [
  {name:'數字積木',image:'numbers',color:'honey',tag:'0 ～ 9',intro:'從 0 到 9，每塊積木對應一張客語數字卡。挑一個數字，看看中文、客語拼音和聲調。',activity:'找出和你年齡一樣的數字，再請家人用客語說說看。',action:'打開數字卡',link:'learn.html',choices:'0123456789'},
  {name:'運算積木',image:'math',color:'mint',tag:'＋ － × ÷',intro:'把加、減、乘、除放在兩個數字中間，就能排出一道小算式。',activity:'先拿 2 塊，再拿 1 塊。把它們合起來，數一數一共有幾塊？',action:'玩小小運算家',link:'play.html?level=3',choices:'＋－×÷'},
  {name:'客語音節積木',image:'sound',color:'sky',tag:'四縣腔・海陸腔',intro:'點一塊積木，比較兩種腔調。和家人一起念，再到樂園地圖找找看，哪裡有山、水和田？',activity:'選一個字，看它的客語拼音。',action:'到樂園找一找',link:'play.html',choices:Shike.sounds.map(s=>s.han)},
  {name:'包裝與收納',image:'box',color:'peach',tag:'積木的家',intro:'提盒打開後就是積木的小房間，玩完可以按種類收回盒子裡。',activity:'一人找數字，一人找運算符號。最後一起數一數，檢查有沒有小積木還沒回家。',action:'詢問商品',link:'contact.html?topic=product'}
];
const operations=[
  ['加法','2 ＋ 1 ＝ 3','把兩顆種子和一顆種子合在一起。'],
  ['減法','4 － 1 ＝ 3','四顆種子種下一顆，還有幾顆？'],
  ['乘法','2 × 3 ＝ 6','三個花盆各放兩顆種子，一共六顆。'],
  ['除法','6 ÷ 2 ＝ 3','六顆種子平分給兩個人，每人三顆。']
];
const detail=$('#detail');
function inspect(item) {
  detail.innerHTML=`<div class="modal-inner ${item.color}">
    <button class="circle" data-close aria-label="關閉圖鑑">${icon('close')}</button>
    <img src="assets/products/${item.image}.webp" alt="">
    <h2 id="detail-title">${item.name}</h2>
    <p>${item.intro}</p>
    <div class="choose"></div>
    <div class="activity" aria-live="polite">${item.activity}</div>
    <a id="try" class="btn" href="${item.link}">${item.action}${icon('right')}</a></div>`;
  [...item.choices||''].forEach((label,i)=>{
    const b=document.createElement('button');
    b.textContent=label;
    b.setAttribute('aria-pressed',false);
    b.onclick=()=>{
      $$('.choose button').forEach(btn=>btn.setAttribute('aria-pressed',btn===b));
      chime.play([490+i*35]);
      if (item.image==='numbers') {
        const entry=Shike.numbers[i];
        $('.activity').textContent=`${entry.han}　四縣腔 ${entry.sixian}　海陸腔 ${entry.hailu}`;
        $('#try').href='learn.html?number='+i;
      } else if (item.image==='sound') {
        const sound=Shike.sounds[i];
        $('.activity').innerHTML=`<b>${sound.han}　四縣腔 ${sound.sixian}　海陸腔 ${sound.hailu}</b><br>
          <a href="https://hakkadict.moe.edu.tw/search_result?id=${sound.id}" rel="noopener noreferrer" target="_blank">到教育部辭典聽發音 ↗</a>`;
      } else {
        const [name,sample,hint]=operations[i];
        $('.activity').innerHTML=`<b>${name}　${sample}</b><br>${hint}`;
      }
    };
    $('.choose').append(b);
  });
  openDialog(detail);
}
for (const item of library) {
  const entry=document.createElement('button');
  entry.className='product '+item.color;
  entry.setAttribute('aria-haspopup','dialog');
  entry.innerHTML=`<img src="assets/products/${item.image}.webp" alt=""><b>${item.name}</b><span>${item.tag}</span>
    <span class="more">看看玩法 ${icon('next')}</span>`;
  entry.onclick=()=>inspect(item);
  $('#library').append(entry);
}
