// スマホの固定バーは、ご予約と行き方の章（とフッター）が見えている間は隠します。
(function () {
  var bar = document.querySelector(".fixed-bar");
  var targets = [document.getElementById("access"), document.querySelector("footer")].filter(Boolean);
  if (!bar || !targets.length || !("IntersectionObserver" in window)) return;
  var visible = new Set();
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    });
    bar.classList.toggle("is-hidden", visible.size > 0);
  }, { threshold: 0 });
  targets.forEach(function (target) { observer.observe(target); });
})();
