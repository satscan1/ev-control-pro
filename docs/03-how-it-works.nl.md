# 03 · Hoe het werkt

*[Terug naar de README](../README.nl.md) · English: [03-how-it-works.md](03-how-it-works.md) · Deutsch: [03-how-it-works.de.md](03-how-it-works.de.md)*

## Aan, uit en schaduw

| Schakelaar | Wat het doet |
|---|---|
| **EV-Control Pro aan of uit** (*Instellingen › Laden*) | Hoofdschakelaar. Uit = EV-Control Pro doet niets. |
| **Sturen of Schaduw** (*Instellingen › Laden* en de schakelaar *Sturen* bovenaan) | Schaduw = EV-Control Pro rekent en laat zien wat hij zou doen, maar stuurt niets. |
| **Deze auto sturen** (*Instellingen › Laden*, per auto) | Uit = EV-Control Pro plant nog voor die auto, maar stuurt die auto en zijn eigen laadpaal niet. Een andere auto gaat gewoon door. |

## Hoe het plan de kwartieren kiest

Je sluit om 18:00 aan met 40% en je wilt 80% om 07:30.

- **Hoeveel is er nodig?** 40% van 60 kWh is 24 kWh.
- **Hoeveel komt er van de zon?** Niets, het is nacht. Vertrek je pas om 14:00, dan telt de ochtendzon mee.
- **Hoe lang duurt dat?** Met 11 kW ongeveer 9 kwartieren.
- **Welke 9?** De goedkoopste tussen nu en 07:30.

**Hier kijkt EV-Control Pro naar, elke 30 seconden opnieuw:**

- **1. Is er zon?** Dan laadt de auto op zon.
- **2. Is dit een gepland kwartier?** Dan laadt hij van het net.
- **3. Raakt de tijd op?** Dan start het vangnet. De auto laadt, wat de prijs ook is.
- **4. Is het bijna tijd en is het doel nog niet gehaald?** Dan laadt hij door tot het doel. Standaard kijkt EV-Control Pro daar het laatste uur naar.
- **5. Is de stroom nu heel goedkoop?** Dan pakt hij die kans, als je dat hebt aangezet.
- **6. Is de accu bijna leeg?** Dan laadt hij eerst bij tot je minimum, als je dat hebt aangezet.
- **7. Niets van dit alles?** Dan wacht hij. In het venster **Rapport** lees je waarom.

**Goed om te weten:**

- EV-Control Pro laadt pas van het net als de auto meer dan 3% onder het doel zit. Bij een doel van 80% gebeurt er op 78% niets. Op 76% wel.
- Zonder planning is het doel het percentage dat je bij **Instellingen › Auto en laadpaal › Accu-inhoud en vol bij** koos.
- Weet je auto zijn accustand niet door te geven? Vul hem dan in bij **Accustand nu**, in het venster van je auto.

## Zon

Is er genoeg zon, dan laadt de auto op zon. De laadpaal gebruikt daarvoor zijn eigen zonnestand. Wie die stand aanzet, hangt af van je laadpaal:

- **EV-Control Pro doet het**, bijvoorbeeld bij een Wallbox. Normaal staat de zonnestand uit en de laadpaal op pauze. Verwacht EV-Control Pro genoeg zon, dan zet het de zonnestand aan en start het de laadpaal. Is er te weinig zon, dan gaat de stand weer uit en de laadpaal weer op pauze.
- **De laadpaal doet het zelf.** Dan staat hij in zijn zonnestand en kijkt hij zelf of er zon over is.

Gebruik je HPVC, dan vraagt EV-Control Pro eerst aan HPVC om de zon door te laten.

Het laadplan rekent de zon vooraf mee. Zo koop je geen stroom die de zon toch levert. Het gebruikt de voorzichtige verwachting en houdt een beetje over voor je huis.

**Voorbeeld.** Morgen is het zonnig en je vertrekt om 15:00. De auto heeft 20 kWh nodig. De zon levert naar verwachting 12 kWh. Vannacht komt er dan maar 8 kWh van het net.

**Na het laden van het net** blijft de laadpaal niet zomaar aan staan. Anders laadt de auto stilletjes door als de stroom duur is. EV-Control Pro stopt het laden en kijkt of dat gelukt is.

- **Schakelt EV-Control Pro de zonnestand**, zoals bij een Wallbox? Dan blijft de zonnestand uit en de laadpaal op pauze. Pas als er genoeg zon is, start EV-Control Pro hem weer.
- **Regelt de laadpaal de zon zelf?** Dan zet EV-Control Pro hem terug in zijn zonnestand, zodat het volgende zonnige uur vanzelf laadt. Loopt er nog een laadplan, dan kan hij eerst op pauze blijven tot het volgende geplande kwartier.

**Zon en net tegelijk.** Bij sommige laadpalen kan EV-Control Pro de laadstroom instellen. Dan laadt de auto zachter zolang de zon schijnt, zodat er meer van je panelen komt. Dat gebeurt alleen als de auto toch op tijd klaar is. Je hoeft er niets voor aan te zetten.

**Drie fasen.** Sommige laadpalen starten pas als er op elke fase genoeg zon over is. Kies je de sensoren bij **Instellingen › Meter en zon › Vermogen per fase**, dan meet EV-Control Pro welke fase je laadpaal tegenhoudt. Dit is alleen advies.

In **Zonverwachting** zie je wanneer de auto vandaag en morgen op zon kan laden. Wil je niet op zon laden? Zet dan **Instellingen › Laden › Laden op zon** uit. Regelt de laadpaal de zon zelf, zet zijn zonnestand dan ook uit in de app van de laadpaal.

## Prijzen

De stroomprijzen voor morgen komen meestal tussen 13:00 en 14:00. Daarvoor kent niemand ze.

**Vertrek je pas na de laatste bekende prijs?** Is er straks nog tijd genoeg, dan wacht EV-Control Pro op de nieuwe prijzen. Op het hoofdscherm staat dan tot wanneer het wacht. Is die tijd er niet, dan plant het alvast met verwachte prijzen.

**Verwachte prijzen** maakt EV-Control Pro uit je eigen prijzen van de laatste twee weken en de zon van morgen. Dat wordt vanzelf beter:

- **De eerste dag:** er is nog geen verwachting. Het vangnet zorgt dat de auto toch klaar is.
- **Na één volle dag:** een ruwe schatting.
- **Na drie dagen:** een gemiddelde van die dagen.
- **Na twee weken:** een gemiddelde van twee volle weken.

Een bekende prijs gaat voor. Een verwachte prijs wint alleen als hij minstens 2 cent per kWh lager is. Zijn de echte prijzen er, dan gebruikt het plan die.

**Goedkope kansen.** Met **Instellingen › Laden › Goedkope kansen** laadt de auto ook buiten je planning, zodra de prijs onder jouw grens zakt. Standaard staat dit uit. Dekt de zon het later die dag, dan slaat EV-Control Pro de kans over.

**Voorbeeld.** Je grens is 5 cent. Zondag om 13:00 kost stroom 3 cent en het is bewolkt. De auto laadt tot het percentage waarop hij als vol telt.

Heb je een vast contract? Dan kiest EV-Control Pro vooral voor zon, en bij een dubbel tarief voor de goedkope uren.

## Thuisbatterij

Alleen als je een thuisbatterij hebt. EV-Control Pro stuurt de thuisbatterij nooit zelf. Het leest alleen hoe vol hij is en of hij laadt.

**Het probleem.** Op een zonnige ochtend pakt de thuisbatterij eerst alle zon. De laadpaal ziet dan niets over en wacht.

**De oplossing.** Zet **Instellingen › Laden › Thuisbatterij en auto (kickstart)** aan. Is er vandaag genoeg zon voor allebei, dan geeft EV-Control Pro de laadpaal een duwtje. De thuisbatterij maakt plaats en de auto laadt op zon. Is er later op de dag nog net genoeg zon voor de thuisbatterij, dan stopt de auto. Zo is de batterij 's avonds vol.

**Voorbeeld.** Het is 10:00. De thuisbatterij heeft nog 4 kWh nodig en er komt vandaag nog 15 kWh zon over. De auto mag beginnen.

- Tijdens het duwtje kan de thuisbatterij heel even wat stroom aan de auto geven. Dat is normaal.
- Standaard gebeurt dit hoogstens 1 keer per dag. Je kunt dat aantal zelf hoger zetten. Er zit altijd een half uur tussen.
- Het gebeurt niet terwijl een laadplan laadt en niet na zonsondergang.
- Schakelt EV-Control Pro de zonnestand van je laadpaal, zoals bij een Wallbox? Dan gaat het altijd zo, ook als deze instelling uit staat. Vul je thuisbatterij dan helemaal in. Is hij maar half ingevuld, dan laadt de auto niet op zon.

Vul bij **Instellingen › Thuisbatterij** de accustand, het vermogen en de grootte in.

**Experiment:** **Auto uit thuisbatterij**. De auto laadt dan 's nachts uit de thuisbatterij, als Batterijplan Pro daar ruimte voor geeft. Je zet het aan bij **Instellingen › Experimenten**.

## Kosten

**Wat gaat het kosten?** Dat staat op het hoofdscherm, bij de verwachte laadkosten. Het bedrag telt alleen de stroom van het net die echt gepland staat.

**Wat heeft het gekost?** Tik op **Kosten**. Je kiest dagen, weken, maanden, kwartalen of een jaar. Je ziet hoeveel er in de auto ging, hoeveel daarvan van de zon kwam en hoeveel van het net, en wat het kostte.

- **Van het net:** de prijs van dat kwartier, met je eigen contract.
- **Van de zon:** wat je voor die stroom had gekregen als je hem had teruggeleverd.

**Voorbeeld.** Je laadt 10 kWh: 4 van de zon en 6 van het net. Het net kost 20 cent en terugleveren levert 5 cent op. Dan kostte het laden € 1,20 van het net en € 0,20 van de zon.

Met **Exporteren naar spreadsheet (CSV)** onderaan zet je de gekozen periode in een bestand voor bijvoorbeeld Excel. De bedragen staan in de munt van je prijzen.

Klopt een bedrag niet? Kijk dan eerst bij **Instellingen › Contract en prijzen**.

## Laadpaalsturing en energiecontract

**Laadpaalsturing.** Met een start/stop-schakelaar en een zonnestand schakelt EV-Control Pro beide in een vaste volgorde: eerst de zonnestand, dan starten; zonnestand uit, dan pauzeren. Netladen gebeurt met de zonnestand uit, 's nachts op volle stroom. Laadt EV-Control Pro niet, dan staat de paal op pauze. Met de hand aanzetten wordt gerespecteerd tot de auto loskomt of het volgende geplande kwartier. Lukt pauzeren of hervatten niet, dan probeert EV-Control Pro opnieuw en meldt het op je telefoon.

**Laden op zon** geeft EV-Control Pro bij zo'n paal zelf vrij; de Kickstart-schakelaar is daarvoor niet nodig. Met de schakelaar *Laden op zon* (standaard aan) zet je dit uit; het plan rekent dan geen zon mee. Met thuisbatterij: als er vandaag meer zon overblijft dan de thuisbatterij nog nodig heeft en de verwachting van nu de startdrempel haalt (*Instellingen › Laden › Startdrempels voor zon*); hoogstens zoveel vrijgaven per dag als je instelt bij *Thuisbatterij en auto (kickstart)* (standaard 1). Zonder thuisbatterij (geen sensoren en geen grootte ingevuld): zodra die verwachting de startdrempel haalt, zonder maximum per dag. Tussen twee vrijgaven zit altijd 30 minuten. Zonder zonverwachting (alle velden voor de verwachting leeg) en zonder thuisbatterij gaat EV-Control Pro uit van het gemeten zonnevermogen, of van de instraling van je weerstation. Met thuisbatterij is de zonverwachting van vandaag nodig. Koos je een verwachting voor vandaag, kies dan ook *Verwacht vermogen nu* (*Instellingen › Meter en zon*).

**Energiecontract** (*Instellingen › Contract en prijzen*): dynamisch of vast, leveranciersprofielen en terugleverregels. Planning en kosten rekenen met wat je echt betaalt. Met Batterijplan Pro en bij beide de EMS-koppeling aan vul en wijzig je het contract alleen in Batterijplan Pro; EV-Control Pro laat het zien.

## Je gegevens

Het plannen en sturen gebeurt in je eigen Home Assistant. EV-Control Pro stuurt nooit uit zichzelf een rapport of foutmelding naar de maker: bij **Iets melden** zie je vooraf wat er meegaat, en je verstuurt het zelf.

Verder: [04 · Onderhoud en bijwerken](04-maintenance.nl.md)
