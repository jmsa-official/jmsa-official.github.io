(function(){
  var bar=document.querySelector('.fixed-bar');
  if(!bar||!('IntersectionObserver' in window))return;
  var targets=[document.getElementById('access'),document.querySelector('footer')].filter(Boolean);
  var visible=new Set();
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting)visible.add(e.target);else visible.delete(e.target);
    });
    bar.classList.toggle('hidden',visible.size>0);
  },{threshold:0.08});
  targets.forEach(function(t){io.observe(t);});
})();
