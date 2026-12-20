// スマホのメニューの開け閉め
const b=document.querySelector('.burger'),n=document.getElementById('nav');
const setNav=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'閉じる':'メニュー'};
b.addEventListener('click',()=>setNav(!n.classList.contains('open')));
n.addEventListener('click',()=>setNav(false));

// ふわっと出る
const io=new IntersectionObserver(es=>es.filter(e=>e.isIntersecting).forEach((e,i)=>{
  e.target.style.transitionDelay=i*.06+'s';e.target.classList.add('in');io.unobserve(e.target)}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));

// 当日の流れ：読んでいる順番に合わせて絵を替える
const pics=[...document.querySelectorAll('.flow-pics img')];
const so=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const now=pics.find(p=>p.classList.contains('on')),next=pics.find(p=>p.dataset.p===e.target.dataset.p);
  if(now===next)return;
  pics.forEach(p=>p.classList.remove('was'));
  now.classList.replace('on','was');next.classList.add('on')}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('.steps li').forEach(e=>so.observe(e));

// 院長の話：読み進むと、部屋に朝の光が入る ／ スマホの予約ボタンを出す
const st=document.getElementById('story'),bar=document.querySelector('.bar'),cl=document.getElementById('reserve');
let t=false;
const onS=()=>{t=false;const r=st.getBoundingClientRect(),h=innerHeight;
  st.style.setProperty('--d',Math.min(1,Math.max(0,-r.top/(r.height-h))).toFixed(3));
  bar.classList.toggle('on',cl.getBoundingClientRect().top>h*.6)};
addEventListener('scroll',()=>{if(!t){t=true;requestAnimationFrame(onS)}},{passive:true});onS();
