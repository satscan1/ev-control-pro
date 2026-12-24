"""Reading a shared EMS value of another app (Koppelstandaard sections 2 and 5).

A shared value is found by its attribute ``ems_naam`` only: never by the name of a sensor, never by the internal keys of another app.
This module only reads. EV-Control Pro changes nothing in another app.
"""
from __future__ import annotations

from typing import Any

from homeassistant.core import HomeAssistant

CONTRACT_VERSIE = "1.1"
EIGEN = "hesc"  # the owner name EV-Control Pro gives its own shared values (ems.OWNER)
BAD = ("unknown", "unavailable", "none", "None", "", "nan")

# why a shared value is not used
REDEN_GEEN_PRO = "geen_pro"  # Batterijplan Pro is not there
REDEN_GEEN_WAARDE = "geen_waarde"  # nothing is shared (yet), or the sensor has no value
REDEN_NIET_ACTUEEL = "niet_actueel"
REDEN_GEZONDHEID = "gezondheid"


def zoek(hass: HomeAssistant, naam: str) -> tuple[Any, Any]:
    """(state of the value, state of its health) of the shared value ``naam``; None for what is not there."""
    waarde = None
    health: list[Any] = []
    for s in hass.states.async_all("sensor"):
        a = s.attributes or {}
        if a.get("ems_naam") != naam or str(a.get("contract_versie")).strip() != CONTRACT_VERSIE or a.get("eigenaar") == EIGEN:
            continue
        if "levensloop_status" in a or s.entity_id.endswith("_health"):
            health.append(s)
        elif waarde is None:
            waarde = s
    if waarde is None:
        return None, (health[0] if health else None)
    gezond = next((h for h in health if h.entity_id == f"{waarde.entity_id}_health"),
                  next((h for h in health if (h.attributes or {}).get("eigenaar") == waarde.attributes.get("eigenaar")), None))
    return waarde, gezond


def reden_niet(hass: HomeAssistant, waarde: Any, gezond: Any) -> str:
    """Why this shared value cannot be used now; "" = it can: it exists, has a value, is current and healthy."""
    if waarde is None:
        return REDEN_GEEN_WAARDE if hass.config_entries.async_entries("batterijplan_pro") else REDEN_GEEN_PRO
    if waarde.state in BAD or waarde.state is None:
        return REDEN_GEEN_WAARDE
    if waarde.attributes.get("kwaliteit") != "actueel":
        return REDEN_NIET_ACTUEEL
    return "" if gezond is not None and gezond.state == "gezond" else REDEN_GEZONDHEID
