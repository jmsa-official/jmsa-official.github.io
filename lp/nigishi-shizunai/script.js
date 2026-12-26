// 見本ページ用。固定ボタンはフッターが見えたら隠す。
(function(){var f=document.querySelector('.fixed'),ft=document.querySelector('footer');if(!f||!ft||!('IntersectionObserver'in window))return;new IntersectionObserver(function(e){f.style.display=e[0].isIntersecting?'none':'';}).observe(ft);})();
