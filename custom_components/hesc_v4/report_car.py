"""The first parts of the report: the car (24-12-2026). Per car: how it stands now, its charge plan, what was charged and what it cost, and the charger.

Pure (no Home Assistant). Everything shown here is something the app already keeps: the charge plan, the costs per day (costs.py), the history of this car
and the last answer of the charger guard. Nothing is worked out anew; what is not kept (kWh and amount per grid charge) is said to be not kept.
"""
from __future__ import annotations

import json
import math
import re
from collections.abc import Callable, Mapping
from datetime import datetime
from typing import Any, Final
from zoneinfo import ZoneInfo

from . import costs

# what the coordinator hands over of the states, per car (the rest of the states stays out of it)
_DAY = re.compile(r"(?<![\d-])(\d\d-\d\d)(?![\d-])")  # a day in a table never breaks at its dash on a phone
NEEDS: Final = ("sensor.hesc_charge_plan", "sensor.hesc_expected_charge_cost", "sensor.hesc_charging_costs", "sensor.hesc_ev_soc", "sensor.hesc_prices",
                "input_text.hesc_plan_status", "input_text.hesc_reason", "input_boolean.hesc_costs_all_in", "input_number.hesc_costs_markup",
                "input_number.hesc_costs_vat", "input_number.hesc_ev_active_w")
PARTS: Final = (("car", "Your car"), ("plan", "Charge plan"), ("charges", "Charging and costs"), ("charger", "Charger"))
MAX_DAYS: Final = 31
MAX_CHARGES: Final = 40

STARTED: Final = {"resume_confirmed": "succeeded", "resume_skipped": "was already charging", "resume_retry": "tried again", "grid_start_retry": "tried again",
                  "resume_failed": "failed", "start_refused": "failed"}
PAUSED: Final = {"pause_confirmed": "succeeded", "pause_skipped": "stood still already", "pause_retry": "tried again", "pause_failed": "failed"}


def _esc(v: Any) -> str:
    return ("–" if v is None or v == "" else str(v)).replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def _num(v: Any) -> float | None:
    try:
        x = float(v)
    except (TypeError, ValueError):
        return None
    return x if math.isfinite(x) else None


def _time(v: Any) -> datetime | None:
    try:
        t = datetime.fromisoformat(str(v).replace("Z", "+00:00"))
    except ValueError:
        return None
    return t if t.tzinfo is not None else None


def rows_of(text: str) -> list[dict[str, Any]]:
    out = []
    for line in (text or "").split("\n"):
        try:
            r = json.loads(line) if line.strip() else None
        except ValueError:
            continue
        if isinstance(r, dict):
            out.append(r)
    return out


# What chargers call their state (Wallbox, Easee, Zappi, Peblar, go-e, Ohme, OCPP), in words of ours; anything else stays as the charger gives it
STATUS: Final = {
    "charging": "Charging", "charge": "Charging", "boosting": "Charging", "paused": "Paused", "pause": "Paused", "suspended": "Paused", "suspendedevse": "Paused",
    "completed": "Finished", "complete": "Finished", "finished": "Finished", "finishing": "Finished", "charging finished vehicle still connected": "Finished",
    "ready": "Ready", "available": "No car connected", "charger ready no vehicle": "No car connected", "ready to charge": "Ready to charge", "ev ready": "Ready to charge",
    "waiting": "Waiting", "scheduled": "Waiting for the schedule", "waiting for car demand": "Waiting for the car", "waiting for ev": "Waiting for the car",
    "waiting for vehicle": "Waiting for the car", "suspendedev": "Waiting for the car", "awaiting start": "Waiting for the start", "preparing": "Waiting for the start",
    "waiting in queue by eco smart": "Waiting for sun", "waiting in queue by power boost": "Waiting for room on the house connection",
    "waiting in queue by power sharing": "Waiting for another charger", "awaiting authorization": "Waiting for approval", "pending approval": "Waiting for approval",
    "connected": "Car connected", "ev connected": "Car connected", "plugged in": "Car connected", "on": "Car connected",
    "disconnected": "No car connected", "ev disconnected": "No car connected", "no ev connected": "No car connected", "unplugged": "No car connected", "off": "No car connected",
    "locked": "Locked", "locked car connected": "Locked, car connected", "updating": "Updating", "error": "Fault", "fault": "Fault", "faulted": "Fault",
    "offline": "Not reachable", "unavailable": "Not reachable", "unknown": "Unknown",
}


def status_text(status: Any, T: Callable[[str], str]) -> Any:
    """The state of the charger in the language of the reader; a text we do not know stays exactly as the charger gives it."""
    key = " ".join(re.sub(r"[_\-.,:()]+", " ", str(status if status is not None else "")).lower().split())
    return T(STATUS[key]) if key in STATUS else status


def last_result(rows: list[dict[str, Any]], names: Mapping[str, str]) -> dict[str, Any] | None:
    """The newest line of the history that says how starting (or pausing) the charger went; in shadow mode nothing is switched."""
    return next((r for r in reversed(rows) if r.get("type") == "charge_plan" and not r.get("shadow") and r.get("event") in names
                 # the plan counts three tries in about 90 seconds, the time a charger needs to show a pause: only the charger guard (5 minutes, "notified") says it failed
                 and not (r.get("event") == "pause_failed" and not r.get("notified"))), None)


def charges_of(rows: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Every charge the history has, newest first: from the grid (grid_start with the grid_stop after it) and on the sun (a finished solar charge)."""
    out: list[dict[str, Any]] = []
    busy: dict[str, Any] | None = None
    for r in rows:
        if r.get("shadow"):
            continue
        if r.get("type") == "charge_plan" and r.get("event") == "grid_start":
            busy = {"from": "grid", "start": r.get("ts"), "end": None, "minutes": None, "soc": [r.get("soc"), None], "wh": None, "why": r.get("reason")}
            out.append(busy)
        elif r.get("type") == "charge_plan" and r.get("event") == "grid_stop" and busy is not None:
            busy.update(end=r.get("ts"), minutes=r.get("minutes"), soc=[busy["soc"][0], r.get("soc")], stop=r.get("reason"))
            busy = None
        elif r.get("type") == "eco_charge":
            a, b = r.get("start_ctx") or {}, r.get("end_ctx") or {}
            out.append({"from": "sun", "start": r.get("start") or r.get("ts"), "end": r.get("ts") if r.get("start") else None, "minutes": r.get("minutes"),
                        "soc": [a.get("ev_soc"), b.get("ev_soc")], "wh": r.get("ev_wh"), "sun": r.get("ev_green_kwh"), "why": None, "stop": r.get("reason")})
    out.sort(key=lambda c: str(c["start"] or ""), reverse=True)
    return out


def build(cars: list[dict[str, Any]], *, T: Callable[[str], str], ENG: Callable[[Any], Any], now_ms: float, tz: str, solar: bool = True) -> dict[str, str]:
    """{part: html}. cars: per car {"name", "charger", "S" (its states, NEEDS), "history" (text), "connected", "power_w", "switch", "status"}."""
    zone, two = ZoneInfo(tz), len(cars) > 1
    now = datetime.fromtimestamp(now_ms / 1000, zone)
    out = {key: "" for key, _ in PARTS}

    for car in cars:
        S = car.get("S") or {}

        def state(eid: str) -> Any:
            v = (S.get(eid) or {}).get("state")  # noqa: B023
            return None if v in (None, "", "unknown", "unavailable") else v

        def attrs(eid: str) -> dict[str, Any]:
            return (S.get(eid) or {}).get("attributes") or {}  # noqa: B023
        pa = attrs("sensor.hesc_prices")
        sym, _cur, dec, after = costs._money(pa)

        def amount(v: float) -> str:
            s = f"{v:.2f}".replace(".", dec)  # noqa: B023
            return s + " " + sym if after else sym + ("" if dec == "." else " ") + s  # noqa: B023

        def nr(v: Any, d: int = 1, unit: str = "") -> str:
            x = _num(v)
            return "–" if x is None else f"{x:.{d}f}".replace(".", dec) + unit  # noqa: B023

        def when(v: Any, day: bool = True) -> str:
            t = v if isinstance(v, datetime) else _time(v)
            if t is None:
                return "–"
            t = t.astimezone(zone)
            return t.strftime("%d-%m, %H:%M" if day else "%H:%M")

        def span(a: datetime, b: datetime) -> str:
            same = a.astimezone(zone).date() == b.astimezone(zone).date() or (b.astimezone(zone).strftime("%H:%M") == "00:00")
            return when(a) + " – " + when(b, day=not same)

        def kv(pairs: list[tuple[str, str] | None]) -> str:
            return '<div class="panel">' + "".join(f'<div class="kvr"><span>{p[0]}</span><b>{p[1]}</b></div>' for p in pairs if p) + "</div>"

        def table(head: list[str], body: list[list[str]]) -> str:
            return ('<div class="box"><table><tr>' + "".join(f"<th>{T(h)}</th>" for h in head) + "</tr>"
                    + "".join("<tr>" + "".join("<td>" + _DAY.sub(r'<span class="d">\1</span>', c) + "</td>" for c in r) + "</tr>" for r in body) + "</table></div>")
        try:
            plan = json.loads(attrs("sensor.hesc_charge_plan").get("plan") or "{}")
        except (TypeError, ValueError):
            plan = {}
        plan = plan if isinstance(plan, dict) else {}
        rows = rows_of(car.get("history") or "")
        charger = str(plan.get("charger") or car.get("charger") or "")
        charger = T("Not chosen yet") if charger in ("", "Not chosen") else charger
        head = f'<h3 class="car">{_esc(car.get("name"))}</h3>' if two else ""
        soc, power, active = _num(state("sensor.hesc_ev_soc")), _num(car.get("power_w")), _num(state("input_number.hesc_ev_active_w")) or 400
        charging = power is not None and power >= active
        on = bool(plan.get("active"))
        until = _time(plan.get("prices_until"))

        # 1. the car now
        out["car"] += head + kv([
            None if two else (T("Car"), _esc(car.get("name"))),
            (T("Charger"), _esc(charger)),
            (T("Connected"), "–" if car.get("connected") is None else T("yes") if car["connected"] else T("no")),
            (T("Battery now"), "–" if soc is None else f"{soc:.0f}%"),
            (T("Goal"), f"{plan['goal']}%" if on and plan.get("goal") is not None else "–"),
            (T("Ready at"), when(plan.get("deadline")) if on else "–"),
            (T("What it does now"), "–" if power is None else T("Charging with ") + nr(power / 1000, 1, " kW") if charging else T("Not charging")),
            (T("Why"), _esc(ENG(state("input_text.hesc_plan_status")))),
            (T("Sun"), _esc(ENG(state("input_text.hesc_reason")))) if solar else None])

        # 2. the plan
        quarters = sorted(t for t in (_time(x) for x in plan.get("planned") or []) if t is not None)
        maybe = {t for t in (_time(x) for x in plan.get("planned_forecast") or []) if t is not None}
        blocks: list[list[Any]] = []
        for t in quarters:
            if blocks and blocks[-1][1] == t and blocks[-1][3] == (t in maybe):
                blocks[-1][1] = datetime.fromtimestamp(t.timestamp() + 900, zone)
                blocks[-1][2] += 1
            else:
                blocks.append([t, datetime.fromtimestamp(t.timestamp() + 900, zone), 1, t in maybe])
        cost = attrs("sensor.hesc_expected_charge_cost").get("display")
        waits = plan.get("waiting_for_prices") is True
        out["plan"] += head + (kv([
            (T("Ready at"), when(plan.get("deadline"))),
            (T("Goal"), f"{plan['goal']}%" if plan.get("goal") is not None else "–"),
            (T("Needed"), nr(plan.get("need_kwh"), 1, " kWh")),
            (T("Of which expected from the sun"), nr(plan.get("solar_kwh"), 1, " kWh")) if solar else None,
            (T("Of which planned from the grid"), nr(plan.get("grid_kwh"), 1, " kWh")),
            (T("Planned quarters"), _esc(plan.get("quarters", len(quarters)))),
            (T("Average price"), "–" if waits else nr(plan.get("avg_price_ct"), 1, " ct/kWh")),
            (T("Expected costs"), "–" if waits else _esc(cost)),
            (T("Prices known until"), when(until)),
            (T("Waiting for prices"), when(plan.get("prices_expected"))) if waits else None,
            (T("Attention"), '<span class="warn">' + T("Not enough time left for the goal") + "</span>") if plan.get("short_of_time") else None])
            + (table(["Planned", "Quarters", "Price"], [[span(a, b), str(n), T("expected") if fc else T("known")] for a, b, n, fc in blocks]) if blocks
               else f'<div class="sub">{T("No quarters planned.")}</div>')
            if on else kv([(T("Charge plan"), T("No plan active")), (T("Prices known until"), when(until))]))

        # 3. what was charged and what it cost
        days = [d for d in reversed(attrs("sensor.hesc_charging_costs").get("days") or []) if isinstance(d, list) and len(d) >= 5 and ((_num(d[1]) or 0) > 0 or (_num(d[2]) or 0) > 0)]
        unknown = [(_num(d[4]) or 0) > 0.005 for d in days[:MAX_DAYS]]
        body = [[_esc(str(d[0])[8:10] + "-" + str(d[0])[5:7]), nr(d[2], 2)] + ([nr(d[1], 2)] if solar else [])
                + ["<b>" + amount(costs.allin_cost(S, d[1:])) + "</b>" + (" *" if part else "")]
                for d, part in zip(days, unknown, strict=False)]
        cost_table = (table(["Day", "From the grid kWh"] + (["From the sun kWh"] if solar else []) + ["Amount"], body) if body
                      else f'<div class="box"><span class="mut">{T("Nothing charged yet.")}</span></div>')
        charges = [c for c in charges_of(rows) if solar or c["from"] == "grid"][:MAX_CHARGES]

        def soc_txt(c: dict[str, Any]) -> str:
            a, b = (_num(x) for x in c["soc"])
            return "–" if a is None and b is None else f"{'?' if a is None else f'{a:.0f}'} → {'?' if b is None else f'{b:.0f}'}%"

        def kwh_txt(c: dict[str, Any]) -> str:
            wh, sun = _num(c["wh"]), _num(c.get("sun"))
            return nr(None if wh is None else wh / 1000, 2) + ("" if wh is None or sun is None else f' <span class="mut">({nr(sun, 2)} {T("from the sun")})</span>')
        list_ = [[when(c["start"]), T("running") if c["end"] is None and c is charges[0] and charging else when(c["end"]), T("the sun") if c["from"] == "sun" else T("the grid"),
                  nr(c["minutes"], 0), soc_txt(c), kwh_txt(c), _esc(ENG(c.get("stop") or c["why"]))] for c in charges]
        out["charges"] += (head + f'<div class="sub">{T("Per day, newest first. The amount is what the charge from the grid cost with your contract.")}</div>' + cost_table
                           + (f'<div class="sub">* {T("The price was unknown for part of this day.")}</div>' if any(unknown) else "")
                           + f'<details class="compact charges" open><summary>{T("Charges")} · {len(list_)}</summary>'
                           + (table(["Start", "End", "From", "Min", "Battery", "kWh", "Reason"], list_) if list_ else f'<div class="box"><span class="mut">{T("No charges yet.")}</span></div>')
                           + "</details>"
                           + f'<div class="sub">{T("EV-Control Pro keeps the kWh and the amount from the grid per day, not per charge.")}</div>')

        # 4. the charger
        def result(names: Mapping[str, str]) -> str:
            r = last_result(rows, names)  # noqa: B023
            if r is None:
                return T("not yet")
            word = names[r["event"]]
            n = r.get("attempts") or r.get("attempt") or r.get("try")
            tail = f" · {n} " + T("attempt" if n == 1 else "attempts") if n and word != "succeeded" or (n or 0) > 1 else ""
            return (f'<span class="{"warn" if word == "failed" else "up" if word == "succeeded" else ""}">{T(word)}</span> · {when(r.get("ts"))}{tail}')
        sw = str(car.get("switch") or "")
        out["charger"] += head + kv([
            (T("Make"), _esc(charger)),
            (T("State"), _esc(status_text(car.get("status"), T))),
            (T("Power now"), nr(None if power is None else power / 1000, 1, " kW")),
            (T("Start/stop switch"), T("On") if sw == "on" else T("Off") if sw == "off" else T("not available") if sw in ("unavailable", "unknown") else _esc(sw)) if sw else None,
            (T("Starting, last time"), result(STARTED)),
            (T("Pausing, last time"), result(PAUSED))])
    out["_made"] = now.isoformat()
    return out
