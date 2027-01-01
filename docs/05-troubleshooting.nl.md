# 05 · Problemen oplossen

*[Terug naar de README](../README.nl.md) · English: [05-troubleshooting.md](05-troubleshooting.md) · Deutsch: [05-troubleshooting.de.md](05-troubleshooting.de.md)*

Zoek de kop die past bij wat je ziet. Punten die in 5.0.0 zijn opgelost, staan onderaan.

## Prijzen zonder opslag na een schone installatie (vanaf 5.0.0)

**Waarom:** Het contract begint dan met neutrale waarden: de kale prijs, zonder opslag.

**Wat te doen:** Vul je eigen contract in bij **Instellingen → Contract en prijzen**.

## Een oranje regel op het hoofdscherm, of een onderdeel met nog niet gekozen, niet gevonden of geeft geen waarde bij Controleer mijn installatie

**Waarom:** Een sensor is niet gekozen, of Home Assistant heeft er geen waarde voor.

**Wat te doen:** Tik op de regel, of open **Instellingen → Controleer mijn installatie** en tik op **Oplossen**. Vlak na een herstart komen sommige sensoren iets later; had je de sensor wel gekozen, dan blijft de regel de eerste vijf minuten weg.

## Het contract is niet te wijzigen in EV-Control Pro

**Waarom:** Het contract komt uit Batterijplan Pro.

**Wat te doen:** Wijzig het in Batterijplan Pro. Staat **Aansluiten op EMS** uit, dan telt je eigen contract in EV-Control Pro.

## De pagina Laadplan, Instellingen of Kosten is weg (vanaf 5.1.0)

**Waarom:** Het zijn nu vensters op het hoofdscherm.

**Wat te doen:** Tik op de knop in de rij bovenaan.

## 's Nachts uit de thuisbatterij laden

**Waarom:** EV-Control Pro stuurt de thuisbatterij niet. Hij leest alleen het niveau, het vermogen en de grootte.

**Wat te doen:** Staat je batterij op nul-op-de-meter en ziet zijn meter de laadpaal mee, dan helpt hij mee tot zijn eigen vermogen; de rest komt van het net. Dit geldt niet als Batterijplan Pro de batterij stuurt: Pro houdt de batterij dan standaard tegen zolang de auto laadt.

## EV-Control Pro rekent, maar schakelt niets

**Waarom:** Na het installeren staat hij in **schaduwmodus**. Ook de hoofdschakelaar kan uit staan.

**Wat te doen:** Rond de eerste start af en zet **Sturen** aan. Controleer **EV-Control Pro aan of uit** bij **Instellingen → Laden**.

## Eén auto wordt niet gestuurd

**Waarom:** **Deze auto sturen** staat uit voor die auto. EV-Control Pro plant nog wel.

**Wat te doen:** Zet **Deze auto sturen** aan bij **Instellingen → Laden**.

## Auto laadt niet op zon

**Waarom:** Schaduwmodus staat aan, of de schakelaar **Laden op zon** staat uit.

**Wat te doen:** Zet **Sturen** aan en, bij **Instellingen → Laden**, **Laden op zon**.

## Auto laadt niet op zon, met thuisbatterij

**Waarom:** Er moet vandaag meer zon overblijven dan de batterij nog nodig heeft, en de verwachting van nu moet de startdrempel halen. Er is een maximum per dag, met minstens 30 minuten ertussen.

**Wat te doen:** Kies bij **Instellingen → Meter en zon** de zonvoorspelling van vandaag en ook *Verwacht vermogen nu*. Controleer het maximum per dag bij **Instellingen → Laden → Thuisbatterij en auto (kickstart)**, en vul je thuisbatterij helemaal in.

## Met de hand gestart laden wordt niet gepauzeerd

**Waarom:** Met de hand aanzetten wordt gerespecteerd tot de auto loskomt of tot het volgende geplande kwartier.

**Wat te doen:** Niets.

## Melding dat pauzeren of hervatten niet lukt

**Waarom:** De laadpaal voerde de opdracht niet binnen 5 minuten uit. EV-Control Pro blijft het proberen.

**Wat te doen:** Controleer de koppeling van de laadpaal in Home Assistant.

## Geen gepland kwartier direct na een herstart

**Waarom:** Er start niets voordat de prijzen tot de klaar-tijd bekend zijn.

**Wat te doen:** Het plan komt zodra de prijzen binnen zijn. Controleer anders de prijsbron bij **Instellingen → Contract en prijzen**.

## Aansluiten op EMS met een oranje of rode stip, of "geblokkeerd"

**Waarom:** Een gedeelde waarde is geblokkeerd, ontbreekt of geeft een fout, of er is geen andere SatScan-app gevonden. Rood: door fouten wordt niets gedeeld.

**Wat te doen:** Tik op de stip: daar staat wat er mist. Zonder andere SatScan-app is oranje normaal. Stond er dat de contractinstellingen niet geladen zijn: werk bij naar 5.0.0 of nieuwer.

## Energiecontract van Batterijplan Pro — nog niet gedeeld

**Waarom:** In Batterijplan Pro staat **Aansluiten op EMS** niet aan, of die app is ouder dan 1.2.0. Je eigen contract telt.

**Wat te doen:** Werk Batterijplan Pro bij en zet daar ook **Aansluiten op EMS** aan.

## "EV-Control Pro kon de eerste start niet tonen"

**Waarom:** Er ging iets mis bij het tonen van de eerste start. De tekst noemt wat.

**Wat te doen:** Stel in via **Instellingen → Apparaten en diensten → EV-Control Pro → Configureren** en meld de tekst.

## "EV-Control Pro is nog niet klaar" op een eigen dashboard

**Waarom:** De integratie is niet toegevoegd of Home Assistant is nog niet herstart.

**Wat te doen:** Installeer via de Marketplace, voeg de integratie toe, herstart en open de pagina opnieuw.

## Onder Instellingen → Dashboards → Bronnen staat niets van EV-Control Pro

**Waarom:** Dat is goed. De integratie laadt zijn kaarten zelf.

**Wat te doen:** Niets doen; geen bron toevoegen.

## Prijzen hoger dan voorheen

**Waarom:** Prijzen worden all-in getoond, gelijk aan je contract. Er wordt niets dubbel geteld.

**Wat te doen:** Niets; controleer eventueel je contract.

## Contract-scherm grijs of alle `hesc_contract_*`-entiteiten unavailable (opgelost in 5.0.0)

**Waarom:** Bij een schone installatie zonder oude HESC-instellingen laadden de contractinstellingen niet. Nu zijn ze binnen een minuut na het opstarten beschikbaar.

**Wat te doen:** Werk bij naar 5.0.0 of nieuwer, herstart Home Assistant en wacht een minuut.

## "Configuratiefout" in plaats van kaarten, na een herstart (opgelost in 5.0.0)

**Waarom:** Na een herstart werden de knoppenrij en de planningskaart twee keer opgebouwd; dat mislukte.

**Wat te doen:** Werk bij naar 5.0.0 of nieuwer en herstart. Zie je het toch: herlaad de pagina. In de app: **Instellingen → Companion-app → Problemen oplossen → Frontend-cache resetten** en de app helemaal afsluiten.

## Geen update gezien na HESC 4.x (opgelost in 5.0.0)

**Waarom:** Tussenversies hadden een lager nummer dan 4.1.0, dus de Marketplace bood ze niet als update aan. Daarom gaat de nummering verder bij 5.0.0.

**Wat te doen:** Werk bij naar 5.0.0 in de Marketplace en herstart. Verwijder de integratie niet: je instellingen en geschiedenis blijven.

## Het Overzicht vindt drie schakelaars niet (opgelost in 5.0.0)

**Waarom:** Op een nieuwe installatie stonden EV-Control Pro aan/uit en "EV-Control Pro stuurt deze auto" op uit en waren niet te bedienen.

**Wat te doen:** Werk bij naar 5.0.0 of nieuwer en herstart.

## Het werkt nog niet

Maak een melding aan op [GitHub Issues](https://github.com/satscan1/ev-control-pro/issues), of vraag het op [Discord](https://discord.gg/eASY4eu7rF). Zet erbij welke versie je gebruikt en wat er op het scherm staat. Lees een rapport of schermafdruk eerst na, zodat er niets in staat wat je niet wilt delen.

Verder: [06 · Veelgestelde vragen](06-faq.nl.md)
