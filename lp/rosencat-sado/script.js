const bar=document.querySelector('.fixedbar');
const access=document.getElementById('access');
if(bar&&access&&'IntersectionObserver' in window){
  new IntersectionObserver(es=>{bar.style.display=es[0].isIntersecting?'none':'';}).observe(access);
}
