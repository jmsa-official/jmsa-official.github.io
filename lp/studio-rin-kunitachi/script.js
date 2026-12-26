const bar=document.querySelector('.fixedbar');
const targets=[document.querySelector('#reserve'),document.querySelector('footer')].filter(Boolean);
if(bar&&targets.length){
  const io=new IntersectionObserver(es=>{
    bar.classList.toggle('hidden',es.some(e=>e.isIntersecting)||targets.some(t=>{const r=t.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0;}));
  },{threshold:0});
  targets.forEach(t=>io.observe(t));
}
