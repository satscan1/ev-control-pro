"""HESC's own contract settings: storage and the two websocket commands the contract screen uses.

Koppelstandaard 4a: HESC has the contract logic itself and works on its own. The values
live in .storage/hesc_v4.<entry_id>.contract. The first time they are made from HESC's old cost settings
(mark-up and VAT), so the price stays exactly what HESC used before.

Batterijplan Pro as the source (Koppelstandaard 4a): with "Connect to EMS" on, EV-Control Pro uses the contract
Batterijplan Pro shares as ``ems.prijs.contract``. It is found by its ``ems_naam`` only (ems_lees.py), used only while it is healthy and
current, and only read: EV-Control Pro never reads the settings of another app and never writes to another app. The shared contract lies
over the own contract (contract_ems.py) and is not stored: does it fall away, or is the EMS off, then the own contract counts, just as
the user left it. While the shared contract counts, its fields can only be changed in Batterijplan Pro.
The sensor "Contractbron" shows whose contract counts.
"""

from __future__ import annotations

from collections.abc import Callable
import time
from datetime import timedelta
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers import entity_registry as er
from homeassistant.helpers.event import (
    async_call_later,
    async_track_state_change_event,
    async_track_time_interval,
)
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from . import contract_config as cc
from .finders import price_without_vat, tax_in_price
from . import contract_ems
from . import contract_price as cp
from . import ems_lees
from . import ids as hesc_ids
from .const import DOMAIN
from .contract import const as PC
from .contract import leveranciers

DATA = f"{DOMAIN}_contract"
# On Pro's contract screen but not used for the price (shared codebase)
EXTRA = {"vaste_kosten_maand": float, "invoedgrens_pct": float, "zon_kwp": float, "alles_tonen": bool}
EXTRA_DEFAULTS = {k: PC.DEFAULTS.get(k, False if t is bool else 0.0) for k, t in EXTRA.items()}
KEYS = set(cc.DEFAULTS) | set(EXTRA)
OLD_ALL_IN = "input_boolean.hesc_costs_all_in"
OLD_MARKUP = "input_number.hesc_costs_markup"
OLD_VAT = "input_number.hesc_costs_vat"
BAD = ("unknown", "unavailable", "none", "")
OPP = "input_number.hesc_plan_opportunity_price"  # v3 helper: never touched again (fix 23-11-2026)
OPP_KEY = "plan_opportunity_price"  # HESC v4's own setting (number.hesc_v4_charge_plan_opportunity_price)
FALLBACK_AFTER_S = 60.0  # 1.0.2 (15-12-2026): no old v2 helpers after this long = a clean install: start with neutral values
PRO_SOURCE = "Batterijplan Pro"
HESC_EMS_SWITCH = "switch.hesc_v4_connect_to_ems"  # ems.py EmsSwitch (its id on a fresh install; ids.py finds the real one)
NIET_GEDEELD = contract_ems.NIET_GEDEELD
VIA_EMS, EIGEN_WAARDE = "via EMS", "eigen waarde"  # Koppelstandaard 5: where a value comes from
REDEN_UIT = "uit"  # EV-Control Pro is not connected to the EMS
REDEN_ONLEESBAAR = "onleesbaar"
ALLEEN_LEZEN = {
    "nl": "Dit contract komt uit Batterijplan Pro. Wijzig het in Batterijplan Pro.",
    "de": "Dieser Vertrag kommt aus Batterijplan Pro. Ändere ihn in Batterijplan Pro.",
    "en": "This contract comes from Batterijplan Pro. Change it in Batterijplan Pro.",
}


def gedeeld_contract(hass: HomeAssistant, eigen: dict[str, Any], hesc_on: bool | None = None) -> tuple[contract_ems.Gedeeld | None, str, tuple[str, ...]]:
    """(the shared contract or None, why it is not used, the sensors it comes from). ``hesc_on``: EV-Control Pro's own switch "Connect to EMS"
    when the caller already knows it (it is being written at that moment); else the switch is read."""
    if hesc_on is None:
        st = hass.states.get(hesc_ids.real(hass, HESC_EMS_SWITCH))
        hesc_on = st is not None and st.state == "on"
    if not hesc_on:
        return None, REDEN_UIT, ()
    waarde, gezond = ems_lees.zoek(hass, contract_ems.NAAM)
    ids = tuple(s.entity_id for s in (waarde, gezond) if s is not None)
    reden = ems_lees.reden_niet(hass, waarde, gezond)
    if reden:
        return None, reden, ids
    try:
        return contract_ems.lees(waarde.state, dict(waarde.attributes), {**cc.DEFAULTS, **eigen}), "", ids
    except ValueError:
        return None, REDEN_ONLEESBAAR, ids


class ContractStore:
    _unsub_reg: Callable[[], None] | None = None  # listens for changed entity ids
    _watched: tuple[str, ...] = ()  # the sensors of the shared contract that are followed (also while they are away, so a return is seen at once)
    _schakelaar = ""  # EV-Control Pro's own switch "Connect to EMS" that is followed
    shared: contract_ems.Gedeeld | None = None  # the contract Batterijplan Pro shares, only while it can be used; never stored
    ems_reden = REDEN_UIT  # why the shared contract is not used ("" = it is)
    voorlopig = False  # started without the old cost settings because they were not available: they still count when they come back, until the user fills in something
    tax_kept = ""  # the country in which the energy tax of this installation stays as it is ("" = it may follow the table per year)
    profile_day = ""  # the day the supplier profile was chosen since the rules of 2027 ("" = from before: nothing changes by itself)
    belasting = ""  # is the energy tax already in the price of the source? "" = an existing installation (never asked), "open" = not known yet, "bron:ja" / "bron:nee" / "bron:excl" (no, and without VAT) = known for sure from the source, "zelf" = the user answered
    eerste_start = ""  # the answer of the first start, while the contract is not loaded yet
    _day = ""  # the day the values were last shown for: at a new day the screens are refreshed once

    def __init__(self, hass: HomeAssistant, entry_id: str) -> None:
        self.hass = hass
        self.entry_id = entry_id
        self.store: Store[dict[str, Any]] = Store(hass, 1, f"{DOMAIN}.{entry_id}.contract")
        self.values: dict[str, Any] = {}
        self.loaded = False
        self.source = ""
        self._listeners: list[Callable[[], None]] = []
        self._retry: Callable[[], None] | None = None
        self._unsub_pro: Callable[[], None] | None = None
        self._unsub_check: Callable[[], None] | None = None
        self.opp_allin = False  # 21-11-2026 flag; that run changed the v3 helper by mistake (kept for history)
        self.opp_allin_v4 = False  # 23-11-2026: the v4 setting converted once
        self._opp_entities: list[Any] = []
        self._opp_busy = False
        self._t0 = time.monotonic()  # when this store was made: the wait for late old helpers is counted from here

    def add_listener(self, fn: Callable[[], None]) -> Callable[[], None]:
        self._listeners.append(fn)
        return lambda: self._listeners.remove(fn) if fn in self._listeners else None

    @callback
    def _notify(self) -> None:
        if self.loaded:
            try:
                cp.set_model(self.model())  # the planner and the costs use it (contract_price.py)
            except Exception:  # noqa: BLE001 - a bad value must never stop HESC; it keeps the raw price
                cp.set_model(None)
        for fn in list(self._listeners):
            fn()
        if self.loaded and not self.opp_allin_v4 and self._opp_entities:  # 23-11-2026: once the model works
            self.hass.async_create_task(self._opportunity_to_allin())

    @callback
    def start(self) -> None:
        """Load as soon as HESC's old cost settings exist; try again every 30 s until it works."""
        async def _try(_now=None) -> None:
            self._retry = None
            if await self.async_load():
                return
            self._retry = async_call_later(self.hass, 30, _try)
        self.hass.async_create_task(_try())

    async def async_load(self) -> bool:
        """Load; on the very first start make the values from the old settings. False = not ready yet."""
        if self.loaded:
            return True
        data = await self.store.async_load()
        if isinstance(data, dict) and data.get("values"):
            self.values = {k: v for k, v in data["values"].items() if k in KEYS}
            self.source = str(data.get("source") or "")
            self.opp_allin = bool(data.get("opp_allin"))
            self.opp_allin_v4 = bool(data.get("opp_allin_v4"))
            # A file from before the rules of 2027 has no mark: its amount is kept (worked out again at every start until the next save).
            kept = data.get("tax_kept")
            self.tax_kept = cc.tax_kept(self.values, self.hass.config.country) if kept is None else str(kept)
            self.profile_day = str(data.get("profile_day") or "")
            self.voorlopig = bool(data.get("voorlopig"))
            self.belasting = str(data.get("belasting") or "")
            if self._fold():
                await self._save()
            self.loaded = True
            self._watch_pro()
            self._notify()
            await self._opportunity_to_allin()
            return True
        aanwezig, waarden = self._oude_waarden()
        if waarden is None and time.monotonic() - self._t0 < FALLBACK_AFTER_S:
            return False  # start-up: the old settings can still come
        if waarden is not None:
            self.values = cc.first_values(*waarden)
            self.source = "eerste start: uit opslag en btw van EV-Control Pro"
            self.tax_kept = cc.tax_kept(self.values, self.hass.config.country)  # the old mark-up could hold the energy tax: never count it twice
        elif not aanwezig:
            # 1.0.2 (15-12-2026): a clean install never has the old v2 helpers, so it waited for ever and every contract entity stayed
            # unavailable. After a short wait (late loading helpers still go first) start with HESC's old defaults: all-in off,
            # mark-up 0, VAT 0 = the raw price, exactly what the old helpers gave.
            self.values = cc.new_values(self.hass.config.country)
            self.belasting = "open"
            self._belasting_bron()
            self.source = "eerste start: standaardwaarden (geen oude instellingen gevonden)"
        else:
            # 23-12-2026 ("contract stays empty"): helpers that are left over but have no value kept the contract away for ever. Start with
            # what is known; the rest is 0, as the app calculated without a contract. Nothing the user filled in is lost: do the old
            # settings come back, then they still count (_oude_alsnog), until the user fills in something here.
            self.values = cc.first_values(*self._oude_waarden(streng=False)[1])
            self.source = "eerste start: oude instellingen niet beschikbaar"
            self.tax_kept = cc.tax_kept(self.values, self.hass.config.country)
            self.voorlopig = True
        await self._save()
        self.loaded = True
        self._watch_pro()
        self._notify()
        await self._opportunity_to_allin()
        return True

    def _oude_waarden(self, streng: bool = True) -> tuple[bool, tuple[bool, float, float] | None]:
        """(is there an old cost setting, (all-in, mark-up, VAT)). None = not both readable; ``streng`` False: 0 for what is not readable."""
        st = self.hass.states
        mk, vat, flag = st.get(OLD_MARKUP), st.get(OLD_VAT), st.get(OLD_ALL_IN)

        def getal(s: Any) -> float | None:
            try:
                x = float(s.state)
            except (AttributeError, TypeError, ValueError):
                return None
            return x if x == x and abs(x) != float("inf") else None
        m, v = getal(mk), getal(vat)
        if streng and (m is None or v is None):
            return mk is not None or vat is not None, None
        return mk is not None or vat is not None, (bool(flag and flag.state == "on"), m or 0.0, v or 0.0)

    async def _oude_alsnog(self) -> None:
        """The old cost settings are there after all: take them over, only while the user has filled in nothing here."""
        waarden = self._oude_waarden()[1]
        if not self.voorlopig or waarden is None:
            return
        self.voorlopig = False
        self.values = {**self.values, **cc.first_values(*waarden)}
        self.source = "eerste start: uit opslag en btw van EV-Control Pro"
        await self._save()
        self._notify()

    async def _save(self) -> None:
        await self.store.async_save({"values": self.values, "source": self.source, "opp_allin": self.opp_allin,
                                     "opp_allin_v4": self.opp_allin_v4, "tax_kept": self.tax_kept, "profile_day": self.profile_day,
                                     **({"voorlopig": True} if self.voorlopig else {}), **({"belasting": self.belasting} if self.belasting else {})})

    def belasting_vraag(self) -> bool:
        """Ask whether the price source already includes the energy tax: only a new installation, only while it is not known, and only
        where the tax counts (a dynamic contract in a country of the table)."""
        v = self.all_values()
        return self.belasting == "open" and v["contract_soort"] == "dynamisch" and bool(PC.energy_tax_table(cc.country(v, self.hass.config.country)))

    def _belasting_bron(self) -> bool:
        """Is it certain from the price source, then the contract follows it without asking (also when another source is chosen later); True when
        something changed. What the user answered stays."""
        if self.belasting != "open" and not self.belasting.startswith("bron:"):
            return False
        if self.eerste_start:
            self.values["prijs_basis"] = "all-in" if self.eerste_start == "ja" else "incl"
            self.belasting, self.eerste_start = "zelf", ""
            return True
        entry = self.hass.config_entries.async_get_entry(self.entry_id)
        hesc = getattr(entry, "runtime_data", None)
        if not getattr(hesc, "logic_ready", False):
            return False  # still starting up: the settings do not have their own values back yet
        plan = hesc.plan
        bron = str(plan.get("price_source") or "")
        weet = tax_in_price(self.hass, bron, str(plan.get("price_sensor") or "").strip())
        if weet == "nee" and price_without_vat(bron):
            weet = "excl"  # 24-12-2026: without VAT, as in Batterijplan Pro; the VAT of the country is added
        nieuw = f"bron:{weet}" if weet else "open"
        if nieuw == self.belasting:
            return False
        if weet in ("ja", "excl"):
            self.values["prijs_basis"] = "all-in" if weet == "ja" else "excl"
        elif self.belasting in ("bron:ja", "bron:excl"):
            self.values["prijs_basis"] = "incl"
        self.belasting = nieuw
        return True

    def _today(self) -> str:
        return cc.today(str(getattr(self.hass.config, "time_zone", None) or "Europe/Amsterdam"))

    def _fold(self, leave: Any = ()) -> bool:
        """From 1-1-2027, once: the new values of the supplier profile go into the settings (only for who chose it since these rules, and only
        a value that still is the profile's). After that a value the user chooses is the user's. ``leave``: what is being written right now."""
        new = leveranciers.vouw({**self.values, PC.CONF_PROFILE_DAY: self.profile_day}, self._today())
        if not new:
            return False
        self.profile_day = new.pop(PC.CONF_PROFILE_DAY)
        self.values.update({k: v for k, v in new.items() if k not in leave})
        return True

    @callback
    def add_opportunity_entity(self, ent: Any) -> None:
        """The v4 cheap-chance price entity (number.py) is there: convert it once when the contract is loaded."""
        if ent not in self._opp_entities:
            self._opp_entities.append(ent)
        self.hass.async_create_task(self._opportunity_to_allin())

    async def _opportunity_to_allin(self) -> None:
        """Once (fixed 23-11-2026): the cheap-chance price was a raw price; from now on it is
        all-in, the same as the prices the planner compares it with (charge_plan.py). The v4 setting is
        converted with the contract of now (contract_price.allin), so the plan does not change. The 21-11 run
        changed the v3 helper input_number.hesc_plan_opportunity_price instead; that helper is not touched.
        Runs when both the contract and the entity are there, whichever comes last; the flag is saved before
        the value is set, so it can never be converted twice."""
        if self.opp_allin_v4 or self._opp_busy or not self.loaded or not cp.ready():
            return
        ents = [e for e in self._opp_entities if getattr(e, "hass", None) is not None]
        if not ents:
            return  # the entity is not there yet; add_opportunity_entity calls again
        self._opp_busy = True
        try:
            now = dt_util.utcnow()
            todo = []
            for e in ents:
                old = getattr(e, "native_value", None)
                new = cp.allin(old, now) if isinstance(old, (int, float)) else None
                if new is None:
                    return  # no usable value or contract yet: try again later
                todo.append((e, old, new))
            self.opp_allin_v4 = True
            await self._save()
            for e, old, new in todo:
                if abs(new - old) > 1e-6:
                    e.set_from_logic(round(new, 4))
        finally:
            self._opp_busy = False

    def following(self) -> bool:
        """The contract Batterijplan Pro shares counts now."""
        return self.shared is not None

    def leader(self) -> str:
        return PRO_SOURCE if self.following() else "EV-Control Pro"

    def herkomst(self) -> str:
        return VIA_EMS if self.following() else EIGEN_WAARDE

    def alleen_lezen(self) -> tuple[str, ...]:
        """The settings that can only be changed in Batterijplan Pro now."""
        return contract_ems.ALLEEN_LEZEN if self.following() else ()

    @callback
    def lees_gedeeld(self, hesc_on: bool | None = None) -> bool:
        """Read the shared contract again; True when something changed."""
        voor = (self.shared, self.ems_reden)
        self.shared, self.ems_reden, ids = gedeeld_contract(self.hass, self.values, hesc_on)
        if self._unsub_check is not None:
            self._follow(ids)
        return (self.shared, self.ems_reden) != voor

    @callback
    def _follow(self, ids: tuple[str, ...]) -> None:
        """Follow the sensors of the shared contract and EV-Control Pro's own switch. A sensor that is away keeps being followed."""
        ids = ids if len(ids) > 1 or not self._watched else self._watched
        schakelaar = hesc_ids.real(self.hass, HESC_EMS_SWITCH)
        if self._unsub_pro is not None and ids == self._watched and schakelaar == self._schakelaar:
            return
        if self._unsub_pro is not None:
            self._unsub_pro()
        self._watched, self._schakelaar = ids, schakelaar

        @callback
        def _changed(_event: Event) -> None:
            self._check()
        self._unsub_pro = async_track_state_change_event(self.hass, [schakelaar, *ids], _changed)

    @callback
    def _registry_changed(self, _event: Event) -> None:
        """An entity id changed: follow EV-Control Pro's own switch under its new id."""
        if self._unsub_pro is not None and hesc_ids.real(self.hass, HESC_EMS_SWITCH) != self._schakelaar:
            self._check()

    @callback
    def _watch_pro(self) -> None:
        """Read the shared contract, follow it, and look again every minute (a sensor that is new is found then)."""
        if self._unsub_reg is None:
            self._unsub_reg = self.hass.bus.async_listen(er.EVENT_ENTITY_REGISTRY_UPDATED, self._registry_changed)
        if self._unsub_check is None:
            self._unsub_check = async_track_time_interval(self.hass, self._check, timedelta(minutes=1))
        self._day = self._today()
        self.lees_gedeeld()  # the caller shows the values

    @callback
    def _check(self, _now=None) -> None:
        day, before = self._today(), self._day
        self._day = day
        nieuw = self.lees_gedeeld()
        if self.loaded and self._belasting_bron():
            self.hass.async_create_task(self._save())
            nieuw = True
        if before and day != before and self.loaded:  # a new day: the amounts on the screen can be those of a new year
            if self._fold():
                self.hass.async_create_task(self._save())
            nieuw = True
        if nieuw:
            self._notify()
        if self.voorlopig and self._oude_waarden()[1] is not None:
            self.hass.async_create_task(self._oude_alsnog())

    @callback
    def stop(self) -> None:
        for name in ("_unsub_pro", "_unsub_reg", "_unsub_check", "_retry"):
            fn = getattr(self, name)
            if fn:
                fn()
            setattr(self, name, None)

    def _tax_kept(self) -> str:
        """The country in which the energy tax that counts now is an own amount ("" = it follows the table)."""
        if self.shared is None:
            return self.tax_kept
        return cc.tax_from_pro({**self.values, **self.shared.values}, str(self.hass.config.time_zone), self.hass.config.country, self.shared.jaar)

    def all_values(self) -> dict[str, Any]:
        """The values that count today: the energy tax of this year when it follows the table, from 1-1-2027 the new values of the supplier profile,
        and over the own contract the one Batterijplan Pro shares."""
        tz = str(getattr(self.hass.config, "time_zone", None) or "Europe/Amsterdam")
        mine = {**self.values, **(self.shared.values if self.shared else {})}
        if self.shared is None:
            later = leveranciers.nog({**self.values, PC.CONF_PROFILE_DAY: self.profile_day}, self._today())
        else:
            later = self.shared.later[1] if self.shared.later and self._today() >= self.shared.later[0] else {}
        return {**cc.DEFAULTS, **EXTRA_DEFAULTS, **mine, **later,
                cc.TAX: cc.tax_now(mine, tz, self.hass.config.country, self._tax_kept())}

    def model(self):
        c = self.hass.config
        loc = (c.latitude, c.longitude) if c.latitude is not None and c.longitude is not None else None
        if self.shared is None:
            return cc.price_model(self.values, str(c.time_zone), c.country, loc, self.tax_kept, self.profile_day)
        return cc.price_model({**self.values, **self.shared.values}, str(c.time_zone), c.country, loc, self._tax_kept(), later=self.shared.later or ("9999-12-31", {}),
                              extra=self.shared.model)

    async def async_set(self, changes: dict[str, Any], source: str = "aangepast") -> None:
        """Change EV-Control Pro's own contract. What Batterijplan Pro shares now can only be changed there; nothing is ever sent to it."""
        if any(k in self.alleen_lezen() for k in changes):
            raise ValueError(ALLEEN_LEZEN.get(str(getattr(self.hass.config, "language", "en") or "en")[:2], ALLEEN_LEZEN["en"]))
        extra = {k: EXTRA[k](v) for k, v in changes.items() if k in EXTRA}
        clean = cc.clean({k: v for k, v in changes.items() if k not in EXTRA})
        clean.update(extra)
        self._fold(clean)
        if cc.TAX in clean:  # the user fills in an amount: from now on that counts (an amount of the table follows the table)
            self.tax_kept = ""
        if self.belasting and ("prijs_basis" in clean or clean.get(cc.TAX) == 0):  # the answer to the question (an amount of the table, as a supplier profile writes, is none)
            self.belasting = "zelf"
        if PC.CONF_SUPPLIER in clean:  # the profile is chosen or applied again: it changes along on 1-1-2027
            self.profile_day = self._today() if clean[PC.CONF_SUPPLIER].strip() in leveranciers.PROFIELEN else ""
        self.values.update(clean)
        self.voorlopig = False
        self.lees_gedeeld()  # a rule that is not shared can come from the own contract
        self.source = source
        await self._save()
        self._notify()


def get_store(hass: HomeAssistant, entry_id: str) -> ContractStore:
    stores = hass.data.setdefault(DATA, {})
    if entry_id not in stores:
        stores[entry_id] = ContractStore(hass, entry_id)
        stores[entry_id].start()
    return stores[entry_id]


async def async_first_start(hass: HomeAssistant, entry_id: str, answers: dict[str, Any]) -> None:
    """The answer of the first start to "does the price already include the energy tax". Only a new installation; an existing one keeps its price."""
    antwoord = (answers.get("price") or {}).get("tax")
    if antwoord not in ("ja", "nee") or not (answers.get("house") or {}).get("dynamic"):
        return
    s = get_store(hass, entry_id)
    if not s.loaded:
        s.eerste_start = antwoord  # counts as soon as the contract is there, only for a new installation
    elif s.belasting:
        await s.async_set({"prijs_basis": "all-in" if antwoord == "ja" else "incl"}, "eerste start")


def belasting_vragen(hass: HomeAssistant, entry_id: str) -> bool:
    """May the first start ask it: a new installation (also while its contract is not loaded yet)."""
    s = get_store(hass, entry_id)
    return bool(s.belasting) if s.loaded else not s._oude_waarden()[0]


def _first(hass: HomeAssistant) -> ContractStore | None:
    stores = hass.data.get(DATA) or {}
    return next(iter(stores.values()), None)


@callback
def register(hass: HomeAssistant, entry_id: str) -> None:
    """Make the store for this entry and register the websocket commands once."""
    get_store(hass, entry_id)
    if hass.data.get(f"{DATA}_ws"):
        return
    hass.data[f"{DATA}_ws"] = True
    websocket_api.async_register_command(hass, ws_get)
    websocket_api.async_register_command(hass, ws_set)


def _payload(s: ContractStore) -> dict[str, Any]:
    from .contract import CONTRACT_RULES_HASH, SOURCE
    return {"values": s.all_values(), "defaults": cc.DEFAULTS, "options": cc.OPTIONS,
            "source": s.source, "rules": SOURCE, "rules_hash": CONTRACT_RULES_HASH,
            "leader": s.leader(), "herkomst": s.herkomst(), "alleen_lezen": list(s.alleen_lezen()),
            "country": cc.country(s.all_values(), s.hass.config.country),
            "contract": cc.contract(s.all_values())}


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/contract/get"})
@websocket_api.async_response
async def ws_get(hass: HomeAssistant, connection, msg: dict[str, Any]) -> None:
    s = _first(hass)
    if s is None or not await s.async_load():
        connection.send_error(msg["id"], "not_ready", "EV-Control Pro contract settings are not loaded yet")
        return
    connection.send_result(msg["id"], _payload(s))


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/contract/set",
                                  vol.Required("changes"): dict})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_set(hass: HomeAssistant, connection, msg: dict[str, Any]) -> None:
    s = _first(hass)
    if s is None or not await s.async_load():
        connection.send_error(msg["id"], "not_ready", "EV-Control Pro contract settings are not loaded yet")
        return
    try:
        await s.async_set(msg["changes"])
    except ValueError as err:
        connection.send_error(msg["id"], "invalid", str(err))
        return
    connection.send_result(msg["id"], _payload(s))
