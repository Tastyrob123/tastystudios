/* Robert 17.12.2026: Ziegelwand fährt beim Scrollen nach unten (nur transform, nur solange im Bild) */
(function () {
  var W = [].slice.call(document.querySelectorAll('.tp-wand i')); if (!W.length) return;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)'), uhr = 0, an = new Set();
  function lauf() {
    uhr = 0; if (still.matches) return; var vh = window.innerHeight;
    an.forEach(function (i) { var r = i.parentNode.getBoundingClientRect(); var p = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height))); i.style.transform = 'translate3d(0,' + (p * 260).toFixed(1) + 'px,0)'; });
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (e) { e.forEach(function (x) { if (x.isIntersecting) an.add(x.target.firstChild); else an.delete(x.target.firstChild); }); lauf(); }, { rootMargin: '200px 0px' });
    W.forEach(function (i) { io.observe(i.parentNode); });
  } else W.forEach(function (i) { an.add(i); });
  window.addEventListener('scroll', function () { if (!uhr) uhr = requestAnimationFrame(lauf); }, { passive: true });
  window.addEventListener('resize', function () { if (!uhr) uhr = requestAnimationFrame(lauf); });
})();
