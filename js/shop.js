'use strict';
(() => {
  const price=980;
  const money=n=>'NT$'+n.toLocaleString('zh-TW');
  const labels={cart:'購物車',checkout:'填寫資料',review:'確認訂單',done:'模擬訂單完成'};
  const originalTitle=document.title;
  let cart=cartCount(), amount=1, direct=0, stage='', receipt='', confirmed=false;
  const form=$('#shipping');
  const count=()=>direct||cart;
  $('#price').textContent=money(price);
  $('#unit').textContent=money(price)+' ／ 組';

  // The gallery shows two views of one kit.
  $$('.thumbs button').forEach(button=>{
    button.onclick=()=>{
      const selected=button.querySelector('img');
      $('#productImage').src=selected.src;
      $('#productImage').alt=selected.alt;
      $$('.thumbs button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    };
  });
  $('#zoomImage').onclick=()=>{
    const large=$('#galleryModal img');
    large.src=$('#productImage').src;
    large.alt=$('#productImage').alt;
    openDialog($('#galleryModal'));
  };

  function stepper(el,change){
    el.className='stepper';
    el.innerHTML='<button aria-label="減少數量" type="button">−</button><output aria-label="數量"></output><button aria-label="增加數量" type="button">＋</button>';
    const [minus,out,plus]=el.children;
    minus.onclick=()=>change(-1);
    plus.onclick=()=>change(1);
    return n=>{
      out.value=n;
      minus.disabled=n<=1;plus.disabled=n>=99;
    };
  }
  const productQty=stepper($('#productStepper'),delta=>{
    amount+=delta; productQty(amount); $('#limit').textContent='';
  });
  const cartQty=stepper($('#bagStepper'),delta=>saveCart(cart+delta));
  function saveCart(quantity){
    cart=quantity;
    prefs.save(cartKey,String(cart));
    update();
  }
  function update(){
    paintCart(cart);
    $('#count').textContent=cart;
    productQty(amount); cartQty(cart);
    $('#bagLine').hidden=!cart;
    $('#empty').hidden=!!cart;
    $('#bill').hidden=!count();
    $('#summary').textContent='NFC 客語數字互動啟蒙積木 × '+count();
    $('#sub').textContent=$('#total').textContent=money(price*count());
  }
  function go(name){
    history.pushState({direct:['checkout','review'].includes(name)?direct:0},'',name?'#'+name:location.pathname);
    render();
  }
  function render(){
    let name=location.hash.slice(1);
    const qty=history.state?.direct;
    direct=Number.isInteger(qty)&&qty>0&&qty<=99 ? qty : 0;
    if(!Object.hasOwn(labels,name)) name='';
    if(name==='done'&&!receipt)name='';
    if(name==='review'&&!confirmed)name='checkout';
    if((name==='checkout'||name==='review')&&!count()) name='cart';
    if(location.hash!==(name?'#'+name:''))history.replaceState({direct},'',name?'#'+name:location.pathname);
    if(!name||name==='cart'){direct=0;confirmed=false}
    stage=name;
    $('#itemPage').hidden=!!name;
    $('#orderPage').hidden=!name;
    document.title=name?labels[name]+'｜蒔客小舖':originalTitle;
    $('#crumb').textContent=name?'　/　'+labels[name]:'';
    $('#orderTitle').textContent=labels[name]||'';
    $('#bagPanel').hidden=name!=='cart';
    form.hidden=name!=='checkout';
    $('#review').hidden=name!=='review';
    $('#done').hidden=name!=='done';
    $('.checkout-grid').hidden=name==='done';
    $$('.steps li').forEach((li,i)=>{
      if(Object.keys(labels)[i]===name) li.setAttribute('aria-current','step');
      else li.removeAttribute('aria-current');
    });
    $('#message').textContent=name==='done'?'':name==='cart'?'期末展示用，購物車只儲存在這台裝置。':'本次為模擬結帳，不會扣款或出貨。';
    $('#proceed').textContent=name==='cart'?'前往結帳':name==='checkout'?'核對訂單':'確認模擬下單';
    $('#back').textContent=name==='review'?'返回修改':name==='cart'||direct?'繼續選購':'返回購物車';
    $('#limit').textContent='';
    update();
    window.scrollTo({top:0,behavior:'instant'});
    if(name)$('#orderTitle').focus({preventScroll:true});
  }
  $('#add').onclick=()=>{
    if(cart+amount>99){$('#limit').textContent='每筆最多 99 組，請先調整購物車數量。';return}
    saveCart(cart+amount); amount=1; go('cart');
    $('#message').textContent='已加入購物車。這是期末展示，不會扣款或出貨。';
  };
  $('#buy').onclick=()=>{ direct=amount;confirmed=false;go('checkout') };
  $('#remove').onclick=()=>{ saveCart(0);$('#message').textContent='已移除積木禮盒。' };
  const pickup=()=>$('#method').selectedIndex===1;
  function destination(){
    $('#destLabel').textContent=pickup()?'取貨門市':'收件地址';
    $('#destination').placeholder=pickup()?'請輸入示範門市名稱':'請輸入示範地址';
  }
  function sampleAddress(){
    return pickup()?'蒔客示範門市':'苗栗縣示範鄉小石虎路 123 號';
  }
  $('#method').onchange=()=>{
    destination();
    const where=$('#destination');
    where.value=['蒔客示範門市','苗栗縣示範鄉小石虎路 123 號'].includes(where.value)?sampleAddress():'';
  };
  $('#fill').onclick=()=>{
    $('#recipient').value='小石虎';
    $('#phone').value='0900000000';
    $('#destination').value=sampleAddress();
  };
  form.addEventListener('input',()=>{confirmed=false});
  form.onsubmit=e=>{
    e.preventDefault();
    if(stage!=='checkout'||!count())return;
    const list=$('#review dl');
    list.replaceChildren();
    for(const label of form.querySelectorAll('label')){
      const field=label.querySelector('input,select');
      const term=document.createElement('dt'),value=document.createElement('dd');
      term.textContent=label.firstChild.textContent;
      value.textContent=field.value.trim();
      list.append(term,value);
    }
    confirmed=true;
    go('review');
  };
  function finish(){
    if(!confirmed || !count() || stage!=='review')return;
    confirmed=false;
    const code='DEMO-'+Date.now().toString(36).toUpperCase();
    receipt='示範單號 '+code+'\nNFC 客語數字互動啟蒙積木 × '+count()+'\n'+$('#method').value+' · '+$('#pay').value+'\n總計 '+money(price*count());
    $('#receipt').textContent=receipt;
    if(!direct)saveCart(0);
    direct=0;amount=1;
    form.reset();destination();$('#review dl').replaceChildren();
    history.replaceState(null,'','#done');
    render();
  }
  $('#proceed').onclick=()=>{
    if(stage==='cart'&&cart)go('checkout');
    else if(stage==='checkout')form.requestSubmit();
    else if(stage==='review')finish();
  };
  $('#revise').onclick=()=>go('checkout');
  $('#back').onclick=()=>go(stage==='review'?'checkout':stage==='cart'||direct?'':'cart');
  function resync(){
    const stored=cartCount();
    if(stored===cart)return;
    cart=stored;
    if(!direct && ['review','checkout'].includes(stage)){
      go('cart');
      $('#message').textContent='購物車已在其他分頁更新，請再確認數量。';
    }else update();
  }
  window.addEventListener('storage',resync);
  $('.skip').onclick=e=>{
    e.preventDefault();
    const heading=stage?$('#orderTitle'):$('#itemPage h1');
    heading.focus();
  };
  window.addEventListener('pageshow',e=>{if(e.persisted)resync()});
  window.addEventListener('hashchange',render);
  render();
})();
