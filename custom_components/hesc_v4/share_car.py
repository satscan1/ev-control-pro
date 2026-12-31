"""EMS: what EV-Control Pro shares of each car.

ems.ev.auto_<a>, ems.ev.geschiedenis_<a>, ems.ev.plan_<a> and ems.ev.agenda_<a>, <a> = ev1 or ev2 (ev2 only with a second car).
Everything comes from the same entities as the main screen and the report; this module never reads a shared value back and never changes charging.
The quarters of the past are kept by Recorder (one small file per car, about two days), also with the EMS connection off.
"""

from __future__ import annotations

import json
import time
from datetime import datetime
from pathlib import Path
from typing import Any

from . import auto_batterij as ab
from . import ems as E
from . import ids as hesc_ids

CARS = ("ev1", "ev2")
QUARTER = 900
ROWS = 96
KEEP = 2 * 86400
MAX_GAP = 75  # s: a longer gap between two samples is time Home Assistant was not measuring
MIN_COVER = 840  # s of the 900 a quarter must have been measured, else it is unknown
COLOURS = {"ev1": "#3fc8f4", "ev2": "#ff8a65"}  # as the cards when the colour is not known

REASONS = {
    "goedkoop": {"nl": "gepland: hoort bij de goedkoopste kwartieren", "en": "planned: one of the cheapest quarters", "de": "geplant: gehört zu den günstigsten Viertelstunden"},
    "goedkoop_verwacht": {"nl": "gepland op een verwachte prijs", "en": "planned on an expected price", "de": "auf einen erwarteten Preis geplant"},
    "duurder": {"nl": "niet nodig: er zijn goedkopere kwartieren", "en": "not needed: there are cheaper quarters", "de": "nicht nötig: es gibt günstigere Viertelstunden"},
    "niet_nodig": {"nl": "niets van het net nodig", "en": "nothing needed from the grid", "de": "nichts aus dem Netz nötig"},
    "na_klaartijd": {"nl": "na de klaartijd", "en": "after the ready-by time", "de": "nach der Fertig-Zeit"},
    "wacht_op_prijzen": {"nl": "wacht op de nieuwe prijzen", "en": "waiting for the new prices", "de": "wartet auf die neuen Preise"},
    "geen_planning": {"nl": "er staat niets gepland", "en": "nothing is planned", "de": "nichts ist geplant"},
}


def cars(hass) -> list[str]:
    """The cars that are set up: as the main screen sees them."""
    return [c for c in CARS if c == "ev1" or hass.states.get(hesc_ids.real(hass, "text.hesc_v4_ev2_car_name")) is not None]


def _state(hass, eid: str):
    return hass.states.get(hesc_ids.real(hass, eid))


def _ok(hass, eid: str):
    return E._good(hass, hesc_ids.real(hass, eid))


def _setup(hass, car: str) -> dict[str, Any]:
    s = _state(hass, "sensor.hesc_v4_setup" if car == "ev1" else "sensor.hesc_v4_ev2_setup")
    return dict(s.attributes) if s is not None else {}


def _round(x: float | None, d: int = 0):
    if x is None:
        return None
    r = round(x, d)
    return int(r) if r == int(r) else r


def soc_now(hass, car: str) -> tuple[float | None, str | None, Any]:
    """(level in %, gemeten | geschat, state). Only an average of earlier days is no value."""
    s = _ok(hass, f"sensor.hesc_v4_{car}_ev_battery_level_with_fallbacks")
    if s is None:
        return None, None, None
    kind = {"main": "gemeten", "backup": "gemeten", "last_known": "geschat"}.get(s.attributes.get("source"))
    value = E._num(s.state) if kind else None
    return value, kind if value is not None else None, s


def power_now(hass, car: str) -> tuple[float | None, bool | None]:
    """(charging power in W, is it charging) with the same rule as ems.ev.laadt: paused = no."""
    s = _ok(hass, f"sensor.hesc_v4_{car}_ev_charging_power")
    w = E._num(s.state) if s is not None else None
    if w is None:
        return None, None
    if str(s.attributes.get("unit_of_measurement") or "").lower() == "kw":
        w *= 1000
    sw = E._good(hass, _setup(hass, car).get("hesc_charger_start_stop_entity") or None)
    if sw is not None and sw.state == "off":
        return 0.0, False
    threshold = None
    for eid in (hesc_ids.real(hass, "number.hesc_v4_charger1_ev_charging_threshold"), "input_number.hesc_ev_active_w"):
        t = E._good(hass, eid)
        if t is not None:
            threshold = E._num(t.state)
            break
    return w, w > (400.0 if threshold is None else threshold)


def source_now(hass, car: str, now: float) -> str:
    """Where the charging comes from: zon (the charger is in solar mode), thuisbatterij (experiment), else net."""
    sun = _state(hass, f"binary_sensor.hesc_v4_{car}_charger_in_solar_mode")
    if sun is not None and sun.state == "on":
        return "zon"
    if ab.experiment_aan(hass):
        res = E._calc_laadplan(hass, car)
        if res.get("ok"):
            for part in res["extra"]["kwartieren"]:
                t = E._ts(part.get("van") or part.get("tijd"))
                if t is not None and t <= now < t + QUARTER and part.get("bron") == "thuisbatterij":
                    return "thuisbatterij"
    return "net"


def price_now(hass, quarter: float) -> float | None:
    to_ct = E._all_in(hass)[0]
    if to_ct is None:
        return None
    p = E._price_quarters(hass, to_ct)[0].get(quarter)
    return round(p[0], 2) if p else None


def _measured_at(hass, soc_state) -> str | None:
    """The time of the measurement itself: of the car's battery sensor."""
    a = soc_state.attributes
    src = hass.states.get(a.get("main_sensor") if a.get("source") == "main" else a.get("backup_sensor") or "")
    if src is None or E._num(src.state) is None:
        return None
    t = getattr(src, "last_reported", None) or src.last_updated
    return E._iso(t)


class Recorder:
    """The quarters of the last two days per car: charging or not, kWh, source, level at the end and price."""

    def __init__(self) -> None:
        self.quarters: dict[str, dict[str, dict[str, Any]]] = {}
        self.measured: dict[str, str] = {}
        self._last: dict[str, dict[str, Any]] = {}
        self._open: dict[str, dict[str, Any]] = {}

    def sample(self, hass, car: str, now: float) -> bool:
        """Count the time since the last sample with what was seen then; True when a quarter was closed."""
        prev, closed = self._last.get(car), False
        if prev is not None and 0 < now - prev["t"] <= MAX_GAP:
            a = prev["t"]
            while a < now:
                q = E._q(a)
                b = min(now, q + QUARTER)
                o = self._open.get(car)
                if o is None or o["q"] != q:
                    closed |= self._close(car)
                    o = self._open[car] = {"q": q, "cover": 0.0, "kwh": {}, "laadt": False, "soc": None, "prijs": None}
                if prev["w"] is not None:
                    o["cover"] += b - a
                    if prev["on"]:
                        o["laadt"] = True
                        o["kwh"][prev["bron"]] = o["kwh"].get(prev["bron"], 0.0) + prev["w"] * (b - a) / 3600000
                    o["soc"], o["prijs"] = prev["soc"], prev["prijs"]
                a = b
        o = self._open.get(car)
        if o is not None and now >= o["q"] + QUARTER:
            closed |= self._close(car)
        w, on = power_now(hass, car)
        soc, kind, state = soc_now(hass, car)
        if kind == "gemeten":
            at = _measured_at(hass, state)
            if at:
                self.measured[car] = at
        self._last[car] = {"t": now, "w": w, "on": bool(on), "bron": source_now(hass, car, now) if on else None,
                           "soc": _round(soc), "prijs": price_now(hass, E._q(now))}
        old = [k for k in self.quarters.get(car, {}) if int(k) < now - KEEP]
        for k in old:
            del self.quarters[car][k]
        return closed

    def _close(self, car: str) -> bool:
        o = self._open.pop(car, None)
        if o is None or o["cover"] < MIN_COVER:
            return False
        kwh = sum(o["kwh"].values())
        self.quarters.setdefault(car, {})[str(int(o["q"]))] = {
            "laadt": o["laadt"], "kwh": round(kwh, 3), "bron": max(o["kwh"], key=o["kwh"].get) if o["kwh"] else "geen",
            "soc_pct": o["soc"], "prijs_ct": o["prijs"]}
        return True

    def dump(self, car: str | None = None) -> dict[str, Any]:
        pick = lambda d: {k: (dict(v) if isinstance(v, dict) else v) for k, v in d.items() if car in (None, k)}
        return {"q": pick(self.quarters), "meting": pick(self.measured)}

    def merge(self, data: dict[str, Any] | None) -> None:
        for car, rows in ((data or {}).get("q") or {}).items():
            if isinstance(rows, dict):
                self.quarters[car] = {**rows, **self.quarters.get(car, {})}
        for car, at in ((data or {}).get("meting") or {}).items():
            self.measured.setdefault(car, at)

    @staticmethod
    def write(path: Path, data: dict[str, Any]) -> None:
        path.parent.mkdir(parents=True, exist_ok=True)
        tmp = path.with_name(path.name + ".tmp")
        tmp.write_text(json.dumps(data, separators=(",", ":")), "utf-8")
        tmp.replace(path)

    @staticmethod
    def read(path: Path) -> dict[str, Any] | None:
        try:
            data = json.loads(path.read_text("utf-8"))
        except (OSError, ValueError):
            return None
        return data if isinstance(data, dict) else None


# ---------------------------------------------------------------- calculations


def _src(state, required: bool = True) -> dict[str, Any]:
    return {"id": state.entity_id, "soort": "afgeleid", "verplicht": required}


def calc_auto(hass, car: str, rec: Recorder) -> dict[str, Any]:
    conn = _state(hass, f"binary_sensor.hesc_v4_{car}_ev_connected")
    soc, kind, soc_state = soc_now(hass, car)
    level = _state(hass, f"sensor.hesc_v4_{car}_ev_battery_level_with_fallbacks")
    states = [s for s in (conn, level) if s is not None]
    if not states:
        return {"ok": False, "missing": f"auto van EV-Control Pro (binary_sensor.hesc_v4_{car}_ev_connected)", "sources": [], "used": []}
    charger = _setup(hass, car).get("hesc_ev_connected_sensor")
    silent = bool(charger) and E._good(hass, charger) is None
    connected = None if silent or conn is None or str(conn.state).lower() in E.BAD else "ja" if conn.state == "on" else "nee"
    now = time.time()
    w, on = power_now(hass, car)
    plan, _ = E._plan(hass, car)
    active = bool(plan) and plan.get("active") is True
    name = _ok(hass, f"text.hesc_v4_{car}_car_name")
    colour = _state(hass, f"select.hesc_v4_{car}_colour")
    measured = None
    if kind == "gemeten":
        measured = _measured_at(hass, soc_state)
    elif kind == "geschat":
        measured = rec.measured.get(car)
    extra = {"aangesloten": connected, "gemeten_op": measured, "soc_soort": kind, "naam": name.state if name is not None else None,
             "kleur": ((colour.attributes.get("hex") if colour is not None else None) or COLOURS[car]),
             "laadt": None if on is None else "ja" if on else "nee", "vermogen_w": _round(w), "laadt_van": source_now(hass, car, now) if on else None,
             "doel_soc": _round(E._num(plan.get("goal"))) if active else None, "klaar_om": (plan.get("deadline") or None) if active else None}
    return {"ok": True, "state": _round(soc), "sources": [_src(s) for s in states], "used": states, "extra": extra}


def calc_geschiedenis(hass, car: str, rec: Recorder) -> dict[str, Any]:
    q0 = E._q(time.time())
    kept = rec.quarters.get(car, {})
    rows, total, known = [], 0.0, False
    for i in range(ROWS, 0, -1):
        t = q0 - i * QUARTER
        r = kept.get(str(int(t)))
        rows.append({"tijd": E._iso(E.dt_util.utc_from_timestamp(t)), **(r or {"laadt": None, "kwh": None, "bron": None, "soc_pct": None, "prijs_ct": None})})
        if r:
            total, known = total + r["kwh"], True
    s = _state(hass, f"sensor.hesc_v4_{car}_ev_charging_power")
    if s is None and not known:
        return {"ok": False, "missing": f"laadvermogen van EV-Control Pro (sensor.hesc_v4_{car}_ev_charging_power)", "sources": [], "used": []}
    return {"ok": True, "state": round(total, 2) if known else None, "sources": [_src(s)] if s is not None else [],
            "used": [s] if s is not None else [], "extra": {"kwartieren": rows, "auto": car.upper(), "prijsbasis": E.PRICE_BASIS}}


def calc_plan(hass, car: str, rec: Recorder) -> dict[str, Any]:
    res = E._calc_plan(hass, car)
    if not res.get("ok"):
        return res
    plan, _ = E._plan(hass, car)
    cap_state = _ok(hass, f"number.hesc_v4_{car}_ev_usable_battery_capacity")
    cap = E._num(cap_state.state) if cap_state is not None else None
    soc = E._num(plan.get("soc"))
    deadline = E._ts(plan.get("deadline"))
    grid = E._num(plan.get("grid_kwh")) or 0.0
    forecast = {E._q(t) for t in (E._ts(x) for x in (plan.get("planned_forecast") or [])) if t is not None}
    added, rows = 0.0, []
    for r in res["extra"]["kwartieren"]:
        t = E._ts(r["tijd"])
        added += r["kwh"]
        if r["laadt"]:
            why = "goedkoop_verwacht" if t in forecast else "goedkoop"
        elif plan.get("active") is not True:
            why = "geen_planning"
        elif plan.get("waiting_for_prices") is True:
            why = "wacht_op_prijzen"
        elif deadline is not None and t >= deadline:
            why = "na_klaartijd"
        else:
            why = "duurder" if grid > 0 else "niet_nodig"
        level = None if soc is None or not cap else round(min(soc + added / cap * 100, max(100.0, soc)), 1)
        rows.append({**r, "soc_pct": level, "reden": why})
    return {**res, "extra": {**res["extra"], "kwartieren": rows, "redenen": REASONS}}


def calc_agenda(hass, car: str, rec: Recorder) -> dict[str, Any]:
    s = _state(hass, f"sensor.hesc_v4_{car}_coming_week")
    days = s.attributes.get("days") if s is not None else None
    if not isinstance(days, list):
        return {"ok": False, "missing": f"komende week van EV-Control Pro (sensor.hesc_v4_{car}_coming_week)", "sources": [], "used": []}
    rows = []
    for d in days:
        leave = None
        if d.get("time"):
            naive = datetime.fromisoformat(f"{d['date']}T{d['time']}:00")
            leave = naive.replace(tzinfo=E.dt_util.DEFAULT_TIME_ZONE).isoformat()
        rows.append({"datum": d.get("date"), "vertrek": leave, "doel_soc": d.get("goal") if leave else None})
    vac = (s.attributes.get("planning") or {}).get("vacation")
    nxt = E._ts(s.state)
    return {"ok": True, "state": s.state if nxt is not None else None, "sources": [_src(s)], "used": [s],
            "extra": {"dagen": rows, "vakantie": {"van": vac.get("from"), "tot": vac.get("to")} if vac else None, "auto": car.upper()}}


CALC = {"auto": calc_auto, "geschiedenis": calc_geschiedenis, "plan": calc_plan, "agenda": calc_agenda}

_DEFS = {
    "auto": ("%", "auto",
             "Hoe vol de auto is, in %, zoals op het hoofdscherm; ook zonder laadbehoefte. soc_soort geschat = laatst bekende stand plus wat er geladen is. "
             "Geen waarde als er alleen een gemiddelde van eerdere dagen is. aangesloten is null als de laadpaal geen antwoord geeft.",
             ["aangesloten", "gemeten_op", "soc_soort", "naam", "kleur", "laadt", "vermogen_w", "laadt_van", "doel_soc", "klaar_om"]),
    "geschiedenis": ("kWh", "geschiedenis",
                     "De laatste 96 hele kwartieren van de auto, oud naar nieuw. De waarde is wat er in die 24 uur is geladen, in kWh. Een kwartier dat "
                     "niet is gemeten is null; er wordt niets achteraf aangevuld.", ["kwartieren", "auto", "prijsbasis"]),
    "plan": ("kWh", "laadplan",
             "Als ems.ev.plan, voor deze auto, met per kwartier de verwachte stand aan het eind (soc_pct) en de reden.",
             ["kwartieren", "totaal_kwh", "aantal_kwartieren", "zon_kwh", "deadline", "tot", "buiten_horizon", "auto", "prijsbasis", "redenen"]),
    "agenda": ("tijdstip", "agenda",
               "De komende zeven dagen van de auto: wanneer hij weg gaat en met welk doel, en de vakantie. De waarde is het eerstvolgende vertrek.",
               ["dagen", "vakantie", "auto"]),
}


def definition(kind: str, car: str) -> dict[str, Any]:
    unit, word, about, extra = _DEFS[kind]
    n = car[-1]
    return {"ems": f"ems.ev.{kind}_{car}", "unit": unit, "cad": E.UNCHANGED, "cad_txt": E.UNCHANGED_TXT, "name": f"EV-Control Pro EMS {word} {n}",
            "about": about, "extra": extra, "null": True}
