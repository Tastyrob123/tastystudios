/* Hintergrund im Auftakt: mit ?wahl 20 Fassungen, mit ← → umschalten. Parallaxe für alles mit data-p (Robert 15.12.2026) */
(function () {
  var fig = document.querySelector('.wz-auf__b[data-wahl]'); if (!fig) return;
  var ruhig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var T = [].slice.call(document.querySelectorAll('template[data-hw]'));
  var tick = false, auf = fig.closest('section');
  function lauf() {
    tick = false; if (ruhig) return;
    var y = window.scrollY || 0, vh = window.innerHeight || 800; if (y > vh * 1.5) return;
    [].forEach.call(fig.querySelectorAll('[data-p]'), function (e) { e.style.setProperty('--py', (y * parseFloat(e.getAttribute('data-p'))).toFixed(1) + 'px'); });
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(lauf); } }, { passive: true });
  var q = new URLSearchParams(location.search);
  /* ohne ?wahl steht Fassung 13 fest im Auftakt: Kacheln fliegen ein, sobald die Seite da ist */
  if (!q.has('wahl') || !T.length) { lauf(); requestAnimationFrame(function () { requestAnimationFrame(function () { fig.classList.add('hw-da'); }); }); return; }
  var k = Math.max(1, Math.min(T.length, parseInt(q.get('wahl'), 10) || 1)) - 1;
  var tafel = document.createElement('div'); tafel.className = 'hw-wahl'; document.body.appendChild(tafel);
  function zeig() {
    var t = T[k];
    fig.className = 'wz-auf__b hw ' + t.getAttribute('data-art').split(' ').map(function (a) { return a.indexOf('hw-') === 0 ? a : 'hw-' + a; }).join(' ');
    fig.innerHTML = t.innerHTML;
    lauf();
    requestAnimationFrame(function () { requestAnimationFrame(function () { fig.classList.add('hw-da'); }); });
    tafel.innerHTML = '<button type="button" aria-label="Vorige Fassung">←</button><span>' + t.getAttribute('data-name') + ' · ' + (k + 1) + ' / ' + T.length + '</span><button type="button" aria-label="Nächste Fassung">→</button>';
    tafel.querySelectorAll('button')[0].onclick = function () { geh(-1); };
    tafel.querySelectorAll('button')[1].onclick = function () { geh(1); };
    q.set('wahl', k + 1); history.replaceState(null, '', '?' + q.toString() + location.hash);
  }
  function geh(d) { k = (k + d + T.length) % T.length; zeig(); if (auf) window.scrollTo(0, 0); }
  document.addEventListener('keydown', function (e) {
    if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'ArrowRight') { geh(1); e.preventDefault(); } else if (e.key === 'ArrowLeft') { geh(-1); e.preventDefault(); }
  });
  zeig();
})();
