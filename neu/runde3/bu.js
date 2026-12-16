/* Bühnen der drei Bündel, Fassung «Ruhig» (13.12.2026), seit 14.12.2026 wieder mit Farbwechsel im Markenbuch,
   Verbindungslinien mit Ecken zwischen Fenster und Stücken und Auftritt aus allen Richtungen. Schritte links anklickbar
   (auch zurück), Ansicht fest von vorne ohne Hin und Her, keine Kachel über Inhalt, Übergänge nacheinander statt
   übereinander, Beschriftungen ruhiger. Häuser: TIDE (Hotel) und KINILAW (Restaurant), Inhalte aus deren Kontrollpanels,
   Zahlen als Beispielzahlen markiert. Vorige Fassung: bu.vor-ruhig-2026-12-13.js */
(function () {
  'use strict';
  var alle = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var ruhig = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var BASIS = (document.currentScript && document.currentScript.src) || document.baseURI;
  var url = function (p) { return new URL('haus/' + p, BASIS).href; };
  var E = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var nLogo = 0;
  var LOGO = {"Instagram": "<svg class=\"mlogo\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><defs><radialGradient id=\"bu-ig-{n}\" cx=\"30%\" cy=\"107%\" r=\"150%\"><stop offset=\"0\" stop-color=\"#fdf497\"/><stop offset=\".05\" stop-color=\"#fdf497\"/><stop offset=\".45\" stop-color=\"#fd5949\"/><stop offset=\".6\" stop-color=\"#d6249f\"/><stop offset=\".9\" stop-color=\"#285AEB\"/></radialGradient></defs><rect width=\"24\" height=\"24\" rx=\"6.5\" fill=\"url(#bu-ig-{n})\"/><rect x=\"5\" y=\"5\" width=\"14\" height=\"14\" rx=\"4.2\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.8\"/><circle cx=\"12\" cy=\"12\" r=\"3.3\" fill=\"none\" stroke=\"#fff\" stroke-width=\"1.8\"/><circle cx=\"16.4\" cy=\"7.6\" r=\"1.05\" fill=\"#fff\"/></svg>", "Google": "<svg class=\"mlogo\" viewBox=\"0 0 48 48\" aria-hidden=\"true\"><path fill=\"#FFC107\" d=\"M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z\"/><path fill=\"#FF3D00\" d=\"M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z\"/><path fill=\"#4CAF50\" d=\"M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z\"/><path fill=\"#1976D2\" d=\"M43.6 20.1H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.9z\"/></svg>", "Google Maps": "<svg class=\"mlogo\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 1.5a7.5 7.5 0 0 0-7.5 7.5c0 5.6 7.5 13.5 7.5 13.5s7.5-7.9 7.5-13.5A7.5 7.5 0 0 0 12 1.5z\" fill=\"#EA4335\"/><path d=\"M12 1.5a7.5 7.5 0 0 0-5.3 2.2L12 9l5.3-5.3A7.5 7.5 0 0 0 12 1.5z\" fill=\"#4285F4\"/><path d=\"M6.7 3.7A7.5 7.5 0 0 0 4.5 9c0 1.6.6 3.3 1.5 5L12 9z\" fill=\"#FBBC04\"/><circle cx=\"12\" cy=\"9\" r=\"2.7\" fill=\"#fff\"/></svg>", "Facebook": "<svg class=\"mlogo\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"12\" fill=\"#1877F2\"/><path d=\"M13.4 19.6v-6.1h2.1l.3-2.4h-2.4V9.6c0-.7.2-1.2 1.2-1.2h1.3V6.3c-.2 0-1-.1-1.9-.1-1.9 0-3.1 1.1-3.1 3.2v1.8H8.8v2.4h2.1v6.1z\" fill=\"#fff\"/></svg>", "Direkt": "<svg class=\"mlogo\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect width=\"24\" height=\"24\" rx=\"6.5\" fill=\"#3a2f27\"/><circle cx=\"12\" cy=\"12\" r=\"6\" fill=\"none\" stroke=\"#e6c39a\" stroke-width=\"1.5\"/><path d=\"M6 12h12M12 6c1.8 2 1.8 10 0 12M12 6c-1.8 2-1.8 10 0 12\" fill=\"none\" stroke=\"#e6c39a\" stroke-width=\"1.5\"/></svg>", "Booking.com": "<svg class=\"mlogo\" viewBox=\"0 0 48 48\" aria-hidden=\"true\"><rect width=\"48\" height=\"48\" rx=\"10\" fill=\"#003580\"/><path fill=\"#fff\" d=\"M13 11h11.2c5 0 8 2.6 8 6.4 0 2.5-1.4 4.3-3.5 5.1 2.9.7 4.8 2.9 4.8 5.9 0 4.4-3.4 7.6-9.1 7.6H13zm6.2 5v6h4c2 0 3.2-1.1 3.2-3s-1.2-3-3.2-3zm0 10.6v5.4h4.6c2.3 0 3.6-1 3.6-2.7s-1.3-2.7-3.6-2.7z\"/><circle cx=\"36.6\" cy=\"33.2\" r=\"3.4\" fill=\"#009FE3\"/></svg>", "Tripadvisor": "<svg class=\"mlogo\" viewBox=\"0 0 48 48\" aria-hidden=\"true\"><circle cx=\"24\" cy=\"24\" r=\"24\" fill=\"#34E0A1\"/><path d=\"M9 18.5c3.8-3.4 9-5.2 15-5.2s11.2 1.8 15 5.2h-4\" fill=\"none\" stroke=\"#000\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"16.5\" cy=\"26\" r=\"6.6\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2.6\"/><circle cx=\"31.5\" cy=\"26\" r=\"6.6\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"2.6\"/><circle cx=\"16.5\" cy=\"26\" r=\"2.6\"/><circle cx=\"31.5\" cy=\"26\" r=\"2.6\"/><path d=\"M21.6 31.4 24 35l2.4-3.6\"/></svg>"};

  /* ------------------------------------------------------------ Die beiden Häuser */
  var HAUS = {
    tide: {
      key: 'tide', name: 'TIDE', ort: 'Övelgönne, Hamburg', zahl: 'de-CH',
      logo: url('tide/logo.svg'), lr: 3300 / 1062, zeichen: url('tide/logo.svg'), zr: 3300 / 1062, welle: url('tide/welle.svg'),
      mk: {
        werkzeug: 'Ihr Markenbuch', w2: 'Drucksachen', w3: 'Ihre Website', wechsel: 0, vor: '#4D230D', vorName: 'Tablea',
        titel: ['Ein langes, flaches Haus am Wasser.', 'Am Elbstrand von Övelgönne.'],
        zeilen: [[[44.028, 38.961, 28.472, 2.461, 0, 12, [0.141, 0.273, 0.405, 0.439, 0.537, 0.654, 0.79, 0.883, 0.98]], [44.028, 41.627, 33.472, 3.008, 13, 27, [0.17, 0.245, 0.539, 0.564, 0.647, 0.73, 0.805, 0.88, 0.963, 0.983]]], [[3.958, 31.569, 62.5, 4.524, 0, 12, [0.137, 0.27, 0.4, 0.437, 0.537, 0.593, 0.657, 0.793, 0.887, 0.987]], [3.958, 36.381, 73.75, 6.449, 13, 27, [0.164, 0.24, 0.537, 0.565, 0.644, 0.732, 0.808, 0.884, 0.963, 0.989]]]],
        mark: [[44, 38.35, 52.2, 6.35], [3.6, 30.1, 92.8, 13]], seiten: ['Startseite', 'Zimmer', 'Restaurants', 'Steg & Bar', 'Das Haus', 'Anreise'],
        site: [url('tide/site-desktop-vor.webp'), url('tide/site-desktop-neu.webp')], siteM: [url('tide/site-handy-vor.webp'), url('tide/site-handy-neu.webp')],
        farben: [['Kiefer', '#25210F'], ['Olivbaum', '#474020'], ['Olive', '#63512F'], ['Olivenholz', '#948055'], ['Stein', '#D9C7B0'], ['Kalk', '#F7EEE0']],
        schriften: [['Marcellus', 'Titel', 'Marcellus'], ['Jost', 'Text', 'Jost']],
        wm: 'BOUTIQUE HOTEL HAMBURG',
        rund: { t: 'TIDE', s: 'ÖVELGÖNNE' },
        aush: { bild: url('tide/bar-steg.webp'), t: 'Steg & Bar', s: 'ÖVELGÖNNE' },
        aushNeu: { bild: url('tide/strandterrasse.webp'), t: 'Elbstrand', drittes: url('tide/elbzimmer.webp') },
        karte: { t: 'MARISMA', s: 'KARTE', z: [['Brot mit Tomate', 'Tomate, Olivenöl, Meersalz', '7'], ['Krake mit Kartoffeln', 'Paprika, Olivenöl', '24'], ['Schwarzer Reis', 'Tintenfisch, Knoblauchcreme', '29']] },
        ig: { bild: url('tide/luftbild.webp'), t: 'Grüsse aus Övelgönne' },
        vorl: [['Aushang · Steg & Bar', 'Druck', url('tide/bar-steg.webp')], ['Karte · MARISMA', 'Druck', 'k'], ['Flyer · Övelgönne', 'Druck', url('tide/luftbild.webp')], ['Sticker · TIDE Övelgönne', 'Druck', 'a']]
      },
      sl: {
        w1: 'Besucherbuch', w2: 'Anfragen-Postfach',
        besuche: 2418, plus: '+12 % gegenüber den 14 Tagen davor', tage: [62, 71, 66, 80, 88, 104, 97, 58, 69, 74, 83, 92, 110, 101],
        quellen: [['Google', 38], ['Instagram', 24], ['Google Maps', 16], ['Booking.com', 12], ['Tripadvisor', 10]],
        uhr: [8, 18, 16, 14, 27, 17], geraet: [61, 32, 7],
        seiten: [['Zimmer', 34], ['Startseite', 24], ['Restaurants', 15], ['Steg & Bar', 12]],
        zz: [['Ohne Antwort', 6], ['Anfragen offen', 3]],
        themen: [['Anreise', 2], ['Zimmer', 2], ['Restaurants', 1], ['Feiern', 1]],
        offen: [['Gibt es Parkplätze am Hotel?', '2. Dez., 19.30 Uhr', 0], ['Kann man die Bar am Steg für eine Feier mieten?', '1. Dez., 9.48 Uhr', 3]], fthema: 0,
        wissen: [['Anreise', 'HADAG-Fähre 62 ab Landungsbrücken bis Neumühlen/Övelgönne.'], ['Zimmer', '18 Elbzimmer, 8 Strandzimmer, 4 Steghäuser und 2 Lotsensuiten.']],
        frage: 'Wie komme ich zu Ihnen?', quelle: 'Von der Website · Anreise',
        wahl: { satz: 'Danke für Ihre Nachricht. Wie möchten Sie anreisen?', opt: [['Fähre', 'schiff'], ['Bahn', 'bahn'], ['Auto', 'auto']], gast: 'Mit der Fähre' },
        antwort: 'Sehr gern. Ab den Landungsbrücken bringt Sie die HADAG-Fähre 62 bis Neumühlen/Övelgönne. Wir freuen uns auf Sie.'
      },
      fb: {
        werkzeug: 'Karten & Preise', reiter: ['MARISMA', 'KINILAW', 'ARVE'], titel: 'MARISMA', unter: 'Spanisch',
        gerichte: [['Brot mit Tomate', 'Tomate, Olivenöl, Meersalz', '7'], ['Schinken-Kroketten', 'Ibérico-Schinken, Béchamel', '9'], ['Krake mit Kartoffeln', 'Paprika, Olivenöl', '24', '', 'Krake vom Grill'], ['Schwarzer Reis', 'Tintenfisch, Knoblauchcreme', '29', '31']],
        aus: [0, 2, 3], tel: [3, 2],
        schrift: 'Marcellus', farbe: 'Kiefer', seite: 'Restaurants', web: 'TIDE · Restaurants', bild: url('tide/m-barra.webp')
      }
    },
    kinilaw: {
      key: 'kinilaw', name: 'KINILAW', ort: 'Siargao · Hamburg', zahl: 'de-DE',
      logo: url('kinilaw/schriftzug.svg'), lr: 1485 / 161, zeichen: url('kinilaw/zeichen-k.svg'), zr: 1,
      mk: {
        werkzeug: 'Markenbuch bearbeiten', w2: 'Drucksachen & Feed', w3: 'Website bearbeiten', wechsel: 0, vor: '#24405F', vorName: 'Hafenblau',
        titel: ['Kilaw heisst roh essen', 'Roher Fisch in Kokosessig'],
        zeilen: [[[26.944, 37.594, 46.25, 2.597, 0, 11, [0.111, 0.222, 0.327, 0.423, 0.529, 0.646, 0.682, 0.781, 0.88, 0.988]], [23.889, 39.986, 52.5, 2.597, 12, 25, [0.037, 0.132, 0.344, 0.524, 0.608, 0.69, 0.775, 0.86, 0.889, 0.989]]], [[4.375, 23.484, 83.125, 4.139, 0, 11, [0.108, 0.218, 0.323, 0.424, 0.526, 0.647, 0.682, 0.782, 0.885, 0.99]], [4.167, 27.526, 13.333, 4.042, 12, 14, [0.266, 0.938]], [4.375, 31.473, 79.792, 4.139, 15, 25, [0.219, 0.436, 0.535, 0.634, 0.736, 0.836, 0.872, 0.99]]]],
        mark: [[23.4, 37.4, 53.3, 5.46], [3.1, 23, 93.8, 13.5]], seiten: ['Start', 'Geschichte', 'Karte', 'Siargao', 'Hamburg'],
        site: [url('kinilaw/site-desktop-vor.webp'), url('kinilaw/site-desktop-neu.webp')], siteM: [url('kinilaw/site-handy-vor.webp'), url('kinilaw/site-handy-neu.webp')],
        farben: [['Tablea', '#4D230D'], ['Kokos', '#F9F4EA'], ['Kokosschale', '#8A5A3B'], ['Reis', '#ECE2CF'], ['Kokospalme', '#5D7A3A'], ['Brandung', '#7DBFD3']],
        schriften: [['Archivo', 'Titel', 'Archivo'], ['Instrument Sans', 'Text', 'Instrument Sans']],
        wm: 'SIARGAO · HAMBURG',
        rund: { t: 'Roher Fisch', s: 'KINILAW', zeichen: true },
        aush: { bild: url('kinilaw/raum-hamburg.webp'), t: 'Gänsemarkt', s: 'HAMBURG' },
        aushNeu: { bild: url('kinilaw/pr-20.webp'), t: 'Roher Fisch', drittes: url('kinilaw/pr-19.webp') },
        karte: { t: 'KINILAW', s: 'HAMBURG', z: [['CLOUD 9', 'Tuba · Kokosessig, Ingwer', '11,50'], ['JACKING HORSE', 'Sinuglaw · Schweinebauch', '13,50'], ['ÖVELGÖNNE', 'Gata · Kokosmilch', '12,50']] },
        ig: { bild: url('kinilaw/pr-17.webp'), t: 'CLOUD 9' },
        vorl: [['Aushang · Gänsemarkt', 'Druck', url('kinilaw/raum-hamburg.webp')], ['Speisekarte · Hamburg', 'Druck', 'k'], ['Flyer · Cloud 9', 'Druck', url('kinilaw/pr-17.webp')], ['Sticker · Roher Fisch', 'Druck', 'a']]
      },
      sl: {
        w1: 'Besucher', w2: 'Anfragen & Chat',
        besuche: 952, plus: '+18 % gegenüber den 14 Tagen davor', tage: [54, 61, 58, 66, 72, 104, 79, 55, 63, 69, 74, 81, 66, 50],
        quellen: [['Instagram', 46], ['Google', 27], ['Google Maps', 15], ['Facebook', 7], ['Direkt', 5]],
        uhr: [4, 12, 24, 16, 31, 13], geraet: [78, 18, 4],
        seiten: [['Karte', 36], ['Start', 28], ['Siargao', 15], ['Hamburg', 13]],
        zz: [['Ohne Antwort', 3], ['Anfragen offen', 2]],
        themen: [['Reservierung', 2], ['Öffnungszeiten', 1], ['Lieferung', 1], ['Allergien', 1], ['Weitere Fragen', 1]],
        offen: [['Gibt es Gutscheine?', '7. Dez., 11.10 Uhr', 4], ['Liefern Sie in Hamburg auch nach Altona?', '6. Dez., 12.40 Uhr', 2]], fthema: 0,
        wissen: [['Hamburg', 'Mitnahme und Lieferung, 10 bis 12 Plätze. Dieselben sechs Gerichte.'], ['Siargao', 'Am Tisch. Sechs Gerichte und drei, die es nur auf Siargao gibt.']],
        frage: 'Wo kann ich bei Ihnen essen?', quelle: 'Von der Website · Hamburg',
        wahl: { satz: 'Danke für Ihre Nachricht. Wo möchten Sie essen?', opt: [['Hamburg', '', url('kinilaw/raum-hamburg.webp')], ['Siargao', '', url('kinilaw/raum-siargao.webp')]], gast: 'In Hamburg' },
        antwort: 'Sehr gern. In Hamburg gibt es Mitnahme und Lieferung und 10 bis 12 Plätze, mit denselben sechs Gerichten. Wir freuen uns auf Sie.'
      },
      fb: {
        werkzeug: 'Speisekarten', reiter: ['Siargao', 'Hamburg'], aktiv: 1, titel: 'Hamburg', unter: 'Gänsemarkt',
        gerichte: [['CLOUD 9', 'Tuba · Kokosessig, Ingwer', '11,50', '12,50'], ['JACKING HORSE', 'Sinuglaw · Schweinebauch', '13,50', '', 'ROCK ISLAND', 'Puso · Bananenblüte'], ['ÖVELGÖNNE', 'Gata · Kokosmilch', '12,50'], ['LANDUNGSBRÜCKEN', 'Kilawen · Zuckerrohressig', '14,50']],
        aus: [0, 2, 1], tel: [0, 1],
        schrift: 'Archivo', farbe: 'Tablea', seite: 'Hamburg', web: 'KINILAW · Hamburg', bild: url('kinilaw/raum-hamburg.webp'), waehrung: '€'
      }
    }
  };

  HAUS.tide.mb = { such: 'Steg', fotos: [url('tide/bar-steg.webp'), url('tide/strandterrasse.webp'), url('tide/elbzimmer.webp'), url('tide/luftbild.webp'), url('tide/m-barra.webp')], tr: [0], w: 0, post: 'Heute Abend an der Bar am Steg', schrift: 'Marcellus', stand: '48 Fotos · 22 Dateien', gross: url('tide/bar-steg-gross.webp'), hell: '#F7EEE0', dunkel: '#25210F' };
  HAUS.kinilaw.mb = { such: 'Thunfisch', fotos: [url('kinilaw/raum-hamburg.webp'), url('kinilaw/pr-17.webp'), url('kinilaw/raum-siargao.webp'), url('kinilaw/pr-19.webp'), url('kinilaw/pr-20.webp')], tr: [1, 3], w: 3, post: 'Heute frisch: Kinilaw vom Thunfisch', schrift: 'Archivo', stand: '36 Fotos · 29 Dateien', gross: url('kinilaw/pr-19-gross.webp'), hell: '#F9F4EA', dunkel: '#4D230D' };
  HAUS.tide.sk = { farben: [['Kiefer', '#25210F'], ['Olivbaum', '#474020'], ['Olive', '#63512F'], ['Olivenholz', '#948055']], wahl: 0, schrift: '#F7EEE0', text: 'AM ELBSTRAND', zeichen: url('tide/welle.svg'), zr: 1484 / 665 };
  HAUS.kinilaw.sk = { farben: [['Tablea', '#4D230D'], ['Kokosschale', '#8A5A3B'], ['Kokospalme', '#5D7A3A'], ['Brandung', '#7DBFD3']], wahl: 0, schrift: '#F9F4EA', text: 'SIARGAO', zeichen: url('kinilaw/zeichen-k.svg'), zr: 1 };

  /* ------------------------------------------------------------ Bausteine */
  function logo(src, r, cls) { return '<i class="bu-logo ' + (cls || '') + '" style="--m:url(\'' + src + '\');--lr:' + r.toFixed(3) + '"></i>'; }
  /* Ebene: Lage, Tiefe --z (Scrollen), Reihenfolge --n (Auftritt), ph = Ansicht, in der sie steht (leer = immer) */
  function eb(cls, x, y, w, h, z, n, inner, ph) {
    return '<div class="bu-eb ' + cls + (ph ? ' bu-ph ' + ph.split(' ').map(function (p) { return 'bu-ph' + p; }).join(' ') : '') + '" style="left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;--z:' + z + ';--n:' + n + '"><div class="bu-ei">' + inner + '</div></div>';
  }
  function fenster(H, titel, leib, cls) {
    return '<div class="bu-fen ' + (cls || '') + '"><div class="bu-chrom"><i></i><i></i><i></i><span>' + H.name + ' · Kontrollpanel</span></div>' +
      '<div class="bu-kopf">' + logo(H.logo, H.lr) + '<small>' + (titel.map ? titel.map(function (t, i) { return '<span class="bu-wt bu-wt' + (i + 1) + '">' + E(t) + '</span>'; }).join('') : E(titel)) + '</small><span class="bu-ort">' + E(H.ort) + '</span></div>' +
      '<div class="bu-leib">' + leib + '</div></div>';
  }
  function marken() { return '<div class="bu-marken"><i></i><i></i><i></i><i></i></div>'; }
  function geld(H, v) { return H.fb.waehrung ? v + ' ' + H.fb.waehrung : v; }
  function zahl(H, v) { var ort = /^en/.test(document.documentElement.lang) ? 'en-GB' : H.zahl; return v.toLocaleString(ort); }
  function marke(name) { var s = LOGO[name] || ''; nLogo++; return s.replace(/\{n\}/g, nLogo); }
  function notiz(t, cls) { return '<p class="bu-notiz ' + (cls || '') + '"><i></i>' + E(t) + '</p>'; }

  /* ------------------------------------------------------------ Marketing: Markenbuch und Vorlagen */
  function stueck(H, art, neu) {
    var M = H.mk, c = 'bu-stk' + (neu ? ' bu-neu' : '');
    if (art === 'a') return '<div class="' + c + ' bu-pl">' + logo(H.logo, H.lr) + '<small>' + M.wm + '</small></div>';
    if (art === 'b') {
      /* Sticker als Stempel wie im Markenbuch: Schrift im Kreis, Zeichen in der Mitte */
      var rw = (M.rund.t + M.rund.s).length > 14 ? [M.rund.t, M.rund.s] : [M.rund.t, M.rund.s, M.rund.t, M.rund.s];
      var tx = rw.map(function (w) { return '<tspan>' + E(w) + '</tspan><tspan> · </tspan>'; }).join('');
      return '<div class="' + c + ' bu-rund bu-stempel"><svg viewBox="0 0 132 132" aria-hidden="true"><path id="bu-kr' + (neu ? 'n' : 'a') + H.name + '" d="M66,66 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0" fill="none"/>' +
        '<text><textPath href="#bu-kr' + (neu ? 'n' : 'a') + H.name + '" textLength="298" lengthAdjust="spacing">' + tx + '</textPath></text><circle cx="66" cy="66" r="37" fill="none"/></svg>' + logo(H.welle || H.zeichen, H.welle ? 1484 / 665 : H.zr, 'bu-zei') + '</div>';
    }
    if (art === 'c') return '<div class="' + c + ' bu-kt"><div><b class="bu-tt">' + M.karte.t + '</b><small>' + M.karte.s + '</small></div><ul>' + M.karte.z.map(function (z) { return '<li><span>' + E(z[0]) + '</span><em>' + z[2] + '</em><small>' + E(z[1]) + '</small></li>'; }).join('') + '</ul></div>';
    if (art === 'd') return '<div class="' + c + ' bu-aush"><img src="' + M.aush.bild + '" alt="" decoding="async"><div>' + logo(H.zeichen, H.zr) + '<b class="bu-tt">' + E(M.aush.t) + '</b><small>' + M.aush.s + '</small></div></div>';
    return '<div class="' + c + ' bu-ig"><img src="' + M.ig.bild + '" alt="" decoding="async"><div><b class="bu-tt">' + E(M.ig.t) + '</b></div></div>';
  }
  /* Robert 15.12.2026: der Aushang wird bearbeitet, Foto und Titel wechseln im fertigen Stück mit */
  function aushWechsel(H, cls) {
    var M = H.mk, N = M.aushNeu;
    return '<div class="bu-stk bu-neu bu-aush bu-aw ' + (cls || '') + '"><span class="bu-aw-b"><img src="' + M.aush.bild + '" alt="" decoding="async"><img class="bu-aw-n" src="' + N.bild + '" alt="" decoding="async"></span><div>' + logo(H.zeichen, H.zr) +
      '<b class="bu-tt bu-aw-t"><span class="bu-aw-a">' + E(M.aush.t) + '</span><span class="bu-aw-z" data-tipp="etitel" data-t="' + E(N.t) + '"></span></b><small>' + M.aush.s + '</small></div></div>';
  }
  function mitLicht(s) { var i = s.lastIndexOf('</div>'); return s.slice(0, i) + '<span class="bu-licht"></span></div>'; }
  function bauMarketing(H) {
    var M = H.mk, w = M.farben[M.wechsel];
    var sw = M.farben.map(function (f, i) {
      var x = i === M.wechsel;
      return '<div class="bu-sw' + (x ? ' bu-sw-x' : '') + '" style="--c:' + (x ? M.vor : f[1]) + ';--j:' + i + '"><i class="bu-swb">' + (x ? '<em></em>' : '') + '</i><b>' + (x ? '<span class="bu-na">' + M.vorName + '</span><span class="bu-nn">' + f[0] + '</span>' : f[0]) + '</b>' +
        '<small><span class="bu-ha">' + (x ? M.vor : f[1]) + '</span>' + (x ? '<span class="bu-hn">' + f[1] + '</span>' : '') + '</small></div>';
    }).join('');
    var leiste = '<div class="bu-leiste"><span class="bu-zust"><span>Entwurf · 1 Änderung</span><span>Veröffentlicht</span></span><span class="bu-knopf bu-knopf-x">Veröffentlichen</span></div>';
    var v1 = '<div class="bu-sicht bu-v1"><h4 class="bu-h">Farben des Hauses</h4><div class="bu-mk-sw">' + sw + '</div>' +
      '<div class="bu-schr">' + M.schriften.map(function (s, i) { return '<div style="--j:' + i + '"><span style="font-family:\'' + s[2] + '\'' + (s[2] === 'Archivo' ? ';font-stretch:125%;font-weight:700' : '') + '">Aa</span><small>' + s[0] + ' · ' + s[1] + '</small></div>'; }).join('') + '</div>' + leiste + '</div>';
    var v2 = '<div class="bu-sicht bu-v2"><h4 class="bu-h">Vorlagen des Hauses</h4>' + M.vorl.map(function (v, i) {
      var bild = v[2] === 'k' ? '<em class="bu-dk">' + logo(H.logo, H.lr) + '</em>' : v[2] === 'a' ? '<em class="bu-dk bu-dk-a">' + logo(H.zeichen, H.zr) + '</em>' : '<em><img src="' + v[2] + '" alt="" decoding="async"></em>';
      return '<div class="bu-zl bu-zl' + (i + 1) + '">' + bild + '<span><b>' + E(v[0]) + '</b><small>' + v[1] + '</small></span></div>';
    }).join('') + '<div class="bu-mk-aus"><span><small>Speichern</small>PDF für die Druckerei</span><span><small>Speichern</small>Flyer in A5</span></div></div>';
    /* Punkt 2, zweite Ansicht: den Aushang bearbeiten, Foto, Titel und Format */
    var N = M.aushNeu, v0 = M.vorl[0];
    var v2e = '<div class="bu-sicht bu-v2e"><h4 class="bu-h">Aushang bearbeiten</h4>' +
      '<div class="bu-zl bu-zle"><em class="bu-aw-b"><img src="' + M.aush.bild + '" alt="" decoding="async"><img class="bu-aw-n" src="' + N.bild + '" alt="" decoding="async"></em><span><b>Aushang · <span class="bu-aw-t"><span class="bu-aw-a">' + E(M.aush.t) + '</span><span class="bu-aw-z" data-tipp="etitel" data-t="' + E(N.t) + '"></span></span></b><small>' + v0[1] + '</small></span></div>' +
      '<div class="bu-ef"><small>Foto</small><div class="bu-ef-f">' + [M.aush.bild, N.bild, N.drittes].map(function (b, i) { return '<i class="bu-ef-' + (i + 1) + '"><img src="' + b + '" alt="" decoding="async"></i>'; }).join('') + '</div></div>' +
      '<div class="bu-ef"><small>Titel</small><div class="bu-ef-t"><span class="bu-ef-a">' + E(M.aush.t) + '</span><span class="bu-ef-z" data-tipp="etitel" data-t="' + E(N.t) + '"></span><i class="bu-ef-c"></i></div></div>' +
      '<div class="bu-ef"><small>Format</small><div class="bu-ef-m"><span>A5</span><span class="bu-ef-a4">A4</span><span class="bu-ef-a3">A3</span></div></div>' +
      '<div class="bu-mk-aus"><span><small>Speichern</small>PDF für die Druckerei</span><span><small>Speichern</small>Flyer in A5</span></div></div>';
    /* Punkt 3: in «Website bearbeiten» eine Überschrift der Startseite ändern */
    var v3 = '<div class="bu-sicht bu-v3"><h4 class="bu-h">Überschrift · ' + E(M.seiten[0]) + '</h4><div class="bu-hf"><span class="bu-hf-a">' + E(M.titel[0]) + '</span><span class="bu-hf-n" data-tipp="hin" data-t="' + E(M.titel[1]) + '"></span></div>' +
      '<h4 class="bu-h bu-h2">Seiten</h4><ul class="bu-sn">' + M.seiten.map(function (t) { return '<li>' + E(t) + '<i></i></li>'; }).join('') + '</ul>' +
      '<div class="bu-leiste"><span class="bu-zust bu-zust3"><span>Entwurf · 1 Änderung</span><span>Veröffentlicht</span></span><span class="bu-knopf bu-knopf-h">Veröffentlichen</span></div></div>';
    var h = eb('bu-mk-fen', 18, 30, 384, 620, 0, 0, fenster(H, [M.werkzeug, M.w2, M.w3], v1 + v2 + v2e + v3, 'bu-fen-ohne'));
    /* Punkt 1 rechts: fünf Stücke im Raster, sie nehmen die neue Farbe an */
    var L = { a: [436, 30, 306, 80], c: [436, 124, 160, 311], b: [610, 124, 132, 132], e: [610, 270, 132, 165], d: [436, 471, 306, 179] };
    ['a', 'b', 'd', 'c', 'e'].forEach(function (k, i) {
      h += eb('bu-mk-' + k, L[k][0], L[k][1], L[k][2], L[k][3], 60, i + 1, '<div class="bu-stw">' + mitLicht(stueck(H, k)) + mitLicht(stueck(H, k, true)) + '</div><i class="bu-ring"></i>', '1');
    });
    /* Punkt 2 rechts: dieselbe Vorlage als Druckbogen und als Bild für Instagram */
    var zr = H.welle ? 1484 / 665 : H.zr;
    var post = '<div class="bu-post bu-flyer">' +
      '<div class="bu-post-b"><img src="' + N.bild + '" alt="" decoding="async"><div>' + logo(H.zeichen, H.zr) + '<b class="bu-tt">' + E(N.t) + '</b><small>' + M.aush.s + '</small></div></div>' + marken() + '</div>';
    h += eb('bu-mk-pdf', 448, 56, 282, 165, 60, 1, '<div class="bu-stw">' + aushWechsel(H) + '</div>' + marken() + notiz('PDF für die Druckerei · A3 · 3 mm Beschnitt', 'bu-n1'), 'x');
    h += eb('bu-mk-post', 461, 274, 256, 350, 60, 2, post + notiz('Flyer · A5 · 3 mm Beschnitt', 'bu-n2'), 'x');
    /* Punkt 3 rechts: die Website am Rechner und am Handy, die Überschrift wechselt */
    /* Robert 15.12.2026: die Überschrift auf der Website erscheint Zeile für Zeile, im selben Takt wie im Feld getippt wird */
    var bild = function (b, m, zl) {
      var leer = b[1].replace('-neu.', '-leer.');
      var zeilen = zl.map(function (z) {
        return '<i class="bu-wz-z" data-zz="hin" data-von="' + z[4] + '" data-bis="' + z[5] + '" data-g="' + (z[6] || []).join(' ') + '" style="left:' + z[0] + '%;top:' + z[1] + '%;width:' + z[2] + '%;height:' + z[3] + '%;background-image:url(\'' + b[1] + '\');background-size:' + (10000 / z[2]).toFixed(2) + '% ' + (10000 / z[3]).toFixed(2) + '%;background-position:' + (z[0] / (100 - z[2]) * 100).toFixed(3) + '% ' + (z[1] / (100 - z[3]) * 100).toFixed(3) + '%"></i>';
      }).join('');
      return '<div class="bu-seite-b"><div class="bu-sb"><img src="' + b[0] + '" alt="" decoding="async"><img class="bu-leer" src="' + leer + '" alt="" decoding="async">' + zeilen + '<img class="bu-nach" src="' + b[1] + '" alt="" decoding="async"><i class="bu-mark" style="left:' + m[0] + '%;top:' + m[1] + '%;width:' + m[2] + '%;height:' + m[3] + '%"></i></div></div>';
    };
    h += eb('bu-mk-web', 436, 30, 306, 620, 60, 1, '<div class="bu-seite"><div class="bu-wk"><i></i><i></i><i></i><span>' + H.name + ' · Website</span></div>' + bild(M.site, M.mark[0], M.zeilen[0]) + '</div>', '3');
    h += eb('bu-mk-tel', 612, 396, 132, 278, 90, 2, '<div class="bu-handy">' + bild(M.siteM, M.mark[1], M.zeilen[1]) + '</div>', '3');
    return { html: h, hoch: 680, vars: '--pf0:' + M.vor + ';--pf1:' + w[1] + ';--c2:' + w[1], fen: '.bu-mk-fen',
      linien: [['w', '.bu-sw-x', ['.bu-mk-a', '.bu-mk-b', '.bu-mk-d', '.bu-mk-c', '.bu-mk-e']], ['x1', '.bu-zl1', ['.bu-mk-pdf']], ['x2', '.bu-zl1', ['.bu-mk-post']], ['h', '.bu-hf', ['.bu-mk-web']]] };
  }

  /* ------------------------------------------------------------ Bündel-Seite Marketing, eigene Bühnen (Robert 16.12.2026):
     Markenbuch (Foto suchen, in der Grösse für Instagram holen, Logo) und Sticker (Form, Farbe, Text, Druckdatei) */
  function bauMbuch(H) {
    var B = H.mb;
    var raster = B.fotos.map(function (f, i) { return '<i class="mb-f' + (B.tr.indexOf(i) >= 0 ? ' mb-tr' : '') + (i === B.w ? ' mb-w' : '') + '"><img src="' + f + '" alt="" decoding="async"></i>'; }).join('');
    var gr = [['Instagram-Beitrag', '1080 × 1350 · JPG'], ['Story', '1080 × 1920 · JPG'], ['Website', 'längste Seite 2000 px · JPG'], ['Druck', 'volle Grösse · JPG']];
    var v = '<div class="bu-sicht bu-v1 mb-v"><h4 class="bu-h">Fotos</h4>' +
      '<div class="mb-such"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><span class="mb-ph">Suchen</span><span class="mb-q" data-tipp="msuch" data-t="' + E(B.such) + '"></span></div>' +
      '<div class="mb-raster">' + raster + '</div>' +
      '<h4 class="bu-h mb-h2">Grössen</h4><ul class="mb-gr">' + gr.map(function (g, i) { return '<li class="mb-g' + (i + 1) + '"><b>' + g[0] + '</b><small>' + g[1] + '</small>' + (i ? '' : '<span class="mb-holen">Holen</span>') + '</li>'; }).join('') + '</ul>' +
      '<div class="bu-leiste"><span class="bu-zust mb-zust"><span>' + E(B.stand) + '</span><span>Instagram-Beitrag geholt</span></span><span class="bu-knopf mb-zip">Alle Dateien (ZIP)</span></div></div>';
    var h = eb('mb-fen', 18, 30, 384, 620, 0, 0, fenster(H, 'Markenbuch', v, 'bu-fen-ohne'));
    h += eb('mb-foto', 436, 30, 306, 516, 60, 1, '<div class="mb-gross"><img class="mb-gb" src="' + (B.gross || B.fotos[B.w]) + '" alt="""" decoding="async"><i class="mb-rahmen"><b class="mb-auf" data-tipp="mtext" data-t="' + E(B.post) + '"></b><small>Instagram-Beitrag · 1080 × 1350</small></i>' +
      '<div class="mb-wz"><span class="mb-wz-a">Aa</span><span>Text</span><span class="mb-wz-s">' + E(B.schrift) + '</span><i style="background:' + B.hell + '"></i><i style="background:' + B.dunkel + '"></i></div></div>', 'x');
    h += eb('mb-datei', 436, 566, 306, 84, 60, 2, '<div class="mb-dk"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg></i><span><b><span class="mb-dk1">Instagram-Beitrag</span><span class="mb-dk2">Beitrag mit Text</span></b><small>1080 × 1350 · JPG</small></span><img src="' + B.fotos[B.w] + '" alt="" decoding="async"></div>', 'x');
    /* Robert 16.12.2026: nach dem Holen verschwindet alles um das Foto, das Foto wird kleiner und fliegt als Beitrag des Hauses in Instagram auf dem Handy */
    var konto = H.name.toLowerCase();
    var ico = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; };
    h += eb('mb-tel', 449, 53, 280, 574, 60, 3, '<div class="mb-hy"><div class="mb-hy-s">' +
      '<div class="mb-hy-st"><b>9:41</b><i></i></div>' +
      '<div class="mb-hy-k">' + LOGO.Instagram.replace(/\{n\}/g, 'mb') + '<b>Instagram</b>' + ico('M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z') + '</div>' +
      '<div class="mb-hy-p"><span class="mb-hy-av">' + logo(H.zeichen || H.logo, H.zr || H.lr) + '</span><b>' + E(konto) + '</b><small>' + E(H.ort) + '</small></div>' +
      '<div class="mb-hy-b"></div>' +
      '<div class="mb-hy-a">' + ico('M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z') + ico('M20 11.5a8 8 0 0 1-11.6 7.1L4 20l1.4-4.2A8 8 0 1 1 20 11.5z') + ico('M21 3.5 10.5 13.6M21 3.5l-6.6 17-3.9-6.9-6.9-3.9z') + '<span></span>' + ico('M6 3.5h12v17l-6-4.4-6 4.4z') + '</div>' +
      '<p class="mb-hy-t"><b>' + E(konto) + '</b> ' + E(B.post) + '</p><small class="mb-hy-z">Gerade eben</small>' +
      '<div class="mb-hy-n"><i></i><i></i><i></i><i></i><i></i></div></div></div>', 'x');
    return { html: h, hoch: 680, vars: "--mbs:'" + B.schrift + "';--mbh:" + B.hell + ";--mbd:" + B.dunkel };
  }
  function bauSticker(H) {
    var K = H.sk;
    var stk = function (cls) { return '<div class="sk-st ' + (cls || '') + '"><span class="sk-fl"></span><i class="sk-rand"></i>' + logo(K.zeichen, K.zr, 'sk-z') + '<b class="sk-t" data-tipp="stext" data-t="' + E(K.text) + '"></b></div>'; };
    var v = '<div class="bu-sicht bu-v1 sk-v"><h4 class="bu-h">Neu aus einer Form</h4>' +
      '<div class="sk-sch"><small>1 · Form</small><div class="sk-formen"><span class="sk-f sk-f1"><i class="sk-fr"></i>Rund</span><span class="sk-f sk-f2"><i class="sk-fo"></i>Oval</span></div></div>' +
      '<div class="sk-sch"><small>2 · Farbe</small><div class="sk-farben">' + K.farben.map(function (f, i) { return '<span class="sk-c' + (i === K.wahl ? ' sk-c-x' : '') + '"><i style="background:' + f[1] + '"></i><small>' + E(f[0]) + '</small></span>'; }).join('') + '</div></div>' +
      '<div class="sk-sch"><small>3 · Text</small><div class="sk-feld"><span data-tipp="stext" data-t="' + E(K.text) + '"></span></div></div>' +
      '<div class="bu-leiste"><span class="bu-zust sk-zust"><span>Entwurf · neuer Sticker</span><span>Druckdatei gespeichert</span></span><span class="bu-knopf sk-knopf">Druckdatei</span></div></div>';
    var h = eb('sk-fen', 18, 30, 384, 620, 0, 0, fenster(H, 'Sticker', v, 'bu-fen-ohne'));
    h += eb('sk-gross', 446, 30, 286, 286, 60, 1, stk('sk-st-g'));
    h += eb('sk-bogen', 436, 380, 306, 212, 60, 2, '<div class="sk-bg">' + [0, 1, 2, 3, 4, 5].map(function () { return '<div class="sk-zelle">' + stk() + '</div>'; }).join('') + '</div>' + notiz('Druckdatei für die Druckerei', 'sk-n'), 'x');
    return { html: h, hoch: 680, vars: '--skc:' + K.farben[K.wahl][1] + ';--skt:' + K.schrift };
  }

  /* ------------------------------------------------------------ Sales: Besucherbuch, Postfach, Chat */
  function kurve(werte, w, h, oben, unten) {
    var mx = Math.max.apply(null, werte), mn = Math.min.apply(null, werte) * .82, n = werte.length;
    var p = werte.map(function (v, i) { return [i * w / (n - 1), oben + (1 - (v - mn) / (mx - mn)) * (h - oben - unten)]; });
    var d = 'M' + p[0][0].toFixed(1) + ',' + p[0][1].toFixed(1);
    for (var i = 0; i < n - 1; i++) {
      var p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
      d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ',' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + ' ' + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ',' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1);
    }
    return { d: d, p: p };
  }
  function geraetRing(g) {
    var U = 2 * Math.PI * 34, a = 0, s = '<svg viewBox="0 0 84 84" aria-hidden="true"><circle class="bu-r0" cx="42" cy="42" r="34"/>';
    var farben = ['var(--h-a)', 'var(--h-z)', 'var(--h-l)'];
    g.forEach(function (v, i) {
      var l = U * v / 100;
      s += '<circle class="bu-rs" cx="42" cy="42" r="34" style="stroke:' + farben[i] + ';--l:' + l.toFixed(1) + ';--j:' + i + ';transform:rotate(' + (a / U * 360).toFixed(1) + 'deg);transform-origin:42px 42px"/>';
      a += l;
    });
    return s + '</svg>';
  }
  function bauSales(H) {
    var S = H.sl, W = 412, G = 160;
    var k = kurve(S.tage, W, G, 14, 8), vor = kurve(S.tage.map(function (v, i) { return v / (1 + (parseInt(S.plus.slice(1), 10) / 100)) * (1 + Math.sin(i * 1.7) * .06); }), W, G, 14, 8);
    var um = Math.max.apply(null, S.uhr), qm = S.quellen[0][1];
    /* Ansicht 1: Besucherbuch */
    var b1 = '<div class="bu-sicht bu-fest"><div class="bu-sl-kpi"><div><small>Besuche · 14 Tage</small><span class="bu-zahl" data-zahl="' + S.besuche + '">0</span></div><span class="bu-plus">' + S.plus + '</span></div>' +
      '<div class="bu-sl-g"><svg viewBox="0 0 ' + W + ' ' + G + '" aria-hidden="true"><line class="bu-gl" x1="0" y1="54" x2="' + W + '" y2="54"/><line class="bu-gl" x1="0" y1="108" x2="' + W + '" y2="108"/><line class="bu-gl" x1="0" y1="' + (G - 1) + '" x2="' + W + '" y2="' + (G - 1) + '"/>' +
      '<path class="bu-fl" d="' + k.d + ' L' + W + ',' + G + ' L0,' + G + ' Z"/><path class="bu-vor" d="' + vor.d + '"/><path class="bu-lin" pathLength="1" d="' + k.d + '"/>' +
      '<g class="bu-pkt"><line x1="0" y1="0" x2="0" y2="' + G + '"/><circle r="5"/><circle r="11"/></g></svg><span class="bu-tip"><b>0</b> Besuche</span></div>' +
      '<div class="bu-sl-ax"><span>vor 14 Tagen</span><span>Beispielzahlen</span><span>Heute</span></div>' +
      '<div class="bu-sl-uhr"><h5>Wann Gäste die Website öffnen</h5><div class="bu-uh">' + S.uhr.map(function (u, i) { return '<div' + (u === um ? ' class="bu-max"' : '') + ' style="--j:' + i + '"><b>' + u + ' %</b><i style="--h:' + Math.round(u / um * 58) + 'px"></i></div>'; }).join('') + '</div><div class="bu-uh-ax"><span>6</span><span>9</span><span>12</span><span>15</span><span>18</span><span>21</span></div></div></div>';
    var h = eb('bu-sl-f1', 18, 12, 452, 558, 0, 0, fenster(H, S.w1, b1), '1');
    h += eb('bu-sl-q', 486, 12, 256, 206, 60, 1, '<div class="bu-k"><h5>Woher Gäste kommen</h5>' + S.quellen.map(function (q, i) { return '<div class="bu-q" style="--j:' + i + ';--w:' + Math.round(q[1] / qm * 100) + '%">' + marke(q[0]) + '<span>' + E(q[0]) + '</span><em>' + q[1] + ' %</em></div>'; }).join('') + '</div>', '1');
    h += eb('bu-sl-s', 486, 232, 256, 184, 60, 2, '<div class="bu-k"><h5>Meistbesuchte Seiten</h5>' + S.seiten.map(function (s, i) { return '<div class="bu-se" style="--j:' + i + '"><small>0' + (i + 1) + '</small><span>' + E(s[0]) + '</span><em>' + s[1] + ' %</em></div>'; }).join('') + '</div>', '1');
    h += eb('bu-sl-d', 486, 430, 256, 140, 60, 3, '<div class="bu-k"><h5>Handy, Computer oder Tablet</h5><div class="bu-ger">' + geraetRing(S.geraet) + '<ul>' + [['Handy', 'var(--h-a)'], ['Computer', 'var(--h-z)'], ['Tablet', 'var(--h-l)']].map(function (g, i) { return '<li><i style="background:' + g[1] + '"></i>' + g[0] + '<em>' + S.geraet[i] + ' %</em></li>'; }).join('') + '</ul></div></div>', '1');
    /* Ansicht 2: Anfragen-Postfach, ein breites Fenster mit zwei Spalten über die ganze Bühne (Robert 14.12.2026: grösser, nicht leer oben und unten) */
    var tm = S.themen[0][1];
    var blase = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4.5h12a1.5 1.5 0 0 1 1.5 1.5v7a1.5 1.5 0 0 1-1.5 1.5H9l-4 3v-3H4A1.5 1.5 0 0 1 2.5 13V6A1.5 1.5 0 0 1 4 4.5z"/></svg>';
    var haken = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.2l2.4 2.4 4.6-5"/></svg>';
    /* Robert 15.12.2026: das Postfach als Szene. Links das Fenster mit Zahlen und Themen, rechts fliegen die Fragen herein,
       eine Linie führt vom Thema zur Frage, beim Beantworten zählt «Ohne Antwort» herunter */
    var b2 = '<div class="bu-sicht bu-fest bu-pf"><h4 class="bu-h">Fragen nach Thema</h4><div class="bu-sl-zz">' + S.zz.map(function (z, i) { return '<div' + (i === 0 ? ' class="bu-of"' : '') + '><small>' + z[0] + '</small><b data-zl="' + z[1] + '">' + z[1] + '</b></div>'; }).join('') + '</div>' +
      '<div class="bu-ths">' + S.themen.map(function (t, i) { return '<div class="bu-th bu-th' + i + '" style="--j:' + i + ';--w:' + Math.round(t[1] / tm * 100) + '%"><span>' + E(t[0]) + '</span><span class="bu-th-b"><i></i></span><em>' + t[1] + '</em></div>'; }).join('') + '</div>' +
      '<span class="bu-knopf bu-pf-knopf">Für jeden Gast beantworten</span></div>';
    h += eb('bu-sl-f2', 18, 12, 452, 558, 0, 0, fenster(H, S.w2, b2), '2');
    var karten = S.offen.map(function (f) { return [f[0], f[1], f[2], 0]; }).concat([[S.frage, 'Heute', S.fthema, 1]]);
    karten.forEach(function (f, i) {
      h += eb('bu-sl-e bu-sl-e' + (i + 1) + (f[3] ? ' bu-sl-ech' : ''), 486, 12 + i * 192, 256, 174, 60, 0,
        '<div class="bu-k bu-pfk"><div class="bu-pfk-k"><i class="bu-fr-i">' + blase + '</i><span class="bu-pfk-t">' + E(S.themen[f[2]][0]) + '</span></div>' +
        '<p>' + E(f[0]) + '</p><div class="bu-pfk-f"><em class="bu-pfk-s"><i>' + haken + '</i><span class="bu-pfk-w"><b class="bu-pfk-a">' + (f[3] ? 'Vom Chat beantwortet' : 'Ohne Antwort') + '</b><b class="bu-pfk-b">Beantwortet</b></span></em><time>' + E(f[1]) + '</time></div></div>', '2');
    });
    /* Ansicht 3: Was der Chat weiss, daneben der Chat, beide über die ganze Höhe */
    var b3 = '<div class="bu-sicht bu-fest"><h4 class="bu-h">Was der Chat weiss</h4><p class="bu-sl-hw">Sätze, die Ihr Team auf der Website eingetragen hat.</p>' + S.wissen.map(function (w, i) { return '<div class="bu-wz bu-wz' + (i + 1) + '"><span class="bu-wz-t">' + E(w[0]) + '</span><p>' + E(w[1]) + '</p><small>Von der Website · ' + E(w[0]) + '</small></div>'; }).join('') + '</div>';
    h += eb('bu-sl-f3', 18, 12, 452, 558, 0, 0, fenster(H, S.w2, b3), '3');
    /* Rechts: das Handy mit der Website des Hauses, der Chat fährt von unten herein (Robert 14.12.2026: Sales schöner) */
    h += eb('bu-sl-ch', 484, 0, 258, 580, 60, 0, '<div class="bu-handy bu-sl-tel"><img class="bu-sl-site" src="' + url(H.key + '/site-mobil.webp') + '" alt="" decoding="async">' +
      '<div class="bu-k bu-chat"><div class="bu-ck"><i>' + logo(H.zeichen, H.zr) + '</i><div><b>' + H.name + '</b><small>Fragen Sie uns</small></div></div>' +
      '<div class="bu-cv"><div class="bu-cv-in"><div class="bu-bl bu-gast">' + E(S.frage) + '</div><div class="bu-tp bu-tp1"><i></i><i></i><i></i></div>' +
      '<div class="bu-bl bu-hs bu-hs-w">' + E(S.wahl.satz) + '<div class="bu-cw bu-cw' + S.wahl.opt.length + '">' + S.wahl.opt.map(function (o, i) { return '<span class="bu-cw-k' + (i === 0 ? ' bu-cw-ja' : '') + '">' + (o[2] ? '<img src="' + o[2] + '" alt="" decoding="async">' : '<svg viewBox="0 0 48 32" aria-hidden="true">' + ANREISE[o[1]] + '</svg>') + '<b>' + E(o[0]) + '</b></span>'; }).join('') + '</div></div>' +
      '<div class="bu-bl bu-gast bu-gast2">' + E(S.wahl.gast) + '</div><div class="bu-tp bu-tp2"><i></i><i></i><i></i></div><div class="bu-bl bu-hs bu-hs-a">' + E(S.antwort) + '<small>' + E(S.quelle) + '</small></div></div></div><div class="bu-ce"><span class="bu-ce-p">Ihre Frage …</span><span class="bu-ce-t" data-tipp="ctipp" data-t="' + E(S.frage) + '"></span><i class="bu-ce-s"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 15.5v-11M5.5 9 10 4.5 14.5 9"/></svg></i></div></div></div>', '3');
    return { html: h, vars: '', kurve: k.p, werte: S.tage, fen: '.bu-sl-f2', linien: karten.map(function (f, i) { return ['e' + (i + 1), '.bu-th' + f[2], ['.bu-sl-e' + (i + 1)]]; }) };
  }

  var ANREISE = {
    schiff: '<path d="M6 21h36l-5 6H11z"/><path d="M11 21v-6h22l5 6"/><path d="M17 15v-5h9v5"/><path d="M4 30c3 0 3-1.5 6-1.5s3 1.5 6 1.5 3-1.5 6-1.5 3 1.5 6 1.5 3-1.5 6-1.5 3 1.5 6 1.5"/>',
    bahn: '<rect x="12" y="3" width="24" height="22" rx="5"/><path d="M12 15h24M18 3v12M30 3v12"/><circle cx="18" cy="20" r="1.4"/><circle cx="30" cy="20" r="1.4"/><path d="M16 25l-4 5M32 25l4 5M8 30h32"/>',
    auto: '<path d="M7 22v-5l4-7h22l6 7h2v5z"/><path d="M12 17h26M21 10v7"/><circle cx="14" cy="23" r="3.2"/><circle cx="34" cy="23" r="3.2"/><path d="M4 29h40"/>'
  };

  /* ------------------------------------------------------------ F&B: Karte gestalten, veröffentlichen */
  function zeile(H, g, stapel) {
    var p = g[3] ? '<span class="bu-pm bu-pr-x"><span class="bu-pa">' + geld(H, g[2]) + '</span><span class="bu-pn">' + geld(H, g[3]) + '</span></span>' : '<span class="bu-pm">' + geld(H, g[2]) + '</span>';
    var n = g[4] ? '<span class="bu-mn"><span class="bu-ga">' + E(g[0]) + '</span><span class="bu-gz">' + E(g[4]) + '</span></span>' : '<span>' + E(g[0]) + '</span>';
    return '<div class="bu-mi' + (g[3] ? ' bu-mi-x' : '') + (g[4] ? ' bu-mi-n' : '') + (stapel ? ' bu-mi-st' : '') + '">' + n + p + '</div>';
  }
  function bauFB(H) {
    var F = H.fb, akt = F.aktiv || 0;
    var reiter = '<div class="bu-fb-r">' + F.reiter.map(function (r, i) { return '<span' + (i === akt ? ' class="bu-a"' : '') + '>' + r + '</span>'; }).join('') + '</div>';
    var blatt = '<div class="bu-blatt">' + logo(H.logo, H.lr) + '<div class="bu-bt"><b class="bu-tt">' + E(F.titel) + '<span class="bu-sel"><i></i><i></i><i></i><i></i></span></b><small>' + E(F.unter) + '</small></div><span class="bu-guide"></span>' +
      F.gerichte.map(function (g, i) { return '<div class="bu-gr' + (g[4] ? ' bu-gr-n' : '') + '" style="--j:' + i + '"><span>' + (g[4] ? '<b class="bu-gn"><span class="bu-ga">' + E(g[0]) + '</span><span class="bu-gz" data-tipp="gname" data-t="' + E(g[4]) + '"></span></b><em class="bu-ge2"><span class="bu-ga">' + E(g[1]) + '</span><span class="bu-gz">' + E(g[5] || g[1]) + '</span></em>' : '<b>' + E(g[0]) + '</b><em>' + E(g[1]) + '</em>') + '</span><span class="bu-pr' + (g[3] ? ' bu-pr-x' : '') + '"><span class="bu-pa">' + geld(H, g[2]) + '</span>' + (g[3] ? '<span class="bu-pn">' + geld(H, g[3]) + '</span>' : '') + '</span></div>'; }).join('') + '</div>';
    var ge = '<div class="bu-ge"><h6>Gestaltung</h6><div class="bu-gf"><small>Schrift</small><div>' + F.schrift + '</div></div>' +
      '<div class="bu-gf bu-gf-x"><small>Grösse</small><div><span class="bu-g1">24 pt</span><span class="bu-g2">28 pt</span></div></div>' +
      '<div class="bu-gf"><small>Ausrichtung</small><div class="bu-aus"><span><i></i></span><span><i></i></span><span><i></i></span></div></div>' +
      '<div class="bu-gf"><small>Farbe</small><div><i class="bu-fa"></i>' + F.farbe + '</div></div></div>';
    var v1 = '<div class="bu-sicht bu-v1">' + reiter + '<div class="bu-fb-z">' + blatt + ge + '</div></div>';
    var v2 = '<div class="bu-sicht bu-v2"><h4 class="bu-h">Veröffentlichen</h4>' + ['PDF für die Druckerei erstellt', 'Flyer und Aushänge aktualisiert', 'Seite «' + F.seite + '» neu gebaut'].map(function (t, i) {
      return '<div class="bu-ok bu-ok' + (i + 1) + '"><i><svg viewBox="0 0 12 12"><path d="M2.5 6.2l2.4 2.4 4.6-5"/></svg></i>' + E(t) + '</div>'; }).join('') + '</div>';
    var leiste = '<div class="bu-leiste"><span class="bu-zust"><span>Entwurf · 3 Änderungen</span><span>Veröffentlicht</span></span><span class="bu-knopf bu-knopf-x">Veröffentlichen</span></div>';
    var h = eb('bu-fb-fen', 14, 24, 396, 532, 0, 0, fenster(H, F.werkzeug, v1 + v2 + leiste));
    var kopf = logo(H.logo, H.lr) + '<div class="bu-mini-t bu-tt">' + E(F.titel) + '</div>';
    var pdf = '<div class="bu-stk bu-aus-pdf">' + kopf + F.aus.map(function (i) { return zeile(H, F.gerichte[i]); }).join('') + '<span class="bu-licht"></span></div>' + marken() + notiz('PDF für die Druckerei', 'bu-n1');
    var tel = '<div class="bu-stk bu-tel bu-fly"><div class="bu-tel-in"><div class="bu-tel-h"><img src="' + F.bild + '" alt="" decoding="async"></div><div class="bu-mini-t bu-tt">' + E(F.titel) + '</div>' + F.tel.map(function (i) { return zeile(H, F.gerichte[i], true); }).join('') + '</div><span class="bu-licht"></span></div>' + notiz('Flyer und Aushang', 'bu-n3');
    var web = '<div class="bu-stk bu-web"><div class="bu-bz"><i></i><i></i><i></i><span>' + E(F.web) + '</span></div><div class="bu-web-in"><div class="bu-web-h"><img src="' + F.bild + '" alt="" decoding="async"><b class="bu-tt">' + E(F.titel) + '</b></div><div class="bu-mis">' + F.aus.map(function (i) { return zeile(H, F.gerichte[i]); }).join('') + '</div></div><span class="bu-licht"></span></div>' + notiz('Website · ' + F.seite, 'bu-n2');
    h += eb('bu-fb-pdf', 442, 24, 166, 236, 60, 1, pdf + '<i class="bu-ring"></i>');
    h += eb('bu-fb-tel', 620, 24, 126, 236, 60, 2, tel + '<i class="bu-ring"></i>');
    h += eb('bu-fb-web', 442, 300, 304, 222, 60, 3, web + '<i class="bu-ring"></i>');
    return { html: h, vars: '', fen: '.bu-fb-fen', linien: [['p', '.bu-ok1', ['.bu-fb-pdf']], ['f', '.bu-ok2', ['.bu-fb-tel']], ['t', '.bu-ok3', ['.bu-fb-web']]] };
  }


  /* ------------------------------------------------------------ Sales-Analyse (Robert 16.12.2026): aus dem Werkzeug Besucher,
     Herkunft, Zeit, einzelne Besuche, Weg zur Anfrage, Verlauf. Zahlen wie im Werkzeug (Beispielzahlen) */
  HAUS.tide.an = {
    tage: '30 Tage', w: ['Herkunft', 'Zeit', 'Besuche', 'Zur Anfrage', 'Verlauf'],
    kpi: [['Hamburg und Umgebung', '22 %'], ['Aus Deutschland', '81 %'], ['Länder', '12'], ['Orte', '20+']], ueber: 'Gekommen über',
    kanal: [['Google', 211, 34], ['Direkt aufgerufen', 146, 24], ['Instagram', 105, 17], ['Booking.com', 45, 7], ['Hamburg Tourismus', 24, 4], ['Tripadvisor', 17, 3], ['ChatGPT', 14, 2], ['Bing', 12, 2]],
    land: [['DE', 'Deutschland', 494, 81], ['DK', 'Dänemark', 20, 3], ['AT', 'Österreich', 16, 3], ['US', 'USA', 15, 2], ['CH', 'Schweiz', 14, 2]],
    ort: [['Hamburg', 113, 18], ['Berlin', 67, 11], ['München', 47, 8], ['Köln', 35, 6]],
    sprache: [['Deutsch', 84], ['Englisch', 6], ['Weitere', 10]],
    zkpi: [['Meiste Besuche', '18–19 Uhr'], ['Stärkster Tag', 'Dienstag']], ab18: 36, wende: 26,
    tag: [['Montag', 93, 15], ['Dienstag', 108, 18], ['Mittwoch', 91, 15], ['Donnerstag', 84, 14], ['Freitag', 76, 12], ['Samstag', 80, 13], ['Sonntag', 81, 13]],
    uhr: [2, 9, 9, 8, 23, 29, 26, 26, 31, 55, 40, 62, 66, 53, 57, 77, 73, 68, 100, 91, 88, 73, 29, 26], heat: [0, 0.15, 0.08, 0, 0.15, 0.39, 0.23, 0.08, 0.15, 0.23, 0.39, 0.31, 0.23, 0.39, 0.23, 0.08, 0.62, 0.46, 1, 0.77, 0.46, 0.62, 0.08, 0.08, 0, 0.08, 0.15, 0, 0.31, 0.08, 0.08, 0.08, 0.23, 0.39, 0.15, 0.54, 0.15, 0.54, 0.54, 0.31, 0.85, 0.31, 0.92, 0.77, 0.77, 0.69, 0.15, 0.23, 0.08, 0.08, 0.08, 0.08, 0.15, 0.08, 0, 0.08, 0.15, 0.54, 0.46, 0.46, 0.39, 0.39, 0.39, 0.77, 0.23, 0.46, 0.23, 0.62, 0.69, 0.31, 0.23, 0.08, 0, 0, 0, 0.08, 0, 0.15, 0, 0.31, 0.15, 0.46, 0.15, 0.31, 0.31, 0.39, 0.23, 0.54, 0.54, 0.31, 0.92, 0.39, 0.23, 0.54, 0.39, 0.08, 0, 0.08, 0, 0.08, 0.15, 0.08, 0.46, 0.23, 0.23, 0.23, 0.15, 0.46, 0.46, 0.08, 0.46, 0.39, 0.23, 0.39, 0.46, 0.46, 0.39, 0.23, 0.08, 0.08, 0, 0, 0.08, 0.08, 0.15, 0.15, 0.08, 0.31, 0.08, 0.31, 0.31, 0.39, 1, 0.15, 0.31, 0.77, 0.08, 0.23, 0.23, 0.31, 0.39, 0.31, 0.15, 0.31, 0, 0, 0, 0, 0.08, 0.31, 0.23, 0, 0.31, 0.15, 0.08, 0.15, 0.23, 0.31, 0.23, 0.39, 0.54, 0.69, 0.46, 0.54, 0.77, 0.39, 0.15, 0.23],
    chips: ['Alle · 400', 'Zur Anfrage · 35', 'Feier angefragt · 27', 'Anruf oder Mail · 52'],
    besuche: [['DE', 'Hamburg, Deutschland', 'Heute, 16:08 Uhr', '4 Seiten · 9 Min. 45 Sek.', 'Rechner'], ['DE', 'Düsseldorf, Deutschland', 'Heute, 15:17 Uhr', '5 Seiten · 10 Min. 4 Sek.', 'Feier'], ['DE', 'Köln, Deutschland', 'Heute, 14:58 Uhr', '2 Seiten · 1 Min. 13 Sek.', 'Kontakt'], ['DE', 'Frankfurt am Main, Deutschland', 'Heute, 13:16 Uhr', '3 Seiten · 4 Min. 58 Sek.', 'Handy'], ['DE', 'Leipzig, Deutschland', 'Heute, 12:16 Uhr', '2 Seiten · 5 Min. 25 Sek.', 'Rechner']], wahl: 0,
    besuch: { ort: 'Hamburg, Deutschland', fakten: [['Gekommen', '16:08 Uhr'], ['Geblieben', '9 Min. 45 Sek.'], ['Seiten', '4'], ['Gerät', 'Rechner'], ['Sprache', 'Deutsch'], ['Gekommen über', 'Direkt aufgerufen']],
      weg: [['16:08', 'Zimmer', '2 Min. 33 Sek.'], ['16:10', 'Kontakt und Anfrage', '2 Min. 29 Sek.'], ['16:13', 'Zimmer', '2 Min. 43 Sek.'], ['16:16', 'Kontakt und Anfrage', '2 Min.']] },
    anf: [['Von der Startseite zur Anfrage', 9.1, '31 von 341 Aufrufen der Startseite'], ['Von «Zimmer» zur Anfrage', 8.6, '35 von 408 Aufrufen von «Zimmer»'], ['Anfrage geöffnet, nicht abgesendet', 58.6, '58 von 99 Mal geöffnet'], ['Anruf oder Mail', 4.6, '58 Mal die Nummer, 13 Mal die Mail'], ['Chat mit dem Empfang', 3.2, '49 Mal geöffnet'], ['Route geöffnet', 4.1, '63 Mal angeklickt, bei 62 Besuchen']],
    vorT: 'Seiten vor der Anfrage', vor: [['Kontakt und Anfrage', 70, 41], ['Zimmer', 35, 20], ['Startseite', 31, 18], ['Anreise', 18, 10], ['Restaurants', 16, 9]],
    ges: ['Zur Anfrage', 61, '10 % der Besuche'], gesT: [['Zimmer', 41], ['Tisch im Restaurant', 20]],
    tage30: [17, 19, 18, 18, 16, 23, 22, 26, 19, 24, 17, 25, 19, 23, 19, 22, 20, 24, 22, 18, 28, 25, 17, 22, 17, 17, 21, 20, 21, 14],
    vor30: [15, 17, 19, 20, 20, 15, 20, 20, 20, 19, 14, 21, 20, 22, 17, 22, 19, 20, 14, 23, 18, 17, 17, 24, 16, 16, 22, 25, 15, 27],
    vergl: [['Besuche', '613', '574', '+7 %', 1], ['Angesehene Seiten', '1.528', '1.381', '+11 %', 1], ['Zeit je Besuch', '4:13 Min.', '4:02 Min.', '+5 %', 1], ['Zur Anfrage', '61', '52', '+17 %', 1], ['Anruf oder Mail', '70', '63', '+11 %', 1], ['Route geöffnet', '62', '53', '+17 %', 1], ['Feier angefragt', '41', '47', '−13 %', 0]],
    wochen: [['17.11.–22.11.', 111, 13, 6], ['23.11.–29.11.', 152, 17, 7], ['30.11.–06.12.', 148, 11, 7], ['07.12.–13.12.', 147, 15, 7], ['14.12.–16.12.', 55, 5, 3]], wl: 'zur Anfrage'
  };
  HAUS.kinilaw.an = {
    tage: '30 Tage', w: ['Herkunft', 'Zeit', 'Besuche', 'Unterwegs', 'Trend'],
    kpi: [['Aus Siargao', '23 %'], ['Aus Hamburg', '21 %'], ['Andere Länder', '19 %'], ['Länder', '12']], ueber: 'Kam von',
    kanal: [['Instagram', 183, 28], ['Direkt eingegeben', 180, 28], ['Google', 170, 26], ['Google Maps', 40, 6], ['Facebook', 24, 4], ['Tripadvisor', 20, 3]],
    land: [['PH', 'Philippinen', 304, 47], ['DE', 'Deutschland', 219, 34], ['AU', 'Australien', 34, 5], ['KR', 'Südkorea', 16, 2], ['US', 'USA', 15, 2]],
    ort: [['Hamburg', 138, 21], ['Del Carmen', 60, 9], ['Dapa', 48, 7], ['Manila', 40, 6]],
    sprache: [['Englisch', 54], ['Deutsch', 35], ['Weitere', 11]],
    zkpi: [['Meiste Besuche', '11–12 Uhr'], ['Stärkster Tag', 'Dienstag']], ab18: 17, wende: 23,
    tag: [['Montag', 79, 12], ['Dienstag', 106, 16], ['Mittwoch', 104, 16], ['Donnerstag', 105, 16], ['Freitag', 99, 15], ['Samstag', 75, 12], ['Sonntag', 75, 12]],
    uhr: [26, 45, 55, 60, 63, 27, 24, 29, 55, 69, 64, 100, 76, 55, 21, 21, 27, 40, 40, 47, 32, 21, 19, 19], heat: [0.29, 0.29, 0.29, 0.29, 0.29, 0.14, 0.07, 0.29, 0, 0.57, 0.21, 0.64, 0.5, 0.43, 0.07, 0.14, 0, 0.21, 0.21, 0.07, 0.29, 0.14, 0.14, 0.07, 0.14, 0.14, 0.5, 0.43, 0.64, 0.07, 0.29, 0.14, 0.36, 0.43, 0.86, 0.5, 0.5, 0.21, 0.21, 0.21, 0.14, 0.5, 0.36, 0.29, 0.21, 0, 0.36, 0.07, 0.14, 0.29, 0.29, 0.43, 0.86, 0.21, 0.14, 0.14, 0.64, 0.5, 0.5, 0.43, 0.57, 0.21, 0.07, 0.21, 0.14, 0.07, 0.36, 0.5, 0.21, 0.14, 0.07, 0.29, 0.29, 0.36, 0.29, 0.64, 0.43, 0.43, 0.14, 0.36, 0.64, 0.43, 0.21, 0.86, 0.5, 0.43, 0.29, 0.07, 0.29, 0.29, 0.07, 0.29, 0.07, 0.07, 0, 0.07, 0.14, 0.43, 0.36, 0.36, 0.14, 0.21, 0.07, 0.07, 0.14, 0.5, 0.5, 1, 0.57, 0.43, 0, 0.07, 0.07, 0.36, 0.14, 0.5, 0.36, 0.36, 0.14, 0.14, 0.14, 0.36, 0.21, 0.36, 0.14, 0.07, 0.14, 0.21, 0.21, 0.21, 0.36, 0.43, 0.43, 0.14, 0.14, 0.07, 0.43, 0.29, 0.21, 0.21, 0.21, 0.07, 0.07, 0.21, 0, 0.14, 0.5, 0.14, 0.29, 0.07, 0.21, 0.07, 0.43, 0.43, 0.21, 0.57, 0.29, 0.57, 0.14, 0.14, 0.14, 0.07, 0.43, 0.21, 0.07, 0.14, 0.07, 0],
    chips: ['Alle · 400', 'Unterwegs · 94', 'Anruf Siargao · 54', 'Anruf Hamburg · 40'],
    besuche: [['PH', 'Manila, Philippinen', 'Heute, 13:19', '3 Seiten · 3 Min. 39 Sek.', 'Handy'], ['SG', 'Singapur, Singapur', 'Heute, 11:33', '3 Seiten · 1 Min. 33 Sek.', 'Computer'], ['PH', 'Dapa, Philippinen', 'Heute, 9:46', '6 Seiten · 8 Min. 21 Sek.', 'Handy'], ['PH', 'Pilar, Philippinen', 'Heute, 3:43', '4 Seiten · 5 Min. 15 Sek.', 'Anruf Hamburg'], ['KR', 'Seoul, Südkorea', 'Heute, 1:16', 'eine Seite · 2 Min. 30 Sek.', 'Handy']], wahl: 3,
    besuch: { ort: 'Pilar, Philippinen', fakten: [['Angekommen', '3:43'], ['Geblieben', '5 Min. 15 Sek.'], ['Seiten', '4'], ['Gerät', 'Handy'], ['Sprache', 'Englisch'], ['Kam von', 'Instagram']],
      weg: [['3:43', 'Karte', '1 Min. 8 Sek.'], ['3:44', 'Hamburg', '23 Sek.'], ['3:44', 'Karte', '2 Min. 22 Sek.'], ['3:47', 'Hamburg', '1 Min. 22 Sek.', 'Anruf Hamburg']] },
    anf: [['Von der Startseite', 17, '76 von 447 Aufrufen der Startseite'], ['Von der Karte', 16.1, '58 von 361 Aufrufen der Karte'], ['Anrufe nach Siargao', 53.7, '79 von 147 Anrufen, 68 nach Hamburg'], ['Seite Siargao ohne Anruf', 64.8, '136 von 210 Aufrufen der Seite'], ['Von der Seite Hamburg', 35, '72 von 206 Aufrufen der Seite'], ['Von der Geschichte', 14.4, '29 von 201 Aufrufen der Seite']],
    vorT: 'Seiten vor dem Anruf', vor: [['Start', 76], ['Siargao', 74], ['Hamburg', 72], ['Karte', 58], ['Geschichte', 29]],
    ges: ['Unterwegs', 147, 'Gäste, die danach anriefen'], gesT: [['Anruf Siargao', 79], ['Anruf Hamburg', 68]],
    tage30: [18, 18, 28, 20, 21, 15, 18, 21, 28, 29, 26, 21, 17, 23, 16, 23, 24, 25, 17, 21, 23, 25, 19, 24, 28, 16, 22, 15, 26, 16],
    vor30: [14, 13, 20, 20, 19, 25, 13, 18, 14, 16, 19, 24, 22, 20, 17, 21, 22, 21, 20, 23, 18, 20, 18, 17, 19, 25, 19, 15, 20, 21],
    vergl: [['Besuche', '643', '573', '+12 %', 1], ['Angesehene Seiten', '1.425', '1.299', '+10 %', 1], ['Seiten pro Besuch', '2,2', '2,3', '−4 %', 0], ['Zeit pro Besuch', '2:56 Min.', '3:03 Min.', '−4 %', 0], ['Unterwegs', '147', '151', '−3 %', 0], ['Anruf Siargao', '79', '78', '+1 %', 1], ['Anruf Hamburg', '68', '73', '−7 %', 0]],
    wochen: [['17.–22. Nov.', 120, 24, 6], ['23.–29. Nov.', 160, 39, 7], ['30. Nov.–6. Dez.', 149, 35, 7], ['7.–13. Dez.', 157, 38, 7], ['14.–16. Dez.', 57, 11, 3]], wl: 'unterwegs'
  };
  function asMarke(n) { var k = /^Direkt/.test(n) ? 'Direkt' : n; return LOGO[k] ? marke(k) : '<span class="as-mono">' + E(n.charAt(0)) + '</span>'; }
  function asZeile(name, vorne, wert, pct, max, j) {
    return '<div class="as-r" style="--j:' + j + ';--w:' + Math.max(3, Math.round(wert / max * 100)) + '%">' + vorne + '<span class="as-rn">' + E(name) + '</span><em data-zahl="' + wert + '">0</em>' + (pct != null ? '<small>' + pct + ' %</small>' : '<small></small>') + '</div>';
  }
  function asKpi(k) { return '<div class="as-kpi as-kpi' + k.length + '">' + k.map(function (x) { return '<div><small>' + E(x[0]) + '</small><b>' + E(x[1]) + '</b></div>'; }).join('') + '</div>'; }
  function asFen(H, i, leib) { return fenster(H, H.an.w[i], '<div class="bu-sicht bu-fest as-l">' + leib + '</div>'); }
  function asKarte(t, inner, cls) { return '<div class="bu-k as-k ' + (cls || '') + '"><h5>' + E(t) + '</h5>' + inner + '</div>'; }
  function asKopf(t, H) { return '<div class="as-kopf"><h4 class="bu-h">' + E(t) + '</h4><span class="as-tage">' + E(H.an.tage) + ' · Beispielzahlen</span></div>'; }
  function asRing(p, gross) { var r = gross ? 30 : 20, u = 100; return '<svg class="as-ring" viewBox="0 0 ' + (r * 2 + 8) + ' ' + (r * 2 + 8) + '" aria-hidden="true"><circle class="as-r0" cx="' + (r + 4) + '" cy="' + (r + 4) + '" r="' + r + '" pathLength="100"/><circle class="as-r1" cx="' + (r + 4) + '" cy="' + (r + 4) + '" r="' + r + '" pathLength="100" style="--o:' + (u - p).toFixed(1) + '"/></svg>'; }
  function pz(H, v) { return /^en/.test(document.documentElement.lang) ? String(v) : String(v).replace('.', ','); }

  function bauHerkunft(H) {
    var A = H.an, km = A.kanal[0][1], lm = A.land[0][2], om = A.ort[0][1];
    var leib = asKopf('Woher die Gäste kommen', H) + asKpi(A.kpi) + '<h5 class="as-h5">' + E(A.ueber) + '</h5>' +
      '<div class="as-liste as-g1 as-kanal as-n' + A.kanal.length + '">' + A.kanal.map(function (k, i) { return asZeile(k[0], asMarke(k[0]), k[1], k[2], km, i); }).join('') + '</div>';
    var h = eb('as-f', 18, 12, 452, 558, 0, 0, asFen(H, 0, leib));
    h += eb('as-c1', 486, 12, 256, 216, 60, 1, asKarte('Länder', '<div class="as-liste as-g2">' + A.land.map(function (l, i) { return asZeile(l[1], '<span class="as-cc">' + l[0] + '</span>', l[2], l[3], lm, i); }).join('') + '</div>'));
    h += eb('as-c2', 486, 242, 256, 184, 60, 2, asKarte('Orte', '<div class="as-liste as-g3">' + A.ort.map(function (o, i) { return asZeile(o[0], '', o[1], o[2], om, i); }).join('') + '</div>', 'as-ohne'));
    h += eb('as-c3', 486, 438, 256, 132, 60, 3, asKarte('Sprache des Browsers', '<div class="bu-ger">' + geraetRing(A.sprache.map(function (s) { return s[1]; })) + '<ul>' + A.sprache.map(function (s, i) { return '<li><i style="background:' + ['var(--h-a)', 'var(--h-z)', 'var(--h-l)'][i] + '"></i>' + E(s[0]) + '<em>' + s[1] + ' %</em></li>'; }).join('') + '</ul></div>'));
    return { html: h, vars: '' };
  }
  function bauZeit(H) {
    var A = H.an, tm = Math.max.apply(null, A.tag.map(function (t) { return t[1]; })), tage = ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'];
    var leib = asKopf('Wann Gäste vorbeischauen', H) + asKpi(A.zkpi) +
      '<h5 class="as-h5">Zu welcher Uhrzeit</h5><div class="as-uhr as-g1">' + A.uhr.map(function (u, i) { return '<i' + (u === 100 ? ' class="as-max"' : '') + ' style="--h:' + Math.max(3, u) + '%;--j:' + i + '"></i>'; }).join('') + '</div>' +
      '<div class="as-uhr-ax"><span>0</span><span>6</span><span>12</span><span>18</span><span>23 Uhr</span></div>' +
      '<h5 class="as-h5">Wochentag und Stunde</h5><div class="as-heat as-g2">' + tage.map(function (t, w) { return '<span>' + t + '</span>' + A.heat.slice(w * 24, w * 24 + 24).map(function (a, h) { return '<i style="--a:' + Math.max(.06, a) + ';--d:' + (h + w * 2) + '"></i>'; }).join(''); }).join('') + '</div>';
    var h = eb('as-f', 18, 12, 452, 558, 0, 0, asFen(H, 1, leib));
    h += eb('as-c1', 486, 12, 256, 330, 60, 1, asKarte('Nach Wochentag', '<div class="as-liste as-g3">' + A.tag.map(function (t, i) { return asZeile(t[0], '', t[1], t[2], tm, i); }).join('') + '</div>', 'as-ohne'));
    h += eb('as-c2', 486, 356, 256, 214, 60, 2, '<div class="bu-k as-k as-zwei as-g4"><div>' + asRing(A.ab18, 1) + '<b>' + A.ab18 + ' %</b><small>Besuche ab 18 Uhr</small></div><div>' + asRing(A.wende, 1) + '<b>' + A.wende + ' %</b><small>am Wochenende</small></div></div>');
    return { html: h, vars: '' };
  }
  function bauBesuch(H) {
    var A = H.an, D = A.besuch;
    var leib = asKopf('Jeder Besuch, Schritt für Schritt', H) + '<div class="as-chips">' + A.chips.map(function (c, i) { return '<span' + (i ? '' : ' class="as-an"') + '>' + E(c) + '</span>'; }).join('') + '</div>' +
      '<h5 class="as-h5">Heute</h5><div class="as-bes">' + A.besuche.slice(0, 4).map(function (b, i) { return '<div class="as-b' + (i === A.wahl ? ' as-sel' : '') + '" style="--j:' + i + '"><span class="as-cc as-cc-r">' + b[0] + '</span><span class="as-bt"><b>' + E(b[1]) + '</b><small>' + E(b[2]) + '</small><small>' + E(b[3]) + '</small></span><em>' + E(b[4]) + '</em></div>'; }).join('') + '</div>';
    var h = eb('as-f', 18, 12, 452, 558, 0, 0, asFen(H, 2, leib));
    h += eb('as-d', 486, 12, 256, 558, 60, 0, '<div class="bu-k as-k as-det"><small class="as-ue">Besuch · Heute</small><h4>' + E(D.ort) + '</h4><div class="as-fakt">' + D.fakten.map(function (f) { return '<div><small>' + E(f[0]) + '</small><b>' + E(f[1]) + '</b></div>'; }).join('') + '</div>' +
      '<h5>Der Weg durch die Website</h5><ol class="as-weg">' + D.weg.map(function (w, i) { return '<li style="--j:' + i + '"><time>' + E(w[0]) + '</time><b>' + E(w[1]) + '</b><small>' + E(w[2]) + '</small>' + (w[3] ? '<em>' + E(w[3]) + '</em>' : '') + '</li>'; }).join('') + '</ol></div>', '1');
    return { html: h, vars: '' };
  }
  function bauAnfrage(H) {
    var A = H.an, vm = A.vor[0][1], gm = A.gesT[0][1] + A.gesT[1][1];
    var leib = asKopf(A.w[3] === 'Unterwegs' ? 'Was zum Anruf führt' : 'Was zur Anfrage führt', H) + '<div class="as-anf as-g1">' + A.anf.map(function (a, i) { return '<div class="as-a" style="--j:' + i + '">' + asRing(a[1]) + '<b>' + pz(H, a[1]) + ' %</b><span>' + E(a[0]) + '</span><small>' + E(a[2]) + '</small></div>'; }).join('') + '</div>';
    var h = eb('as-f', 18, 12, 452, 558, 0, 0, asFen(H, 3, leib));
    h += eb('as-c1', 486, 12, 256, 300, 60, 1, asKarte(A.vorT, '<div class="as-liste as-g2">' + A.vor.map(function (v, i) { return asZeile(v[0], '', v[1], v[2] != null ? v[2] : null, vm, i); }).join('') + '</div>', 'as-ohne'));
    h += eb('as-c2', 486, 326, 256, 244, 60, 2, '<div class="bu-k as-k as-ges as-g3"><small class="as-ue">' + E(A.ges[0]) + '</small><b data-zahl="' + A.ges[1] + '">0</b><p>' + E(A.ges[2]) + '</p><div class="as-split"><i style="--w:' + Math.round(A.gesT[0][1] / gm * 100) + '%"></i></div><ul>' + A.gesT.map(function (t, i) { return '<li><i class="as-sp' + i + '"></i>' + E(t[0]) + '<em>' + t[1] + '</em></li>'; }).join('') + '</ul></div>');
    return { html: h, vars: '' };
  }
  function bauVerlauf(H) {
    var A = H.an, W = 412, G = 118, mx = Math.max.apply(null, A.tage30.concat(A.vor30)) * 1.1;
    var k = kurve(A.tage30.map(function (v) { return v / mx * 100; }), W, G, 8, 4), v = kurve(A.vor30.map(function (x) { return x / mx * 100; }), W, G, 8, 4);
    var wmax = Math.max.apply(null, A.wochen.map(function (w) { return w[1] / w[3]; }));
    var leib = asKopf('Wie sich die Besuche entwickeln', H) + '<div class="as-leg"><span><i></i>Dieser Zeitraum</span><span><i class="as-leg2"></i>Die 30 Tage davor</span></div>' +
      '<div class="as-kv as-g1"><svg viewBox="0 0 ' + W + ' ' + G + '" preserveAspectRatio="none" aria-hidden="true"><path class="as-kv-v" d="' + v.d + '"/><path class="as-kv-f" d="' + k.d + ' L' + W + ',' + G + ' L0,' + G + ' Z"/><path class="as-kv-l" pathLength="1" d="' + k.d + '"/></svg></div>' +
      '<div class="as-tab as-g2"><div class="as-th"><span></span><small>Jetzt</small><small>Davor</small><small></small></div>' + A.vergl.map(function (z, i) { return '<div class="as-tr" style="--j:' + i + '"><span>' + E(z[0]) + '</span><b>' + E(z[1]) + '</b><small>' + E(z[2]) + '</small><em class="' + (z[4] ? 'as-auf' : 'as-ab') + '">' + E(z[3]) + '</em></div>'; }).join('') + '</div>';
    var h = eb('as-f', 18, 12, 452, 558, 0, 0, asFen(H, 4, leib));
    h += eb('as-c1', 486, 12, 256, 558, 60, 1, asKarte('Woche für Woche', '<div class="as-wo as-g3">' + A.wochen.map(function (w, i) { return '<div class="as-w" style="--j:' + i + ';--w:' + Math.round(w[1] / w[3] / wmax * 100) + '%"><div><span>' + E(w[0]) + '</span><small>' + (w[3] < 7 ? w[3] + ' Tage' : '') + '</small></div><i></i><div><b data-zahl="' + w[1] + '">0</b><small>' + w[2] + ' ' + E(A.wl) + '</small></div></div>'; }).join('') + '</div><p class="as-fuss">Montag bis Sonntag. Bei angebrochenen Wochen zeigt der Balken den Schnitt je Tag.</p>', 'as-ohne'));
    return { html: h, vars: '' };
  }

  var BAU = { marketing: bauMarketing, sales: bauSales, fb: bauFB, mbuch: bauMbuch, sticker: bauSticker, herkunft: bauHerkunft, zeit: bauZeit, besuch: bauBesuch, anfrage: bauAnfrage, verlauf: bauVerlauf };

  /* Abläufe: [Zeit in ms, Klasse]. Klassen sammeln sich, «-x» nimmt eine wieder weg, pN ist der Schritt links */
  var ABLAUF = {
    herkunft: { ende: 9000, weich: 1, takte: [[0, 'an'], [300, 'graf'], [350, 'a1'], [750, 'a2'], [1150, 'a3'], [1500, 'geraet']] },
    zeit: { ende: 10000, weich: 1, takte: [[0, 'an'], [300, 'graf'], [350, 'a1'], [800, 'a2'], [1400, 'a3'], [1800, 'a4']] },
    besuch: { ende: 11000, weich: 1, takte: [[0, 'an'], [350, 'a1'], [900, 'wahl'], [1250, 'p1'], [1800, 'a2']] },
    anfrage: { ende: 10000, weich: 1, takte: [[0, 'an'], [300, 'graf'], [350, 'a1'], [800, 'a2'], [1300, 'a3']] },
    verlauf: { ende: 10000, weich: 1, takte: [[0, 'an'], [300, 'graf'], [350, 'a1'], [800, 'a2'], [1300, 'a3']] },
    marketing: { ende: 31200, takte: [[0, 'an'], [500, 'p1'], [3700, 'wahl'], [4200, 'tippt'], [5400, 'nimm'], [6000, 'druck'], [6300, '-druck'], [6400, 'pub'], [6800, 'wneu'], [10800, 'p2'], [11300, 'vorl'], [12200, 'bea'], [13800, 'efoto'], [15000, 'etitel'], [16600, 'efmt'], [17600, 'export'], [19800, 'vorl2'], [22800, 'p3'], [23300, 'hlin'], [24000, 'hin'], [26900, 'hdruck'], [27200, '-hdruck'], [27300, 'hpub'], [27700, 'live']] },
    sales: { ende: 31800, takte: [[0, 'an'], [500, 'p1'], [1000, 'graf'], [1700, 'quellen'], [2300, 'uhr'], [2900, 'seiten'], [3300, 'scrub'], [3600, 'geraet'], [8600, 'p2'], [9100, 'themen'], [9300, 'eing1'], [9900, 'eing2'], [10500, 'eing3'], [12000, 'beantw'], [14600, 'p3'], [15900, 'ctipp'], [19500, 'senden'], [19700, 'frage'], [20300, 'dots'], [21500, 'cwahl'], [24300, 'cnimm'], [25000, 'cgast'], [25600, 'dots2'], [27200, 'antwort']] },
    mbuch: { ende: 18800, takte: [[0, 'an'], [900, 'msuch'], [2300, 'mtreffer'], [3200, 'mwahl'], [4400, 'mgross'], [6000, 'mholen'], [7400, 'mtext'], [10800, 'mtfertig'], [11900, 'mflug'], [11950, 'mtel'], [12600, 'mrein'], [13900, 'mpost']] },
    sticker: { ende: 11400, takte: [[0, 'an'], [900, 'sform'], [2300, 'sfarbe'], [3600, 'stext'], [6300, 'sdruck'], [7300, 'sgesp']] },
    fb: { ende: 16400, weich: 1000, takte: [[0, 'an'], [500, 'p1'], [900, 'gerichte'], [2100, 'waehl'], [2800, 'zieh'], [3100, 'snap'], [3800, 'gross'], [4000, '-snap'], [4600, '-waehl'], [4900, 'gname'], [7000, 'gneu'], [7300, 'preis'], [8700, 'preisneu'], [9000, 'druck'], [9300, '-druck'], [9400, 'pub'], [9450, 'o'], [9500, 'p2'], [10100, 'c1'], [10900, 'c2'], [11700, 'c3']] }
  };
  var ENDE = {
    herkunft: 'an graf a1 a2 a3 geraet', zeit: 'an graf a1 a2 a3 a4', besuch: 'an a1 wahl p1 a2', anfrage: 'an graf a1 a2 a3', verlauf: 'an graf a1 a2 a3',
    marketing: 'an p3 wahl tippt nimm pub wneu vorl bea efoto etitel efmt export vorl2 hlin hin hpub live',
    sales: 'an p3 graf quellen uhr geraet seiten themen eing1 eing2 eing3 beantw ctipp senden frage cwahl cnimm cgast antwort',
    fb: 'an p2 gerichte zieh gross preis preisneu gname gneu pub c1 c2 c3',
    mbuch: 'an msuch mtreffer mwahl mgross mholen mtext mtfertig mflug mtel mrein mpost',
    sticker: 'an sform sfarbe stext sdruck sgesp'
  };
  var TIPPAB = { etitel: 900, hin: 900, ctipp: 500, gname: 700, msuch: 250, stext: 350, mtext: 700 };
  var GRUND = ['bu-st', 'bu-mk', 'bu-sl', 'bu-as', 'bu-fb', 'bu-mb', 'bu-sk', 'bu-wechselt', 'bu-null'];

  /* ------------------------------------------------------------ Ablauf */
  function zaehle(st, H) {
    alle('[data-zahl]', st).forEach(function (el) {
      var ziel = +el.getAttribute('data-zahl'), t0 = performance.now();
      if (ruhig) { el.textContent = zahl(H, ziel); return; }
      (function lauf(t) { var f = Math.min(1, (t - t0) / 1700), e = 1 - Math.pow(1 - f, 3); el.textContent = zahl(H, Math.round(ziel * e)); if (f < 1 && st.classList.contains('bu-graf')) requestAnimationFrame(lauf); })(t0);
    });
  }
  function fahre(st, B) {
    var g = st.querySelector('.bu-pkt'), tip = st.querySelector('.bu-tip'), svg = st.querySelector('.bu-sl-g svg');
    if (!g || !B.kurve) return;
    var p = B.kurve, t0 = performance.now(), dauer = 4200;
    (function lauf(t) {
      if (!st.classList.contains('bu-scrub')) return;
      var f = Math.min(1, (t - t0) / dauer), e = f < .5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
      var x = e * (p.length - 1), i = Math.min(p.length - 2, Math.floor(x)), r = x - i;
      var px = p[i][0] + (p[i + 1][0] - p[i][0]) * r, py = p[i][1] + (p[i + 1][1] - p[i][1]) * r;
      g.setAttribute('transform', 'translate(' + px.toFixed(1) + ' 0)');
      g.querySelectorAll('circle').forEach(function (c) { c.setAttribute('cy', py.toFixed(1)); });
      var sx = svg.clientWidth / 412, sy = svg.clientHeight / 160;
      tip.style.left = Math.max(46, Math.min(svg.clientWidth - 46, px * sx)) + 'px'; tip.style.top = (py * sy) + 'px';
      tip.firstChild.textContent = B.werte[Math.round(x)];
      if (f < 1) requestAnimationFrame(lauf);
    })(t0);
  }

  function Buehne(st) {
    var art = st.getAttribute('data-bu'), A = ABLAUF[art]; if (!A) return;
    var sec = st.closest('.bu-s-bu') || st.closest('.bl-kap'), buehne = st.parentElement;
    var punkte = alle('[data-schritt]', sec), knoepfe = alle('.bu-haus button', sec), schalter = sec.querySelector('.bu-haus');
    var hk = st.closest('[data-haus]'), haus = sec.getAttribute('data-haus') || (hk && hk.getAttribute('data-haus')) || 'tide', H, B, uhren = [], laeuft = false, sichtbar = false;
    var beginn = {}; A.takte.forEach(function (t) { var m = /^p(\d)$/.exec(t[1]); if (m) beginn[m[1]] = t[0]; });
    /* Bündel-Seiten (Robert 15.12.2026): ein Kapitel spielt nur seinen Teil der Bühne, data-nur="Schritt" oder "Schritt:bis ms", danach von vorn */
    var nur = st.getAttribute('data-nur'), von = 0, bis = A.ende, halte = +(st.getAttribute('data-halt') || 6500); /* Robert 16.12.2026: das fertige Bild bleibt länger stehen */
    if (nur) { var np = nur.split(':'); von = beginn[np[0]] || 0; bis = A.ende; Object.keys(beginn).forEach(function (k) { if (beginn[k] > von && beginn[k] < bis) bis = beginn[k]; }); if (np[1]) bis = +np[1]; }
    var schluss = nur && bis < A.ende ? bis + halte : A.ende + 3000;

    function baue() {
      H = HAUS[haus]; B = BAU[art](H);
      st.setAttribute('data-haus', haus); sec.setAttribute('data-haus', haus);
      if (schalter) schalter.setAttribute('data-haus', haus);
      knoepfe.forEach(function (k) { k.setAttribute('aria-pressed', k.getAttribute('data-haus') === haus ? 'true' : 'false'); });
      var hoch = B.hoch || 580;
      st.style.cssText = B.vars + ';height:' + hoch + 'px;margin-top:' + (-hoch / 2) + 'px';
      buehne.style.aspectRatio = '760 / ' + hoch;
      st.innerHTML = B.html + (B.linien ? '<svg class="bu-lin" viewBox="0 0 760 ' + hoch + '" style="height:' + hoch + 'px" aria-hidden="true">' + B.linien.map(function (l) {
        return l[2].map(function (z, i) { return '<path class="bu-la bu-ln-' + l[0] + '" data-a="' + l[0] + i + '"/><path class="bu-ln bu-ln-' + l[0] + '" data-l="' + l[0] + i + '" pathLength="1"/><circle class="bu-ld bu-ln-' + l[0] + '" data-d="' + l[0] + i + '" r="2.6"/>'; }).join('') +
          '<circle class="bu-lq bu-ln-' + l[0] + '" data-q="' + l[0] + '" r="3.6"/>';
      }).join('') + '</svg>' : '');
      richtung();
      /* alle Bilder der Bühne gleich fertig machen, damit beim Wechsel nichts nachlädt (Robert 15.12.2026) */
      alle('img', st).forEach(function (i) { i.setAttribute('decoding', 'sync'); if (i.decode) i.decode().catch(function () {}); });
      skaliere(); scroll(); linien();
    }
    var abJetzt = 0;
    function schritt(n) {
      var ende = A.ende; Object.keys(beginn).forEach(function (k) { if (beginn[k] > beginn[n] && beginn[k] < ende) ende = beginn[k]; });
      var dauer = Math.max(.5, (ende - Math.max(beginn[n] || 0, abJetzt)) / 1000);
      punkte.forEach(function (li) {
        if (+li.getAttribute('data-schritt') === n && !li.classList.contains('bu-an')) li.style.setProperty('--d', dauer.toFixed(2) + 's');
        var s = +li.getAttribute('data-schritt');
        /* der Faden des neuen Schritts beginnt immer links, auch wenn er eben noch voll stand (Neubeginn, Klick) */
        if (s === n && !li.classList.contains('bu-an')) { li.classList.remove('bu-war'); li.classList.add('bu-null-s'); getComputedStyle(li, '::after').transform; li.classList.remove('bu-null-s'); }
        li.classList.toggle('bu-an', s === n); li.classList.toggle('bu-war', s < n); li.setAttribute('aria-current', s === n ? 'step' : 'false');
      });
    }
    function setze(k) {
      if (k.charAt(0) === '-') { st.classList.remove('bu-' + k.slice(1)); return; }
      var m = /^p(\d)$/.exec(k);
      if (m) { ['p1', 'p2', 'p3'].forEach(function (p) { st.classList.remove('bu-' + p); }); schritt(+m[1]); }
      var cv = /^(frage|dots|antwort)$/.test(k) && laeuft && !ruhig ? st.querySelector('.bu-cv') : null, vor = cv ? [].map.call(cv.children, function (e) { return e.getBoundingClientRect().top; }) : null;
      st.classList.add('bu-' + k);
      /* Chat: was schon steht, rutscht weich nach oben, wenn unten etwas Neues dazukommt */
      if (cv) { var sk = cv.offsetHeight / (cv.getBoundingClientRect().height || 1); [].forEach.call(cv.children, function (e, i) { var d = (vor[i] - e.getBoundingClientRect().top) * sk; if (!e.offsetHeight || Math.abs(d) < 1 || !vor[i]) return; e.style.transition = 'none'; e.style.transform = 'translateY(' + d.toFixed(1) + 'px)'; void e.offsetWidth; e.style.transition = 'transform .75s cubic-bezier(.22,.8,.2,1)'; e.style.transform = ''; }); }
      if (k === 'graf') zaehle(st, H);
      if (art === 'sales' && (k === 'p2' || k === 'beantw')) pfZahl(k);
      tipp(k);
      if (k === 'scrub') fahre(st, B);
    }
    function leer() {
      st.className = st.className.split(' ').filter(function (c) { return GRUND.indexOf(c) >= 0; }).join(' ');
      punkte.forEach(function (li) { li.classList.remove('bu-an', 'bu-war'); li.setAttribute('aria-current', 'false'); });
      alle('[data-zahl]', st).forEach(function (el) { el.textContent = '0'; });
      alle('[data-tipp]', st).forEach(function (el) { el.textContent = ''; });
      alle('[data-zz]', st).forEach(function (el) { el.style.setProperty('--f', 0); });
      alle('[data-zl]', st).forEach(function (el) { el.textContent = el.getAttribute('data-zl'); });
    }
    /* ab: Zeitpunkt im Ablauf. Alles davor gilt sofort (im selben Bild, also ohne Sprung), der Rest läuft weiter */
    function start(ab, weich) {
      halt(); ab = ab || 0;
      var war = st.classList.contains('bu-an'), neu = !ab && !weich;
      if (nur && ab < von) ab = von;
      /* Neustart von vorn: der alte Stand verschwindet in einem Bild, ohne Abgang, damit nichts über den neuen Auftritt blendet */
      if (neu) st.classList.add('bu-null');
      leer(); laeuft = true;
      if (weich && !nur) ab = A.weich || Math.max(0, (beginn['1'] || 0) - 120);
      st.classList.toggle('bu-wieder', !!weich); abJetzt = ab;
      if (neu) { void st.offsetWidth; st.classList.remove('bu-null'); }
      A.takte.forEach(function (t) {
        if (nur && t[0] >= bis && bis < A.ende) return;
        if (ab && t[0] <= ab) { if (t[1] === 'an' && !war) { uhren.push(setTimeout(function () { setze('an'); }, 30)); } else setze(t[1]); return; }
        uhren.push(setTimeout(function () { setze(t[1]); }, t[0] - ab + 80));
      });
      /* Robert 15.12.2026: am Ende beginnt derselbe Ablauf von vorn, ohne dass die Bühne leer wird: das Fenster bleibt stehen, die Stücke wechseln weich */
      uhren.push(setTimeout(function () { start(0, true); }, schluss - ab));
    }
    function halt() { uhren.forEach(clearTimeout); uhren = []; laeuft = false; }
    /* Postfach: die Zahlen laufen beim Auftritt hoch, beim Beantworten sinkt «Ohne Antwort» um die beantworteten Fragen */
    function pfZahl(k) {
      var n = H.sl.offen.length;
      alle('[data-zl]', st).forEach(function (el) {
        var v = +el.getAttribute('data-zl'), of = el.parentNode.classList.contains('bu-of');
        if (k === 'beantw' && !of) return;
        var a = k === 'beantw' ? v : 0, b = k === 'beantw' ? v - n : v;
        if (ruhig || !laeuft) { el.textContent = st.classList.contains('bu-beantw') && of ? v - n : (k === 'beantw' ? b : v); return; }
        var t0 = performance.now(), dauer = k === 'beantw' ? 900 : 1300, wart = k === 'beantw' ? 700 : 450;
        el.textContent = a;
        (function lauf(t) { var f = Math.max(0, Math.min(1, (t - t0 - wart) / dauer)), e = 1 - Math.pow(1 - f, 3); el.textContent = Math.round(a + (b - a) * e); if (f < 1 && laeuft) requestAnimationFrame(lauf); })(t0);
      });
    }
    /* Robert 15.12.2026: Text wird Buchstabe für Buchstabe getippt, Feld und Vorschau rechts gleichzeitig */
    function tipp(k) {
      alle('[data-tipp="' + k + '"]', st).forEach(function (el) {
        var t = el.getAttribute('data-t') || '', teile = t.split('|'), ab = +(el.getAttribute('data-ab') || TIPPAB[k] || 0);
        el.innerHTML = teile.map(function (p, i) { return '<span class="bu-tz' + (i ? ' bu-tz2' : '') + '"></span>'; }).join('');
        var ziele = alle('.bu-tz', el), tx = teile.join(''), grenzen = [], n = 0;
        teile.forEach(function (p) { n += p.length; grenzen.push(n); });
        var zz = alle('[data-zz="' + k + '"]', st);
        var schreib = function (z) {
          var a = 0; ziele.forEach(function (e, i) { var b = grenzen[i]; e.textContent = tx.slice(a, Math.min(z, b)); a = b; });
          zz.forEach(function (e) {
            var v = +e.getAttribute('data-von'), b = +e.getAttribute('data-bis'), f = Math.max(0, Math.min(1, (z - v) / (b - v))), g = (e.getAttribute('data-g') || '').split(' ').map(Number);
            /* nur ganze Buchstaben: auf die nächste Lücke zwischen zwei Zeichen im Bild runden */
            if (f > 0 && f < 1) { var w = 1; for (var i = 0; i < g.length; i++) if (g[i] >= f - .02) { w = g[i]; break; } f = w; }
            e.style.setProperty('--f', f.toFixed(3));
          });
        };
        if (ruhig || !laeuft) { schreib(tx.length); return; }
        var zeit = ab;
        for (var i = 1; i <= tx.length; i++) {
          (function (z) { uhren.push(setTimeout(function () { schreib(z); }, zeit)); })(i);
          zeit += 48 + (i % 3) * 16 + (tx.charAt(i - 1) === ' ' ? 70 : 0);
        }
      });
    }
    function still() { leer(); if (nur) { A.takte.forEach(function (t) { if (t[0] < bis || bis >= A.ende) setze(t[1]); }); return; } ENDE[art].split(' ').forEach(function (k) { setze(k); }); }
    function wechsle(neu) {
      halt(); haus = neu;
      if (ruhig) { baue(); still(); return; }
      st.classList.add('bu-wechselt');
      setTimeout(function () { baue(); leer(); st.classList.remove('bu-wechselt'); if (sichtbar) start(0); }, 400);
    }
    /* Auftritt aus der Richtung, in der ein Teil auf der Bühne liegt: links von links, oben von oben, rechts von rechts */
    function richtung() {
      alle('.bu-eb', st).forEach(function (e) {
        var x = e.offsetLeft + e.offsetWidth / 2 - 380, y = e.offsetTop + e.offsetHeight / 2 - st.offsetHeight / 2, d = Math.sqrt(x * x + y * y);
        if (d < 50) { x = 0; y = 1; d = 1; }
        var i = +e.style.getPropertyValue('--n') || 0;
        var wg = nur || st.closest('.bl-kap') ? 110 : 340; /* in den Kapiteln kürzerer Weg, damit nichts über die Schrift daneben fliegt */
        e.style.setProperty('--ex', (x / d * wg).toFixed(0) + 'px'); e.style.setProperty('--ey', (y / d * wg).toFixed(0) + 'px');
        e.style.setProperty('--er', (x === 0 ? 0 : (i % 2 ? 3 : -3)) + 'deg');
      });
    }
    /* Verbindungslinien: gerade, mit rechten Ecken, aus dem Fenster zu den Stücken. Jedes Bild neu aus den echten Lagen
       berechnet, damit sie verbunden bleiben, wenn Fenster und Stücke beim Scrollen gegeneinander laufen */
    var linTick = 0;
    function linien() {
      if (!B || !B.linien) return;
      var sk = parseFloat(st.style.getPropertyValue('--sk')) || 1, r = buehne.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var hm = st.offsetHeight / 2;
      var lok = function (el) { var q = el.getBoundingClientRect(); return { l: 380 + (q.left - cx) / sk, r: 380 + (q.right - cx) / sk, t: hm + (q.top - cy) / sk, b: hm + (q.bottom - cy) / sk }; };
      var fen = st.querySelector(B.fen); if (!fen) return;
      var W = lok(fen), links = 999;
      /* Sammelschiene: immer in der Mitte der Rinne zwischen Fenster und erster Spalte, für alle Linien gleich */
      B.linien.forEach(function (l) { l[2].forEach(function (s) { var e = st.querySelector(s); if (e) links = Math.min(links, lok(e).l); }); });
      var tx = (W.r + links) / 2;
      B.linien.forEach(function (l) {
        var q = st.querySelector(l[1]); if (!q) return;
        var S = lok(q), Z = l[2].map(function (s) { var e = st.querySelector(s); return e ? lok(e) : null; });
        var sx, sy, kopf, rechts = S.r > W.r - 46;
        if (rechts) { sx = S.r; sy = (S.t + S.b) / 2; kopf = 'M' + sx.toFixed(1) + ',' + sy.toFixed(1); }
        else { sx = (S.l + S.r) / 2; sy = S.b + 6; kopf = 'M' + sx.toFixed(1) + ',' + S.b.toFixed(1) + ' V' + sy.toFixed(1); }
        var qd = st.querySelector('[data-q="' + l[0] + '"]'); qd.setAttribute('cx', sx.toFixed(1)); qd.setAttribute('cy', (rechts ? sy : S.b).toFixed(1));
        Z.forEach(function (z, i) {
          if (!z) return;
          var d = kopf + ' H' + tx.toFixed(1), ex, ey;
          if (z.l - tx < 34) { ey = (z.t + z.b) / 2; ex = z.l; d += ' V' + ey.toFixed(1) + ' H' + ex.toFixed(1); }
          else { ex = (z.l + z.r) / 2; ey = z.t; d += ' V' + (z.t - (z.t < 40 ? 13 : 8)).toFixed(1) + ' H' + ex.toFixed(1) + ' V' + ey.toFixed(1); }
          var p = st.querySelector('[data-l="' + l[0] + i + '"]'), c = st.querySelector('[data-d="' + l[0] + i + '"]');
          p.setAttribute('d', d); st.querySelector('[data-a="' + l[0] + i + '"]').setAttribute('d', d); c.setAttribute('cx', ex.toFixed(1)); c.setAttribute('cy', ey.toFixed(1));
          if (!p.style.getPropertyValue('--ld')) {
            var len = Math.abs(sx - tx) + Math.abs(sy - ey) + Math.abs(tx - ex) + 20, t = Math.max(.6, len / 460);
            p.style.setProperty('--ld', t.toFixed(2) + 's'); c.style.setProperty('--ld', t.toFixed(2) + 's');
            var ziel = st.querySelector(l[2][i]); if (ziel && !ziel.style.getPropertyValue('--wd')) ziel.style.setProperty('--wd', Math.max(0, t - .15).toFixed(2) + 's');
          }
        });
      });
    }
    function linLauf() { if (!sichtbar || !B.linien) { linTick = 0; return; } linien(); linTick = requestAnimationFrame(linLauf); }
    function skaliere() { var b = buehne.clientWidth; if (b) st.style.setProperty('--sk', (b / 760 * (window.innerWidth > 860 ? .98 : .9)).toFixed(4)); }

    /* Panel im Hintergrund (nur Marketing): schwebt zu fester Zeit von unten ein, sobald der Bereich ins Bild kommt.
       Die Bühne folgt frühestens 1,5 s danach von unten und setzt sich davor, dabei wird das Panel dunkler (Robert 14.12.2026) */
    var hgEl = sec.querySelector('.bu-hg'), hgZeit = 0, hgUhr = 0, ruhUhr = 0;
    function hgDa() { return hgEl && hgEl.offsetWidth > 0; }
    function hgPruef() {
      if (!hgDa()) return;
      var r = sec.getBoundingClientRect(), vh = window.innerHeight || 800;
      if (r.top < vh * 1.1 && r.bottom > 0) { if (!hgZeit) { hgZeit = Date.now(); sec.classList.add('bu-hg-an'); clearTimeout(ruhUhr); ruhUhr = setTimeout(function () { sec.classList.add('bu-hg-ruht'); }, 2800); } }
      else if (r.top >= vh * 1.25 || r.bottom <= 0) { if (hgZeit) { hgZeit = 0; clearTimeout(hgUhr); clearTimeout(ruhUhr); sec.classList.remove('bu-hg-an', 'bu-hg-dk', 'bu-hg-ruht'); } }
    }
    function erst() {
      if (!hgDa()) { start(0); return; }
      if (!hgZeit) { hgZeit = Date.now(); sec.classList.add('bu-hg-an'); clearTimeout(ruhUhr); ruhUhr = setTimeout(function () { sec.classList.add('bu-hg-ruht'); }, 2800); }
      clearTimeout(hgUhr);
      hgUhr = setTimeout(function () { sec.classList.add('bu-hg-dk'); if (sichtbar && !laeuft) start(0); }, Math.max(0, hgZeit + 150 - Date.now()));
    }
    var tick = false;
    function scroll() {
      if (tick) return; tick = true;
      requestAnimationFrame(function () {
        tick = false;
        var r = buehne.getBoundingClientRect(), vh = window.innerHeight || 800;
        var sp = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)));
        /* Stücke im Vordergrund stehen fest an ihrem Platz, keine Gegenbewegung beim Scrollen (Robert 14.12.2026) */
        hgPruef();
        /* Parallaxe (Robert 15.12.2026): Text und Bühne ziehen beim Scrollen schneller nach oben über das Fenster im Hintergrund */
        if (!ruhig && !nur && window.innerWidth > 860) {
          var sr = sec.getBoundingClientRect(), t = Math.max(0, Math.min(1, sr.top / vh));
          /* nie über den Abschnitt hinaus, solange dessen Ende im Bild ist */
          var bin = sec.querySelector('.bu-in'), fy = sr.top >= vh ? 0 : t * 210; /* unter dem Bild: Inhalt bleibt an seinem Platz, der Sprung beim Eintritt liegt unsichtbar unter dem Rand */
          if (bin) fy = Math.min(fy, Math.max(0, sec.offsetHeight - (bin.offsetTop + bin.offsetHeight) - 40 + (sr.bottom - vh)));
          sec.style.setProperty('--fy', fy.toFixed(1) + 'px');
        } else sec.style.removeProperty('--fy');
      });
    }

    /* Schritte links: anklickbar, auch zurück */
    punkte.forEach(function (li) {
      var n = li.getAttribute('data-schritt');
      li.setAttribute('role', 'button'); li.setAttribute('tabindex', '0');
      var geh = function () {
        if (!(n in beginn)) return;
        if (ruhig) { var bis = A.ende; Object.keys(beginn).forEach(function (k) { if (beginn[k] > beginn[n] && beginn[k] < bis) bis = beginn[k]; }); leer(); A.takte.forEach(function (t) { if (t[0] < bis) setze(t[1]); }); return; }
        start(beginn[n]);
      };
      li.addEventListener('click', geh);
      li.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); geh(); } });
    });
    knoepfe.forEach(function (k) { k.addEventListener('click', function () { var h = k.getAttribute('data-haus'); if (h !== haus) wechsle(h); }); });

    baue();
    if (ruhig || !('IntersectionObserver' in window)) { still(); sec.classList.add('bu-hg-an', 'bu-hg-dk'); return; }
    hgPruef();
    /* Robert 16.12.2026: die Bühne läuft erst los, wenn sie gut im Bild ist (60 % der Bühne oder die halbe Fensterhöhe),
       damit der Ablauf nicht schon vorbei ist, wenn man hinsieht. Ganz aus dem Bild: zurück auf Anfang */
    var stufen = []; for (var q = 0; q <= 20; q++) stufen.push(q / 20);
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var vh = window.innerHeight || 800, hb = e.boundingClientRect.height || 1;
        var genug = e.isIntersecting && e.intersectionRect.height >= Math.min(hb * .35, vh * .3);
        if (genug && !sichtbar) { sichtbar = true; if (!laeuft) erst(); if (!linTick) linLauf(); }
        else if (!e.isIntersecting && sichtbar) { sichtbar = false; clearTimeout(hgUhr); if (laeuft) { halt(); st.classList.add('bu-null'); leer(); void st.offsetWidth; st.classList.remove('bu-null'); } }
      });
    }, { threshold: stufen }).observe(buehne);
    window.addEventListener('scroll', scroll, { passive: true });
    window.addEventListener('resize', function () { skaliere(); scroll(); });
  }

  function los() { alle('.bu-st[data-bu]').forEach(Buehne); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', los); else los();
})();

/* Robert 16.12.2026, 22:16: die Knöpfe zu den Bündeln erscheinen, sobald der Abschnitt ins Bild kommt, nicht erst am Ende */
(function () {
  var fs = document.querySelectorAll('.bu-s-bu .bu-fuss--mitte'); if (!fs.length) return;
  if (!('IntersectionObserver' in window)) { fs.forEach(function (f) { f.classList.add('da'); }); return; }
  var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { var f = x.target.querySelector('.bu-fuss--mitte'); if (f) f.classList.add('da'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -30% 0px', threshold: 0 });
  fs.forEach(function (f) { io.observe(f.closest('.bu-s-bu')); });
})();
