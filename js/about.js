'use strict';
const stories = [
  ['品牌故事','阿婆，這個怎麼說？','images/family.webp','阿婆和孫女在三合院前一起玩積木',
   '阿婆把一塊黃色積木遞給小孫女。小孫女接過來，指著上面的「1」問，這個用客話怎麼說？',
   '阿婆說一次，孩子跟著念一次。積木越疊越高，一家人說的客話也越來越多。這就是蒔客想留住的時光。'],
  ['品牌理念','蒔下一顆客語種子','characters/tiger.webp','小石虎的頭頂長出一對綠葉',
   '「蒔」有栽種的意思，「客」是我們想和孩子一起說的客家話。像小石虎頭上的嫩芽，語言也需要一點一滴的照顧。',
   '碰一塊積木，數一數手邊的東西，再試著開口。不用一次記住全部，今天多說一個數字就很棒！'],
  ['標誌設計','找找藏起來的數字','logo/shike.svg','蒔客彩色標誌裡的積木、數字、感應波紋與綠芽',
   '小石虎在「蒔客」兩個字裡藏了積木、數字和嫩芽。你找得到綠色的 8 和藍色的 3 嗎？',
   '上方的積木排成屋頂，像家人一起玩耍的家。右邊的三道波紋代表 NFC 感應，提醒你拿手機碰一碰。'],
  ['親子共學','把客話帶回家','characters/read.webp','小石虎捧著藍色繪本開心閱讀',
   '晚餐前，和孩子一起數一數要擺幾副碗筷。請長輩用家裡熟悉的客話說一次，再輪到小朋友說。',
   '不同家庭的腔調可能不一樣。翻開數字卡，比比看四縣腔和海陸腔的拼音，再問問家人平常怎麼說。']
];
let current=0;
function turn(step) {
  current=(step+stories.length)%stories.length;
  const [chapter,title,img,alt,...text]=stories[current];
  $('#story').innerHTML=`<div class="picture p${current}"><img src="assets/${img}" alt="${alt}"></div>
    <div class="story-copy"><span class="kicker">${icon('leaf')}0${current+1}　${chapter}</span>
      <h2>${title}</h2>${text.map(p=>`<p>${p}</p>`).join('')}</div>`;
  $$('#pages button').forEach((b,i)=>b.setAttribute('aria-pressed',i===current));
}
stories.forEach(([title],i)=>{
  const b=document.createElement('button');
  b.textContent=i+1;
  b.setAttribute('aria-label','第 '+(i+1)+' 頁，'+title);
  b.onclick=()=>turn(i);
  $('#pages').append(b);
});
$('#previous').onclick=()=>turn(current-1);
$('#next').onclick=()=>turn(current+1);
$('.storybook').addEventListener('keydown',e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)) turn(current+(e.key==='ArrowLeft'?-1:1));
});
turn(0);
