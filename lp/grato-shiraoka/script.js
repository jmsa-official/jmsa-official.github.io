(function () {
  var targets = document.querySelectorAll(".section, .core");
  if (!("IntersectionObserver" in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  targets.forEach(function (t) {
    t.classList.add("reveal");
    io.observe(t);
  });
})();
