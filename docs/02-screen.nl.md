# 02 · Het scherm

*[Terug naar de README](../README.nl.md) · English: [02-screen.md](02-screen.md) · Deutsch: [02-screen.de.md](02-screen.de.md)*

De bedragen op de plaat zijn voorbeeldcijfers.

Het paneel volgt de taal van je Home Assistant-profiel: Nederlands, Duits, en Engels voor alle andere talen. Namen van je eigen apparaten komen uit Home Assistant.

## Hoofdscherm

<p align="center"><img src="images/overview-numbered-nl.webp" width="95%" alt="EV-Control Pro: het hoofdscherm met nummers"></p>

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

Bovenaan een rij knoppen: **Sturen**, **Aansluiten op EMS**, de planning per auto, **Kosten**, **Zonverwachting**, **Instellingen**, **Rapport**, **Uitleg**, **Iets melden** en **Discord**. Elke knop opent een venster op het hoofdscherm.

**Vandaag en morgen** — links een korte brief per auto (wanneer hij laadt, van zon of net, tot welk % en wat het kost), rechts de grafiek met zonverwachting, prijs en de laadmomenten per auto. **Komende week** — per auto de komende zeven dagen; tik een auto of dag aan om de planning te openen.

<p align="center"><img src="screenshots/nl/01-overview.webp" width="95%" alt="Overzicht"></p>

## Planning

<p align="center"><img src="screenshots/nl/02-planning-car-1.webp" width="95%" alt="Planning van de blauwe auto"></p>

<p align="center"><img src="screenshots/nl/03-planning-car-2.webp" width="95%" alt="Planning van de rode auto"></p>

- **Ritme** — een standaard klaar-tijd en accu-%, per weekdag aan of uit, of met een eigen tijd of %.
- **Alleen deze keer** — de eerstvolgende keer overslaan, of een andere tijd of %.
- **Kalender** — losse dagen uit of extra, en vakantie (sleep van de eerste naar de laatste dag). Dubbeltik op een dag om een extra dag een eigen tijd of accu-% te geven. Op de telefoon: **+ Vakantie**, daarna de eerste en de laatste dag tikken.
- **Nu laden tot** — kies een percentage en laad meteen, los van zon en prijs.
- **Accustand nu** — vul de stand zelf in als de auto hem niet kan doorgeven.
- **Herinnering: auto aansluiten** — een herinnering als de auto 's avonds niet aan de laadpaal hangt.

**Nu laden is beveiligd.** De pijltjes kiezen alleen het doel. EV-Control Pro laadt pas van het net als je op **Nu laden tot** tikt en het bevestigt met **Start**. Stoppen kan altijd.

**Voorbeeld.** Je werkt maandag tot en met vrijdag en vertrekt om 07:30. Zet in het ritme die vijf dagen aan, met 07:30 en 80%. Zaterdag ga je op reis: tik in de kalender twee keer snel op zaterdag en kies 09:00 en 100%.

## Nu laden

Heb je de auto snel nodig? Tik op de naam van je auto. Kies bij **Nu laden tot** een percentage en tik op de knop. De auto laadt meteen, los van zon en prijs. Bij dat percentage stopt hij. Daarna gaat je ritme gewoon verder.

Toch niet nodig? Tik op **✕ terug naar ritme**.

**Voorbeeld.** Je staat op 35% en moet over twee uur weg. Je kiest 60% en tikt op **Nu laden tot**. De auto begint direct.

**Je kunt de laadpaal ook zelf aanzetten**, met zijn schakelaar in Home Assistant of in zijn eigen app. EV-Control Pro laat hem dan met rust: tot het volgende geplande kwartier begint, tot je hem weer uitzet of tot je de stekker eruit haalt. De auto laadt dan meestal van het net, wat de prijs ook is. Met **Nu laden tot** stopt hij bij het percentage dat je kiest.

**Kom je vaak met een bijna lege accu thuis?** Zet dan **Instellingen › Laden › Minimumlading** aan. Standaard krijgt de auto dan binnen 3 uur minstens 20%, in de goedkoopste kwartieren van die 3 uur. Zijn er geen prijzen bekend, dan laadt hij meteen.

## Kosten

<p align="center"><img src="screenshots/nl/04-costs.webp" width="95%" alt="Kosten"></p>

**Je ziet:** wat het laden kostte, per dag, week, maand, kwartaal en jaar, van zon en van het net; bij twee auto's per auto. De maand staat als kalender. De waarde van de zon is de terugleverprijs uit je energiecontract. Laden buiten het plan telt ook mee. **Exporteren naar spreadsheet (CSV)** downloadt de periode die je ziet.

**Je doet:** kies een periode bovenaan. Klopt een bedrag niet, kijk dan bij **Instellingen › Contract en prijzen**.

## Zonverwachting

<p align="center"><img src="screenshots/nl/05-solar-forecast.webp" width="95%" alt="Zonverwachting"></p>

**Je ziet:** zon verwacht tegen werkelijk, en wanneer de auto met zonne-energie kan laden.

**Je doet:** kijk wanneer de auto op zon kan laden. Je hoeft niets in te stellen.

## Instellingen

<p align="center"><img src="screenshots/nl/06-settings.webp" width="95%" alt="Instellingen als tegels"></p>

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

**Sensoren kiezen.** Tik op een sensorvak: je krijgt een korte lijst, met bovenaan wat nu gekozen is en het **voorstel** van EV-Control Pro. Na OK slaat EV-Control Pro het meteen op. De standen van je laadpaal voor *laden op zon* en *geen auto* vink je aan.

## Rapport

<p align="center"><img src="screenshots/nl/07-report.webp" width="95%" alt="Rapport"></p>

**Je ziet:** eerst je auto: hoe hij er nu voor staat, het laadplan, de laadbeurten, de kosten per dag en de laadpaal. Daarna hoe het laden op zon ging, per dag, met advies.

**Je doet:** lees waarom de auto wel of niet laadt, en volg het advies als je dat wilt.

## Iets melden

Voor een bug, een wens of een nieuw apparaat. Je ziet vooraf wat er meegaat en je verstuurt het zelf.

## Aansluiten op EMS

<p align="center"><img src="screenshots/nl/08-connect-to-ems.webp" width="50%" alt="Aansluiten op EMS"></p>

**Aansluiten op EMS** (standaard uit) deelt met andere SatScan-apps per auto de laadstatus, of hij is aangesloten, de afgelopen 24 uur, het laadplan en de komende week, en ook de nog benodigde energie, waarde van nu laden, prijs per dag, prijsverwachting, open meldingen, de controle van je installatie en het rapport. Dat werkt rechtstreeks tussen de apps; een extra app is niet nodig. De schakelaar staat in de knoppenrij naast *Sturen*. De stip toont of het delen werkt (grijs uit, groen alles in orde, oranje iets geblokkeerd of geen andere SatScan-app gevonden, rood niets gedeeld); houd de muis op de schakelaar of tik op de stip voor de uitleg. Uitzetten vraagt om bevestiging.

## Telefoon en horloge

Je gebruikt de app van Home Assistant, ook als je niet thuis bent.

**Meldingen.** Kies je telefoon bij **Instellingen › Meldingen › Welke telefoons** en stuur een test. Je krijgt bericht als het doel niet gehaald is, als de laadpaal niet doet wat hij moet en als de auto buiten het plan laadt. Per soort zet je het uit bij **Instellingen › Meldingen › Waarschuwingen per soort**.

- **Instellingen › Meldingen › Herinnering: auto aansluiten**: een bericht als er morgen geladen moet worden en de stekker er nog niet in zit. Standaard om 22:00.
- **Instellingen › Meldingen › Dagelijkse update**: één bericht per dag met de accustand, het volgende plan en de zon. Standaard uit.

**Widget of horloge.** Zet de sensor "Samenvatting voor telefoon en horloge" als widget op je telefoon of als complicatie op je Apple Watch. Je ziet de accustand, het doel en wat de auto doet. Op een iPhone ververst hij hoogstens elke 20 minuten.

**Android.** Zet dezelfde sensor in een widget. Met een widget of tegel voor een knop start je bijvoorbeeld nu laden, of sla je een dag over.

**Siri of Opdrachten.** Maak een opdracht met een actie van Home Assistant, bijvoorbeeld "EV-Control Pro: Laadplan instellen" of "EV-Control Pro: Nu laden".

**Voorbeeld.** Je noemt de opdracht "Laad de auto". Je zegt "Hé Siri, laad de auto" en het laden begint.

Verder: [03 · Hoe het werkt](03-how-it-works.nl.md)
