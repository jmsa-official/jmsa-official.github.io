const bar=document.querySelector('.fixed');
const hide=[...document.querySelectorAll('.hero,#price,figure,#access,footer')];
const io=new IntersectionObserver(es=>{bar.style.display=hide.some(el=>{const r=el.getBoundingClientRect();return r.top<innerHeight&&r.bottom>innerHeight-70;})?'none':'';},{threshold:[0,.05,.5,1]});
hide.forEach(el=>io.observe(el));
addEventListener('scroll',()=>{bar.style.display=hide.some(el=>{const r=el.getBoundingClientRect();return r.top<innerHeight&&r.bottom>innerHeight-70;})?'none':'';},{passive:true});
