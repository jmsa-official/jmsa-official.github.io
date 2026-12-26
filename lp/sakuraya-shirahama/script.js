const bar=document.querySelector('.fixed');
const hideTargets=document.querySelectorAll('.access,footer');
if(bar&&'IntersectionObserver'in window){
 const io=new IntersectionObserver(es=>{bar.style.display=es.some(e=>e.isIntersecting)&&innerWidth<=640?'none':'';},{threshold:.08});
 hideTargets.forEach(t=>io.observe(t));
}
