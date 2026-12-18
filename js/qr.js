'use strict';
// 在目前裝置產生網址與圖碼，不將學習紀錄或網址送至外站。
const qrButton=$('#qr');
if(!/^https?:$/.test(location.protocol)) {
  qrButton.hidden=true;
} else {
  const share=document.createElement('dialog');
  share.setAttribute('aria-labelledby','share-title');
  share.className='qr-sheet';
  document.body.append(share);
  qrButton.onclick=()=>{
    const link=new URL(page==='learn'?location.href:$('.guide a').href);
    const n=link.searchParams.get('number');
    const name=Shike.accents[link.searchParams.get('accent')];
    const code=qrcode(0,'M');
    code.addData(link.href);code.make();
    share.innerHTML=`<div class="modal-inner">
       <button class="circle" data-close aria-label="關閉 QR Code">${icon('close')}</button>
       <h2 id="share-title">${n} 號學習卡</h2>
       <p>${name} · 手機掃描開啟</p>
       <div class="qr-image" role="img" aria-label="${n} 號學習卡網址的 QR Code">${code.createSvgTag(5)}</div>
       <p class="note">手機需要能連到這個網址。私人預覽須先登入，電腦的 localhost 網址僅限本機開啟。</p>
       <input type="text" aria-label="學習卡網址" readonly>
       <button class="btn" id="copy-url">複製網址</button><div role="status"></div>
       </div>`;
    const field=$('input',share);
    field.value=link.href;
    $('#copy-url').onclick=async()=>{
      try {
        await navigator.clipboard.writeText(link.href);
        $('[role=status]',share).textContent='已複製學習卡網址。';
      } catch {
        field.focus();field.select();
        $('[role=status]',share).textContent='請使用裝置的複製功能。';
      }
    };
    openDialog(share);
  };
}
