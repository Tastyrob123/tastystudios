/* Bündel-Seiten: Auftritt beim Einscrollen, Parallaxe (Fenster im Auftakt langsamer, Bilder der Werkzeuge schneller nach oben) */
(function () {
  var d = document.documentElement; d.classList.add('bl-js');
  var ruhig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var el = [].slice.call(document.querySelectorAll('[data-bl]'));
  if (ruhig || !('IntersectionObserver' in window)) el.forEach(function (e) { e.classList.add('da'); });
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('da'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px 12% 0px' });
    el.forEach(function (e) { io.observe(e); });
  }
  if (ruhig) return;
  var fen = document.querySelector('.bl-fen'), bilder = [].slice.call(document.querySelectorAll('.bl-bild')), tick = false;
  function lauf() {
    tick = false;
    var vh = window.innerHeight || 800, y = window.scrollY || 0;
    if (fen && y < vh * 1.6) fen.style.setProperty('--hy', (y * 0.38).toFixed(1) + 'px');
    var gross = window.innerWidth > 860;
    bilder.forEach(function (b) {
      if (!gross) { b.style.removeProperty('--py'); return; }
      var r = b.getBoundingClientRect(); if (r.bottom < -300 || r.top > vh + 300) return;
      var t = (r.top + r.height / 2 - vh / 2) / vh;
      b.style.setProperty('--py', (Math.max(-1, Math.min(1, t)) * 120).toFixed(1) + 'px');
    });
  }
  window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(lauf); } }, { passive: true });
  window.addEventListener('resize', lauf);
  lauf();
})();

/* Robert 16.12.2026: das Werkzeug-Fenster hinter jedem Kapitel schwebt ein, sobald das Kapitel ins Bild kommt */
(function () {
  var a = document.querySelectorAll('.bl-hg'); if (!a.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { a.forEach(function (e) { e.classList.add('an'); }); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.querySelector('.bl-hg').classList.add('an'); io.unobserve(x.target); } }); }, { threshold: .12 });
  a.forEach(function (e) { io.observe(e.parentElement); });
})();
/* Robert 16.12.2026: Überschriften füllen sich erst, wenn sie im Bild stehen (wie auf der Werkzeug-Startseite) */
(function () {
  /* Robert 16.12.2026: Überschriften ziehen sich von rechts nach links zusammen wie «Marketing · Sales · F&B» auf der Werkzeug-Startseite.
     Jeder Buchstabe startet um so viel weiter rechts, wie die weite Laufweite ihn schieben würde, und gleitet nur per transform an seinen Platz: kein Umbruch, kein Ruckeln */
  var t = [].slice.call(document.querySelectorAll('.bl-h')), held = document.querySelector('.bl-titel');
  function zerlege(h) {
    if (h.getAttribute('data-zl')) return; h.setAttribute('data-zl', '1'); h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
    [].forEach.call(h.querySelectorAll('.z>span'), function (sp) {
      var txt = sp.textContent;
      /* Robert 17.12.2026: Platz jedes Buchstabens im ganzen Text merken, damit die Buchstaben genau dort ankommen und der Tausch am Ende nicht ruckt */
      var soll = [], tn = sp.firstChild;
      if (tn && tn.nodeType === 3) { var pos = 0; Array.from(txt).forEach(function (c) { if (!/\s/.test(c)) { var rg = document.createRange(); rg.setStart(tn, pos); rg.setEnd(tn, pos + c.length); var rr = rg.getBoundingClientRect(); soll.push([rr.left, rr.top]); } pos += c.length; }); }
      sp.textContent = ''; sp.setAttribute('aria-hidden', 'true');
      txt.split(/(\s+)/).forEach(function (w) {
        if (!w) return; if (/^\s+$/.test(w)) { sp.appendChild(document.createTextNode(' ')); return; }
        /* am Bindestrich darf die Zeile umbrechen wie im fertigen Text */
        w.split(/(?<=-)/).forEach(function (teil, k) {
          if (k) sp.appendChild(document.createElement('wbr'));
          var ws = document.createElement('span'); ws.className = 'bl-w';
          Array.from(teil).forEach(function (c) { var l = document.createElement('span'); l.className = 'bl-l'; l.textContent = c; ws.appendChild(l); });
          sp.appendChild(ws);
        });
      });
      [].forEach.call(sp.querySelectorAll('.bl-l'), function (l, j) { var z = soll[j]; if (!z) return; var r = l.getBoundingClientRect(); if (Math.abs(r.top - z[1]) > (parseFloat(getComputedStyle(h).fontSize) || 40) * .45) return; l.style.setProperty('--k', (z[0] - r.left).toFixed(2) + 'px'); });
      /* jede Zeile startet nur so weit rechts, wie in ihrer Spalte Platz ist: nichts läuft ins Bild daneben */
      var rand = h.getBoundingClientRect().right - 2, fs = parseFloat(getComputedStyle(h).fontSize) || 40, zeilen = [], oben = null, letzte = null, i = 0;
      [].forEach.call(sp.querySelectorAll('.bl-l'), function (l) {
        var r = l.getBoundingClientRect(), top = Math.round(r.top);
        if (oben === null || Math.abs(top - oben) > 8) { oben = top; i = 0; zeilen.push([]); } else { i += (l.parentNode !== letzte && l.parentNode.previousSibling && l.parentNode.previousSibling.nodeType === 3) ? 2 : 1; }
        letzte = l.parentNode; zeilen[zeilen.length - 1].push([l, i, r.right]);
      });
      zeilen.forEach(function (z) {
        var ende = z[z.length - 1], n = ende[1] || 1, platz = Math.max(0, rand - ende[2]);
        var schritt = Math.min(.14 * fs, platz / n);
        z.forEach(function (e) { e[0].style.setProperty('--dx', (e[1] * schritt).toFixed(1) + 'px'); });
      });
    });
  }
  /* nach dem Zusammenziehen wieder ganzer Text: echte Laufweite und Unterschneidung, nichts klebt */
  function ganz(h) { [].forEach.call(h.querySelectorAll('.z>span'), function (sp) { sp.textContent = sp.textContent; sp.removeAttribute('aria-hidden'); }); h.removeAttribute('aria-label'); }
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { t.forEach(function (e) { e.classList.add('voll'); }); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (x) {
    if (!x.isIntersecting) return; var h = x.target; io.unobserve(h); zerlege(h);
    requestAnimationFrame(function () { requestAnimationFrame(function () { h.classList.add('voll'); setTimeout(function () { ganz(h); }, 800); }); });
  }); }, { rootMargin: '0px 0px -6% 0px', threshold: .2 });
  /* Robert 17.12.2026: der grosse Titel oben wird gleich beim Aufbau zerlegt, noch unsichtbar, und zieht sich zusammen,
     sobald die Seite sichtbar wird (Klasse «los»): kein Umbau mehr, während man hinsieht */
  if (held) {
    zerlege(held);
    var heldLos = function () { if (!document.documentElement.classList.contains('los') || held.classList.contains('voll')) return; mo.disconnect();
      requestAnimationFrame(function () { requestAnimationFrame(function () { held.classList.add('voll'); setTimeout(function () { ganz(held); }, 1500); }); }); };
    var mo = new MutationObserver(heldLos); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] }); heldLos();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (held.classList.contains('voll')) return; held.removeAttribute('data-zl'); ganz(held); zerlege(held); });
  }
  function los() { t.forEach(function (e) { io.observe(e); }); }
  if (document.readyState === 'complete') los(); else window.addEventListener('load', los);
})();
