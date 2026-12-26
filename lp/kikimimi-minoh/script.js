const f=document.querySelector('.fixed'),a=document.querySelector('#access'),ft=document.querySelector('footer');
function t(){if(!f)return;const r=a.getBoundingClientRect(),r2=ft.getBoundingClientRect();f.style.display=(r.top<innerHeight&&r2.bottom>0)?'none':'';}
addEventListener('scroll',t,{passive:true});t();
