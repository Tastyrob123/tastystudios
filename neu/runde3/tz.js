/* Startseiten-Abschnitt «Drei Bündel»: Auftritt, sobald er im Bild ist. Mit ?wahl lassen sich die Fassungen mit ← → durchschalten (Robert 14.12.2026) */
(function () {
  var s = document.querySelector('.bu-tz'); if (!s) return;
  var io, uhren = [];
  function zeig() {
    s.classList.remove('da'); void s.offsetWidth;
    if (!('IntersectionObserver' in window)) { s.classList.add('da'); return; }
    if (io) io.disconnect();
    io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { s.classList.add('da'); io.disconnect(); } }, { threshold: .12 });
    io.observe(s);
  }
  function init() {
    uhren.forEach(clearInterval); uhren = [];
    var f = [].slice.call(s.querySelectorAll('.bu-tz-f')), a = [].slice.call(s.querySelectorAll('.bu-tz-l a'));
    function vorn(i) { f.forEach(function (x, j) { x.classList.toggle('vorn', j === i); }); a.forEach(function (x, j) { x.classList.toggle('an', j === i); }); }
    a.forEach(function (x, i) { x.addEventListener('mouseenter', function () { vorn(i); }); x.addEventListener('focus', function () { vorn(i); }); });
    if (f.length) vorn(2);
    [].forEach.call(s.querySelectorAll('[data-zyklus]'), function (z) {
      var n = +z.getAttribute('data-zyklus') || 3, i = 0, auto = z.hasAttribute('data-auto'), u;
      function setz(k) { i = k; [].forEach.call(z.querySelectorAll('[data-zi]'), function (e) { e.classList.toggle('an', +e.getAttribute('data-zi') === k); }); }
      function lauf() { if (!auto) return; clearInterval(u); u = setInterval(function () { setz((i + 1) % n); }, 5200); uhren.push(u); }
      [].forEach.call(z.querySelectorAll('[data-zt]'), function (t) {
        var k = +t.getAttribute('data-zt');
        t.addEventListener('mouseenter', function () { setz(k); lauf(); });
        t.addEventListener('focus', function () { setz(k); lauf(); });
        if (t.tagName === 'BUTTON') t.addEventListener('click', function () { setz(k); lauf(); });
      });
      setz(0); lauf();
    });
    px = [].slice.call(s.querySelectorAll('[data-px]')); pxLauf();
    [].forEach.call(s.querySelectorAll('.tn4 figcaption'), function (c) {
      if (!('IntersectionObserver' in window)) { c.classList.add('da'); return; }
      var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { c.classList.add('da'); o.disconnect(); } }, { threshold: .4 }); o.observe(c);
    });
    /* Robert 16.12.2026: die Kacheln schweben erst hoch, wenn sie selbst ins Bild kommen */
    [].forEach.call(s.querySelectorAll('.tn4-f'), function (g) {
      if (!('IntersectionObserver' in window)) { g.classList.add('da'); return; }
      var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { g.classList.add('da'); o.disconnect(); } }, { threshold: .15 }); o.observe(g);
    });
    zeig();
  }
  /* Parallax (Robert 16.12.2026): die drei Fenster ziehen beim Scrollen unterschiedlich schnell, nur transform, nur solange der Abschnitt im Bild ist */
  var px = [], pxUhr = 0, still = window.matchMedia('(prefers-reduced-motion: reduce)'), schmal = window.matchMedia('(max-width: 860px)');
  function pxLauf() {
    pxUhr = 0; if (!px.length || still.matches || schmal.matches) return;
    var r = s.getBoundingClientRect(), vh = window.innerHeight; if (r.bottom < -200 || r.top > vh + 200) return;
    /* Robert 16.12.2026: beim Hereinkommen bleiben die Kacheln stehen, erst beim Verlassen des Abschnitts ziehen sie in die Überschrift */
    var q = Math.min(.6, Math.max(0, -r.top / vh));
    px.forEach(function (e) { e.style.transform = 'translate3d(0,' + (-q * (+e.getAttribute('data-px')) * 1500).toFixed(1) + 'px,0)'; });
  }
  window.addEventListener('scroll', function () { if (!pxUhr) pxUhr = requestAnimationFrame(pxLauf); }, { passive: true });
  window.addEventListener('resize', function () { if (!pxUhr) pxUhr = requestAnimationFrame(pxLauf); });
  init();
  var T = [].slice.call(document.querySelectorAll('template[data-tz]'));
  var q = new URLSearchParams(location.search);
  if (!q.has('wahl') || !T.length) return;
  var k = Math.max(1, Math.min(T.length, parseInt(q.get('wahl'), 10) || 1)) - 1;
  /* Blau (Robert 16.12.2026): ↑ ↓ schaltet jede Fassung zwischen Braun und Blau, die Fenster zeigen dann das blaue Kontrollpanel */
  var blau = q.get('farbe') === 'blau';
  function faerbe() {
    s.classList.toggle('tz-blau', blau);
    [].forEach.call(s.querySelectorAll('img'), function (b) {
      var a = b.getAttribute('src'); if (!a) return;
      function um(x) { return blau ? x.replace(/panel-(oben|mitte|fb)-(1200|2400)/g, 'panel-$1-navy-$2') : x.replace(/panel-(oben|mitte|fb)-navy-/g, 'panel-$1-'); }
      var n = um(a); if (n !== a) b.setAttribute('src', n);
      var ss = b.getAttribute('srcset'); if (ss && um(ss) !== ss) b.setAttribute('srcset', um(ss));
    });
  }
  var tafel = document.createElement('div'); tafel.className = 'tz-wahl'; document.body.appendChild(tafel);
  function setze(n) {
    k = (n + T.length) % T.length;
    s.innerHTML = T[k].innerHTML; faerbe(); init();
    if (!tafel.firstChild) tafel.innerHTML = '<button type="button" data-tzr="-1" aria-label="Vorige Fassung">←</button><span></span><button type="button" data-tzr="1" aria-label="Nächste Fassung">→</button><button type="button" data-tzf="1" aria-label="Braun oder Blau">↑↓</button>';
    tafel.querySelector('span').textContent = T[k].getAttribute('data-name') + ' · ' + (k + 1) + ' / ' + T.length + ' · ' + (blau ? 'Blau' : 'Braun');
    q.set('wahl', k + 1); if (blau) q.set('farbe', 'blau'); else q.delete('farbe'); history.replaceState(null, '', '?' + q.toString() + location.hash);
  }
  tafel.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.hasAttribute('data-tzf')) { blau = !blau; setze(k); } else setze(k + (+b.getAttribute('data-tzr'))); });
  document.addEventListener('keydown', function (e) { if (e.target.closest && e.target.closest('input,textarea')) return; if (e.key === 'ArrowRight') setze(k + 1); else if (e.key === 'ArrowLeft') setze(k - 1); else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); blau = !blau; setze(k); } });
  setze(k);
  if (!location.hash) setTimeout(function () { s.scrollIntoView(); }, 300);
})();
/* Robert 16.12.2026: die Tapete im Hero fährt beim Scrollen langsam nach unten, nur transform, nur solange der Hero im Bild ist */
(function () {
  var g = document.querySelector('#auftakt .r-glow'); if (!g) return;
  var h = g.parentElement, uhr = 0, still = window.matchMedia('(prefers-reduced-motion: reduce)');
  g.style.willChange = 'transform';
  function lauf() {
    uhr = 0; if (still.matches) { g.style.transform = ''; return; }
    var y = window.scrollY, hh = h.offsetHeight; g.classList.toggle('wand-ruht', y > hh + 100); if (y > hh + 100) return;
    g.style.transform = 'translate3d(0,' + (Math.max(0, y) * .45).toFixed(1) + 'px,0)';
  }
  window.addEventListener('scroll', function () { if (!uhr) uhr = requestAnimationFrame(lauf); }, { passive: true });
  lauf();
})();
