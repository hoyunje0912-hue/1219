'use strict';
// NFC 標籤以標準網址進入，僅接受單一數字與已支援的腔調。
let number=/^[0-9]$/.test(query.get('number') || '') ? Number(query.get('number')) : 1;
const entries=[null,10057,12821,14170,16228,12698,11667,13843,null,8802];
function showReference(error=false) {
  const id=entries[number];
  const href=id ? `https://hakkadict.moe.edu.tw/search_result?id=${id}&accent=${accent==='hailu'?2:1}`
    : 'https://www.moedict.tw/:'+encodeURIComponent(Shike.numbers[number].han);
  $('#listen').innerHTML=`<a class="btn" href="${href}" target="_blank" rel="noopener noreferrer">${icon(id?'audio':'book')}${id?'到辭典聽發音':'查客語萌典'} ↗</a>
    <p class="note" role="status"><b>看圖試玩</b> · ${error?'錄音暫時無法播放':'本站尚未收錄這段發音'}，可和家人一起念。</p>`;
}
function showCard(n) {
  number=(n+10)%10;
  voice.stop();
  const item=Shike.numbers[number];
  $('#number').innerHTML=`${block(number,false)}<div class="reading"><h2>${item.han}</h2><strong>${item[accent]}</strong>${garden(number)}</div>`;
  $$('.shelf button').forEach((b,i)=>b.setAttribute('aria-pressed',number===i));
  if (Shike.audioPath(accent,number)) {
    $('#listen').innerHTML=`<button class="btn" aria-pressed="false">${icon('audio')}${wave}聽發音</button><p class="note">聽聽${Shike.accents[accent]}怎麼說，換你跟著念一次！</p>`;
    const btn=$('#listen button');
    btn.onclick=()=>voice.play(number,btn,()=>showReference(true));
  } else showReference();
  $('#practice').href='play.html?level=2&accent='+accent;
  replaceQuery({number,accent});
}
$('.shelf').innerHTML=Shike.numbers.map((_,n)=>block(n)).join('');
$$('.shelf button').forEach((b,i)=>b.onclick=()=>{ chime.play([390+36*i]); showCard(i) });
$('#prev').onclick=()=>showCard(number-1);
$('#next').onclick=()=>showCard(number+1);
mountAccent($('.accent'),()=>showCard(number));
showCard(number);
