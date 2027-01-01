<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/images/logo.png" width="200" alt="EV-Control Pro"></p>

<p align="center"><a href="https://github.com/satscan1/ev-control-pro/releases"><img src="https://img.shields.io/github/v/release/satscan1/ev-control-pro" alt="Release"></a> <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=satscan1&repository=ev-control-pro&category=integration"><img src="https://img.shields.io/badge/Marketplace-Default-41BDF5.svg" alt="Marketplace"></a> <a href="https://github.com/satscan1/ev-control-pro"><img src="https://img.shields.io/github/stars/satscan1/ev-control-pro?style=flat&logo=github" alt="Stars"></a> <a href="https://ko-fi.com/satscan"><img src="https://img.shields.io/badge/Ko--fi-satscan-FF5E5B?logo=kofi&logoColor=white" alt="Support me on Ko-fi"></a></p>

# EV-Control Pro

*Smart EV Charging Management. Stel je laadplanning in. Thuiskomen, aansluiten en EV-Control Pro doet de rest.*

*English: [README.md](README.md) · Deutsch: [README.de.md](README.de.md)*

*Versie 5.2.2*

EV-Control Pro laadt je elektrische auto zoveel mogelijk met je eigen zonnestroom, en van het net op de goedkoopste momenten als de zon niet genoeg is. EV-Control Pro is de opvolger van HESC: eenvoudiger in te stellen, met een eigen paneel in Home Assistant en met **twee auto's en twee laadpalen**.

✨ **[Wat maakt EV-Control Pro zo bijzonder?](docs/why-ev-control-pro.nl.md)** Lees de zes kenmerken →

<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/images/infographic-nl.webp" width="95%" alt="EV-Control Pro in één oogopslag"></p>

## Wat EV-Control Pro doet

- **Op tijd klaar.** Jij kiest hoe laat en hoe vol; EV-Control Pro zorgt dat de auto het haalt.
- **Zo goedkoop mogelijk.** Eerst je eigen zon, daarna de goedkoopste kwartieren van het net.
- **Eén of twee auto's.** Met één of twee laadpalen, ook van verschillende merken.
- **Eén keer instellen.** Je stelt je week in; een andere tijd, een vrije dag of vakantie kan altijd.
- **Controleert de laadpaal.** Lukt een opdracht niet, dan probeert het opnieuw en krijg je bericht.
- **Eerlijke kosten.** Wat het laden kostte, van zon en van het net, per auto en per periode.
- **Werkt samen.** Met "Aansluiten op EMS" deelt het zijn gegevens met je andere SatScan-apps.
- **Drie talen.** Nederlands, Engels en Duits.

## Wat je ziet

<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/images/overview-numbered-nl.webp" width="95%" alt="EV-Control Pro: het hoofdscherm met nummers"></p>

De bedragen op de plaat zijn voorbeeldcijfers.

1. **Sturen**: EV-Control Pro stuurt de laadpaal aan, of kijkt alleen mee.
2. **Aansluiten op EMS**: koppeling met je andere apps.
3. **Knoppen**: per auto de planning, Kosten, Zonverwachting, Instellingen, Rapport, Uitleg, Iets melden en Discord.
4. **Per auto**: wanneer hij laadt, van hoeveel naar hoeveel procent, wat het kost en of hij is aangesloten.
5. **Prijs van nu**: de prijs van dit kwartier of uur, alles inbegrepen, met daaronder wat het geplande laden gemiddeld per kWh kost.
6. **Verwachte laadkosten samen**: wat het geplande laden kost, met daaronder het bedrag per auto.
7. **Accu nu → doel**: laadniveau van elke auto nu en waar hij naartoe gaat.
8. **Grafiek**: stroomprijs, accu van elke auto en de zonverwachting, van nu tot morgen.
9. **Balken onder de grafiek**: per kwartier wanneer elke auto laadt.
10. **Komende week**: per auto de vertrektijd en het gewenste laadniveau per dag.

Ontbreekt er iets? Dan staat er boven de grafiek een regel met wat het is. Tik erop om het op te lossen.

Staat het experiment **Auto uit thuisbatterij** aan, dan is er rechtsboven een extra knop: wat Batterijplan Pro vannacht voor de auto uit de thuisbatterij vrijgeeft, en wanneer de auto daaruit laadt. Standaard uit; aanzetten bij *Instellingen › Experimenten*.

De uitleg per scherm staat in [02 · Het scherm](docs/02-screen.nl.md).

**Andere schermen**

Planning, Kosten, Zonverwachting, Instellingen en Rapport, met voorbeeldcijfers en verzonnen auto's.

<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/screenshots/nl/02-planning-car-1.webp" width="48%" alt="Planning van de blauwe auto"> <img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/screenshots/nl/04-costs.webp" width="48%" alt="Kosten"> <img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/screenshots/nl/05-solar-forecast.webp" width="48%" alt="Zonverwachting"> <img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/screenshots/nl/06-settings.webp" width="48%" alt="Instellingen"> <img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/screenshots/nl/07-report.webp" width="48%" alt="Rapport"></p>

## Nieuw in 5.2.2

🎆 **Gelukkig nieuwjaar!** Versie 5.2.2 heet "Backbone": op tijd en geladen.

- **Meer gedeeld per auto.** Met "Aansluiten op EMS" aan deelt EV-Control Pro per auto hoe vol hij is, wat hij deed en wat hij gaat doen.
- **Een rustigere grafiek.** De balken tonen alleen nog wanneer elke auto laadt.
- **Meteen donkerblauw.** Het dashboard opent zonder eerst een zwart moment.

Alle wijzigingen staan in de [CHANGELOG](CHANGELOG.md) en de [release notes van 5.2.2](docs/release-notes-5.2.2.md) (Engels).

## Wat je nodig hebt

| | Wat |
|---|---|
| Home Assistant | 2026.10.1 of nieuwer |
| Laadpaal | Een laadpaal die al in Home Assistant staat: Wallbox, Peblar, Alfen, go-e, Wattpilot, SMA, evcc, Ohme, Zappi of Easee. Een ander merk stel je zelf in. |
| Auto | Eén of twee. Geeft je auto zijn accustand niet door, dan vul je hem zelf in. |
| Zonnepanelen | Mag, hoeft niet |
| Thuisbatterij | Mag, hoeft niet |

## Installeren

<p align="center"><a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=satscan1&repository=ev-control-pro&category=integration"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open EV-Control Pro in de Marketplace"></a></p>

1. Vanaf Home Assistant 2026.11: **Instellingen → Marketplace**, zoek op **EV-Control Pro** en installeer hem. (Niet gevonden? **Add from link** → `satscan1/ev-control-pro`.) Herstart Home Assistant.
2. *Instellingen → Apparaten & diensten → Integratie toevoegen → EV-Control Pro*.
3. Eén vraag: **EV-Control Pro installeren?** Heb je HESC v3, dan kun je ook de instellingen van v3 overnemen.
4. In de zijbalk verschijnt **EV-Control Pro**. Daar begint de eerste start.

EV-Control Pro staat na het installeren in **schaduwmodus**: hij rekent en laat zien wat hij zou doen, maar schakelt niets. Pas na de eerste start kun je de schaduwmodus uitzetten.

Meer uitleg, ook over de eerste start: [01 · Installatie](docs/01-installation.nl.md).

## Documentatie

| | |
|---|---|
| [Wat maakt EV-Control Pro zo bijzonder?](docs/why-ev-control-pro.nl.md) | De zes kenmerken |
| [01 · Installatie](docs/01-installation.nl.md) | Wat je nodig hebt, installeren en de eerste start |
| [02 · Het scherm](docs/02-screen.nl.md) | Wat elk scherm laat zien en wat je doet |
| [03 · Hoe het werkt](docs/03-how-it-works.nl.md) | Hoe het plan kiest: zon, prijzen, thuisbatterij en laadpaal |
| [04 · Onderhoud en bijwerken](docs/04-maintenance.nl.md) | Bijwerken, een auto of laadpaal erbij of eraf, back-up |
| [05 · Problemen oplossen](docs/05-troubleshooting.nl.md) | Als er iets niet werkt of niet klopt |
| [06 · Veelgestelde vragen](docs/06-faq.nl.md) | Korte antwoorden en veelvoorkomende situaties |

## Vragen en problemen

Zie je iets vreemds? Kijk eerst bij [Problemen oplossen](docs/05-troubleshooting.nl.md).

Maak een melding aan op [GitHub Issues](https://github.com/satscan1/ev-control-pro/issues), of vraag het op [Discord](https://discord.gg/eASY4eu7rF). In het dashboard brengen de knop **Iets melden** (bug, wens of nieuw apparaat) en de knop **Discord** ernaast je daarheen.

## Steun dit project

Vind je EV-Control Pro handig? Geef het een ⭐ op GitHub, dan vinden anderen het ook.

Wil je iets meer doen? Steun me via [Ko-fi](https://ko-fi.com/satscan).

## Licentie

Code: [GPL-3.0](LICENSE). Logo en plaatjes: zie [LICENSE-ICONS.md](LICENSE-ICONS.md).
