/* EV-Control Pro: the window "Iets melden" (23-12-2026, example page and house style approved by ; since 24-12-2026 with the way of working of the same window of Batterijplan Pro, as a copy of our own).
 *
 * A bug, a wish or a new device. The message opens filled in on GitHub, or is copied for Discord; the user always presses send there. EV-Control Pro never sends anything itself.
 * With a message go the details for the developer: a short summary (GEGEVENS below) and, with a bug, the whole block: the data of the report "Anoniem om te delen" (export.maker, asked with hesc_v4/report/details). Everything can be read before anything
 * opens. Only numbers, yes or no, words of our own and names from our own lists go in it: never a name of a car, a sensor, a phone, a place or an address, never an entity id, never a text the user typed in the settings, and never when somebody leaves:
 * no ready time, no time of plugging in or out and no holiday. Does the block fit in the link, then all of it goes along; is it too long, then it goes by the clipboard to an empty place in the message.
 * release/test_hesc_melden.mjs and release/test_hesc_melden_gegevens.py fill every state with a secret and look for it. */
(function () {
  if (window.HescMelden) return;
  var LINK = 7000;  // GitHub refuses a link of about 8,000 characters. The address of GitHub: HescBasis.REPO
  var LADERS = ['Wallbox', 'Alfen Eve', 'Peblar', 'myenergi Zappi', 'go-e Charger', 'Fronius Wattpilot', 'SMA EV Charger', 'Ohme', 'Easee'];
  var p2 = function (n) { return ('0' + n).slice(-2); }, hm = function (d) { return p2(d.getHours()) + ':' + p2(d.getMinutes()); }, dag = function (d) { return p2(d.getDate()) + '-' + p2(d.getMonth() + 1) + '-' + d.getFullYear() + ' ' + hm(d); };

  // ---- GEGEVENS: what the developer gets. el: the settings card (hesc-v4-indeling.js), not on the page, only to read with
  function samenvatting(el, h, L) {
    var S = h.states || {}, st = function (id) { return (S[id] || {}).state; }, at = function (id) { return (S[id] || {}).attributes || {}; }, ja = function (x) { return x ? L('ja', 'yes', 'ja') : L('nee', 'no', 'nein'); }, aan = function (x) { return x === 'on' ? L('aan', 'on', 'an') : L('uit', 'off', 'aus'); }, uit = [];
    var ver = /^\d+\.\d+[\w.]*$/, dev = Object.keys(h.devices || {}).map(function (k) { return h.devices[k]; }).filter(function (d) { return d && d.model === 'EV-Control Pro' && ver.test(String(d.sw_version || '').split(' ')[0]); })[0], hv = String((h.config || {}).version || ''), land = String((h.config || {}).country || '');
    uit.push('EV-Control Pro ' + (dev ? String(dev.sw_version).split(' ')[0] : '?') + ' · Home Assistant ' + (ver.test(hv) ? hv : '?'));
    var vast = st('select.hesc_contract_contract_soort') === 'vast', deel = [L('Land: ', 'Country: ', 'Land: ') + (/^[A-Za-z]{2}$/.test(land) ? land.toUpperCase() : '?') + ' · ' + L('contract: ', 'contract: ', 'Vertrag: ') + (vast ? L('vast', 'fixed', 'fest') : L('dynamisch', 'dynamic', 'dynamisch'))];
    uit.push(deel.join(' · '));
    var autos = el._autos(), palen = el._palen(), soort = function (p) { var s = st('select.hesc_v4_' + p + '_charger_type'), o = at('select.hesc_v4_' + p + '_charger_type').options; return LADERS.indexOf(s) >= 0 || (Array.isArray(o) && o.indexOf(s) >= 0 && /^[A-Za-z][A-Za-z .()&-]{1,30}$/.test(s)) ? s : '?'; };
    uit.push(L("Auto's: ", 'Cars: ', 'Autos: ') + autos.length + ' · ' + L('laadpaal: ', 'charger: ', 'Wallbox: ') + palen.map(soort).join(', '));
    uit.push(L('Zonnepanelen: ', 'Solar panels: ', 'Solaranlage: ') + ja(el._wanneer('zon')) + ' · ' + L('thuisbatterij: ', 'home battery: ', 'Hausbatterie: ') + ja(el._wanneer('bat')) + ' · EMS: ' + aan(st('switch.hesc_v4_connect_to_ems')));
    uit.push(L('Sturen: ', 'Steer: ', 'Steuern: ') + (st('switch.hesc_v4_hesc_enabled') === 'off' ? L('app staat uit', 'app is off', 'App ist aus') : st('switch.hesc_v4_shadow_mode') === 'off' ? L('aan', 'on', 'an') : L('schaduw', 'shadow', 'Schatten')));
    autos.forEach(function (e, i) {
      var pl = {}, r = [], n = function (x) { return typeof x === 'number' && isFinite(x) ? Math.round(x) : null; }, soc = parseFloat(st('sensor.hesc_v4_' + e + '_ev_battery_level_with_fallbacks')), w = parseFloat(st('sensor.hesc_v4_' + e + '_ev_charging_power')); try { pl = JSON.parse(at('sensor.hesc_v4_' + e + '_charge_plan').plan || '{}') || {}; } catch (x) { /* no plan yet */ }
      r.push(st('binary_sensor.hesc_v4_' + e + '_ev_connected') === 'on' ? L('aangesloten', 'plugged in', 'angeschlossen') : L('niet aangesloten', 'not plugged in', 'nicht angeschlossen'));
      r.push((n(soc) === null ? L('accustand onbekend', 'battery level unknown', 'Ladestand unbekannt') : n(soc) + ' %') + (n(pl.goal) === null ? '' : ' → ' + n(pl.goal) + ' %'));
      r.push(pl.waiting_for_prices === true ? L('wacht op prijzen', 'waiting for prices', 'wartet auf Preise') : L('gepland: ', 'planned: ', 'geplant: ') + (Array.isArray(pl.planned) ? pl.planned.length : 0) + L(' kwartier', ' quarters', ' Viertelstunden'));
      if (w > 100) r.push(L('laadt nu met ', 'charges now at ', 'lädt jetzt mit ') + (Math.round(w / 100) / 10) + ' kW'); uit.push(L('Auto ', 'Car ', 'Auto ') + (i + 1) + ': ' + r.join(' · '));
    });
    var mis = el._check().filter(function (x) { return x.mis; }).map(function (x) { return (/^(ev|charger)\d$/.test(x.id) ? (x.id.charAt(0) === 'e' ? L('auto ', 'car ', 'Auto ') : L('laadpaal ', 'charger ', 'Wallbox ')) + x.id.slice(-1) : x.naam) + ': ' + x.kort; });
    uit.push(L('Controle: ', 'Check: ', 'Prüfung: ') + (mis.join(', ') || L('alles in orde', 'everything is all right', 'alles in Ordnung')));
    var anders = []; (el._c.terug || []).forEach(function (t) { var ks = el._afwijk(t); if (ks.length) ['zicht', 'meer', 'zelf'].forEach(function (l) { el._lijst(t, l).forEach(function (x) { if (x.r.naam && el._velden(x.r, x.w).some(function (k) { return ks.indexOf(k) >= 0; }) && anders.indexOf(x.r.naam) < 0) anders.push(x.r.naam); }); }); });
    uit.push(L('Anders dan standaard: ', 'Different from standard: ', 'Anders als Standard: ') + (anders.join(', ') || L('niets', 'nothing', 'nichts')));
    return uit;
  }
  // what happened from half an hour before until half an hour after that moment: charging or not, steering or not (never when the plug went in or out: that shows when somebody leaves). From the history of Home Assistant, only of our own entities; no history = no line
  function rond(h, autos, toen, L) {
    var S = h.states || {}, W = {}, van = new Date(toen - 18e5), tot = new Date(Math.min(Date.now(), toen + 18e5));
    var erbij = function (id, maak) { var s = S[id]; if (s) W[s.entity_id || id] = maak; };
    autos.forEach(function (e, i) {
      var wie = L('auto ', 'car ', 'Auto ') + (i + 1) + ' ';
      erbij('sensor.hesc_v4_' + e + '_ev_charging_power', function (s) { var w = parseFloat(s); return !isFinite(w) ? null : w > 400 ? wie + L('laadt', 'charges', 'lädt') : wie + L('laadt niet', 'does not charge', 'lädt nicht'); });
    });
    erbij('switch.hesc_v4_shadow_mode', function (s) { return s === 'off' ? L('Sturen aan', 'Steer on', 'Steuern an') : s === 'on' ? L('schaduw', 'shadow', 'Schatten') : null; });
    if (!h.callWS || !(tot > van)) return Promise.resolve('');
    return Promise.resolve(h.callWS({ type: 'history/history_during_period', start_time: van.toISOString(), end_time: tot.toISOString(), entity_ids: Object.keys(W), minimal_response: true, no_attributes: true, significant_changes_only: false })).then(function (r) {
      var uit = []; Object.keys(r || {}).forEach(function (id) { var was = null; if (W[id]) (Array.isArray(r[id]) ? r[id] : []).forEach(function (x) { var tx = W[id](String(x.s)), t = (x.lc || x.lu) * 1000; if (!tx || tx === was || !isFinite(t)) return; was = tx; uit.push([Math.max(t, +van), tx]); }); });
      uit.sort(function (a, b) { return a[0] - b[0]; }); return uit.slice(0, 14).map(function (x) { return hm(new Date(x[0])) + ' ' + x[1]; }).join(', ');
    }).catch(function () { return ''; });
  }

  // copying and saving. navigator.clipboard does not exist on http and not always in the app of Home Assistant: then the old way (a hidden text field), which needs the tap that is still going on. The answer says honestly whether it worked
  function kopieer(tx) {
    var oud = function () {
      var ta = document.createElement('textarea'), goed = false, had = document.activeElement; ta.value = tx; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px';
      try { document.body.appendChild(ta); ta.focus(); ta.select(); ta.setSelectionRange(0, tx.length); goed = document.execCommand('copy') === true; } catch (e) { goed = false; }
      ta.remove(); if (had && had.focus) had.focus(); return goed;
    };
    try { if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(tx).then(function () { return true; }, oud); } catch (e) { /* the old way */ }
    return Promise.resolve(oud());
  }
  function opslaan(naam, tx) { try { var u = URL.createObjectURL(new Blob([tx], { type: 'text/plain;charset=utf-8' })), a = document.createElement('a'); a.href = u; a.download = naam; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 5000); return true; } catch (e) { return false; } }
  // half an emoji (a text cut in the middle of one) makes encodeURIComponent stop with an error: it is left out
  function heel(tx) { return String(tx).replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDFFF]/g, function (m) { return m.length === 2 ? m : ''; }); }

  // the window itself is the code of Batterijplan Pro, as a copy of our own with our own names, texts and details; release/test_hesc_code_bp.py lays both next to each other.
  // h: Home Assistant now; cfg: the settings card of the dashboard (for what differs from the standard)
  window.HescMelden = function (h, cfg) {
    if (document.querySelector('[data-hescmelden]')) return;
    var B = window.HescBasis, esc = B.esc, lg = B.taalVan(h), L = B.uiL(lg), H = window.hescHass ? window.hescHass(h) : h, VELD16 = B.VELD16, TIK = B.TIK, uiPil = B.uiPil, uiPopStijl = B.uiPopStijl, uiPanStijl = B.uiPanStijl;
    var soort = 'bug', tekst = '', model = '', pop = document.createElement('div');
    var wanneer = 'nu', tijd = '', mee = true, G = { bezig: false, blok: null, fout: '', nr: 0, kort: null, rond: '' }, open = false, na = null, geopend = Date.now(), el = null;  // na: the page after opening GitHub, when the list has to be pasted
    try { el = document.createElement('hesc-indeling'); el.setConfig(cfg); el._h = H; G.kort = samenvatting(el, H, L); } catch (e) { G.kort = null; }  // the short summary is made here, the whole block comes from EV-Control Pro itself
    var versie = G.kort ? G.kort[0].split(' · ')[0].replace('EV-Control Pro ', '') : '?';
    var SOORT = [['bug', L('Bug', 'Bug', 'Fehler'), L('Bug', 'Bug', 'Fehler')], ['wens', L('Wens', 'Wish', 'Wunsch'), L('Wens', 'Wish', 'Wunsch')], ['apparaat', L('Nieuw apparaat', 'New device', 'Neues Gerät'), L('Nieuw apparaat', 'New device', 'Neues Gerät')]];
    var gd = 'color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))', veld = 'width:100%;box-sizing:border-box;font:inherit;padding:8px 10px;border-radius:10px;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));background:transparent;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1))';
    var vol = 'font:inherit;font-size:14px;padding:9px 20px;border-radius:999px;border:1px solid #0e7490;background:#0e7490;color:#fff;cursor:pointer', aan = ';background:#0e7490;border-color:#0e7490;color:#fff', pre = 'font-size:11px;max-height:220px;overflow:auto;margin:4px 0 0;padding:8px;border-radius:8px;background:rgba(148,163,184,.12);white-space:pre-wrap;overflow-wrap:anywhere';
    var klein = function (tx, extra) { return '<div style="font-size:12px;margin:8px 0;' + gd + '"' + (extra || '') + '>' + esc(tx) + '</div>'; }, kop = function (tx) { return '<div style="font-size:13px;font-weight:600;margin:10px 0 4px">' + esc(tx) + '</div>'; };
    pop.setAttribute('data-hescmelden', '1'); pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true'); pop.setAttribute('aria-label', L('Iets melden', 'Report something', 'Etwas melden')); pop.setAttribute('style', uiPopStijl);
    var sluit = function () { document.removeEventListener('keydown', onKey); G.nr++; pop.remove(); }, onKey = function (e) { if (e.key !== 'Escape' || e.defaultPrevented) return; e.preventDefault(); sluit(); };
    var toen = function () { var x = soort === 'bug' && wanneer === 'tijd' && tijd ? new Date(tijd).getTime() : NaN; return isFinite(x) ? Math.min(x, Date.now()) : null; };
    var haal = function () {  // ask EV-Control Pro for the block, and Home Assistant for what happened around that moment; only the last question counts
      var nr = ++G.nr, t = toen() || geopend, wacht = new Promise(function (_, nee) { setTimeout(function () { nee(new Error('tijd')); }, 15000); }); G.bezig = true; G.fout = ''; G.rond = ''; vulGeg();
      var blok = G.blok ? Promise.resolve(G.blok) : h.user && h.user.is_admin === false ? Promise.reject(new Error('beheerder')) : Promise.race([Promise.resolve().then(function () { return h.callWS({ type: 'hesc_v4/report/details' }); }), wacht]).then(function (b) { if (!b || typeof b !== 'object' || !b.versions) throw new Error('geen'); return b; });
      Promise.all([blok.catch(function (e) { return { mis: e && e.message === 'beheerder' ? 'beheerder' : 'fout' }; }), Promise.race([rond(H, el ? el._autos() : [], t, L), wacht]).catch(function () { return ''; })]).then(function (r) {
        if (nr !== G.nr) return; G.bezig = false; if (r[0].mis) G.fout = r[0].mis; else G.blok = r[0]; G.rond = r[1]; vulGeg();
      });
    };
    var kort = function () {  // the short summary: readable lines for the message and for Discord. Ours: also with a wish and a new device, and what happened around that moment
      if (!mee || !G.kort) return ''; var r = G.kort.slice(); if (soort === 'bug') { r.unshift(L('Wanneer: ', 'When: ', 'Wann: ') + dag(new Date(toen() || geopend))); if (G.rond) r.push(L('Rond dat moment: ', 'Around that moment: ', 'Um diesen Moment: ') + G.rond); }
      return r.map(function (x) { return '- ' + x; }).join('\n');
    };
    var gegevens = function () { return soort === 'bug' && mee ? G.blok : null; };
    // the parts of the message
    var voet = function () { return '\n\n---\nEV-Control Pro ' + versie + ' · ' + lg; };
    var titel = function () { var s = SOORT.filter(function (q) { return q[0] === soort; })[0]; return heel('[' + s[2] + '] ' + tekst.trim().split('\n')[0].slice(0, 60)); };
    var bericht = function (blokTx) {  // blokTx: null = without the list; '' = an empty place to paste it
      var b = gegevens(), t0 = tekst.trim(), uit = t0, k = kort();
      if (soort === 'apparaat') uit += '\n\n' + L('Merk en model: ', 'Make and model: ', 'Marke und Modell: ') + model.trim();
      if (k) uit += '\n\n' + k; else if (toen()) uit += '\n\n- ' + L('Wanneer', 'When', 'Wann') + ': ' + tijd.replace('T', ' ');
      if (b && blokTx !== null) uit += '\n\n<details><summary>' + L('Gegevens voor de maker', 'Details for the developer', 'Angaben für den Entwickler') + '</summary>\n\n' + (blokTx ? '' : L('Plak hier de gegevens van je klembord, op de lege regel.', 'Paste the details from your clipboard here, on the empty line.', 'Füge hier die Angaben aus deiner Zwischenablage ein, in die leere Zeile.') + '\n\n') + '```json\n' + blokTx + '\n```\n\n</details>';
      return heel(uit + voet());
    };
    var lijst = function () { var b = gegevens(); return b ? JSON.stringify(b) : ''; };
    var link = function (body) { return B.REPO + '/issues/new?title=' + encodeURIComponent(titel()) + '&body=' + encodeURIComponent(body); };
    var bestand = function () { var ok = opslaan('ev-control-pro-melding.txt', titel() + '\n\n' + bericht(lijst() || null) + '\n'); meld(ok ? L('Opgeslagen als ev-control-pro-melding.txt. Staat het niet bij je downloads? Open Home Assistant dan in een browser en probeer het daar.', 'Saved as ev-control-pro-melding.txt. Not in your downloads? Open Home Assistant in a browser and try it there.', 'Gespeichert als ev-control-pro-melding.txt. Nicht bei deinen Downloads? Öffne Home Assistant in einem Browser und versuche es dort.') : L('Opslaan lukte hier niet.', 'Saving did not work here.', 'Speichern hat hier nicht geklappt.'), ok); };
    var meld = function (tx, ok) { var m = pop.querySelector('[data-uitslag]'); if (m) { m.textContent = (ok ? '✓ ' : '') + tx; m.style.color = ok ? '' : 'var(--evc-oranje,#ff9800)'; } };
    var stuur = function () {
      var j = lijst(), url = link(bericht(j || null)), past = url.length <= LINK;  // the address of the new-message page cannot be long
      if (past) { window.open(url, '_blank', 'noopener'); sluit(); return; }
      var heel = false, plak = j; url = link(bericht(j ? '' : null));
      if (url.length > LINK) { heel = true; plak = bericht(j || null); url = link(L('Plak hier je melding van je klembord.', 'Paste your message from your clipboard here.', 'Füge hier deine Meldung aus der Zwischenablage ein.')); }  // the text itself is too long for the link
      kopieer(plak).then(function (ok) { window.open(url, '_blank', 'noopener'); na = { ok: ok, heel: heel, plak: plak, url: url }; teken(); });
    };
    var discord = function () {
      var k = kort(), max = 1900, staart = (soort === 'apparaat' ? '\n\n' + L('Merk en model: ', 'Make and model: ', 'Marke und Modell: ') + model.trim() : '') + (k ? '\n\n' + k : '') + '\n\nEV-Control Pro ' + versie, kopje = '**' + SOORT.filter(function (q) { return q[0] === soort; })[0][1] + '**\n';
      staart = heel(staart.slice(0, 1400)); kopieer(kopje + heel(tekst.trim().slice(0, max - staart.length - kopje.length)) + staart).then(function (ok) { meld(ok ? L('Gekopieerd. Plak het in Discord en druk daar zelf op versturen.', 'Copied. Paste it in Discord and press send there yourself.', 'Kopiert. Füge es in Discord ein und drücke dort selbst auf Senden.') : L('Kopiëren is hier niet gelukt. Gebruik Opslaan als bestand.', 'Copying did not work here. Use Save as a file.', 'Kopieren hat hier nicht geklappt. Nutze Als Datei speichern.'), ok); var a = pop.querySelector('[data-naardiscord]'); if (a) a.style.display = ''; });
    };
    var vulGeg = function () {  // only the part with the details: the field someone types in is never drawn again
      var v = pop.querySelector('[data-gegevens]'); if (!v) { ok(); return; }
      var dt = v.querySelector('details'); if (dt) open = dt.open;
      v.innerHTML = !mee ? '' : soort === 'bug' && G.bezig ? klein(L('EV-Control Pro verzamelt de gegevens…', 'EV-Control Pro is collecting the details…', 'EV-Control Pro sammelt die Angaben…')) : (soort === 'bug' && G.fout ? klein(G.fout === 'beheerder' ? L('Alleen een beheerder van Home Assistant kan deze gegevens meesturen. Je kunt de melding wel versturen.', 'Only an administrator of Home Assistant can add these details. You can still send the message.', 'Nur ein Administrator von Home Assistant kann diese Angaben mitschicken. Die Meldung kannst du trotzdem senden.') : L('EV-Control Pro kon de gegevens niet ophalen. Je kunt de melding wel versturen.', 'EV-Control Pro could not collect the details. You can still send the message.', 'EV-Control Pro konnte die Angaben nicht abrufen. Die Meldung kannst du trotzdem senden.'), ' data-gegfout="1"') : '') +
          (kort() ? '<pre data-kort="1" style="' + pre + '">' + esc(kort()) + '</pre>' : '') + (gegevens() ? '<details style="margin:6px 0"' + (open ? ' open' : '') + '><summary style="cursor:pointer;font-size:13px;padding:10px 0">' + esc(L('Lees alles wat meegaat', 'Read everything that goes along', 'Alles lesen, was mitgeht')) + '</summary><pre data-blok="1" style="' + pre + '">' + esc(JSON.stringify(G.blok, null, 1)) + '</pre></details>' : '');
      ok();
    };
    var ok = function () {
      var knop = pop.querySelector('[data-stuur]'), rd = pop.querySelector('[data-waarom]'); if (!knop) return;
      var w = soort === 'bug' && mee && G.bezig ? L('EV-Control Pro verzamelt de gegevens nog. Daarna kun je verder.', 'EV-Control Pro is still collecting the details. Then you can go on.', 'EV-Control Pro sammelt die Angaben noch. Danach geht es weiter.') : '';  // the only moment the buttons wait
      pop.querySelectorAll('[data-stuur],[data-kopie],[data-bestand]').forEach(function (k) { k.disabled = !!w; k.style.opacity = w ? '.45' : '1'; k.style.cursor = w ? 'default' : 'pointer'; }); rd.textContent = w; rd.style.display = w ? '' : 'none';
    };
    var LEEG = {  // what has to be filled in, in the order of the window: is it empty, and the sentence below the field
      model: [function () { return soort === 'apparaat' && !model.trim(); }, function () { return L('Vul eerst het merk en model in.', 'First fill in the make and model.', 'Trage zuerst Marke und Modell ein.'); }],
      tekst: [function () { return !tekst.trim(); }, function () { return soort === 'wens' ? L('Vul eerst in wat je wilt.', 'First fill in what you want.', 'Trage zuerst ein, was du möchtest.') : soort === 'apparaat' ? L('Vul eerst in wat EV-Control Pro met het apparaat moet doen.', 'First fill in what EV-Control Pro should do with the device.', 'Trage zuerst ein, was EV-Control Pro mit dem Gerät tun soll.') : L('Vul eerst in wat er misging.', 'First fill in what went wrong.', 'Trage zuerst ein, was schiefging.'); }],
      tijd: [function () { return soort === 'bug' && wanneer === 'tijd' && !tijd; }, function () { return L('Kies eerst de datum en tijd.', 'First choose the date and time.', 'Wähle zuerst Datum und Uhrzeit.'); }]
    };
    var fout = function (k, aan) {  // the orange edge and the sentence right below the field, on or off
      var v = pop.querySelector('[data-' + k + ']'), m = pop.querySelector('[data-mist="' + k + '"]'); if (!v || !m) return;
      if (!aan && !v.hasAttribute('aria-invalid')) return;
      m.textContent = aan ? LEEG[k][1]() : ''; m.style.display = aan ? '' : 'none'; v.style.borderColor = aan ? 'var(--evc-oranje,#ff9800)' : 'var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)))';
      if (aan) { v.setAttribute('aria-invalid', 'true'); v.setAttribute('aria-describedby', m.id); } else { v.removeAttribute('aria-invalid'); v.removeAttribute('aria-describedby'); }
    };
    var weg = function (k) { if (!LEEG[k][0]()) fout(k, false); };
    var compleet = function () {  // a tap without everything filled in sends nothing: it goes to the first empty field
      if (soort === 'bug' && mee && G.bezig) return false;
      var k = ['model', 'tekst', 'tijd'].filter(function (x) { return LEEG[x][0](); })[0]; if (!k) return true;
      ['model', 'tekst', 'tijd'].forEach(function (x) { fout(x, x === k); });
      var v = pop.querySelector('[data-' + k + ']'); if (v.scrollIntoView) v.scrollIntoView({ block: 'center' }); v.focus({ preventScroll: true }); return false;
    };
    var mist = function (k) { return '<div data-mist="' + k + '" id="evc-mist-' + k + '" role="alert" style="display:none;flex-basis:100%;font-size:13px;margin:4px 0 8px;color:var(--evc-oranje,#ff9800)"></div>'; };
    var teken = function () {
      var kopTx = '<style>' + VELD16.replace(/(input|select|textarea)/g, '[data-hescmelden] $1') + TIK + '</style><div style="' + uiPanStijl + '"><div class="evc-kop" style="--bt:40px;--bp:14px;--bz:16px;display:flex;justify-content:space-between;margin-bottom:10px"><button class="evc-tik" data-terug="1" style="' + uiPil + '">‹ ' + esc(L('Terug', 'Back', 'Zurück')) + '</button><button class="evc-tik" data-x="1" aria-label="' + esc(L('Sluiten', 'Close', 'Schließen')) + '" style="font:inherit;font-size:18px;background:none;border:0;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1));cursor:pointer">✕</button></div>' +
        '<div style="font-size:17px;font-weight:600;margin-bottom:8px">' + esc(L('Iets melden', 'Report something', 'Etwas melden')) + '</div>', uitslag = '<div data-uitslag="1" role="status" style="font-size:13px;margin-top:8px"></div>', knopB = '<button class="evc-tik" data-bestand="1" style="' + uiPil + '">' + esc(L('Opslaan als bestand', 'Save as a file', 'Als Datei speichern')) + '</button>';
      if (na) {  // GitHub is open; the list did not fit in the link
        pop.innerHTML = kopTx + '<div data-na="1" style="font-size:14px;line-height:1.5">' + esc(L('GitHub is geopend in een nieuw tabblad. ', 'GitHub is open in a new tab. ', 'GitHub ist in einem neuen Tab geöffnet. ') + (na.ok ? (na.heel ? L('Je melding is te lang voor de link en staat op je klembord. Plak hem op GitHub in het tekstvak.', 'Your message is too long for the link and is on your clipboard. Paste it into the text field on GitHub.', 'Deine Meldung ist zu lang für den Link und liegt in der Zwischenablage. Füge sie auf GitHub in das Textfeld ein.') : L('De gegevens zijn te lang voor de link en staan op je klembord. Plak ze op GitHub op de lege plek.', 'The details are too long for the link and are on your clipboard. Paste them into the empty place on GitHub.', 'Die Angaben sind zu lang für den Link und liegen in der Zwischenablage. Füge sie auf GitHub an der leeren Stelle ein.')) :
          L('Kopiëren is hier niet gelukt. Tik op Opslaan als bestand en voeg het bestand toe aan je melding, of kopieer de tekst hieronder zelf.', 'Copying did not work here. Tap Save as a file and add the file to your message, or copy the text below yourself.', 'Kopieren hat hier nicht geklappt. Tippe auf Als Datei speichern und füge die Datei deiner Meldung hinzu, oder kopiere den Text unten selbst.'))) + '</div>' +
          (na.ok ? '' : '<textarea data-plak="1" readonly rows="6" style="' + veld + ';margin-top:8px;font-size:11px">' + esc(na.plak) + '</textarea>') + klein(L('Druk op GitHub zelf op versturen. EV-Control Pro verstuurt niets.', 'Press send on GitHub yourself. EV-Control Pro sends nothing.', 'Drücke auf GitHub selbst auf Senden. EV-Control Pro sendet nichts.')) +
          '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="evc-tik" data-nogeens="1" style="' + uiPil + '">' + esc(L('Kopieer opnieuw', 'Copy again', 'Erneut kopieren')) + '</button>' + knopB + '<button class="evc-tik" data-heropen="1" style="' + uiPil + '">' + esc(L('Open GitHub opnieuw', 'Open GitHub again', 'GitHub erneut öffnen')) + '</button></div>' + uitslag + '</div>';
        pop.querySelector('[data-nogeens]').addEventListener('click', function () { kopieer(na.plak).then(function (g) { meld(g ? L('Gekopieerd.', 'Copied.', 'Kopiert.') : L('Kopiëren is hier niet gelukt. Gebruik Opslaan als bestand.', 'Copying did not work here. Use Save as a file.', 'Kopieren hat hier nicht geklappt. Nutze Als Datei speichern.'), g); }); });
        pop.querySelector('[data-heropen]').addEventListener('click', function () { window.open(na.url, '_blank', 'noopener'); });
      } else {
        pop.innerHTML = kopTx + '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px">' + SOORT.map(function (s) { return '<button class="evc-tik" data-soort="' + s[0] + '" style="' + uiPil + (s[0] === soort ? aan : '') + '">' + esc(s[1]) + '</button>'; }).join('') + '</div>' +
          (soort === 'apparaat' ? '<input data-model="1" placeholder="' + esc(L('Merk en model van de laadpaal of auto', 'Make and model of the charger or car', 'Marke und Modell der Wallbox oder des Autos')) + '" style="' + veld + ';margin-bottom:8px" value="' + esc(model) + '">' + mist('model') : '') +
          (soort === 'bug' ? kop(L('Wat ging er mis?', 'What went wrong?', 'Was ging schief?')) : '') +
          '<textarea data-tekst="1" rows="5" maxlength="10000" aria-label="' + esc(L('Je melding', 'Your message', 'Deine Meldung')) + '" placeholder="' + esc(soort === 'bug' ? L('Wat zag je, en wat verwachtte je?', 'What did you see, and what did you expect?', 'Was hast du gesehen, und was hast du erwartet?') : soort === 'wens' ? L('Wat wil je dat EV-Control Pro kan?', 'What do you want EV-Control Pro to do?', 'Was soll EV-Control Pro können?') : L('Wat voor apparaat is het en wat moet EV-Control Pro ermee?', 'What kind of device is it and what should EV-Control Pro do with it?', 'Was für ein Gerät ist es und was soll EV-Control Pro damit tun?')) + '" style="' + veld + '">' + esc(tekst) + '</textarea>' + mist('tekst') +
          (soort === 'bug' ? kop(L('Wanneer?', 'When?', 'Wann?')) + '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center">' + [['nu', L('Nu', 'Now', 'Jetzt')], ['tijd', L('Datum en tijd', 'Date and time', 'Datum und Uhrzeit')]].map(function (q) { return '<button class="evc-tik" data-wanneer="' + q[0] + '" style="' + uiPil + (q[0] === wanneer ? aan : '') + '">' + esc(q[1]) + '</button>'; }).join('') +
            (wanneer === 'tijd' ? '<input type="datetime-local" data-tijd="1" aria-label="' + esc(L('Datum en tijd', 'Date and time', 'Datum und Uhrzeit')) + '" value="' + esc(tijd) + '" style="' + veld + ';width:auto;color-scheme:light dark">' + mist('tijd') : '') + '</div>' : '') +
            '<label style="display:flex;gap:10px;align-items:center;min-height:44px;margin-top:8px;cursor:pointer;font-size:14px"><input type="checkbox" data-mee="1"' + (mee ? ' checked' : '') + ' style="width:20px;height:20px;flex:none;margin:0"><span>' + esc(L('Gegevens voor de maker meesturen', 'Add the details for the developer', 'Angaben für den Entwickler mitschicken')) + '</span></label>' +
            klein(soort === 'bug' ? L("Hiermee is een probleem veel sneller te vinden: versies, je soort contract, je auto's en laadpalen, je instellingen, de laatste beslissingen en wat er rond dat moment gebeurde.", 'This makes a problem much faster to find: versions, your kind of contract, your cars and chargers, your settings, the latest decisions and what happened around that moment.', 'Damit ist ein Problem viel schneller zu finden: Versionen, deine Vertragsart, deine Autos und Wallboxen, deine Einstellungen, die letzten Entscheidungen und was um diesen Moment geschah.') :
              L("Een korte samenvatting: versies, je soort contract, je auto's en laadpalen en wat anders dan standaard staat.", 'A short summary: versions, your kind of contract, your cars and chargers and what differs from the standard.', 'Eine kurze Übersicht: Versionen, deine Vertragsart, deine Autos und Wallboxen und was vom Standard abweicht.')) + '<div data-gegevens="1"></div>' +
          klein(L('Er staan geen namen, adressen, serienummers of telefoons in de gegevens, en ook niet wanneer je weggaat. Let zelf op wat je typt.', 'The details hold no names, addresses, serial numbers or phones, and not when you leave. Mind what you type yourself.', 'Die Angaben enthalten keine Namen, Adressen, Seriennummern oder Telefone, und auch nicht, wann du wegfährst. Achte selbst darauf, was du tippst.')) +
          '<div data-openbaar="1" style="font-size:13px;line-height:1.45;margin:10px 0;padding:8px 10px;border-left:4px solid var(--evc-oranje,#ff9800)">' + esc(L('Een melding op GitHub is openbaar: iedereen kan hem lezen. Je hebt er een gratis account voor nodig en je drukt daar zelf op versturen. EV-Control Pro verstuurt nooit iets. Geen account? Gebruik Kopieer voor Discord.', 'A message on GitHub is public: everyone can read it. You need a free account for it and you press send there yourself. EV-Control Pro never sends anything. No account? Use Copy for Discord.', 'Eine Meldung auf GitHub ist öffentlich: jeder kann sie lesen. Du brauchst dafür ein kostenloses Konto und drückst dort selbst auf Senden. EV-Control Pro sendet nie etwas. Kein Konto? Nutze Für Discord kopieren.')) + '</div>' +
          '<div data-waarom="1" style="font-size:12px;margin:0 0 6px;' + gd + '"></div><div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="evc-tik" data-stuur="1" style="' + vol + '">' + esc(L('Openen op GitHub', 'Open on GitHub', 'Auf GitHub öffnen')) + '</button><button class="evc-tik" data-kopie="1" style="' + uiPil + '">' + esc(L('Kopieer voor Discord', 'Copy for Discord', 'Für Discord kopieren')) + '</button>' + (soort === 'wens' ? '' : knopB) + '</div>' + uitslag +
          '<button class="evc-tik" data-naardiscord="1" style="' + uiPil + ';margin-top:8px;display:none">' + esc(L('Naar de SatScan Discord', 'To the SatScan Discord', 'Zum SatScan Discord')) + '</button></div>';
        pop.querySelectorAll('[data-soort]').forEach(function (b) { b.addEventListener('click', function () { soort = b.dataset.soort; teken(); if (soort === 'bug' && mee && !G.blok && !G.bezig) haal(); }); });
        pop.querySelectorAll('[data-wanneer]').forEach(function (b) { b.addEventListener('click', function () { if (wanneer === b.dataset.wanneer) return; wanneer = b.dataset.wanneer; teken(); if (mee && (wanneer === 'nu' || tijd)) haal(); }); });
        pop.querySelector('[data-tekst]').addEventListener('input', function (e) { tekst = e.target.value; weg('tekst'); });
        var mo = pop.querySelector('[data-model]'), ti = pop.querySelector('[data-tijd]'), me = pop.querySelector('[data-mee]');
        if (mo) mo.addEventListener('input', function (e) { model = e.target.value; weg('model'); });
        if (ti) ti.addEventListener('change', function (e) { tijd = e.target.value; weg('tijd'); if (mee && tijd) haal(); else ok(); });
        if (me) me.addEventListener('change', function (e) { mee = e.target.checked; if (mee && !G.blok && !G.bezig) haal(); else vulGeg(); });
        pop.querySelector('[data-stuur]').addEventListener('click', function (e) { if (!e.currentTarget.disabled && compleet()) stuur(); });
        pop.querySelector('[data-kopie]').addEventListener('click', function () { if (compleet()) discord(); });
        pop.querySelector('[data-naardiscord]').addEventListener('click', function () { window.open('https://discord.gg/eASY4eu7rF', '_blank', 'noopener'); });
        vulGeg();
      }
      var be = pop.querySelector('[data-bestand]'); if (be) be.addEventListener('click', function () { if (na || compleet()) bestand(); });
      pop.querySelector('[data-terug]').addEventListener('click', function () { if (na) { na = null; teken(); } else sluit(); }); pop.querySelector('[data-x]').addEventListener('click', sluit);
    };
    pop.addEventListener('click', function (e) { if (B.ernaast(e, pop)) sluit(); });
    document.addEventListener('keydown', onKey); document.body.appendChild(pop); window.HescKleur.kleed(pop); teken(); haal();
  };
})();
