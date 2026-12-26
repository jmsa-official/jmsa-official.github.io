const els=document.querySelectorAll('main section, .hero-photo');
els.forEach(e=>e.classList.add('reveal'));
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
els.forEach(e=>io.observe(e));
