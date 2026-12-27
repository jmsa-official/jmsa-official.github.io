const bar=document.querySelector('.fixed');
const access=document.getElementById('access');
const footer=document.querySelector('footer');
function toggle(){
  if(!bar)return;
  const near=[access,footer].some(el=>{if(!el)return false;const r=el.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0;});
  bar.classList.toggle('hide',near);
}
addEventListener('scroll',toggle,{passive:true});toggle();
