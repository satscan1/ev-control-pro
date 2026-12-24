"""The energy contract Batterijplan Pro shares (``ems.prijs.contract``) in the words of EV-Control Pro's own contract settings.

Only the translation: no Home Assistant, nothing is stored. EV-Control Pro calculates with its own rules (package ``contract``); the
shared contract only says which contract. What is not shared:
- what the price source delivers (``prijs_basis``) and the country: these belong to EV-Control Pro's own price source and stay its own settings;
- a few rules of single suppliers (``NIET_GEDEELD``): EV-Control Pro's own value counts when its own supplier is the same one, else the
  neutral start value, so the rules of two suppliers are never mixed.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date
from typing import Any

try:  # package import (Home Assistant) or flat import (offline tests)
    from . import contract_config as cc
except ImportError:  # pragma: no cover
    import contract_config as cc  # type: ignore[no-redef]

NAAM = "ems.prijs.contract"
# the settings of EV-Control Pro the shared contract fills in
GEDEELD = ("contract_soort", "tarief", "prijs_vast", "prijs_dag", "prijs_nacht", "terugleverprijs_vast", "btw", "opslag", "energiebelasting", "teruglever_basis", "teruglever_vast",
           "teruglever_maandindex", "teruglever_toeslag", "teruglever_opslag_pct", "teruglever_bonus", "bonus_aan", "bonus_auto", "bonus_van", "bonus_tot", "bonus_max_kwh",
           "nettarief_aan", "nettarief_hoog", "nettarief_laag", "nettarief_van", "nettarief_tot", "leverancier")
# rules of single suppliers that are not shared (docs of Batterijplan Pro: "niet gedeeld, dus niet na te rekenen")
NIET_GEDEELD = ("toeslag_trap_kwh", "toeslag_boven", "bonus_alleen_positief", "bonus_max_basis", "bonus_ook_batterij", "teruglever_bodem_aan", "teruglever_bodem", "eeg_geen_bij_negatief")
ALLEEN_LEZEN = GEDEELD + NIET_GEDEELD  # while the shared contract counts these can only be changed in Batterijplan Pro
SOORTEN = {"dynamisch": ("dynamisch", "enkel"), "vast": ("vast", "enkel"), "dag_nacht": ("vast", "dubbel")}
BASIS = ("markt", "markt_opslag", "vast", "maandindex", "afname_zonder_eb")


@dataclass
class Gedeeld:
    values: dict[str, Any]  # EV-Control Pro's own settings, filled with the shared contract
    later: tuple[str, dict[str, Any]] | None = None  # from this day (ISO) on these values (a supplier with new conditions)
    model: dict[str, Any] = field(default_factory=dict)  # fields of the price model EV-Control Pro has no setting for (factors, off-peak hours)
    jaar: int = 0  # the year in which the energy tax was the amount of today


def _uur(v: Any) -> int:
    return int(str(v).split(":", 1)[0])


def _eur(v: Any) -> float:
    """ct/kWh -> EUR/kWh; not filled in (null) counts as 0, as in Batterijplan Pro."""
    return 0.0 if v is None else round(float(v) / 100, 6)


def _teruglever(rij: dict[str, Any], btw: float) -> dict[str, Any]:
    """The part of a feed-in rule that can change on a day. An amount shared without VAT is filled in with VAT, like the setting (Zonneplan from 2027)."""
    toeslag = _eur(rij.get("toeslag_ct")) * (1 + btw / 100 if rij.get("btw") == "excl" else 1)
    uit: dict[str, Any] = {"teruglever_toeslag": round(toeslag, 5), "bonus_aan": rij.get("bonus_pct") is not None}
    if rij.get("bonus_pct") is not None:
        zon = rij.get("bonus_van") == "zonsopkomst"
        uit.update(teruglever_bonus=float(rij["bonus_pct"]), bonus_auto=zon, bonus_max_kwh=int(rij.get("bonus_max_kwh") or 0))
        if not zon:
            uit.update(bonus_van=_uur(rij.get("bonus_van")), bonus_tot=_uur(rij.get("bonus_tot")))
    return uit


def lees(soort: str, a: dict[str, Any], eigen: dict[str, Any]) -> Gedeeld:
    """The shared contract (state and attributes); ``eigen`` = EV-Control Pro's own settings. Raises ValueError when it cannot be read: then the
    own contract counts, never half of each."""
    try:
        return _lees(soort, a, eigen)
    except (KeyError, TypeError, AttributeError, IndexError) as err:
        raise ValueError(f"the shared contract cannot be read: {err!r}") from err


def _lees(soort: str, a: dict[str, Any], eigen: dict[str, Any]) -> Gedeeld:
    if soort not in SOORTEN or a.get("eenheid_bedragen") != "ct/kWh":
        raise ValueError(f"unknown contract or unit: {soort}, {a.get('eenheid_bedragen')}")
    contract, tarief = SOORTEN[soort]
    lev = str(a.get("leverancier") or "")
    zelfde = lev.strip().casefold() == str(eigen.get("leverancier") or "").strip().casefold()
    v: dict[str, Any] = {k: eigen[k] if zelfde and k in eigen else cc.DEFAULTS[k] for k in NIET_GEDEELD}
    v.update(contract_soort=contract, tarief=tarief, leverancier=lev, btw=float(a.get("btw_pct") or 0.0))
    t = a["teruglevering"]
    model: dict[str, Any] = {}
    later = None
    if soort == "dynamisch":
        btw = v["btw"]
        v.update(opslag=_eur(a["opslag_ct"]), energiebelasting=_eur(a["energiebelasting_ct"]), nettarief_aan=bool(a.get("nettarief_aan")))
        if v["nettarief_aan"]:
            v.update(nettarief_hoog=_eur(a["nettarief_hoog_ct"]), nettarief_laag=_eur(a["nettarief_laag_ct"]), nettarief_van=_uur(a["nettarief_van"]), nettarief_tot=_uur(a["nettarief_tot"]))
        if t["soort"] not in BASIS:
            raise ValueError(f"unknown feed-in: {t['soort']}")
        v["teruglever_basis"] = t["soort"]
        if t["soort"] == "vast":
            v["teruglever_vast"] = _eur(t["prijs_ct"])
        elif t["soort"] == "maandindex":
            v["teruglever_maandindex"] = _eur(t["prijs_ct"])
        v["teruglever_opslag_pct"] = float(t.get("opslag_pct") or 0.0)
        regels = a.get("teruglevering_regels") or [{"btw": (a.get("btw_per_veld") or {}).get("teruglevering"), "toeslag_ct": t.get("toeslag_ct")}]
        nu = _teruglever(regels[0], btw)
        if not a.get("teruglevering_regels") and t.get("bonus_pct") is not None:  # the hours of this bonus are not shared: the own hours count
            nu.update(bonus_aan=True, teruglever_bonus=float(t["bonus_pct"]))
        v.update(nu)
        for rij in regels[1:]:  # the next moment the rules change (an amount that stays the same is no change)
            dan = {k: x for k, x in _teruglever(rij, btw).items() if v.get(k) != x}
            if dan:
                later = (date.fromisoformat(rij["vanaf"]).isoformat(), dan)
                break
        model = {"factor_buy": float(a.get("marktprijs_factor") or 1.0), "factor_sell": float(t.get("factor") or 1.0)}
    else:
        if soort == "vast":
            v["prijs_vast"] = _eur(a["prijs_vast_ct"])
        else:
            v.update(prijs_dag=_eur(a["prijs_dag_ct"]), prijs_nacht=_eur(a["prijs_nacht_ct"]))
            model["daluren"] = (_uur(a["daluren_van"]), _uur(a["daluren_tot"]), bool(a.get("daluren_weekend")))
        if t["soort"] == "volgt_markt":
            model.update(fixed_follows=True, fixed_factor=float(t.get("factor") or 1.0), fixed_add=_eur(t.get("toeslag_ct")))
        else:
            v["terugleverprijs_vast"] = _eur(t.get("prijs_ct"))
    v = cc.clean(v)
    if any(x != x for x in v.values()):  # NaN
        raise ValueError("an amount is no number")
    return Gedeeld(v, later, model, int(str(a.get("laatst_berekend") or "0")[:4] or 0))
