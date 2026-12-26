// 章のフェードイン（動きはこれ1種だけ）
(function () {
  var els = document.querySelectorAll("main section, .hero");
  if (!("IntersectionObserver" in window)) return;
  els.forEach(function (el) { el.classList.add("reveal"); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
    });
  }, { threshold: 0.05 });
  els.forEach(function (el) { io.observe(el); });
})();
