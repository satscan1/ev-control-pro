"""De indeling van de instellingen: negen tegels per onderwerp, elk met drie lagen. Alleen gegevens en het samenvoegen ervan; geen scherm, geen sturing.

Zelfde opzet als indeling.py van Batterijplan Pro (T, TEGELS, LAGEN, r, KORT, in_taal, standaarden, afstelling, maak). Eigen kopie onder eigen
namen; de regels zelf zijn die van EV-Control Pro.

Wat hier staat: welke regel in welke tegel en op welke laag staat, hoe hij heet en waarmee je hem vindt. Wat hier NIET staat: grenzen en keuzes van een instelling (die geeft de entiteit zelf) en de uitleg en
voorwaarden van het contract: die komen uit de rijen van de oude tegels in ``dashboard/*.yaml``. Zo is er een bron voor elke instelling en blijven dashboards van vroeger met de oude tegels werken.

Sleutels: een instelling heet zoals in ``plan_settings.py``/``tuning.py`` (``sun_charging``); van het contract met ``contract_`` ervoor; per auto ``evX_...`` en per laadpaal ``chargerX_...`` (op het scherm ev1,
ev2, charger1, charger2); een bron (welke sensor de app leest) ``src_...`` of per auto ``src_evX_...``: dat is geen entiteit maar een keuze in de installatie, te lezen in ``sensor.hesc_v4_setup``.

``laag``: zicht (meteen zichtbaar), meer, zelf (doet EV-Control Pro zelf). ``wanneer``: wanneer de regel er is, naast de voorwaarden van het contract; ``weg`` zegt waarom hij er nu niet is. ``telt_niet``: de app
rekent hier niet mee, alleen te zien met Toon alles. ``per``: auto of paal. ``als``: {sleutel: (sleutel, waarde)} wanneer een veld binnen de regel er is. ``vorm``: een eigen tekening in de kaart. ``au``: wat er
onder een waarde staat die de app zelf invult. ``klein``: {sleutel: korte uitleg} onder een veld binnen de regel.
"""
from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any

ELEMENT = "custom:hesc-indeling"
OUD = "custom:hesc-v4t-tegels"
LANGS = ("nl", "en", "de")
HIER = Path(__file__).parent


class T(tuple):
    """Een tekst in de drie talen van het scherm: (Nederlands, Engels, Duits)."""

    def __new__(cls, nl: str, en: str, de: str) -> "T":
        return super().__new__(cls, (nl, en, de))


# Volgorde en namen van een app voor het laden van de auto. De ``id`` blijft wat hij was. ``was``: de naam die de tegel eerst had; zoeken daarop werkt nog.
TEGELS: list[dict[str, Any]] = [
    {"id": "ev", "naam": T("Auto en laadpaal", "Car and charger", "Auto und Wallbox"), "was": T("EV en grootverbruikers", "EV and large consumers", "E-Auto und Großverbraucher"),
     "sub": T("Je auto, de accu en de laadpaal", "Your car, its battery and the charger", "Dein Auto, der Akku und die Wallbox")},
    {"id": "sturen", "naam": T("Laden", "Charging", "Laden"), "was": T("Sturen en regels", "Steer and rules", "Steuern und Regeln"),
     "sub": T("Zon, goedkope kansen, minimumlading", "Solar, cheap moments, minimum charge", "Sonne, günstige Momente, Mindestladung")},
    {"id": "contract", "naam": T("Contract en prijzen", "Contract and prices", "Vertrag und Preise"),
     "sub": T("Leverancier, tarieven, teruglevering, prijsbron", "Supplier, rates, feed-in, price source", "Lieferant, Tarife, Einspeisung, Preisquelle"),
     "meer": T("Klopt er iets niet?", "Is something not right?", "Stimmt etwas nicht?")},
    {"id": "meter", "naam": T("Meter en zon", "Meter and solar", "Zähler und Solar"),
     "sub": T("Slimme meter, zonnepanelen, zonvoorspelling", "Smart meter, solar panels, solar forecast", "Stromzähler, Solaranlage, Solarprognose")},
    {"id": "aansl", "naam": T("Huisaansluiting", "House connection", "Hausanschluss"), "was": T("Aansluiting", "Grid connection", "Anschluss"),
     "sub": T("Fasen, zekering, maximum van de laadpaal", "Phases, fuse, maximum of the charger", "Phasen, Sicherung, Maximum der Wallbox"),
     "intro": T("Deze waarden zijn voor het rekenen, niet voor de beveiliging. Daarvoor zorgen je zekering en je laadpaal.", "These values are for calculating, not for protection. Your fuse and your charger take care of that.",
                "Diese Werte sind zum Rechnen, nicht zum Schutz. Dafür sorgen deine Sicherung und deine Wallbox.")},
    {"id": "batterijen", "naam": T("Thuisbatterij", "Home battery", "Hausbatterie"), "was": T("Batterijen", "Batteries", "Batterien"),
     "sub": T("Accustand, vermogen en grootte van je thuisbatterij", "Charge level, power and size of your home battery", "Ladestand, Leistung und Größe deiner Hausbatterie"),
     "intro": T("EV-Control Pro stuurt de thuisbatterij nooit. Dat doet Batterijplan Pro.", "EV-Control Pro never controls the home battery. Batterijplan Pro does that.",
                "EV-Control Pro steuert die Hausbatterie nie. Das macht Batterijplan Pro.")},
    {"id": "meld", "naam": T("Meldingen", "Notifications", "Benachrichtigungen"),
     "sub": T("Telefoons, dagelijkse update, herinneringen", "Phones, daily update, reminders", "Telefone, tägliches Update, Erinnerungen")},
    {"id": "systeem", "naam": T("Systeem", "System", "System"),
     "sub": T("EMS, back-up, eerste start", "EMS, back-up, first start", "EMS, Sicherung, erster Start")},
    {"id": "exp", "exp": True, "naam": T("Experimenten", "Experiments", "Experimente"),
     "sub": T("Nieuwe functies om te proberen. Standaard uit.", "New features to try. Off by default.", "Neue Funktionen zum Ausprobieren. Standardmäßig aus."),
     "intro": T("Nieuwe functies om te proberen. Ze werken, maar kunnen nog veranderen. Bevalt er een niet, zet hem dan gewoon weer uit.", "New features to try. They work, but can still change. If you do not like one, just switch it off again.",
                "Neue Funktionen zum Ausprobieren. Sie funktionieren, können sich aber noch ändern. Gefällt dir eine nicht, schalte sie einfach wieder aus.")},
]

LAGEN: dict[str, T] = {
    "zicht": T("Meteen zichtbaar", "Visible right away", "Sofort sichtbar"),
    "meer": T("Meer", "More", "Mehr"),
    "zelf": T("Doet EV-Control Pro zelf", "EV-Control Pro does this itself", "Macht EV-Control Pro selbst"),
}


def r(id_: str, tegel: str, laag: str, naam: T, velden: list[str], **kw: Any) -> dict[str, Any]:
    return {"id": id_, "tegel": tegel, "laag": laag, "naam": naam, "velden": velden, **kw}


Z, M, P = "zicht", "meer", "zelf"
_KNOPPENRIJ = T("Staat ook in de knoppenrij.", "Also in the button row.", "Steht auch in der Schaltflächenreihe.")
_TWEE_WEG = T("Alleen met twee auto's.", "Only with two cars.", "Nur mit zwei Autos.")
_PAAL_WEG = T("Alleen met twee auto's op één laadpaal.", "Only with two cars on one charger.", "Nur mit zwei Autos an einer Wallbox.")
_ZON_WEG = T("Alleen met zonnepanelen.", "Only with solar panels.", "Nur mit Solaranlage.")
_BAT_WEG = T("Alleen met een thuisbatterij.", "Only with a home battery.", "Nur mit einer Hausbatterie.")
_BEL_WEG = T("Alleen in België.", "Only in Belgium.", "Nur in Belgien.")

REGELS: list[dict[str, Any]] = [
    # ---- Thuisbatterij
    r("b1", "batterijen", Z, T("Accustand van de thuisbatterij", "Charge level of the home battery", "Ladestand der Hausbatterie"), ["home_battery_soc_sensors"], vorm="lijst", wanneer="bat", weg=_BAT_WEG,
      zoek=T("soc laadniveau", "soc battery level", "SoC Ladezustand")),
    r("b2", "batterijen", Z, T("Vermogen van de thuisbatterij", "Power of the home battery", "Leistung der Hausbatterie"), ["home_battery_power_sensors"], vorm="lijst", wanneer="bat", weg=_BAT_WEG,
      hint=T("Plus is laden.", "Plus means charging.", "Plus heißt laden.")),
    r("b3", "batterijen", Z, T("Grootte, alles samen", "Size, all together", "Größe, alles zusammen"), ["home_battery_kwh"], wanneer="bat", weg=_BAT_WEG,
      info=T("Alle batterijen bij elkaar opgeteld. Voorbeeld: twee batterijen van 5 kWh is 10 kWh. EV-Control Pro rekent hiermee uit of de zon genoeg heeft voor de batterij én de auto.",
             "All batteries added up. Example: two batteries of 5 kWh make 10 kWh. EV-Control Pro uses this to work out whether there is enough sun for the battery and the car.",
             "Alle Batterien zusammengezählt. Beispiel: zwei Batterien mit 5 kWh sind 10 kWh. Damit rechnet EV-Control Pro aus, ob die Sonne für die Batterie und das Auto reicht."),
      zoek=T("capaciteit kwh", "capacity kwh", "Kapazität kWh")),
    # ---- Contract en prijzen
    r("c1", "contract", Z, T("Leverancier", "Supplier", "Lieferant"), ["contract_leverancier"], vorm="leverancier", altijd=True,
      hint=T("Kies uit de lijst, of typ zelf een naam.", "Choose from the list, or type a name yourself.", "Wähle aus der Liste oder tippe selbst einen Namen."),
      zoek=T("energieleverancier profiel", "energy supplier profile", "Energielieferant Profil Anbieter")),
    r("c2", "contract", Z, T("Soort contract", "Kind of contract", "Art des Vertrags"), ["contract_contract_soort", "contract_vast_soort"], vorm="soort", altijd=True,
      info=T("Dynamisch: de prijs verschilt per uur of kwartier. Variabel: je leverancier past de prijs af en toe aan. Vast: de prijs blijft gelijk. Alleen bij dynamisch kiest de app de goedkoopste momenten.",
             "Dynamic: the price differs per hour or quarter of an hour. Variable: your supplier adjusts the price now and then. Fixed: the price stays the same. Only with a dynamic contract does the app choose the cheapest moments.",
             "Dynamisch: der Preis ändert sich je Stunde oder Viertelstunde. Variabel: dein Lieferant passt den Preis ab und zu an. Fest: der Preis bleibt gleich. Nur bei einem dynamischen Vertrag wählt die App die günstigsten Momente."),
      zoek=T("vast variabel dynamisch", "fixed variable dynamic", "fest variabel dynamisch")),
    r("c3", "contract", Z, T("Ingangsdatum", "Start date", "Startdatum"), ["contract_contract_start"], zoek=T("begin contract", "begin contract", "Beginn Vertrag")),
    r("c4", "contract", Z, T("Enkel of dubbel tarief", "Single or dual rate", "Ein- oder Zweitarif"), ["contract_tarief"], wanneer="vast"),
    r("c5", "contract", Z, T("Je prijs, of normaal- en daltarief", "Your price, or normal and off-peak rate", "Dein Preis, oder Normal- und Niedertarif"), ["contract_prijs_vast", "contract_prijs_dag", "contract_prijs_nacht"], wanneer="vast",
      als={"contract_prijs_vast": ("contract_tarief", "enkel"), "contract_prijs_dag": ("contract_tarief", "dubbel"), "contract_prijs_nacht": ("contract_tarief", "dubbel")},
      zoek=T("stroomprijs kwh", "electricity price kwh", "Strompreis kWh")),
    r("c6", "contract", Z, T("Terugleververgoeding", "Feed-in price", "Einspeisevergütung"), ["contract_terugleverprijs_vast"], wanneer="vast"),
    r("c6b", "contract", Z, T("Prijzen en verwachting", "Prices and forecast", "Preise und Prognose"), [], vorm="prijsgrafiek", wanneer="verwacht",
      weg=T("Alleen als er verwachte prijzen zijn.", "Only when there are expected prices.", "Nur wenn es erwartete Preise gibt."), zoek=T("grafiek verwachte prijs morgen", "chart expected price tomorrow", "Diagramm erwarteter Preis morgen")),
    r("c7", "contract", M, T("Inkoopvergoeding", "Purchase fee", "Einkaufsaufschlag"), ["contract_opslag"],
      hint=T("Wat je leverancier per kWh bovenop de beursprijs rekent, zonder btw.", "What your supplier charges per kWh on top of the market price, without VAT.", "Was dein Anbieter pro kWh auf den Börsenpreis aufschlägt, ohne MwSt."),
      zoek=T("inkoopopslag opslag", "purchase mark-up", "Aufschlag beim Bezug")),
    r("c8", "contract", M, T("Nettarief dat per uur verschilt", "Network tariff that differs per hour", "Netzentgelt, das sich je Stunde ändert"),
      ["contract_nettarief_aan", "contract_nettarief_hoog", "contract_nettarief_laag", "contract_nettarief_van", "contract_nettarief_tot"],
      weg=T("Alleen in Duitsland en Wallonië.", "Only in Germany and Wallonia.", "Nur in Deutschland und Wallonien."),
      zoek=T("tijdsafhankelijk nettarief netbeheerder", "time-dependent network tariff grid operator", "zeitabhängiges Netzentgelt Netzbetreiber")),
    r("c9", "contract", M, T("Waarover je teruglevering betaald krijgt", "What your feed-in is paid on", "Wonach deine Einspeisung bezahlt wird"), ["contract_teruglever_basis"], zoek=T("beurs marktprijs basis", "exchange market price basis", "Börse Marktpreis Basis")),
    r("c10", "contract", M, T("Bedrag erbij of eraf bij teruglevering", "Amount added or taken off for feed-in", "Betrag dazu oder ab bei Einspeisung"), ["contract_teruglever_toeslag"],
      hint=T("Min = kosten.", "Minus = costs.", "Minus = Kosten."), zoek=T("terugleverkosten toeslag", "feed-in costs surcharge", "Einspeisekosten Zuschlag")),
    r("c11", "contract", M, T("Percentage erbij bij teruglevering", "Percentage added for feed-in", "Prozentsatz dazu bei Einspeisung"), ["contract_teruglever_opslag_pct"]),
    r("c12", "contract", M, T("Ander bedrag boven een aantal kWh per jaar", "Other amount above a number of kWh per year", "Anderer Betrag ab einer Anzahl kWh pro Jahr"), ["contract_toeslag_trap_kwh", "contract_toeslag_boven"],
      zoek=T("teruglevering grens plafond", "feed-in limit cap", "Einspeisung Grenze Obergrenze")),
    r("c13", "contract", M, T("Maandprijs voor teruglevering", "Monthly price for feed-in", "Monatspreis für Einspeisung"), ["contract_teruglever_maandindex"],
      hint=T("Vul elke maand de prijs van je leverancier in.", "Fill in the price of your supplier every month.", "Trage jeden Monat den Preis deines Anbieters ein."),
      weg=T("Alleen bij een contract met een maandprijs.", "Only with a contract with a monthly price.", "Nur bei einem Vertrag mit Monatspreis."), zoek=T("maandindex", "monthly index", "Monatsindex")),
    r("c14", "contract", M, T("Vaste vergoeding voor teruglevering", "Fixed compensation for feed-in", "Feste Vergütung für Einspeisung"), ["contract_teruglever_vast"], weg=T("Alleen in Duitsland.", "Only in Germany.", "Nur in Deutschland."),
      zoek=T("eeg vast tarief", "eeg fixed tariff", "EEG fester Tarif")),
    r("c15", "contract", M, T("Bonus op de teruglevering", "Bonus on the feed-in", "Bonus auf die Einspeisung"),
      ["contract_bonus_aan", "contract_teruglever_bonus", "contract_bonus_auto", "contract_bonus_van", "contract_bonus_tot", "contract_bonus_alleen_positief", "contract_bonus_max_kwh", "contract_bonus_max_basis", "contract_bonus_ook_batterij"],
      als={"contract_bonus_van": ("contract_bonus_auto", False), "contract_bonus_tot": ("contract_bonus_auto", False)}, zoek=T("zonnebonus percentage", "sun bonus percentage", "Sonnenbonus Prozentsatz")),
    r("c16", "contract", M, T("Dit jaar al teruggeleverd", "Already fed in this year", "Dieses Jahr schon eingespeist"), ["contract_teruglever_beginstand_kwh"], telt_niet=True),
    r("c16b", "contract", M, T("Jaar van het bonusplafond", "Year of the bonus limit", "Jahr der Bonusgrenze"), ["contract_bonus_jaar"], telt_niet=True),
    r("c17", "contract", M, T("Terugleverprijs nooit lager dan", "Feed-in price never below", "Einspeisepreis nie niedriger als"), ["contract_teruglever_bodem_aan", "contract_teruglever_bodem"],
      weg=T("Alleen in België en Duitsland.", "Only in Belgium and Germany.", "Nur in Belgien und Deutschland."), zoek=T("bodem negatief", "floor negative", "Untergrenze negativ")),
    r("c18", "contract", M, T("Duitsland: negatieve prijs en invoedgrens", "Germany: negative price and feed-in limit", "Deutschland: negativer Preis und Einspeisegrenze"), ["contract_eeg_geen_bij_negatief", "contract_invoedgrens_pct"],
      weg=T("Alleen in Duitsland.", "Only in Germany.", "Nur in Deutschland.")),
    r("c19", "contract", M, T("Vaste kosten per maand", "Fixed costs per month", "Feste Kosten pro Monat"), ["contract_vaste_kosten_maand"], hint=T("Alleen om te tonen.", "Only to show.", "Nur zur Anzeige."),
      zoek=T("vaste vergoeding vastrecht abonnement", "fixed fee standing charge subscription", "Grundgebühr Abonnement")),
    r("c20", "contract", P, T("Prijsbron", "Price source", "Preisquelle"), ["price_source", "price_sensor"], wanneer="dyn", als={"price_sensor": ("price_source", "Price list in sensor")},
      au=T("Gevonden in Home Assistant", "Found in Home Assistant", "In Home Assistant gefunden"), zoek=T("prijssensor nord pool", "price sensor nord pool", "Preissensor Nord Pool")),
    r("c21", "contract", P, T("Prijzen per kwartier of uur", "Prices per quarter or hour", "Preise je Viertelstunde oder Stunde"), ["price_resolution"], wanneer="dyn"),
    r("c22", "contract", P, T("Wat de prijs bevat", "What the price contains", "Was der Preis enthält"), ["contract_prijs_basis"], wanneer="dyn"),
    r("c23", "contract", P, T("Btw", "VAT", "MwSt."), ["contract_btw"], wanneer="dyn", au=T("Hoort bij je land", "Belongs to your country", "Gehört zu deinem Land")),
    r("c24", "contract", P, T("Energiebelasting", "Energy tax", "Energiesteuer"), ["contract_energiebelasting"], vorm="belasting", wanneer="dyn"),
    r("c25", "contract", P, T("Land", "Country", "Land"), ["contract_prijs_land", "price_country"], au=T("Uit Home Assistant", "From Home Assistant", "Aus Home Assistant")),
    r("c26", "contract", P, T("Valuta", "Currency", "Währung"), ["currency"]),
    # ---- Meter en zon
    r("m1", "meter", Z, T("Slimme meter", "Smart meter", "Stromzähler"), ["src_grid_power_sensor", "src_grid_export_sensor", "src_grid_export_positive"], zoek=T("netsensor p1 dsmr netmeter", "grid sensor p1 grid meter", "Netzsensor P1 Netzzähler")),
    r("m2", "meter", Z, T("Zonnepanelen", "Solar panels", "Solaranlage"), ["src_pv_power_sensor", "src_no_solar"], als={"src_pv_power_sensor": ("src_no_solar", False)}, altijd=True,
      info=T("Zet je \"geen zonnepanelen\" aan, dan verdwijnt alles over zon uit de app. Het plan rekent dan alleen met stroom van het net.",
             "If you switch on \"no solar panels\", everything about solar disappears from the app. The plan then only counts with power from the grid.",
             "Schaltest du \"keine Solaranlage\" ein, dann verschwindet alles über Sonne aus der App. Der Plan rechnet dann nur mit Strom aus dem Netz."),
      zoek=T("omvormer zon", "inverter solar", "Wechselrichter Solar")),
    r("m3", "meter", Z, T("Zonvoorspelling, vandaag en morgen", "Solar forecast, today and tomorrow", "Solarprognose, heute und morgen"),
      ["src_solar_today_sensor", "src_solar_tomorrow_sensor", "src_forecast_now_sensor", "src_forecast_30m_sensor", "src_forecast_attribute"], vorm="voorspelling", wanneer="zon", weg=_ZON_WEG, zoek=T("solcast forecast", "solcast", "Solcast")),
    r("m4", "meter", Z, T("HPVC gebruiken", "Use HPVC", "HPVC verwenden"), ["use_hpvc", "src_hpvc_enabled_entity", "src_hpvc_limited_entity"], wanneer="hpvc", weg=T("Alleen als HPVC gevonden is.", "Only when HPVC was found.", "Nur wenn HPVC gefunden wurde."),
      als={"src_hpvc_enabled_entity": ("use_hpvc", True), "src_hpvc_limited_entity": ("use_hpvc", True)},
      hint=T("Gevonden in Home Assistant. HPVC begrenst je zonnepanelen; EV-Control Pro houdt daar rekening mee.", "Found in Home Assistant. HPVC limits your solar panels; EV-Control Pro takes that into account.",
             "In Home Assistant gefunden. HPVC begrenzt deine Solaranlage; EV-Control Pro berücksichtigt das.")),
    r("m5", "meter", M, T("Eigen weerstation", "Own weather station", "Eigene Wetterstation"), ["use_weather_station", "src_irradiance_sensor"], wanneer="zon", weg=_ZON_WEG, als={"src_irradiance_sensor": ("use_weather_station", True)},
      hint=T("Start dan op gemeten zonlicht in plaats van alleen de voorspelling.", "Then starts on measured sunlight instead of only the forecast.", "Startet dann nach gemessenem Sonnenlicht statt nur nach der Prognose."),
      zoek=T("zonlichtsensor lux", "sunlight sensor lux", "Sonnenlichtsensor Lux")),
    r("m7", "meter", M, T("Zon en net uit HPVC halen", "Take solar and grid from HPVC", "Solar und Netz aus HPVC holen"), ["pv_and_grid_from_hpvc"], wanneer="hpvc_aan", weg=T("Alleen als je HPVC gebruikt.", "Only when you use HPVC.", "Nur wenn du HPVC verwendest.")),
    r("m8", "meter", M, T("Piekvermogen van de panelen", "Peak power of the panels", "Spitzenleistung der Module"), ["contract_zon_kwp"], telt_niet=True, zoek=T("kwp", "kwp", "kWp")),
    r("m6", "meter", P, T("Vermogen per fase", "Power per phase", "Leistung je Phase"), ["src_grid_power_l1_sensor", "src_grid_power_l2_sensor", "src_grid_power_l3_sensor"], vorm="fasen", wanneer="fase3",
      weg=T("Alleen met 3 fasen en zonnepanelen.", "Only with 3 phases and solar panels.", "Nur mit 3 Phasen und Solaranlage."), au=T("Gevonden bij je slimme meter", "Found at your smart meter", "Bei deinem Stromzähler gefunden"),
      hint=T("Laat zien of elke fase genoeg zon krijgt om je auto te laten starten. Alleen om te bekijken.", "Shows whether every phase gets enough sun for your car to start. Only to look at.",
             "Zeigt, ob jede Phase genug Sonne bekommt, damit dein Auto startet. Nur zum Ansehen."),
      info=T("Sommige laadpalen beginnen pas op zon als er op elke fase genoeg over is. Voorbeeld: er is 2.000 W zon over, verdeeld als 900, 700 en 400 W. Heeft je laadpaal 480 W per fase nodig, dan begint hij niet, want fase 3 komt tekort. Dat zie je in het Fasen-overzicht. Het verandert niets aan het laden.",
             "Some chargers only start on solar when every phase has enough left. Example: 2,000 W of sun is left, split as 900, 700 and 400 W. If your charger needs 480 W per phase, it does not start, because phase 3 falls short. You see that in the phase overview. It changes nothing about the charging.",
             "Manche Wallboxen beginnen erst mit Sonne, wenn auf jeder Phase genug übrig ist. Beispiel: 2.000 W Sonne sind übrig, verteilt als 900, 700 und 400 W. Braucht deine Wallbox 480 W je Phase, dann beginnt sie nicht, denn auf Phase 3 fehlt etwas. Das siehst du in der Phasenübersicht. Am Laden ändert es nichts."),
      zoek=T("fasen-overzicht fase", "phase overview", "Phasenübersicht Phase")),
    # ---- Laden
    r("s1", "sturen", Z, T("EV-Control Pro aan of uit", "EV-Control Pro on or off", "EV-Control Pro an oder aus"), ["enabled"],
      info=T("Uit betekent: de app doet niets, ook niet meerekenen. Wil je alleen even kijken wat hij zou doen, kies dan Schaduw.", "Off means: the app does nothing, not even calculate. If you only want to see what it would do, choose Shadow.",
             "Aus heißt: die App tut nichts, sie rechnet auch nicht mit. Willst du nur sehen, was sie tun würde, dann wähle Schatten."), zoek=T("hoofdschakelaar", "main switch", "Hauptschalter")),
    r("s2", "sturen", Z, T("Sturen of Schaduw", "Steer or Shadow", "Steuern oder Schatten"), ["shadow_mode"], vorm="stuur", hint=_KNOPPENRIJ,
      info=T("Schaduw: de app rekent en plant, maar raakt de laadpaal niet aan. Sturen: de app start en stopt het laden echt.", "Shadow: the app calculates and plans, but does not touch the charger. Steer: the app really starts and stops the charging.",
             "Schatten: die App rechnet und plant, fasst die Wallbox aber nicht an. Steuern: die App startet und stoppt das Laden wirklich."), zoek=T("schaduwmodus", "shadow mode", "Schattenmodus")),
    r("s3", "sturen", Z, T("Deze auto sturen", "Steer this car", "Dieses Auto steuern"), ["evX_car_controlled"], per="auto"),
    r("s4", "sturen", Z, T("Laden op zon", "Charge on solar", "Laden mit Sonne"), ["sun_charging"], wanneer="zon", weg=_ZON_WEG,
      info=T("Aan: is er zon over, dan laadt de auto daarop. Uit: de app begint niet op zon en het plan rekent geen zon mee.", "On: when there is sun left over, the car charges on it. Off: the app does not start on solar and the plan does not count solar.",
             "An: ist Sonne übrig, lädt das Auto damit. Aus: die App beginnt nicht mit Sonne und der Plan rechnet keine Sonne ein.")),
    r("s5", "sturen", Z, T("Goedkope kansen", "Cheap moments", "Günstige Momente"), ["plan_opportunity", "plan_opportunity_price"], wanneer="dyn", als={"plan_opportunity_price": ("plan_opportunity", True)},
      info=T("Is stroom goedkoper dan jouw grens, dan laadt de auto ook buiten het plan. Voorbeeld: je grens is 5 ct en van 13:00 tot 14:00 kost stroom 3 ct. Dan laadt de auto dat uur.",
             "When electricity is cheaper than your limit, the car also charges outside the plan. Example: your limit is 5 ct and from 13:00 to 14:00 electricity costs 3 ct. Then the car charges in that hour.",
             "Ist Strom günstiger als deine Grenze, dann lädt das Auto auch außerhalb des Plans. Beispiel: deine Grenze ist 5 ct und von 13:00 bis 14:00 kostet Strom 3 ct. Dann lädt das Auto in dieser Stunde."),
      zoek=T("hoogste prijs negatief", "highest price negative", "höchster Preis negativ")),
    r("s6", "sturen", Z, T("Minimumlading", "Minimum charge", "Mindestladung"), ["evX_min_charge_enabled", "evX_min_charge_soc", "evX_min_charge_hours"], per="auto",
      als={"evX_min_charge_soc": ("evX_min_charge_enabled", True), "evX_min_charge_hours": ("evX_min_charge_enabled", True)},
      info=T("Voorbeeld: je komt thuis met 12 % en je minimum is 20 % binnen 3 uur. De app kiest in die 3 uur de goedkoopste kwartieren om tot 20 % te laden. Daarna gaat het gewone plan verder.",
             "Example: you come home with 12 % and your minimum is 20 % within 3 hours. In those 3 hours the app chooses the cheapest quarters to charge to 20 %. After that the normal plan continues.",
             "Beispiel: du kommst mit 12 % nach Hause und dein Minimum ist 20 % innerhalb von 3 Stunden. Die App wählt in diesen 3 Stunden die günstigsten Viertelstunden, um auf 20 % zu laden. Danach geht der normale Plan weiter."),
      zoek=T("altijd genoeg noodrit", "always enough emergency trip", "immer genug Notfahrt")),
    r("s7", "sturen", Z, T("Thuisbatterij en auto (kickstart)", "Home battery and car (kickstart)", "Hausbatterie und Auto (Kickstart)"), ["kick_enabled", "kick_max_per_day", "evX_kick_min_ev_kwh"], wanneer=["bat", "zon"],
      weg=T("Alleen met een thuisbatterij en zonnepanelen.", "Only with a home battery and solar panels.", "Nur mit Hausbatterie und Solaranlage."), als={"kick_max_per_day": ("kick_enabled", True), "evX_kick_min_ev_kwh": ("kick_enabled", True)},
      info=T("De thuisbatterij pakt vaak als eerste de zon, zodat de laadpaal niet begint. Met een kickstart begint de auto toch. De thuisbatterij wordt nooit gestuurd door EV-Control Pro.",
             "The home battery often takes the sun first, so that the charger does not start. With a kickstart the car starts anyway. The home battery is never controlled by EV-Control Pro.",
             "Die Hausbatterie nimmt sich die Sonne oft zuerst, sodass die Wallbox nicht beginnt. Mit einem Kickstart beginnt das Auto trotzdem. Die Hausbatterie wird nie von EV-Control Pro gesteuert.")),
    r("s8", "sturen", Z, T("Twee auto's van het net", "Two cars from the grid", "Zwei Autos aus dem Netz"), ["fleet_grid_mode"], wanneer="twee", weg=_TWEE_WEG, zoek=T("na elkaar tegelijk", "one after the other together", "nacheinander gleichzeitig")),
    r("s9", "sturen", P, T("Startdrempels voor zon", "Start thresholds for solar", "Startschwellen für Sonne"), ["seasonal_threshold", "advice_auto", "chargerX_p_start", "chargerX_p_hold", "advice_window_days", "advice_min_runs"], vorm="drempels", wanneer="zon", weg=_ZON_WEG,
      zoek=T("startdrempel seizoen advies leren", "start threshold season advice learn", "Startschwelle Saison Rat lernen")),
    r("s10", "sturen", P, T("Drempels voor gemeten zonlicht", "Thresholds for measured sunlight", "Schwellen für gemessenes Sonnenlicht"), ["chargerX_irr_start", "chargerX_irr_hold"], wanneer=["zon", "weer"],
      weg=T("Alleen met een eigen weerstation.", "Only with your own weather station.", "Nur mit eigener Wetterstation.")),
    r("s11", "sturen", P, T("Vanaf wanneer telt de auto als ladend", "From when the car counts as charging", "Ab wann das Auto als ladend zählt"), ["chargerX_ev_active_w"]),
    r("s12", "sturen", P, T("Wachttijden bij laden op zon", "Waiting times when charging on solar", "Wartezeiten beim Laden mit Sonne"),
      ["chargerX_t_stable", "chargerX_t_start", "chargerX_t_dip", "chargerX_t_stop", "chargerX_t_max", "chargerX_cooldown", "chargerX_max_attempts"], wanneer="zon", weg=_ZON_WEG),
    r("s13", "sturen", P, T("Eindcontrole voor de klaar-tijd", "Final check before the ready time", "Endkontrolle vor der Fertig-Zeit"), ["evX_plan_final_check_min"],
      hint=T("Laatste controle: is het doel nog niet gehaald, dan laadt de app bij.", "Last check: if the goal has not been reached yet, the app charges the rest.", "Letzte Kontrolle: ist das Ziel noch nicht erreicht, lädt die App nach.")),
    # ---- Auto en laadpaal
    r("e1", "ev", Z, T("Auto's en laadpalen toevoegen of weghalen", "Add or take away cars and chargers", "Autos und Wallboxen hinzufügen oder entfernen"), [], vorm="erbij", zoek=T("tweede auto erbij", "second car", "zweites Auto")),
    r("e2", "ev", Z, T("Naam en kleur", "Name and colour", "Name und Farbe"), ["evX_ev_name", "evX_colour"], per="auto"),
    r("e3", "ev", Z, T("Accu-inhoud en vol bij", "Battery size and full at", "Akkugröße und voll bei"), ["evX_ev_battery_kwh", "evX_ev_full_soc"], per="auto",
      info=T("De bruikbare inhoud staat in het boekje van je auto en is iets lager dan de totale inhoud. Voorbeeld: 60 kWh. Van 50 naar 80 % is dan 18 kWh laden.",
             "The usable size is in the manual of your car and is slightly lower than the total size. Example: 60 kWh. From 50 to 80 % is then 18 kWh of charging.",
             "Die nutzbare Größe steht im Handbuch deines Autos und ist etwas kleiner als die Gesamtgröße. Beispiel: 60 kWh. Von 50 auf 80 % sind das 18 kWh Laden."), zoek=T("capaciteit kwh", "capacity kwh", "Kapazität kWh")),
    r("e4", "ev", Z, T("Accustand", "Charge level", "Ladestand"), ["src_evX_ev_soc_sensor"], per="auto", leeg_mag=True, zoek=T("soc sensor", "soc sensor", "SoC Sensor")),
    r("e5", "ev", Z, T("Type laadpaal", "Type of charger", "Typ der Wallbox"), ["chargerX_charger_type"], per="paal", zoek=T("merk", "brand", "Marke")),
    r("e6", "ev", Z, T("Sensoren van de laadpaal", "Sensors of the charger", "Sensoren der Wallbox"), ["src_chargerX_ev_connected_sensor", "src_chargerX_ev_power_sensor", "src_chargerX_charger_mode_entity", "src_chargerX_charger_start_stop_entity"], per="paal", vorm="paal",
      zoek=T("laadpaal in orde ontbreekt aangesloten laadvermogen", "charger in order missing connected charging power", "Wallbox in Ordnung fehlt angeschlossen Ladeleistung")),
    r("e6b", "ev", Z, T("Kabel omzetten uiterlijk om", "Move the cable at the latest at", "Kabel umstecken spätestens um"), ["charger1_swap_time"], wanneer="samen", weg=_PAAL_WEG, zoek=T("twee auto's op één laadpaal wisselen", "two cars on one charger swap", "zwei Autos an einer Wallbox wechseln")),
    r("e7", "ev", M, T("Auto zonder accusensor: kWh per laadbeurt", "Car without battery sensor: kWh per charge", "Auto ohne Akkusensor: kWh je Ladung"), ["evX_no_soc_kwh"], per="auto", wanneer="geenaccu",
      weg=T("Alleen bij een auto zonder accusensor.", "Only for a car without a battery sensor.", "Nur bei einem Auto ohne Akkusensor.")),
    r("e8", "ev", M, T("Twee auto's op één laadpaal", "Two cars on one charger", "Zwei Autos an einer Wallbox"), ["charger1_charger_car", "evX_car_plug_sensor"], wanneer="samen", weg=_PAAL_WEG, zoek=T("stekkersensor", "plug sensor", "Steckersensor")),
    r("e9", "ev", M, T("Laadpaal: bijzondere standen en schakelaars", "Charger: special modes and switches", "Wallbox: besondere Modi und Schalter"),
      ["chargerX_charger_grid_mode_value", "src_chargerX_charger_eco_value", "src_chargerX_ev_disconnected_values", "src_chargerX_charger_solar_switch_entity", "src_chargerX_ev_green_energy_sensor", "src_chargerX_charger_resume_entity", "src_chargerX_charger_current_entity"], per="paal",
      hint=T("Alleen wat jouw merk nodig heeft.", "Only what your brand needs.", "Nur was deine Marke braucht."), zoek=T("eco zonnestand laadstroom", "eco solar mode charging current", "Eco Solarmodus Ladestrom")),
    r("e10", "ev", P, T("Laadvermogen", "Charging power", "Ladeleistung"), ["evX_plan_charge_kw", "evX_plan_charge_kw_learn"], per="auto", vorm="kw"),
    r("e11", "ev", P, T("Sensoren van de laadpaal opnieuw zoeken", "Search the sensors of the charger again", "Sensoren der Wallbox neu suchen"), ["charger_search"], vorm="zoekpaal"),
    # ---- Meldingen
    r("n1", "meld", Z, T("Welke telefoons", "Which phones", "Welche Telefone"), ["evX_notify_pick", "evX_notify_services", "notify_test"], per="auto", vorm="telefoons",
      hint=T("De app vindt zelf elke telefoon met de Home Assistant-app.", "The app finds every phone with the Home Assistant app by itself.", "Die App findet jedes Telefon mit der Home-Assistant-App selbst."), zoek=T("toestel meldingsdienst", "device notification service", "Gerät Benachrichtigungsdienst")),
    r("n2", "meld", Z, T("Dagelijkse update", "Daily update", "Tägliches Update"), ["evX_morning_summary", "evX_morning_summary_time"], per="auto", als={"evX_morning_summary_time": ("evX_morning_summary", True)},
      hint=T("Elke ochtend één bericht met het plan en de kosten.", "One message every morning with the plan and the costs.", "Jeden Morgen eine Nachricht mit dem Plan und den Kosten."), zoek=T("ochtendoverzicht", "morning summary", "Morgenübersicht")),
    r("n3", "meld", Z, T("Herinnering: auto aansluiten", "Reminder: plug in the car", "Erinnerung: Auto anschließen"), ["evX_plug_reminder", "evX_plug_reminder_time"], per="auto", als={"evX_plug_reminder_time": ("evX_plug_reminder", True)},
      hint=T("Alleen als er voor morgen iets gepland is en de auto nog niet aangesloten is.", "Only when something is planned for tomorrow and the car is not plugged in yet.", "Nur wenn für morgen etwas geplant ist und das Auto noch nicht angeschlossen ist.")),
    r("n4", "meld", Z, T("Herinnering: kabel omzetten", "Reminder: move the cable", "Erinnerung: Kabel umstecken"), ["charger1_swap_reminder"], wanneer="samen", weg=_PAAL_WEG),
    r("n5", "meld", M, T("Waarschuwingen per soort", "Warnings per kind", "Warnungen je Art"), ["warn_goal", "warn_charger", "warn_outside", "warn_estimate", "warn_again"], vorm="soorten",
      klein={"warn_again": T("Uit = je krijgt dit bericht nergens.", "Off = you do not get this message anywhere.", "Aus = du bekommst diese Nachricht nirgends.")},
      hint=T("Uit = geen bericht op je telefoon. Op het scherm zie je de waarschuwing altijd.", "Off = no message on your phone. On the screen you always see the warning.", "Aus = keine Nachricht auf deinem Telefon. Auf dem Bildschirm siehst du die Warnung immer."),
      zoek=T("melding storing", "notification fault", "Benachrichtigung Störung")),
    # ---- Huisaansluiting
    r("a1", "aansl", Z, T("Hoofdzekering", "Main fuse", "Hauptsicherung"), ["house_amps"], hint=T("Per fase.", "Per phase.", "Je Phase."), zoek=T("ampère meterkast", "ampere fuse box", "Ampere Zählerschrank")),
    r("a2", "aansl", Z, T("Load balancer voor het huis", "Load balancer for the house", "Lastmanagement für das Haus"), ["house_load_balancer"],
      info=T("Een load balancer meet de hele aansluiting en laat de laadpaal vanzelf zachter laden als het huis veel stroom vraagt.", "A load balancer measures the whole connection and makes the charger charge more slowly by itself when the house uses a lot of power.",
             "Ein Lastmanagement misst den ganzen Anschluss und lässt die Wallbox von selbst langsamer laden, wenn das Haus viel Strom braucht.")),
    r("a3", "aansl", Z, T("Maximum van de laadpaal (installateur)", "Maximum of the charger (installer)", "Maximum der Wallbox (Installateur)"), ["chargerX_charger_max_a"], per="paal",
      hint=T("Wat je installateur heeft ingesteld. EV-Control Pro verandert dit nooit.", "What your installer has set. EV-Control Pro never changes this.", "Was dein Installateur eingestellt hat. EV-Control Pro ändert das nie."), zoek=T("ampère", "ampere", "Ampere")),
    r("a4", "aansl", Z, T("Twee auto's samen hoogstens", "Two cars together at most", "Zwei Autos zusammen höchstens"), ["fleet_together_kw"], wanneer="twee", weg=_TWEE_WEG,
      hint=T("0 = het vermogen van één laadpaal.", "0 = the power of one charger.", "0 = die Leistung einer Wallbox.")),
    r("a5", "aansl", Z, T("Vlaams capaciteitstarief", "Flemish capacity tariff", "Flämischer Kapazitätstarif"), ["contract_vlaanderen"], wanneer="be", weg=_BEL_WEG, zoek=T("vlaanderen wallonië regio", "flanders wallonia region", "Flandern Wallonien Region")),
    r("a6", "aansl", M, T("Vlaanderen: tarief per kW", "Flanders: tariff per kW", "Flandern: Tarif je kW"), ["contract_capaciteitstarief"], wanneer="be", weg=T("Alleen in Vlaanderen.", "Only in Flanders.", "Nur in Flandern."), telt_niet=True),
    r("a7", "aansl", P, T("Aantal fasen", "Number of phases", "Anzahl der Phasen"), ["house_phases"], au=T("Gelezen uit je slimme meter", "Read from your smart meter", "Aus deinem Stromzähler gelesen")),
    # ---- Systeem
    r("y1", "systeem", Z, T("Aansluiten op EMS", "Connect to EMS", "Mit EMS verbinden"), ["connect_to_ems"], hint=_KNOPPENRIJ,
      info=T("Deelt gegevens met de andere SatScan-apps, zoals Batterijplan Pro. Voorbeeld: de batterij weet dan wanneer de auto gaat laden.", "Shares data with the other SatScan apps, such as Batterijplan Pro. Example: the battery then knows when the car is going to charge.",
             "Teilt Daten mit den anderen SatScan-Apps, zum Beispiel Batterijplan Pro. Beispiel: die Batterie weiß dann, wann das Auto lädt.")),
    r("y2", "systeem", Z, T("Back-up maken en terugzetten", "Make and put back a back-up", "Sicherung erstellen und zurücksetzen"), ["settings_backup", "settings_restore"], vorm="backup"),
    # Stond in het venster Rapport
    r("y2b", "systeem", Z, T("Back-up bewaren of delen", "Keep or share a back-up", "Sicherung aufbewahren oder teilen"), [], vorm="delen",
      zoek=T("anoniem delen bugmelding foutmelding export exporteren rapport github forum samenvatting", "anonymous share bug report export github forum summary", "anonym teilen Fehlermeldung Bug Export exportieren Bericht GitHub Forum Zusammenfassung"),
      info=T("Een export van je EV-Control Pro zelf: instellingen, planning en wat EV-Control Pro geleerd heeft. Om te bewaren, te delen op een forum of bij een foutmelding.\n\n**Volledige back-up:** alles, ook namen. Om zelf te bewaren of terug te zetten.\n\n**Anoniem om te delen:** zonder namen en codes. Bovenaan staat wat je deelt.\n\n**Kort voor een bugmelding:** een samenvatting in het Engels.\n\nAnoniem en Kort openen in een nieuw tabblad. Met “Rapport downloaden” bewaar je het als één bestand; daarin zitten ook de gegevens.\n\n**De knop Rapport** in de knoppenrij is iets anders: hoe ging het laden op zon. Daarin staan een samenvatting, het advies, een overzicht per dag, hoe betrouwbaar je sensoren waren en hoe goed de zonverwachting klopte. Alleen het laatste rapport blijft bewaard, in de eigen map van EV-Control Pro in Home Assistant.",
             "An export of your EV-Control Pro itself: settings, planning and what EV-Control Pro has learned. To keep, to share on a forum or with a bug report.\n\n**Full back-up:** everything, names too. To keep yourself or to restore.\n\n**Anonymous, to share:** without names and codes. What you share is at the top.\n\n**Short, for a bug report:** a summary in English.\n\nAnonymous and Short open in a new tab. With “Download report” you keep it as one file; it contains the data too.\n\n**The button Report** in the button row is something else: how charging on solar went. It holds a summary, the advice, an overview per day, how reliable your sensors were and how well the solar forecast matched. Only the last report is kept, in EV-Control Pro's own folder in Home Assistant.",
             "Ein Export deines EV-Control Pro selbst: Einstellungen, Planung und was EV-Control Pro gelernt hat. Zum Aufbewahren, zum Teilen in einem Forum oder für eine Fehlermeldung.\n\n**Vollständige Sicherung:** alles, auch Namen. Zum Selbst-Aufbewahren oder Wiederherstellen.\n\n**Anonym zum Teilen:** ohne Namen und Codes. Oben steht, was du teilst.\n\n**Kurz, für eine Fehlermeldung:** eine Zusammenfassung auf Englisch.\n\nAnonym und Kurz öffnen sich in einem neuen Tab. Mit „Bericht herunterladen“ speicherst du ihn als eine Datei; darin sind auch die Daten.\n\n**Die Schaltfläche Bericht** in der Schaltflächenreihe ist etwas anderes: wie das Laden mit Sonne lief. Darin stehen eine Zusammenfassung, der Rat, eine Übersicht pro Tag, wie zuverlässig deine Sensoren waren und wie gut die Sonnenprognose passte. Nur der letzte Bericht bleibt gespeichert, im eigenen Ordner von EV-Control Pro in Home Assistant.")),
    r("y3", "systeem", M, T("Eerste start opnieuw doorlopen", "Go through the first start again", "Ersten Start erneut durchlaufen"), [], vorm="start", zoek=T("akkoord verantwoordelijkheid wizard", "agreement responsibility wizard", "Zustimmung Verantwortung Assistent")),
    r("y4", "systeem", M, T("Afstelling terug naar standaard", "Tuning back to standard", "Abstimmung zurück auf Standard"), ["settings_reset"], vorm="afstelling",
      hint=T("Zet drempels en wachttijden terug. Je contract, auto en sensoren blijven staan.", "Puts thresholds and waiting times back. Your contract, car and sensors stay as they are.", "Setzt Schwellen und Wartezeiten zurück. Dein Vertrag, Auto und deine Sensoren bleiben.")),
    r("y5", "systeem", M, T("Instellingen van versie 3 overnemen", "Take over the settings of version 3", "Einstellungen von Version 3 übernehmen"), ["take_over_v3"], vorm="v3", wanneer="v3",
      weg=T("Alleen als versie 3 gevonden is en de app op Schaduw staat.", "Only when version 3 was found and the app is on Shadow.", "Nur wenn Version 3 gefunden wurde und die App auf Schatten steht.")),
    r("y6", "systeem", M, T("Volg de kleuren van Home Assistant", "Follow the colours of Home Assistant", "Den Farben von Home Assistant folgen"), ["follow_ha_colours"],
      info=T("Uit: EV-Control Pro is donkerblauw. Aan: je ziet de kleuren van je eigen thema. Bij een licht thema maakt het niets uit.", "Off: EV-Control Pro is dark blue. On: you see the colours of your own theme. With a light theme it makes no difference.",
             "Aus: EV-Control Pro ist dunkelblau. An: du siehst die Farben deines eigenen Themas. Bei einem hellen Thema macht es keinen Unterschied."), zoek=T("thema donker blauw", "theme dark blue", "Thema dunkel blau")),
    # ---- Experimenten
    r("x1", "exp", Z, T("Auto uit thuisbatterij", "Car from home battery", "Auto aus der Hausbatterie"), ["experiment_auto_thuisbatterij"], vorm="autobat", exp=True,
      hint=T("De auto laadt 's nachts uit de thuisbatterij als de zon dat de volgende dag weer aanvult.", "At night the car charges from the home battery when the sun fills it up again the next day.",
             "Nachts lädt das Auto aus der Hausbatterie, wenn die Sonne sie am nächsten Tag wieder füllt."),
      nodig=T("Dit kan pas met een thuisbatterij en Batterijplan Pro.", "This is only possible with a home battery and Batterijplan Pro.", "Das geht erst mit einer Hausbatterie und Batterijplan Pro.")),
]

# De uitleg achter de (i), per instelling, in drie talen. Overgenomen van de oude tegels (daar vertaalde hesc-v4-panel.js ze); wat naar een oude plek wees is aangepast.
UITLEG: dict[str, T] = {
    "home_battery_soc_sensors": T("De stand (%) van je thuisbatterij(en). Per accu één sensor, of één voor alle samen.",
        "The level (%) of your home battery(s). One sensor per battery, or one for all together.",
        "Der Stand (%) deiner Hausbatterien. Ein Sensor pro Akku, oder einer für alle zusammen."),
    "home_battery_power_sensors": T("Het vermogen van je thuisbatterij(en). + = laden. Per accu één sensor, of één totaal-sensor; niet allebei.",
        "Your home battery(s) power. + = charging. One sensor per battery, or one total sensor; not both.",
        "Die Leistung deiner Hausbatterien. + = laden. Ein Sensor pro Akku, oder ein Gesamtsensor; nicht beides."),
    "home_battery_kwh": T("Hoeveel kWh je thuisbatterijen samen kunnen opslaan.",
        "How many kWh your home batteries can store together.",
        "Wie viele kWh deine Hausbatterien zusammen speichern können."),
    "price_source": T("Waar EV-Control Pro de stroomprijzen vandaan haalt. Een bron die EV-Control Pro bij jou vindt staat erbij. Kies je een eigen sensor met prijslijst, dan wijs je daarna die sensor aan.",
        "Where EV-Control Pro gets the electricity prices. A source EV-Control Pro finds here is listed. If you choose your own sensor with a price list, you then point out that sensor.",
        "Woher EV-Control Pro die Strompreise holt. Eine Quelle, die EV-Control Pro bei dir findet, steht dabei. Wählst du einen eigenen Sensor mit Preisliste, gibst du danach diesen Sensor an."),
    "price_sensor": T("Alleen bij Eigen sensor met prijslijst: de sensor met de prijzen van vandaag en morgen.",
        "Only with Own sensor with a price list: the sensor with today's and tomorrow's prices.",
        "Nur bei Eigener Sensor mit Preisliste: der Sensor mit den Preisen von heute und morgen."),
    "price_resolution": T("Prijzen per uur of per kwartier. Automatisch = zoals je prijsbron ze geeft.",
        "Prices per hour or per quarter. Automatic = as your price source gives them.",
        "Preise pro Stunde oder pro Viertelstunde. Automatisch = wie deine Preisquelle sie liefert."),
    "price_country": T("Het land van je stroomcontract. Daarna zie je alleen de prijsbronnen van dat land, en de valuta gaat vanzelf goed. Automatisch = het land van Home Assistant.",
        "The country of your electricity contract. Then you only see the price sources of that country, and the currency is set by itself. Automatic = the country of Home Assistant.",
        "Das Land deines Stromvertrags. Danach siehst du nur die Preisquellen dieses Landes, und die Währung stimmt von selbst. Automatisch = das Land von Home Assistant."),
    "currency": T("De munt van je prijzen. Gaat vanzelf goed als je een land kiest; Automatisch = die van Home Assistant.",
        "The currency of your prices. Set by itself when you pick a country; Automatic = the one of Home Assistant.",
        "Die Währung deiner Preise. Stimmt von selbst, wenn du ein Land wählst; Automatisch = die von Home Assistant."),
    "use_hpvc": T("Aan als je Home PV Control gebruikt. Zonder HPVC: uit.",
        "On if you use Home PV Control. Without HPVC: off.",
        "An, wenn du Home PV Control nutzt. Ohne HPVC: aus."),
    "use_weather_station": T("Heb je een eigen weerstation met een zonlichtsensor (W/m²)? Dan kan EV-Control Pro starten op het zonlicht dat nu echt valt, in plaats van alleen op de verwachting. Uit = alleen de verwachting.",
        "Do you have your own weather station with a sunlight sensor (W/m²)? Then EV-Control Pro can start on the sunlight that really falls now, instead of only on the forecast. Off = forecast only.",
        "Hast du eine eigene Wetterstation mit Sonnenlichtsensor (W/m²)? Dann kann EV-Control Pro auf das Sonnenlicht starten, das gerade wirklich fällt, statt nur auf die Prognose. Aus = nur die Prognose."),
    "pv_and_grid_from_hpvc": T("Aan: EV-Control Pro gebruikt de zon- en netsensor van HPVC alleen als je bij Meter en zon zelf niets hebt gekozen. Je eigen keuze gaat altijd voor.",
        "On: EV-Control Pro uses the solar and grid sensor of HPVC only when you chose nothing yourself under Meter and solar. Your own choice always comes first.",
        "An: EV-Control Pro nutzt den Sonnen- und Netzsensor von HPVC nur, wenn du unter Zähler und Solar selbst nichts gewählt hast. Deine eigene Wahl geht immer vor."),
    "plan_opportunity": T("Aan: EV-Control Pro laadt ook buiten je planning als de stroom goedkoop is, tenzij de zon het later die dag dekt.",
        "On: EV-Control Pro also charges outside your planning when power is cheap, unless the sun covers it later that day.",
        "An: EV-Control Pro lädt auch außerhalb deiner Planung, wenn Strom günstig ist, außer die Sonne deckt es später am Tag."),
    "plan_opportunity_price": T("Op of onder deze prijs per kWh telt een kwartier als goedkope kans.",
        "At or below this price per kWh a quarter counts as a cheap chance.",
        "Bei oder unter diesem Preis pro kWh gilt eine Viertelstunde als günstige Gelegenheit."),
    "evX_min_charge_enabled": T("Aan: komt de auto thuis met minder dan de minimale accustand, dan laadt EV-Control Pro hem eerst snel tot dat niveau.",
        "On: if the car comes home below the minimum battery level, EV-Control Pro first charges it quickly to that level.",
        "An: kommt das Auto mit weniger als dem Mindest-Akkustand nach Hause, lädt EV-Control Pro es zuerst schnell bis dahin."),
    "evX_min_charge_soc": T("Onder dit % laadt EV-Control Pro de auto meteen bij, in de goedkoopste kwartieren.",
        "Below this % EV-Control Pro tops up the car right away, in the cheapest quarters.",
        "Unter diesem % lädt EV-Control Pro das Auto sofort nach, in den günstigsten Viertelstunden."),
    "evX_min_charge_hours": T("Binnen hoeveel uur de minimale accustand bereikt moet zijn.",
        "Within how many hours the minimum battery level must be reached.",
        "Innerhalb wie vieler Stunden der Mindest-Akkustand erreicht sein muss."),
    "kick_enabled": T("Aan: EV-Control Pro zorgt dat je thuisbatterij en je auto elkaar niet in de weg zitten (kickstart en pauze). Alleen met een thuisbatterij.",
        "On: EV-Control Pro makes sure your home battery and your car don't get in each other's way (kickstart and pause). Only with a home battery.",
        "An: EV-Control Pro sorgt dafür, dass sich Hausbatterie und Auto nicht in die Quere kommen (Kickstart und Pause). Nur mit Hausbatterie."),
    "kick_max_per_day": T("Hoe vaak per dag EV-Control Pro de laadpaal hoogstens een duwtje geeft.",
        "How often a day EV-Control Pro gives the charger a nudge at most.",
        "Wie oft pro Tag EV-Control Pro der Wallbox höchstens einen Schubs gibt."),
    "evX_kick_min_ev_kwh": T("Hoeveel zon er vandaag minstens over moet blijven voor de auto voordat EV-Control Pro een kickstart doet.",
        "How much sun must at least be left for the car today before EV-Control Pro does a kickstart.",
        "Wie viel Sonne heute mindestens für das Auto übrig bleiben muss, bevor EV-Control Pro einen Kickstart macht."),
    "seasonal_threshold": T("Aan: de startdrempel past zich aan de tijd van het jaar aan (in de winter lager dan in de zomer).",
        "On: the start threshold follows the time of year (lower in winter than in summer).",
        "An: die Startschwelle passt sich der Jahreszeit an (im Winter niedriger als im Sommer)."),
    "advice_auto": T("Aan: EV-Control Pro neemt het advies zelf over. Uit: je ziet het alleen.",
        "On: EV-Control Pro adopts the advice itself. Off: you only see it.",
        "An: EV-Control Pro übernimmt die Empfehlung selbst. Aus: du siehst sie nur."),
    "chargerX_p_start": T("Boven dit verwachte zonvermogen begint EV-Control Pro op zon te laden.",
        "Above this expected solar power EV-Control Pro starts charging on sun.",
        "Über dieser erwarteten Solarleistung beginnt EV-Control Pro mit Sonne zu laden."),
    "chargerX_p_hold": T("Onder dit verwachte zonvermogen stopt EV-Control Pro weer. Iets lager dan de start, zodat hij niet steeds aan en uit gaat.",
        "Below this expected solar power EV-Control Pro stops again. A bit lower than the start, so it doesn't keep switching on and off.",
        "Unter dieser erwarteten Solarleistung stoppt EV-Control Pro wieder. Etwas niedriger als der Start, damit es nicht ständig an und aus geht."),
    "advice_window_days": T("Over hoeveel dagen EV-Control Pro je laadsessies bekijkt voor het advies.",
        "Over how many days EV-Control Pro looks at your charging sessions for the advice.",
        "Über wie viele Tage EV-Control Pro deine Ladesitzungen für die Empfehlung betrachtet."),
    "advice_min_runs": T("Pas na zoveel zonnesessies geeft EV-Control Pro een advies.",
        "EV-Control Pro only gives advice after this many solar sessions.",
        "Erst nach so vielen Solarsitzungen gibt EV-Control Pro eine Empfehlung."),
    "chargerX_irr_start": T("Boven dit zonlicht begint EV-Control Pro te laden (alleen met het weerstation aan).",
        "Above this sunlight EV-Control Pro starts charging (only with the weather station on).",
        "Über diesem Sonnenlicht beginnt EV-Control Pro zu laden (nur mit eingeschalteter Wetterstation)."),
    "chargerX_irr_hold": T("Onder dit zonlicht stopt EV-Control Pro weer (alleen met het weerstation aan).",
        "Below this sunlight EV-Control Pro stops again (only with the weather station on).",
        "Unter diesem Sonnenlicht stoppt EV-Control Pro wieder (nur mit eingeschalteter Wetterstation)."),
    "chargerX_ev_active_w": T("Boven dit vermogen telt de auto als ladend.",
        "Above this power the car counts as charging.",
        "Über dieser Leistung gilt das Auto als ladend."),
    "chargerX_t_stable": T("Hoe lang de zon stabiel genoeg moet zijn voordat EV-Control Pro de laadpaal vrijgeeft.",
        "How long the sun must be stable enough before EV-Control Pro releases the charger.",
        "Wie lange die Sonne stabil genug sein muss, bevor EV-Control Pro die Wallbox freigibt."),
    "chargerX_t_start": T("Hoe lang EV-Control Pro wacht tot de laadpaal na de vrijgave echt begint.",
        "How long EV-Control Pro waits for the charger to really start after the release.",
        "Wie lange EV-Control Pro wartet, bis die Wallbox nach der Freigabe wirklich startet."),
    "chargerX_t_dip": T("Hoe lang de zon even mag wegvallen (een wolk) zonder dat EV-Control Pro stopt.",
        "How long the sun may drop out (a cloud) without EV-Control Pro stopping.",
        "Wie lange die Sonne kurz wegfallen darf (eine Wolke), ohne dass EV-Control Pro stoppt."),
    "chargerX_t_stop": T("Hoe lang de laadpaal gestopt moet zijn voordat EV-Control Pro terugzet.",
        "How long the charger must be stopped before EV-Control Pro switches back.",
        "Wie lange die Wallbox gestoppt sein muss, bevor EV-Control Pro zurückschaltet."),
    "chargerX_t_max": T("Hoe lang een vrijgave hoogstens duurt.",
        "How long a release lasts at most.",
        "Wie lange eine Freigabe höchstens dauert."),
    "chargerX_cooldown": T("Hoe lang EV-Control Pro na een vrijgave wacht voor een nieuwe.",
        "How long EV-Control Pro waits after a release before a new one.",
        "Wie lange EV-Control Pro nach einer Freigabe auf eine neue wartet."),
    "chargerX_max_attempts": T("Na zoveel mislukte vrijgaven op een dag probeert EV-Control Pro het die dag niet meer.",
        "After this many failed releases in a day EV-Control Pro stops trying that day.",
        "Nach so vielen fehlgeschlagenen Freigaben an einem Tag versucht EV-Control Pro es an dem Tag nicht mehr."),
    "evX_plan_final_check_min": T("Zoveel minuten voor de klaar-tijd kijkt EV-Control Pro nog één keer of de auto het doel haalt, en laadt anders bij.",
        "This many minutes before the ready time EV-Control Pro checks once more whether the car reaches its goal, and tops up if not.",
        "So viele Minuten vor der Fertig-Zeit prüft EV-Control Pro noch einmal, ob das Auto sein Ziel erreicht, und lädt sonst nach."),
    "evX_ev_battery_kwh": T("Hoeveel kWh je auto echt kan laden (staat in de handleiding). EV-Control Pro leest het uit de auto als die het meldt.",
        "How many kWh your car can really charge (see the manual). EV-Control Pro reads it from the car if the car reports it.",
        "Wie viele kWh dein Auto wirklich laden kann (steht im Handbuch). EV-Control Pro liest es aus dem Auto, wenn es das meldet."),
    "evX_ev_full_soc": T("Tot hoeveel % EV-Control Pro de auto als vol rekent. Vaak 80 %; bij een LFP-accu 100 %.",
        "Up to what % EV-Control Pro counts the car as full. Often 80 %; with an LFP battery 100 %.",
        "Bis zu welchem % EV-Control Pro das Auto als voll rechnet. Oft 80 %; bei einem LFP-Akku 100 %."),
    "chargerX_charger_type": T("Het merk van je laadpaal. Daarmee zoekt EV-Control Pro zelf de schakelaars en sensoren van de laadpaal op.",
        "Your charger's brand. EV-Control Pro uses it to find the charger's switches and sensors itself.",
        "Die Marke deiner Wallbox. Damit sucht EV-Control Pro die Schalter und Sensoren der Wallbox selbst."),
    "chargerX_charger_grid_mode_value": T("De stand van je laadpaal die nu laden betekent. Alleen nodig als je laadpaal geen start/stop-schakelaar heeft.",
        "The charger mode that means charging now. Only needed if your charger has no start/stop switch.",
        "Der Modus deiner Wallbox, der jetzt laden bedeutet. Nur nötig, wenn deine Wallbox keinen Start/Stopp-Schalter hat."),
    "evX_plan_charge_kw": T("Met hoeveel kW EV-Control Pro rekent als hij van het net laadt. Bepaalt hoeveel kwartieren hij nodig heeft.",
        "How many kW EV-Control Pro uses when it charges from the grid. Sets how many quarters it needs.",
        "Mit wie vielen kW EV-Control Pro rechnet, wenn es aus dem Netz lädt. Bestimmt, wie viele Viertelstunden es braucht."),
    "charger_search": T("Zoekt de sensoren en schakelaars van je laadpaal opnieuw op, bijvoorbeeld na een update van de laadpaal-integratie.",
        "Finds your charger's sensors and switches again, e.g. after an update of the charger integration.",
        "Sucht die Sensoren und Schalter deiner Wallbox neu, z. B. nach einem Update der Wallbox-Integration."),
    "settings_backup": T("Bewaart al je EV-Control Pro-instellingen in Home Assistant, plus een kopie met datum.",
        "Saves all your EV-Control Pro settings in Home Assistant, plus a dated copy.",
        "Speichert alle deine EV-Control Pro-Einstellungen in Home Assistant, plus eine Kopie mit Datum."),
    "settings_restore": T("Zet de instellingen uit de laatste back-up terug.",
        "Restore the settings from the last back-up.",
        "Die Einstellungen aus der letzten Sicherung wiederherstellen."),
    "settings_reset": T("Maakt eerst een back-up en zet dan alleen de afstelling terug (drempels, tijden, advies). Sensoren, doelen, prijzen en kosten blijven.",
        "First makes a back-up, then restores only the tuning (thresholds, times, advice). Sensors, goals, prices and costs stay.",
        "Erstellt zuerst eine Sicherung und setzt dann nur die Feineinstellung zurück (Schwellen, Zeiten, Empfehlung). Sensoren, Ziele, Preise und Kosten bleiben."),
    "contract_leverancier": T("De naam van je energieleverancier. EV-Control Pro rekent met de bedragen op dit scherm (inkoopvergoeding, energiebelasting), niet met de naam. Alleen bij Zonneplan telt de naam mee: vanaf 1-1-2027 geldt daar een eigen regel voor teruglevering.",
        "The name of your energy supplier. EV-Control Pro calculates with the amounts on this screen (purchase fee, energy tax), not with the name. Only with Zonneplan the name counts: from 1-1-2027 it has its own rule for feed-in.",
        "Der Name deines Energielieferanten. EV-Control Pro rechnet mit den Beträgen auf diesem Bildschirm (Einkaufsaufschlag, Energiesteuer), nicht mit dem Namen. Nur bei Zonneplan zählt der Name: Ab dem 1.1.2027 gilt dort eine eigene Regel für die Einspeisung."),
}

# Hoe een veld binnen een regel heet, als er meer dan een veld in staat (anders is de naam van de regel genoeg).
KORT: dict[str, T] = {
    "contract_prijs_vast": T("Prijs", "Price", "Preis"), "contract_prijs_dag": T("Normaaltarief", "Normal rate", "Normaltarif"), "contract_prijs_nacht": T("Daltarief", "Off-peak rate", "Niedertarif"),
    "contract_nettarief_aan": T("Mijn nettarief verschilt per uur", "My network tariff differs per hour", "Mein Netzentgelt ändert sich je Stunde"),
    "contract_nettarief_hoog": T("Binnen de uren", "Within the hours", "Innerhalb der Stunden"), "contract_nettarief_laag": T("Buiten de uren", "Outside the hours", "Außerhalb der Stunden"),
    "contract_nettarief_van": T("Uren van", "Hours from", "Stunden von"), "contract_nettarief_tot": T("Uren tot", "Hours until", "Stunden bis"),
    "contract_toeslag_trap_kwh": T("Vanaf", "From", "Ab"), "contract_toeslag_boven": T("Bedrag daarboven", "Amount above that", "Betrag darüber"),
    "contract_bonus_aan": T("Ik krijg een bonus", "I get a bonus", "Ich bekomme einen Bonus"), "contract_teruglever_bonus": T("Percentage", "Percentage", "Prozentsatz"),
    "contract_bonus_auto": T("Van zonsopkomst tot zonsondergang", "From sunrise to sunset", "Von Sonnenaufgang bis Sonnenuntergang"), "contract_bonus_van": T("Vanaf", "From", "Von"), "contract_bonus_tot": T("Tot", "Until", "Bis"),
    "contract_bonus_alleen_positief": T("Alleen bij een positieve prijs", "Only with a positive price", "Nur bei einem positiven Preis"), "contract_bonus_max_kwh": T("Tot zoveel per jaar", "Up to this much per year", "Bis zu so viel im Jahr"),
    "contract_bonus_max_basis": T("Over hoogstens", "Over at most", "Über höchstens"), "contract_bonus_ook_batterij": T("Ook voor stroom uit de batterij", "Also for power from the battery", "Auch für Strom aus der Batterie"),
    "contract_teruglever_bodem_aan": T("Er is een ondergrens", "There is a lower limit", "Es gibt eine Untergrenze"), "contract_teruglever_bodem": T("Niet lager dan", "Not below", "Nicht niedriger als"),
    "contract_eeg_geen_bij_negatief": T("Niets bij een negatieve beursprijs", "Nothing with a negative market price", "Nichts bei einem negativen Börsenpreis"),
    "contract_invoedgrens_pct": T("Invoedgrens (telt hier niet mee)", "Feed-in limit (does not count here)", "Einspeisegrenze (zählt hier nicht)"),
    "connect_to_ems": T("Aansluiten op EMS", "Connect to EMS", "Mit EMS verbinden"),
    "price_source": T("Bron", "Source", "Quelle"), "price_sensor": T("Sensor met de prijslijst", "Sensor with the price list", "Sensor mit der Preisliste"),
    "contract_prijs_land": T("Voor belasting en contract", "For taxes and contract", "Für Steuern und Vertrag"), "price_country": T("Voor de beursprijs", "For the market price", "Für den Börsenpreis"),
    "src_grid_power_sensor": T("Vermogen van het net", "Power of the grid", "Leistung des Netzes"), "src_grid_export_sensor": T("Aparte meter voor teruglevering", "Separate meter for feed-in", "Eigener Zähler für die Einspeisung"),
    "src_grid_export_positive": T("Teruglevering is een positief getal", "Feed-in is a positive number", "Einspeisung ist eine positive Zahl"),
    "src_pv_power_sensor": T("Vermogen van de panelen", "Power of the panels", "Leistung der Module"), "src_no_solar": T("Ik heb geen zonnepanelen", "I have no solar panels", "Ich habe keine Solaranlage"),
    "src_solar_today_sensor": T("Vandaag", "Today", "Heute"), "src_solar_tomorrow_sensor": T("Morgen", "Tomorrow", "Morgen"), "src_forecast_now_sensor": T("Verwacht vermogen nu", "Expected power now", "Erwartete Leistung jetzt"),
    "src_forecast_30m_sensor": T("Verwacht vermogen over 30 minuten", "Expected power in 30 minutes", "Erwartete Leistung in 30 Minuten"), "src_forecast_attribute": T("Onderdeel van de voorspelling (leeg = de waarde zelf)", "Part of the forecast (empty = the value itself)", "Teil der Prognose (leer = der Wert selbst)"),
    "use_hpvc": T("Gebruiken", "Use", "Verwenden"), "src_hpvc_enabled_entity": T("Schakelaar van HPVC", "Switch of HPVC", "Schalter von HPVC"), "src_hpvc_limited_entity": T("Melder: HPVC begrenst nu", "Indicator: HPVC limits now", "Melder: HPVC begrenzt jetzt"),
    "use_weather_station": T("Gebruiken", "Use", "Verwenden"), "src_irradiance_sensor": T("Zonlichtsensor", "Sunlight sensor", "Sonnenlichtsensor"),
    "src_grid_power_l1_sensor": T("Fase 1", "Phase 1", "Phase 1"), "src_grid_power_l2_sensor": T("Fase 2", "Phase 2", "Phase 2"), "src_grid_power_l3_sensor": T("Fase 3", "Phase 3", "Phase 3"),
    "plan_opportunity": T("Goedkope kansen pakken", "Use cheap moments", "Günstige Momente nutzen"), "plan_opportunity_price": T("Tot hoogstens", "Up to at most", "Bis höchstens"),
    "evX_min_charge_enabled": T("Minimumlading", "Minimum charge", "Mindestladung"), "evX_min_charge_soc": T("Onder dit niveau meteen bijladen", "Charge right away below this level", "Unter diesem Stand sofort nachladen"), "evX_min_charge_hours": T("Binnen", "Within", "Innerhalb von"),
    "kick_enabled": T("Kickstart", "Kickstart", "Kickstart"), "kick_max_per_day": T("Hoogstens per dag", "At most per day", "Höchstens pro Tag"), "evX_kick_min_ev_kwh": T("Zoveel zon moet er over zijn", "This much sun must be left", "So viel Sonne muss übrig sein"),
    "seasonal_threshold": T("Volgt het seizoen", "Follows the season", "Folgt der Jahreszeit"), "advice_auto": T("Leert zelf", "Learns by itself", "Lernt selbst"),
    "chargerX_p_start": T("Beginnen vanaf", "Start from", "Beginnen ab"), "chargerX_p_hold": T("Doorladen tot", "Keep charging down to", "Weiterladen bis"), "advice_window_days": T("Leert van de laatste", "Learns from the last", "Lernt aus den letzten"),
    "advice_min_runs": T("Zoveel laadsessies nodig", "This many charging sessions needed", "So viele Ladevorgänge nötig"), "chargerX_irr_start": T("Beginnen vanaf", "Start from", "Beginnen ab"), "chargerX_irr_hold": T("Doorladen tot", "Keep charging down to", "Weiterladen bis"),
    "chargerX_t_stable": T("Zon stabiel vóór het starten", "Sun stable before the start", "Sonne stabil vor dem Start"), "chargerX_t_start": T("Wachten tot de laadpaal begint", "Wait until the charger starts", "Warten, bis die Wallbox beginnt"),
    "chargerX_t_dip": T("Zo lang mag de zon wegvallen", "The sun may drop out this long", "So lange darf die Sonne wegfallen"), "chargerX_t_stop": T("Gestopt vóór terugzetten", "Stopped before putting back", "Gestoppt vor dem Zurückstellen"),
    "chargerX_t_max": T("Langste keer achter elkaar", "Longest time in a row", "Längste Zeit am Stück"), "chargerX_cooldown": T("Wachttijd erna", "Waiting time afterwards", "Wartezeit danach"), "chargerX_max_attempts": T("Mislukte pogingen per dag", "Failed attempts per day", "Fehlversuche pro Tag"),
    "evX_ev_name": T("Naam", "Name", "Name"), "evX_colour": T("Kleur", "Colour", "Farbe"), "evX_ev_battery_kwh": T("Bruikbare accu-inhoud", "Usable battery size", "Nutzbare Akkugröße"), "evX_ev_full_soc": T("Vol bij", "Full at", "Voll bei"),
    "src_evX_ev_soc_sensor": T("Sensor", "Sensor", "Sensor"),
    "src_chargerX_ev_connected_sensor": T("Aangesloten", "Plugged in", "Angeschlossen"), "src_chargerX_ev_power_sensor": T("Laadvermogen", "Charging power", "Ladeleistung"), "src_chargerX_charger_mode_entity": T("Stand", "Mode", "Modus"),
    "src_chargerX_charger_start_stop_entity": T("Start en stop", "Start and stop", "Start und Stopp"),
    "charger1_charger_car": T("Nu aangesloten", "Plugged in now", "Jetzt angeschlossen"), "evX_car_plug_sensor": T("Eigen stekkersensor", "Own plug sensor", "Eigener Steckersensor"), "charger1_swap_time": T("Kabel omzetten uiterlijk om", "Move the cable at the latest at", "Kabel umstecken spätestens um"),
    "chargerX_charger_grid_mode_value": T("Stand voor 'nu laden'", "Mode for 'charge now'", "Modus für 'jetzt laden'"), "src_chargerX_charger_eco_value": T("Standen voor laden op zon", "Modes for charging on solar", "Modi zum Laden mit Sonne"),
    "src_chargerX_ev_disconnected_values": T("Dit betekent: geen auto", "This means: no car", "Das heißt: kein Auto"), "src_chargerX_charger_solar_switch_entity": T("Extra zonneschakelaar", "Extra solar switch", "Zusätzlicher Solarschalter"),
    "src_chargerX_ev_green_energy_sensor": T("Teller van geladen zonnestroom", "Meter of charged solar power", "Zähler für geladenen Solarstrom"), "src_chargerX_charger_resume_entity": T("Terug naar zonnestand", "Back to solar mode", "Zurück zum Solarmodus"),
    "src_chargerX_charger_current_entity": T("Laadstroom", "Charging current", "Ladestrom"),
    "evX_plan_charge_kw": T("Laadvermogen", "Charging power", "Ladeleistung"), "evX_plan_charge_kw_learn": T("Leren uit laadbeurten", "Learn from charging sessions", "Aus Ladevorgängen lernen"),
    "evX_notify_services": T("Andere meldingsdienst", "Other notification service", "Anderer Benachrichtigungsdienst"), "evX_morning_summary": T("Dagelijkse update", "Daily update", "Tägliches Update"), "evX_morning_summary_time": T("Tijdstip", "Time", "Uhrzeit"),
    "warn_goal": T("Doel niet gehaald of niet bevestigd", "Goal not reached or not confirmed", "Ziel nicht erreicht oder nicht bestätigt"), "warn_charger": T("Laadpaal start niet of geeft een storing", "Charger does not start or gives a fault", "Wallbox startet nicht oder meldet eine Störung"),
    "warn_outside": T("Auto laadt buiten het plan", "Car charges outside the plan", "Auto lädt außerhalb des Plans"), "warn_estimate": T("Auto laadt op een geschatte accustand", "Car charges on an estimated battery level", "Auto lädt mit geschätztem Ladestand"),
    "warn_again": T("EV-Control Pro stuurt weer", "EV-Control Pro steers again", "EV-Control Pro steuert wieder"),
    "evX_plug_reminder": T("Herinneren", "Remind", "Erinnern"), "evX_plug_reminder_time": T("Hoe laat", "What time", "Wann"),
    "experiment_auto_thuisbatterij": T("Uitproberen", "Try it", "Ausprobieren"), "contract_vlaanderen": T("Ik betaal het Vlaamse capaciteitstarief", "I pay the Flemish capacity tariff", "Ich zahle den flämischen Kapazitätstarif"),
}

# De keuzes van een instelling in gewone taal, waar de entiteit zelf Engelse waarden heeft.
KEUZES: dict[str, dict[str, T]] = {
    "price_source": {"Price list in sensor": T("Prijslijst in een sensor", "Price list in a sensor", "Preisliste in einem Sensor")},
    "price_resolution": {"Automatic": T("Automatisch", "Automatic", "Automatisch"), "Per quarter": T("Per kwartier", "Per quarter", "Je Viertelstunde"), "Per hour": T("Per uur", "Per hour", "Je Stunde")},
    "currency": {"Automatic": T("Automatisch", "Automatic", "Automatisch"), "EUR": T("Euro", "Euro", "Euro"), "SEK": T("Zweedse kroon", "Swedish krona", "Schwedische Krone"), "DKK": T("Deense kroon", "Danish krone", "Dänische Krone"),
                 "NOK": T("Noorse kroon", "Norwegian krone", "Norwegische Krone"), "GBP": T("Brits pond", "British pound", "Britisches Pfund"), "AUD": T("Australische dollar", "Australian dollar", "Australischer Dollar")},
    "price_country": {"Automatic": T("Automatisch", "Automatic", "Automatisch"), "Netherlands": T("Nederland", "Netherlands", "Niederlande"), "Belgium": T("België", "Belgium", "Belgien"), "Germany": T("Duitsland", "Germany", "Deutschland"),
                      "Austria": T("Oostenrijk", "Austria", "Österreich"), "France": T("Frankrijk", "France", "Frankreich"), "Sweden": T("Zweden", "Sweden", "Schweden"), "Denmark": T("Denemarken", "Denmark", "Dänemark"), "Norway": T("Noorwegen", "Norway", "Norwegen"),
                      "Finland": T("Finland", "Finland", "Finnland"), "Other": T("Ander land", "Other country", "Anderes Land")},
    "fleet_grid_mode": {"Automatic": T("Automatisch", "Automatic", "Automatisch"), "One after the other": T("Na elkaar", "One after the other", "Nacheinander"), "Together": T("Tegelijk", "Together", "Gleichzeitig")},
    "house_load_balancer": {"Yes": T("Ja", "Yes", "Ja"), "No": T("Nee", "No", "Nein"), "Don't know": T("Weet ik niet", "I don't know", "Weiß ich nicht")},
    "house_phases": {"Don't know": T("Weet ik niet", "I don't know", "Weiß ich nicht"), "1": T("1 fase", "1 phase", "1 Phase"), "3": T("3 fasen", "3 phases", "3 Phasen")},
    "charger1_charger_car": {"Automatic": T("Automatisch", "Automatic", "Automatisch")},
    "chargerX_charger_type": {"Not chosen": T("Niet gekozen", "Not chosen", "Nicht gewählt")},
}

# Van jou: hoort bij jouw huis, auto of contract. "Terug naar standaard" laat dit altijd staan.
EIGEN = ("contract_leverancier", "contract_contract_soort", "contract_vast_soort", "contract_contract_start", "contract_tarief", "contract_prijs_vast", "contract_prijs_dag", "contract_prijs_nacht", "contract_terugleverprijs_vast",
         "contract_teruglever_vast", "contract_teruglever_maandindex", "contract_teruglever_beginstand_kwh", "contract_zon_kwp", "contract_vlaanderen", "contract_capaciteitstarief", "contract_vaste_kosten_maand", "contract_prijs_basis", "contract_prijs_land",
         "home_battery_soc_sensors", "home_battery_power_sensors", "home_battery_kwh", "price_source", "price_sensor", "enabled", "shadow_mode", "use_hpvc", "evX_car_controlled", "evX_ev_name", "evX_colour", "evX_ev_battery_kwh", "evX_plan_charge_kw",
         "evX_no_soc_kwh", "evX_car_plug_sensor", "evX_notify_services", "charger1_charger_car", "chargerX_charger_type", "chargerX_charger_grid_mode_value", "chargerX_charger_max_a", "house_amps", "house_load_balancer", "house_phases", "fleet_together_kw",
         "connect_to_ems", "follow_ha_colours", "experiment_auto_thuisbatterij")
# In deze tegels staat onderaan "Terug naar standaard" als er iets afwijkt.
TERUG = ("contract", "meter", "sturen", "ev", "meld")

# Een bron is geen entiteit: {sleutel: (attribuut van de setup-sensor, naam van het veld in de installatie, soort)}. soort: sensor (een entiteit kiezen), waarden (een of meer standen), ja (aan/uit) of tekst.
BRONNEN: dict[str, tuple[str, str, str]] = {
    **{f"src_{k}": (f"hesc_{k}", k, "sensor") for k in ("grid_power_sensor", "grid_export_sensor", "pv_power_sensor", "solar_today_sensor", "solar_tomorrow_sensor", "forecast_now_sensor", "forecast_30m_sensor", "irradiance_sensor",
                                                        "hpvc_enabled_entity", "hpvc_limited_entity")},
    **{f"src_grid_power_l{i}_sensor": (f"hesc_grid_power_phase_{i}", f"grid_power_l{i}_sensor", "sensor") for i in (1, 2, 3)},
    "src_evX_ev_soc_sensor": ("hesc_ev_soc_sensor", "ev_soc_sensor", "sensor"),
    **{f"src_chargerX_{k}": (f"hesc_{k}", k, "sensor") for k in ("ev_connected_sensor", "ev_power_sensor", "charger_mode_entity", "charger_start_stop_entity", "charger_solar_switch_entity", "ev_green_energy_sensor", "charger_resume_entity",
                                                                 "charger_current_entity")},
    "src_chargerX_charger_eco_value": ("hesc_charger_eco_value", "charger_eco_value", "waarden"), "src_chargerX_ev_disconnected_values": ("hesc_ev_disconnected_values", "ev_disconnected_values", "waarden"),
    "src_no_solar": ("hesc_no_solar", "no_solar", "ja"), "src_grid_export_positive": ("hesc_grid_export_positive", "grid_export_positive", "ja"), "src_forecast_attribute": ("hesc_forecast_attribute", "forecast_attribute", "tekst"),
}


def in_taal(x: Any, lang: str) -> Any:
    """Een kopie van de gegevens met elke tekst in een taal."""
    if isinstance(x, T):
        return x[LANGS.index(lang) if lang in LANGS else 1]
    if isinstance(x, dict):
        return {k: in_taal(v, lang) for k, v in x.items()}
    if isinstance(x, (list, tuple)):
        return [in_taal(v, lang) for v in x]
    return x


def concreet(key: str) -> list[str]:
    """evX_ev_name -> ev1_ev_name, ev2_ev_name; chargerX_p_start -> charger1_p_start, charger2_p_start. Er zijn er hoogstens twee."""
    for wat in ("evX", "chargerX"):
        if wat in key:
            return [key.replace(wat, wat[:-1] + n) for n in ("1", "2")]
    return [key]


def _slug(tekst: str) -> str:
    return re.sub(r"[^a-z0-9]+", "_", tekst.lower().replace("'", "")).strip("_")


def _namen(lang: str) -> dict[str, Any]:
    return json.loads((HIER / "translations" / f"{lang}.json").read_text(encoding="utf-8")).get("entity") or {}


def entiteiten() -> dict[str, str]:
    """{sleutel: entiteit-id zoals een nieuwe installatie die krijgt} van elke instelling en knop in de indeling. Dezelfde regel als ``ids.default_id``; heet een entiteit in de dashboards nog zoals vroeger
    (``const.NAMED_AS``), dan die naam. De kaart zoekt de echte id op via window.hescHass."""
    from .const import NAMED_AS

    vast = {"connect_to_ems": "switch.hesc_v4_connect_to_ems", "experiment_auto_thuisbatterij": "switch.hesc_v4_experiment_auto_thuisbatterij"}
    en = _namen("en")
    uit: dict[str, str] = {}
    for key in dict.fromkeys(k for x in REGELS for g in x["velden"] if not g.startswith("src_") for k in concreet(g)):
        if key in vast:
            uit[key] = vast[key]
            continue
        eig = re.match(r"(ev|charger)([12])_", key)
        # ``ev_name`` en dergelijke zijn van een auto maar beginnen niet met ev1_/ev2_
        kaal = key[eig.end():] if eig else key
        dom = next((d for d in ("switch", "number", "select", "text", "button") if kaal in (en.get(d) or {})), None)
        if dom is None:
            raise KeyError(key)
        if key.startswith("contract_"):
            uit[key] = f"{dom}.hesc_{key}"
            continue
        wie = f"{eig.group(1)}{eig.group(2)}_" if eig else ""
        eid = f"{dom}.hesc_v4_{wie}{_slug(en[dom][kaal]['name'])}"
        uit[key] = NAMED_AS.get(eid, eid)
    return uit


def standaarden() -> dict[str, Any]:
    """{sleutel: standaardwaarde zoals de entiteit hem toont}. Hiermee ziet de kaart of iets nog op automatisch staat, en zet "Weer automatisch" het terug. ``evX``/``chargerX`` = per auto/laadpaal."""
    from . import plan_settings, tuning
    from .contract import const as PC
    from .contract import settings as PS

    los: dict[str, Any] = {s.key: s.default for s in plan_settings.SETTINGS}
    los.update({n.key: n.default for n in tuning.NUMBERS})
    los.update({s.key: s.default for s in tuning.SWITCHES})
    los.update({"use_weather_station": False, "pv_and_grid_from_hpvc": False})
    for d in PS.SETTING_DEFS:
        std = PC.DEFAULTS.get(d.opt)
        los[f"contract_{d.key}"] = round(std * d.scale, 6) if d.platform == "number" and isinstance(std, (int, float)) else std
    uit = {}
    for g in dict.fromkeys(k for x in REGELS for k in x["velden"] if not k.startswith("src_")):
        kaal = re.sub(r"^(evX|chargerX|charger1)_", "", g)
        if kaal in los and los[kaal] is not None:
            uit[g] = los[kaal]
    return uit


def standaarden_land() -> dict[str, dict[str, Any]]:
    """{land: {"btw": beginwaarde, "belasting": {jaar: bedrag}}}: de btw en de energiebelasting die een nieuwe installatie in dat land krijgt. "Terug naar standaard" zet die terug, niet 21 % en 0."""
    from .contract import const as PC

    return {land: {"btw": btw, "belasting": {str(j): v for j, v in PC.ENERGY_TAX.get(land, {}).items()}} for land, btw in PC.VAT_BY_COUNTRY.items()}


def afstelling() -> dict[str, Any]:
    """{sleutel: waarde} van wat de knop Afstelling terug naar standaard terugzet (``settings_backup.DEFAULTS``): de kaart vraagt eerst en laat zien wat er verandert."""
    std = standaarden()
    return {k: std[k] for k in ("chargerX_p_start", "chargerX_p_hold", "chargerX_irr_start", "chargerX_irr_hold", "chargerX_t_stable", "chargerX_t_start", "chargerX_t_dip", "chargerX_t_stop", "chargerX_t_max", "chargerX_cooldown",
                                "chargerX_max_attempts", "chargerX_ev_active_w", "advice_window_days", "advice_min_runs", "evX_plan_final_check_min")}


def oude_kaart(raw: str) -> dict[str, Any] | None:
    """De kaart met de oude tegels uit de tekst van een dashboard (een regel JSON), met de id's zoals ze in het bestand staan."""
    for regel in raw.split("\n"):
        if f'"{OUD}"' in regel:
            return json.loads(regel.strip().removeprefix("- "))
    return None


def _rijen(kaart: dict[str, Any]) -> list[dict[str, Any]]:
    return [rij for tab in kaart["tabs"] for it in tab["items"] for rij in [*(it.get("rows") or []), *((it.get("config") or {}).get("rows") or [])] if isinstance(rij, dict)]


def _velden(kaart: dict[str, Any], lang: str, ids: dict[str, str]) -> dict[str, dict[str, Any]]:
    """Per sleutel de naam, de keuzes in gewone taal, de uitleg en de voorwaarden van het contract, uit de oude rijen en de vertalingen."""
    namen, kort, keuzes = _namen(lang if lang in LANGS else "en"), in_taal(KORT, lang), in_taal(KEUZES, lang)
    op_id = {v: k for k, v in ids.items()}
    velden: dict[str, dict[str, Any]] = {}
    for key, eid in ids.items():
        gen = re.sub(r"^(ev|charger)[12]_", r"\1X_", key)
        gen = key if key in kort or key in keuzes else gen
        kaal = re.sub(r"^(ev|charger)[12]_", "", key)
        uit = (namen.get(eid.partition(".")[0]) or {}).get(kaal) or {}
        velden[key] = {"id": eid, "naam": kort.get(gen) or uit.get("name") or kaal, "labels": {**(uit.get("state") or {}), **(keuzes.get(gen) or {})}, "info": [], "hint": [], "toon": []}
    altijd: set[str] = set()
    for rij in _rijen(kaart):
        for wat in ("tot", "auto", "soort", "vl"):  # een rij over meer instellingen: ze delen de voorwaarde
            key = op_id.get(str(rij.get(wat) or ""))
            if key:
                velden[key]["toon"].append({k: rij[k] for k in ("toon", "landen") if k in rij})
        key = op_id.get(str(rij.get("entity") or ""))
        if not key:
            continue
        v = velden[key]
        v["labels"] = {**(rij.get("labels") or {}), **v["labels"]}
        for wat in ("info", "hint"):
            if rij.get(wat) and rij[wat] not in v[wat]:
                v[wat].append(rij[wat])
        for wat in ("nul", "kind", "pick"):
            if rij.get(wat) is not None:
                v.setdefault(wat, rij[wat])
        if rij.get("toon"):
            v["toon"].append({k: rij[k] for k in ("toon", "landen") if k in rij})
        elif not rij.get("type"):
            altijd.add(key)
    for key, v in velden.items():
        if key in altijd:
            v["toon"] = []
        eigen = UITLEG.get(key) or UITLEG.get(re.sub(r"^(ev|charger)[12]_", r"\1X_", key))
        if eigen:
            v["info"], v["hint"] = [in_taal(eigen, lang)], []
        for wat in ("labels", "info", "hint", "toon"):
            if not v[wat]:
                v.pop(wat)
    return velden


def bronnen(lang: str) -> dict[str, dict[str, Any]]:
    """De keuzes van de installatie (een sensor, een ja of nee) zoals de kaart ze kent."""
    kort = in_taal(KORT, lang)
    return {k: {"attr": a, "key": key, "soort": s, "naam": kort.get(g) or key, **({"per": "auto"} if "evX" in g else {"per": "paal"} if "chargerX" in g else {})} for g, (a, key, s) in BRONNEN.items() for k in concreet(g)}


def voor_controle() -> dict[str, dict[str, Any]]:
    """{taal: {sleutel: {id, naam} of {naam, bron, soort, wie}}}: wat de controle van de installatie (check.py) van elke instelling weet, net als de kaart."""
    ids, uit = entiteiten(), {}
    for lang in LANGS:
        m = {k: {"id": v["id"], "naam": v["naam"], "soort": v["id"].split(".")[0]} for k, v in _velden({"tabs": []}, lang, ids).items()}
        for k, b in bronnen(lang).items():
            w = re.match(r"src_(ev[12]|charger[12])_", k)
            m[k] = {"bron": b, "soort": "@" + b["soort"], "naam": b["naam"], "wie": w.group(1) if w else ""}
        uit[lang] = m
    return uit


def maak(kaart: dict[str, Any], lang: str = "nl") -> dict[str, Any]:
    """De kaart Instellingen in de nieuwe indeling. ``kaart``: de kaart met de oude tegels, al in de taal ``lang``."""
    ids = entiteiten()
    std = standaarden()
    cm = next((x for x in _rijen(kaart) if x.get("type") == "cm"), None)
    bron = bronnen(lang)
    return {"type": ELEMENT, "title": kaart.get("title"), "icon": kaart.get("icon"), "taal": lang, "tegels": in_taal(TEGELS, lang), "regels": in_taal(REGELS, lang), "laagnaam": in_taal(LAGEN, lang), "velden": _velden(kaart, lang, ids), "bronnen": bron,
            "std": std, "std_land": standaarden_land(), "eigen": list(EIGEN), "terug": list(TERUG), "afstelling": afstelling(), "cm": cm}


def plaats(config: dict[str, Any], raw: str, lang: str) -> bool:
    """Zet in het dashboard de nieuwe indeling op de plek van de oude tegels: de inhoud van de knop Instellingen. ``raw``: de tekst van het dashboard met de id's van een nieuwe installatie. False: er staat geen
    knop met de oude tegels in (dan verandert er niets)."""
    oud = oude_kaart(raw)
    if oud is None:
        return False
    nieuw = maak(oud, lang)
    gedaan = False

    def lopen(x: Any) -> None:
        nonlocal gedaan
        if isinstance(x, list):
            for v in x:
                lopen(v)
        elif isinstance(x, dict):
            if x.get("id") == "settings" and f'"{OUD}"' in json.dumps(x):
                sleutel = next(k for k in ("cards", "card") if k in x)
                x[sleutel] = [nieuw] if sleutel == "cards" else nieuw
                gedaan = True
                return
            for v in x.values():
                lopen(v)

    lopen(config)
    if gedaan:
        for rij in _knoppenrijen(config):
            _knoppen(rij)
    return gedaan


def _knoppenrijen(x: Any) -> list[dict[str, Any]]:
    """Elke knoppenrij in het dashboard."""
    if isinstance(x, list):
        return [r for v in x for r in _knoppenrijen(v)]
    if not isinstance(x, dict):
        return []
    eigen = [x] if x.get("type") == "custom:hesc-v4p-buttons" and isinstance(x.get("buttons"), list) else []
    return eigen + [r for v in x.values() for r in _knoppenrijen(v)]


def _knoppen(rij: dict[str, Any]) -> None:
    """Het hoofdscherm: een knop per auto, de zon en het experiment alleen als ze meedoen (``als``), en in het venster Planning de herinnering met een knop naar haar plek in de instellingen."""
    uit: list[dict[str, Any]] = []
    for b in rij["buttons"]:
        tekst = json.dumps(b.get("cards") or [])
        if b.get("stijl") == "experiment":
            b["als"] = "exp"
            b["cards"] = [*b["cards"], {"type": "custom:hesc-v4p-naar", "regel": "x1"}]
        elif "custom:hesc-solar-forecast" in tekst:
            b["als"] = "zon"
        elif b.get("id") == "plan_ev2" and not any(x.get("id") == "plan_ev1" for x in rij["buttons"]):  # in dit venster heet de eerste auto "ev2"
            for kaart in b["cards"]:
                if isinstance(kaart.get("cards"), list):
                    kaart["cards"] = [k for k in kaart["cards"] if k.get("type") != "custom:hesc-v4p-fields"] + [{"type": "custom:hesc-v4p-naar", "car": "ev1"}]
            uit.append(b)
            tweede = json.loads(json.dumps(b).replace("{ev1c}", "{ev2c}").replace("{ev1}", "{ev2}"))
            uit.append({**tweede, "id": "plan_ev1", "als": "auto2", "cards": [_tweede(k) for k in tweede["cards"]]})
            continue
        uit.append(b)
    rij["buttons"] = uit


def _tweede(kaart: dict[str, Any]) -> dict[str, Any]:
    """Een kaart van het venster Planning voor de tweede auto."""
    k = {**kaart, **({"cards": [_tweede(x) for x in kaart["cards"]]} if "cards" in kaart else {})}
    return {**k, **({"ev": "ev1"} if "ev" in k else {}), **({"car": "ev2"} if "car" in k else {})}
