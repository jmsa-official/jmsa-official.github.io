// 動きD3：スクロールするとヘッダーが細くなる
const header = document.getElementById('header');
const onScroll = () => header.classList.toggle('is-small', window.scrollY > 40);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// 動きA1：画面に入ったら、ふわっと出る（並んでいるものは0.06秒ずつずらす）
const items = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const siblings = [...e.target.parentElement.children].filter((el) => el.classList.contains('reveal'));
      e.target.style.transitionDelay = `${Math.max(0, siblings.indexOf(e.target)) * 0.06}s`;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => io.observe(el));
} else {
  items.forEach((el) => el.classList.add('is-in'));
}
