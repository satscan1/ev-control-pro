# 06 · Veelgestelde vragen

*[Terug naar de README](../README.nl.md) · English: [06-faq.md](06-faq.md) · Deutsch: [06-faq.de.md](06-faq.de.md)*

Gaat er iets mis of blijft er iets leeg? Kijk dan in [05 · Problemen oplossen](05-troubleshooting.nl.md).

## 1. Heb ik zonnepanelen of een thuisbatterij nodig?

Nee. Zonder zonnepanelen laadt EV-Control Pro op de goedkoopste momenten van het net. Het werkt ook met een vast of variabel contract.

## 2. Kan ik twee auto's laden met één laadpaal?

Ja. Op het hoofdscherm staat tussen welke tijden je de kabel omzet, en je krijgt een herinnering op je telefoon. Twee laadpalen kan ook, van hetzelfde merk of verschillend.

## 3. Stuurt EV-Control Pro mijn thuisbatterij?

Nee. Het leest alleen hoe vol hij is en of hij laadt. Meer staat in [03 · Hoe het werkt](03-how-it-works.nl.md).

## 4. Waarom laadt mijn auto nu niet?

Kijk op het hoofdscherm. Daar staat wanneer hij laadt en waarom. Meer staat in het **Rapport**, bovenaan onder "Je auto nu".

## 5. Waarom stopt mijn auto bij 80%?

Veel auto's hebben zelf een grens. Ligt die onder je doel, dan stopt de laadpaal vanzelf. Kies een lager doel, of verhoog de grens in de auto.

## 6. De laadpaal reageert niet

Sommige laadpalen werken via internet en reageren pas na een minuut of twee. EV-Control Pro kijkt of de opdracht gelukt is en probeert het anders opnieuw. Gaat pauzeren na 5 minuten nog niet, dan krijg je bericht. EV-Control Pro blijft het proberen.

## 7. De auto start drie keer niet

Dan stopt EV-Control Pro met proberen voor dit laadplan en krijg je bericht. Kijk of de stekker goed zit en of de auto wil laden. Vlak voor je vertrek probeert het nog één keer.

## 8. Home Assistant is opnieuw gestart

Dat geeft niets. EV-Control Pro gebruikt het laatste plan nog 10 minuten. Sommige waarden zijn eerst even leeg. Na een kwartier hoort alles er weer te staan. Staat er dan nog een oranje regel op het hoofdscherm, tik er dan op.

## 9. Waar zie ik wat EV-Control Pro doet?

- Het hoofdscherm: het plan van elke auto, de prijs, de zon en de accu.
- **Zonverwachting**: wat er aan zon komt en wat er echt kwam.
- **Kosten**: wat er in de auto ging en wat het kostte.
- **Rapport**: alles wat EV-Control Pro mat en besloot.

## 10. Ik heb een fout gevonden of een wens

Tik op **Iets melden**. Je ziet zelf wat er mee gaat en je verstuurt het zelf.

## 11. Hoe bewaar ik mijn instellingen?

Bij **Instellingen › Systeem › Back-up maken en terugzetten**.

## Situaties

**Ik rijd elke werkdag naar mijn werk.** Zet die dagen aan in je **Ritme**. Stekker erin als je thuiskomt. Klaar.

**Zaterdag ga ik op reis.** Tik in de **Kalender** twee keer snel op zaterdag. Kies de tijd en 100%. Het ritme blijft zoals het was.

**Morgen ben ik vrij.** Tik bij **Alleen deze keer** op **Overslaan**.

**De auto blijft een paar dagen thuis.** Je hoeft niets te doen. De auto laadt op zon en pakt goedkope kansen als je die aan hebt staan.

**Ik ga op vakantie.** Tik in de kalender op **+ Vakantie**, dan op de eerste en de laatste dag. Daarna gaat het ritme vanzelf verder. Laden op zon gaat gewoon door.

**Ik kom terug van vakantie en wil dan een volle auto.** Laat de vakantie een dag eerder eindigen, of zet die dag aan in de kalender.

**Ik kom thuis met een bijna lege accu.** Gebruik **Nu laden tot**, of zet **Instellingen › Laden › Minimumlading** aan.

**Ik heb laat aangesloten. Is er nog tijd?** EV-Control Pro kijkt daar steeds naar. Is er nog maar net genoeg tijd, dan start het meteen. Lukt het toch niet, dan krijg je op je vertrektijd bericht hoe ver de auto kwam.

**Morgen wordt het zonnig.** Het plan rekent die zon al mee en koopt minder van het net.

**De prijzen van morgen zijn er nog niet.** Dat is normaal vóór 14:00. Zie **Prijzen** in [03 · Hoe het werkt](03-how-it-works.nl.md).

**Mijn thuisbatterij pakt alle zon.** Zie **Thuisbatterij** in [03 · Hoe het werkt](03-how-it-works.nl.md).

**We hebben twee auto's.** Elke auto heeft een eigen knop en een eigen ritme. EV-Control Pro kijkt wie er wanneer kan laden. Delen ze één laadpaal, dan staat op het hoofdscherm wanneer je de kabel omzet, en krijg je een herinnering.
