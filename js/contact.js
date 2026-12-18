'use strict';
const form=$('#message'), draft=$('#draft');
const types={product:'商品詢問',cooperation:'合作詢問'};
const fields=[$('#name'),$('#email'),$('#body')];
const emailFormat=/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
const hasRecipient=emailFormat.test(Shike.contactEmail);
const initial=new URLSearchParams(location.search).get('topic');
if(Object.hasOwn(types,initial))form.elements.topic.value=initial;
if(hasRecipient)$('#delivery').textContent='請先預覽內容，再用您的郵件程式寄出。';
function promptMessage() {
  $('#body').placeholder=form.elements.topic.value==='product'
    ?'想了解哪一種積木或玩法呢？':'請簡單介紹活動、時間與希望合作的方式。';
}
promptMessage();
form.onchange=promptMessage;
// 對空白和格式錯誤分別提供提示，不收集或儲存兒童資料。
function validate(field) {
  const value=field.value.trim();
  let warning='';
  if(!value)warning={name:'請填寫稱呼。',email:'請填寫電子信箱。',body:'請寫下想詢問的內容。'}[field.id];
  else if(field.type==='email' && (field.validity.typeMismatch || !emailFormat.test(value)))warning='請確認信箱格式，例如 name@example.com。';
  field.setAttribute('aria-invalid',String(!!warning));
  $('#'+field.id+'-error').textContent=warning;
  return !warning;
}
fields.forEach(field=>{
  field.onblur=()=>validate(field);
  field.oninput=()=>{ if(field.getAttribute('aria-invalid')==='true') validate(field) };
});
let objectURL;
form.onsubmit=e=>{
  e.preventDefault();
  const bad=fields.filter(field=>!validate(field));
  if(bad.length){bad[0].focus();return}
  const [name,email,body]=fields.map(field=>field.value.trim());
  const title='蒔客｜'+types[form.elements.topic.value];
  const letter=title+'\n'+name+'　'+email+'\n\n'+body;
  $('#letter').textContent=letter;
  $('#feedback').textContent='';
  $('#draft-note').textContent=hasRecipient?'尚未寄出。請在郵件程式內確認收件人並寄送。':'尚未設定收件信箱。可複製或下載這封信，尚未寄出。';
  objectURL=URL.createObjectURL(new Blob(['\ufeff',letter],{type:'text/plain;charset=utf-8'}));
  $('#save').href=objectURL;
  if(hasRecipient) {
    $('#email-link').hidden=false;
    $('#email-link').href='mailto:'+Shike.contactEmail+'?subject='+encodeURIComponent(title)+'&body='+encodeURIComponent(letter);
  }
  openDialog(draft);
};
draft.onclose=()=>URL.revokeObjectURL(objectURL);
$('#copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText($('#letter').textContent);
    $('#feedback').textContent='已複製詢問信。';
  }catch{
    const range=document.createRange();range.selectNodeContents($('#letter'));
    const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
    $('#feedback').textContent='已選取草稿，請使用裝置的複製功能。';
  }
};
