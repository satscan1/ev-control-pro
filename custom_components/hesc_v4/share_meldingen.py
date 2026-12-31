"""EMS: the open notices of EV-Control Pro as ems.meldingen.ev_control_pro.

A notice is open as long as it is really so and goes away when the app itself sees that it is good. Looking only: nothing here sends a
message or touches the charger. The switches per kind of message are for the phone only, not for this.
``seen(...)`` gives per notice True (it is so), False (seen to be good) or None (cannot tell now: what was open stays, so a restart does not lose
or double a "sinds").
"""

from __future__ import annotations

import re
from typing import Any

from . import charger_guard, charger_order, texts
from . import ids as hesc_ids
from . import share_car as sc

LANGS = ("nl", "en", "de")
GOAL_HOURS = 24
LATCHED = ("doel_niet_gehaald", "laadpaal_storing")  # these happen once; they stay until seen to be good
OPEN = "/hesc-v4/home-ev-solar-control"  # the dashboard with the line that opens "Check my installation"; a window has no address of its own

# The sentences the app already has (texts.py translates them): the one but last is the effect, the last is what to do.
_TEXT = {
    "pauzeert_niet": ("storing", "Charger does not pause",
                      "EV-Control Pro asked the charger to pause 3 times but it still charges 0 W (status: x). Last error: x. Charging may continue outside the plan. Please check the charger."),
    "hervat_niet": ("storing", "Charger does not resume",
                    "EV-Control Pro asked the charger to resume 3 times but it is still paused (status: x). Last error: x. The car may not charge as planned. Please check the charger."),
    "weigert_te_starten": ("storing", "Charger refuses to start",
                           "The charger did not start 3 times. EV-Control Pro stops trying for this plan. Check the car and the charger."),
    "laadpaal_storing": ("storing", "Charger fault",
                         "EV-Control Pro could not switch the charger back on after 3 attempts (x). The EV may not charge as planned. Please check the charger."),
    "zonnestand_schakelt_niet": ("storing", "Charger solar mode does not switch",
                                 "EV-Control Pro asked the charger to set its solar mode to x but it still shows y. EV-Control Pro keeps trying. The charger may charge from the grid meanwhile. Please check the charger."),
    "doel_niet_gehaald": ("let_op", "EV goal missed", "Sat 07:00: 60% instead of 80%. Check the car."),
    "laden_buiten_plan": ("let_op", "EV charges outside the plan",
                          "The charger charges 0 W from the grid outside the plan (not by hand, not in solar mode). EV-Control Pro tries to pause it. Check the charger and the car."),
    "geen_zonverwachting": ("tip", None, None),
}
_UNCONFIRMED = ("EV goal not confirmed", "Sat 07:00: battery level unknown, 80% not confirmed. Check the car.")
_NO_FORECAST = {
    "nl": ("Geen zonverwachting", "Het laadplan rekent nu geen zon mee.", "Kies bij Instellingen een zonvoorspelling."),
    "en": ("No solar forecast", "The charge plan counts no sun now.", "Choose a solar forecast under Settings."),
    "de": ("Keine Solarprognose", "Der Ladeplan rechnet jetzt keine Sonne ein.", "Wähle unter Einstellungen eine Solarprognose."),
}


def _say(text: str, lang: str) -> str:
    return text if lang == "en" else texts.translate(text, lang)


def texts_of(kind: str, data: dict[str, Any]) -> dict[str, Any]:
    out: dict[str, Any] = {"titel": {}, "oorzaak": None, "gevolg": {}, "stappen": {}}
    title, msg = _TEXT[kind][1:]
    if kind == "doel_niet_gehaald" and data.get("unconfirmed"):
        title, msg = _UNCONFIRMED
    for lang in LANGS:
        if kind == "geen_zonverwachting":
            t, effect, step = _NO_FORECAST[lang]
        else:
            parts = re.split(r"(?<=\.) ", _say(msg, lang))
            t, effect, step = _say(title, lang), parts[-2], parts[-1]
            if kind == "doel_niet_gehaald" and data.get("values"):
                goal, soc = data["values"].get("goal"), data["values"].get("soc")
                if data.get("unconfirmed"):
                    effect = effect.replace("80%", f"{goal}%")
                elif soc is not None:
                    effect = effect.replace("60%", f"{soc}%").replace("80%", f"{goal}%")
                effect = effect.split(": ", 1)[-1]  # without the example day
        out["titel"][lang], out["gevolg"][lang], out["stappen"][lang] = t, effect, [step]
    if data.get("error"):  # only when the app really knows: the error the charger gave
        out["oorzaak"] = {lang: _say("Last error: x.", lang).replace("x.", f"{data['error']}.") for lang in LANGS}
    return out


def seen(hass, coordinator, car: str) -> dict[str, tuple[bool | None, dict[str, Any]]]:
    """What the app sees now of one car: kind -> (True | False | None, extra)."""
    with coordinator.as_car(car):
        flow = coordinator.plan_flow
        r = coordinator._guard_readings()
        order = coordinator._order_setup()
        inp = coordinator._round_inputs
        err = (coordinator._cmd_errors.get(str(coordinator.settings.get("charger_start_stop_entity") or "").strip()) or {}).get("last")
        status = str(coordinator.published.get("input_text.hesc_plan_status") or "")
    wish = flow.get("hescGuard") or {}
    x = flow.get("hescPlan")
    st = flow.get("hescOrder") or {}
    unplugged = inp is not None and not inp.ev_connected
    power, active = r.get("power_w"), r.get("active_w")
    charging = None if power is None else power >= active and not charger_guard.is_paused_text(r.get("status"))
    rest = power is not None and charger_guard.at_rest(r.get("status"), power, active, r.get("house_w"))
    told = lambda kind: wish.get("kind") == kind and wish.get("told") is not None
    want = st.get("want")

    def answer(yes: bool, good: bool):
        return True if yes else False if good or unplugged else None

    mode_ok = False
    if order and want:
        m = hass.states.get(order["mode"])
        mode_ok = m is not None and charger_order.norm(m.state) == charger_order.norm(charger_order.target_mode(st, order["on"], order["off"]))
    refused = bool(x) and (x.get("refused") or 0) >= 3 and bool(x.get("refusedNotified"))
    out = {
        "pauzeert_niet": (answer(told(charger_guard.PAUSE) or "pause refused 3x" in status, rest or want == charger_order.RUN), {"error": err}),
        "hervat_niet": (answer(told(charger_guard.RESUME), bool(charging) or want == charger_order.REST), {"error": err}),
        "weigert_te_starten": (answer(refused, bool(charging)), {}),
        "laadpaal_storing": (answer(False, bool(charging)), {}),  # opened by the event, see Tracker.event
        "zonnestand_schakelt_niet": (answer(bool(st.get("told")), mode_ok), {}),
        "doel_niet_gehaald": (answer(False, False), {}),
        "laden_buiten_plan": (answer(bool(x and x.get("outsideWarned")), power is not None and not charging), {}),
    }
    check = hass.states.get(hesc_ids.real(hass, "binary_sensor.hesc_v4_check_sources"))
    no_solar = sc._setup(hass, "ev1").get("hesc_no_solar") == "on"
    if car == "ev1":
        if no_solar:
            out["geen_zonverwachting"] = (False, {})
        elif check is None or check.state not in ("on", "off"):
            out["geen_zonverwachting"] = (None, {})
        else:
            missing = str(check.attributes.get("missing") or "") if check.state == "off" else ""
            out["geen_zonverwachting"] = ("solar forecast" in missing, {})
    return out


class Tracker:
    """The open notices, each with since when; kept in a small file so a restart changes nothing."""

    def __init__(self) -> None:
        self.items: dict[str, dict[str, Any]] = {}

    def event(self, car: str, rec: dict[str, Any], now: float) -> bool:
        """An event of the app's history (charge plan): the things that happen once."""
        name = rec.get("event")
        if name == "goal_missed":
            soc, goal = rec.get("soc"), rec.get("goal")
            return self._open(f"doel_niet_gehaald_{car}", now, {"values": {"soc": None if soc is None else round(soc), "goal": round(goal)}}, True)
        if name == "goal_unknown" and rec.get("reason") == "no battery level" and rec.get("goal") is not None:
            return self._open(f"doel_niet_gehaald_{car}", now, {"unconfirmed": True, "values": {"goal": round(rec["goal"])}}, True)
        if name == "goal_check" and rec.get("ok"):
            return self.items.pop(f"doel_niet_gehaald_{car}", None) is not None
        if name == "resume_failed" and not rec.get("notified"):  # the plan control gave up: the charger is at fault
            return self._open(f"laadpaal_storing_{car}", now, {}, True)
        return False

    def _open(self, key: str, now: float, data: dict[str, Any], again: bool = False) -> bool:
        have = self.items.get(key)
        if have is not None and not again:
            if data.get("error") and have["data"].get("error") != data["error"]:
                have["data"] = data
                return True
            return False
        self.items[key] = {"since": now, "data": data}
        return True

    def update(self, car: str, found: dict[str, tuple[bool | None, dict[str, Any]]], now: float) -> bool:
        changed = False
        for kind, (state, data) in found.items():
            key = f"{kind}_{car}"
            if state is True:
                changed |= self._open(key, now, {k: v for k, v in data.items() if v})
            elif state is False:
                changed |= self.items.pop(key, None) is not None
        old = self.items.get(f"doel_niet_gehaald_{car}")
        if old is not None and now - old["since"] >= GOAL_HOURS * 3600:
            del self.items[f"doel_niet_gehaald_{car}"]
            changed = True
        return changed

    def keep(self, cars: list[str]) -> bool:
        gone = [k for k in self.items if k.rsplit("_", 1)[1] not in cars]
        for k in gone:
            del self.items[k]
        return bool(gone)

    def merge(self, data: dict[str, Any] | None) -> None:
        for key, item in ((data or {}).get("items") or {}).items():
            if isinstance(item, dict) and "since" in item and key.rsplit("_", 1)[0] in _TEXT:
                self.items[key] = {"since": item["since"], "data": item.get("data") or {}}

    def dump(self) -> dict[str, Any]:
        return {"items": {k: dict(v) for k, v in self.items.items()}}

    def rows(self, iso) -> list[dict[str, Any]]:
        out = []
        for key, item in sorted(self.items.items(), key=lambda kv: (kv[1]["since"], kv[0])):
            kind = key.rsplit("_", 1)[0]
            out.append({"id": key, "soort": _TEXT[kind][0], "sinds": iso(item["since"]), **texts_of(kind, item["data"]),
                        "open": OPEN, "oplosbaar": "nee"})
        return out


DEFINITION = {"ems": "ems.meldingen.ev_control_pro", "domain": "meldingen", "unit": "aantal", "cad": 6 * 3600, "cad_txt": "elke 6 uur, en direct bij een wijziging",
              "name": "EV-Control Pro EMS meldingen", "about": "De meldingen van EV-Control Pro die nu open staan. De waarde is het aantal; 0 = alles goed.", "extra": ["meldingen"]}
