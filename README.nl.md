<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/images/hesc-v4-logo.png" width="160" alt="EV-Control Pro"></p>

<p align="center"><a href="https://github.com/satscan1/ev-control-pro/releases"><img src="https://img.shields.io/github/v/release/satscan1/ev-control-pro?include_prereleases" alt="Release"></a> <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=satscan1&repository=ev-control-pro&category=integration"><img src="https://img.shields.io/badge/Marketplace-Default-41BDF5.svg" alt="Marketplace"></a> <a href="https://github.com/satscan1/ev-control-pro"><img src="https://img.shields.io/github/stars/satscan1/ev-control-pro?style=flat&logo=github" alt="Stars"></a> <a href="https://ko-fi.com/satscan"><img src="https://img.shields.io/badge/Ko--fi-satscan-FF5E5B?logo=kofi&logoColor=white" alt="Support me on Ko-fi"></a></p>

<p align="center"><a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=satscan1&repository=ev-control-pro&category=integration"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open EV-Control Pro in de Marketplace"></a></p>

# EV-Control Pro — Smart EV Charging Management

*Stel je laadplanning in. Thuiskomen, aansluiten en EV-Control Pro doet de rest.*

*English: [README.md](README.md) · Deutsch: [README.de.md](README.de.md)*

EV-Control Pro laadt je elektrische auto zoveel mogelijk met je eigen zonnestroom, en van het net op de
goedkoopste momenten als de zon niet genoeg is. EV-Control Pro is de opvolger van HESC: eenvoudiger in
te stellen, met een eigen paneel in Home Assistant en met **twee auto's en twee laadpalen**.

✨ **[Wat maakt EV-Control Pro zo bijzonder?](docs/why-ev-control-pro.nl.md)** Lees de zes kenmerken →

<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/images/infographic-nl.png" width="100%" alt="EV-Control Pro in één oogopslag"></p>

> 🎆 **Gelukkig nieuwjaar!** · **Nieuw in 5.2.2 "Backbone": op tijd en geladen.** Met "Aansluiten op EMS" aan deelt EV-Control Pro per auto hoe vol hij is, wat hij deed en wat hij gaat doen. De grafiek is rustiger en het dashboard opent meteen donkerblauw. Alles wat nieuw is, staat in de [CHANGELOG](CHANGELOG.md).

Het paneel volgt de taal van je Home Assistant-profiel: Nederlands, Duits, en Engels voor alle andere talen.

<p align="center"><img src="docs/images/v4/nl/nl-01-overzicht-uitleg.png" width="95%" alt="EV-Control Pro: het hoofdscherm met nummers"></p>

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

## Inhoud

1. [Installeren](#1-installeren)
2. [De eerste start](#2-de-eerste-start)
3. [Wat EV-Control Pro zelf vindt en wat je zelf invult](#3-wat-ev-control-pro-zelf-vindt-en-wat-je-zelf-invult)
4. [Eén of twee auto's, één of twee laadpalen](#4-eén-of-twee-autos-één-of-twee-laadpalen)
5. [Het paneel](#5-het-paneel)
6. [Planning](#6-planning)
7. [Instellingen](#7-instellingen)
8. [EV-Control Pro aan, uit en schaduw](#8-ev-control-pro-aan-uit-en-schaduw)
9. [Kosten, zonverwachting en rapport](#9-kosten-zonverwachting-en-rapport)
10. [Laadpaalsturing, energiecontract en EMS](#10-laadpaalsturing-energiecontract-en-ems)
11. [Wat nog niet klaar is](#wat-nog-niet-klaar-is)
12. [Problemen oplossen](docs/05-troubleshooting.nl.md)

## 1. Installeren

1. Vanaf Home Assistant 2026.11: **Instellingen → Marketplace**, zoek op **EV-Control Pro** en installeer hem. (Niet gevonden? **Add from link** → `satscan1/ev-control-pro`.) Herstart Home Assistant.
2. *Instellingen → Apparaten & diensten → Integratie toevoegen → EV-Control Pro*.
3. Eén vraag: **EV-Control Pro installeren?** Heb je HESC v3, dan kun je ook de instellingen van v3 overnemen.
4. In de zijbalk verschijnt **EV-Control Pro**. Daar begint de eerste start.

EV-Control Pro staat na het installeren in **schaduwmodus**: hij rekent en laat zien wat hij zou doen, maar
schakelt niets. Pas na de eerste start kun je de schaduwmodus uitzetten.

## 2. De eerste start

De eerste start vraagt eerst een paar dingen en daarna alleen wat EV-Control Pro zelf niet vond.

1. **Hoe laad je thuis?** Eén auto · twee auto's op één laadpaal · twee auto's met elk een eigen laadpaal.
2. **Je huis.** Aansluiting (1 of 3 fasen, ampère), loadbalancer, zonnepanelen, dynamische prijzen, en
   de bevestiging dat je installatie het laden aankan.
3. **Laadpaal.** Kies het merk. Heb je twee laadpalen van hetzelfde merk, dan kies je welke welke is.
4. **Auto.** Naam, kleur en accucapaciteit (die laatste alleen als de auto hem niet zelf meldt).
5. **Wat EV-Control Pro niet vond.** Bijvoorbeeld de accustand-sensor of de prijzen.

Bij een Wallbox met één auto zijn dat ongeveer 9 tikken.

## 3. Wat EV-Control Pro zelf vindt en wat je zelf invult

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

## 4. Eén of twee auto's, één of twee laadpalen

- **Eén auto, één laadpaal.** De gewone situatie.
- **Twee auto's, één laadpaal.** EV-Control Pro plant beide auto's: de eerste vóór het tijdstip waarop je de kabel
  omzet, de andere erna. Het overzicht zegt wanneer je wisselt; een herinnering op je telefoon kan
  (*Instellingen › Auto en laadpaal › Kabel omzetten uiterlijk om*).
- **Twee auto's, twee laadpalen.** Elke auto heeft zijn eigen laadpaal; zelfde merk of verschillend.

Toevoegen en verwijderen doe je bij *Instellingen › Auto en laadpaal › Auto's en laadpalen toevoegen of weghalen*:
- **+ Auto toevoegen** — een tweede auto, op dezelfde laadpaal of met een eigen.
- **+ Laadpaal toevoegen** — als twee auto's één laadpaal delen, krijgt auto 2 een eigen laadpaal.
- **Verwijderen** — alleen auto 2 en laadpaal 2. EV-Control Pro laat eerst zien wat er weggaat en vraagt om
  bevestiging. Laadkosten en geschiedenis worden niet gewist maar bewaard.

## 5. Het paneel

Bovenaan een rij knoppen: **Sturen**, **Aansluiten op EMS**, de planning per auto, **Kosten**,
**Zonverwachting**, **Instellingen**, **Rapport**, **Uitleg**, **Iets melden** en **Discord**. Elke knop opent een venster op het hoofdscherm.

**Vandaag en morgen** — links een korte brief per auto (wanneer hij laadt, van zon of net, tot welk
% en wat het kost), rechts de grafiek met zonverwachting, prijs en de laadmomenten per auto.
**Komende week** — per auto de komende zeven dagen; tik een auto of dag aan om de planning te openen.

![Overzicht](docs/images/v4/nl/01-overzicht.png)

## 6. Planning

![Planning van de blauwe auto](docs/images/v4/nl/02-planning-auto-1.png)
![Planning van de rode auto](docs/images/v4/nl/02-planning-auto-2.png)

- **Ritme** — een standaard klaar-tijd en accu-%, per weekdag aan of uit, of met een eigen tijd of %.
- **Alleen deze keer** — de eerstvolgende keer overslaan, of een andere tijd of %.
- **Kalender** — losse dagen uit of extra, en vakantie (sleep van de eerste naar de laatste dag). Dubbeltik op een dag om een extra dag een eigen tijd of accu-% te geven. Op de telefoon: **+ Vakantie**, daarna de eerste en de laatste dag tikken.
- **Nu laden tot** — kies een percentage en laad meteen, los van zon en prijs.
- **Accustand nu** — vul de stand zelf in als de auto hem niet kan doorgeven.
- **Herinnering: auto aansluiten** — een herinnering als de auto 's avonds niet aan de laadpaal hangt.

**Nu laden is beveiligd.** De pijltjes kiezen alleen het doel. EV-Control Pro laadt pas van het net als je op
**Nu laden tot** tikt en het bevestigt met **Start**. Stoppen kan altijd.

## 7. Instellingen

Negen tegels; tik op een tegel om hem te openen:

- **Auto en laadpaal** — naam en kleur, accu-inhoud, accustand, type laadpaal en zijn sensoren. Hier voeg je ook een auto of laadpaal toe of haal je hem weg.
- **Laden** — EV-Control Pro aan of uit, Sturen of Schaduw, per auto of EV-Control Pro hem stuurt, laden op zon, goedkope kansen, minimumlading en thuisbatterij en auto (kickstart).
- **Contract en prijzen** — leverancier, soort contract, teruglevering, prijsbron, btw en energiebelasting.
- **Meter en zon** — slimme meter, zonnepanelen, zonvoorspelling, HPVC en je eigen weerstation.
- **Huisaansluiting** — hoofdzekering, load balancer en hoeveel de laadpaal hoogstens mag vragen.
- **Thuisbatterij** — accustand, vermogen en grootte.
- **Meldingen** — welke telefoons, herinneringen, de dagelijkse update en waarschuwingen per soort.
- **Systeem** — Aansluiten op EMS, back-up, de eerste start opnieuw doorlopen en de kleuren.
- **Experimenten** — nieuwe functies om te proberen, standaard uit.

**Zoeken** bovenaan vindt een instelling op naam of op een ander woord ervoor. **Controleer mijn installatie** toont per onderdeel wat EV-Control Pro nu leest, met een knop **Oplossen** als er iets ontbreekt. Wat je zelden nodig hebt, staat achter *Meer*. Een wijziging wordt meteen bewaard en kun je ongedaan maken.

**Sensoren kiezen.** Tik op een sensorvak: je krijgt een korte lijst, met bovenaan wat nu gekozen is en
het **voorstel** van EV-Control Pro. Na OK slaat EV-Control Pro het meteen op. De standen van je laadpaal voor *laden op zon* en *geen auto* vink je aan.

![Instellingen als tegels](docs/images/v4/nl/16-instellingen.png)

## 8. EV-Control Pro aan, uit en schaduw

| Schakelaar | Wat het doet |
|---|---|
| **EV-Control Pro aan of uit** (*Instellingen › Laden*) | Hoofdschakelaar. Uit = EV-Control Pro doet niets. |
| **Sturen of Schaduw** (*Instellingen › Laden* en de schakelaar *Sturen* bovenaan) | Schaduw = EV-Control Pro rekent en laat zien wat hij zou doen, maar stuurt niets. |
| **Deze auto sturen** (*Instellingen › Laden*, per auto) | Uit = EV-Control Pro plant nog voor die auto, maar stuurt die auto en zijn eigen laadpaal niet. Een andere auto gaat gewoon door. |

## 9. Kosten, zonverwachting en rapport

- **Kosten** — wat het laden kostte, per dag, week, maand, kwartaal en jaar, van zon en van het net; bij twee auto's per auto. De maand staat als kalender. De waarde van de zon is de terugleverprijs uit je energiecontract. Laden buiten het plan telt ook mee. **Exporteren naar spreadsheet (CSV)** downloadt de periode die je ziet.
- **Zonverwachting** — zon verwacht tegen werkelijk, en wanneer de auto met zonne-energie kan laden.
- **Rapport** — eerst je auto: hoe hij er nu voor staat, het laadplan, de laadbeurten, de kosten per dag en de laadpaal. Daarna hoe het laden op zon ging, per dag, met advies.
- **Iets melden** — een bug, een wens of een nieuw apparaat. Je ziet vooraf wat er meegaat en je verstuurt het zelf.
- **Back-up bewaren of delen** (*Instellingen › Systeem*) — volledig (in `/config/hesc_backup/`), anoniem om te delen, of kort voor een bugmelding.

![Kosten](docs/images/v4/nl/15-kosten.png)
![Zonverwachting](docs/images/v4/nl/04-zonverwachting.png)
![Rapport](docs/images/v4/nl/13-rapport.png)

## 10. Laadpaalsturing, energiecontract en EMS

**Laadpaalsturing.** Met een start/stop-schakelaar en een zonnestand schakelt EV-Control Pro beide in een vaste volgorde: eerst de zonnestand, dan starten; zonnestand uit, dan pauzeren. Netladen gebeurt met de zonnestand uit, 's nachts op volle stroom. Laadt EV-Control Pro niet, dan staat de paal op pauze. Met de hand aanzetten wordt gerespecteerd tot de auto loskomt of het volgende geplande kwartier. Lukt pauzeren of hervatten niet, dan probeert EV-Control Pro opnieuw en meldt het op je telefoon.

**Laden op zon** geeft EV-Control Pro bij zo'n paal zelf vrij; de Kickstart-schakelaar is daarvoor niet nodig. Met de schakelaar *Laden op zon* (standaard aan) zet je dit uit; het plan rekent dan geen zon mee. Met thuisbatterij: als er vandaag meer zon overblijft dan de thuisbatterij nog nodig heeft en de verwachting van nu de startdrempel haalt (*Instellingen › Laden › Startdrempels voor zon*); hoogstens zoveel vrijgaven per dag als je instelt bij *Thuisbatterij en auto (kickstart)* (standaard 1). Zonder thuisbatterij (geen sensoren en geen grootte ingevuld): zodra die verwachting de startdrempel haalt, zonder maximum per dag. Tussen twee vrijgaven zit altijd 30 minuten. Zonder zonverwachting (alle velden voor de verwachting leeg) en zonder thuisbatterij gaat EV-Control Pro uit van het gemeten zonnevermogen, of van de instraling van je weerstation. Met thuisbatterij is de zonverwachting van vandaag nodig. Koos je een verwachting voor vandaag, kies dan ook *Verwacht vermogen nu* (*Instellingen › Meter en zon*).

**Energiecontract** (*Instellingen › Contract en prijzen*): dynamisch of vast, leveranciersprofielen en terugleverregels. Planning en kosten rekenen met wat je echt betaalt. Met Batterijplan Pro en bij beide de EMS-koppeling aan vul en wijzig je het contract alleen in Batterijplan Pro; EV-Control Pro laat het zien.

**Aansluiten op EMS** (standaard uit) deelt met andere SatScan-apps per auto de laadstatus, of hij is aangesloten, de afgelopen 24 uur, het laadplan en de komende week, en ook de nog benodigde energie, waarde van nu laden, prijs per dag, prijsverwachting, open meldingen, de controle van je installatie en het rapport. Dat werkt rechtstreeks tussen de apps; een extra app is niet nodig. De schakelaar staat in de knoppenrij naast *Sturen*. De stip toont of het delen werkt (grijs uit, groen alles in orde, oranje iets geblokkeerd of geen andere SatScan-app gevonden, rood niets gedeeld); houd de muis op de schakelaar of tik op de stip voor de uitleg. Uitzetten vraagt om bevestiging.

![Aansluiten op EMS](docs/images/v4/nl/17-ems-koppeling.png)

## Wat nog niet klaar is

- In het Engels en Duits kunnen nog teksten bijgeschaafd worden; namen van je eigen apparaten komen uit Home Assistant.

Schermafbeeldingen: proefbord met demo-gegevens (verzonnen auto's, prijzen en laadgeschiedenis). Ook in het
[Engels](docs/images/v4/en/) en [Duits](docs/images/v4/de/).

## Vragen en problemen

Zie je iets vreemds? Kijk eerst bij [Problemen oplossen](docs/05-troubleshooting.nl.md). 

Maak een melding aan op [GitHub Issues](https://github.com/satscan1/ev-control-pro/issues), of vraag het op [Discord](https://discord.gg/eASY4eu7rF). In het dashboard brengen de knop **Iets melden** (bug, wens of nieuw apparaat) en de knop **Discord** ernaast je daarheen.

## Steun dit project

Vind je EV-Control Pro handig? Geef het een ⭐ op GitHub, dan vinden anderen het ook.

Wil je iets meer doen? Steun me via [Ko-fi](https://ko-fi.com/satscan).

## Licentie

[GPL-3.0](LICENSE)
