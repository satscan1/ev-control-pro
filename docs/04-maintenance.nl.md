# 04 · Onderhoud en bijwerken

*[Terug naar de README](../README.nl.md) · English: [04-maintenance.md](04-maintenance.md) · Deutsch: [04-maintenance.de.md](04-maintenance.de.md)*

## Wat doe je zelf?

Weinig. Je doet twee dingen:

- **Stekker erin** als je thuiskomt.
- **Zorg dat je planning klopt** met de tijd waarop je weggaat.

De rest doet EV-Control Pro. Het zoekt de goedkoopste manier om je auto op tijd vol genoeg te krijgen. Eerst met zon. Daarna met de goedkoopste kwartieren van het net. Een vangnet zorgt dat de auto op tijd klaar is.

**Voorbeeld.** Je komt om 18:00 thuis. De accu staat op 40%. Morgen om 07:30 wil je 80%. Je steekt de stekker erin en gaat eten. Vannacht laadt de auto in de goedkoopste kwartieren.

**Dit stel je één keer in:**

- **Instellingen › Auto en laadpaal › Accu-inhoud en vol bij**: hoe groot de accu is en wanneer de auto als vol telt. Standaard 60 kWh en 80%.
- **Instellingen › Contract en prijzen**: je energiecontract. Daarmee rekent de app met de prijs die jij echt betaalt.
- **Instellingen › Meldingen › Welke telefoons**: waar de meldingen heen gaan.

Het laadvermogen meet EV-Control Pro zelf. Klopt er iets niet, tik dan in **Instellingen** op **Controleer mijn installatie**. Daar staat per onderdeel wat er ontbreekt.

**Eerst alleen kijken?** Zet **Sturen** bovenaan uit. EV-Control Pro rekent en plant dan gewoon mee, maar bedient je laadpaal niet.

## Bijwerken

Werk EV-Control Pro bij via de Marketplace en herstart daarna Home Assistant. Zie je nog het oude scherm, ververs dan de pagina, of sluit de app en open hem opnieuw. Je instellingen en geschiedenis blijven.

Wat er per versie verandert, staat in de [CHANGELOG](../CHANGELOG.md).

## Een auto of laadpaal erbij of eraf

Toevoegen en verwijderen doe je bij *Instellingen › Auto en laadpaal › Auto's en laadpalen toevoegen of weghalen*:
- **+ Auto toevoegen** — een tweede auto, op dezelfde laadpaal of met een eigen.
- **+ Laadpaal toevoegen** — als twee auto's één laadpaal delen, krijgt auto 2 een eigen laadpaal.
- **Verwijderen** — alleen auto 2 en laadpaal 2. EV-Control Pro laat eerst zien wat er weggaat en vraagt om bevestiging. Laadkosten en geschiedenis worden niet gewist maar bewaard.

## Back-up

Een back-up maak je bij **Instellingen › Systeem › Back-up maken en terugzetten**. Dat kan op drie manieren: volledig (in `/config/hesc_backup/`), anoniem om te delen, of kort voor een bugmelding.

## Overstappen van HESC

EV-Control Pro is de opvolger van HESC. Heb je HESC v3, dan kun je bij het toevoegen van EV-Control Pro de instellingen van v3 overnemen. Heb je HESC 4.x, werk dan gewoon bij in de Marketplace en verwijder de integratie niet.

## Verwijderen

Wil je je instellingen houden, maak dan eerst een back-up. Verwijder daarna de integratie bij Instellingen, Apparaten & diensten, en verwijder EV-Control Pro in de Marketplace. Herstart Home Assistant.

Verder: [05 · Problemen oplossen](05-troubleshooting.nl.md)
