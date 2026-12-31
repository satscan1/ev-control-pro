/* EV-Control Pro: the colours and the shared parts of every window and every setting.
 *
 * Works the same way as batterijplanpro-card.js of Batterijplan Pro: the drawing that keeps what is
 * on the screen (bewaarRoot), the explanation window, the question window, the safe edges of a phone, the number fields (GETAL), the field that is being
 * typed in (TYP), the notice when Home Assistant refuses a change (DIENST) and the colours. The same code under EV-Control Pro's own names; nothing is
 * shared with another app: no file, no element, no name on the page.
 * What is EV-Control Pro's own: evWs (its own commands get the same notice), popVenster and the colours on its own dashboard (KLEUR, at the end). */
(function () {
  if (window.HescBasis) return;
  function taalVan(h, c) { var l = (c && c.taal) || String((h && ((h.locale && h.locale.language) || h.language)) || 'en').slice(0, 2); return ['nl', 'en', 'de'].indexOf(l) >= 0 ? l : 'en'; }
  var uiL = function (lg) { return function (nl, en, de) { return lg === 'en' ? en : lg === 'de' ? de : nl; }; };
  var Z_VENSTER = 2147483000, Z_POP = 2147483100;
  var REPO = 'https://github.com/satscan1/ev-control-pro';  // the only place in the code with the address where a message goes
  // a window closes by a tap next to it only when the finger or the mouse went down AND came up there. Selecting text and letting go next to the window, or the click a browser gives after a
  // list of choices, a date or a time was used, closes nothing. e: the click, el: the dark layer around the window. A click made by a script (not by a hand) has no down and up.
  var NEER = null, OP = null, wijst = function (e) { return (e.composedPath && e.composedPath()[0]) || e.target; };
  if (typeof window !== 'undefined' && window.addEventListener) { window.addEventListener('pointerdown', function (e) { NEER = wijst(e); OP = null; }, true); window.addEventListener('pointerup', function (e) { OP = wijst(e); }, true); }
  function ernaast(e, el) { return e.target === el && (e.isTrusted === false || (NEER === el && OP === el)); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  // A card is drawn again when a state changes (every ~10 s). On a phone (touch scrolling) a redraw that replaces the elements under the finger, or that sets the scroll
  // position again, makes the screen jump. So bewaarRoot makes every redraw of a card change only what really differs: the new HTML is compared with what is on the screen
  // and only the changed text, attributes and elements are touched (nothing changed = nothing touched). A card listens on its root, never on an element inside it,
  // because an element can be used again for something else. The scroll positions of the window around the card (also through slots), of lists in
  // the card and the focus with typed text and cursor are kept too, and a scroll position is only set when it really moved.
  function evAttrs(a, b, actief) {
    var i, x;
    for (i = b.attributes.length - 1; i >= 0; i--) { x = b.attributes[i]; if (a.getAttribute(x.name) !== x.value) a.setAttribute(x.name, x.value); }
    for (i = a.attributes.length - 1; i >= 0; i--) { x = a.attributes[i]; if (!b.hasAttribute(x.name)) a.removeAttribute(x.name); }
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(a.nodeName) && a !== actief) {  // the shown value follows the new HTML, except in the field the user is typing in
      if (a.value !== b.value) a.value = b.value;
      if ('checked' in a && a.checked !== b.checked) a.checked = b.checked;
    }
  }
  function evSync(oud, nieuw, actief) {
    var nn = Array.prototype.slice.call(nieuw.childNodes), i, a, b;
    for (i = 0; i < nn.length; i++) {
      a = oud.childNodes[i]; b = nn[i];
      if (!a) { oud.appendChild(b); continue; }
      if (a.nodeType !== b.nodeType || (a.nodeType === 1 && (a.nodeName !== b.nodeName || a.namespaceURI !== b.namespaceURI))) { oud.replaceChild(b, a); continue; }
      if (a.nodeType !== 1) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; continue; }
      if (a.hasAttribute('data-dyn') && b.hasAttribute('data-dyn')) continue;  // state that a script keeps on the page (the line and the box of the hover): a redraw leaves it
      evAttrs(a, b, actief);
      evSync(a, b, actief);
    }
    while (oud.childNodes.length > nn.length) oud.removeChild(oud.lastChild);
  }
  // A card of Home Assistant in the colours of EV-Control Pro; without those (light theme, or follow Home Assistant) exactly the colours ha-card gives itself. It goes before the style of the card, so a card can still differ
  var HAKAART = '<style>ha-card{background:var(--evc-kaart,var(--ha-card-background,var(--card-background-color,#fff)));color:var(--evc-tekst,var(--primary-text-color,#e1e1e1));border-color:var(--evc-lijn,var(--ha-card-border-color,var(--divider-color,#e0e0e0)))}</style>';
  function bewaarRoot(root) {
    if (!root || root.__bewaard) return root;
    var d = null, p = Object.getPrototypeOf(root), plain = '';
    while (p && !d) { d = Object.getOwnPropertyDescriptor(p, 'innerHTML'); p = Object.getPrototypeOf(p); }
    var zet = d && d.set ? function (v) { d.set.call(root, v); } : function (v) { plain = v; }, haal = d && d.get ? function () { return d.get.call(root); } : function () { return plain; };
    var kan = function () { try { return typeof document !== 'undefined' && root.nodeType === 11 && root.childNodes && root.childNodes.length > 0 && 'content' in document.createElement('template'); } catch (e) { return false; } };
    var op = function (n) { return n.assignedSlot || n.parentElement || (n.getRootNode && n.getRootNode() && n.getRootNode().host) || null; };  // up the tree as drawn, also through slots
    var vang = function () {
      var st = { sc: [], inner: [], foc: null }, n = root.host, i, els, a;
      while (n) { if (n.scrollTop > 0 || n.scrollLeft > 0) st.sc.push([n, n.scrollTop, n.scrollLeft]); n = op(n); }
      var se = typeof document !== 'undefined' && document.scrollingElement; if (se && (se.scrollTop > 0 || se.scrollLeft > 0)) st.sc.push([se, se.scrollTop, se.scrollLeft]);
      els = root.querySelectorAll ? root.querySelectorAll('*') : [];
      for (i = 0; i < els.length; i++) if (els[i].scrollTop > 0 || els[i].scrollLeft > 0) st.inner.push([i, els[i].tagName, els[i].scrollTop, els[i].scrollLeft]);
      a = root.activeElement;
      if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) {
        var fl = root.querySelectorAll('input,textarea,select');
        for (i = 0; i < fl.length; i++) if (fl[i] === a) st.foc = { i: i, k: sleutel(a), v: a.value, s: a.selectionStart, e: a.selectionEnd, rng: a.type === 'range' };
      }
      return st;
    };
    var sleutel = function (x) { if (!x.getAttribute) return ''; return ['data-c', 'data-a', 'data-n', 'data-q', 'data-ti', 'data-ni', 'data-i', 'data-vulin', 'data-num', 'data-f', 'data-ent', 'data-r', 'data-px', 'data-tx', 'data-zoek'].map(function (n) { return x.getAttribute(n) || ''; }).join('|').replace(/^\|+$/, ''); };  // which field it is
    var zetBack = function (st) {
      st.sc.forEach(function (x) { if (x[0].scrollTop !== x[1]) x[0].scrollTop = x[1]; if (x[0].scrollLeft !== x[2]) x[0].scrollLeft = x[2]; });  // only when it really moved: a scroll that is still going on is not interrupted
      var els = root.querySelectorAll ? root.querySelectorAll('*') : [];
      st.inner.forEach(function (x) { var e = els[x[0]]; if (e && e.tagName === x[1]) { if (e.scrollTop !== x[2]) e.scrollTop = x[2]; if (e.scrollLeft !== x[3]) e.scrollLeft = x[3]; } });
    };
    Object.defineProperty(root, 'innerHTML', { configurable: true, get: haal, set: function (v) {
      var st = vang(), s = String(v); if (s.indexOf('<ha-card') >= 0 && s.indexOf(HAKAART) < 0) s = HAKAART + s;
      if (kan()) { var tpl = document.createElement('template'); tpl.innerHTML = s; evSync(root, tpl.content, root.activeElement); } else zet(s);
      zetBack(st);
      if (st.foc) {
        var fl = root.querySelectorAll('input,textarea,select'), e = fl[st.foc.i], act = root.activeElement;
        if (st.foc.k && (!e || sleutel(e) !== st.foc.k)) {  // fields were added or left out above it: the typed text goes with its own field, never into another one
          e = Array.prototype.filter.call(fl, function (x) { return sleutel(x) === st.foc.k; })[0];
          if (act && act !== e && act.tagName === 'INPUT') act.value = act.getAttribute('value') || '';
        }
        if (e && e !== root.activeElement) { try { e.focus({ preventScroll: true }); if (!st.foc.rng && e.value !== st.foc.v) e.value = st.foc.v; if (st.foc.s !== null && e.setSelectionRange) e.setSelectionRange(st.foc.s, st.foc.e); } catch (err) { /* a field type without a cursor */ } }
      }
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(function () { zetBack(st); });  // once more after the browser has laid the new content out
    } });
    root.__bewaard = true;
    return root;
  }
  function licht(h) { return !!(h && h.themes && h.themes.darkMode === false); }
  function eenvoudigeTekst(s) { return String(s).split('\n\n').map(function (par) { var lijst = par.split('\n'); if (lijst[0].charAt(0) === '-') return '<ul>' + lijst.map(function (r) { return '<li>' + md(r.replace(/^-\s*/, '')) + '</li>'; }).join('') + '</ul>'; return '<p>' + lijst.map(md).join('<br>') + '</p>'; }).join(''); }
  function md(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'); }
  function infoVenster(root, t, titel, tekst, h) {  // the explanation window of the house style (Back, Esc, click outside)
    var sc = document.createElement('div'); sc.setAttribute('data-infovenster', '1');
    sc.setAttribute('style', 'position:fixed;inset:0;z-index:' + Z_POP + ';background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px;' + RAND);
    sc.innerHTML = '<style>' + TIK + '</style><div style="width:100%;max-width:560px;max-height:min(85vh,calc(100% - 30px));overflow:auto;border-radius:12px;background:var(--evc-kaart,var(--card-background-color,#1c1c1c));border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));box-shadow:0 8px 30px rgba(0,0,0,.5);padding:14px 16px;font-size:13px;line-height:1.55;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1))"><div class="evc-kop" style="--bt:14px;--bp:14px;--bz:16px;display:flex;align-items:center;gap:10px;margin-bottom:10px"><span class="terug evc-tik" style="white-space:nowrap;flex:none;cursor:pointer;color:var(--evc-accent,var(--primary-color,#03a9f4));font-size:13px;padding:2px 10px;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));border-radius:12px">‹ ' + esc(t.terug) + '</span><b style="font-size:15px">' + esc(titel) + '</b></div><div>' + eenvoudigeTekst(tekst) + '</div></div>';
    var dicht = function () { sc.remove(); document.removeEventListener('keydown', k); }, k = function (e) { if (e.key === 'Escape') dicht(); };
    sc.addEventListener('click', function (e) { if (ernaast(e, sc) || e.target.classList.contains('terug')) dicht(); });
    document.addEventListener('keydown', k); document.body.appendChild(sc);  // on the body, above the window it was opened from
    return sc;
  }
  // an iPhone zooms in on a field with letters below 16 px: with a finger every field to type or choose in is 16 px, also where the size stands with the field itself
  var VELD16 = '@media (pointer:coarse){input,select,textarea{font-size:16px!important}}';
  // a window stays clear of the edges a phone keeps for itself: the clock and the camera at the top, the line at the bottom, the sides when it is turned. The dark layer gets a see-through border
  // as wide as that edge: what scrolls is cut off there (nothing shows behind the clock), a tap on it is still a tap next to the window, and on a computer the border is 0, so nothing changes there.
  var RAND = 'border-style:solid;border-color:transparent;border-width:' + ['top', 'right', 'bottom', 'left'].map(function (k) { return 'var(--safe-area-inset-' + k + ',env(safe-area-inset-' + k + ',0px))'; }).join(' ');
  var RAND_O = 'var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px))', RAND_LR = 'var(--safe-area-inset-left,env(safe-area-inset-left,0px)) - var(--safe-area-inset-right,env(safe-area-inset-right,0px))';  // for what floats at the bottom
  // with a finger: Back and the cross can be tapped on 44 x 44 px (.evc-tik; they do not look bigger), and a header that used to scroll away stays in view (.evc-kop). --bt: the inner edge at the top of what scrolls,
  // --bp and --bz: the inner edge of the window itself. Not with a mouse.
  var TIK = '@media (pointer:coarse){.evc-tik{position:relative}.evc-tik::after{content:"";position:absolute;left:50%;top:50%;width:max(100%,44px);height:max(100%,44px);transform:translate(-50%,-50%)}' +
    '.evc-balk{min-height:44px}.evc-kop{position:sticky;top:calc(-1*var(--bt,0px));z-index:6;display:flex;align-items:center;min-height:48px;box-sizing:border-box;margin-top:calc(-1*var(--bp,0px));margin-left:calc(-1*var(--bz,0px));margin-right:calc(-1*var(--bz,0px));padding:0 var(--bz,0px);background:inherit;border-radius:16px 16px 0 0}}';
  function tikStijl(sc) { var s = document.createElement('style'); s.textContent = TIK; sc.appendChild(s); }  // the same for a window on the page that is built element by element
  // The question before a button changes something, in a window of EV-Control Pro itself (never one of the browser): only what really changes, from old to new. Cancel is the
  // standard: it has the focus, and Esc, the cross and a tap next to the window are Cancel too. v: {L, licht, kop, tekst: [lines], rijen: function -> [text], ja, rood, klaar: function (yes)}; without ``ja``
  // it only tells something. Gives {ververs, dicht}.
  function vraagVenster(v) {
    var L = v.L, sc = document.createElement('div'), R = sc.attachShadow({ mode: 'open' }), t0 = Date.now(), uit = false, sluit = L('Annuleren', 'Cancel', 'Abbrechen');
    sc.setAttribute('data-vraagvenster', '1'); sc.setAttribute('data-infovenster', 'vraag'); sc.setAttribute('style', 'position:fixed;inset:0;z-index:' + Z_POP);
    var lijst = function () { var r = v.rijen ? v.rijen() : null; return !r ? '' : r.length ? '<div class="u">' + esc(L('Dit verandert:', 'This changes:', 'Das ändert sich:')) + '</div><ul>' + r.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '<div class="u">' + esc(L('Er verandert niets.', 'Nothing changes.', 'Es ändert sich nichts.')) + '</div>'; };
    R.innerHTML = '<style>' + VELD16 + TIK + '*{box-sizing:border-box}.bg{position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px;' + RAND + ';font:14px/1.5 var(--paper-font-body1_-_font-family,Roboto,system-ui,-apple-system,"Segoe UI",sans-serif);color:var(--evc-tekst,var(--primary-text-color,#e1e1e1));color-scheme:dark}.bg.licht{color-scheme:light}' +
      '.vk{display:flex;flex-direction:column;width:100%;max-width:480px;max-height:calc(100vh - 32px);max-height:min(100%,calc(100dvh - 32px));border-radius:16px;background:var(--evc-kaart,var(--card-background-color,#1c1c1c));border:1px solid ' + (v.rood ? '#ef5350' : 'var(--evc-oranje,#ff9800)') + ';box-shadow:0 10px 40px rgba(0,0,0,.5);padding:14px 16px 16px;overflow-wrap:anywhere}.kp{display:flex;align-items:flex-start;gap:10px}.kp b{flex:1;font-size:16px;line-height:1.35}' +
      '.in{overflow:auto;margin:8px 0 0;min-height:0}.in p{margin:0 0 8px}.u{font-size:13px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}ul{margin:4px 0 8px;padding:0 0 0 18px}li{margin:3px 0}.kn{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin-top:12px}button{font:inherit;cursor:pointer;color:inherit;background:transparent;min-height:40px;padding:8px 16px;border-radius:999px;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.4)))}' +
      '.kp button{min-height:32px;padding:4px 8px;border:0;font-size:18px;line-height:1;margin:-4px -4px 0 0}.ja{border-color:' + (v.rood ? '#ef5350' : 'var(--evc-oranje,#ff9800)') + '}button[disabled]{opacity:.5;cursor:default}button:focus-visible,.in:focus-visible{outline:2px solid var(--evc-accent,var(--primary-color,#03a9f4));outline-offset:2px}</style>' +
      '<div class="bg' + (v.licht ? ' licht' : '') + '"><div class="vk" role="' + (v.ja ? 'alertdialog' : 'dialog') + '" aria-modal="true" aria-labelledby="kop" aria-describedby="in"><div class="kp"><b id="kop">' + esc(v.kop) + '</b><button class="evc-tik" data-v="nee" aria-label="' + esc(L('Sluiten', 'Close', 'Schließen')) + '">✕</button></div>' +
      '<div class="in" id="in" tabindex="-1">' + (v.tekst || []).filter(Boolean).map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '<div data-lijst="1"></div></div><div class="kn"><button class="nee" data-v="nee">' + esc(v.ja ? sluit : L('Sluiten', 'Close', 'Schließen')) + '</button>' + (v.ja ? '<button class="ja" data-v="ja">' + esc(v.ja) + '</button>' : '') + '</div></div></div>';
    var vak = R.querySelector('[data-lijst]'), ja = R.querySelector('.ja'), inh = R.querySelector('.in');
    var ververs = function () { var h = lijst(); if (vak.__h === h) return; vak.__h = h; vak.innerHTML = h; if (ja && v.rijen) ja.disabled = !vak.querySelector('li') && !v.altijd; };  // the values can still change while the question is on the screen
    var dicht = function (goed) { if (uit) return; uit = true; document.removeEventListener('keydown', k, true); sc.remove(); v.klaar(goed); };
    var k = function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); dicht(false); return; }
      if (e.key !== 'Tab') return; e.preventDefault(); e.stopImmediatePropagation();
      var b = Array.prototype.filter.call(R.querySelectorAll('button,.in'), function (x) { return !x.disabled && (x !== inh || inh.scrollHeight > inh.clientHeight + 1); }), i = b.indexOf(R.activeElement); if (i < 0) i = e.shiftKey ? 0 : -1;
      b[(i + (e.shiftKey ? -1 : 1) + b.length) % b.length].focus();
    };
    R.querySelector('.bg').addEventListener('click', function () {});  // Safari on an iPhone gives no click on a layer that has no listener of its own: a tap next to the question did nothing there
    R.addEventListener('click', function (e) {
      var b = e.target.closest('[data-v]'); if (!b) { if (e.target.classList.contains('bg') && ernaast(e, e.target)) dicht(false); return; }
      if (b.disabled || (b.dataset.v === 'ja' && e.detail > 0 && Date.now() - t0 < 400)) return;  // the second tap of a double tap on the button behind it is no Yes
      dicht(b.dataset.v === 'ja');
    });
    ververs(); document.addEventListener('keydown', k, true); document.body.appendChild(sc); R.querySelector('.nee').focus({ preventScroll: true });
    return { ververs: ververs, dicht: dicht };
  }
  // A date is typed and shown the European way (NL 10-12-2026, DE 10.12.2026, EN 10/12/2026); inside it stays YYYY-MM-DD, as the setting has always been.
  function datumFmt(lg) { return lg === 'de' ? { sep: '.', ex: 'TT.MM.JJJJ' } : lg === 'en' ? { sep: '/', ex: 'DD/MM/YYYY' } : { sep: '-', ex: 'DD-MM-JJJJ' }; }
  function vandaagIso(plus) { var d = new Date(); d.setDate(d.getDate() + (plus || 0)); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function isoNaarEu(iso, lg) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '')); return m ? m[3] + datumFmt(lg).sep + m[2] + datumFmt(lg).sep + m[1] : String(iso || ''); }
  function euNaarIso(txt) {  // '' stays '' (unknown); anything that is not a real date gives null
    var s = String(txt || '').trim(), m, d, mo, y, dt;
    if (!s) return '';
    m = /^(\d{1,2})[-./ ](\d{1,2})[-./ ](\d{4})$/.exec(s);
    if (m) { d = +m[1]; mo = +m[2]; y = +m[3]; } else { m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s); if (!m) return null; y = +m[1]; mo = +m[2]; d = +m[3]; }
    dt = new Date(Date.UTC(y, mo - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== mo - 1 || dt.getUTCDate() !== d) return null;
    return y + '-' + ('0' + mo).slice(-2) + '-' + ('0' + d).slice(-2);
  }
  // amounts per kWh (unit EUR/kWh) are shown in ct/kWh with two decimals (11,16 ct/kWh, 2,00 ct/kWh): the value of the setting stays in EUR with its full precision (0,11161 stays 0,11161
  // until it is changed), the plus and minus steps are 0,01 ct (0,0001 EUR), and a typed number is in ct/kWh. One way for every amount in the settings.
  function ctAttr(a) { return !!a && a.unit_of_measurement === 'EUR/kWh'; }
  function eurAttr(a) { return !!a && a.unit_of_measurement === 'EUR'; }  // an amount in euro (a monthly fee): two decimals, steps of 0,01
  // GETAL-START what is typed in a number field: one check for every number field. The limits and the unit come from the setting itself; nothing is converted by itself: what looks like
  // another unit becomes a question. a: the attributes of the setting; o: {L, loc, k: the short name of the setting, ct: the field shows cents while the setting keeps euros}. leesGetal gives {v: value for the setting}, or
  // {leeg}, or {fout: what may be filled in, vraag: "Do you mean ...?", doel: value for the setting after Yes, ja: text of Yes, zo: value when it was meant as typed, nee: text of that button}.
  function getalSoort(a, o) {
    a = a || {}; var L = o.L, u = String(a.unit_of_measurement || ''), f = o.ct ? 100 : 1, g = function (x) { return x === undefined || x === null || x === '' || !isFinite(Number(x)) ? null : +(Number(x) * f).toFixed(6); };
    var T = { jaar: L('jaar', 'years', 'Jahre'), cycli: L('cycli', 'cycles', 'Zyklen'), h: L('uur', 'h', 'Uhr'), ct: 'ct/kWh', EUR: '€', 'EUR/kWh': o.ct ? 'ct/kWh' : '€', 'EUR/kW/jaar': '€' };
    return { f: f, min: g(a.min), max: g(a.max), st: (Number(a.step) || 1) * f, bron: u, u: Object.prototype.hasOwnProperty.call(T, u) ? T[u] : u };
  }
  function getalUit(tekst, heel, en) {  // "7,7", "7.7", "2.500" (whole numbers: thousands), "1.234,5", "7,7 kWp", "€ 0,25", "8:00" -> {n, u: what stands behind it, euro}; null: this is no number
    var m = /^(€|eur|euro)?([-+]?)(\d[\d.,]*|[.,]\d+)(.*)$/i.exec(String(tekst).replace(/[\s\u00a0\u202f']/g, '').replace(/[−–]/g, '-')); if (!m) return null;
    var n = m[3], d = en ? ',' : '.', p = n.lastIndexOf('.'), k = n.lastIndexOf(','), groep = function (x) { return x.slice(1).every(function (q) { return q.length === 3; }) && x[0].length > 0 && x[0].length <= 3; }, x, c;
    if (p >= 0 && k >= 0) { c = p > k ? '.' : ','; x = n.split(c); if (x.length > 2 || !groep(x[0].split(c === '.' ? ',' : '.'))) return null; n = x[0].replace(/[.,]/g, '') + '.' + x[1]; }
    else if (p >= 0 || k >= 0) { c = p >= 0 ? '.' : ','; x = n.split(c); if (x.length > 2 ? !groep(x) : false) return null; n = x.length > 2 || (c === d && (en || heel) && groep(x) && x[0] !== '0') ? x.join('') : x.join('.'); }
    n = Number(m[2] + n); return isFinite(n) ? { n: n, u: m[4].toLowerCase(), euro: !!m[1] } : null;
  }
  function leesGetal(tekst, a, o) {
    var L = o.L, S = getalSoort(a, o), en = o.loc.slice(0, 2) === 'en', t = function (v) { return Number(v).toLocaleString(o.loc, { maximumFractionDigits: 3 }); }, met = function (v) { return S.u === '€' ? '€ ' + t(v) : t(v) + (S.u ? ' ' + S.u : ''); };
    var grens = S.min === null || S.max === null ? L('Vul een getal in.', 'Enter a number.', 'Gib eine Zahl ein.') : S.bron === 'h' ? L('Vul een heel uur in van ', 'Enter a whole hour from ', 'Gib eine volle Stunde von ') + S.min + L(' tot ', ' to ', ' bis ') + S.max + L('.', '.', ' ein.')
      : L('Vul een getal in van ', 'Enter a number from ', 'Gib eine Zahl von ') + (S.u === '€' ? '€ ' : '') + t(S.min) + L(' tot ', ' to ', ' bis ') + met(S.max) + L('.', '.', ' ein.');
    if (!String(tekst === null || tekst === undefined ? '' : tekst).trim()) return { leeg: true, fout: grens };
    var klein = (/^k(Wp|Wh|W)$/.exec(S.bron) || [])[1] || '', q = getalUit(tekst, S.st >= 1, en), v, past = function (x) { return (S.min === null || x >= S.min - 1e-9) && (S.max === null || x <= S.max + 1e-9); }; if (!q) return { fout: grens };
    if (klein && q.u === klein.toLowerCase()) q = getalUit(tekst, true, en);
    v = q.n;
    var uit = function (w, alt, mag) {  // the question: w in the unit of the field, alt: what was typed in the other unit; mag: it can also be right as it stands
      var r = { fout: mag ? '' : grens, doel: +(w / S.f).toFixed(6), vraag: L('Bedoel je ', 'Do you mean ', 'Meinst du ') + met(w) + ' (' + alt + ')?', ja: L('Ja, ', 'Yes, ', 'Ja, ') + met(w) }; if (mag) { r.zo = +(v / S.f).toFixed(6); r.nee = L('Nee, ', 'No, ', 'Nein, ') + met(v); } return r;
    };
    var eigen = ['', S.u.toLowerCase(), S.bron.toLowerCase()].concat(S.u === 'ct/kWh' ? ['ct', 'cent', 'c'] : S.u === '€' ? ['euro', 'eur', '€', '/kwh', '€/kwh', 'euro/kwh'] : S.bron === 'h' ? [':00', 'u', 'uur', 'uhr'] : S.bron === 'kWp' ? ['kw'] : []);
    if (S.u === 'ct/kWh' && (q.euro || /^(€|eur|euro)(\/kwh)?$/.test(q.u))) return past(v * 100) ? uit(v * 100, '€ ' + t(v), false) : { fout: grens };
    if (S.bron === 'EUR/kWh' && !o.ct && /^(ct|cent)(\/kwh)?$/.test(q.u)) return past(v / 100) ? uit(v / 100, t(v) + ' ct', false) : { fout: grens };
    if (klein && q.u === klein.toLowerCase()) return past(v / 1000) ? uit(v / 1000, t(v) + ' ' + klein, false) : { fout: grens };
    if (S.bron === 'W' && q.u === 'kw') return past(v * 1000) ? uit(v * 1000, t(v) + ' kW', false) : { fout: grens };
    if (eigen.indexOf(q.u) < 0 || (S.bron === 'h' && v % 1)) return { fout: grens };
    if (!past(v)) {
      if (klein && S.max <= 100 && v > S.max && past(v / 1000) && v / 1000 >= (/^(zon_kwp|marge)$/.test(o.k || '') ? 0.1 : 0.5)) return uit(v / 1000, t(v) + ' ' + klein, false);  // 7700 with kWp: that is Wp
      if (S.bron === 'W' && S.max >= 1000 && v > 0 && v < S.min && past(v * 1000)) return uit(v * 1000, t(v) + ' kW', false);
      if (S.bron === 'EUR/kWh' && !o.ct && v > S.max && past(v / 100)) return uit(v / 100, t(v) + ' ct', false);  // 25 in a field in euros: cents
      return { fout: grens };
    }
    // possible as it stands, but hardly what was meant: ask, with both answers
    if (S.bron === 'W' && S.max >= 1000 && v > 0 && past(v * 1000) && (/_max_(ont)?laden_w$/.test(o.k || '') ? v < 50 : v % 1 !== 0)) return uit(v * 1000, t(v) + ' kW', true);
    if (S.u === 'ct/kWh' && past(v * 100) && (/^(prijs_(vast|dag|nacht)|terugleverprijs_vast|teruglever_vast|teruglever_maandindex|energiebelasting)$/.test(o.k || '') ? v > 0 && v < 1 : Math.abs(v) >= 0.01 && Math.abs(v) < 0.1)) return uit(v * 100, '€ ' + t(v), true);
    return { v: +(v / S.f).toFixed(6) };
  }
  // GETAL-EINDE
  var GETAL_CSS = '.eh{font-size:13px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b));white-space:nowrap}input.fout{border-color:#ef5350!important;box-shadow:0 0 0 1px #ef5350}.nfout{width:0;min-width:100%;box-sizing:border-box;border-left:3px solid #ef5350;padding:4px 0 4px 10px;margin:6px 0 4px;font-size:13px;line-height:1.4;text-align:left;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1))}.nfout .btns{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}.nfout button{font:inherit;font-size:13px;min-height:36px;padding:5px 12px;border-radius:999px;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.4)));background:transparent;color:inherit;cursor:pointer}.nfout button.ja{border-color:#0e7490;background:#0e7490;color:#fff}';
  // what stands below a field with such a number: the sentence, the question and the buttons. knop(what, text, class, value): 'ja' takes the value over, 'zelf' goes back to the field, 'laat' leaves the setting as it is
  function getalFout(r, L, knop) {
    return '<div class="nfout" data-numfout="1" role="alert"><div>' + esc([r.fout, r.vraag].filter(Boolean).join(' ')) + '</div><div class="btns">' + (r.doel !== undefined ? knop('ja', r.ja, 'ja', r.doel) : '') + (r.zo !== undefined ? knop('ja', r.nee, '', r.zo) : '') +
      (r.doel !== undefined ? knop('zelf', L('Zelf aanpassen', 'Change it myself', 'Selbst ändern'), '') : '') + knop('laat', L('Niet wijzigen', 'Leave as it was', 'Nicht ändern'), '') + '</div></div>';
  }
  // TYP what is being typed is never lost. On an iPhone a tap on Back, on the cross or next to the window does not leave the field first, so nothing would be stored. The card that has an open field
  // puts it here: {el, klaar: processes it, false = it is not right and the field stays open, eigen(path): a tap on what belongs to the field}. A tap anywhere else is only passed on after klaar(); after false it is not.
  var TYP = { veld: null, wijst: false, tm: null };
  function typTop(el) {  // the window (a child of the page) or, on the dashboard, the outermost card of EV-Control Pro around a field
    var n = el, top = null; while (n) { if (n.nodeType === 1 && n.parentNode === document.body && !/^home-assistant$/i.test(n.tagName)) return n; if (n.nodeType === 1 && /^HESC/.test(n.tagName)) top = n; n = n.parentNode || n.host || null; }
    return top;
  }
  function typKlaar() { var v = TYP.veld; if (!v) return true; if (!v.el.isConnected) { TYP.veld = null; return true; } return v.klaar() !== false; }
  if (typeof window !== 'undefined' && window.addEventListener) {
    var los = function (ms) { clearTimeout(TYP.tm); TYP.tm = setTimeout(function () { var v = TYP.veld, r; TYP.wijst = false; if (!v || !v.el.isConnected) return; r = v.el.getRootNode(); if (r.activeElement !== v.el) typKlaar(); }, ms); };
    window.addEventListener('pointerdown', function () { if (!TYP.veld) return; TYP.wijst = true; los(3000); }, true);  // a field is open: until the tap is over nothing moves on the screen, else the finger lets go above another button
    ['pointerup', 'pointercancel'].forEach(function (n) { window.addEventListener(n, function () { if (TYP.wijst) los(400); }, true); });
    window.addEventListener('click', function (e) {
      clearTimeout(TYP.tm); TYP.wijst = false; var v = TYP.veld, pad = v && e.composedPath ? e.composedPath() : [], top; if (!v) return;
      if (!v.el.isConnected) { TYP.veld = null; return; }
      if (pad.indexOf(v.el) >= 0 || (v.eigen && v.eigen(pad))) return;
      top = typTop(v.el); if (typKlaar() || pad.indexOf(top) < 0) return;
      e.stopImmediatePropagation(); e.preventDefault();
    }, true);
  }
  function typTekst(v, loc) { return String(v === undefined || v === null ? '' : v).replace('.', /^en/.test(loc) ? '.' : ','); }
  // DIENST every change goes through evRoep: when Home Assistant refuses it, or the connection is gone, the app says so, also when the window is closed already.
  function evNaam(h, x) { var s = ((h || {}).states || {})[(x || {}).entity_id]; return s ? String((s.attributes || {}).friendly_name || '').replace(/^EV-Control Pro /, '') : ''; }
  function evWeg() { if (typeof document === 'undefined' || !document.querySelectorAll) return; var x = document.querySelectorAll('[data-evcmelding]'); for (var i = 0; i < x.length; i++) x[i].remove(); }
  function evZeg(h, c, namen, e, hoog) {  // the notice on the page itself. e: what Home Assistant said; e.geen: there was no connection, nothing was sent; e.stil: no answer yet
    if (typeof document === 'undefined' || !document.body || !document.body.appendChild) return; var vorig = document.querySelector && document.querySelector('[data-evcmelding]'); if (vorig && Date.now() - vorig.__t < 1500) namen = (vorig.__n || []).concat(namen || []); evWeg(); e = e === undefined || e === null ? {} : e;
    var lg = taalVan(h, c), L = function (nl, en, de) { return lg === 'en' ? en : lg === 'de' ? de : nl; }, weg = e === 1 || e === 3 || e.code === 1 || e.code === 3 || e.code === 'connection_lost', n = (namen || []).filter(Boolean).filter(function (x, i, l) { return l.indexOf(x) === i; }), m = typeof e === 'string' ? e : String(e.message || (e.body && e.body.message) || '');
    var wie = n.slice(0, 3).join(', ') + (n.length > 3 ? L(' en nog ', ' and ', ' und noch ') + (n.length - 3) + L('', ' more', '') : ''), sc = document.createElement('div'), tx = document.createElement('span'), k = document.createElement('button');
    var kop = e.stil || weg ? L('Niet zeker of dit is gewijzigd', 'Not sure whether this was changed', 'Nicht sicher, ob das geändert wurde') : L('Niet gewijzigd', 'Not changed', 'Nicht geändert');
    tx.textContent = kop + (wie ? ': ' + wie : '') + '. ' + (e.geen ? L('Er is geen verbinding met Home Assistant. Probeer het opnieuw als de verbinding er weer is.', 'There is no connection with Home Assistant. Try again when the connection is back.', 'Es gibt keine Verbindung zu Home Assistant. Versuche es erneut, wenn die Verbindung wieder da ist.')
      : weg ? L('De verbinding met Home Assistant viel weg. Kijk het na als de verbinding er weer is.', 'The connection with Home Assistant was lost. Check it when the connection is back.', 'Die Verbindung zu Home Assistant ist abgebrochen. Prüfe es, wenn die Verbindung wieder da ist.')
      : e.stil ? L('Home Assistant geeft nog geen antwoord.', 'Home Assistant has not answered yet.', 'Home Assistant hat noch nicht geantwortet.')
      : L('Home Assistant heeft dit geweigerd', 'Home Assistant refused this', 'Home Assistant hat das abgelehnt') + (m ? ': ' + m.replace(/\.$/, '') : '') + '.');
    sc.setAttribute('data-evcmelding', '1'); sc.setAttribute('role', 'alert'); sc.setAttribute('style', 'position:fixed;left:50%;bottom:calc(' + (hoog ? 84 : 12) + 'px + ' + RAND_O + ');transform:translateX(-50%);z-index:' + (Z_POP + 10) + ';display:flex;align-items:center;gap:10px;width:max-content;max-width:min(600px,calc(100vw - 20px - ' + RAND_LR + '));box-sizing:border-box;background:var(--evc-kaart,var(--card-background-color,#1c1c1c));color:var(--evc-tekst,var(--primary-text-color,#e1e1e1));border:1.5px solid #ef5350;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.4);padding:8px 6px 8px 16px;font:13px/1.45 var(--paper-font-body1_-_font-family,Roboto,system-ui,-apple-system,"Segoe UI",sans-serif)');
    tx.setAttribute('style', 'flex:1;min-width:0;overflow-wrap:anywhere'); k.textContent = '✕'; k.setAttribute('aria-label', L('Sluiten', 'Close', 'Schließen')); k.setAttribute('style', 'flex:none;width:44px;height:44px;font:inherit;font-size:16px;border:0;background:none;color:inherit;cursor:pointer');
    k.addEventListener('click', function (ev) { ev.stopPropagation(); sc.remove(); }); sc.appendChild(tx); sc.appendChild(k); sc.__n = namen; sc.__t = Date.now(); document.body.appendChild(sc); setTimeout(function () { sc.remove(); }, 30000);
  }
  // waits for the answers of Home Assistant; klaar({ok, stil, mis: [[number, error]]}). No answer within ten seconds: klaar({stil: true}) first, the real answer still follows. What is no promise counts as done at once.
  function evUitslag(ps, klaar) {
    var n = 0, mis = [], af = false, laat = false, tm = null, echt = ps.map(function (p, i) { return [p, i]; }).filter(function (x) { return x[0] && x[0].then; }), op = function () { if (++n < echt.length) return; af = true; clearTimeout(tm); klaar({ ok: !mis.length, mis: mis, laat: laat }); };
    if (!echt.length) { klaar({ ok: true, mis: mis }); return; }
    tm = setTimeout(function () { if (af) return; laat = true; klaar({ ok: false, stil: true, mis: mis }); }, EV_WACHT);
    echt.forEach(function (x) { x[0].then(op, function (e) { mis.push([x[1], e]); op(); }); });
  }
  var EV_WACHT = 10000;
  function evHerstel(R) {  // after a refusal: a list, a date or a slider that still has the focus keeps the refused choice on the screen; back to what the card has drawn
    if (!R || !R.querySelectorAll) return; R.querySelectorAll('select,input').forEach(function (x) {
      if (x === (TYP.veld && TYP.veld.el) || x.type === 'checkbox' || x.type === 'search') return;
      if (x.tagName === 'SELECT') { for (var i = 0; i < x.options.length; i++) if (x.options[i].hasAttribute('selected') && x.selectedIndex !== i) { x.selectedIndex = i; break; } } else if (x.hasAttribute('value') && x.value !== x.getAttribute('value')) x.value = x.getAttribute('value');
    });
  }
  function evVraag(h, d, s, x) { try { return h.callService(d, s, x); } catch (e) { return Promise.reject(e); } }
  function evRoep(h, d, s, x, c, mis, goed) {  // one change; c: the configuration of the card (its language); mis: what the card does after a refusal (draw again: the screen shows what is true)
    if (!h) return; if (h.evVang) { h.callService(d, s, x); return; }
    if (h.connected === false) { evZeg(h, c, [evNaam(h, x)], { geen: true }); if (mis) mis(); return; }
    evUitslag([evVraag(h, d, s, x)], function (r) { if (r.ok) { if (r.laat) evWeg(); if (goed) goed(); return; } evZeg(h, c, [evNaam(h, x)], r.stil ? { stil: true } : r.mis[0][1]); if (mis && !r.stil) mis(); });
  }
  // one of EV-Control Pro's own commands (hesc_v4/setup/...): an answer {ok: false} counts as refused, with the reason in words
  function evWs(h, msg) {
    var L = uiL(taalVan(h)), F = {
      not_found: L('deze sensor bestaat niet meer', 'this sensor no longer exists', 'dieser Sensor existiert nicht mehr'), wrong_kind: L('deze sensor past hier niet', 'this sensor does not fit here', 'dieser Sensor passt hier nicht'),
      installer_setting: L('dit is een instelling van de installateur', 'this is a setting of the installer', 'das ist eine Einstellung des Installateurs'), unknown_car: L('deze auto bestaat niet meer', 'this car no longer exists', 'dieses Auto existiert nicht mehr'),
      empty: L('er is niets ingevuld', 'nothing was filled in', 'es ist nichts ausgefüllt'), unknown_value: L('deze waarde kan hier niet', 'this value is not possible here', 'dieser Wert ist hier nicht möglich'), unknown_source: L('dit kan hier niet worden gekozen', 'this cannot be chosen here', 'das kann hier nicht gewählt werden') };
    var p; try { p = h.callWS(msg); } catch (e) { p = Promise.reject(e); }
    return Promise.resolve(p).then(function (r) { if (r && r.ok === false) { var e = new Error(F[r.error] || String(r.error || '')); e.antwoord = r; throw e; } return r; });
  }

  function terugTekst(L) { return '‹ ' + L('Terug', 'Back', 'Zurück'); }
  // (built the same way as in Batterijplan Pro, under our own names) the small round button, the dark layer and the panel of the window Iets melden, and the window
  // that a button of the button row opens: Back and the cross above the card, o: {h: hass, titel: for a screen reader, breed: px, klaar: function after closing}. Gives {el, pan, body, dicht}, as popVenster.
  var uiPil = 'font:inherit;font-size:13px;padding:4px 14px;border-radius:999px;cursor:pointer;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));background:transparent;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1))';
  var uiPopStijl = 'position:fixed;inset:0;z-index:' + Z_POP + ';background:rgba(0,0,0,.55);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:40px 16px;' + RAND;
  var uiPanStijl = 'position:relative;width:min(560px,100%);background:var(--evc-kaart,var(--card-background-color,#1f2128));border-radius:16px;box-shadow:0 10px 40px rgba(0,0,0,.5);padding:14px 16px;box-sizing:border-box;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1))';
  function knopVenster(o) {
    var L = uiL(taalVan(o.h)), uit = false, scherm = document.createElement('div'), paneel = document.createElement('div'), balk = document.createElement('div');
      // the window sits on the body, in inline styles (see Z_VENSTER)
      scherm.className = 'scherm'; paneel.className = 'paneel'; balk.className = 'balk evc-balk';
      scherm.setAttribute('data-evcvenster', '1');
      scherm.setAttribute('style', 'position:fixed;inset:0;z-index:' + Z_VENSTER + ';background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px;' + RAND); tikStijl(scherm);
      paneel.setAttribute('style', 'position:relative;width:100%;max-width:640px;max-height:min(88vh,calc(100% - 16px));overflow:auto;border-radius:12px;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1));background:var(--evc-kaart,var(--primary-background-color,#111111));box-shadow:0 8px 30px rgba(0,0,0,.5);padding:8px;display:flex;flex-direction:column;gap:8px;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1))');
      balk.setAttribute('style', 'position:sticky;top:0;z-index:3;display:flex;align-items:center;justify-content:space-between');
      if (Number(o.breed) > 0) paneel.style.maxWidth = Number(o.breed) + 'px';
      var sluitStijl = 'cursor:pointer;font-size:13px;color:var(--evc-accent,var(--primary-color,#03a9f4));padding:3px 12px;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));border-radius:999px';
      var terug = document.createElement('span'), kruis = document.createElement('span');
      terug.className = 'sluit evc-tik'; terug.setAttribute('style', sluitStijl); kruis.setAttribute('style', sluitStijl); terug.textContent = '‹ ' + L('Terug', 'Back', 'Zurück'); kruis.className = 'sluit evc-tik'; kruis.textContent = '✕'; kruis.title = L('Sluiten', 'Close', 'Schließen');
      balk.appendChild(terug); balk.appendChild(kruis); paneel.appendChild(balk); scherm.appendChild(paneel); document.body.appendChild(scherm);
      scherm.addEventListener('click', function (e) { if (e.target === terug && o.terug && o.terug()) return; if (ernaast(e, scherm) || e.target === terug || e.target === kruis) dicht(); });  // o.terug: Back goes to the window before it
      scherm.setAttribute('role', 'dialog'); scherm.setAttribute('aria-modal', 'true'); scherm.setAttribute('aria-label', o.titel || ''); kleed(scherm);
      var dicht = function () { if (uit) return; uit = true; document.removeEventListener('keydown', esc1); scherm.remove(); if (o.klaar) o.klaar(); };
      var esc1 = function (e) { if (e.key !== 'Escape' || e.defaultPrevented) return; var l = document.querySelectorAll('[data-evcvenster],[data-infovenster],[data-tegelpop],[data-hescmelden]'); if (l[l.length - 1] === scherm) { e.preventDefault(); dicht(); } };  // Esc closes the window on top, one at a time
      document.addEventListener('keydown', esc1);
      return { el: scherm, pan: paneel, body: paneel, dicht: dicht };
  }
  // the report and the forms to share are opened through a short-lived signed address, for a signed-in user. w: the tab, opened within the tap itself, so that no pop-up blocker stops it
  var RAPPORT_PAD = /^\/api\/hesc_v4\/report\/[a-z]+$/;
  function toonRapport(h, pad, w) {
    if (!RAPPORT_PAD.test(pad)) { if (w) w.close(); return Promise.reject(new Error(pad)); }
    return h.callWS({ type: 'auth/sign_path', path: pad, expires: 120 }).then(function (x) { if (w) w.location.href = x.path; else window.location.href = x.path; }).catch(function (e) { if (w) w.close(); throw e; });
  }
  // The title and the (i) of a window stand in the card, as in its windows Batterijen and Auto uit thuisbatterij: the head of the card (.k, .tt, .eb), and the (i)
  function infoIc(extra, titel) { return '<span class="i" ' + extra + ' title="' + esc(titel) + '" role="button" tabindex="0" style="display:inline-block;flex:none;font-size:13px;font-weight:400;line-height:1.45;letter-spacing:normal;white-space:nowrap;vertical-align:baseline;cursor:pointer;color:var(--evc-info,#8ab4f8)">(i)</span>'; }
  var KOP_CSS = 'ha-card{padding:8px 12px}.k{display:flex;align-items:baseline;gap:4px 12px;flex-wrap:wrap;margin-bottom:2px}.tt{font-size:15px;font-weight:600;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1))}' +
    '.eb{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#06b6d4;border:1px solid #06b6d4;border-radius:10px;padding:1px 8px}' +
    // our own: the cards inside that card have no second frame and no second inner edge
    'ha-card{display:block;box-sizing:border-box}.in{--ha-card-border-width:0px;--ha-card-box-shadow:none;--evc-kaartrand:0 0 10px;min-width:0}.tt{min-width:0;overflow-wrap:anywhere}@media (pointer:coarse){.k .i{position:relative}.k .i::after{content:"";position:absolute;inset:-13px -16px}}';
  // a window with a title for a part of the app that has its own card (adding a car, the first start again): the window of knopVenster, with the title in the card. o: {h: hass, titel, breed: px, klaar: function after closing}. Gives {el, pan, body, dicht}.
  function popVenster(o) {
    var p = knopVenster({ h: o.h, titel: o.titel, breed: o.breed || 640, klaar: o.klaar }), vak = document.createElement('div'), R = vak.attachShadow({ mode: 'open' });
    vak.setAttribute('data-evcinhoud', '1');
    R.innerHTML = '<style>' + VELD16 + KOP_CSS + ':host{display:block;font:14px/1.45 var(--paper-font-body1_-_font-family,Roboto,system-ui,-apple-system,"Segoe UI",sans-serif)}</style><ha-card><div class="k"><span class="tt">' + esc(o.titel || '') + '</span></div><div class="in"></div></ha-card>';
    p.pan.appendChild(vak); p.pan.tabIndex = -1; p.pan.style.outline = 'none'; p.pan.focus({ preventScroll: true });
    return { el: p.el, pan: p.pan, body: R.querySelector('.in'), dicht: p.dicht };
  }

  // ---- the bar at the bottom of the page after something was changed at once: what happened, with Undo for ten seconds (as in the settings)
  function balkWeg() { var x = document.querySelectorAll('[data-evcbalk]'); for (var i = 0; i < x.length; i++) x[i].remove(); }
  function balk(h, tekst, terug) {
    balkWeg(); var L = uiL(taalVan(h)), sc = document.createElement('div'), tx = document.createElement('span'), k = document.createElement('button'); sc.setAttribute('data-evcbalk', '1'); sc.setAttribute('role', 'status');
    sc.setAttribute('style', 'position:fixed;left:50%;bottom:calc(12px + ' + RAND_O + ');transform:translateX(-50%);z-index:' + (Z_POP + 5) + ';display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;width:max-content;max-width:min(600px,calc(100vw - 20px - ' + RAND_LR + '));box-sizing:border-box;background:var(--evc-kaart,var(--card-background-color,#1c1c1c));color:var(--evc-tekst,var(--primary-text-color,#e1e1e1));border:1px solid #0e7490;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.4);padding:8px 10px 8px 16px;font:13px/1.45 var(--paper-font-body1_-_font-family,Roboto,system-ui,-apple-system,"Segoe UI",sans-serif)');
    tx.textContent = tekst; tx.setAttribute('style', 'flex:1 1 150px;min-width:0;overflow-wrap:anywhere'); k.type = 'button'; k.textContent = L('Ongedaan maken', 'Undo', 'Rückgängig'); k.setAttribute('style', 'flex:none;min-height:44px;font:inherit;padding:6px 14px;border-radius:999px;border:1px solid #0e7490;background:#0e7490;color:#fff;cursor:pointer');
    k.addEventListener('click', function (e) { e.stopPropagation(); sc.remove(); terug(); }); sc.appendChild(tx); sc.appendChild(k); document.body.appendChild(sc); setTimeout(function () { sc.remove(); }, 10000);
  }

  // ---- KLEUR: the colours of EV-Control Pro, in ONE place.
  // In a dark theme EV-Control Pro is dark blue (BLAUW), unless the switch Follow the colours of Home Assistant is on; in a light theme only what a warning, an (i) and "good" look like is a little darker (LICHT).
  // 1. Names of our own (--evc-...) on the page: every new part is written as var(--evc-..., the colour of Home Assistant). 2. The cards that were there already use Home Assistant's own names: on our own dashboard, and on a
  // window of ours on the page, those names get the same dark blue (THEMA). Home Assistant itself and every other dashboard keep their theme.
  var LICHT = { '--evc-oranje': '#ca8208', '--evc-info': '#047f94', '--evc-groen': '#1dab52', '--evc-groentekst': '#15803d', '--evc-link': '#047f94', '--evc-terug': '#047f94', '--evc-paars': '#7c4dff', '--evc-cyaan': '#047f94' };
  var BLAUW = { '--evc-bord': '#111827', '--evc-kaart': '#1f2937', '--evc-vlak': '#2b3442', '--evc-tekst': '#e5e7eb', '--evc-gedempt': '#9ca3af', '--evc-lijn': 'rgba(148,163,184,.25)', '--evc-accent': '#03a9f4', '--evc-rood': '#f87171', '--evc-knop': '#0e7490', '--evc-link': '#38bdf8', '--evc-vaag': '.62' };
  var THEMA = { '--primary-text-color': '#e5e7eb', '--secondary-text-color': '#9ca3af', '--divider-color': 'rgba(148,163,184,.25)', '--card-background-color': '#1f2937', '--ha-card-background': '#1f2937', '--ha-card-border-color': 'rgba(148,163,184,.25)', '--secondary-background-color': '#2b3442', '--primary-background-color': '#111827', '--lovelace-background': '#111827', 'background': '#111827' };
  var VOLG = 'switch.hesc_v4_follow_the_colours_of_home_assistant', aangekleed = [], laatst = null;
  var blauw = function (h) { var H = h && window.hescHass ? window.hescHass(h) : h; return !!(H && H.themes && H.themes.darkMode === true && ((H.states || {})[VOLG] || {}).state !== 'on'); };
  var zetNamen = function (st, lijst, aan) { Object.keys(lijst).forEach(function (k) { if (aan) { if (st.getPropertyValue(k) !== lijst[k]) st.setProperty(k, lijst[k]); } else if (st.getPropertyValue(k)) st.removeProperty(k); }); };
  var POP_THEMA = Object.assign({}, THEMA); delete POP_THEMA.background; delete POP_THEMA['--lovelace-background'];
  // Blue from the first picture: the loading screen and the board get the colour the moment they are put on the page (a MutationObserver runs before the browser draws), not at the next look.
  // LAAD: only the background names, on ha-panel-lovelace (its loading screen and every board built in it again inherit them) and on a loading screen Home Assistant shows before that panel is there.
  var LAAD = { '--primary-background-color': '#111827', '--lovelace-background': '#111827', 'background': '#111827' };
  var ONTHOUD = 'hesc-v4-blauw', gekleurd = [], gehoord = typeof WeakSet === 'function' ? new WeakSet() : null, gehaakt = false;
  var in1 = function (el, q) { return (el && el.shadowRoot && el.shadowRoot.querySelector(q)) || null; };
  // what was true the last time, per browser: aan = our dark blue was on, borden = dashboards of the user that are made with our strategy
  function onthouden() { try { var x = JSON.parse(window.localStorage.getItem(ONTHOUD)); if (x && typeof x === 'object') return { aan: x.aan === true, borden: Array.isArray(x.borden) ? x.borden : [] }; } catch (e) { /* no storage */ } return { aan: false, borden: [] }; }
  function onthoud(o) { try { var t = JSON.stringify(o); if (window.localStorage.getItem(ONTHOUD) !== t) window.localStorage.setItem(ONTHOUD, t); } catch (e) { /* no storage */ } }
  function donkerVerwacht() {  // what Home Assistant will choose, before it has said so
    try { var t = JSON.parse(window.localStorage.getItem('selectedTheme')); if (t && typeof t.dark === 'boolean') return t.dark; } catch (e) { /* none chosen */ }
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
  var zeker = function (h) { return !!(h && h.themes && (h.themes.darkMode === false || (h.themes.darkMode === true && h.states))); };
  function hoor(el) {  // listen for what is put inside this element of Home Assistant
    var r = el && el.shadowRoot; if (!r || !gehoord || !window.MutationObserver || gehoord.has(r)) return false;
    gehoord.add(r); new window.MutationObserver(nuKleuren).observe(r, { childList: true, subtree: true }); return true;
  }
  var onsPad = function (pad, m) { return pad === 'hesc-v4' || m.borden.indexOf(pad) >= 0; };
  // the parts to colour: [element, names]. The view of our own dashboard: at its own address, or a dashboard of the user made with our strategy. Nothing of another dashboard or page is ever in the list.
  function delen(ha, m) {
    var uit = [], main = in1(ha, 'home-assistant-main'), adres = String(window.location.pathname).split('/')[1] || '';
    hoor(ha); if (hoor(main)) gehaakt = true;
    var scherm = in1(main, 'partial-panel-resolver > hass-loading-screen'); if (scherm && onsPad(adres, m)) uit.push([scherm, LAAD]);
    var paneel = in1(main, 'ha-panel-lovelace'); if (!paneel) return uit;
    hoor(paneel);
    var pad = (paneel.panel && paneel.panel.url_path) || adres, root = in1(paneel, 'hui-root'), ll = (root && root.lovelace) || null, ons = pad === 'hesc-v4';
    if (!ons) {
      if (ll && ll.rawConfig) { ons = ((ll.rawConfig.strategy || {}).type) === 'custom:hesc'; var i = m.borden.indexOf(pad); if (ons && i < 0) m.borden.push(pad); else if (!ons && i >= 0) m.borden.splice(i, 1); }
      else ons = m.borden.indexOf(pad) >= 0;
    }
    if (!ons) return uit;
    hoor(root); uit.push([paneel, LAAD]);
    var bord = in1(root, 'hui-view-container,#view'); if (bord) uit.push([bord, THEMA]);
    return uit;
  }
  function zetKleur(h) {
    if (typeof document === 'undefined') return;
    var th = h && h.themes, m = onthouden(), b = zeker(h) ? blauw(h) : m.aan && donkerVerwacht();
    if (zeker(h)) m.aan = b;
    var ha = document.querySelector('home-assistant'), nu = ha ? delen(ha, m) : [];
    if (zeker(h) || m.borden.length) onthoud(m);
    if (!b) nu = [];
    gekleurd.forEach(function (x) { if (!nu.some(function (y) { return y[0] === x[0]; })) zetNamen(x[0].style, x[1], false); });
    nu.forEach(function (y) { zetNamen(y[0].style, y[1], true); }); gekleurd = nu;
    if (!th) return; laatst = h;
    zetNamen(document.documentElement.style, LICHT, th.darkMode === false); zetNamen(document.documentElement.style, BLAUW, b);
    aangekleed = aangekleed.filter(function (e) { return e.isConnected; }); aangekleed.forEach(function (e) { zetNamen(e.style, POP_THEMA, b); });
  }
  function nuKleuren() { var ha = document.querySelector('home-assistant'); if (ha) zetKleur(ha.hass); }
  function kleed(el) { if (aangekleed.indexOf(el) < 0) aangekleed.push(el); if (laatst) zetNamen(el.style, POP_THEMA, blauw(laatst)); return el; }
  window.HescKleur = { zet: zetKleur, blauw: blauw, kleed: kleed, kleuren: BLAUW };
  var inKijk = false;  // a test screen may run a picture at once: never call ourselves from inside
  var kijk = function () {
    if (inKijk) { setTimeout(kijk, 100); return; }
    var ha = typeof document !== 'undefined' && document.querySelector && document.querySelector('home-assistant'); if (!ha) return;
    zetKleur(ha.hass);
    // until the screen of Home Assistant can be listened to: on our own address every picture, elsewhere ten times a second. After that once a second, as a safety net
    if (!gehaakt && window.requestAnimationFrame && /^\/hesc-v4(\/|$)/.test(window.location.pathname)) { inKijk = true; window.requestAnimationFrame(kijk); inKijk = false; } else setTimeout(kijk, gehaakt && ha.hass && ha.hass.themes ? 1000 : 100);
  };
  if (window.addEventListener) { window.addEventListener('location-changed', nuKleuren); window.addEventListener('popstate', nuKleuren); }

  window.HescBasis = { REPO: REPO, uiPil: uiPil, uiPopStijl: uiPopStijl, uiPanStijl: uiPanStijl, knopVenster: knopVenster, infoIc: infoIc, KOP_CSS: KOP_CSS, toonRapport: toonRapport, ernaast: ernaast, esc: esc, md: md, eenvoudigeTekst: eenvoudigeTekst, licht: licht, taalVan: taalVan, uiL: uiL, bewaarRoot: bewaarRoot, infoVenster: infoVenster, vraagVenster: vraagVenster, popVenster: popVenster, balk: balk, balkWeg: balkWeg, terugTekst: terugTekst,
    VELD16: VELD16, RAND: RAND, RAND_O: RAND_O, RAND_LR: RAND_LR, TIK: TIK, Z_POP: Z_POP, Z_VENSTER: Z_VENSTER, vandaagIso: vandaagIso, isoNaarEu: isoNaarEu, euNaarIso: euNaarIso, datumFmt: datumFmt, ctAttr: ctAttr, eurAttr: eurAttr,
    getalSoort: getalSoort, leesGetal: leesGetal, GETAL_CSS: GETAL_CSS, getalFout: getalFout, TYP: TYP, typKlaar: typKlaar, typTekst: typTekst, evNaam: evNaam, evWeg: evWeg, evZeg: evZeg, evUitslag: evUitslag, evHerstel: evHerstel, evVraag: evVraag, evRoep: evRoep, evWs: evWs };
  kijk();
})();
