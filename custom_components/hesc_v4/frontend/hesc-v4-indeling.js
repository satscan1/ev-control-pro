/* EV-Control Pro: the settings in nine tiles, each with its own window.
 *
 * COPY of the element "indeling" of Batterijplan Pro (frontend/batterijplanpro-card.js, branch stable, commit eaea0f09, 23-12-2026), under names of EV-Control Pro. What a tap does, the question before it, Undo, the notice after a
 * refusal and typing in a field work in the same way. The parts about steering batteries are left out; cars and chargers came in their place. Which setting stands where comes from indeling.py: the card gets the tiles, the rows, the names
 * and the standard values in the language of the user, and reads and writes the same entities as before. Nothing is shared with Batterijplan Pro: this app also works on its own.
 */
(function () {
  'use strict';
  if (typeof customElements === 'undefined' || customElements.get('hesc-indeling')) return;
  function start(B) {
  var esc = B.esc, VELD16 = B.VELD16, TIK = B.TIK, GETAL_CSS = B.GETAL_CSS, RAND = B.RAND, RAND_O = B.RAND_O, RAND_LR = B.RAND_LR, Z_POP = B.Z_POP, TYP = B.TYP, licht = B.licht, taalVan = B.taalVan, uiL = B.uiL, bewaarRoot = B.bewaarRoot, infoVenster = B.infoVenster, vraagVenster = B.vraagVenster,
    isoNaarEu = B.isoNaarEu, vandaagIso = B.vandaagIso, ctAttr = B.ctAttr, eurAttr = B.eurAttr, getalSoort = B.getalSoort, leesGetal = B.leesGetal, getalFout = B.getalFout, evZeg = B.evZeg, evWeg = B.evWeg, evUitslag = B.evUitslag, evHerstel = B.evHerstel, evVraag = B.evVraag, evWs = B.evWs;
  var inId = /^[a-z_]+\.[a-z0-9_]+$/, SETUP = 'sensor.hesc_v4_setup', CONTRACT = 'sensor.hesc_contract_bron', KIES_MAX = 10, BALK_MS = 10000, LAADTIJD = 300000;
  var MAG = /^(number|switch|select|text|button)\.(hesc_v4_|hesc_contract_)/;  // this card only writes settings of EV-Control Pro itself
  var inSvg = function (pad, dik, cls, stijl) { return '<svg class="ic' + (cls ? ' ' + cls : '') + '"' + (stijl ? ' style="' + stijl + '"' : '') + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + dik + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + pad + '"/></svg>'; };
  var IN_IC = { x: inSvg('M6 6l12 12M18 6L6 18', 2.4, '', 'margin:0'), dicht: inSvg('M9 5l7 7-7 7', 2.4, '', 'margin:0'), open: inSvg('M5 9l7 7 7-7', 2.4, '', 'margin:0'), ok: inSvg('M4 12.5l5 5L20 6.5', 3), let: inSvg('M12 4L2.5 20h19zM12 10v4.5M12 17.4v.1', 2.4) };
  var inFmt = {}, inGetal = function (loc, v, d, m) { m = m === undefined ? d : m; var k = loc + d + '.' + m; return (inFmt[k] = inFmt[k] || new Intl.NumberFormat(loc, { minimumFractionDigits: m, maximumFractionDigits: d })).format(Number(v)); };
  var inDec = function (stap) { var s = String(stap); return s.indexOf('e-') > 0 ? 3 : s.indexOf('.') >= 0 ? s.split('.')[1].length : 0; };
  var inGen = function (k) { return String(k).replace(/^(src_)?ev[12]_/, '$1evX_').replace(/^(src_)?charger[12]_/, '$1chargerX_'); };  // ev1_colour -> evX_colour: the key of a setting that every car has
  var FC = 'sensor.hesc_v4_price_forecast';
  var KLEUR = { light_blue: '#3fc8f4', salmon: '#ff8a65', pink: '#f06292', copper: '#b87333' };
  // one change: [domain, service, data], or ['@ws', command, data] for a choice of the installation (a sensor is no entity)
  var stuur = function (h, c) { if (c[0] !== '@ws') return evVraag(h, c[0], c[1], c[2]); return evWs(h, Object.assign({ type: c[1] }, c[2])).then(function (r) { if (r && r.was) stuur.was = r.was; return r; }); };
  var IN_CSS = VELD16 + TIK + GETAL_CSS + '.pg{margin-top:8px}.pg svg{display:block;width:100%;height:auto;touch-action:pan-y}.pg text{fill:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b));font-size:11px}.pg .leg{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:4px}.pg .leg i{display:inline-block;width:14px;height:9px;border-radius:2px;margin-right:6px}.pg .leg i.ln{height:0;border-top:2px solid var(--evc-gedempt,var(--secondary-text-color,#9b9b9b));vertical-align:3px;border-radius:0}.pg .leg i.st{border-top-style:dashed}.pg .lees{min-height:1.5em;margin:4px 0;color:var(--primary-text-color);font-size:13px}' + '*{box-sizing:border-box}button,input,select{font:inherit;color:inherit}.kaart{background:var(--evc-kaart,var(--card-background-color,#1c1c1c));border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));border-radius:12px;padding:12px 14px;margin:0 0 12px}.u{font-size:12px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}.lijn{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center}.lijn>span{font-size:12px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}.gp{display:inline-flex;flex-wrap:wrap;gap:6px 8px;align-items:center}.ic{width:1em;height:1em;vertical-align:-.13em;margin-right:4px}.tt{display:flex;align-items:center;gap:8px;font-size:16px;font-weight:600;margin-bottom:10px}.i{flex:none;position:relative;display:inline-block;padding:0;border:0;background:none;color:var(--evc-info,#8ab4f8);font-size:13px;font-weight:400;line-height:1.45;letter-spacing:normal;white-space:nowrap;cursor:pointer}' +
    '.i::after{content:"";position:absolute;inset:-12px -13px}.gr{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:12px;align-items:stretch}@media (max-width:700px){.gr{grid-template-columns:minmax(0,1fr)}}.tl{display:flex;flex-direction:column;justify-content:flex-start;align-items:stretch;width:100%;text-align:left;padding:14px 16px;cursor:pointer;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));border-radius:12px;background:var(--evc-kaart,var(--card-background-color,#1c1c1c));transition:background .15s}.tl:hover{background:color-mix(in srgb,var(--evc-accent,var(--primary-color,#03a9f4)) 6%,var(--evc-kaart,var(--card-background-color,#1c1c1c)))}.tl h4{margin:0;display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600}.go{margin-left:auto;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b));font-size:18px;line-height:1}.tl .sub{font-size:12px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b));margin-top:2px}.sum{margin-top:8px;display:flex;flex-wrap:wrap;gap:4px 14px;font-size:13px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}' +
    '.tl h4>b,.vt>b{font-weight:inherit;color:var(--evc-cyaan,#06b6d4)}.sum b{color:var(--evc-tekst,var(--primary-text-color,#e1e1e1));font-weight:500}.ok>svg,.ok.goed{color:var(--evc-groentekst,#66bb6a)}.warn{color:#ffb74d}.bad{color:var(--evc-rood,#ef5350)}.check{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));border-left:4px solid var(--evc-groen,#66bb6a);border-radius:12px;background:none;padding:10px 12px;cursor:pointer;margin:0 0 10px}.check.w1{border-left-color:var(--evc-oranje,#ff9800)}.check.w2{border-left-color:#ef5350}.check .t{flex:1;min-width:0}.check small{display:block;font-size:12px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}.tref{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid rgba(148,163,184,.15);background:none;padding:10px 4px;cursor:pointer}.tref:hover{background:rgba(138,180,248,.06)}.tref b{font-weight:500}.tref small{display:block;font-size:12px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}.tref mark{background:color-mix(in srgb,#0e7490 60%,transparent);color:inherit;border-radius:3px;padding:0 1px}' +
    '.pop{position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:40px 16px;' + RAND + ';-webkit-overflow-scrolling:touch}.pan{position:relative;width:min(640px,100%);overflow-wrap:break-word;background:var(--evc-kaart,var(--card-background-color,#1c1c1c));border-radius:16px;box-shadow:0 10px 40px rgba(0,0,0,.5);padding:0 14px 16px}.pkop{position:sticky;top:-40px;z-index:6;background:var(--evc-kaart,var(--card-background-color,#1c1c1c));border-radius:16px 16px 0 0;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0 8px;margin:0 0 2px}.terug{font-size:13px;color:var(--evc-terug,var(--evc-accent,var(--primary-color,#03a9f4)));padding:5px 12px;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));border-radius:999px;background:none;cursor:pointer}.x{font-size:18px;background:none;border:0;cursor:pointer;padding:4px 8px}@media (max-width:700px){.pop{padding:12px 8px}.pkop{top:-12px}.pan{padding:0 12px 14px}}.f{padding:9px 0;border-bottom:1px solid rgba(148,163,184,.15);scroll-margin:70px}' +
    '.tl.exp{border-color:#06b6d4}.f.exp{border:1.5px solid #06b6d4;border-radius:12px;padding:9px 12px;margin:10px 0}.f.exp .xl{border-top:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));margin-top:8px;padding-top:8px}.f.exp .xl .cijf{margin-top:6px}.f.hier{animation:hier 2.4s ease-out}@keyframes hier{0%,55%{background:color-mix(in srgb,#0e7490 45%,transparent);box-shadow:0 0 0 6px color-mix(in srgb,#0e7490 45%,transparent)}100%{background:transparent;box-shadow:none}}@media (prefers-reduced-motion:reduce){.f.hier{animation:none;outline:2px solid #06b6d4;outline-offset:4px}}.rij{display:flex;align-items:center;justify-content:space-between;gap:8px 12px;flex-wrap:wrap;min-height:30px}.rij>*{max-width:100%}.rij>span,.rij>div:not(.nm){min-width:0}.nm{flex:1 1 130px;min-width:110px;overflow-wrap:anywhere}.nm small{display:block;font-size:11px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}.ondr{display:grid;grid-template-columns:minmax(0,1fr);gap:2px;margin:4px 0 0;padding:0 0 0 12px;border-left:2px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)))}.ondr .rij{padding:4px 0}.tg{flex:none;width:44px;height:24px;border-radius:12px;border:0;background:rgba(148,163,184,.4);position:relative;cursor:pointer}.tg::after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:left .15s}' +
    '.tg.on{background:#0e7490}.tg.on::after{left:23px}.tg::before{content:"";position:absolute;inset:-9px -4px}.chips{display:flex;flex-wrap:wrap;gap:6px}.chip{font-size:13px;padding:5px 12px;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));border-radius:999px;background:transparent;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b));cursor:pointer}.chip.on{background:#0e7490;border-color:#0e7490;color:#fff}.stp{display:inline-flex;align-items:center;gap:6px;max-width:100%}.stp button.s{width:32px;height:32px;border-radius:50%;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));background:transparent;cursor:pointer}.stp .v{min-width:84px;text-align:center;font-weight:600;background:none;border:0;border-bottom:1px dotted var(--evc-gedempt,var(--secondary-text-color,#9b9b9b));cursor:text;padding:3px 2px}.stp input,.ed input,.inp{padding:6px 10px;border-radius:12px;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));background:var(--evc-kaart,var(--card-background-color,#1c1c1c))}.stp input{width:104px;text-align:center}' +
    '.nietbij{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin-top:2px}.inp{max-width:100%;color-scheme:inherit}.txt{font-size:13px;padding:5px 10px;border-radius:12px;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));background:transparent;cursor:pointer;word-break:break-word;text-align:right;max-width:100%}.txt.leeg{color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b));font-style:italic}.val{display:flex;flex-direction:column;align-items:flex-end;gap:2px;max-width:100%}.val small{font-size:11px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b));text-align:right}.bp{display:inline-block;font-size:11px;padding:1px 8px;border-radius:999px;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b));white-space:nowrap}.bp.eigen{color:#22d3ee;border-color:#0e7490}.bp.w{color:var(--evc-oranje,#ff9800);border-color:var(--evc-oranje,#ff9800)}.bp.g{color:var(--evc-groentekst,#66bb6a);border-color:var(--evc-groen,#66bb6a)}.kies{width:100%;display:flex;flex-direction:column;gap:6px;margin-top:8px}.opt{display:grid;grid-template-columns:minmax(0,1fr) auto;text-align:left;gap:0 10px;padding:7px 10px;border-radius:12px;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));background:transparent;cursor:pointer}' +
    '.opt.top{border-color:#0e7490}.opt.nu{border-color:var(--evc-groen,#66bb6a);cursor:default}.opt small{grid-column:1;font-size:11px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b));word-break:break-all}.opt span{grid-row:1/3;grid-column:2;align-self:center;font-size:12px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}.btn{font-size:13px;padding:6px 14px;border-radius:999px;border:1px solid #0e7490;background:#0e7490;color:#fff;cursor:pointer}.btn.l{background:transparent;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1));border-color:var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)))}.btn.t{border-color:#0e7490;background:transparent;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1))}.btn[disabled]{opacity:.5;cursor:default}.btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}.deel{padding:6px 0}.deel small{display:block;margin-top:3px;font-size:12px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b));overflow-wrap:anywhere}.deel small.mis{color:var(--evc-oranje,#ff9800)}.deel textarea{display:block;width:100%;margin-top:6px;font:12px monospace;color:inherit;background:transparent;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));border-radius:10px;padding:8px 10px}.laag{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;text-align:left;padding:11px 14px;margin:14px 0 2px;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));border-radius:12px;background:none;cursor:pointer}' +
    '.laag:hover,.laag.open{background:rgba(138,180,248,.08)}.laag b{font-size:14px;font-weight:600}.laag small{display:block;font-size:12px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}.laag .c{color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b));font-size:16px}.laag.zelf{border-color:var(--evc-paars,#b388ff)}.laag.zelf .c{color:var(--evc-paars,#b388ff)}.pw{display:flex;align-items:center;gap:8px;justify-content:flex-end;flex-wrap:wrap}.pw b{font-weight:600;text-align:right}.nm small.auto{color:var(--evc-groentekst,#66bb6a)}.nm small.eigen{color:#22d3ee}fieldset.gr5,.gr5>fieldset,.gr5>input{opacity:.5}.grr{font-size:11px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}.zin{border-radius:12px;background:var(--evi-vak,#202020);padding:10px 12px;margin:10px 0 4px}.over .ovk{display:flex;align-items:flex-start;gap:4px;font-size:15px}.over .ovk>svg{flex:none;margin-top:4px}.ovr{margin-top:8px}.ovr>b{display:block;font-weight:500}.ovr>b>i{font-style:normal;font-weight:700;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1))}.ovr>span{display:block;font-size:12px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}.over>.u{margin-top:8px}.vul{border:1.5px solid var(--evc-oranje,#ff9800);border-radius:12px;padding:6px 12px 10px;margin:8px 0}.let{border:1px solid var(--evc-oranje,#ff9800);border-radius:12px;padding:8px 10px;margin:8px 0;font-size:13px}' +
    '' +
    '.cijf{display:grid;grid-template-columns:minmax(0,1fr);gap:4px;margin-top:8px;font-size:13px}.cijf>div{display:flex;justify-content:space-between;gap:12px;border-bottom:1px solid rgba(148,163,184,.12);padding:3px 0}' +
    '.cijf span{color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}.cijf b{font-weight:500;text-align:right}.link{background:none;border:0;padding:4px 0;color:var(--evc-link,var(--evc-accent,var(--primary-color,#03a9f4)));cursor:pointer;font-size:13px;text-align:left}.tab{width:100%;border-collapse:collapse;font-size:13px}.tab th{font-weight:400;font-size:12px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b));text-align:left}.tab td,.tab th{padding:6px 8px 6px 0;border-bottom:1px solid rgba(148,163,184,.15);vertical-align:top}.tabw{overflow-x:auto}@media (max-width:560px){.tab,.tab tbody,.tab tr,.tab td{display:block}.tab tr:first-child{display:none}.tab tr{padding:8px 0;border-bottom:1px solid rgba(148,163,184,.15)}.tab td{border:0;padding:1px 0}.tab td[data-k]::before{content:attr(data-k) ": ";color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}}.toast{position:fixed;left:50%;bottom:calc(20px + ' + RAND_O + ');transform:translateX(-50%);z-index:90;background:var(--evc-kaart,var(--card-background-color,#1c1c1c));color:var(--evc-tekst,var(--primary-text-color,#e1e1e1));box-shadow:0 6px 24px rgba(0,0,0,.4);border:1px solid #0e7490;border-radius:12px;padding:10px 16px;max-width:min(520px,calc(100vw - 24px - ' + RAND_LR + '));font-size:13px}' +
    '.ph{padding:8px 0 4px 12px;margin:4px 0 0;border-left:2px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));font-size:12.5px;line-height:1.45}.ph h5{margin:0 0 4px;font-size:13px;font-weight:500}.ph .st{color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}.ph .big{font-weight:500}.ph .big b{font-weight:600}' +
    '.lijst{display:grid;grid-template-columns:minmax(0,1fr);gap:0}.lijst .tref{padding:7px 4px}details>summary{cursor:pointer}button:focus-visible,select:focus-visible,input:focus-visible,summary:focus-visible{outline:2px solid var(--evc-link,var(--evc-accent,var(--primary-color,#03a9f4)));outline-offset:2px}:host{display:block}.ind{--evi-duim:#f8fafc;--evi-vak:var(--hv-card2,color-mix(in srgb,var(--evc-tekst,var(--primary-text-color,#e1e1e1)) 6%,var(--evc-kaart,var(--card-background-color,#1c1c1c))));color:var(--evc-tekst,var(--primary-text-color,#e1e1e1));font:14px/1.45 var(--paper-font-body1_-_font-family,Roboto,system-ui,-apple-system,"Segoe UI",sans-serif);color-scheme:dark}.ind.licht{--evi-duim:#475569;color-scheme:light}fieldset{border:0;padding:0;margin:0;min-width:0}[hidden]{display:none!important}.zoekv{display:flex;align-items:center;gap:6px;border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));border-radius:12px;padding:0 6px 0 10px;margin:0 0 12px;background:var(--evi-vak,#202020)}.zoekv:focus-within{border-color:var(--evc-link,var(--evc-accent,var(--primary-color,#03a9f4)))}' +
    '.zoekv .inp{flex:1;min-width:0;border:0;outline:0;background:none;padding:11px 0;font-size:16px}.zoekv .inp::-webkit-search-cancel-button{display:none}.zoekv>svg{flex:none;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}.std{margin:16px 0 0;font-size:12px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}.std>b{display:block;font-size:13px;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1));font-weight:600}.stdb{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 12px;padding:8px 0;border-top:1px solid rgba(148,163,184,.15);margin-top:6px}.stdb>div{flex:1 1 180px;min-width:0}.stdb b{color:var(--evc-tekst,var(--primary-text-color,#e1e1e1));font-weight:500}.stdb details{display:inline}.stdb summary{display:inline;color:var(--evc-link,var(--evc-accent,var(--primary-color,#03a9f4)))}.stdb small{display:block;font-size:12px}.btn.vr{background:transparent;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1));border-color:var(--evc-oranje,#ff9800)}.btn.rd{background:transparent;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1));border-color:#ef5350}.balkje{position:fixed;left:50%;bottom:calc(12px + ' + RAND_O + ');transform:translateX(-50%);z-index:91;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:6px 14px;width:max-content;max-width:min(600px,calc(100vw - 20px - ' + RAND_LR + '));background:var(--evc-kaart,var(--card-background-color,#1c1c1c));box-shadow:0 6px 24px rgba(0,0,0,.4);border:1px solid #0e7490;border-radius:12px;padding:8px 10px 8px 16px;font-size:13px;overflow-wrap:anywhere}.balkje span{flex:1 1 150px;min-width:0}.balkje .btn{min-height:36px}.metbalk .pan{margin-bottom:76px}.toast.hoog{bottom:calc(84px + ' + RAND_O + ')}.vh{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border:0}.rechts{text-align:right}.u.eigen{color:#22d3ee;text-align:right}.groep{margin-top:6px}.kopje{margin-top:6px;font-weight:600}.lucht{margin:8px 0}.midden{align-self:center}.warn.u{color:#ffb74d}.ind.licht .warn,.ind.licht .warn.u{color:#a16207}.ind.licht .eigen,.ind.licht .nm small.eigen{color:#0e7490}.nm small.weet{color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}.nm small.warn{color:#ffb74d}.ent{word-break:break-all;font-size:11px;color:var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))}' +
    'button[disabled]{opacity:.5;cursor:default}.btn.nee{background:transparent;color:var(--evc-tekst,var(--primary-text-color,#e1e1e1));border-color:var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)))}.tg.rood.on{background:#ef5350}.tab h4,h4{margin:16px 0 4px;font-size:14px}.tl h4{margin:0}';
  IN_CSS += '' +
    '.blok{border:1px solid var(--evc-lijn,var(--divider-color,rgba(148,163,184,.25)));border-radius:12px;padding:10px 12px 4px;margin:12px 0}.blok h3{margin:0 0 4px;font-size:14px;font-weight:600;display:flex;align-items:center;gap:8px}@media (pointer:coarse){.chip,.btn,.inp,.txt,.stp .v,.stp input,.link,.vd button{min-height:44px}.chip,.btn,.link{display:inline-flex;align-items:center;justify-content:center}.chip,.stp .v,.btn{min-width:44px}.stp button.s{width:44px;height:44px}.i::after{inset:-13px -16px}.i{min-width:14px}.tg::before{inset:-10px -4px}.rij{min-height:44px}.chips{gap:8px}.opt{min-height:44px}}.licht .link{color:color-mix(in srgb,var(--primary-color,#03a9f4) 58%,#000)}.stip{display:inline-block;flex:none;width:12px;height:12px;border-radius:50%}.chip .stip{width:10px;height:10px;margin-right:6px}.reden{color:#ffb74d}.licht .reden,.licht .warn{color:#8a5a00}.link{text-decoration:underline}.licht .zin .u,.licht .let .u{color:#555}.wie{font-weight:600;font-size:13px;margin:10px 0 0}';
  // ---- what a tap may do: '' nothing to change; 'direct' at once, with Undo; 'vraag' a question first; 'antwoord' it is an answer already
  var IN_TIK = { zet: 'direct', csoort: 'direct', stap: 'direct', numja: 'direct', gekozen: 'direct', auto: 'direct', levterug: 'direct', tel: 'direct', lijst: 'direct', waarde: 'direct', belja: 'direct', belnee: 'direct', fasenja: 'direct', stuur: 'vraag', ems: 'vraag', std: 'vraag', actie: 'vraag', levopnieuw: 'vraag' };

  // ---- the conditions of the contract: the same rules as contractmodel.py and the old tile
  var cmSt = function (h, id) { var s = ((h || {}).states || {})[id]; return s ? String(s.state) : ''; };
  var cmLand = function (h) { var v = cmSt(h, 'select.hesc_contract_prijs_land'); return /^[a-z]{2}$/.test(v) ? v : String((((h || {}).config || {}).country) || 'nl').toLowerCase(); };
  var cmGelijk = function (a, b) { if (typeof b === 'boolean') return (a === 'on') === b; var na = parseFloat(a); if (typeof b === 'number' && isFinite(na)) return Math.abs(na - b) < 1e-6; return String(a) === String(b); };
  var cmZichtbaar = function (h, cm, b) {
    var land = cmLand(h), ct = cmSt(h, cm.contract) === 'dynamisch' ? 'dynamisch' : 'vast', cts = b.contracten ? b.contracten.split(',') : [];
    if (cts.length && cts.indexOf(ct) < 0) return false;
    if (Object.keys(b.neutraal || {}).some(function (e) { var s = cmSt(h, e); return s !== '' && s !== 'unknown' && s !== 'unavailable' && !cmGelijk(s, b.neutraal[e]); })) return true;
    var lds = b.landen ? b.landen.split(',') : []; if (lds.length && lds.indexOf(land) < 0) return false;
    return !b.regio || land !== 'be' || (cmSt(h, cm.vl) === 'on' ? 'vlaanderen' : 'wallonie') === b.regio;
  };
  var cmToon = function (h, r, cm) {
    if (!r || !r.toon || !cm || !h) return true;
    var b = r.toon.blok && cm.blokken.filter(function (x) { return x.id === r.toon.blok; })[0]; if (b && !cmZichtbaar(h, cm, b)) return false;
    return !r.toon.als || r.toon.als.some(function (g) { return g.every(function (c) {
      var v = c.entity === '@land' ? cmLand(h) : cmSt(h, c.entity); if (c.state) return c.state.indexOf(v) >= 0;
      return v !== '' && v !== 'unknown' && v !== 'unavailable' && (c.niet || []).every(function (n) { return !cmGelijk(v, n); });
    }); });
  };
  var cmWaarden = function (p) { var dag = vandaagIso(), w = Object.assign({}, p.waarden); Object.keys(p.vanaf || {}).sort().forEach(function (v) { if (v <= dag) Object.assign(w, p.vanaf[v]); }); return w; };  // what of a profile counts today

  class HescIndeling extends HTMLElement {
    setConfig(c) {
      var cj = JSON.stringify(c || {}), zelfde = this._cj === cj; this._cj = cj; this._c = c || {};
      if (!zelfde || !this._U) {  // the same config again (the dashboard applies it again): the open window, the open layers and a field that is being typed in stay
        this._U = this._U && this._U.open && (this._c.tegels || []).some(function (t) { return t.id === this._U.open; }, this) ? this._U : { open: null, laag: {}, edit: {}, kies: null, kiesq: '', kiesalle: false, num: null, hier: null, klap: {}, zoek: '' };
        this._maakIndex();
      }
      if (!this.shadowRoot) { bewaarRoot(this.attachShadow({ mode: 'open' })); this._luister(this.shadowRoot); }
      if (this._h) this._render();
    }
    getCardSize() { return 8; }
    _tl() { return this._c.taal || taalVan(this._h, this._c); }
    _Lx() { return uiL(this._tl()); }
    _loc() { return { nl: 'nl-NL', de: 'de-DE' }[this._tl()] || 'en-GB'; }
    _maakIndex() {
      var c = this._c, M = this._M = {}, op = this._op = {}, self = this; this._cm = c.cm || null; this._cmUit = this._cm ? Object.assign({}, this._cm, { tonen: '' }) : null; this._vast = null;
      Object.keys(c.velden || {}).forEach(function (k) { M[k] = Object.assign({ soort: c.velden[k].id.split('.')[0] }, c.velden[k]); op[c.velden[k].id] = k; });
      Object.keys(c.bronnen || {}).forEach(function (k) { var b = c.bronnen[k], w = /^src_(ev[12]|charger[12])_/.exec(k); M[k] = { bron: b, soort: '@' + b.soort, naam: b.naam, wie: w ? w[1] : '' }; });
      this._R = {}; (c.regels || []).forEach(function (r) { self._R[r.id] = r; }); this._T = {}; (c.tegels || []).forEach(function (t) { self._T[t.id] = t; });
    }
    _meta(k) { return this._M[k] || {}; }
    _nm(k) { return this._meta(k).naam || k; }
    _st(id) { return ((this._h || {}).states || {})[id]; }
    _at(id) { var a = (this._st(id) || {}).attributes || {}; return a.unit_of_measurement === 'per kWh' && (this._prijsAt().currency || 'EUR') === 'EUR' ? Object.assign({}, a, { unit_of_measurement: 'EUR/kWh' }) : a; }
    _prijsAt() { return (this._st('sensor.hesc_v4_prices') || {}).attributes || {}; }

    // ---- the cars and the chargers that are there
    _autos() { return ['ev1', 'ev2'].filter(function (e) { return e === 'ev1' || this._st('text.hesc_v4_ev2_car_name'); }, this); }
    _paalVan(ev) { var id = ''; try { id = JSON.parse(this._at('sensor.hesc_v4_' + ev + '_charge_plan').plan || '{}').charger_id || ''; } catch (e) { /* no plan yet */ } return id || (ev === 'ev2' && this._st('select.hesc_v4_charger2_charger_type') ? 'charger2' : 'charger1'); }
    _palen() { return ['charger1', 'charger2'].filter(function (p) { return p === 'charger1' || this._st('select.hesc_v4_charger2_charger_type'); }, this); }
    _autoBij(p) { var self = this; return this._autos().filter(function (e) { return self._paalVan(e) === p; })[0] || 'ev1'; }
    _naamVan(w) { var L = this._Lx(), n = w.slice(-1), s; if (/^ev/.test(w)) { s = this._st('text.hesc_v4_' + w + '_car_name'); return s && s.state && !/^(unknown|unavailable)$/.test(s.state) ? s.state : L('Auto ', 'Car ', 'Auto ') + n; } return L('Laadpaal', 'Charger', 'Wallbox') + (this._palen().length > 1 ? ' ' + n : ''); }
    _kleurVan(ev) { var s = this._st('select.hesc_v4_' + ev + '_colour'); return (s && s.attributes.hex) || KLEUR[(s || {}).state] || '#9aa0aa'; }
    _wieVan(r) { return r.per === 'auto' ? this._autos() : r.per === 'paal' ? this._palen() : ['']; }
    _concreet(g, w) {  // the settings behind evX_/chargerX_: of this car or charger, else of all that are there
      var wat = g.indexOf('evX') >= 0 ? 'evX' : g.indexOf('chargerX') >= 0 ? 'chargerX' : ''; if (!wat) return [g];
      return (w && w.indexOf(wat.slice(0, -1)) === 0 ? [w] : wat === 'evX' ? this._autos() : this._palen()).map(function (x) { return g.replace(wat, x); });
    }

    // the value of a setting now: a switch as true/false, a number as a number (null: not known), a choice or a text as text ('' when there is none)
    _w(k) {
      var m = this._M[k], s, v; if (!m) return '';
      if (m.bron) { v = this._bronAt(k); if (m.bron.soort === 'ja') return /^(on|true|1)$/i.test(String(v)); v = String(v === undefined || v === null ? '' : v).trim(); return /^(unknown|unavailable|none)$/i.test(v) ? '' : v; }
      s = this._st(m.id); if (!s) return m.soort === 'switch' ? false : m.soort === 'number' ? null : '';
      var weg = s.state === 'unknown' || s.state === 'unavailable';
      if (m.soort === 'switch') return s.state === 'on';
      if (m.soort === 'number') { var n = parseFloat(s.state); return !weg && isFinite(n) ? n : null; }
      return weg ? '' : String(s.state);
    }
    _bronSensor(k) { var w = this._meta(k).wie, ev = /^charger/.test(w) ? this._autoBij(w) : w; return ev === 'ev2' ? 'sensor.hesc_v4_ev2_setup' : SETUP; }
    _bronAt(k) { return this._at(this._bronSensor(k))[this._meta(k).bron.attr]; }
    _weg(k) { var m = this._M[k], s; if (!m) return true; s = this._st(m.bron ? this._bronSensor(k) : m.id); return !s || s.state === 'unavailable' || !!m.bron && s.state === 'unknown'; }  // the entity is not there (yet); the choice of a sensor stands in a sensor of our own, that is empty while Home Assistant starts
    _lees1(k) { return /^contract_/.test(k) && (this._at(CONTRACT).alleen_lezen || []).indexOf(k.slice(9)) >= 0; }  // this comes from Batterijplan Pro: only to look at
    _gedeeld() { return (this._at(CONTRACT).alleen_lezen || []).length > 0; }

    // ---- when a row is there
    _alles() { return !!this._U.alles; }
    _allesAan() { this._U.alles = true; }
    _allesUit() { this._U.alles = false; }
    _dyn() { return this._w('contract_contract_soort') === 'dynamisch'; }
    _wanneer(w, wie) {
      var self = this; if (Array.isArray(w)) return w.every(function (x) { return self._wanneer(x, wie); });
      switch (w) {
        case 'bat': return !!(this._w('home_battery_soc_sensors') || this._w('home_battery_power_sensors'));
        case 'zon': return !this._w('src_no_solar');
        case 'twee': return this._autos().length > 1;
        case 'samen': return this._autos().length > 1 && this._palen().length === 1;
        case 'verwacht': return this._dyn() && !!this._prijsRijen(); case 'dyn': return this._dyn(); case 'vast': return !this._dyn();
        case 'hpvc': return this._w('use_hpvc') || Object.keys((this._h || {}).states || {}).some(function (id) { return /^[a-z_]+\.hpvc_/.test(id); });
        case 'hpvc_aan': return this._w('use_hpvc');
        case 'weer': return this._w('use_weather_station');
        case 'fase3': return this._w('house_phases') === '3' && !this._w('src_no_solar');
        case 'geenaccu': return !this._w('src_' + (wie || 'ev1') + '_ev_soc_sensor');
        case 'be': return cmLand(this._h) === 'be';
        case 'v3': return this._w('shadow_mode') && !this._weg('take_over_v3');
      }
      return true;
    }
    _veldZicht(k) { var m = this._M[k], self = this; if (!m) return false; return !m.toon || !m.toon.length || !this._cmUit || m.toon.some(function (r) { return cmToon(self._h, r, self._cmUit); }); }
    _velden(r, w) { var self = this; return [].concat.apply([], r.velden.map(function (g) { return self._concreet(g, w); })).filter(function (k) { return self._M[k]; }); }
    // {er: the row is there, velden: which settings, reden: why it is not there or counts for nothing}
    _regelNu(r, w) {
      var self = this, L = this._Lx(), alle = this._velden(r, w), v = r.altijd ? alle : alle.filter(function (k) { return self._veldZicht(k); }), past = (!r.velden.length || v.length > 0) && (!r.wanneer || !!this._wanneer(r.wanneer, w)), er = past && !r.telt_niet, reden = '';
      if (r.als) v = v.filter(function (k) { var a = r.als[inGen(k)] || r.als[k]; return !a || self._concreet(a[0], w || self._wieIs(k)).every(function (q) { return self._w(q) === a[1]; }); });
      if (!er) reden = r.telt_niet ? L('Telt in EV-Control Pro niet mee.', 'Does not count in EV-Control Pro.', 'Zählt in EV-Control Pro nicht mit.') : r.weg || (this._dyn() ? L('Alleen bij een vast of variabel contract.', 'Only with a fixed or variable contract.', 'Nur bei einem festen oder variablen Vertrag.') : L('Alleen bij een dynamisch contract.', 'Only with a dynamic contract.', 'Nur bei einem dynamischen Vertrag.'));
      return { er: er, velden: er || v.length ? v : alle, reden: reden };
    }
    _wieIs(k) { return (/^(?:src_)?(ev[12]|charger[12])_/.exec(k) || [])[1] || ''; }
    _uitk(r) { return this._wieVan(r).map(function (w) { return { r: r, w: w, id: r.id + (w ? '@' + w : '') }; }); }
    _lijst(id, laag, alles) {  // the rows of a layer; ``alles``: only the ones that are not there now, for Toon alles
      var self = this; return [].concat.apply([], (this._c.regels || []).filter(function (r) { return r.tegel === id && r.laag === laag; }).map(function (r) { return self._uitk(r); })).filter(function (x) {
        x.n = self._regelNu(x.r, x.w); return alles ? !x.n.er && (!x.w || x.w === self._wieVan(x.r)[0]) : x.n.er; });
    }

    // ---- values in plain language
    _n(v, d, m) { return inGetal(this._loc(), v, d, m); }
    _een(a) { var u = a.unit_of_measurement || ''; return ctAttr(a) ? 'ct/kWh' : u === 'EUR' ? '' : u; }
    _getal(k, v) {
      var m = this._meta(k), a = this._at(m.id), L = this._Lx(), u = a.unit_of_measurement || ''; if (v === null || v === undefined || v === '') return L('onbekend', 'unknown', 'unbekannt');
      if (m.nul && Number(v) === 0) return m.nul;
      if (ctAttr(a)) return this._n(Number(v) * 100, 3, 1) + ' ct/kWh';
      if (eurAttr(a)) return '€ ' + this._n(v, 2);
      if (u === 'EUR/kW/jaar') return '€ ' + this._n(v, 2, 0) + L(' per kW per jaar', ' per kW per year', ' je kW und Jahr');
      var d = inDec(a.step || 1), e = this._een(a), E = { h: L('uur', 'h', 'Std.'), d: L('dagen', 'days', 'Tage'), days: L('dagen', 'days', 'Tage'), min: 'min', s: 's' }; return this._n(v, d, Math.min(d, 1)) + (e ? ' ' + (E[e] || e) : '');
    }
    _opties(k) { var a = this._at(this._meta(k).id); return Array.isArray(a.options) ? a.options : Object.keys(this._meta(k).labels || {}); }
    _optie(k, v) { return (this._meta(k).labels || {})[v] || v; }
    _uur(k, v) { if (k === 'charger1_charger_car' && /^EV[12]$/.test(v)) return this._naamVan(v.toLowerCase()); return /nettarief_(van|tot)$|bonus_(van|tot)$/.test(k) && /^\d\d$/.test(v) ? v + ':00' : this._optie(k, v); }
    _datum(v) { return /^\d{4}-\d\d-\d\d$/.test(v || '') ? isoNaarEu(v, this._tl()) : ''; }
    _klein(s) { s = String(s || ''); return this._tl() === 'de' || /^(EV|HPVC|EMS|EEG|V[a-z]+aanderen|Flanders|Flandern|Duitsland|Germany)/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1); }
    _sensor(id) { var s = id && this._st(id); if (!s) return null; var a = s.attributes || {}, n = parseFloat(s.state), weg = s.state === 'unavailable' || s.state === 'unknown'; return { id: id, naam: String(a.friendly_name || id), v: weg ? '' : (isFinite(n) && /^-?[\d.]+$/.test(s.state) ? this._n(n, Math.min(inDec(s.state), 2)) : String(s.state)) + (a.unit_of_measurement ? ' ' + a.unit_of_measurement : '') }; }

    // ---- the controls of a setting
    _knop(d, a, tekst, soort, extra) { return '<button class="' + (soort || 'btn t') + (/^btn/.test(soort || 'btn t') && IN_TIK[d] === 'vraag' && !(d === 'actie' && /^(settings_backup|notify_test|charger_search)$/.test(a)) && !/ rd/.test(soort || '') ? ' vr' : '') + '" data-d="' + d + '" data-a="' + esc(a) + '"' + (extra || '') + '>' + tekst + '</button>'; }
    _info(id, naam) { return ' <button class="i" data-d="info" data-a="' + esc(id) + '" aria-label="' + esc(this._Lx()('Uitleg', 'Explanation', 'Erklärung') + (naam ? ': ' + naam : '')) + '">(i)</button>'; }
    _schakel(k, aan, naam, d, uit) { return '<button class="tg' + (aan ? ' on' : '') + '" role="switch" aria-checked="' + !!aan + '" aria-label="' + esc(naam) + '" data-d="' + (d || 'zet') + '" data-a="' + esc(k) + '" data-b="' + (aan ? 'false' : 'true') + '"' + (uit ? ' disabled' : '') + '></button>'; }
    _bedien(k, opt) {  // the control of one setting: switch, choice, number, sensor, date or text
      opt = opt || {}; var m = this._meta(k), v = this._w(k), naam = opt.naam || this._nm(k), self = this, soort = m.soort, uit = '', L = this._Lx(), a = m.id ? this._at(m.id) : {}, weg = this._weg(k) || this._lees1(k), dis = weg ? ' disabled' : '';
      if (opt.wie) naam = opt.wie + ', ' + naam;  // the name of the car with it, for who listens to the screen
      if (soort === 'switch' || soort === '@ja') uit = this._schakel(k, v, naam, k === 'connect_to_ems' ? 'ems' : '', weg);
      else if (soort === 'select') {
        var o = this._opties(k), kl = /_colour$/.test(k);
        uit = o.length <= 5 && !opt.lijst ? '<div class="chips" role="group" aria-label="' + esc(naam) + '">' + o.map(function (x) { return '<button class="chip' + (x === v ? ' on' : '') + '" aria-pressed="' + (x === v) + '" data-d="zet" data-a="' + k + '" data-b="' + esc(x) + '"' + dis + '>' + (kl ? '<i class="stip" style="background:' + (KLEUR[x] || '#9aa0aa') + '"></i>' : '') + esc(self._uur(k, x)) + '</button>'; }).join('') + '</div>'
          : '<select class="inp" aria-label="' + esc(naam) + '" data-c="zet" data-a="' + k + '"' + dis + '>' + (o.indexOf(v) < 0 ? '<option value="' + esc(v) + '" selected>' + esc(v ? this._uur(k, v) : L('kies', 'choose', 'wählen')) + '</option>' : '') + o.map(function (x) { return '<option value="' + esc(x) + '"' + (x === v ? ' selected' : '') + '>' + esc(self._uur(k, x)) + '</option>'; }).join('') + '</select>';
      } else if (soort === 'number') {
        var min = Number(a.min), max = Number(a.max), nu = v === null ? NaN : v, tq = this._U.typ, nf = tq && tq.c === 'getal' && tq.a === k && this._U.num === k ? tq.fout : null, eh = getalSoort(a, { L: L, ct: ctAttr(a) }).u, toon = this._getal(k, v);
        uit = '<span class="stp"><button class="s" data-d="stap" data-a="' + k + '" data-b="-1" aria-label="' + esc(naam + ' ' + L('lager', 'lower', 'niedriger')) + '"' + (weg || nu <= min ? ' disabled' : '') + '>−</button>' + (this._U.num === k ? '<input data-c="getal" data-a="' + k + '" inputmode="decimal" autocomplete="off"' + (nf ? ' class="fout" aria-invalid="true"' : '') + ' aria-label="' + esc(naam) + '" value="' + esc(tq && tq.a === k ? tq.v : this._numStart(k)) + '">' + (eh ? '<span class="eh">' + esc(eh) + '</span>' : '') : '<button class="v" data-d="typ" data-a="' + k + '" title="' + esc(L('Tik om te typen', 'Tap to type', 'Tippen zum Eingeben')) + '" aria-label="' + esc(naam + ': ' + toon) + '"' + dis + '>' + esc(toon) + '</button>') + '<button class="s" data-d="stap" data-a="' + k + '" data-b="1" aria-label="' + esc(naam + ' ' + L('hoger', 'higher', 'höher')) + '"' + (weg || nu >= max ? ' disabled' : '') + '>+</button></span>' + (nf ? getalFout(nf, L, function (wat, tekst, kl2, w) { return '<button' + (kl2 ? ' class="' + kl2 + '"' : '') + ' data-d="num' + wat + '" data-a="' + k + '"' + (w !== undefined ? ' data-b="' + w + '"' : '') + '>' + esc(tekst) + '</button>'; }) : '');
      } else if (soort === '@sensor' || soort === '@waarden' || m.pick) uit = this._kiesKnop(k, naam);
      else if (m.kind === 'datum') uit = '<input class="inp" type="date" aria-label="' + esc(naam) + '" data-c="zet" data-a="' + k + '" value="' + esc(v || '') + '"' + dis + '>';
      else uit = '<input class="inp" aria-label="' + esc(naam) + '" data-c="zet" data-a="' + k + '" maxlength="' + (a.max > 0 ? a.max : 255) + '" autocomplete="off" value="' + esc(v || '') + '"' + dis + '>';
      return '<span data-veld="' + k + '">' + uit + '</span>';
    }
    _numStart(k) { var v = this._w(k); return String(v === null ? '' : ctAttr(this._at(this._meta(k).id)) ? +(v * 100).toFixed(3) : v).replace('.', this._tl() === 'en' ? '.' : ','); }  // what stands in the field when it opens
    _lees(k, tekst) { var a = this._at(this._meta(k).id); return leesGetal(tekst, a, { L: this._Lx(), loc: this._loc(), k: k.replace(/^contract_/, ''), ct: ctAttr(a) }); }

    // ---- choosing a sensor (or a few, or the words of a charger): first what fits, then a search in everything
    _veel(k) { return this._meta(k).soort === '@waarden' || /^home_battery_(soc|power)_sensors$/.test(k); }
    _delen(k) { return String(this._w(k) || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean); }
    _kiesKnop(k, naam) {
      var self = this, L = this._Lx(), v = this._w(k), d = this._veel(k) ? this._delen(k) : v ? [v] : [], woord = this._meta(k).soort === '@waarden', tx = d.map(function (x) { return woord ? x : (self._sensor(x) || { naam: x }).naam; }).join(', '), leeg = woord ? L('kies', 'choose', 'wählen') : L('kies een sensor', 'choose a sensor', 'Sensor wählen'), mis = !woord && d.filter(function (x) { return !self._st(x); }).length;
      return '<span class="val"><button class="txt' + (tx ? '' : ' leeg') + '" data-d="kies" data-a="' + k + '" aria-expanded="' + (this._U.kies === k) + '" aria-label="' + esc(naam + ': ' + (tx || leeg)) + '"' + (this._weg(k) || this._lees1(k) ? ' disabled' : '') + '>' + esc(tx || leeg) + '</button>' +
        (woord || !d.length ? '' : '<small>' + (mis ? '<span class="warn">' + esc(L('niet gevonden in Home Assistant', 'not found in Home Assistant', 'in Home Assistant nicht gefunden')) + '</span>' : esc(L('nu ', 'now ', 'jetzt ') + d.map(function (x) { return self._sensor(x).v || L('geen waarde', 'no value', 'kein Wert'); }).join(' · '))) + '</small>') + '</span>';
    }
    _kiesOpen(k) { var U = this._U; U.kies = k || null; U.kiesq = ''; U.kiesalle = false; U.kiesn = KIES_MAX; if (k) this._zoekBron(k); }
    _zoekBron(k, opnieuw) {  // what EV-Control Pro finds itself (hesc_v4/setup/find), asked when a list opens
      var self = this, m = this._meta(k), h = this._h, klaar = function () { if (self._U.open) self._tekenPop(); }; if (!h || !h.callWS) return;
      if (m.soort === '@waarden') {
        var van = this._w('src_' + m.wie + '_' + (/eco/.test(k) ? 'charger_mode_entity' : 'ev_connected_sensor')); this._woorden = this._woorden || {}; if (!van || (this._woorden[k] && !opnieuw)) return; this._woorden[k] = { bezig: true };
        evWs(h, { type: 'hesc_v4/setup/values_seen', entity_id: van, days: 30 }).then(function (r) { var u = [].concat(r.options || [], r.seen || [], r.known_not_connected || []).map(function (x) { return typeof x === 'string' ? x : String((x || {}).value || ''); }); self._woorden[k] = { lijst: u.filter(function (x, i) { return x && u.indexOf(x) === i; }) }; klaar(); }, function () { self._woorden[k] = { lijst: [] }; klaar(); });
        return;
      }
      if (this._vind && !opnieuw) return; this._vind = this._vind || {}; this._vind.bezig = true;
      evWs(h, { type: 'hesc_v4/setup/find' }).then(function (r) { self._vind = r || {}; klaar(); }, function () { self._vind = { mis: true }; klaar(); });
    }
    _kand(k) {  // [{id, naam, v, top}] of what fits
      var self = this, m = this._meta(k), F = this._vind || {}, l;
      if (k === 'price_sensor') l = (F.prices || []).filter(function (p) { return p.sensor; }).map(function (p, i) { return { entity_id: p.sensor, name: p.name, suggested: i === 0 }; });
      else l = ((F.sources || {})[m.bron ? m.bron.key : k] || {}).candidates || [];
      var eigen = m.bron && ((F.charger_sources || {})[m.wie] || {})[m.bron.key] || [], heeft = eigen.map(function (x) { return x.entity_id; });  // what fits the make of this charger comes first; exactly one = probably that one
      if (eigen.length) l = eigen.map(function (x) { return { entity_id: x.entity_id, name: x.name, suggested: eigen.length === 1, past: eigen.length > 1 }; }).concat(l.filter(function (x) { return heeft.indexOf(x.entity_id) < 0; }).map(function (x) { return { entity_id: x.entity_id, name: x.name }; }));
      return l.map(function (x) { var s = self._sensor(x.entity_id); return { past: !!x.past, id: x.entity_id, naam: (s && s.naam) || x.name || x.entity_id, v: s ? s.v : '', top: !!x.suggested }; });
    }
    _alleSensors(k) {
      var self = this, m = this._meta(k), dom = (((this._vind || {}).sources || {})[m.bron ? m.bron.key : k] || {}).domains || ['sensor'], q = String(this._U.kiesq || '').toLowerCase().split(/\s+/).filter(Boolean);
      return Object.keys((this._h || {}).states || {}).filter(function (id) { return dom.indexOf(id.split('.')[0]) >= 0 && !(window.hescOwn && window.hescOwn(id)); }).map(function (id) { return self._sensor(id); }).filter(function (x) { return q.every(function (y) { return (x.id + ' ' + x.naam).toLowerCase().indexOf(y) >= 0; }); }).sort(function (a, b) { return a.naam.localeCompare(b.naam); });
    }
    _kiesLijst(k) {
      var self = this, L = this._Lx(), U = this._U, d = this._delen(k), veel = this._veel(k), F = this._vind || {}, lijst, vol, dk = veel ? 'lijst' : 'gekozen';
      if (this._meta(k).soort === '@waarden') {
        var W = (this._woorden || {})[k] || {}, al = d.concat(W.lijst || []).filter(function (x, i, a) { return a.indexOf(x) === i; });
        return (al.length ? '<div class="chips" role="group">' + al.map(function (x) { var aan = d.indexOf(x) >= 0; return '<button class="chip' + (aan ? ' on' : '') + '" aria-pressed="' + aan + '" data-d="waarde" data-a="' + k + '" data-b="' + esc(x) + '">' + (aan ? '✓ ' : '') + esc(x) + '</button>'; }).join('') + '</div>' : '') +
          '<div class="rij"><div class="nm"><small>' + esc(W.bezig ? L('EV-Control Pro zoekt…', 'EV-Control Pro is searching…', 'EV-Control Pro sucht…') : L('Staat het er niet bij? Typ het zelf, met een komma ertussen.', 'Not listed? Type it yourself, separated by commas.', 'Nicht dabei? Tippe es selbst ein, durch Kommas getrennt.')) + '</small></div><input class="inp" aria-label="' + esc(this._nm(k)) + '" data-c="zet" data-a="' + k + '" autocomplete="off" value="' + esc(this._w(k)) + '"></div>';
      }
      vol = U.kiesalle ? this._alleSensors(k) : this._kand(k); if (!veel) vol = vol.filter(function (x) { return d.indexOf(x.id) < 0; }); lijst = vol.slice(0, U.kiesalle ? U.kiesn || KIES_MAX : KIES_MAX);
      return (veel ? '' : d.map(function (x) { var s = self._sensor(x) || { naam: x, v: '' }; return '<div class="opt nu"><b>' + IN_IC.ok + esc(L('nu gekozen: ', 'chosen now: ', 'jetzt gewählt: ') + s.naam) + '</b><small>' + esc(x) + '</small><span>' + esc(s.v) + '</span></div>'; }).join('')) +
        (!U.kiesalle && F.bezig ? '<div class="u" role="status">' + esc(L('EV-Control Pro zoekt…', 'EV-Control Pro is searching…', 'EV-Control Pro sucht…')) + '</div>' : '') +
        lijst.map(function (x) { var aan = d.indexOf(x.id) >= 0; return '<button class="opt' + (x.top || aan ? ' top' : '') + '" data-d="' + dk + '" data-a="' + k + '" data-b="' + esc(x.id) + '"' + (veel ? ' aria-pressed="' + aan + '"' : '') + '><b>' + (aan ? IN_IC.ok : x.top && !veel ? IN_IC.ok + esc(L('Waarschijnlijk deze', 'Probably this one', 'Wahrscheinlich diese')) + ': ' : x.past ? esc(L('Past bij je laadpaal', 'Fits your charger', 'Passt zu deiner Wallbox')) + ': ' : '') + esc(x.naam) + '</b><small>' + esc(x.id) + '</small><span>' + esc(x.v ? L('nu ', 'now ', 'jetzt ') + x.v : '') + '</span></button>'; }).join('') +
        (U.kiesalle ? (vol.length > lijst.length ? this._knop('kiesmeer', k, esc(L('Toon meer (nog ' + (vol.length - lijst.length) + ')', 'Show more (' + (vol.length - lijst.length) + ' more)', 'Mehr anzeigen (noch ' + (vol.length - lijst.length) + ')')), 'btn l') : vol.length ? '' : '<div class="u" role="status">' + esc(L('Niets gevonden.', 'Nothing found.', 'Nichts gefunden.')) + '</div>')
          : (vol.length || F.bezig ? '' : '<div class="u" role="status">' + esc(L('EV-Control Pro vindt geen sensor die hier zeker past.', 'EV-Control Pro finds no sensor that surely fits here.', 'EV-Control Pro findet keinen Sensor, der hier sicher passt.')) + '</div>') + '<div class="nietbij"><span class="u">' + esc(L('Staat de juiste er niet bij?', 'Is the right one not listed?', 'Ist der richtige nicht dabei?')) + '</span>' + this._knop('zoekalle', k, esc(L('Zoek in alle sensoren', 'Search in all sensors', 'In allen Sensoren suchen')), 'btn l') + '</div>');
    }
    _kiezer(k) {
      if (this._U.kies !== k) return ''; var L = this._Lx(), z = L('Zoek in alle sensoren', 'Search in all sensors', 'In allen Sensoren suchen');
      return '<div class="kies" data-kiezer="' + k + '">' + (this._U.kiesalle ? '<input class="inp" data-q="kies" type="search" autocomplete="off" spellcheck="false" placeholder="' + esc(L('Typ om te zoeken', 'Type to search', 'Tippen zum Suchen')) + '" aria-label="' + esc(z) + '" value="' + esc(this._U.kiesq) + '">' : '') + '<div class="kies" data-lijst="kies" style="margin:0">' + this._kiesLijst(k) + '</div><div class="btns" style="margin:0">' +
        this._knop('opnieuw', k, esc(L('Opnieuw zoeken', 'Search again', 'Erneut suchen')), 'btn l') + (this._w(k) && this._meta(k).soort !== '@waarden' ? this._knop('gekozen', k, esc(L('Leegmaken', 'Clear', 'Leeren')), 'btn l vr', ' data-b=""') : '') + this._knop('kies', k, esc(L('Klaar', 'Done', 'Fertig')), 'btn l') + '</div></div>';
    }
    _veldRij(k, opt) { opt = opt || {}; return '<div class="rij"><div class="nm">' + esc((opt.voor ? opt.voor + ': ' : '') + (opt.naam || this._nm(k))) + (opt.klein ? '<small>' + esc(opt.klein) + '</small>' : '') + '</div>' + this._bedien(k, opt) + '</div>' + this._kiezer(k) + (/^contract_/.test(k) ? this._profielHint(k) : ''); }

    // ---- automatic or own value
    _belasting() { var t = ((this._c.std_land || {})[cmLand(this._h)] || {}).belasting || {}, js = Object.keys(t).sort(), nu = vandaagIso().slice(0, 4), j = t[nu] !== undefined ? nu : js[js.length - 1]; return j ? { w: t[j], jaar: j, tabel: t, jaren: js } : null; }
    _std(k) {
      if (k === 'contract_btw') { var l = (this._c.std_land || {})[cmLand(this._h)]; return l ? l.btw : (this._c.std || {})[k]; }
      if (k === 'contract_energiebelasting') { var b = this._belasting(); return b ? b.w : (this._c.std || {})[k]; }
      var s = this._c.std || {}; return s[k] !== undefined ? s[k] : s[inGen(k)];
    }
    _eigen(k) { var e = this._c.eigen || []; return !!this._meta(k).bron || e.indexOf(k) >= 0 || e.indexOf(inGen(k)) >= 0; }
    _isAuto(k) {  // still what EV-Control Pro fills in itself
      if (this._eigen(k)) return true; var v = this._w(k), a = this._std(k); if (a === undefined || this._weg(k)) return true;
      if (k === 'contract_energiebelasting') { var b = this._belasting(); if (b) return b.jaren.some(function (y) { return Math.abs((v || 0) - b.tabel[y]) < 1e-6; }); }
      return typeof a === 'number' ? v !== null && Math.abs(v - a) < 1e-6 : typeof a === 'boolean' ? v === a : (v || '') === (a || '');
    }
    _landNaam(l) { var L = this._Lx(); return { nl: L('Nederland', 'Netherlands', 'Niederlande'), be: L('België', 'Belgium', 'Belgien'), de: L('Duitsland', 'Germany', 'Deutschland'), at: L('Oostenrijk', 'Austria', 'Österreich') }[l] || String(l || '').toUpperCase(); }
    _merk(auto, tekst, id) { var L = this._Lx(); return '<small class="' + (auto ? 'auto' : 'eigen') + '">' + esc(auto ? tekst || L('automatisch', 'automatic', 'automatisch') : L('eigen waarde', 'own value', 'eigener Wert')) + (auto ? '' : ' ' + this._knop('auto', id, esc(L('weer automatisch', 'automatic again', 'wieder automatisch')), 'link')) + '</small>'; }
    _toonWaarde(k) { var v = this._w(k), m = this._meta(k), self = this; return m.soort === '@sensor' || m.pick ? this._delen(k).map(function (x) { return (self._sensor(x) || { naam: x }).naam; }).join(', ') : this._waardeTekst(k, v); }

    // ---- a row
    _regel(x, opt) {
      opt = opt || {}; var r = x.r, n = x.n || this._regelNu(r, x.w), L = this._Lx(), f = this['_v_' + r.vorm] || (r.laag === 'zelf' ? this._v_zelf : this._v_gewoon), inh = f.call(this, r, n, x) || {}; if (inh.weg) return '';
      var lees = n.velden.length && n.velden.every(function (k) { return this._lees1(k); }, this), dis = lees && inh.kop && !/data-veld/.test(inh.kop) ? ['<fieldset disabled>', '</fieldset>'] : ['', ''];
      return '<div class="f' + (r.exp ? ' exp' : '') + (this._U.hier === x.id ? ' hier' : '') + (inh.vul ? ' vul' : '') + '" data-regel="' + x.id + '"' + (r.telt_niet ? ' data-telt="nee"' : '') + '><div class="rij"><div class="nm">' + esc(r.naam) + (this._uitleg(r, x.w).length ? this._info(x.id, r.naam) : '') + (n.er ? '' : '<small class="reden">' + esc(n.reden) + '</small>') + (inh.hint || r.hint ? '<small>' + esc(inh.hint || r.hint) + '</small>' : '') + (inh.onder || '') + '</div>' + dis[0] + (inh.kop || '') + dis[1] + '</div>' + (inh.rest || '') + '</div>';
    }
    _ondr(h) { return h ? '<div class="ondr">' + h + '</div>' : ''; }
    _voor(k, w) { var i = this._wieIs(k), veel = /^ev/.test(i) ? this._autos().length > 1 : this._palen().length > 1; return i && !w && veel ? this._naamVan(i) : ''; }  // which car or charger, when the row is about both
    _v_gewoon(r, n, x) {
      var self = this, v = n.velden; if (!v.length) return {};
      if (v.length === 1 && r.velden.length === 1) return { kop: this._bedien(v[0], { naam: r.naam, wie: x.w && this._wieVan(r).length > 1 ? this._naamVan(x.w) : '' }), rest: this._kiezer(v[0]) + (/^contract_/.test(v[0]) ? this._profielHint(v[0]) : '') };
      var eerst = /^(switch|@ja)$/.test(this._meta(v[0]).soort) && !this._voor(v[0], x.w) ? v[0] : null, rest = eerst ? v.slice(1) : v;  // the switch of a row stands beside its name
      return { kop: eerst ? this._bedien(eerst, { naam: this._nm(eerst) }) : '', rest: (eerst ? this._kiezer(eerst) + (/^contract_/.test(eerst) ? this._profielHint(eerst) : '') : '') + this._ondr(rest.map(function (k) { return self._veldRij(k, { voor: self._voor(k, x.w), wie: x.w ? self._naamVan(x.w) : '' }); }).join('')) };
    }
    _v_soorten(r, n) { var self = this; return { kop: '', rest: this._ondr(n.velden.map(function (k) { return self._veldRij(k, { klein: (r.klein || {})[k] }); }).join('')) }; }  // a list of switches, each with its own name
    _v_zelf(r, n, x) {  // EV-Control Pro does this itself: the value, automatic or own, change it, and automatic again with one tap
      var self = this, L = this._Lx(), v = n.velden, a = v.every(function (k) { return self._isAuto(k); }), open = this._U.edit[x.id], een = v.length === 1, tx = x.tekst !== undefined ? x.tekst : een ? this._toonWaarde(v[0]) || L('nog niet gekozen', 'not chosen yet', 'noch nicht gewählt') : this._kortWaarde(v), lees = v.every(function (k) { return self._lees1(k); });
      return { kop: '<span class="pw">' + (tx ? '<b>' + esc(tx) + '</b>' : '') + (lees ? '' : this._knop('pas', x.id, esc(open ? L('Klaar', 'Done', 'Fertig') : L('Aanpassen', 'Change', 'Anpassen')), 'btn l', ' aria-expanded="' + !!open + '" aria-label="' + esc((open ? L('Klaar', 'Done', 'Fertig') : L('Aanpassen', 'Change', 'Anpassen')) + ': ' + r.naam) + '"')) + '</span>', onder: this._merk(a, x.au || r.au, x.id),
        rest: open && !lees ? this._ondr(v.map(function (k) { return self._veldRij(k, { naam: een ? L('Waarde', 'Value', 'Wert') : '', voor: self._voor(k, x.w), lijst: true }); }).join('')) : '' };
    }
    _kortWaarde(v) {  // a row with more than one setting: the choice that says the most, or the same setting of every car or charger
      var self = this, g = inGen(v[0]); if (v.every(function (k) { return inGen(k) === g; })) return v.map(function (k) { return self._toonWaarde(k); }).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join(' · ');
      if (v[0] === 'price_source') return v[1] ? this._toonWaarde(v[1]) || this._Lx()('nog niet gekozen', 'not chosen yet', 'noch nicht gewählt') : this._toonWaarde(v[0]);
      return v[0] === 'contract_prijs_land' ? this._landNaam(cmLand(this._h)) : '';
    }
    // ---- the contract
    _profiel() { var naam = this._w('contract_leverancier'), cm = this._cm; return naam && cm ? (cm.profielen || []).filter(function (p) { return p.naam === naam; })[0] || null : null; }
    _profielHint(k) {  // the supplier's own value, where the user chose another one
      var p = this._profiel(), id = this._meta(k).id, w = p && this._dyn() && !this._gedeeld() ? cmWaarden(p)[id] : undefined, L = this._Lx(); if (w === undefined || w === null || this._weg(k) || cmGelijk(cmSt(this._h, id), w)) return '';
      return '<div class="u eigen" data-cmbron="eigen">' + esc(L('eigen waarde (profiel: ', 'own value (profile: ', 'eigener Wert (Profil: ') + this._waardeTekst(k, w) + ')') + ' ' + this._knop('levterug', k, esc(L('Terug naar je leverancier', 'Back to your supplier', 'Zurück zu deinem Anbieter')), 'link', ' aria-label="' + esc(this._rijNaam(k) + ': ' + L('terug naar de waarde van je leverancier', 'back to the value of your supplier', 'zurück zum Wert deines Anbieters')) + '"') + '</div>';
    }
    _v_leverancier(r) {
      var L = this._Lx(), k = 'contract_leverancier', cm = this._cm || { profielen: [] }, land = cmLand(this._h), p = this._profiel(), nu = this._w(k), lijst = (cm.profielen || []).filter(function (x) { return x.land === land || x.naam === nu; }), zelf = !p && (nu || this._U.zelflev), dis = this._weg(k) || this._lees1(k) ? ' disabled' : '';
      return { kop: '<span data-veld="' + k + '"><select class="inp" aria-label="' + esc(r.naam) + '" data-c="lev"' + dis + '><option value="">' + esc(L('Geen profiel (eigen invoer)', 'No profile (own values)', 'Kein Profil (eigene Werte)')) + '</option>' + lijst.map(function (x) { return '<option value="' + esc(x.naam) + '"' + (p === x ? ' selected' : '') + '>' + esc(x.naam) + '</option>'; }).join('') + '<option value="@zelf"' + (zelf ? ' selected' : '') + '>' + esc(L('Anders: zelf typen', 'Other: type it yourself', 'Andere: selbst eingeben')) + '</option></select></span>',
        rest: zelf ? '<div class="rij"><div class="nm">' + esc(L('Naam', 'Name', 'Name')) + '</div><input class="inp" aria-label="' + esc(L('Naam van je leverancier', 'Name of your supplier', 'Name deines Anbieters')) + '" data-c="zet" data-a="' + k + '" maxlength="60" autocomplete="off" value="' + esc(nu) + '"' + dis + '></div>' : '' };
    }
    _ctSoort() { return this._dyn() ? 'dynamisch' : this._w('contract_vast_soort') === 'variabel' ? 'variabel' : 'vast'; }
    _soortNaam(x) { var L = this._Lx(); return { dynamisch: L('Dynamisch', 'Dynamic', 'Dynamisch'), variabel: L('Variabel', 'Variable', 'Variabel'), vast: L('Vast', 'Fixed', 'Fest') }[x] || x; }
    _v_soort(r) {
      var nu = this._ctSoort(), self = this, dis = this._weg('contract_contract_soort') || this._lees1('contract_contract_soort') ? ' disabled' : '';
      return { kop: '<span data-veld="contract_contract_soort,contract_vast_soort"><span class="chips" role="group" aria-label="' + esc(r.naam) + '">' + ['dynamisch', 'variabel', 'vast'].map(function (x) { return '<button class="chip' + (x === nu ? ' on' : '') + '" aria-pressed="' + (x === nu) + '" data-d="csoort" data-a="" data-b="' + x + '"' + dis + '>' + esc(self._soortNaam(x)) + '</button>'; }).join('') + '</span></span>' };
    }
    _v_belasting(r, n, x) {
      var L = this._Lx(), b = this._belasting(), self = this, f = 1 + (this._w('contract_btw') || 0) / 100, ct = function (v) { return self._n(v * f * 100, 2) + ' ct'; }; if (b) { var na = b.jaren.filter(function (y) { return y > b.jaar; })[0]; x.au = b.jaar + ': ' + ct(b.w) + (na ? ' · ' + L('vanaf 1 januari ', 'from 1 January ', 'ab 1. Januar ') + na + ': ' + ct(b.tabel[na]) : '') + L(', met btw', ', with VAT', ', mit MwSt.'); }
      var u = this._v_zelf(r, n, x); u.hint = L('Het bedrag hier is zonder btw.', 'The amount here is without VAT.', 'Der Betrag hier ist ohne MwSt.'); return u;
    }
    _belVraag() {  // does the price source already hold the energy tax? Only when EV-Control Pro does not know it for sure
      var L = this._Lx(); if (this._at(CONTRACT).belasting_vraag !== true || !this._dyn() || this._gedeeld()) return '';
      return '<div class="let" data-belvraag="1"><b>' + esc(L('Zit de energiebelasting al in de prijs van je prijsbron?', 'Does the price from your price source already include the energy tax?', 'Ist die Energiesteuer im Preis deiner Preisquelle schon enthalten?')) + '</b><div class="u">' + esc(L('EV-Control Pro telt de belasting nu bij de prijs op. Kies Ja als je bron de prijs geeft die je echt betaalt, met alles erin. Kies Nee als het de beursprijs is.', 'EV-Control Pro now adds the tax to the price. Choose Yes if your source gives the price you really pay, with everything included. Choose No if it is the market price.', 'EV-Control Pro rechnet die Steuer jetzt zum Preis dazu. Wähle Ja, wenn deine Quelle den Preis liefert, den du wirklich zahlst, mit allem darin. Wähle Nein, wenn es der Börsenpreis ist.')) + '</div><div class="btns">' + this._knop('belja', '', esc(L('Ja, alles zit erin', 'Yes, everything is included', 'Ja, alles ist enthalten')), 'btn t') + this._knop('belnee', '', esc(L('Nee', 'No', 'Nein')), 'btn t') + '</div></div>';
    }
    _zin(kop, tekst, goed) { return '<div class="zin"><b' + (goed ? ' class="ok goed"' : '') + '>' + (goed ? IN_IC.ok : '') + esc(kop) + '</b>' + (tekst || []).filter(Boolean).map(function (x) { return '<div class="u">' + esc(x) + '</div>'; }).join('') + '</div>'; }
    _prijsNu() { var s = this._st('sensor.hesc_v4_prices'), a = (s || {}).attributes || {}, n = s ? parseFloat(s.state) : NaN; return isFinite(n) && (a.currency || 'EUR') === 'EUR' && a.all_in ? n : null; }
    _ctBoven() {  // on top of the contract: what EV-Control Pro knows, and what the user pays now
      var L = this._Lx(), self = this, p = this._profiel(), pr = this._prijsNu(), nu = pr === null ? '' : L('Je betaalt nu ', 'You pay now ', 'Du zahlst jetzt ') + this._n(pr * 100, 1) + ' ct ' + L('per kWh', 'per kWh', 'pro kWh') + '.', fb = 1 + (this._w('contract_btw') || 0) / 100, ct = function (v) { return self._n(v * fb * 100, 2, 1) + ' ct'; };
      if (this._gedeeld()) return this._zin(L('Van Batterijplan Pro', 'From Batterijplan Pro', 'Von Batterijplan Pro'), [L('Beide apps staan op "Aansluiten op EMS". Je contract vul je maar één keer in.', 'Both apps are on "Connect to EMS". You fill in your contract only once.', 'Beide Apps stehen auf "Mit EMS verbinden". Deinen Vertrag trägst du nur einmal ein.'), L('Wijzigen doe je in Batterijplan Pro, bij Contract en prijzen.', 'You change it in Batterijplan Pro, at Contract and prices.', 'Ändern kannst du ihn in Batterijplan Pro, bei Vertrag und Preise.'), nu], true);
      if (!this._dyn()) return this._zin(nu ? nu.slice(0, -1) : L('Vul je prijs per kWh in.', 'Fill in your price per kWh.', 'Trage deinen Preis pro kWh ein.'), [this._w('contract_tarief') === 'dubbel' ? L('De app laadt in de daluren.', 'The app charges in the off-peak hours.', 'Die App lädt in den Niedertarifstunden.') : L('De prijs is altijd gelijk. De app zorgt vooral dat je auto op tijd klaar is.', 'The price is always the same. The app mainly makes sure that your car is ready in time.', 'Der Preis ist immer gleich. Die App sorgt vor allem dafür, dass dein Auto rechtzeitig fertig ist.')]);
      var allin = this._w('contract_prijs_basis') === 'all-in', op = this._w('contract_opslag'), eb = this._w('contract_energiebelasting'), bl = this._belasting(), na = bl && bl.jaren.filter(function (y) { return y > bl.jaar; })[0], dag = p && Object.keys(p.vanaf || {}).filter(function (v) { return v > vandaagIso(); }).sort()[0];
      var opbouw = allin ? L('Je prijsbron geeft de prijs met alles erin.', 'Your price source gives the price with everything included.', 'Deine Preisquelle liefert den Preis mit allem darin.') : L('Beursprijs + ', 'Market price + ', 'Börsenpreis + ') + ct(op || 0) + L(' inkoopvergoeding + ', ' purchase fee + ', ' Einkaufsaufschlag + ') + ct(eb || 0) + L(' energiebelasting, met btw.', ' energy tax, with VAT.', ' Energiesteuer, mit MwSt.');
      var straks = na && !allin && this._isAuto('contract_energiebelasting') && Math.abs(bl.tabel[na] - bl.w) > 1e-6 ? L('Vanaf 1 januari ', 'From 1 January ', 'Ab 1. Januar ') + na + L(' wordt de energiebelasting ', ' the energy tax becomes ', ' beträgt die Energiesteuer ') + ct(bl.tabel[na]) + '. ' + L('Laden van het net wordt dus ', 'Charging from the grid therefore becomes ', 'Laden aus dem Netz wird also ') + ct(Math.abs(bl.tabel[na] - bl.w)) + L(' per kWh ', ' per kWh ', ' pro kWh ') + (bl.tabel[na] < bl.w ? L('goedkoper', 'cheaper', 'günstiger') : L('duurder', 'more expensive', 'teurer')) + L('. Dat gaat vanzelf.', '. That goes by itself.', '. Das geht von selbst.') : '';
      if (dag) straks = (straks ? straks + ' ' : '') + L('Vanaf ', 'From ', 'Ab ') + this._datum(dag) + L(' gelden ook nieuwe regels van ', ' new rules of ', ' gelten auch neue Regeln von ') + p.naam + L('.', ' count too.', '.');
      return p ? this._zin(L('EV-Control Pro kent dit contract. Je hoeft niets in te vullen.', 'EV-Control Pro knows this contract. You do not have to fill in anything.', 'EV-Control Pro kennt diesen Vertrag. Du musst nichts eintragen.'), [nu, opbouw, straks], true)
        : this._zin(L('Kijk de regels hieronder na.', 'Check the rows below.', 'Prüfe die Zeilen unten.'), [L('EV-Control Pro kent van deze leverancier niet alles zeker. Vergelijk met je contract.', 'EV-Control Pro does not know everything about this supplier for sure. Compare it with your contract.', 'EV-Control Pro kennt von diesem Anbieter nicht alles sicher. Vergleiche es mit deinem Vertrag.'), nu, opbouw]);
    }
    // the prices of today and tomorrow and what EV-Control Pro expects after that (24-12-2026, back from the old page Laadplan). Only when there are expected prices
    _prijsRijen() {  // {rij: [{t, e, ct, fc}], tot: end of the last known price}, or null when nothing is expected
      var a = this._at('sensor.hesc_v4_prices'), f = this._at(FC), nu = Date.now(), maak = function (fc) { return function (p) { return { t: Date.parse(p.start), e: Date.parse(p.end), ct: Number(p.value) * 100, fc: fc }; }; }, heel = function (p) { return p.e > p.t && isFinite(p.ct); }, l = function (x) { return Array.isArray(x) ? x : []; }, vol = function (x, y) { return l(x).length ? x : l(y); };
      var rij = vol(a.allin_today, a.raw_today).concat(vol(a.allin_tomorrow, a.raw_tomorrow)).map(maak(false)).filter(heel), tot = rij.reduce(function (m, p) { return Math.max(m, p.e); }, 0), fc = vol(f.forecast_allin, f.forecast).map(maak(true)).filter(heel).filter(function (p) { return p.t >= tot && p.e > nu; });
      return rij.length && fc.length ? { rij: rij.concat(fc).sort(function (x, y) { return x.t - y.t; }), tot: tot } : null;
    }
    _prijsWat() {  // what goes with a quarter: planned charging from the grid (whose), enough sun to start, a cheap moment. The same rules as the main screen and the old chart
      var self = this, a = this._at(SETUP), H = this._h.states, plan = {}, zon = [], kans = (this._st('switch.hesc_v4_charge_plan_take_cheap_chances') || {}).state === 'on' ? parseFloat((this._st('number.hesc_v4_charge_plan_opportunity_price') || {}).state) * 100 : NaN, start = parseFloat((this._st('number.hesc_v4_charger1_forecast_power_to_start') || {}).state) / 1000 || 2;
      this._autos().forEach(function (e) { var p = {}; try { p = JSON.parse(self._at('sensor.hesc_v4_' + e + '_charge_plan').plan || '{}') || {}; } catch (x) { /* no plan yet */ } if (p.active) (p.planned || []).forEach(function (x) { var t = Date.parse(x); (plan[t] = plan[t] || []).push(self._naamVan(e)); }); });
      if (this._wanneer('zon')) [a.hesc_solar_today_sensor, a.hesc_solar_tomorrow_sensor].forEach(function (id) { (((id && H[id] || {}).attributes || {}).detailedForecast || []).forEach(function (x) { var t = Date.parse(x.period_start), kw = parseFloat(x[a.hesc_forecast_attribute || 'pv_estimate'] !== undefined ? x[a.hesc_forecast_attribute || 'pv_estimate'] : x.pv_estimate); if (kw >= start) zon.push([t, t + 18e5]); }); });
      return { plan: plan, zon: zon, isZon: function (t) { return zon.some(function (z) { return t >= z[0] && t < z[1]; }); }, isKans: function (p) { return !p.fc && p.ct <= kans && !this.isZon(p.t); }, laadt: function (p) { var uit = []; for (var t = Math.floor(p.t / 9e5) * 9e5; t < p.e; t += 9e5) (plan[t] || []).forEach(function (n) { if (uit.indexOf(n) < 0) uit.push(n); }); return uit; } };
    }
    _prijsTijd(t, dag) { var d = new Date(t), loc = this._loc(), u = d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit', hour12: false }).replace(/^24/, '00'); return dag === false ? u : d.toLocaleDateString(loc, { weekday: 'short' }).replace('.', '') + ' ' + u; }
    _prijsLees(t) {  // the line under the chart: the quarter that is pointed at, else the lowest expected price
      var L = this._Lx(), D = this._prijsRijen(), mi = this._at('sensor.hesc_v4_prices').minor || 'ct', self = this, eh = function (p) { return self._n(p.ct, 1, 1) + ' ' + mi; }; if (!D) return '';
      var p = t ? D.rij.filter(function (x) { return x.t <= t && x.e > t; })[0] : null; if (!p) { p = D.rij.filter(function (x) { return x.fc; }).reduce(function (a, x) { return x.ct < a.ct ? x : a; }); return L('Laagste verwachte prijs: ', 'Lowest expected price: ', 'Niedrigster erwarteter Preis: ') + this._prijsTijd(p.t) + ', ' + eh(p); }
      var W = this._prijsWat(), wie = W.laadt(p), uit = [this._prijsTijd(p.t) + ' – ' + this._prijsTijd(p.e, false) + ': ' + eh(p) + ', ' + (p.fc ? L('verwacht', 'expected', 'erwartet') : L('bekend', 'known', 'bekannt'))];
      if (wie.length) uit.push(L('laden van het net', 'charging from the grid', 'Laden aus dem Netz') + (this._autos().length > 1 ? ' (' + wie.join(', ') + ')' : '')); if (W.isZon(p.t)) uit.push(L('zon genoeg', 'enough sun', 'genug Sonne')); if (W.isKans(p)) uit.push(L('goedkope kans', 'cheap moment', 'günstiger Moment')); return uit.join(' · ');
    }
    _prijsWijs(svg, x) {  // point at a quarter (x on the screen), or null: nothing
      var d = svg.dataset, b = svg.getBoundingClientRect(), vx = x === null ? -1 : (x - b.left) / (b.width || 1) * +d.w, op = vx >= +d.l && vx <= +d.r, t = op ? +d.t0 + (vx - d.l) / (d.r - d.l) * (d.t1 - d.t0) : null, lijn = svg.querySelector('[data-wijzer]'), tx = svg.parentNode.querySelector('.lees');
      this._U.prijs = t; lijn.setAttribute('visibility', op ? 'visible' : 'hidden'); if (op) { lijn.setAttribute('x1', vx); lijn.setAttribute('x2', vx); } tx.textContent = this._prijsLees(t);
    }
    _v_prijsgrafiek() {
      var L = this._Lx(), D = this._dyn() ? this._prijsRijen() : null; if (!D) return { weg: true }; var self = this, P = this._at('sensor.hesc_v4_prices'), F = this._at(FC), W = this._prijsWat(), mi = P.minor || 'ct', nu = Date.now(), breed = Math.max(260, Math.min(640, window.innerWidth || 640) - 40), w = breed, l = 34, r = w - 4, T = 20, B = 140;
      var t0 = new Date(D.rij[0].t).setHours(0, 0, 0, 0), t1 = D.rij[D.rij.length - 1].e, cts = D.rij.map(function (p) { return p.ct; }), hi = Math.max.apply(null, cts.concat([10])), lo = Math.min.apply(null, cts.concat([0])), X = function (t) { return +(l + (t - t0) / (t1 - t0) * (r - l)).toFixed(1); }, Y = function (c) { return +(B - (c - lo) / (hi - lo) * (B - T)).toFixed(1); };
      var pad = function (fc) { var uit = '', vorig = null; D.rij.forEach(function (p) { if (p.fc !== fc) return; uit += (vorig === p.t ? 'L' : 'M') + X(p.t) + ' ' + Y(p.ct) + 'L' + X(p.e) + ' ' + Y(p.ct); vorig = p.e; }); return uit; }, reeks = function (xs) { return xs.reduce(function (uit, x) { var l = uit[uit.length - 1]; if (l && x[0] <= l[1]) l[1] = Math.max(l[1], x[1]); else uit.push([x[0], x[1]]); return uit; }, []); }, blok = function (a, b, y, h, kl, naam) { return '<rect data-blok="' + naam + '" x="' + X(a) + '" y="' + y + '" width="' + Math.max(0.8, X(b) - X(a)).toFixed(1) + '" height="' + h + '" fill="' + kl + '"/>'; };
      var laadt = D.rij.filter(function (p) { return W.laadt(p).length; }), zon = W.zon.filter(function (z) { return z[1] > t0 && z[0] < t1; }), kans = D.rij.filter(function (p) { return W.isKans(p); }), y = B + 5, rijen = '';
      if (laadt.length) { rijen += reeks(laadt.map(function (p) { return [p.t, p.e]; })).map(function (z) { return blok(z[0], z[1], y, 7, '#4a7dff', 'laadt'); }).join(''); y += 10; }
      if (zon.length || kans.length) { rijen += reeks(zon).map(function (z) { return blok(Math.max(z[0], t0), Math.min(z[1], t1), y, 7, '#f5c542', 'zon'); }).join('') + reeks(kans.map(function (p) { return [p.t, p.e]; })).map(function (z) { return blok(z[0], z[1], y, 7, '#b388ff', 'kans'); }).join(''); y += 10; }
      var dagen = '', H = y + 28, xt = X(D.tot), d = new Date(t0); for (var i = 0; +d < t1 && i < 5; i++) {
        var a = +d, z = new Date(a); z.setDate(z.getDate() + 1); var b = Math.min(+z, t1), nm = i === 0 ? L('vandaag', 'today', 'heute') : i === 1 ? L('morgen', 'tomorrow', 'morgen') : z && d.toLocaleDateString(this._loc(), { weekday: 'short' }).replace('.', '') + ' ' + d.getDate();
        if (i) dagen += '<line x1="' + X(a) + '" x2="' + X(a) + '" y1="' + T + '" y2="' + (H - 14) + '" stroke="var(--evc-lijn,var(--divider-color,#555))"/>'; [6, 12, 18].forEach(function (u) { var q = new Date(a).setHours(u, 0, 0, 0); if (q < t1) dagen += '<text x="' + X(q) + '" y="' + (H - 16) + '" text-anchor="middle">' + ('0' + u).slice(-2) + '</text>'; });
        if (X(b) - X(a) > 40) dagen += '<text x="' + (X(a) + X(b)) / 2 + '" y="' + (H - 3) + '" text-anchor="middle">' + esc(nm) + '</text>'; d = z;
      }
      var tot = this._prijsTijd(D.tot), n = Number(F.basis_days) || 0, lees = this._prijsLees(this._U.prijs), wx = this._U.prijs ? X(this._U.prijs) : 0, uitleg = L('Bekend tot ', 'Known until ', 'Bekannt bis ') + tot + L('. Daarna is het een verwachting', '. After that it is an estimate', '. Danach ist es eine Schätzung') + (n ? L(' op basis van de prijzen van ' + n + (n === 1 ? ' eerdere dag' : ' eerdere dagen') + '.', ' based on the prices of ' + n + (n === 1 ? ' earlier day' : ' earlier days') + '.', ' anhand der Preise von ' + n + (n === 1 ? ' früheren Tag' : ' früheren Tagen') + '.') : '.');
      var leg = function (kl, tx, st) { return '<span class="u"><i' + (kl ? ' style="background:' + kl + '"' : ' class="ln' + (st ? ' st' : '') + '"') + '></i>' + esc(tx) + '</span>'; }, prijs = P.all_in === false ? L('kale prijs', 'bare price', 'reiner Preis') : L('prijs', 'price', 'Preis'), gr = 'var(--evc-gedempt,var(--secondary-text-color,#9b9b9b))';
      return { onder: '<small>' + esc(uitleg) + '</small>', rest: '<div class="pg" data-prijzen="1"><svg viewBox="0 0 ' + w + ' ' + H + '" role="img" aria-label="' + esc(uitleg + ' ' + this._prijsLees(null)) + '" data-prijsgrafiek="1" data-w="' + w + '" data-l="' + l + '" data-r="' + r + '" data-t0="' + t0 + '" data-t1="' + t1 + '">' +
        '<rect data-vak="verwacht" x="' + xt + '" y="' + T + '" width="' + (r - xt).toFixed(1) + '" height="' + (B - T) + '" fill="rgba(148,163,184,.14)"/>' + dagen + '<line x1="' + l + '" x2="' + r + '" y1="' + Y(0) + '" y2="' + Y(0) + '" stroke="var(--evc-lijn,var(--divider-color,#555))"/><text x="' + (l - 5) + '" y="' + (T + 4) + '" text-anchor="end">' + Math.round(hi) + ' ' + esc(mi) + '</text><text x="' + (l - 5) + '" y="' + (Y(0) + 4) + '" text-anchor="end">0</text>' +
        '<path data-lijn="bekend" d="' + pad(false) + '" fill="none" stroke="' + gr + '" stroke-width="2"/><path data-lijn="verwacht" d="' + pad(true) + '" fill="none" stroke="' + gr + '" stroke-width="2" stroke-dasharray="4 3"/>' + rijen +
        '<line x1="' + xt + '" x2="' + xt + '" y1="' + (T - 14) + '" y2="' + B + '" stroke="' + gr + '" stroke-dasharray="2 3"/><text x="' + (xt - 5) + '" y="' + (T - 6) + '" text-anchor="end">' + esc(L('bekend', 'known', 'bekannt')) + '</text><text x="' + (xt + 5) + '" y="' + (T - 6) + '">' + esc(L('verwacht', 'expected', 'erwartet')) + '</text>' +
        (nu > t0 && nu < t1 ? '<line data-nu="1" x1="' + X(nu) + '" x2="' + X(nu) + '" y1="' + T + '" y2="' + (y - 3) + '" stroke="#03a9f4" stroke-width="2"/>' + (Math.abs(X(nu) - xt) < 70 ? '' : '<text x="' + X(nu) + '" y="' + (T - 6) + '" text-anchor="middle">' + esc(L('nu', 'now', 'jetzt')) + '</text>') : '') + '<line data-wijzer="1" x1="' + wx + '" x2="' + wx + '" y1="' + T + '" y2="' + (y - 3) + '" stroke="var(--primary-text-color)" stroke-opacity=".6" visibility="' + (wx ? 'visible' : 'hidden') + '"/></svg>' +
        '<div class="lees">' + esc(lees) + '</div><div class="leg">' + leg('', prijs + ' ' + L('bekend', 'known', 'bekannt')) + leg('', prijs + ' ' + L('verwacht', 'expected', 'erwartet'), true) + (laadt.length ? leg('#4a7dff', L('laden van het net', 'charging from the grid', 'Laden aus dem Netz')) : '') + (zon.length ? leg('#f5c542', L('zon genoeg', 'enough sun', 'genug Sonne')) : '') + (kans.length ? leg('#b388ff', L('goedkope kans', 'cheap moment', 'günstiger Moment')) : '') + '</div></div>' };
    }
    // ---- meter and solar
    _v_voorspelling(r, n, x) {
      var L = this._Lx(), s = this._st('sensor.hesc_v4_solar_forecast_source'), b = s && !/^(unknown|unavailable|none|)$/i.test(s.state) ? s.state : '', open = this._U.edit[x.id], self = this, leeg = !this._w('src_solar_today_sensor') && !this._w('src_forecast_now_sensor'), t = this._sensor(this._w('src_solar_tomorrow_sensor'));
      var bn = /solcast/i.test(b) ? 'Solcast' : /open.?meteo/i.test(b) ? 'Open-Meteo' : /forecast.?solar/i.test(b) ? 'Forecast.Solar' : '';
      return { kop: '<span class="pw"><b' + (leeg ? ' class="warn"' : '') + '>' + esc(leeg ? L('nog niet gekozen', 'not chosen yet', 'noch nicht gewählt') : bn || L('gekozen', 'chosen', 'gewählt')) + '</b>' + this._knop('pas', x.id, esc(open ? L('Klaar', 'Done', 'Fertig') : L('Aanpassen', 'Change', 'Anpassen')), 'btn l', ' aria-expanded="' + !!open + '" aria-label="' + esc(L('Aanpassen: ', 'Change: ', 'Anpassen: ') + r.naam) + '"') + '</span>', onder: t && t.v ? '<small>' + esc(L('morgen ', 'tomorrow ', 'morgen ') + t.v) + '</small>' : '', rest: open ? this._ondr(n.velden.map(function (k) { return self._veldRij(k); }).join('')) : '' };
    }
    _v_fasen(r, n, x) {
      var L = this._Lx(), self = this, vol = n.velden.filter(function (k) { return self._w(k); }).length, set = (this._vind || {}).phase_set || {}, ks = n.velden.map(function (k) { return self._meta(k).bron.key; }), kan = !vol && ks.every(function (q) { return set[q]; }); if (!this._vind) this._zoekBron(n.velden[0]);
      x.tekst = vol === 3 ? L('drie sensoren', 'three sensors', 'drei Sensoren') : ''; x.au = vol === 3 ? r.au : L('nog niet ingevuld', 'not filled in yet', 'noch nicht ausgefüllt'); var u = this._v_zelf(r, n, x);
      if (kan) u.rest = '<div class="let"><div>' + esc(L('Gevonden bij je slimme meter: ', 'Found at your smart meter: ', 'Bei deinem Stromzähler gefunden: ') + ks.map(function (q) { return (self._sensor(set[q]) || { naam: set[q] }).naam; }).join(', ')) + '</div><div class="btns">' + this._knop('fasenja', '', esc(L('Overnemen', 'Use these', 'Übernehmen')), 'btn t') + '</div></div>' + (u.rest || '');
      var ov = window.HescFasen ? window.HescFasen(this._h, 'sensor.hesc_v4_phase_advice') : ''; if (ov) u.rest = '<div data-fasen="1">' + ov + '</div>' + (u.rest || '');  // the phase overview: how the sun is spread over the phases (24-12-2026)
      return u;
    }
    // ---- control
    _v_stuur(r) {
      var L = this._Lx(), sch = this._w('shadow_mode'), dis = this._weg('shadow_mode') ? ' disabled' : '';
      return { kop: '<span data-veld="shadow_mode"><span class="chips" role="group" aria-label="' + esc(r.naam) + '">' + [[false, L('Sturen', 'Control', 'Steuern')], [true, L('Schaduw', 'Shadow', 'Schatten')]].map(function (x) { return '<button class="chip' + (x[0] === sch ? ' on' : '') + '" aria-pressed="' + (x[0] === sch) + '" data-d="stuur" data-a="" data-b="' + x[0] + '"' + dis + '>' + esc(x[1]) + '</button>'; }).join('') + '</span></span>' };
    }
    _v_drempels(r, n, x) {
      var L = this._Lx(), se = this._w('seasonal_threshold'), le = this._w('advice_auto'), self = this; x.tekst = this._palen().map(function (p) { return self._getal(p + '_p_start', self._w(p + '_p_start')); }).join(' · ');
      x.au = [se ? L('Volgt het seizoen', 'Follows the season', 'Folgt der Jahreszeit') : '', le ? L('leert zelf', 'learns by itself', 'lernt selbst') : ''].filter(Boolean).join(', ') || L('vaste waarden', 'fixed values', 'feste Werte'); var u = this._v_zelf(r, n, x); u.rest = this._advies() + (u.rest || ''); return u;
    }
    _advies() {  // what EV-Control Pro learned from the charging sessions: the advice, the advised start threshold and when the advice was updated (24-12-2026)
      var L = this._Lx(), self = this, A = 'sensor.hesc_v4_advised_start_threshold', a = this._at(A), W = function (w) { return self._n(w, 0) + ' W'; }, leeg = function (s) { return !s || /^(unknown|unavailable|)$/.test(s.state); };
      var rij = function (id, naam, vet, klein) { return leeg(self._st('sensor.hesc_v4_' + id)) ? '' : '<div class="rij" data-lees="' + id + '"><div class="nm">' + esc(naam) + klein.filter(Boolean).map(function (k) { return '<small>' + esc(k) + '</small>'; }).join('') + '</div>' + (vet ? '<span class="pw"><b>' + esc(vet) + '</b></span>' : '') + '</div>'; };
      var s = this._st('sensor.hesc_v4_advice'), d = [], dag = function (iso) { var t = new Date(iso); return isNaN(t) ? '' : self._datum(t.getFullYear() + '-' + ('0' + (t.getMonth() + 1)).slice(-2) + '-' + ('0' + t.getDate()).slice(-2)); };
      if (this._w('use_hpvc') && isFinite(a.days) && a.days !== null) {  // the start threshold only decides something with HPVC, so only then there is something to tell about it
        var zon = a.method === 'sun_share', m = (zon ? a.sun_sessions : a.good_sessions) || 0, nog = !a.advised_start; if (a.advised_hold) d.push(L('Doorladen tot ', 'Keep charging down to ', 'Weiterladen bis ') + W(a.advised_hold));
        d.push(L('Gebaseerd op ', 'Based on ', 'Basiert auf ') + m + L(m === 1 ? ' laadbeurt op ' : ' laadbeurten op ', m === 1 ? ' charging session on ' : ' charging sessions on ', m === 1 ? ' Ladevorgang an ' : ' Ladevorgängen an ') + a.days + L(a.days === 1 ? ' dag' : ' dagen', a.days === 1 ? ' day' : ' days', a.days === 1 ? ' Tag' : ' Tagen') + (nog && a.need_sessions ? L(', nodig: ', ', needed: ', ', nötig: ') + a.need_sessions + L(' op ', ' on ', ' an ') + a.need_days + L(' dagen', ' days', ' Tagen') : ''));
        if (zon && a.sun_share_below !== null && a.sun_share_below !== undefined) d.push(L('Zonaandeel ', 'Solar share ', 'Solaranteil ') + a.sun_share_above + L(' % vanaf het advies, ', ' % from the advice up, ', ' % ab der Empfehlung, ') + a.sun_share_below + L(' % eronder (doel ', ' % below it (goal ', ' % darunter (Ziel ') + a.sun_target + ' %)');
        else if (a.lowest_good_forecast) d.push(L('Zonverwachting bij het begin: ', 'Solar forecast at the start: ', 'Solarprognose beim Beginn: ') + W(a.lowest_good_forecast) + ' – ' + W(a.median_good_forecast));
        if (a.last_change) d.push(L('Laatst aangepast: ', 'Last changed: ', 'Zuletzt angepasst: ') + (a.last_change === 'today' ? L('vandaag', 'today', 'heute') : this._engDag(String(a.last_change))));
        if (a.next_step_from && dag(a.next_step_from)) d.push(L('Volgende stap vanaf ', 'Next step from ', 'Nächster Schritt ab ') + dag(a.next_step_from));
      }
      return this._ondr(rij('advice', L('Advies', 'Advice', 'Empfehlung'), '', [s && (s.attributes || {})[this._tl()] || (s || {}).state]) + rij('advised_start_threshold', L('Geadviseerde startdrempel', 'Advised start threshold', 'Empfohlene Startschwelle'), a.advised_start ? W(a.advised_start) : L('nog geen', 'none yet', 'noch keine'), d) + rij('advice_updated', L('Advies bijgewerkt', 'Advice updated', 'Empfehlung aktualisiert'), (this._st('sensor.hesc_v4_advice_updated') || {}).state, []));
    }
    _engDag(tx) {  // "Mon 22 Dec: 2,000 W → 1,900 W", as the app keeps it, in the language of the screen
      var t = this._tl(), EN = 'Mon Tue Wed Thu Fri Sat Sun Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '), M = { nl: 'ma di wo do vr za zo jan feb mrt apr mei jun jul aug sep okt nov dec', de: 'Mo Di Mi Do Fr Sa So Jan Feb Mär Apr Mai Jun Jul Aug Sep Okt Nov Dez' }[t];
      return M ? tx.replace(/\b[A-Z][a-z]{2}\b/g, function (w) { var i = EN.indexOf(w); return i < 0 ? w : M.split(' ')[i]; }).replace(/(\d),(\d{3})/g, '$1.$2') : tx;
    }
    // ---- cars and chargers
    _v_erbij() {
      var L = this._Lx(), a = this._autos().length, p = this._palen().length;
      return { rest: '<div class="btns">' + (a < 2 ? this._knop('erbij', 'car', '+ ' + esc(L('Auto toevoegen', 'Add a car', 'Auto hinzufügen')), 'btn l') : p < 2 ? this._knop('erbij', 'charger', '+ ' + esc(L('Laadpaal toevoegen', 'Add a charger', 'Wallbox hinzufügen')), 'btn l') : '') + '</div>',
        hint: a > 1 ? L('EV-Control Pro stuurt hoogstens twee auto\'s en twee laadpalen.', 'EV-Control Pro controls at most two cars and two chargers.', 'EV-Control Pro steuert höchstens zwei Autos und zwei Wallboxen.') : L('Een tweede auto kan dezelfde laadpaal gebruiken of een eigen laadpaal krijgen.', 'A second car can use the same charger or get its own charger.', 'Ein zweites Auto kann dieselbe Wallbox nutzen oder eine eigene bekommen.') };
    }
    _paalMist(p) {  // what EV-Control Pro needs of this charger and does not have: [key, name]
      var L = this._Lx(), self = this, k = function (q) { return 'src_' + p + '_' + q; }, uit = [];
      if (!this._w(k('ev_connected_sensor'))) uit.push([k('ev_connected_sensor'), L('Aangesloten', 'Plugged in', 'Angeschlossen')]); if (!this._w(k('ev_power_sensor'))) uit.push([k('ev_power_sensor'), L('Laadvermogen', 'Charging power', 'Ladeleistung')]);
      if (!this._w(k('charger_mode_entity')) && !this._w(k('charger_start_stop_entity'))) uit.push([k('charger_mode_entity'), L('Stand of start en stop', 'Mode or start and stop', 'Modus oder Start und Stopp')]);
      ['ev_connected_sensor', 'ev_power_sensor', 'charger_mode_entity', 'charger_start_stop_entity'].forEach(function (q) { var v = self._w(k(q)); if (v && !self._st(v)) uit.push([k(q), self._nm(k(q))]); }); return this._weg(k('ev_connected_sensor')) ? [] : uit;
    }
    _v_paal(r, n, x) {
      var L = this._Lx(), self = this, mis = this._paalMist(x.w), open = this._U.edit[x.id] || mis.length && this._U.edit[x.id] === undefined && false, heb = n.velden.filter(function (k) { return self._w(k); }).map(function (k) { return self._klein(self._nm(k)); });
      return { vul: mis.length > 0, onder: mis.length ? '<small class="warn">' + esc(mis.map(function (m) { return m[1]; }).join(', ') + L(' niet gevonden', ' not found', ' nicht gefunden')) + '</small>' : '<small class="auto">' + esc(L('Alles gevonden: ', 'Everything found: ', 'Alles gefunden: ') + heb.join(', ')) + '</small>',
        kop: this._knop('pas', x.id, esc(open ? L('Klaar', 'Done', 'Fertig') : mis.length ? L('Vul in ›', 'Fill in ›', 'Ausfüllen ›') : L('Aanpassen', 'Change', 'Anpassen')), mis.length && !open ? 'btn t vr' : 'btn l', ' aria-expanded="' + !!open + '" aria-label="' + esc((mis.length ? L('Vul in: ', 'Fill in: ', 'Ausfüllen: ') : L('Aanpassen: ', 'Change: ', 'Anpassen: ')) + r.naam) + '"'), rest: open ? this._ondr(n.velden.map(function (k) { return self._veldRij(k); }).join('')) : '' };
    }
    _v_kw(r, n, x) { var L = this._Lx(), le = this._w(x.w + '_plan_charge_kw_learn'); x.tekst = this._getal(x.w + '_plan_charge_kw', this._w(x.w + '_plan_charge_kw')); x.au = le ? L('Leert uit je laadbeurten', 'Learns from your charging sessions', 'Lernt aus deinen Ladevorgängen') : L('Zelf ingevuld', 'Filled in yourself', 'Selbst eingetragen'); return this._v_zelf(r, n, x); }
    _v_zoekpaal() { var L = this._Lx(); return { kop: this._knop('actie', 'charger_search', esc(L('Zoek opnieuw', 'Search again', 'Erneut suchen')), 'btn l', this._weg('charger_search') ? ' disabled' : ''), hint: L('EV-Control Pro vult alleen in wat nog leeg is.', 'EV-Control Pro only fills in what is still empty.', 'EV-Control Pro füllt nur aus, was noch leer ist.') }; }
    // ---- notifications
    _telefoons(ev) { var self = this, d = this._delen(ev + '_notify_services'), l = (this._at('sensor.hesc_v4_notification_phones').phones || []).map(function (p) { return { naam: String(p.name), dienst: p.service, aan: d.indexOf(p.service) >= 0 }; }); d.forEach(function (x) { if (/^notify\.mobile_app_/.test(x) && !l.some(function (p) { return p.dienst === x; })) l.push({ naam: x.replace('notify.mobile_app_', '').replace(/_/g, ' '), dienst: x, aan: true, weg: !self._st(x) }); }); return l; }
    _telNaam(x) { var p = (this._at('sensor.hesc_v4_notification_phones').phones || []).filter(function (q) { return q.service === x; })[0]; return p ? String(p.name) : x.replace('notify.mobile_app_', '').replace(/^notify\./, '').replace(/_/g, ' '); }
    _v_telefoons(r, n, x) {
      var L = this._Lx(), T = this._telefoons(x.w), k = x.w + '_notify_services', dis = this._weg(k) ? ' disabled' : '', open = this._U.edit[x.id] || this._delen(k).some(function (d) { return !/^notify\.mobile_app_/.test(d); }), schaduw = this._w('shadow_mode');
      return { rest: '<span data-veld="' + x.w + '_notify_pick"><div class="chips" role="group" aria-label="' + esc(r.naam) + '">' + T.map(function (p) { return '<button class="chip' + (p.aan ? ' on' : '') + '" aria-pressed="' + p.aan + '" data-d="tel" data-a="' + x.w + '" data-b="' + esc(p.dienst) + '"' + dis + '>' + (p.aan ? '✓ ' : '') + esc(p.naam) + '</button>'; }).join('') + '</div></span>' + (T.length ? '' : '<div class="u warn">' + esc(L('Geen telefoon gevonden. Installeer de Home Assistant-app op je telefoon en log in.', 'No phone found. Install the Home Assistant app on your phone and log in.', 'Kein Telefon gefunden. Installiere die Home-Assistant-App auf deinem Telefon und melde dich an.')) + '</div>') +
        (open ? this._ondr(this._veldRij(k)) : '') + '<div class="btns">' + (x.w === 'ev1' ? '<span data-veld="notify_test">' + this._knop('actie', 'notify_test', esc(L('Stuur testbericht', 'Send a test message', 'Testnachricht senden')), 'btn l', schaduw || this._weg('notify_test') ? ' disabled' : '') + '</span>' : '') + (open ? '' : this._knop('pas', x.id, esc(L('Andere meldingsdienst', 'Other notification service', 'Anderer Benachrichtigungsdienst')), 'btn l', ' aria-expanded="false"')) + '</div>' + (schaduw && x.w === 'ev1' ? '<div class="u">' + esc(L('Op Schaduw stuurt de app geen testbericht.', 'On Shadow the app does not send a test message.', 'Auf Schatten sendet die App keine Testnachricht.')) + '</div>' : '') };
    }
    // ---- system
    _backup() { var a = this._at(this._meta('settings_restore').id), v = a.backup_created || this._at(this._meta('settings_backup').id).backup_created; return v ? String(v) : ''; }
    _backupTekst() { var v = this._backup(), m = /^(\d{4}-\d\d-\d\d)[ T](\d\d:\d\d)/.exec(v); return m ? this._datum(m[1]) + ', ' + m[2] : v; }
    _v_backup() { var L = this._Lx(), b = this._backupTekst(); return { onder: '<small>' + esc(L('Laatste back-up: ', 'Last back-up: ', 'Letzte Sicherung: ') + (b || L('nog geen', 'none yet', 'noch keine'))) + '</small>', rest: '<div class="btns"><span data-veld="settings_backup">' + this._knop('actie', 'settings_backup', esc(L('Back-up maken', 'Make a back-up', 'Sicherung erstellen')), 'btn l', this._weg('settings_backup') ? ' disabled' : '') + '</span><span data-veld="settings_restore">' + this._knop('actie', 'settings_restore', esc(L('Terugzetten', 'Put back', 'Zurücksetzen')), 'btn t', !b || this._weg('settings_restore') ? ' disabled' : '') + '</span></div>' }; }
    // the three forms to keep or share (24-12-2026: they stood in the window Rapport). U.deel = {v, bezig | fout | url, file, text}: what came out of the last tap, below its own button
    _v_delen() {
      var L = this._Lx(), u = this._U.deel, self = this, vorm = [['full', L('Volledige back-up', 'Full back-up', 'Vollständige Sicherung'), L('Alles, ook namen. Om zelf te bewaren of terug te zetten.', 'Everything, names too. To keep yourself or to restore.', 'Alles, auch Namen. Zum Selbst-Aufbewahren oder Wiederherstellen.')],
        ['anonymous', L('Anoniem om te delen', 'Anonymous, to share', 'Anonym zum Teilen'), L('Zonder namen en codes. Bovenaan staat wat je deelt.', 'Without names and codes. What you share is at the top.', 'Ohne Namen und Codes. Oben steht, was du teilst.')],
        ['bug', L('Kort voor een bugmelding', 'Short, for a bug report', 'Kurz, für eine Fehlermeldung'), L('Samenvatting in het Engels, om in een issue op GitHub te plakken.', 'Summary in English, to paste in an issue on GitHub.', 'Zusammenfassung auf Englisch, für ein Issue auf GitHub.')]];
      var uitslag = function (v) {
        if (!u || u.v !== v) return ''; if (u.bezig) return '<small role="status">' + esc(L('Bezig…', 'Busy…', 'Läuft…')) + '</small>'; if (u.fout) return '<small class="mis" role="alert">' + esc(L('Mislukt: ', 'Failed: ', 'Fehlgeschlagen: ') + u.fout) + '</small>';
        return '<small role="status">✓ ' + esc(L('Klaar', 'Done', 'Fertig')) + (u.url ? ' · ' + self._knop('deeltoon', '', esc(L('openen', 'open', 'öffnen')), 'link') : u.file ? ' · ' + esc(L('bewaard in ', 'kept in ', 'gespeichert in ') + u.file) : '') + '</small>' + (u.text ? '<textarea readonly rows="5" aria-label="' + esc(L('Samenvatting', 'Summary', 'Zusammenfassung')) + '">' + esc(u.text) + '</textarea>' : '');
      };
      return { rest: this._ondr(vorm.map(function (x) { return '<div class="deel">' + self._knop('deel', x[0], esc(x[1]), 'btn l', u && u.bezig ? ' disabled' : '') + '<small>' + esc(x[2]) + '</small>' + uitslag(x[0]) + '</div>'; }).join('')) };
    }
    _deelMaak(v) {
      var U = this._U, self = this, klaar = function (x) { U.deel = x; if (U.open) self._tekenPop(); }; if (U.deel && U.deel.bezig) return; U.deel = { v: v, bezig: true };
      var fout = function (e) { klaar({ v: v, fout: (e && e.message) || String(e) }); };
      try { this._h.callWS({ type: 'call_service', domain: 'hesc_v4', service: 'export', service_data: { form: v }, return_response: true }).then(function (a) { var x = (a && a.response) || {}; klaar({ v: v, url: x.url || '', file: x.file || '', text: x.text || '' }); }, fout); } catch (e) { fout(e); }
    }
    _deelToon() { var self = this, u = this._U.deel; if (!u || !u.url) return; B.toonRapport(this._h, u.url, window.open('about:blank', '_blank')).catch(function (e) { self._U.deel = { v: u.v, fout: (e && e.message) || String(e) }; self._tekenPop(); }); }
    _v_start() { var L = this._Lx(), d = String(this._at(SETUP).hesc_responsibility_confirmed || '').slice(0, 10); return { onder: d ? '<small>' + esc(L('Akkoord eigen verantwoordelijkheid: ', 'Agreed to own responsibility: ', 'Zustimmung zur eigenen Verantwortung: ') + (this._datum(d) || d)) + '</small>' : '', kop: this._knop('actie', 'start', esc(L('Opnieuw doorlopen', 'Go through again', 'Erneut durchlaufen')), 'btn t') }; }
    _v_afstelling() { var L = this._Lx(), w = this._weg('settings_reset'), n = this._rijen([['button', 'press', { entity_id: this._meta('settings_reset').id }]]).length; return { kop: '<span data-veld="settings_reset">' + this._knop('actie', 'settings_reset', esc(L('Terugzetten', 'Put back', 'Zurücksetzen')), 'btn t', w || !n ? ' disabled' : '') + '</span>', onder: n ? '' : '<small class="auto">' + esc(L('Alles staat op standaard.', 'Everything is on standard.', 'Alles steht auf Standard.')) + '</small>' }; }
    _v_v3() { var L = this._Lx(); return { hint: L('Versie 3 is gevonden.', 'Version 3 was found.', 'Version 3 wurde gefunden.'), kop: '<span data-veld="take_over_v3">' + this._knop('actie', 'take_over_v3', esc(L('Overnemen', 'Take over', 'Übernehmen')), 'btn t', this._weg('take_over_v3') ? ' disabled' : '') + '</span>' }; }
    _v_autobat(r) { var k = 'experiment_auto_thuisbatterij', kan = this._wanneer('bat'), L = this._Lx(), w = this._w(k); return { hint: r.hint, onder: kan || w ? '<small>' + esc(L('Het nachtvenster komt van Batterijplan Pro.', 'The night window comes from Batterijplan Pro.', 'Das Nachtfenster kommt von Batterijplan Pro.')) + '</small>' : '<small class="warn">' + esc(r.nodig) + '</small>', kop: '<span data-veld="' + k + '">' + this._schakel(k, w, r.naam, '', this._weg(k) || (!kan && !w)) + '</span>' }; }

    // ---- the explanation behind the (i)
    _uitleg(r, w) {
      var self = this, uit = [], erbij = function (naam, tx) { if (tx && !uit.some(function (x) { return x[1] === tx; })) uit.push([naam, tx]); }; if (r.info) { erbij('', r.info); return uit; }
      this._velden(r, w).forEach(function (k) { var m = self._M[k]; (m.info || []).concat(m.hint || []).forEach(function (tx) { erbij(r.velden.length > 1 ? self._nm(k) : '', tx); }); }); if (uit.length === 1) uit[0][0] = ''; return uit;
    }
    _uitlegTekst(id) { var d = String(id).split('@'), r = this._R[d[0]]; return r ? [r.naam, this._uitleg(r, d[1]).map(function (x) { return (x[0] ? '**' + x[0] + '**\n' : '') + x[1]; }).join('\n\n')] : ['', '']; }

    // ---- back to standard, the summary of a tile, the window of a tile
    _afwijk(id) { var self = this, uit = []; if ((this._c.terug || []).indexOf(id) < 0) return uit; ['zicht', 'meer', 'zelf'].forEach(function (l) { self._lijst(id, l).forEach(function (x) { self._velden(x.r, x.w).forEach(function (k) { if (uit.indexOf(k) < 0 && !self._meta(k).bron && self._meta(k).soort !== 'button' && self._std(k) !== undefined && !self._lees1(k) && !self._isAuto(k)) uit.push(k); }); }); }); return uit; }
    _stdHtml(id) {
      var self = this, L = this._Lx(), ks = this._afwijk(id), n, s = L('Terug naar standaard', 'Back to standard', 'Zurück auf Standard'); if (!ks.length) return ''; n = ks.map(function (k) { return self._klein(self._rijNaam(k)); });
      return '<div class="std" tabindex="-1"><b>' + esc(s) + '</b><div class="stdb"><div><small>' + esc(L('Dit gaat terug: ', 'This goes back: ', 'Das wird zurückgesetzt: ') + n.slice(0, 4).join(', ') + (n.length > 4 ? L(' en nog ' + (n.length - 4), ' and ' + (n.length - 4) + ' more', ' und noch ' + (n.length - 4)) : '') + '.') + '</small></div>' + this._knop('std', id, esc(s), 'btn l', ' aria-label="' + esc(s + ': ' + this._T[id].naam) + '"') + '</div></div>';
    }
    _kortLijst(xs) { var self = this, L = this._Lx(), n = xs.map(function (x) { return self._klein(x.r.naam); }).filter(function (x, i, a) { return a.indexOf(x) === i; }); return n.slice(0, 4).join(', ') + (n.length > 4 ? L(' en nog ', ' and ', ' und noch ') + (n.length - 4) + L('', ' more', '') : ''); }
    _laagKnop(id, naam, sub, open) { return '<button class="laag' + (/:meer$/.test(id) ? ' zelf' : '') + (open ? ' open' : '') + '" data-d="laag" data-a="' + id + '" aria-expanded="' + open + '"><span><b>' + esc(naam) + '</b><small>' + esc(sub) + '</small></span><span class="c">' + (open ? IN_IC.open : IN_IC.dicht) + '</span></button>'; }
    _rijenHtml(xs) { var self = this, vorig = ''; return xs.map(function (x) { var k = x.w && self._wieVan(x.r).length > 1 ? x.w : '', kop = k && k !== vorig ? '<div class="wie">' + (/^ev/.test(k) ? '<i class="stip" style="background:' + self._kleurVan(k) + '"></i> ' : '') + esc(self._naamVan(k)) + '</div>' : ''; vorig = k; return kop + self._regel(x); }).join(''); }
    _venster(id) {
      var self = this, L = this._Lx(), c = this._c, t = this._T[id], U = this._U, z = this._lijst(id, 'zicht'), m = this._lijst(id, 'meer'), p = this._lijst(id, 'zelf'), al = this._alles(), h, bat = this._wanneer('bat'), regels = c.regels.filter(function (r) { return r.tegel === id; });
      h = '<div class="tt vt"><b>' + esc(t.naam) + '</b></div>' + (t.intro && (id !== 'batterijen' || bat) ? '<div class="u">' + esc(t.intro) + '</div>' : '');
      if (id === 'batterijen' && !bat) h += '<div class="zin"><b>' + esc(L('Geen thuisbatterij.', 'No home battery.', 'Keine Hausbatterie.')) + '</b><div class="u">' + esc(L('Dat is prima: de app werkt ook zonder.', 'That is fine: the app also works without one.', 'Das ist in Ordnung: die App funktioniert auch ohne.')) + '</div></div><div class="btns">' + this._knop('stapvoor', 'batwiz', esc(L('Thuisbatterij toevoegen', 'Add a home battery', 'Hausbatterie hinzufügen')), 'btn l') + '</div>';
      if (id === 'contract') { var boven = ['c1', 'c2']; h += this._rijenHtml(z.filter(function (x) { return boven.indexOf(x.r.id) >= 0; })) + this._ctBoven() + this._belVraag() + this._rijenHtml(z.filter(function (x) { return boven.indexOf(x.r.id) < 0; })); }
      else if (id === 'ev') {
        h += this._autos().map(function (e) { return '<div class="blok" data-wie="' + e + '"><h3><i class="stip" style="background:' + self._kleurVan(e) + '"></i>' + esc(self._naamVan(e)) + '</h3>' + z.filter(function (x) { return x.w === e; }).map(function (x) { return self._regel(x); }).join('') + (e === 'ev2' ? '<div class="btns">' + self._knop('weghalen', 'car', esc(L('Deze auto weghalen', 'Take this car away', 'Dieses Auto entfernen')), 'btn t rd') + '</div>' : '') + '</div>'; }).join('') +
          this._palen().map(function (e) { return '<div class="blok" data-wie="' + e + '"><h3>' + esc(self._naamVan(e)) + '</h3>' + z.filter(function (x) { return x.w === e; }).map(function (x) { return self._regel(x); }).join('') + (e === 'charger2' ? '<div class="btns">' + self._knop('weghalen', 'charger', esc(L('Deze laadpaal weghalen', 'Take this charger away', 'Diese Wallbox entfernen')), 'btn t rd') + '</div>' : '') + '</div>'; }).join('') + this._rijenHtml(z.filter(function (x) { return !x.w && x.r.vorm !== 'erbij'; }));
      } else h += this._rijenHtml(z);
      if (al) h += this._rijenHtml(this._lijst(id, 'zicht', true));
      if (regels.some(function (r) { return r.laag === 'meer'; })) {  // Meer is always there: when nothing in it applies now, it says what would be there and when
        var om = !!U.laag[id + ':meer'], xm = al ? this._lijst(id, 'meer', true) : [], leeg = !m.length && !xm.length;
        h += this._laagKnop(id + ':meer', t.meer || c.laagnaam.meer, leeg ? L('nu niets voor jouw situatie', 'nothing for your situation now', 'jetzt nichts für deine Situation') : this._kortLijst(m.concat(xm)), om);
        if (om) h += '<div data-laag="meer">' + (leeg ? '<div class="u lucht">' + esc(L('Hier hoef je niets in te stellen. Dit staat er alleen als het bij jou past:', 'You do not have to set anything here. This is only shown when it fits your situation:', 'Hier musst du nichts einstellen. Das steht nur da, wenn es zu dir passt:')) + '</div>' + this._lijst(id, 'meer', true).map(function (x) { return '<div class="f u" data-nietnu="' + x.r.id + '">' + esc(x.r.naam + ' · ' + self._klein(x.r.weg || x.n.reden).replace(/\.$/, '')) + '</div>'; }).join('') : (id === 'contract' ? this._profielBlok() : '') + this._rijenHtml(m) + this._rijenHtml(xm)) + '</div>';
      }
      var xp = al ? this._lijst(id, 'zelf', true) : [];
      if (p.length || xp.length) { var op = !!U.laag[id + ':zelf']; h += this._laagKnop(id + ':zelf', c.laagnaam.zelf, this._kortLijst(p.concat(xp)), op) + (op ? '<div data-laag="zelf"><div class="u lucht">' + esc(L('De app vult dit in. Je kunt het aanpassen en met één tik weer automatisch zetten.', 'The app fills this in. You can change it and set it back to automatic with one tap.', 'Die App füllt das aus. Du kannst es anpassen und mit einem Tippen wieder auf automatisch stellen.')) + '</div>' + this._rijenHtml(p) + this._rijenHtml(xp) + '</div>' : ''); }
      var wz = { meter: 'wzon', meld: 'wmeld', batterijen: bat ? 'batwiz' : '', sturen: this._dyn() ? 'wkans' : '' }[id];
      if (wz) h += '<div class="btns lucht">' + this._knop('stapvoor', wz, esc(L('Stap voor stap instellen', 'Set up step by step', 'Schritt für Schritt einstellen')), 'btn l') + '</div>';
      if (id === 'ev') h += this._rijenHtml(z.filter(function (x) { return x.r.vorm === 'erbij'; }));  // 24-12-2026: the car and the charger first, adding one at the bottom
      h += this._stdHtml(id);
      if (regels.some(function (r) { return self._wieVan(r).some(function (w) { return !self._regelNu(r, w).er; }); })) h += '<div class="f" data-allesrij="1"><div class="rij"><div class="nm">' + esc(L('Toon alles', 'Show everything', 'Alles anzeigen')) + '<small>' + esc(L('Laat ook zien wat niet bij jou hoort of niet meetelt. Dit geldt tot je het venster sluit.', 'Also shows what does not belong to your situation or does not count. This lasts until you close the window.', 'Zeigt auch, was nicht zu dir gehört oder nicht mitzählt. Das gilt, bis du das Fenster schließt.')) + '</small></div>' + this._schakel('', al, L('Toon alles', 'Show everything', 'Alles anzeigen'), 'alles') + '</div></div>';
      return h;
    }
    _profielBlok() {
      var L = this._Lx(), p = this._dyn() && !this._gedeeld() ? this._profiel() : null, w; if (!p) return ''; w = this._levVraag(p.naam, true).rijen().length;
      return '<div class="u lucht">' + esc(L('Hieronder staan de waarden van ', 'Below are the values of ', 'Unten stehen die Werte von ') + p.naam + L(', stand ', ', as of ', ', Stand ') + ((this._cm || {}).stand || '') + L('. Pas alleen aan wat op jouw contract anders is.', '. Only change what is different on your contract.', '. Ändere nur, was in deinem Vertrag anders ist.')) + '</div>' + (p.notitie ? '<div class="u">' + esc(p.notitie) + '</div>' : '') + '<div class="btns">' + this._knop('levopnieuw', '', esc(L('Opnieuw toepassen', 'Apply again', 'Erneut anwenden')), 'btn l', w ? '' : ' disabled') + (w ? '' : '<span class="u midden">' + esc(L('Alles staat al op de waarden van het profiel.', 'Everything has the values of the profile already.', 'Alles steht schon auf den Werten des Profils.')) + '</span>') + '</div>';
    }
    _tegelSom(id) {
      var L = this._Lx(), self = this, ok = function (t) { return '<span class="ok">' + IN_IC.ok + esc(t || '') + '</span>'; }, w = function (t) { return '<span class="warn">' + IN_IC.let + esc(t) + '</span>'; }, b = function (n, t) { return t ? '<span>' + (n ? esc(n) + ' ' : '') + '<b>' + esc(t) + '</b></span>' : ''; }, aan = function (v) { return v ? L('aan', 'on', 'an') : L('uit', 'off', 'aus'); }, zon = this._wanneer('zon'), leeft = function (k) { var v = self._w(k), s = v && self._st(v); return !!s && s.state !== 'unavailable' && s.state !== 'unknown'; };
      if (!this._st(SETUP)) return '';
      if (id === 'batterijen') { if (!this._wanneer('bat')) return b('', L('Geen thuisbatterij', 'No home battery', 'Keine Hausbatterie')); var s = this._delen('home_battery_soc_sensors').map(function (x) { return parseFloat((self._st(x) || {}).state); }).filter(isFinite), g = this._w('home_battery_kwh'); return (s.length ? ok('') : w(L('geen accustand', 'no charge level', 'kein Ladestand'))) + b(L('grootte', 'size', 'Größe'), g === null ? '' : this._n(g, 1) + ' kWh') + b(L('nu', 'now', 'jetzt'), s.length ? this._n(s.reduce(function (a, x) { return a + x; }, 0) / s.length, 0) + ' %' : ''); }
      if (id === 'contract') return ok('') + b('', this._soortNaam(this._ctSoort())) + b('', this._w('contract_leverancier')) + (this._gedeeld() ? '<span>' + esc(L('van Batterijplan Pro', 'from Batterijplan Pro', 'von Batterijplan Pro')) + '</span>' : '');
      if (id === 'meter') { var hp = this._w('pv_and_grid_from_hpvc'), net = hp || leeft('src_grid_power_sensor'), pv = !zon || hp || leeft('src_pv_power_sensor'), fc = !zon || this._w('src_solar_today_sensor') || this._w('src_forecast_now_sensor'); return (!net ? w(L('Slimme meter geeft geen waarde', 'Smart meter gives no value', 'Stromzähler liefert keinen Wert')) : !pv ? w(L('Zonnepanelen geven geen waarde', 'Solar panels give no value', 'Solaranlage liefert keinen Wert')) : ok(L('alles actueel', 'all up to date', 'alles aktuell'))) + (zon ? (fc ? '' : b('', L('geen zonvoorspelling', 'no solar forecast', 'keine Solarprognose'))) : b('', L('geen zonnepanelen', 'no solar panels', 'keine Solaranlage'))); }
      if (id === 'sturen') { var en = this._w('enabled'), mn = this._autos().filter(function (e) { return self._w(e + '_min_charge_enabled'); })[0]; return (en ? ok('') : '') + b('', !en ? L('Uit', 'Off', 'Aus') : this._w('shadow_mode') ? L('Schaduw', 'Shadow', 'Schatten') : L('Sturen', 'Control', 'Steuern')) + (zon ? b(L('zon', 'solar', 'Sonne'), aan(this._w('sun_charging'))) : '') + b(L('minimum', 'minimum', 'Minimum'), mn ? this._n(this._w(mn + '_min_charge_soc') || 0, 0) + ' %' : aan(false)); }
      if (id === 'ev') { var mis = [].concat.apply([], this._palen().map(function (p) { return self._paalMist(p); })), ty = this._w('charger1_charger_type'); return (mis.length ? w(mis[0][1] + L(' niet gevonden', ' not found', ' nicht gefunden')) : ok('')) + this._autos().map(function (e) { var s = parseFloat((self._st(self._w('src_' + e + '_ev_soc_sensor')) || {}).state); return b(self._naamVan(e), isFinite(s) ? self._n(s, 0) + ' %' : '') || b('', self._naamVan(e)); }).join('') + (mis.length ? '' : b('', ty ? this._optie('charger1_charger_type', ty) : '')); }
      if (id === 'meld') { var T = [].concat.apply([], this._autos().map(function (e) { return self._delen(e + '_notify_services'); })).filter(function (x, i, a) { return a.indexOf(x) === i; }), dg = this._autos().filter(function (e) { return self._w(e + '_morning_summary'); })[0]; return (T.length ? ok('') : '<span>' + esc(L('geen telefoon gekozen', 'no phone chosen', 'kein Telefon gewählt')) + '</span>') + b('', T.map(function (x) { return self._telNaam(x); }).slice(0, 3).join(', ')) + b(L('update', 'update', 'Update'), dg ? this._optie(dg + '_morning_summary_time', this._w(dg + '_morning_summary_time')) : aan(false)); }
      if (id === 'aansl') { var f = this._w('house_phases'), am = this._w('house_amps'), mx = this._w('charger1_charger_max_a'); return (/^[13]$/.test(f) ? ok('') : w(L('aantal fasen onbekend', 'number of phases unknown', 'Anzahl der Phasen unbekannt'))) + (/^[13]$/.test(f) ? b('', this._optie('house_phases', f)) : '') + b(L('zekering', 'fuse', 'Sicherung'), am === null || am === '' ? '' : this._waardeTekst('house_amps', am)) + b(L('laadpaal', 'charger', 'Wallbox'), mx ? this._waardeTekst('charger1_charger_max_a', mx) : ''); }
      if (id === 'systeem') return ok('') + b('EMS', aan(this._w('connect_to_ems'))) + b(L('back-up', 'back-up', 'Sicherung'), this._backupTekst() || L('nog geen', 'none yet', 'noch keine'));
      if (id === 'exp') { var xs = c0(this._c, 'exp'), an = xs.filter(function (r) { return self._w(r.velden[0]); }).length; return b('', an + L(' van ', ' of ', ' von ') + xs.length + L(' aan', ' on', ' an')); }
      return '';
    }

    // ---- drawing: the page in the card itself, an open tile in a window of its own on the body (above the window Instellingen)
    set hass(h) {
      h = window.hescHass ? window.hescHass(h) : h; var eerst = !this._h; this._h = h; if (!this._c || !this.shadowRoot) return; if (window.HescKleur) window.HescKleur.zet(h);
      var stand = this._tl() + '|' + !!(h.themes && h.themes.darkMode), H = h.states || {}, nu = {}, own = eerst || stand !== this._tsig, meet = false, zie = this._zie || {}; this._tsig = stand;
      this._ids().forEach(function (id) { nu[id] = H[id]; if (H[id] !== zie[id]) { if (/^sensor\./.test(id) && id !== CONTRACT) meet = true; else own = true; } });  // Home Assistant makes a new object for every change: comparing the objects is enough
      this._zie = nu; if (!own && !meet) return;
      if (own || Date.now() - (this._tR || 0) >= 1500) { this._render(); return; }
      var self = this; if (!this._tm) this._tm = setTimeout(function () { self._tm = null; if (self._h) self._render(); }, 1500);  // measurements that keep changing: at most a redraw every second and a half
    }
    get hass() { return this._h; }
    _ids() {
      var self = this; if (!this._vast) this._vast = Object.keys(this._M).map(function (k) { return self._M[k].id; }).filter(Boolean).concat([SETUP, 'sensor.hesc_v4_ev2_setup', CONTRACT, 'sensor.hesc_v4_prices', FC, 'sensor.hesc_v4_ev1_charge_plan', 'sensor.hesc_v4_ev2_charge_plan', 'sensor.hesc_v4_notification_phones', 'sensor.hesc_v4_solar_forecast_source', 'sensor.hesc_v4_phase_advice', 'sensor.hesc_v4_advice', 'sensor.hesc_v4_advised_start_threshold', 'sensor.hesc_v4_advice_updated'], ['sources', 'weather_station', 'charge_plan', 'home_battery_and_ev'].map(function (k) { return 'binary_sensor.hesc_v4_check_' + k; }));
      var uit = this._vast.slice(); Object.keys(this._M).forEach(function (k) { var m = self._M[k]; if (m.soort === '@sensor' || m.pick) self._delen(k).forEach(function (x) { if (inId.test(x) && uit.indexOf(x) < 0) uit.push(x); }); }); return uit;
    }
    // ---- is everything all right? What EV-Control Pro reads now, part by part, and where to solve it
    // [{id, naam, nu, mis: '' or 'rood' (without this the app cannot work) or 'oranje', regel}]; `missing` of the check sensors is what the app itself misses, the values are read here
    _missing() {
      var self = this, uit = {}, lees = function (id) { var a = self._at(id); return self._st(id) && self._st(id).state === 'off' ? String(a.missing || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean) : []; };
      ['sources', 'weather_station', 'charge_plan', 'home_battery_and_ev'].forEach(function (k) { lees('binary_sensor.hesc_v4_check_' + k).forEach(function (x) { uit[x] = true; }); }); return uit;
    }
    // 24-12-2026: nothing is "not chosen yet" while Home Assistant starts, or while the sensor with our choices is still empty: then there is no result yet
    _geladen() { var s = this._st(SETUP), st = ((this._h || {}).config || {}).state; return !!s && !/^(unavailable|unknown)$/.test(s.state) && (!st || st === 'RUNNING'); }
    // a sensor that was chosen often comes a little later than EV-Control Pro itself (a charger or a car through the internet): for LAADTIJD after our start the main screen does not name it. The sensor with our choices keeps its state from the start on, so its last change is the start
    _laadtNog() { var t = Date.parse((this._st(SETUP) || {}).last_changed || ''); return isFinite(t) && Date.now() - t < LAADTIJD; }
    _check() {
      var self = this, L = this._Lx(), M = this._missing(), uit = [], P = this._at('sensor.hesc_v4_prices'), zon = this._wanneer('zon'), hp = !!this._w('pv_and_grid_from_hpvc'); if (!this._geladen()) return uit;
      var geen = L('nog niet gekozen', 'not chosen yet', 'noch nicht gewählt'), weg = L('geeft geen waarde', 'gives no value', 'liefert keinen Wert'), nietDaar = L('niet gevonden in Home Assistant', 'not found in Home Assistant', 'in Home Assistant nicht gefunden');
      var straks = this._laadtNog(), meet = function (k) { var id = self._w(k), s = id && self._st(id); return self._weg(k) ? [L('wordt geladen', 'loading', 'wird geladen'), 0] : !id ? [geen, 1] : !s ? [nietDaar, 1] : /^(unavailable|unknown)$/.test(s.state) ? [weg, 1] : [self._sensor(id).v, 0]; }, rij = function (id, naam, nu, mis, regel, kort, leeg) { uit.push({ id: id, naam: naam, nu: nu, mis: mis || '', regel: regel, kort: kort || nu, straks: !!mis && !leeg && nu !== geen && straks }); };  // kort: the same without a name of the user, for a message to the developer; leeg: something is not chosen; straks: chosen, and may still come
      // 24-12-2026: the car and the charger first, then the rest
      this._autos().forEach(function (e) { var k = 'src_' + e + '_ev_soc_sensor', a = self._w(k) ? meet(k) : [L('geen sensor; de app vraagt de accustand', 'no sensor; the app asks for the battery level', 'kein Sensor; die App fragt nach dem Ladestand'), 0]; rij(e, self._naamVan(e), a[0], a[1] ? 'oranje' : '', 'e4@' + e); });
      this._palen().forEach(function (p) {
        var m = self._paalMist(p), k = 'src_' + p + '_', st = self._w(k + 'ev_connected_sensor'), los = self._delen(k + 'ev_disconnected_values').map(function (x) { return x.toLowerCase(); }), s = st && self._st(st), v = meet(k + 'ev_power_sensor'), stil = s && /^(unavailable|unknown)$/.test(s.state), sch = M['start/stop switch or charge-now value'] && p === 'charger1';
        var nu = s ? (/^(off|false|no)$/i.test(s.state) || los.indexOf(String(s.state).toLowerCase()) >= 0 ? L('geen auto aangesloten', 'no car plugged in', 'kein Auto angeschlossen') : L('aangesloten', 'plugged in', 'angeschlossen')) + (v[1] ? '' : ', ' + v[0]) : self._weg(k + 'ev_connected_sensor') ? v[0] : '';
        rij(p, self._naamVan(p), m.length ? m.map(function (x) { return self._klein(x[1]); }).join(', ') + L(' ontbreekt', ' missing', ' fehlt') : stil ? weg : v[1] ? L('laadvermogen ', 'charging power ', 'Ladeleistung ') + v[0] : sch ? L('start en stop ontbreekt', 'start and stop missing', 'Start und Stopp fehlt') : nu, m.length || stil || v[1] || sch ? 'rood' : '', 'e6@' + p, '', m.some(function (x) { return !self._w(x[0]); }) || !m.length && !stil && !v[1] && !!sch);
      });
      var net = meet('src_grid_power_sensor'); if (hp && net[1]) net = M['grid power sensor'] ? [weg, 1] : [L('via HPVC', 'through HPVC', 'über HPVC'), 0];
      else if (!net[1] && /W$/.test(net[0])) { var gn = parseFloat(this._st(this._w('src_grid_power_sensor')).state), af = this._w('src_grid_export_positive') ? -gn : gn; net[0] = net[0].replace('-', '') + (af > 0 ? ' ' + L('afname', 'from the grid', 'Bezug') : af < 0 ? ' ' + L('teruglevering', 'to the grid', 'Einspeisung') : ''); }
      rij('net', L('Slimme meter', 'Smart meter', 'Stromzähler'), net[0], net[1] ? 'rood' : '', 'm1');
      if (zon) {
        var pv = meet('src_pv_power_sensor'); if (hp && pv[1]) pv = M['PV power sensor'] ? [weg, 1] : [L('via HPVC', 'through HPVC', 'über HPVC'), 0]; rij('zon', L('Zonnepanelen', 'Solar panels', 'Solaranlage'), pv[0], pv[1] ? 'oranje' : '', 'm2');
        var mo = meet('src_solar_tomorrow_sensor'), va = meet('src_solar_today_sensor'), geenV = !this._w('src_solar_today_sensor') && !this._w('src_forecast_now_sensor'), vm = geenV || M['solar forecast'] || M['solar forecast today'] || (this._w('src_solar_today_sensor') && va[1]);
        rij('voorspel', L('Zonvoorspelling', 'Solar forecast', 'Solarprognose'), geenV ? geen : vm ? (va[1] ? va[0] : weg) : !mo[1] ? L('morgen ', 'tomorrow ', 'morgen ') + mo[0] : !va[1] ? L('vandaag ', 'today ', 'heute ') + va[0] : L('bekend', 'known', 'bekannt'), vm ? 'oranje' : '', 'm3');
        if (this._w('use_weather_station')) { var ws = meet('src_irradiance_sensor'); rij('weer', L('Weerstation', 'Weather station', 'Wetterstation'), ws[0], ws[1] || M['irradiance sensor'] ? 'oranje' : '', 'm5'); }
      }
      if (M['HPVC entities']) rij('hpvc', 'HPVC', nietDaar, 'oranje', 'm4');
      if (this._dyn()) {
        var ps = this._st('sensor.hesc_v4_prices'), mor = (P.allin_tomorrow || P.raw_tomorrow || []).length > 0, pw = !ps || /^(unknown|unavailable)$/.test(ps.state);
        rij('prijs', L('Prijzen', 'Prices', 'Preise'), P.today_missing ? L('de bron heeft geen prijzen voor vandaag', 'the source has no prices for today', 'die Quelle hat keine Preise für heute') : pw || M['price sensor'] ? L('nog geen prijzen', 'no prices yet', 'noch keine Preise') : mor ? L('bekend tot en met morgen', 'known up to and including tomorrow', 'bekannt bis einschließlich morgen') : L('bekend tot vanavond 24:00', 'known until tonight 24:00', 'bekannt bis heute 24:00'), P.today_missing || pw || M['price sensor'] ? 'oranje' : '', 'c20');
      }
      if (this._wanneer('bat')) {
        var ds = this._delen('home_battery_soc_sensors'), dp = this._delen('home_battery_power_sensors'), dood = ds.concat(dp).filter(function (x) { var q = self._st(x); return !q || /^(unavailable|unknown)$/.test(q.state); }), gm = ds.map(function (x) { return parseFloat((self._st(x) || {}).state); }).filter(isFinite), gr = M['home battery size'];
        rij('batterij', L('Thuisbatterij', 'Home battery', 'Hausbatterie'), dood.length ? (this._sensor(dood[0]) || { naam: dood[0] }).naam + ' ' + (this._st(dood[0]) ? weg : nietDaar) : gr ? L('grootte ontbreekt', 'size missing', 'Größe fehlt') : gm.length ? this._n(gm.reduce(function (a, x) { return a + x; }, 0) / gm.length, 0) + ' %' : L('geen accustand', 'no charge level', 'kein Ladestand'), dood.length || gr ? 'oranje' : '', gr && !dood.length ? 'b3' : dood.length && ds.indexOf(dood[0]) < 0 ? 'b2' : 'b1', dood.length ? (this._st(dood[0]) ? weg : nietDaar) : '', !!gr && !dood.length);
      }
      var T = this._at('sensor.hesc_v4_notification_phones').phones || [], tel = [].concat.apply([], this._autos().map(function (e) { return self._delen(e + '_notify_services'); })).filter(function (x, i, a) { return a.indexOf(x) === i; }), kwijt = T.length ? tel.filter(function (x) { return /^notify\.mobile_app_/.test(x) && !T.some(function (p) { return p.service === x; }); }) : [];
      rij('meld', L('Meldingen', 'Notifications', 'Benachrichtigungen'), kwijt.length ? this._telNaam(kwijt[0]) + ' ' + nietDaar : tel.map(function (x) { return self._telNaam(x); }).join(', ') || L('geen telefoon', 'no phone', 'kein Telefon'), kwijt.length ? 'oranje' : '', 'n1', kwijt.length ? nietDaar : ''); return uit;
    }
    _checkNaam() { return this._Lx()('Controleer mijn installatie', 'Check my installation', 'Meine Installation prüfen'); }
    _checkKnop() {
      var L = this._Lx(), k = this._check(), m = k.filter(function (x) { return x.mis; }), rood = m.some(function (x) { return x.mis === 'rood'; }), x = m.filter(function (y) { return y.mis === 'rood'; })[0] || m[0];
      return '<button class="check' + (rood ? ' w2' : m.length ? ' w1' : '') + '" data-d="open" data-a="controle"><span class="t"><b>' + esc(this._checkNaam()) + '</b><small>' + (m.length ? '<span class="' + (rood ? 'bad' : 'warn') + '">' + esc((m.length === 1 ? L('1 punt vraagt aandacht: ', '1 point needs attention: ', '1 Punkt braucht Aufmerksamkeit: ') : m.length + L(' punten vragen aandacht: ', ' points need attention: ', ' Punkte brauchen Aufmerksamkeit: ')) + x.naam + ', ' + x.nu) + '</span>' : k.length ? '<span class="ok goed">' + IN_IC.ok + esc(L('Alles in orde', 'Everything is all right', 'Alles in Ordnung')) + '</span>' : esc(L('Nog geen uitslag.', 'No result yet.', 'Noch kein Ergebnis.'))) + '</small></span><span class="go">›</span></button>';
    }
    _controleHtml() {
      var self = this, L = this._Lx(), k = this._check(); return '<div class="tt vt"><b>' + esc(this._checkNaam()) + '</b></div><div class="u">' + esc(L('Dit leest EV-Control Pro nu. Tik op Oplossen om naar de juiste plek te gaan.', 'This is what EV-Control Pro reads now. Tap Solve to go to the right place.', 'Das liest EV-Control Pro jetzt. Tippe auf Beheben, um zur richtigen Stelle zu gehen.')) + '</div>' +
        (k.length ? k.map(function (x) { return '<div class="f" data-check="' + x.id + '" data-mis="' + x.mis + '"><div class="rij"><div class="nm"><b>' + esc(x.naam) + '</b><small' + (x.mis ? ' class="' + (x.mis === 'rood' ? 'bad' : 'warn') + '"' : '') + '>' + esc(x.nu) + '</small></div>' + (x.mis ? self._knop('naar', x.regel, esc(L('Oplossen', 'Solve', 'Beheben')) + ' ›', 'btn t', ' aria-label="' + esc(L('Oplossen: ', 'Solve: ', 'Beheben: ') + x.naam) + '"') : '<span class="ok goed">' + IN_IC.ok + esc(L('actueel', 'up to date', 'aktuell')) + '</span>') + '</div></div>'; }).join('') : '<div class="u lucht">' + esc(L('Nog geen uitslag.', 'No result yet.', 'Noch kein Ergebnis.')) + '</div>');
    }
    // ---- searching a setting: by its name, by other words for it and by the explanation
    _zoekIndex() {
      var self = this, kl = function (s) { return String(s || '').toLowerCase(); };
      return this._c.regels.map(function (r) { return { r: r, naam: kl(r.naam), woorden: kl(r.zoek), velden: kl(self._velden(r).map(function (k) { return self._nm(k); }).join(' ')), uitleg: kl(self._uitleg(r).map(function (x) { return x[1]; }).join(' ') + ' ' + (r.hint || '')) }; });
    }
    _zoek(q) {  // [{r, p, er}] the best first; what does not apply now comes last, with the reason
      var w = String(q || '').toLowerCase().trim().split(/\s+/).filter(Boolean), self = this; if (!w.length) return [];
      return this._zoekIndex().map(function (x) {
        var p = 0, alle = w.every(function (s) {
          var i = x.naam.indexOf(s); if (i >= 0) { p += 100 - Math.min(i, 40) + (i === 0 || /[^a-zà-ÿ0-9]/.test(x.naam[i - 1]) ? 30 : 0) + (/[a-zà-ÿ0-9]/.test(x.naam[i + s.length] || ' ') ? 0 : 20) + Math.max(0, 40 - x.naam.length) / 4; return true; }
          if ((' ' + x.woorden.replace(/,/g, ' ') + ' ').indexOf(' ' + s + ' ') >= 0) { p += 141; return true; }  // a whole search word goes before a piece of a name
          var a = [['woorden', 60], ['velden', 40], ['uitleg', 10]].filter(function (y) { return x[y[0]].indexOf(s) >= 0; })[0]; if (a) p += a[1]; return !!a;
        }), er = alle && self._wieVan(x.r).some(function (v) { return self._regelNu(x.r, v).er; });
        return alle ? { r: x.r, er: er, p: er ? p : p * 0.2 } : null;
      }).filter(Boolean).sort(function (a, b) { return b.p - a.p; });
    }
    _plekken(q) {  // what has no row of its own: a tile by its name, Back to standard and the check. [name, tile, below]
      var w = String(q || '').toLowerCase().trim().split(/\s+/).filter(Boolean), self = this, L = this._Lx(); if (!w.length) return [];
      return [[this._checkNaam(), 'controle', '']].concat((this._c.tegels || []).map(function (t) { return [t.naam, t.id, t.sub || '', t.was || '']; }), (this._c.terug || []).filter(function (id) { return self._afwijk(id).length; }).map(function (id) { return [L('Terug naar standaard', 'Back to standard', 'Zurück auf Standard') + ': ' + self._T[id].naam, id, '']; })).filter(function (x) { var n = x[0].toLowerCase(); return [n, (x[3] || '').toLowerCase()].some(function (y) { return w.every(function (s) { return y.indexOf(s) >= 0; }); }); });  // x[3]: the name the tile had before
    }
    _treffer(x, q) {
      var r = x.r, naam = esc(r.naam), c = this._c, t = this._T[r.tegel] || {}, n = this._regelNu(r, this._wieVan(r)[0]);
      String(q || '').trim().split(/\s+/).forEach(function (s) { if (s.length > 1) naam = naam.replace(new RegExp('(' + esc(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')(?![^<]*>)(?![^&;]*;)', 'i'), '<mark>$1</mark>'); });
      return '<button class="tref" data-d="naar" data-a="' + r.id + '"><b>' + naam + '</b><small>' + esc(t.naam + (r.laag === 'zicht' ? '' : ' › ' + (r.laag === 'meer' && t.meer || c.laagnaam[r.laag]))) + (x.er ? '' : ' · <span class="warn">' + esc(n.reden) + '</span>') + '</small></button>';
    }
    _boven() {
      var L = this._Lx(), t = L('Zoek: laadpaal, accu, minimumlading', 'Search: charger, battery, minimum charge', 'Suche: Wallbox, Akku, Mindestladung');
      return '<div data-check-knop="1">' + this._checkKnop() + '</div><div class="zoekv"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.5-4.5"/></svg><input class="inp" type="search" data-q="zoek" autocomplete="off" spellcheck="false" placeholder="' + esc(t) + '" aria-label="' + esc(L('Zoek een instelling', 'Search a setting', 'Einstellung suchen')) + '" value="' + esc(this._U.zoek) + '"><button class="x" data-d="zoekleeg" data-a="" aria-label="' + esc(L('Zoekveld leegmaken', 'Clear the search field', 'Suchfeld leeren')) + '"' + (this._U.zoek ? '' : ' hidden') + '>' + IN_IC.x + '</button></div>';
    }
    _uit() {  // under the search field: the hits, or the nine tiles
      var self = this, U = this._U, L = this._Lx();
      if (U.zoek.trim()) { var z = this._zoek(U.zoek).slice(0, 20), px = this._plekken(U.zoek); return '<div class="lijst" data-treffers="' + (z.length + px.length) + '" role="status">' + (z.length + px.length ? px.map(function (x) { return '<button class="tref" data-d="open" data-a="' + x[1] + '"><b>' + esc(x[0]) + '</b>' + (x[2] ? '<small>' + esc(x[2]) + '</small>' : '') + '</button>'; }).join('') + z.map(function (x) { return self._treffer(x, U.zoek); }).join('') : '<div class="u lucht">' + esc(L('Niets gevonden. Probeer een ander woord.', 'Nothing found. Try another word.', 'Nichts gefunden. Versuche ein anderes Wort.')) + '</div>') + '</div>'; }
      return '<div class="gr">' + (this._c.tegels || []).map(function (t) { return '<button class="tl' + (t.exp ? ' exp' : '') + '" data-d="open" data-a="' + t.id + '" data-tegel="' + t.id + '"><h4><b>' + esc(t.naam) + '</b><span class="go">›</span></h4><div class="sub">' + esc(t.sub || '') + '</div><div class="sum">' + self._tegelSom(t.id) + '</div></button>'; }).join('') + '</div>';
    }
    _render() {
      if (!this._h || !this.shadowRoot) return; this._tR = Date.now(); clearTimeout(this._tm); this._tm = null;
      var R = this.shadowRoot, z = R.querySelector('[data-q="zoek"]'), f = R.activeElement;
      if (z && f === z) { R.querySelector('[data-uit]').innerHTML = this._uit(); R.querySelector('[data-check-knop]').innerHTML = this._checkKnop(); R.querySelector('[data-d="zoekleeg"]').hidden = !this._U.zoek; }  // someone is typing: the search field itself stays
      else { R.innerHTML = '<style>' + IN_CSS + '</style><div class="ind' + this._licht() + '">' + this._boven() + '<div data-uit="1">' + this._uit() + '</div></div>'; if (f && f.dataset && f.dataset.d) this._focusOp(R, f); }
      this._tekenPop(); if (this._vraag) this._vraag.ververs();
    }
    _tekenPop() {
      var U = this._U, L = this._Lx(), P = this._pop, tn = this._titelVan(U.open);
      if (!U.open) { this._balkWeg(); if (P) { P.remove(); this._pop = null; } return; }
      var foc = P && P.shadowRoot.activeElement; foc = foc && foc.dataset && foc.dataset.d ? foc : null;  // a button keeps the focus over a redraw (keyboard)
      if (!P) {
        P = this._pop = document.createElement('div'); P.setAttribute('data-tegelpop', '1'); P.setAttribute('data-indeling', '1');
        P.setAttribute('style', 'position:fixed;inset:0;z-index:' + Z_POP); bewaarRoot(P.attachShadow({ mode: 'open' })); this._luister(P.shadowRoot); document.body.appendChild(P); if (window.HescKleur && window.HescKleur.kleed) window.HescKleur.kleed(P);
      }
      P.shadowRoot.innerHTML = '<style>' + IN_CSS + '</style><div class="pop ind' + this._licht() + '" data-id="' + U.open + '" role="dialog" aria-modal="true" aria-label="' + esc(tn) + '"><div class="pan" style="width:min(' + (U.open === 'controle' ? 820 : 640) + 'px,100%)"><div class="pkop"><button class="terug evc-tik" data-d="dicht" data-a="">‹ ' + esc(this._c.los ? L('Terug', 'Back', 'Zurück') : L('Terug naar de tegels', 'Back to the tiles', 'Zurück zu den Kacheln')) + '</button><button class="x evc-tik" data-d="dicht" data-a="" aria-label="' + esc(L('Sluiten', 'Close', 'Schließen')) + '">' + IN_IC.x + '</button></div>' + this._inhoud(U.open) + '</div></div>' + (U.toast ? '<div class="toast ind' + this._licht() + (this._od ? ' hoog' : '') + '" role="status">' + esc(U.toast) + '</div>' : '');
      P.shadowRoot.querySelector('.pop').addEventListener('click', function () {});  // our own (24-12-2026): an iPhone gives no click on a plain layer, unless it listens itself; without this a tap next to the window closed nothing there
      if (!this._stem) { this._stem = document.createElement('div'); this._stem.className = 'vh'; this._stem.setAttribute('role', 'status'); } P.shadowRoot.querySelector('.pop').appendChild(this._stem); this._toonBalk();  // the voice for a screen reader is one element that stays, else a change is not read out
      if (foc) this._focusOp(P.shadowRoot, foc); this._typMeld();
    }
    _titelVan(id) { return id === 'controle' ? this._checkNaam() : (this._T[id] || {}).naam || ''; }
    _inhoud(id) { return id === 'controle' ? this._controleHtml() : this._venster(id); }
    _licht() { return licht(this._h) ? ' licht' : ''; }
    _toast(tx) { if (this._stil) return; if (this._houd) { this._houd.tekst = tx; return; } var self = this; this._U.toast = tx; clearTimeout(this._tt); this._tt = setTimeout(function () { self._U.toast = ''; self._tekenPop(); }, 3500); }
    _openVenster(id) { this._U.prijs = null; this._vanaf = this._actief(); this._vn = (this._vn || 0) + 1; this._allesUit(); this._U.open = id; this._U.kies = null; this._numWeg(); }
    _sluitVenster() { var U = this._U, id = U.open; U.open = U.kies = null; this._allesUit(); this._vn = (this._vn || 0) + 1; this._numWeg(); U.toast = ''; this._balkWeg(); this._render(); var v = id && this.shadowRoot.querySelector('[data-d="open"][data-a="' + id + '"]'); if (this._vanaf && this._vanaf.isConnected) v = this._vanaf; if (v && v.focus) v.focus({ preventScroll: true }); this._vanaf = null; }
    _actief() { var a = document.activeElement; while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement; return a; }
    _naar(id) {  // go to a row wherever it stands: open its tile and its layer, mark it and bring it into view. A row that does not apply now is only there with Toon alles, so that goes on
      var d = String(id).split('@'), r = this._R[d[0]], U = this._U, self = this; if (!r) return; var w = d[1] || this._wieVan(r)[0], x = r.id + (w ? '@' + w : ''); if (!U.open) this._openVenster(r.tegel); if (U.open !== r.tegel) this._allesUit(); U.open = r.tegel;
      if (!this._regelNu(r, w).er) this._allesAan(); if (r.laag !== 'zicht') U.laag[r.tegel + ':' + r.laag] = true; if (r.vorm === 'paal' && this._paalMist(w).length) U.edit[x] = true; U.hier = x; this._render();
      var el = this._pop && this._pop.shadowRoot.querySelector('[data-regel="' + x + '"]'), knop = el && el.querySelector('button:not(.i),input,select'); if (el && el.scrollIntoView) el.scrollIntoView({ block: 'center' }); if (knop && knop.focus) knop.focus({ preventScroll: true });
      clearTimeout(this._th); this._th = setTimeout(function () { U.hier = null; if (U.open) self._tekenPop(); }, 2500);
    }

    // ---- writing: always the entity, or the command of the installation for a source
    _roep(a, b, c) { if (a !== '@ws' && !MAG.test(c.entity_id || '')) return; var h = this._h; if (h.evVang) h.callService(a, b, c); else { var self = this; evUitslag([stuur(h, [a, b, c])], function (u) { if (!u.ok) { evZeg(h, self._c, self._foutNamen([[a, b, c]]), u.stil ? { stil: true } : u.mis[0][1]); self._waar(); } }); } }
    _schrijf(k, v) {
      var m = this._meta(k), id = m.id; if (this._lees1(k)) return;
      if (m.bron) {
        var b = m.bron, car = { car: /^charger/.test(m.wie) ? this._autoBij(m.wie) : m.wie || 'ev1' };
        if (b.soort === 'sensor') this._roep('@ws', 'hesc_v4/setup/source', Object.assign({ key: b.key, entity_id: v || '' }, car));
        else if (b.soort === 'waarden') this._roep('@ws', 'hesc_v4/setup/value', Object.assign({ key: b.key, value: String(v) }, car));
        else this._roep('@ws', 'hesc_v4/setup/choice', Object.assign({ key: b.key, value: v }, b.key === 'no_solar' && !v && this._U.wasZon ? { restore: this._U.wasZon } : {}));
        return;
      }
      if (!id) return;
      if (m.soort === 'switch') this._roep('switch', v ? 'turn_on' : 'turn_off', { entity_id: id });
      else if (m.soort === 'select') this._roep('select', 'select_option', { entity_id: id, option: String(v) });
      else if (m.soort === 'number') this._roep('number', 'set_value', { entity_id: id, value: +Number(v).toFixed(6) });
      else if (m.soort === 'text') this._roep('text', 'set_value', { entity_id: id, value: String(v) });
    }
    _stap(k, d, basis) {
      var a = this._at(this._meta(k).id), min = Number(a.min), max = Number(a.max), st = ctAttr(a) ? Math.max(Number(a.step) || 0, 0.001) : eurAttr(a) ? Math.max(Number(a.step) || 0, 0.01) : Number(a.step) || 1, v = basis === undefined ? this._w(k) : basis; if (v === null) return;
      this._schrijf(k, Math.min(max, Math.max(min, +(Math.round((v + d * st) / st) * st).toFixed(6))));
    }
    // ---- a tap: nothing to change, a question first, or at once with Undo
    _tikSoort(d, a, b) {
      if (d === 'stuur') return b === 'false' ? 'vraag' : 'direct'; if (d === 'ems') return b === 'true' ? 'direct' : 'vraag'; if (d === 'gekozen' && !b) return 'vraag'; return IN_TIK[d];
    }
    _doe(d, a, b, el) {
      var self = this, s = this._tikSoort(d, a, b); if (d === 'stuur' && (b === 'true') === this._w('shadow_mode')) return false;  // is on this already
      if (s === 'vraag') { this._stelVraag(this._vraagWat(d, a, b, el), el, function (x) { if (self._echt(function () { return this._voer(d, a, b, x); }) !== false) self._render(); }); return false; }
      return s === 'direct' ? this._metTerug(function () { return this._voer(d, a, b, el); }) : this._voer(d, a, b, el);
    }
    _stelVraag(w, el, doe) {
      if (!w || this._vraag) return; var self = this, L = this._Lx();
      this._vraag = vraagVenster({ L: L, licht: licht(this._h), kop: w.kop, tekst: w.tekst, rijen: w.rijen, altijd: w.altijd, ja: w.ja, rood: w.rood, klaar: function (ja) {
        self._vraag = null; if (!self._U.open && !self.isConnected) return; self._render(); var R = self._pop ? self._pop.shadowRoot : self.shadowRoot;
        if (ja) doe(self._zelfde(R, el) || el); self._focusOp(R, el);
      } });
    }
    _zelfde(R, el) {  // the same control after a redraw
      if (!el || !el.dataset || !R) return null; var q = el.dataset, s = q.d ? '[data-d="' + q.d + '"]' : q.c ? '[data-c="' + q.c + '"]' : ''; if (!s) return null;
      return Array.prototype.filter.call(R.querySelectorAll(s), function (x) { return x.dataset.a === q.a && (x.dataset.b === q.b || x.getAttribute('role') === 'switch' || q.d === 'ongedaan'); })[0] || null;
    }
    _focusOp(R, el) {
      if (!R || (el && el.isConnected && R.activeElement === el)) return; var x = this._zelfde(R, el);
      if (!x || x.disabled) { var rg = el && el.dataset && x && x.closest('[data-regel],.stdb'); x = (rg && rg.querySelector('button:not([disabled]),select:not([disabled])')) || (R.activeElement ? null : (el && el.dataset && el.dataset.d === 'std' && (R.querySelector('.std:not(.wis) [data-d="std"]') || R.querySelector('.std'))) || R.querySelector('.terug')); }  // a block that is on standard now is gone: stay at that place
      if (x) x.focus({ preventScroll: true });
    }
    _vang(f, droog) {  // the services f would call, without calling them; ``droog``: without anything else happening either
      var h = this._h, U0 = this._U, uit = [], nep = Object.create(h), r;
      Object.defineProperty(nep, 'callService', { value: function (a, b, c) { uit.push([a, b, c]); return Promise.resolve(); } }); Object.defineProperty(nep, 'evVang', { value: true }); this._h = nep;
      if (droog) { this._stil = true; this._U = Object.assign({}, U0); ['laag', 'edit'].forEach(function (k) { this._U[k] = Object.assign({}, U0[k]); }, this); }
      try { r = f.call(this); } finally { if (this._h === nep) this._h = h; if (droog) { this._U = U0; this._stil = false; } }
      return { calls: uit, r: r };
    }
    _verandert(calls, alles) {  // what these calls really change: {volg: keys, zelf: keys written by the calls themselves, na: new values, voor: values now}; ``alles``: also what stays the same
      var self = this, na = {}, voor = {}, volg = [], zelf = [], veld = function (k, v) { if (!self._M[k] || self._weg(k)) return; if (volg.indexOf(k) < 0) volg.push(k); if (zelf.indexOf(k) < 0) zelf.push(k); na[k] = v; if (!(k in voor)) voor[k] = self._w(k); };
      calls.forEach(function (c) {
        var x = c[2] || {}, k = self._op[x.entity_id];
        if (c[0] === '@ws') { Object.keys(self._M).filter(function (q) { var m = self._M[q]; return m.bron && m.bron.key === x.key && (!m.wie || m.wie === x.car || (/^charger/.test(m.wie) && self._autoBij(m.wie) === x.car && self._palen().indexOf(m.wie) >= 0)); }).forEach(function (q) { veld(q, x.entity_id !== undefined ? x.entity_id || '' : x.value); }); }
        else if (c[0] === 'switch') veld(k, c[1] === 'turn_on'); else if (c[0] === 'number') veld(k, Number(x.value)); else if (c[0] === 'select') veld(k, String(x.option)); else if (c[0] === 'text') veld(k, String(x.value));
        else if (k === 'settings_reset') Object.keys(self._c.afstelling || {}).forEach(function (g) { self._concreet(g, '').forEach(function (q) { veld(q, self._c.afstelling[g]); }); });
      });
      var anders = function (k) { var a = voor[k], b = na[k]; return typeof b === 'number' ? a === null || a === undefined || Math.abs(a - b) > 1e-6 : a !== b; };
      return { na: na, voor: voor, zelf: zelf.filter(anders), volg: alles ? volg : volg.filter(anders) };
    }
    // the words of a change: [name] and [value], the same names and values as on the rows
    _regelVan(k) { var g = inGen(k); return (this._c.regels || []).filter(function (r) { return r.velden.indexOf(k) >= 0 || r.velden.indexOf(g) >= 0; })[0] || null; }
    _rijNaam(k) {
      var r = this._regelVan(k), n = this._nm(k), w = this._wieIs(k), wie = w && (/^ev/.test(w) ? this._autos().length > 1 : this._palen().length > 1) ? this._naamVan(w) + ', ' : ''; if (k === 'shadow_mode' || /_notify_services$/.test(k)) n = r.naam;
      else if (r) n = r.velden.length === 1 || r.naam.toLowerCase() === n.toLowerCase() ? r.naam : r.naam + ', ' + this._klein(n); return wie ? wie + this._klein(n) : n;
    }
    _waardeTekst(k, v) {
      var L = this._Lx(), m = this._meta(k), self = this; if (k === 'shadow_mode') return v ? L('Schaduw', 'Shadow', 'Schatten') : L('Sturen', 'Control', 'Steuern');
      if (typeof v === 'boolean') return v ? L('aan', 'on', 'an') : L('uit', 'off', 'aus'); if (m.soort === 'number') return this._getal(k, v); if (m.soort === 'select') { var o = this._uur(k, v), u = this._at(m.id).unit_of_measurement; return o + (u && /^\d+$/.test(o) ? ' ' + u : /_a$|_amps$/.test(k) && /^\d+$/.test(o) ? ' A' : ''); }
      if (m.kind === 'datum') return this._datum(v) || v || L('leeg', 'empty', 'leer'); if (/_notify_services$/.test(k)) return String(v || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean).map(function (x) { return self._telNaam(x); }).join(', ') || L('geen telefoon', 'no phone', 'kein Telefon');
      if (m.soort === '@sensor' || m.pick) return String(v || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean).map(function (x) { return (self._sensor(x) || { naam: x }).naam; }).join(', ') || L('leeg', 'empty', 'leer'); return v ? String(v) : L('leeg', 'empty', 'leer');
    }
    _rijen(calls) { var self = this, L = this._Lx(), v = this._verandert(calls); return v.volg.map(function (k) { return self._rijNaam(k) + ': ' + self._waardeTekst(k, v.voor[k]) + L(' wordt ', ' becomes ', ' wird ') + self._waardeTekst(k, v.na[k]); }); }
    _vraagWat(d, a, b, el) {  // the question of a button: {kop, tekst, ja, rood, rijen: function () -> what changes}
      var self = this, L = this._Lx(), rijen = function () { return self._rijen(self._vang(function () { this._voer(d, a, b, el); }, true).calls); }, V = L('Je huidige instellingen worden vervangen. De app maakt eerst een back-up.', 'Your current settings are replaced. The app makes a back-up first.', 'Deine jetzigen Einstellungen werden ersetzt. Die App erstellt zuerst eine Sicherung.');
      switch (d) {
        case 'stuur': return { kop: L('Sturen aanzetten?', 'Switch on Steer?', 'Steuern einschalten?'), tekst: [L('EV-Control Pro start en stopt het laden dan echt.', 'EV-Control Pro will then really start and stop charging.', 'EV-Control Pro startet und stoppt das Laden dann wirklich.')], ja: L('Sturen aanzetten', 'Switch on Steer', 'Steuern einschalten') };
        case 'ems': var e = window.HescPaneel && window.HescPaneel.emsUit(this._h); return e || { kop: L('Aansluiten op EMS uitzetten?', 'Switch off Connect to EMS?', 'Mit EMS verbinden ausschalten?'), tekst: [], ja: L('Ja, zet uit', 'Yes, switch off', 'Ja, ausschalten') };
        case 'std': return { kop: this._T[a].naam + L(': terug naar standaard?', ': back to standard?', ': zurück auf Standard?'), tekst: [L('Andere instellingen blijven staan.', 'Other settings stay as they are.', 'Andere Einstellungen bleiben.')].concat(a === 'contract' && this._profiel() && this._dyn() ? [L('Dit zijn de beginwaarden van de app, niet die van ', 'These are the start values of the app, not those of ', 'Das sind die Startwerte der App, nicht die von ') + this._profiel().naam + L('. Wil je die van je leverancier, kies dan Opnieuw toepassen.', '. If you want those of your supplier, choose Apply again.', '. Willst du die deines Anbieters, wähle Erneut anwenden.')] : []), ja: L('Ja, zet terug', 'Yes, put back', 'Ja, zurücksetzen'), rijen: rijen };
        case 'levopnieuw': return this._levVraag(this._w('contract_leverancier'), true);
        case 'gekozen': return { kop: this._rijNaam(a) + L(': leegmaken?', ': clear?', ': leeren?'), tekst: [L('EV-Control Pro rekent dan zonder deze sensor.', 'EV-Control Pro then calculates without this sensor.', 'EV-Control Pro rechnet dann ohne diesen Sensor.')], ja: L('Ja, maak leeg', 'Yes, clear', 'Ja, leeren'), rijen: rijen };
        case 'actie':
          if (a === 'settings_backup') return { kop: L('Back-up maken?', 'Make a back-up?', 'Sicherung erstellen?'), tekst: [L('De app bewaart al je instellingen van nu. Terugzetten gebruikt daarna deze back-up.', 'The app stores all your settings as they are now. Put back then uses this back-up.', 'Die App speichert alle deine jetzigen Einstellungen. Zurücksetzen verwendet danach diese Sicherung.')], ja: L('Ja, maak back-up', 'Yes, make back-up', 'Ja, erstellen') };
          if (a === 'settings_restore') return { kop: L('Back-up van ', 'Put back the back-up of ', 'Sicherung vom ') + this._backupTekst() + L(' terugzetten?', '?', ' zurücksetzen?'), tekst: [V], ja: L('Ja, zet terug', 'Yes, put back', 'Ja, zurücksetzen') };
          if (a === 'settings_reset') return { kop: L('Afstelling terug naar standaard?', 'Tuning back to standard?', 'Abstimmung zurück auf Standard?'), tekst: [L('De app maakt eerst een back-up. Je contract, auto en sensoren blijven staan.', 'The app makes a back-up first. Your contract, car and sensors stay as they are.', 'Die App erstellt zuerst eine Sicherung. Dein Vertrag, Auto und deine Sensoren bleiben.')], ja: L('Ja, zet terug', 'Yes, put back', 'Ja, zurücksetzen'), rijen: rijen };
          if (a === 'take_over_v3') return { kop: L('Instellingen van versie 3 overnemen?', 'Take over the settings of version 3?', 'Einstellungen von Version 3 übernehmen?'), tekst: [V], ja: L('Ja, neem over', 'Yes, take over', 'Ja, übernehmen') };
          if (a === 'charger_search') return { kop: L('Sensoren van de laadpaal opnieuw zoeken?', 'Search the sensors of the charger again?', 'Sensoren der Wallbox neu suchen?'), tekst: [L('EV-Control Pro vult alleen in wat nog leeg is.', 'EV-Control Pro only fills in what is still empty.', 'EV-Control Pro füllt nur aus, was noch leer ist.')], ja: L('Ja, zoek', 'Yes, search', 'Ja, suchen') };
          if (a === 'notify_test') return { kop: L('Testbericht sturen?', 'Send a test message?', 'Testnachricht senden?'), tekst: [L('Naar: ', 'To: ', 'An: ') + this._waardeTekst('ev1_notify_services', this._w('ev1_notify_services')) + '.'], ja: L('Ja, stuur', 'Yes, send', 'Ja, senden') };
          return { kop: L('Eerste start opnieuw doorlopen?', 'Go through the first start again?', 'Ersten Start erneut durchlaufen?'), tekst: [L('Je instellingen blijven staan tot je aan het eind op Opslaan tikt.', 'Your settings stay as they are until you tap Save at the end.', 'Deine Einstellungen bleiben, bis du am Ende auf Speichern tippst.')], ja: L('Ja, doorlopen', 'Yes, go through it', 'Ja, durchlaufen') };
      }
      return null;
    }
    _pas(naam) {  // a supplier: the name and all its values, only what can be changed here
      var self = this, p = ((this._cm || {}).profielen || []).filter(function (x) { return x.naam === naam; })[0], w; this._schrijf('contract_leverancier', naam || '');
      if (!p) { ['contract_btw', 'contract_energiebelasting'].forEach(function (k) { if (self._std(k) !== undefined) self._schrijf(k, self._std(k)); }); return; }  // no profile: the VAT and the energy tax of the country
      w = cmWaarden(p); Object.keys(w).forEach(function (id) { var k = self._op[id]; if (k) self._schrijf(k, w[id]); else { var d = id.split('.')[0]; self._roep(d, d === 'number' ? 'set_value' : d === 'switch' ? (w[id] ? 'turn_on' : 'turn_off') : 'select_option', d === 'number' ? { entity_id: id, value: w[id] } : d === 'switch' ? { entity_id: id } : { entity_id: id, option: w[id] }); } });
    }
    _levVraag(naam, opnieuw) {
      var self = this, L = this._Lx(), p = ((this._cm || {}).profielen || []).filter(function (x) { return x.naam === naam; })[0], doe = function () { return self._vang(function () { if (naam === '@zelf') this._schrijf('contract_leverancier', ''); else this._pas(naam); }, true).calls; };
      return { kop: !p ? L('Zonder leveranciersprofiel verder?', 'Continue without a supplier profile?', 'Ohne Anbieterprofil weiter?') : L('Profiel ', 'Apply profile ', 'Profil ') + p.naam + (opnieuw ? L(' opnieuw toepassen?', ' again?', ' erneut anwenden?') : L(' toepassen?', '?', ' anwenden?')), tekst: p ? [L('Vergelijk het met je eigen contract.', 'Compare it with your own contract.', 'Vergleiche es mit deinem eigenen Vertrag.')] : [], ja: L('Ja, pas toe', 'Yes, apply', 'Ja, anwenden'), rijen: function () { return self._rijen(doe()); } };
    }
    _metTerug(f) {
      var v = this._vang(f), h = this._h, self = this, vn = this._vn; if (!v.calls.length) return v.r;
      if (h.connected === false) { evZeg(h, this._c, this._foutNamen(v.calls), { geen: true }, !!this._od); this._waar(); return v.r; }
      var w = this._verandert(v.calls), los = v.calls.length > 1 ? v.calls.map(function (c) { return self._verandert([c]); }) : [w];
      evUitslag(v.calls.map(function (c) { return stuur(h, c); }), function (u) {  // (23-12-2026) the bar with Undo only comes when Home Assistant did it; else the app says what was not changed
        if (u.stil) { evZeg(h, self._c, self._foutNamen(v.calls), { stil: true }, !!self._od); return; } if (u.laat) evWeg();
        if (!u.ok) {
          var mis = u.mis.map(function (x) { return x[0]; }), goed = los.filter(function (x, i) { return mis.indexOf(i) < 0; });
          evZeg(h, self._c, self._foutNamen(v.calls.filter(function (c, i) { return mis.indexOf(i) >= 0; })), u.mis[0][1], !!(self._od || goed.length)); self._waar(); if (!goed.length) return;
          w = goed.reduce(function (a, b) { return { na: Object.assign({}, a.na, b.na), voor: Object.assign({}, b.voor, a.voor), zelf: a.zelf.concat(b.zelf), volg: a.volg.concat(b.volg) }; }, { na: {}, voor: {}, zelf: [], volg: [] });
        }
        if (self._U.open && self._vn === vn) self._zetBalk(w);
      });
      return v.r;
    }
    _foutNamen(calls) { var self = this; return calls.map(function (c) { var k = c[0] === '@ws' ? self._verandert([c], true).volg[0] : self._op[(c[2] || {}).entity_id]; return k ? (self._meta(k).soort === 'button' ? self._regelVan(k).naam : self._rijNaam(k)) : ''; }); }
    _waar() { if (!this.shadowRoot || !this._h) return; this._render(); evHerstel(this._pop && this._pop.shadowRoot); }  // after a refusal: the screen shows what is true again
    _echt(f) {  // runs f for real (after Yes); what says that it worked only shows when Home Assistant took everything
      var self = this, h = this._h, ps = [], cs = [], nep, r; if (h.connected === false) { var v = this._vang(f, true); if (v.calls.length) { evZeg(h, this._c, this._foutNamen(v.calls), { geen: true }); return v.r; } }
      nep = Object.create(h); Object.defineProperty(nep, 'callService', { value: function (a, b, c) { var q = stuur(h, [a, b, c]); ps.push(q); cs.push([a, b, c]); return q; } }); Object.defineProperty(nep, 'evVang', { value: true });
      this._h = nep; this._houd = { tekst: '' }; try { r = f.call(this); } finally { if (this._h === nep) this._h = h; } var hd = this._houd; this._houd = null;
      evUitslag(ps, function (u) {
        if (u.ok) { if (u.laat) evWeg(); if (hd.tekst) { self._toast(hd.tekst); if (ps.some(function (q) { return q && q.then; }) && self._U.open) self._tekenPop(); } return; }
        evZeg(h, self._c, self._foutNamen(cs.filter(function (c, i) { return u.stil || u.mis.some(function (x) { return x[0] === i; }); })), u.stil ? { stil: true } : u.mis[0][1], !!self._od); if (u.stil) return; self._U.gedrukt = ''; self._U.sent = 0; self._waar();
      });
      return r;
    }
    _zetBalk(w) {
      var od = this._od, sl = w.zelf.slice().sort().join(), self = this; if (!w.volg.length) return;
      if (od && od.sleutel === sl) { w.volg.forEach(function (k) { if (!(k in od.voor)) od.voor[k] = w.voor[k]; od.na[k] = w.na[k]; }); } else od = { sleutel: sl, voor: w.voor, na: w.na };  // quick taps on the same setting are one change: back to the value of before the first tap
      od.volg = Object.keys(od.na).filter(function (k) { return JSON.stringify(od.na[k]) !== JSON.stringify(od.voor[k]); }); clearTimeout(this._odT); this._od = null;
      if (od.volg.length) { od.eerst = od.volg.filter(function (k) { return w.zelf.indexOf(k) >= 0; })[0] || od.volg[0]; od.tekst = this._nuTekst(od, od.na); this._od = od; this._U.toast = ''; this._odT = setTimeout(function () { self._balkKlaar(); }, BALK_MS); this._zeg(od.tekst + '. ' + this._Lx()('Ongedaan maken kan nog 10 seconden.', 'You can undo it for 10 seconds.', 'Rückgängig machen geht noch 10 Sekunden.')); }
      this._toonBalk();
    }
    _nuTekst(od, w, terug) {
      var L = this._Lx(), k = od.eerst, naam = this._rijNaam(k), aanuit = typeof w[k] === 'boolean' && k !== 'shadow_mode', wt = this._waardeTekst(k, w[k]);
      if (/^contract_(contract|vast)_soort$/.test(k)) { var q = function (x) { return x in w ? w[x] : this._w(x); }.bind(this); naam = this._regelVan(k).naam; wt = this._soortNaam(q('contract_contract_soort') === 'dynamisch' ? 'dynamisch' : q('contract_vast_soort') === 'variabel' ? 'variabel' : 'vast'); }
      if (wt === L('leeg', 'empty', 'leer')) return naam + (terug ? L(' is weer leeg', ' is empty again', ' ist wieder leer') : L(' is nu leeg', ' is now empty', ' ist jetzt leer'));
      return naam + (terug ? L(' staat weer ', ' is back ', aanuit ? ' ist wieder ' : ' steht wieder ') : L(' staat nu ', ' is now ', aanuit ? ' ist jetzt ' : ' steht jetzt ')) + (aanuit ? '' : L('op ', terug ? 'to ' : '', 'auf ')) + wt;
    }
    _zeg(tx) { var s = this._stem; clearTimeout(this._zt); if (s) { s.textContent = ''; this._zt = setTimeout(function () { s.textContent = tx; }, 60); } }
    _balkWeg() { clearTimeout(this._odT); this._od = null; }
    _balkKlaar() {  // the ten seconds are over; not while the button has the focus
      var self = this, R = this._pop && this._pop.shadowRoot, a = R && R.activeElement; if (a && a.dataset && a.dataset.d === 'ongedaan') { this._odT = setTimeout(function () { self._balkKlaar(); }, 3000); return; }
      this._balkWeg(); this._toonBalk();
    }
    _toonBalk() {  // only the bar itself: what stands in the window is not drawn again for it
      var R = this._pop && this._pop.shadowRoot, od = this._od, x = R && R.querySelector('[data-balk]'), L = this._Lx(), pop = R && R.querySelector('.pop'); if (!pop) return;
      pop.classList.toggle('metbalk', !!od); if (!od) { if (x) x.remove(); return; }
      if (!x) { x = document.createElement('div'); x.setAttribute('data-balk', '1'); R.appendChild(x); } x.className = 'balkje ind' + this._licht();
      var h = '<span>' + esc(od.tekst) + '</span>' + (this._terugCalls(od).length ? this._knop('ongedaan', '', esc(L('Ongedaan maken', 'Undo', 'Rückgängig machen')), 'btn t', ' aria-label="' + esc(L('Ongedaan maken: ', 'Undo: ', 'Rückgängig machen: ') + od.tekst) + '"') : ''); if (x.__h !== h) { x.__h = h; x.innerHTML = h; }
    }
    _terugCalls(od) {  // what puts the values of before back; the kind of contract first
      var ks = od.volg.slice().sort(function (a, b) { return (b === 'contract_contract_soort') - (a === 'contract_contract_soort'); }), voor = od.voor; if (stuur.was) this._U.wasZon = stuur.was;
      return this._vang(function () { ks.forEach(function (k) { if (voor[k] !== null && voor[k] !== undefined) this._schrijf(k, voor[k]); }, this); }, true).calls;
    }
    _ongedaan() {
      var od = this._od, h = this._h, q; if (!od) return; q = this._terugCalls(od); this._balkWeg();
      var self = this, n0 = q.length, mis = [], fout, tx = this._nuTekst(od, od.voor, true);
      if (h.connected === false) { evZeg(h, this._c, this._foutNamen(q), { geen: true }); return; }
      var klaar = function () {  // "is back to" only when Home Assistant put it back
        if (mis.length) { evZeg(h, self._c, self._foutNamen(mis), fout); self._waar(); return; } self._toast(tx); self._zeg(tx); if (self._U.open) self._tekenPop();
      };
      var volgende = function () { var c = q.shift(); if (!c) { if (n0) klaar(); return; } evUitslag([stuur(h, c)], function (u) { if (u.stil) { evZeg(h, self._c, self._foutNamen([c]), { stil: true }); return; } if (u.laat) evWeg(); if (!u.ok) { mis.push(c); fout = u.mis[0][1]; } volgende(); }); }; volgende();  // one after the other: a rule comes after the kind of contract
    }
    _voer(d, a, b, el) {  // what a tap does, without asking; false: nothing to draw again
      var self = this, U = this._U, L = this._Lx(), B2 = window.HescPaneel || {};
      switch (d) {
        case 'open': this._openVenster(a); this._render(); var tg = this._pop && this._pop.shadowRoot.querySelector('.terug'); if (tg) tg.focus({ preventScroll: true }); return false;
        case 'dicht': this._sluitVenster(); return false;
        case 'laag': U.laag[a] = !U.laag[a]; break;
        case 'naar': this._naar(a); return false;
        case 'zoekleeg': U.zoek = ''; var zf = this.shadowRoot.querySelector('[data-q="zoek"]'); if (zf) { zf.value = ''; zf.focus(); } break;
        case 'info': var u = this._uitlegTekst(a); infoVenster(document.body, { terug: B.terugTekst(L).replace(/^‹ /, ''), sluiten: L('Sluiten', 'Close', 'Schließen') }, u[0], u[1], this._h); return false;
        case 'zet': var m = this._meta(a), v = m.soort === 'switch' || m.soort === '@ja' ? b === 'true' : b; if (this._w(a) !== v) this._schrijf(a, v); break;
        case 'stuur': this._schrijf('shadow_mode', b === 'true'); break;
        case 'ems': this._schrijf('connect_to_ems', b === 'true'); break;
        case 'csoort': if (b !== 'dynamisch' && this._w('contract_vast_soort') !== b) this._schrijf('contract_vast_soort', b); var cs = b === 'dynamisch' ? b : 'vast'; if (this._w('contract_contract_soort') !== cs) this._schrijf('contract_contract_soort', cs); break;
        case 'levterug': var lw = this._profiel(); lw = lw && cmWaarden(lw)[this._meta(a).id]; if (lw !== undefined && lw !== null) this._schrijf(a, lw); break;
        case 'levopnieuw': this._pas(this._w('contract_leverancier')); this._toast(L('Het profiel is opnieuw toegepast.', 'The profile was applied again.', 'Das Profil wurde erneut angewendet.')); break;
        case 'belja': this._schrijf('contract_prijs_basis', 'all-in'); break;
        case 'belnee': this._schrijf('contract_prijs_basis', this._w('contract_prijs_basis') === 'excl' ? 'excl' : 'incl'); break;
        case 'fasenja': var ps = (this._vind || {}).phase_set || {}; ['1', '2', '3'].forEach(function (i) { var k = 'src_grid_power_l' + i + '_sensor', q = ps[self._meta(k).bron.key]; if (q) self._schrijf(k, q); }); break;
        case 'alles': if (U.alles) this._allesUit(); else this._allesAan(); break;
        case 'stap': var tq = U.num === a ? U.typ : null, te = tq && this._typEl(), tr = te && te.value !== tq.start ? this._lees(a, te.value) : null;
          if (tr && tr.v === undefined) { tq.v = te.value; tq.fout = tr; break; } if (tq) this._numWeg(); this._stap(a, Number(b), tr ? tr.v : undefined); break;  // plus and minus go on from what was typed
        case 'typ': U.num = a; var ts = this._numStart(a); U.typ = { c: 'getal', a: a, start: ts, v: ts, fout: null }; break;
        case 'numja': this._numWeg(); this._schrijf(a, Number(b)); break;
        case 'numlaat': this._numWeg(); break;
        case 'numzelf': var tz = this._typEl(); if (tz) { tz.focus(); tz.select(); } return false;
        case 'kies': this._kiesOpen(U.kies === a ? null : a); break;
        case 'zoekalle': U.kiesalle = true; U.kiesn = KIES_MAX; break;
        case 'kiesmeer': U.kiesn = (U.kiesn || KIES_MAX) + KIES_MAX; break;
        case 'opnieuw': this._zoekBron(a, true); break;
        case 'gekozen': this._schrijf(a, b); U.kies = null; break;
        case 'lijst': case 'waarde': var dl = this._delen(a); this._schrijf(a, (dl.indexOf(b) >= 0 ? dl.filter(function (x) { return x !== b; }) : dl.concat([b])).join(', ')); break;
        case 'tel': var dt = this._delen(a + '_notify_services'); this._schrijf(a + '_notify_services', (dt.indexOf(b) >= 0 ? dt.filter(function (x) { return x !== b; }) : dt.concat([b])).join(', ')); break;
        case 'pas': U.edit[a] = !U.edit[a]; U.kies = null; this._numWeg(); break;
        case 'auto': var da = String(a).split('@'); this._velden(this._R[da[0]], da[1]).forEach(function (k) { if (!self._isAuto(k)) self._schrijf(k, self._std(k)); }); break;
        case 'std': this._afwijk(a).forEach(function (k) { self._schrijf(k, self._std(k)); }); this._toast(this._T[a].naam + L(' staat weer op standaard.', ' is back to standard.', ' steht wieder auf Standard.')); break;
        case 'erbij': this._los(a === 'car' ? L('Auto toevoegen', 'Add a car', 'Auto hinzufügen') : L('Laadpaal toevoegen', 'Add a charger', 'Wallbox hinzufügen'), 'hesc-v4-first-start', { add: a === 'car' ? true : 'charger' }); return false;
        case 'stapvoor': var fe = this._los(L('Stap voor stap instellen', 'Set up step by step', 'Schritt für Schritt einstellen'), 'hesc-v4p-fields', { rows: [a === 'batwiz' ? { type: 'batwiz' } : { type: 'wiz', wiz: a }] }), kn = fe && fe.shadowRoot && fe.shadowRoot.querySelector('.bwb'); if (kn) kn.click(); return false;
        case 'weghalen': this._weghaal(a, el); return false;
        case 'deel': this._deelMaak(a); break;
        case 'deeltoon': this._deelToon(); return false;
        case 'actie':
          if (a === 'start') { if (!this._stil && B2.opnieuw) B2.opnieuw(this._h.evVang ? Object.getPrototypeOf(this._h) : this._h); return false; }
          this._roep('button', 'press', { entity_id: this._meta(a).id });
          this._toast({ settings_backup: L('Back-up gemaakt.', 'Back-up made.', 'Sicherung erstellt.'), settings_restore: L('Back-up teruggezet.', 'Back-up put back.', 'Sicherung zurückgesetzt.'), settings_reset: L('De afstelling staat weer op standaard.', 'The tuning is back to standard.', 'Die Abstimmung steht wieder auf Standard.'), take_over_v3: L('De instellingen van versie 3 zijn overgenomen.', 'The settings of version 3 were taken over.', 'Die Einstellungen von Version 3 wurden übernommen.'), charger_search: L('EV-Control Pro heeft opnieuw gezocht.', 'EV-Control Pro has searched again.', 'EV-Control Pro hat erneut gesucht.'), notify_test: L('Testbericht verstuurd. Kijk op je telefoon.', 'Test message sent. Look at your phone.', 'Testnachricht gesendet. Sieh auf dein Telefon.') }[a] || ''); break;
        case 'ongedaan': this._ongedaan(); break;
        default: return false;
      }
      return true;
    }
    _los(titel, element, config) {  // a part of the app that has its own card (the first start, step by step) in a window on top
      if (!customElements.get(element)) return null; var self = this, tk, el = document.createElement(element), pop = B.popVenster({ h: this._h, titel: titel, breed: 760, klaar: function () { clearInterval(tk); window.removeEventListener('hesc-v4-close', weg); if (self._h) self._render(); } }), weg = function () { pop.dicht(); }; pop.el.style.zIndex = Z_POP + 1;
      el.setConfig(config); el.hass = this._h; pop.body.appendChild(el); tk = setInterval(function () { if (self._h && el.hass !== self._h) el.hass = self._h; }, 1000); window.addEventListener('hesc-v4-close', weg); return el;
    }
    _weghaal(wat, el) {  // taking a car or a charger away: EV-Control Pro first says what would go, then asks
      var self = this, L = this._Lx(), h = this._h, auto = wat === 'car', id = auto ? 'ev2' : 'charger2', type = auto ? 'hesc_v4/setup/remove_car' : 'hesc_v4/setup/remove_charger', msg = function (x) { var m = { type: type }; m[wat] = id; return Object.assign(m, x); }, naam = this._naamVan(id), mis = function (e) { evZeg(h, self._c, [naam], e); };
      evWs(h, msg({ check_only: true })).then(function (p) {
        p = p || {}; var over = (p.cars_moved_to_charger1 || []).map(function (e) { return self._naamVan(e); }), n = (p.entities || []).length;
        self._stelVraag({ kop: naam + L(' weghalen?', ' take away?', ' entfernen?'), rood: true, ja: L('Ja, haal weg', 'Yes, take away', 'Ja, entfernen'), tekst: [auto ? L('Planning, laadkosten en instellingen van deze auto verdwijnen uit EV-Control Pro.', 'Planning, charging costs and settings of this car disappear from EV-Control Pro.', 'Planung, Ladekosten und Einstellungen dieses Autos verschwinden aus EV-Control Pro.') + (p.charger_removed ? L(' Laadpaal 2 gaat mee.', ' Charger 2 goes too.', ' Wallbox 2 geht mit.') : '') : L('EV-Control Pro stuurt deze laadpaal dan niet meer en de instellingen ervan verdwijnen.', 'EV-Control Pro then no longer controls this charger and its settings disappear.', 'EV-Control Pro steuert diese Wallbox dann nicht mehr und ihre Einstellungen verschwinden.') + (over.length ? ' ' + over.join(', ') + L(' laadt daarna op laadpaal 1.', ' then charges on charger 1.', ' lädt danach an Wallbox 1.') : ''),
          n ? n + L(' onderdelen in Home Assistant verdwijnen.', ' parts in Home Assistant disappear.', ' Teile in Home Assistant verschwinden.') : '', L('Dit is niet terug te draaien. Maak eerst een back-up.', 'This cannot be undone. Make a back-up first.', 'Das lässt sich nicht rückgängig machen. Erstelle zuerst eine Sicherung.')].filter(Boolean) }, el, function () {
          evWs(h, msg({})).then(function () { self._toast(naam + L(' is weggehaald. EV-Control Pro start zichzelf opnieuw.', ' was taken away. EV-Control Pro reloads itself.', ' wurde entfernt. EV-Control Pro lädt sich neu.')); self._render(); }, mis); });
      }, mis);
    }
    _wijzig(el) {  // a field that changed: a supplier asks first, the rest goes in at once with Undo
      var self = this, v = el.value, nu = this._w('contract_leverancier'), w = el.dataset.c === 'lev' && (v !== '@zelf' || nu) ? this._levVraag(v) : null;
      if (w && w.rijen().length) { this._stelVraag(w, el, function () { self._echt(function () { this._wijzig1({ dataset: { c: 'lev' }, value: v }); }); self._render(); }); return; }
      this._metTerug(function () { this._wijzig1(el); });
    }
    _typEl() { var q = this._U.typ, R = this._pop && this._pop.shadowRoot; return q && R ? R.querySelector('[data-c="' + q.c + '"]' + (q.a ? '[data-a="' + q.a + '"]' : '')) : null; }
    _numWeg() { var te = this._typEl(); if (te) te.__evKlaar = te.value; this._U.num = this._U.typ = null; if (TYP.veld && TYP.veld.van === this) TYP.veld = null; }
    _typMeld() {  // after every redraw: the typed text stands in the field again, and a tap somewhere else first processes it
      var self = this, q = this._U.typ, el = this._typEl(); if (!el) { if (TYP.veld && TYP.veld.van === this) TYP.veld = null; return; } if (this._pop.shadowRoot.activeElement === el) q.v = el.value; else if (el.value !== q.v) el.value = q.v;
      TYP.veld = { van: this, el: el, klaar: function () { return self._typKlaar(); }, eigen: function (pad) { return pad.some(function (n) { var d = n.dataset || {}; return /^num/.test(d.d || '') || d.d === 'info' || (d.d === 'stap' && d.a === q.a); }); } };
    }
    _typKlaar() {  // processes what was typed; false: it is not right, the field stays open and says why
      var U = this._U, q = U.typ, el = this._typEl(), r; if (!q) return true; if (!el) { this._numWeg(); return true; } q.v = el.value;
      if (q.c !== 'getal') { U.typ = TYP.veld = null; if (q.v !== q.start) { el.__evKlaar = q.v; this._wijzig(el); } return true; }
      if (q.v === q.start) { this._numWeg(); this._render(); return true; }
      r = this._lees(q.a, q.v);
      if (r.v === undefined) { var nieuw = !q.fout; q.fout = r; this._tekenPop(); el = this._typEl(); if (nieuw && el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' }); return false; }
      this._numWeg(); this._metTerug(function () { this._schrijf(q.a, r.v); }); this._render(); return true;
    }
    _wijzig1(el) { var c = el.dataset.c, U = this._U, v = el.value; if (c === 'zet') this._schrijf(el.dataset.a, typeof v === 'string' ? v.trim() : v); else if (c === 'lev') { if (v === '@zelf') { U.zelflev = true; this._schrijf('contract_leverancier', ''); } else { U.zelflev = false; this._pas(v); } } }
    _luister(root) {  // one set of listeners per root (delegation): a redraw never has to wire anything again
      var self = this, terug = function (el) { var r = root.querySelectorAll ? root : null; if (!r || (el.isConnected && root.activeElement)) return; var x = Array.prototype.filter.call(r.querySelectorAll('[data-d="' + el.dataset.d + '"]'), function (q) { return q.dataset.a === el.dataset.a && (q.dataset.b === el.dataset.b || q.getAttribute('role') === 'switch'); })[0]; if (x) x.focus({ preventScroll: true }); };
      root.addEventListener('click', function (e) {
        var x = e.target, el = x.closest && x.closest('[data-d]');
        if (x.classList && x.classList.contains('pop')) { if (window.HescBasis.ernaast(e, x)) self._sluitVenster(); return; }
        if (!el || el.disabled) return; if (self._doe(el.dataset.d, el.dataset.a, el.dataset.b, el) === false) return; self._render();
        if (el.dataset.d === 'typ') { var i = root.querySelector('[data-c="getal"]'); if (i) { i.focus(); i.select(); } return; }
        if ((el.dataset.d === 'kies' || el.dataset.d === 'zoekalle' || el.dataset.d === 'opnieuw') && self._U.kies) { var q = root.querySelector('[data-q="kies"]') || root.querySelector('[data-kiezer] .opt[data-d]') || root.querySelector('[data-d="zoekalle"]'); if (q) q.focus({ preventScroll: true }); return; }
        if (el.dataset.d === 'kiesmeer') { var rn = root.querySelectorAll('[data-kiezer] .opt[data-d]')[self._U.kiesn - KIES_MAX]; if (rn) rn.focus({ preventScroll: true }); return; }  // on to the first new line
        terug(el);
      });
      var pg = function (e) { return e.target && e.target.closest && e.target.closest('[data-prijsgrafiek]'); };  // the price chart: point or tap to read a price
      ['pointerdown', 'pointermove'].forEach(function (s) { root.addEventListener(s, function (e) { var g = pg(e); if (g) self._prijsWijs(g, e.clientX); }); });
      root.addEventListener('pointerout', function (e) { var g = pg(e); if (g && e.pointerType === 'mouse' && !(e.relatedTarget && g.contains(e.relatedTarget))) self._prijsWijs(g, null); });
      root.addEventListener('change', function (e) { var x = e.target; if (!x.dataset) return; if (!x.dataset.c) return;
        if (x.__evKlaar !== undefined && x.__evKlaar === x.value) { x.__evKlaar = undefined; return; }  // done already by the tap that closed the window
        if (self._U.typ && self._typEl() === x) { if (!TYP.wijst) { self._typKlaar(); self._render(); } return; } if (x.dataset.c === 'getal') return;
        self._wijzig(x); self._render(); });
      root.addEventListener('focusout', function (e) { var x = e.target; if (x.dataset && x.dataset.c === 'getal') setTimeout(function () { var a = root.activeElement; if (self._U.num && !TYP.wijst && !(a && a.dataset && a.dataset.c === 'getal') && !(self._U.typ && self._U.typ.fout)) self._typKlaar(); }, 150); });
      root.addEventListener('input', function (e) {
        var x = e.target; if (!x.dataset) return;
        if (x.dataset.q === 'zoek') { self._U.zoek = x.value; self._render(); }
        else if (x.dataset.q === 'kies') { self._U.kiesq = x.value; self._U.kiesn = KIES_MAX; root.querySelector('[data-lijst="kies"]').innerHTML = self._kiesLijst(self._U.kies); }
        else if (x.dataset.c && x.tagName === 'INPUT') {
          var q = self._U.typ; x.__evKlaar = undefined; if (!q || self._typEl() !== x) { if (x.dataset.c === 'getal' || (q && q.fout)) return; q = self._U.typ = { c: x.dataset.c, a: x.dataset.a || '', start: x.getAttribute('value') || '', fout: null }; } q.v = x.value;
          if (q.fout && self._lees(q.a, q.v).v !== undefined) { q.fout = null; self._tekenPop(); } else self._typMeld();  // the red goes as soon as it is right
        }
      });
      root.addEventListener('toggle', function (e) { var k = e.target.dataset && e.target.dataset.klap; if (k) self._U.klap[k] = e.target.open; }, true);
      root.addEventListener('keydown', function (e) {
        var x = e.target, q = x.dataset || {};
        if (e.key === 'Enter' && q.q === 'zoek') { var z = self._zoek(self._U.zoek)[0]; if (z) self._naar(z.r.id); }
        if (e.key === 'Enter' && q.q === 'kies' && inId.test(self._U.kiesq.trim())) { self._doe('gekozen', self._U.kies, self._U.kiesq.trim(), x); self._render(); }
        if (e.key === 'Enter' && q.c === 'getal') { e.preventDefault(); x.blur(); }
      });
    }
    _esc(e) {  // Escape closes only what is on top: the field, the sensor list, the window of the tile, the search text; the window Instellingen behind it stays
      if (e.key !== 'Escape' || document.querySelector('[data-infovenster]')) return; var U = this._U, pops = document.querySelectorAll('[data-tegelpop]');
      if (this._pop && pops[pops.length - 1] !== this._pop) return;
      if (U.open) { var a = this._pop && this._pop.shadowRoot.activeElement; e.stopPropagation(); if (U.num) { this._numWeg(); this._render(); } else if (U.kies) { var k = U.kies; U.kies = null; this._render(); var b = this._pop.shadowRoot.querySelector('[data-d="kies"][data-a="' + k + '"]'); if (b) b.focus(); } else this._sluitVenster(); }
      else if (U.zoek && this.shadowRoot.activeElement && this.shadowRoot.activeElement.dataset.q === 'zoek') { e.stopPropagation(); this._doe('zoekleeg', ''); }
    }
    _opNaam(e) { var d = (e && e.detail) || {}; if (d.regel && this._R[String(d.regel).split('@')[0]]) this._naar(d.regel); else if (d.tegel && (this._T[d.tegel] || d.tegel === 'controle')) { this._openVenster(d.tegel); this._render(); } }  // another part of the app asks for a tile or a row
    connectedCallback() {
      var self = this; if (this._kd) return; this._kd = function (e) { self._esc(e); }; this._wl = function (e) { if (self._h) self._opNaam(e); };
      document.addEventListener('keydown', this._kd, true); window.addEventListener('hesc-tegel', this._wl); if (this._h) this._render();
    }
    disconnectedCallback() {
      document.removeEventListener('keydown', this._kd, true); window.removeEventListener('hesc-tegel', this._wl); this._kd = this._wl = null;
      [this._tm, this._tt, this._th, this._zt].forEach(clearTimeout); this._balkWeg(); this._tm = null; if (this._pop) { this._pop.remove(); this._pop = null; } if (this._U) this._U.open = null; if (this._vraag) this._vraag.dicht(false);
    }
  }
  var c0 = function (c, id) { return (c.regels || []).filter(function (r) { return r.tegel === id; }); };
  customElements.define('hesc-indeling', HescIndeling);
  // the main screen asks for the same check without the settings being open: HescControle(config of the settings)(hass) gives the parts of _check
  window.HescControle = function (cfg) { var el = document.createElement('hesc-indeling'); el.setConfig(cfg); return function (h) { el._h = window.hescHass ? window.hescHass(h) : h; return el._check(); }; };
  // a dashboard that was drawn before this file was there shows an error card: draw it again
  var red = function (root) { root.querySelectorAll('hui-error-card').forEach(function (el) { var cfg = ''; try { cfg = JSON.stringify(el._config || el.config || {}); } catch (e) { /* not readable: leave it */ } if (/hesc-/.test(cfg)) el.dispatchEvent(new Event('ll-rebuild', { bubbles: true, composed: true })); }); root.querySelectorAll('*').forEach(function (el) { if (el.shadowRoot) red(el.shadowRoot); }); };
  if (document.querySelector('home-assistant')) [300, 1000, 2500, 5000, 10000].forEach(function (ms) { setTimeout(function () { red(document); }, ms); });
  }
  // Home Assistant swaps the browser's list of elements for its own while it starts. An element that was put in the list before that is lost: an empty place or an error card. So wait until Home Assistant itself is there (at most 20 s), as hesc-cards.js does.
  var wakker = function () { return !document.querySelector('home-assistant') || !!window.customElements.get('home-assistant') || pogingen > 400; };
  var pogingen = 0; (function wacht() { if (window.HescBasis && wakker()) start(window.HescBasis); else if (pogingen++ < 600) setTimeout(wacht, 50); })();
})();
