"""Check my installation: what EV-Control Pro reads now, part by part, and where to solve it.

The app works this out, and the card, the line on the
main screen, "Report something" and ems.controle.ev_control_pro all read this one result. The rules, words and number formats are the same
as they were; release/test_hesc_controle.mjs compares the two in three languages.

A row: {id, naam, nu, mis: '' | 'rood' (without this the app cannot work) | 'oranje', regel (where to solve it), kort (without a name of the
user), straks (chosen, and may still come)}.
"""

from __future__ import annotations

import json
import logging
import math
import re
import time
from datetime import datetime, timedelta
from decimal import ROUND_HALF_UP, Decimal
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import callback
from homeassistant.helpers.event import async_track_time_interval

from . import ids as hesc_ids
from . import indeling
from .inputs import js_parse_float

SETUP, SETUP2, CONTRACT = "sensor.hesc_v4_setup", "sensor.hesc_v4_ev2_setup", "sensor.hesc_contract_bron"
LAADTIJD = 300.0  # s after the start in which a chosen sensor may still come
GONE = ("unknown", "unavailable")
LANGS = indeling.LANGS
_LOGGER = logging.getLogger(__name__)


def number(lang: str, v: float, d: int) -> str:
    """As Intl.NumberFormat of the card: nl 1.234,5 / de 1.234,5 / en 1,234.5, with exactly d decimals."""
    q = Decimal(repr(float(v))).quantize(Decimal(1).scaleb(-d), rounding=ROUND_HALF_UP)
    s = f"{q:,.{d}f}"
    return s if lang == "en" else s.translate(str.maketrans(",.", ".,"))


def _js(v: Any) -> str:
    return "true" if v is True else "false" if v is False else "null" if v is None else str(v)


class Check:
    """One run for one language. get(id) -> a state object (state, attributes, last_changed) or None, by the id of a fresh install."""

    def __init__(self, get, meta: dict[str, Any], lang: str, now: float, running: bool = True) -> None:
        self.get, self.m, self.lang, self.now, self.running = get, meta, lang, now, running

    def L(self, nl: str, en: str, de: str) -> str:
        return {"en": en, "de": de}.get(self.lang, nl)

    def at(self, eid: str | None) -> dict[str, Any]:
        s = self.get(eid) if eid else None
        return s.attributes if s is not None else {}

    def nm(self, k: str) -> str:
        return (self.m.get(k) or {}).get("naam") or k

    # ---- the value of a setting now
    def w(self, k: str) -> Any:
        m = self.m.get(k)
        if not m:
            return ""
        if m.get("bron"):
            v = self.at(self.source_sensor(k)).get(m["bron"]["attr"])
            if m["bron"]["soort"] == "ja":
                return bool(re.fullmatch(r"(?i)on|true|1", _js(v)))
            v = "" if v is None else _js(v).strip()
            return "" if re.fullmatch(r"(?i)unknown|unavailable|none", v) else v
        s = self.get(m["id"])
        if s is None:
            return False if m["soort"] == "switch" else None if m["soort"] == "number" else ""
        gone = s.state in GONE
        if m["soort"] == "switch":
            return s.state == "on"
        if m["soort"] == "number":
            n = js_parse_float(s.state)
            return n if not gone and n is not None and math.isfinite(n) else None
        return "" if gone else str(s.state)

    def source_sensor(self, k: str) -> str:
        who = self.m[k].get("wie") or ""
        ev = self.car_on(who) if who.startswith("charger") else who
        return SETUP2 if ev == "ev2" else SETUP

    def gone(self, k: str) -> bool:
        m = self.m.get(k)
        if not m:
            return True
        s = self.get(self.source_sensor(k) if m.get("bron") else m["id"])
        return s is None or s.state == "unavailable" or (bool(m.get("bron")) and s.state == "unknown")

    def parts(self, k: str) -> list[str]:
        return [x.strip() for x in str(self.w(k) or "").split(",") if x.strip()]

    # ---- cars and chargers
    def cars(self) -> list[str]:
        return [e for e in ("ev1", "ev2") if e == "ev1" or self.get("text.hesc_v4_ev2_car_name") is not None]

    def chargers(self) -> list[str]:
        return [p for p in ("charger1", "charger2") if p == "charger1" or self.get("select.hesc_v4_charger2_charger_type") is not None]

    def charger_of(self, ev: str) -> str:
        try:
            cid = json.loads(self.at(f"sensor.hesc_v4_{ev}_charge_plan").get("plan") or "{}").get("charger_id") or ""
        except (TypeError, ValueError, AttributeError):
            cid = ""
        return cid or ("charger2" if ev == "ev2" and self.get("select.hesc_v4_charger2_charger_type") is not None else "charger1")

    def car_on(self, p: str) -> str:
        return next((e for e in self.cars() if self.charger_of(e) == p), "ev1")

    def name_of(self, w: str) -> str:
        if w.startswith("ev"):
            s = self.get(f"text.hesc_v4_{w}_car_name")
            return s.state if s is not None and s.state and s.state not in GONE else self.L("Auto ", "Car ", "Auto ") + w[-1]
        return self.L("Laadpaal", "Charger", "Wallbox") + (" " + w[-1] if len(self.chargers()) > 1 else "")

    def lower(self, s: str) -> str:
        s = str(s or "")
        if self.lang == "de" or re.match(r"(EV|HPVC|EMS|EEG|V[a-z]+aanderen|Flanders|Flandern|Duitsland|Germany)", s):
            return s
        return s[:1].lower() + s[1:]

    def sensor(self, eid: str) -> dict[str, str] | None:
        s = self.get(eid) if eid else None
        if s is None:
            return None
        a, state = s.attributes, str(s.state)
        n = js_parse_float(state)
        if state in GONE:
            v = ""
        else:
            if n is not None and math.isfinite(n) and re.fullmatch(r"-?[\d.]+", state):
                dec = len(state.split(".")[1]) if "." in state else 0
                v = number(self.lang, n, min(dec, 2))
            else:
                v = state
            if a.get("unit_of_measurement"):
                v += " " + str(a["unit_of_measurement"])
        return {"naam": str(a.get("friendly_name") or eid), "v": v}

    def phone(self, x: str) -> str:
        for p in self.at("sensor.hesc_v4_notification_phones").get("phones") or []:
            if p.get("service") == x:
                return str(p.get("name"))
        return re.sub(r"^notify\.", "", x.replace("notify.mobile_app_", "", 1)).replace("_", " ")

    def missing(self) -> set[str]:
        out: set[str] = set()
        for k in ("sources", "weather_station", "charge_plan", "home_battery_and_ev"):
            s = self.get(f"binary_sensor.hesc_v4_check_{k}")
            if s is not None and s.state == "off":
                out |= {x.strip() for x in str(s.attributes.get("missing") or "").split(",") if x.strip()}
        return out

    def loaded(self) -> bool:
        s = self.get(SETUP)
        return s is not None and s.state not in GONE and self.running

    def still_loading(self) -> bool:
        t = getattr(self.get(SETUP), "last_changed", None)
        if t is None:
            return False
        if isinstance(t, str):
            try:
                t = datetime.fromisoformat(t.replace("Z", "+00:00"))
            except ValueError:
                return False
        return self.now - t.timestamp() < LAADTIJD

    def charger_lacks(self, p: str) -> list[tuple[str, str]]:
        L = self.L
        k = lambda q: f"src_{p}_{q}"
        out: list[tuple[str, str]] = []
        if not self.w(k("ev_connected_sensor")):
            out.append((k("ev_connected_sensor"), L("Aangesloten", "Plugged in", "Angeschlossen")))
        if not self.w(k("ev_power_sensor")):
            out.append((k("ev_power_sensor"), L("Laadvermogen", "Charging power", "Ladeleistung")))
        if not self.w(k("charger_mode_entity")) and not self.w(k("charger_start_stop_entity")):
            out.append((k("charger_mode_entity"), L("Stand of start en stop", "Mode or start and stop", "Modus oder Start und Stopp")))
        for q in ("ev_connected_sensor", "ev_power_sensor", "charger_mode_entity", "charger_start_stop_entity"):
            v = self.w(k(q))
            if v and self.get(v) is None:
                out.append((k(q), self.nm(k(q))))
        return [] if self.gone(k("ev_connected_sensor")) else out

    def rows(self) -> list[dict[str, Any]]:
        L, M, out = self.L, self.missing(), []
        if not self.loaded():
            return out
        P = self.at("sensor.hesc_v4_prices")
        sun, hp = not self.w("src_no_solar"), bool(self.w("pv_and_grid_from_hpvc"))
        chosen_none = L("nog niet gekozen", "not chosen yet", "noch nicht gewählt")
        no_value = L("geeft geen waarde", "gives no value", "liefert keinen Wert")
        not_there = L("niet gevonden in Home Assistant", "not found in Home Assistant", "in Home Assistant nicht gefunden")
        later = self.still_loading()

        def read(k: str) -> list[Any]:
            eid = self.w(k)
            s = self.get(eid) if eid else None
            if self.gone(k):
                return [L("wordt geladen", "loading", "wird geladen"), 0]
            if not eid:
                return [chosen_none, 1]
            if s is None:
                return [not_there, 1]
            if s.state in GONE:
                return [no_value, 1]
            return [self.sensor(eid)["v"], 0]

        def row(i: str, name: str, nu: str, mis: str, goto: str, short: str = "", empty: bool = False) -> None:
            out.append({"id": i, "naam": name, "nu": nu, "mis": mis or "", "regel": goto, "kort": short or nu,
                        "straks": bool(mis) and not empty and nu != chosen_none and later})

        for e in self.cars():
            k = f"src_{e}_ev_soc_sensor"
            a = read(k) if self.w(k) else [L("geen sensor; de app vraagt de accustand", "no sensor; the app asks for the battery level", "kein Sensor; die App fragt nach dem Ladestand"), 0]
            row(e, self.name_of(e), a[0], "oranje" if a[1] else "", f"e4@{e}")
        for p in self.chargers():
            m, k = self.charger_lacks(p), f"src_{p}_"
            st = self.w(k + "ev_connected_sensor")
            off = [x.lower() for x in self.parts(k + "ev_disconnected_values")]
            s = self.get(st) if st else None
            v = read(k + "ev_power_sensor")
            silent = s is not None and s.state in GONE
            no_switch = "start/stop switch or charge-now value" in M and p == "charger1"
            if s is not None:
                unplugged = bool(re.fullmatch(r"(?i)off|false|no", str(s.state))) or str(s.state).lower() in off
                nu = (L("geen auto aangesloten", "no car plugged in", "kein Auto angeschlossen") if unplugged else L("aangesloten", "plugged in", "angeschlossen")) + ("" if v[1] else ", " + v[0])
            else:
                nu = v[0] if self.gone(k + "ev_connected_sensor") else ""
            text = (", ".join(self.lower(x[1]) for x in m) + L(" ontbreekt", " missing", " fehlt") if m else no_value if silent
                    else L("laadvermogen ", "charging power ", "Ladeleistung ") + v[0] if v[1] else L("start en stop ontbreekt", "start and stop missing", "Start und Stopp fehlt") if no_switch else nu)
            row(p, self.name_of(p), text, "rood" if m or silent or v[1] or no_switch else "", f"e6@{p}", "", any(not self.w(x[0]) for x in m) or (not m and not silent and not v[1] and no_switch))
        net = read("src_grid_power_sensor")
        if hp and net[1]:
            net = [no_value, 1] if "grid power sensor" in M else [L("via HPVC", "through HPVC", "über HPVC"), 0]
        elif not net[1] and net[0].endswith("W"):
            gn = js_parse_float(self.get(self.w("src_grid_power_sensor")).state)
            gn = math.nan if gn is None else gn
            af = -gn if self.w("src_grid_export_positive") else gn
            net[0] = net[0].replace("-", "", 1) + (" " + L("afname", "from the grid", "Bezug") if af > 0 else " " + L("teruglevering", "to the grid", "Einspeisung") if af < 0 else "")
        row("net", L("Slimme meter", "Smart meter", "Stromzähler"), net[0], "rood" if net[1] else "", "m1")
        if sun:
            pv = read("src_pv_power_sensor")
            if hp and pv[1]:
                pv = [no_value, 1] if "PV power sensor" in M else [L("via HPVC", "through HPVC", "über HPVC"), 0]
            row("zon", L("Zonnepanelen", "Solar panels", "Solaranlage"), pv[0], "oranje" if pv[1] else "", "m2")
            mo, va = read("src_solar_tomorrow_sensor"), read("src_solar_today_sensor")
            none = not self.w("src_solar_today_sensor") and not self.w("src_forecast_now_sensor")
            bad = bool(none or "solar forecast" in M or "solar forecast today" in M or (self.w("src_solar_today_sensor") and va[1]))
            text = (chosen_none if none else (va[0] if va[1] else no_value) if bad else L("morgen ", "tomorrow ", "morgen ") + mo[0] if not mo[1]
                    else L("vandaag ", "today ", "heute ") + va[0] if not va[1] else L("bekend", "known", "bekannt"))
            row("voorspel", L("Zonvoorspelling", "Solar forecast", "Solarprognose"), text, "oranje" if bad else "", "m3")
            if self.w("use_weather_station"):
                ws = read("src_irradiance_sensor")
                row("weer", L("Weerstation", "Weather station", "Wetterstation"), ws[0], "oranje" if ws[1] or "irradiance sensor" in M else "", "m5")
        if "HPVC entities" in M:
            row("hpvc", "HPVC", not_there, "oranje", "m4")
        if self.w("contract_contract_soort") == "dynamisch":
            ps = self.get("sensor.hesc_v4_prices")
            tomorrow = P.get("allin_tomorrow")
            if tomorrow is None or tomorrow is False:
                tomorrow = P.get("raw_tomorrow")
            pw = ps is None or ps.state in GONE
            no_price = pw or "price sensor" in M
            text = (L("de bron heeft geen prijzen voor vandaag", "the source has no prices for today", "die Quelle hat keine Preise für heute") if P.get("today_missing")
                    else L("nog geen prijzen", "no prices yet", "noch keine Preise") if no_price
                    else L("bekend tot en met morgen", "known up to and including tomorrow", "bekannt bis einschließlich morgen") if tomorrow
                    else L("bekend tot vanavond 24:00", "known until tonight 24:00", "bekannt bis heute 24:00"))
            row("prijs", L("Prijzen", "Prices", "Preise"), text, "oranje" if P.get("today_missing") or no_price else "", "c20")
        if self.w("home_battery_soc_sensors") or self.w("home_battery_power_sensors"):
            ds, dp = self.parts("home_battery_soc_sensors"), self.parts("home_battery_power_sensors")
            dead = [x for x in ds + dp if self.get(x) is None or self.get(x).state in GONE]
            levels = [n for n in (js_parse_float(self.get(x).state) if self.get(x) is not None else None for x in ds) if n is not None and math.isfinite(n)]
            size = "home battery size" in M
            why = (no_value if self.get(dead[0]) is not None else not_there) if dead else ""
            text = ((self.sensor(dead[0]) or {"naam": dead[0]})["naam"] + " " + why if dead else L("grootte ontbreekt", "size missing", "Größe fehlt") if size
                    else number(self.lang, sum(levels) / len(levels), 0) + " %" if levels else L("geen accustand", "no charge level", "kein Ladestand"))
            row("batterij", L("Thuisbatterij", "Home battery", "Hausbatterie"), text, "oranje" if dead or size else "",
                "b3" if size and not dead else "b2" if dead and dead[0] not in ds else "b1", why, size and not dead)
        phones = self.at("sensor.hesc_v4_notification_phones").get("phones") or []
        chosen = list(dict.fromkeys(x for e in self.cars() for x in self.parts(f"{e}_notify_services")))
        lost = [x for x in chosen if x.startswith("notify.mobile_app_") and not any(p.get("service") == x for p in phones)] if phones else []
        row("meld", L("Meldingen", "Notifications", "Benachrichtigungen"),
            self.phone(lost[0]) + " " + not_there if lost else ", ".join(self.phone(x) for x in chosen) or L("geen telefoon", "no phone", "kein Telefon"),
            "oranje" if lost else "", "n1", not_there if lost else "")
        return out


def getter(hass):
    """States by the id a fresh install gets (an entity can have another id here: ids.py)."""
    real = hesc_ids.id_map(hass)
    return lambda eid: hass.states.get(real.get(eid, eid))


def results(get, meta: dict[str, Any], now: float, running: bool = True) -> dict[str, list[dict[str, Any]]]:
    return {lang: Check(get, meta[lang], lang, now, running).rows() for lang in LANGS}


# ---------------------------------------------------------------- for the cards: the result, pushed when it changes

_META = "hesc_v4_check_meta"
EVERY = timedelta(seconds=1.5)  # as often as the card redraws for measurements


async def meta_of(hass) -> dict[str, Any]:
    if _META not in hass.data:
        hass.data[_META] = await hass.async_add_executor_job(indeling.voor_controle)  # reads the translations once
    return hass.data[_META]


def now_of(hass, meta: dict[str, Any]) -> dict[str, list[dict[str, Any]]]:
    running = str(getattr(getattr(hass, "state", None), "value", getattr(hass, "state", None)) or "RUNNING") == "RUNNING"
    return results(getter(hass), meta, time.time(), running)


@websocket_api.websocket_command({vol.Required("type"): "hesc_v4/check/subscribe"})
@websocket_api.async_response
async def ws_check(hass, connection, msg) -> None:
    """For the cards, for every user as the states it is made of: the rows of "Check my installation" in three languages."""
    meta = await meta_of(hass)
    sent: list[Any] = [None]

    @callback
    def look(_now=None) -> None:
        try:
            found = now_of(hass, meta)
        except Exception:  # noqa: BLE001 - then the card keeps the last result
            _LOGGER.warning("The check of the installation failed", exc_info=True)
            return
        if found != sent[0]:
            sent[0] = found
            connection.send_message(websocket_api.event_message(msg["id"], found))

    connection.subscriptions[msg["id"]] = async_track_time_interval(hass, look, EVERY)
    connection.send_result(msg["id"])
    look()


def register(hass) -> None:
    websocket_api.async_register_command(hass, ws_check)


# ---------------------------------------------------------------- shared: ems.controle.ev_control_pro

COLOURS = {"rood": "rood", "oranje": "oranje", "": "groen"}


class Since:
    """Since when a part is orange or red, kept over a restart."""

    def __init__(self) -> None:
        self.items: dict[str, float] = {}

    def update(self, rows: list[dict[str, Any]], now: float) -> bool:
        if not rows:  # no result yet: keep what is known
            return False
        bad = {r["id"] for r in rows if r["mis"] and not r["straks"]}
        waiting = {r["id"] for r in rows if r["straks"]}
        new = {i: self.items.get(i, now) for i in bad} | {i: t for i, t in self.items.items() if i in waiting}
        changed, self.items = new != self.items, new
        return changed

    def merge(self, data: dict[str, Any] | None) -> None:
        for i, t in ((data or {}).get("items") or {}).items():
            self.items.setdefault(i, t)

    def dump(self) -> dict[str, Any]:
        return {"items": dict(self.items)}


def _phones(lang: str, n: int) -> str:
    one, more, none = {"nl": ("1 telefoon", "telefoons", "geen telefoon"), "en": ("1 phone", "phones", "no phone"), "de": ("1 Telefon", "Telefone", "kein Telefon")}[lang]
    return one if n == 1 else f"{n} {more}" if n else none


def parts(found: dict[str, list[dict[str, Any]]], phones: int, since: dict[str, float], iso) -> list[dict[str, Any]]:
    """The parts in the order of the window, in three languages, without names of sensors or phones."""
    out = []
    for i, row in enumerate(found["nl"]):
        each = {lang: found[lang][i] for lang in LANGS}
        colour = "grijs" if row["straks"] else COLOURS[row["mis"]]
        if row["id"] == "meld":  # the row of the window names the phones
            text = {lang: each[lang]["kort"] if row["mis"] else _phones(lang, phones) for lang in LANGS}
        elif row["id"] == "batterij":  # the name of a sensor may stand in the text
            text = {lang: each[lang]["kort"] for lang in LANGS}
        else:
            text = {lang: each[lang]["nu"] for lang in LANGS}
        out.append({"id": row["id"], "naam": {lang: each[lang]["naam"] for lang in LANGS}, "kleur": colour, "tekst": text,
                    "oplossen": OPEN if colour in ("oranje", "rood") else None,
                    "sinds": iso(since[row["id"]]) if colour in ("oranje", "rood") and row["id"] in since else None})
    return out


DEFINITION = {"ems": "ems.controle.ev_control_pro", "domain": "controle", "unit": "aantal", "cad": 6 * 3600, "cad_txt": "elke 6 uur, en direct bij een wijziging",
              "name": "EV-Control Pro EMS controle", "about": "Controleer mijn installatie, zoals het venster in de app. De waarde is het aantal onderdelen dat oranje of rood is.", "extra": ["onderdelen"]}
OPEN = "/hesc-v4/home-ev-solar-control"
