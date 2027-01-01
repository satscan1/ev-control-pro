# 01 · Installatie

*[Terug naar de README](../README.nl.md) · English: [01-installation.md](01-installation.md) · Deutsch: [01-installation.de.md](01-installation.de.md)*

## Wat je nodig hebt

| | Wat |
|---|---|
| Home Assistant | 2026.10.1 of nieuwer |
| Laadpaal | Een laadpaal die al in Home Assistant staat: Wallbox, Peblar, Alfen, go-e, Wattpilot, SMA, evcc, Ohme, Zappi of Easee. Een ander merk stel je zelf in. |
| Auto | Eén of twee. Geeft je auto zijn accustand niet door, dan vul je hem zelf in. |
| Zonnepanelen | Mag, hoeft niet |
| Thuisbatterij | Mag, hoeft niet |

## Installeren

1. Vanaf Home Assistant 2026.11: **Instellingen → Marketplace**, zoek op **EV-Control Pro** en installeer hem. (Niet gevonden? **Add from link** → `satscan1/ev-control-pro`.) Herstart Home Assistant.
2. *Instellingen → Apparaten & diensten → Integratie toevoegen → EV-Control Pro*.
3. Eén vraag: **EV-Control Pro installeren?** Heb je HESC v3, dan kun je ook de instellingen van v3 overnemen.
4. In de zijbalk verschijnt **EV-Control Pro**. Daar begint de eerste start.

EV-Control Pro staat na het installeren in **schaduwmodus**: hij rekent en laat zien wat hij zou doen, maar schakelt niets. Pas na de eerste start kun je de schaduwmodus uitzetten.

## De eerste start

De eerste start vraagt eerst een paar dingen en daarna alleen wat EV-Control Pro zelf niet vond.

1. **Hoe laad je thuis?** Eén auto · twee auto's op één laadpaal · twee auto's met elk een eigen laadpaal.
2. **Je huis.** Aansluiting (1 of 3 fasen, ampère), loadbalancer, zonnepanelen, dynamische prijzen, en de bevestiging dat je installatie het laden aankan.
3. **Laadpaal.** Kies het merk. Heb je twee laadpalen van hetzelfde merk, dan kies je welke welke is.
4. **Auto.** Naam, kleur en accucapaciteit (die laatste alleen als de auto hem niet zelf meldt).
5. **Wat EV-Control Pro niet vond.** Bijvoorbeeld de accustand-sensor of de prijzen.

Bij een Wallbox met één auto zijn dat ongeveer 9 tikken.

## Wat EV-Control Pro zelf vindt en wat je zelf invult

| Onderdeel | Plug-and-play | Zelf invullen |
|---|---|---|
| Laadpaal | Wallbox, Peblar, Alfen, go-e, Wattpilot, SMA, evcc, Ohme | Zappi en Easee vragen iets meer; *Anders* helemaal zelf |
| Zonnestroom, slimme meter | meestal gevonden; EV-Control Pro doet een **voorstel** | als het voorstel niet klopt |
| Zonverwachting | Solcast en andere verwachtingen worden gevonden | — |
| Prijzen | Grid Clock, EnergyZero/ANWB, EasyEnergy, Tibber, Nord Pool, EPEX Spot, ENTSO-e, Energi Data Service, Octopus Energy, Amber, Zonneplan, PVPC, OMIE | *Prijslijst in een sensor*: kies de sensor |
| Accucapaciteit | als de auto hem meldt | anders typ je hem in |
| Thuisbatterij | EV-Control Pro doet een voorstel | altijd zelf kiezen (per batterij, of één totaal-sensor) |
| Weerstation | — | zelf aanzetten en de sensor kiezen |

Bij elke instelling staat een kleine **(i)** met één of twee zinnen uitleg.

## Eén of twee auto's, één of twee laadpalen

- **Eén auto, één laadpaal.** De gewone situatie.
- **Twee auto's, één laadpaal.** EV-Control Pro plant beide auto's: de eerste vóór het tijdstip waarop je de kabel omzet, de andere erna. Het overzicht zegt wanneer je wisselt; een herinnering op je telefoon kan (*Instellingen › Auto en laadpaal › Kabel omzetten uiterlijk om*).
- **Twee auto's, twee laadpalen.** Elke auto heeft zijn eigen laadpaal; zelfde merk of verschillend.

Een auto of laadpaal erbij of eraf: zie [04 · Onderhoud en bijwerken](04-maintenance.nl.md).

Verder: [02 · Het scherm](02-screen.nl.md)
