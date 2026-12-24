"""Report and back-up of HESC v4 in three forms (step 8, decisions 30-10-2026 21:13-21:35, 31-10 ± 19:45).

As in Battery Capacity Pro (`export.py` there): one format, three forms.

* full       - back-up: everything, also names, entity ids and phones; the planning and the learned
               charging power of each car can be put back from it (restore)
* anonymous  - to share (a bug or a question, on GitHub): no names, entity ids, phones or installation
               ids; each car gets a fixed random code; the settings, the planning and the latest decisions
               with their reasons stay, but never when somebody leaves (24-12-2026): see _LEAVE below
* bug        - short, in English, to paste into a GitHub issue: version, set-up, status per car, the
               latest decisions and what is missing

The file is an HTML page in the house style (as the HESC report and Cap Mon) with the data embedded
as JSON; a person reads the page, HESC (restore) reads the embedded data. What you see is what you share.

No Home Assistant dependency: the coordinator collects the data, this module turns it into one file.
"""
from __future__ import annotations

import json
import re
import shutil
from html import escape
from pathlib import Path
from typing import Any, Final

FORMAT: Final = "hesc-v4-export"
SCHEMA: Final = 1
VARIANTS: Final = ("full", "anonymous", "bug")
SCRIPT_ID: Final = "hesc-data"
FILE_NAMES: Final = {"full": "hesc_backup.html", "anonymous": "hesc_share.html", "bug": "hesc_bug.html"}
# The report and the two shareable forms are kept in the integration's own folder (never in /config/www) and opened
# through the address /api/hesc_v4/report/<name>, for a signed-in user.
SERVED_DIR: Final = "served"
SERVED: Final = {"report": "report.html", "share": FILE_NAMES["anonymous"], "bug": FILE_NAMES["bug"]}
VIEW_OF: Final = {"anonymous": "share", "bug": "bug"}
VIEW_URL: Final = "/api/hesc_v4/report/{name}"


def move_old_public_folder(old: Path, park: Path, day: str) -> Path | None:
    """Earlier versions kept the report in /config/www/hesc_v4. Move that folder, whole, to `park`/hesc_v4_<day> (never overwrite,
    never delete); None when there is nothing to move."""
    try:
        if not old.is_dir() or not any(old.iterdir()):
            return None
        park.mkdir(parents=True, exist_ok=True)
        target = park / f"hesc_v4_{day}"
        n = 1
        while target.exists():
            target = park / f"hesc_v4_{day}_{n}"
            n += 1
        shutil.move(str(old), str(target))
        return target
    except OSError:
        return None

_ENTITY = re.compile(r"\b(?:sensor|binary_sensor|switch|select|number|input_[a-z]+|button|text|notify|device_tracker|"
                     r"person|zone|climate|light|cover|date|datetime|time|calendar|event|image|camera|media_player|weather|water_heater|update|"
                     r"schedule|timer|counter|script|automation|scene|group|lock|valve|fan|vacuum|todo|sun)\.[a-z0-9_]+\b")
# keys of a car's or the shared settings that name a person, a phone or a place
_PRIVATE_KEYS: Final = frozenset({"notify_services", "ev_name", "name", "car_name"})


class ExportError(ValueError):
    """Not a HESC v4 export, or one made by a newer HESC."""


def build(variant: str, data: dict[str, Any]) -> dict[str, Any]:
    """One export. `data`: meta, setup (per car: entity ids and choices), settings (per car: helper ->
    value), planning and learn (per car), status (per car), decisions (per car: latest history
    lines), missing (per car), fleet (shared), share_ids (car -> fixed random code)."""
    if variant not in VARIANTS:
        raise ExportError(f"unknown variant {variant}")
    meta = data.get("meta") or {}
    out: dict[str, Any] = {"format": FORMAT, "schema": SCHEMA, "variant": variant,
                           "created": meta.get("created"), "hesc_version": meta.get("hesc_version"),
                           "ha_version": meta.get("ha_version"), "language": meta.get("language")}
    cars = list((data.get("status") or {}).keys())
    if variant == "full":
        out.update({k: data.get(k) for k in ("setup", "settings", "planning", "learn", "status", "decisions",
                                              "missing", "fleet", "names")})
        return out
    codes = data.get("share_ids") or {}
    out["cars"] = {codes.get(ev, ev.upper()): {
        "setup": _anon_setup((data.get("setup") or {}).get(ev) or {}),
        "settings": _anon_settings((data.get("settings") or {}).get(ev) or {}),
        "planning": _planning_no_times((data.get("planning") or {}).get(ev)),
        "learn": (data.get("learn") or {}).get(ev),
        "status": _status_no_times(_anon_text((data.get("status") or {}).get(ev), data)),
        "decisions": [_anon_text(d, data) for d in _decisions_no_times((data.get("decisions") or {}).get(ev) or [])][
            -(200 if variant == "anonymous" else 15):],
        "missing": _anon_text((data.get("missing") or {}).get(ev) or [], data),
    } for ev in cars}
    out["fleet"] = _anon_text(data.get("fleet"), data)
    if variant == "bug":
        out["text"] = bug_text(out)
    return out


# ---- "Gegevens voor de maker" of the window Iets melden (24-12-2026) ------------------------------------------------------
# The anonymous form, made ready for a message on GitHub, which everybody can read. On top of what `build` leaves out: a setting or a
# choice passes only when it is a number, a yes or no, or a word EV-Control Pro has itself (`words`); a text somebody typed becomes
# "filled in", also in a field where nobody expected it. The names of our own helpers go in without their domain.
MAKER_MAX: Final = 30_000  # characters of the block: far below the 65,536 of a message on GitHub, together with the text of the user
FILLED: Final = "filled in"
_PLAIN: Final = re.compile(r"[-+]?\d+(?:\.\d+)?(?:e[-+]?\d+)?%?|[13]x\d+(?:\.\d+)? A|\d{4}-\d\d-\d\d")
LEFT_OUT: Final = "left out"
_WORDS: Final = frozenset({"on", "off", "true", "false", "set", "not set", "standard", LEFT_OUT})
_ANY_ID: Final = re.compile(r"\b[a-z][a-z_]*\.[a-z0-9_]*[a-z][a-z0-9_]*\b")


def _known(v: Any, words: frozenset[str]) -> Any:
    if isinstance(v, str):
        return v if v in words or v in _WORDS or _PLAIN.fullmatch(v) or re.fullmatch(r"set \([a-z_]+\)", v) else FILLED if v.strip() else None
    if isinstance(v, dict):
        return {k: _known(x, words) for k, x in v.items() if re.fullmatch(r"[a-z0-9_-]+", str(k))}
    if isinstance(v, (list, tuple)):
        return [_known(x, words) for x in v]
    return v if v is None or isinstance(v, (bool, int, float)) else None


def _own_text(v: Any) -> Any:
    """A sentence of EV-Control Pro itself: every id in it, of any domain, becomes that domain."""
    return _ANY_ID.sub(lambda m: m.group(0).split(".", 1)[0], v) if isinstance(v, str) else v


def _full(v: Any) -> Any:
    """Leave out what says nothing."""
    if isinstance(v, dict):
        w = {k: _full(x) for k, x in v.items()}
        return {k: x for k, x in w.items() if x is not None and x != "" and x != {} and x != []}
    return v


def maker(export: dict[str, Any], words: frozenset[str] = frozenset()) -> dict[str, Any]:
    """The block for the developer, from the anonymous form; never longer than MAKER_MAX (then the oldest decisions go first)."""
    if export.get("variant") != "anonymous":
        raise ExportError("only the anonymous form can be added to a message")
    cars = {code: {
        "setup": _known(car.get("setup") or {}, words),
        "settings": {k.split(".", 1)[-1].removeprefix("hesc_"): _known(v, words) for k, v in (car.get("settings") or {}).items()},
        "planning": _known(car.get("planning"), words),
        "learn": {k: _known(list(v or [])[-20:], words) for k, v in (car.get("learn") or {}).items()},
        "status": {k: _own_text(v) for k, v in (car.get("status") or {}).items()},
        "missing": [_own_text(str(m)) for m in car.get("missing") or []],
        "decisions": [_own_text(d) for d in car.get("decisions") or []],
    } for code, car in (export.get("cars") or {}).items()}
    out = _full({"versions": {"ev_control_pro": export.get("hesc_version"), "home_assistant": export.get("ha_version")},
                 "language": export.get("language"), "made": export.get("created"), "fleet": _known(export.get("fleet") or {}, words), "cars": cars})
    while len(json.dumps(out, ensure_ascii=False)) > MAKER_MAX:
        car = max((out.get("cars") or {}).values(), key=lambda c: len(c.get("decisions") or ()), default={})
        rows = car.get("decisions") or []
        if len(rows) <= 4:
            break
        car["decisions"] = rows[-(len(rows) // 2):]
        out["shortened"] = True
    return out


# ---- when somebody leaves (24-12-2026): never in a form that is shared, as in "Iets melden" --------------------------
# No ready-by time, no time of plugging in or out, no holiday dates. A decision that is about the plug is left out; one that is
# taken at the ready-by time itself (the goal check, the next plan) keeps its day and loses its clock time.
_LEAVE_SETTING: Final = re.compile(r"_(?:rep(?:_[a-z]{3})?|plug_reminder|swap|plan)_time$|^input_datetime\.")
_LEAVE_TEXT: Final = re.compile(r"\b(ready by|planning the charge for) (?:[A-Z][a-z]{2} )?\d\d:\d\d")
_PLUG: Final = re.compile(r"\bplug_pause\b|\b(?:un)?plugged\b|\b(?:dis)?connected\b", re.I)
_AT_READY_BY: Final = re.compile(r" (?:goal_\w+|plan_changed):|plan ended")


def _no_ready_by(v: Any) -> Any:
    return _LEAVE_TEXT.sub(rf"\1 ({LEFT_OUT})", v) if isinstance(v, str) else v


def _status_no_times(status: Any) -> Any:
    return {k: _no_ready_by(x) for k, x in status.items() if k != "next_ready_by"} if isinstance(status, dict) else status


def _planning_no_times(p: Any) -> Any:
    """The planning with its days and goals, without the times and the holiday dates."""
    if not isinstance(p, dict):
        return p

    def day(x: Any) -> Any:
        return {**x, "time": LEFT_OUT if x.get("time") else None} if isinstance(x, dict) else x

    vac = p.get("vacation")
    return {**p, "once": day(p.get("once")), "own": {d: day(x) for d, x in (p.get("own") or {}).items()},
            "vacation": {k: LEFT_OUT if x else None for k, x in vac.items()} if isinstance(vac, dict) else vac}


def _decisions_no_times(rows: list[str]) -> list[str]:
    return [_no_ready_by(re.sub(r"^(\d{4}-\d\d-\d\d)[T ]\d\d:\d\d", r"\1", r) if _AT_READY_BY.search(r) else r)
            for r in rows if not _PLUG.search(r)]


def _anon_setup(setup: dict[str, Any]) -> dict[str, Any]:
    """Entity ids become "set" / "not set" (the kind of charger and other choices stay)."""
    out = {}
    for k, v in setup.items():
        if isinstance(v, str) and _ENTITY.fullmatch(v.strip()):
            out[k] = "set (" + v.split(".", 1)[0] + ")"
        elif k in _PRIVATE_KEYS:
            continue
        else:
            out[k] = v if not isinstance(v, str) else _ENTITY.sub(lambda m: m.group(0).split(".", 1)[0], v)
    return out


def _anon_settings(settings: dict[str, Any]) -> dict[str, Any]:
    out = {}
    for k, v in settings.items():
        if any(p in k for p in _PRIVATE_KEYS):
            continue
        if _LEAVE_SETTING.search(k) and v not in (None, "", "standard", "Standard"):
            out[k] = LEFT_OUT  # when somebody leaves
        elif isinstance(v, str) and _ENTITY.search(v):
            out[k] = "set" if v.strip() else ""
        else:
            out[k] = v
    return out


def _anon_text(v: Any, data: dict[str, Any]) -> Any:
    """Names of the cars become their code; entity ids become their domain."""
    names = {n: data.get("share_ids", {}).get(ev, ev.upper()) for ev, n in (data.get("names") or {}).items() if n}
    if isinstance(v, str):
        s = _ENTITY.sub(lambda m: m.group(0).split(".", 1)[0], v)
        for n, code in names.items():
            s = s.replace(n, code)
        return s
    if isinstance(v, dict):
        return {k: _anon_text(x, data) for k, x in v.items() if k not in _PRIVATE_KEYS}
    if isinstance(v, list):
        return [_anon_text(x, data) for x in v]
    return v


def bug_text(export: dict[str, Any]) -> str:
    """The short English summary to paste into a GitHub issue (Markdown)."""
    lines = [f"**EV-Control Pro** {export.get('hesc_version')} · **Home Assistant** {export.get('ha_version')} · "
             f"language {export.get('language')} · made {export.get('created')}", ""]
    fleet = export.get("fleet") or {}
    if fleet:
        lines.append("Set-up: " + ", ".join(f"{k} {v}" for k, v in fleet.items() if v not in (None, "", [], {})))
        lines.append("")
    for code, car in (export.get("cars") or {}).items():
        st = car.get("status") or {}
        lines.append(f"### {code}")
        setup = car.get("setup") or {}
        lines.append("- charger: " + str(setup.get("charger_type") or "?") + "; battery sensor: "
                     + ("set" if str(setup.get("ev_soc_sensor") or "").startswith("set") else "not set"))
        for k in ("state", "reason", "plan_status", "charging_power_kw"):
            if st.get(k) not in (None, ""):
                lines.append(f"- {k.replace('_', ' ')}: {st[k]}")
        if car.get("missing"):
            lines.append("- missing: " + ", ".join(str(m) for m in car["missing"]))
        if car.get("decisions"):
            lines.append("- latest decisions:")
            lines += [f"  - {d}" for d in car["decisions"][-15:]]
        lines.append("")
    return "\n".join(lines).strip() + "\n"


# ---- reading --------------------------------------------------------------------------------------
def parse(text: str) -> dict[str, Any]:
    """Read an export: the HTML page (data embedded) or plain JSON."""
    text = text.strip()
    if not text.startswith("{"):
        m = re.search(rf'<script type="application/json" id="{SCRIPT_ID}">(.*?)</script>', text, re.S)
        if not m:
            raise ExportError("no EV-Control Pro data in this file")
        text = m.group(1).replace("<\\/", "</")
    try:
        export = json.loads(text)
    except json.JSONDecodeError as err:
        raise ExportError("damaged EV-Control Pro data") from err
    if export.get("format") != FORMAT:
        raise ExportError("not a EV-Control Pro export")
    if int(export.get("schema") or 0) > SCHEMA:
        raise ExportError("made by a newer EV-Control Pro")
    return export


# ---- the page -----------------------------------------------------------------------------------
_CSS = (
    ":root{--bg:#f6f7f9;--card:#fff;--tx:#1d2330;--mut:#667085;--ln:#e3e6ea;--ac:#1f7ae0;--ok:#2e9e5b}"
    "@media (prefers-color-scheme: dark){:root{--bg:#15181e;--card:#1e2128;--tx:#e8eaed;--mut:#9aa0a6;"
    "--ln:#333744;--ac:#42a5f5;--ok:#66bb6a}}"
    "*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--tx);"
    "font:14px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}"
    ".wrap{max-width:1100px;margin:0 auto;padding:16px}h1{font-size:22px;margin:0 0 4px}"
    "h2{font-size:16px;margin:24px 0 8px}.sub{color:var(--mut);font-size:13px}"
    ".box{background:var(--card);border:1px solid var(--ln);border-radius:12px;padding:14px;margin-top:10px;"
    "overflow-x:auto}pre{white-space:pre-wrap;margin:0;font:12px/1.4 ui-monospace,Menlo,Consolas,monospace}"
    "table{border-collapse:collapse;width:100%}td{padding:6px 10px;border-top:1px solid var(--ln);vertical-align:top}"
    "td:first-child{color:var(--mut);width:35%}button{background:var(--ac);color:#fff;border:0;border-radius:8px;"
    "padding:9px 14px;font-weight:600;cursor:pointer}.in{border-left:4px solid var(--ok);padding:4px 0 4px 12px}"
    ".out{border-left:4px solid var(--mut);padding:4px 0 4px 12px;margin-top:14px;color:var(--mut)}"
    "@media print{button{display:none}}"
)

_L: Final[dict[str, dict[str, Any]]] = {
    "nl": {"title": {"full": "EV-Control Pro — volledige back-up", "anonymous": "EV-Control Pro — anoniem om te delen",
                     "bug": "EV-Control Pro — kort voor een bugmelding"},
           "made": "gemaakt", "download": "Rapport downloaden", "copy": "Tekst kopiëren", "bug_note": "Dit blok is Engels, zodat je het in een melding kunt plakken.",
           "in": "Dit staat in het bestand", "out": "Dit zit er níet in",
           "share_in": {"full": ["alle instellingen, met namen, entiteiten en telefoons", "de planning en het geleerde laadvermogen per auto",
                                 "de stand en de laatste beslissingen per auto"],
                        "anonymous": ["de instellingen, zonder namen en entiteiten", "de planning zonder tijden en het geleerde laadvermogen per auto",
                                      "de laatste beslissingen met hun reden"],
                        "bug": ["versie, opstelling en stand per auto", "de laatste 15 beslissingen", "wat er ontbreekt"]},
           "share_out": {"full": ["niets weggelaten: bewaar dit bestand zelf, deel het niet"],
                         "anonymous": ["namen van auto's (een vaste code in de plaats)", "entiteit-id's en telefoons",
                                       "je locatie en je Home Assistant-adres",
                                 "wanneer je weggaat: geen klaar-tijd, geen tijden van de stekker en geen vakantiedata"],
                         "bug": ["namen, entiteiten, telefoons en locatie",
                                 "wanneer je weggaat: geen klaar-tijd, geen tijden van de stekker en geen vakantiedata"]},
           "data": "Gegevens"},
    "en": {"title": {"full": "EV-Control Pro — full back-up", "anonymous": "EV-Control Pro — anonymous to share", "bug": "EV-Control Pro — short for a bug report"},
           "made": "made", "download": "Download report", "copy": "Copy text",
           "in": "This is in the file", "out": "This is not in it",
           "share_in": {"full": ["all settings, with names, entities and phones", "the planning and the learned charging power per car",
                                 "the status and latest decisions per car"],
                        "anonymous": ["the settings, without names and entities", "the planning without times and the learned charging power per car",
                                      "the latest decisions with their reason"],
                        "bug": ["version, set-up and status per car", "the latest 15 decisions", "what is missing"]},
           "share_out": {"full": ["nothing left out: keep this file yourself, do not share it"],
                         "anonymous": ["names of the cars (a fixed code instead)", "entity ids and phones",
                                       "your location and your Home Assistant address",
                                 "when you leave: no ready time, no times of plugging in or out and no holiday dates"],
                         "bug": ["names, entities, phones and location",
                                 "when you leave: no ready time, no times of plugging in or out and no holiday dates"]},
           "data": "Data"},
    "de": {"title": {"full": "EV-Control Pro — vollständige Sicherung", "anonymous": "EV-Control Pro — anonym zum Teilen",
                     "bug": "EV-Control Pro — kurz für eine Fehlermeldung"},
           "made": "erstellt", "download": "Bericht herunterladen", "copy": "Text kopieren", "bug_note": "Dieser Block ist Englisch, damit du ihn in eine Meldung einfügen kannst.",
           "in": "Das steht in der Datei", "out": "Das steht nicht darin",
           "share_in": {"full": ["alle Einstellungen, mit Namen, Entitäten und Telefonen", "die Planung und die gelernte Ladeleistung je Auto",
                                 "Stand und letzte Entscheidungen je Auto"],
                        "anonymous": ["die Einstellungen, ohne Namen und Entitäten", "die Planung ohne Zeiten und die gelernte Ladeleistung je Auto",
                                      "die letzten Entscheidungen mit Grund"],
                        "bug": ["Version, Aufbau und Stand je Auto", "die letzten 15 Entscheidungen", "was fehlt"]},
           "share_out": {"full": ["nichts weggelassen: Datei selbst aufbewahren, nicht teilen"],
                         "anonymous": ["Namen der Autos (ein fester Code statt dessen)", "Entitäts-IDs und Telefone",
                                       "dein Standort und deine Home-Assistant-Adresse",
                                 "wann du wegfährst: keine Fertig-Zeit, keine Zeiten vom An- und Abstecken und keine Urlaubsdaten"],
                         "bug": ["Namen, Entitäten, Telefone und Standort",
                                 "wann du wegfährst: keine Fertig-Zeit, keine Zeiten vom An- und Abstecken und keine Urlaubsdaten"]},
           "data": "Daten"},
}


def page(export: dict[str, Any], lang: str | None = "en") -> str:
    """The HTML page with the export embedded (as Cap Mon: what you see is what you share)."""
    L = _L.get((lang or "en")[:2], _L["en"])
    v = export["variant"]
    blob = json.dumps(export, ensure_ascii=False, indent=1).replace("</", "<\\/")
    shown = export.get("text") if v == "bug" else json.dumps(
        {k: x for k, x in export.items() if k not in ("format", "schema")}, ensure_ascii=False, indent=1)
    name = f"hesc-{v}-{str(export.get('created') or '')[:10]}.html"
    ins = "".join(f"<li>{escape(x)}</li>" for x in L["share_in"][v])
    outs = "".join(f"<li>{escape(x)}</li>" for x in L["share_out"][v])
    note = f'<div class="sub">{escape(L["bug_note"])}</div>' if v == "bug" and L.get("bug_note") else ""  # 18-12-2026: the short text stays English
    copy = (f'<button onclick="navigator.clipboard.writeText(document.getElementById(\'t\').innerText)">'
            f'{escape(L["copy"])}</button> ') if v == "bug" else ""
    return (
        f'<!doctype html><html lang="{escape((lang or "en")[:2])}"><head><meta charset="utf-8">'
        f'<meta name="viewport" content="width=device-width,initial-scale=1"><title>{escape(L["title"][v])}</title>'
        f"<style>{_CSS}</style></head><body><div class=\"wrap\">"
        f'<h1>{escape(L["title"][v])}</h1><div class="sub">EV-Control Pro {escape(str(export.get("hesc_version")))} · '
        f'{escape(L["made"])} {escape(str(export.get("created")))}</div>'
        f'<div class="box"><div class="in"><b>{escape(L["in"])}</b><ul>{ins}</ul></div>'
        f'<div class="out"><b>{escape(L["out"])}</b><ul>{outs}</ul></div></div>'
        f'<p>{copy}<button onclick="dl()">{escape(L["download"])}</button></p>'
        f'<h2>{escape(L["data"])}</h2>{note}<div class="box"><pre id="t">{escape(str(shown))}</pre></div>'
        f'<script type="application/json" id="{SCRIPT_ID}">{blob}</script>'
        "<script>function dl(){const b=new Blob([document.documentElement.outerHTML],{type:'text/html'});"
        f"const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download={json.dumps(name)};a.click();}}</script>"
        "</div></body></html>"
    )
