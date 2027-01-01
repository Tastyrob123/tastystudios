/* Eintragen auf den Begrüssungsseiten: derselbe Dienst wie das Kontaktformular, die Adresse kommt per Mail an Robert (01.01.2027) */
(function () {
  var f = document.querySelector('.bg__form'); if (!f) return;
  var m = f.querySelector('[name="mail"]'), a = f.querySelector('.bg__antwort'), k = f.querySelector('[type="submit"]'), laeuft = false;
  var en = !!(window.TastySprache && TastySprache.en), liste = f.getAttribute('data-liste');
  function sag(de, e) { a.textContent = en ? e : de; a.hidden = false; }
  f.addEventListener('submit', function (e) {
    e.preventDefault(); if (laeuft) return;
    var v = m.value.trim();
    if (!/^[^@\s<>]{1,80}@[^@\s<>]{1,120}\.[A-Za-z]{2,24}$/.test(v)) { sag('Bitte gib eine gültige E-Mail-Adresse ein.', 'Please enter a valid email address.'); m.focus(); return; }
    laeuft = true; k.disabled = true;
    var stopp = window.AbortController ? new AbortController() : null, uhr = setTimeout(function () { if (stopp) stopp.abort(); }, 20000);
    fetch('https://besuche.tastystudios.ch/api/anfrage', {
      signal: stopp ? stopp.signal : undefined, method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ betreff: 'Eintragung ' + liste, text: 'Möchte Bescheid bekommen, sobald es losgeht: ' + liste + (en ? ' (englische Seite)' : ''), mail: v, firma2: f.querySelector('[name="firma2"]').value, seite: location.href.split('#')[0] })
    }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (!d || !d.ok) throw 0;
      f.querySelector('.bg__zeile').hidden = true; f.querySelector('.bg__zeile').style.display = 'none';
      sag('Danke, du bist eingetragen. Wir schreiben dir, sobald es losgeht.', 'Thank you, you are on the list. We will write to you as soon as it starts.');
    }).catch(function () {
      k.disabled = false;
      sag('Das hat nicht geklappt. Bitte versuch es noch einmal oder schreib an robert@tasty-studios.de.', 'That did not work. Please try again or write to robert@tasty-studios.de.');
    }).then(function () { clearTimeout(uhr); laeuft = false; });
  });
})();
