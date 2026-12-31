"""EMS: is there news in a shared value?

A shared value goes out at once when something in it changes, and else once per fixed time (ems.py). No news is: only a time that is different,
a measurement that moves a little (compared with what was SENT last, so small steps add up), and the list of quarters that slides on with the clock.
Nothing here changes what is calculated or shown in the app; it only decides whether a message goes out.
"""

from __future__ import annotations

import re
from datetime import datetime
from typing import Any

QUARTER = 900
TIMES = ("leeftijd_s", "bijgewerkt", "gemeten_op", "laatst_berekend", "bron_tot")
# below this a number is the same as what was sent: W, kWh, euro, ct/kWh, % of a planned level
STEP = {"vermogen_w": 500, "laadvermogen": 500, "max_laadvermogen": 500, "soc_pct": 2.0, "ct_per_kwh": 0.5, "kosten_eur": 0.10, "kosten_vandaag": 0.10,
        **{k: 0.5 for k in ("kwh", "kwh_zon", "kwh_net", "totaal_kwh", "zon_kwh", "kwh_thuisbatterij", "kwh_vandaag", "kwh_zon_vandaag", "kwh_net_vandaag")}}
# ems.ev.laadplan is also read by the window of the experiment in the app, with one decimal
STEP_LAADPLAN = {**STEP, "kw": 0.4, "kwh": 0.1, "totaal_kwh": 0.1, "kwh_net": 0.1, "kwh_thuisbatterij": 0.1}
STATE_STEP = {"laadbehoefte": 0.5, "laadprijs_dag": 0.5, "laadplan": 0.1}
FOLLOWS = ("plan", "geschiedenis", "rapport")  # the state is only a sum or the time of making: what it is made of is compared
# attributes that only count the rows of the list: the rows themselves are compared
COUNTS = {"plan": ("totaal_kwh", "aantal_kwartieren", "tot", "buiten_horizon"),
          "prijs_verwachting": ("aantal_bekend", "aantal_verwachting", "verwachting_tot")}
EXACT = ("vrijgave",)  # what Batterijplan Pro releases: its own numbers, only the times in it are no news


def _kind(key: str) -> str:
    return key[:-4] if key[-4:] in ("_ev1", "_ev2") else key


def _number(x: Any) -> bool:
    return isinstance(x, (int, float)) and not isinstance(x, bool)


def same(old: Any, new: Any, name: str = "", steps: dict[str, float] | None = None) -> bool:
    steps = steps or {}
    if isinstance(old, dict) and isinstance(new, dict):
        sub = {} if name in EXACT else steps
        if old.get("verwachting") is True or old.get("soort") == "verwachting":
            sub = {**sub, "prijs": 0.5}  # an expected price is worked out again and again
        return all(k in TIMES or same(old.get(k), new.get(k), k, sub) for k in {*old, *new})
    if isinstance(old, list) and isinstance(new, list):
        return len(old) == len(new) and all(same(a, b, name, steps) for a, b in zip(old, new))
    if _number(old) and _number(new):
        step = steps.get(name)
        if step is None or (old == 0) != (new == 0):  # from or to nothing is always news
            return old == new
        return abs(new - old) < step
    return old == new


def _start(row: dict[str, Any]) -> float | None:
    try:
        return datetime.fromisoformat(str(row.get("tijd") or row.get("from"))).timestamp()
    except ValueError:
        return None


def _rows(old: list, new: list, kind: str, sent_at: float, now: float, steps: dict[str, float]) -> bool:
    """A list of quarters that slides on with the clock: True = no news."""
    index = lambda rows: {(_start(r), r.get("bron") if kind == "laadplan" else None): r for r in rows}
    a, b = index(old), index(new)
    if None in {k[0] for k in [*a, *b]}:
        return same(old, new, "", steps)
    if any(not same(a[k], b[k], "", steps) for k in a.keys() & b.keys()):
        return False
    quarter = now - now % QUARTER
    if any(k[0] >= quarter for k in a.keys() - b.keys()) and kind != "geschiedenis":  # a quarter still to come went away
        return False
    fresh = [b[k] for k in b.keys() - a.keys()]
    if kind == "laadplan":
        return not fresh
    if any(r.get("laadt") is True or (r.get("kwh") or 0) > 0 for r in fresh):
        return False
    # more new quarters than the clock explains: new prices came in
    return kind == "geschiedenis" or len(fresh) <= int((now - sent_at) // QUARTER) + 1


def _masked(parts: Any) -> Any:
    """The texts of the installation check without their numbers: a measurement in a text is no news."""
    if not isinstance(parts, list):
        return parts
    return [{**p, "tekst": {lang: re.sub(r"\d+(?:[.,:]\d+)*", "#", str(t)) for lang, t in (p.get("tekst") or {}).items()}} for p in parts]


def news(key: str, extras: list[str], sent: tuple[Any, dict[str, Any], float] | None, state: Any, attrs: dict[str, Any], now: float) -> bool:
    """sent = (state, attributes, time) of what went out last."""
    if sent is None:
        return True
    old_state, old, sent_at = sent
    kind = _kind(key)
    steps = STEP_LAADPLAN if kind == "laadplan" else STEP
    if old.get("kwaliteit") != attrs.get("kwaliteit"):
        return True
    if (old_state is None) != (state is None):
        return True
    if kind not in FOLLOWS and not same(old_state, state, "state", {"state": STATE_STEP[kind]} if kind in STATE_STEP else {}):
        return True
    # no need to charge and no car it is about: the price of this moment says nothing
    idle = kind == "waarde_laden_nu" and old_state == state == 0 and old.get("auto") == attrs.get("auto") == "onbekend"
    for name in extras:
        if name in TIMES or name in COUNTS.get(kind, ()) or (idle and name == "prijs_nu"):
            continue
        a, b = old.get(name), attrs.get(name)
        if name == "kwartieren" and isinstance(a, list) and isinstance(b, list):
            if not _rows(a, b, kind, sent_at, now, steps):
                return True
            continue
        if name == "onderdelen":
            a, b = _masked(a), _masked(b)
        if not same(a, b, name, steps):
            return True
    return False
