(function(){
  var words=["返信の下書き","会議メモの整理","SNS・ブログ発信","見積・請求の補助","日報・報告の整理","社内ルールの相談窓口","資料づくりの下準備","社長の右腕AI"];
  var track=document.getElementById('ticker');var html='';
  for(var r=0;r<2;r++){words.forEach(function(w){html+='<span>'+w+'</span>';});}
  if(track)track.innerHTML=html;

  var btn=document.getElementById('menu-btn'),mnav=document.getElementById('main-nav');
  function menu(o){mnav.classList.toggle('open',o);btn.setAttribute('aria-expanded',o);btn.setAttribute('aria-label',o?'メニューを閉じる':'メニューを開く');}
  btn.addEventListener('click',function(){menu(!mnav.classList.contains('open'));});
  mnav.addEventListener('click',function(e){if(e.target.closest('a'))menu(false);});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')menu(false);});
  var bar=document.querySelector('.sticky-cta');
  function seen(q){var e=document.querySelector(q);if(!e||!e.offsetWidth)return false;var b=e.getBoundingClientRect();return b.top<innerHeight&&b.bottom>0;}
  function sticky(){bar.classList.toggle('off',scrollY<innerHeight*.5||seen('.hero .cta-row')||seen('#contact')||seen('footer'));}
  addEventListener('scroll',sticky,{passive:true});addEventListener('resize',sticky);addEventListener('hashchange',function(){setTimeout(sticky,60);});sticky();

  document.querySelectorAll('.drop-panel a').forEach(function(a){
    a.addEventListener('click',function(){document.getElementById('nav-drop').removeAttribute('open');});
  });
  document.addEventListener('click',function(e){
    var drop=document.getElementById('nav-drop');
    if(drop&&drop.hasAttribute('open')&&!drop.contains(e.target)){drop.removeAttribute('open');}
  });
})();
