/* EV-Control Pro: the guide (24-12-2026). One source for the button "Uitleg", for the three pages /hesc-v4/guide, guide-nl and guide-de, and for the tests.
 *
 * A card of our own, without any card of Home Assistant in it: before, the window only held a button of Home Assistant that went to a page, and a window that stands on the page itself does not reach Home Assistant with that.
 * [[Name]] is a name that stands on the screen exactly like that; with › the way to it: [[Instellingen › Laden › Minimumlading]]. release/test_hesc_uitleg.py looks up every one of them on the screens, in the three languages. */
(function () {
  if (window.HescHandleiding) return;
  var README = { nl: 'README.nl.md', en: 'README.md', de: 'README.de.md' };
  var TEKST = {
    nl: [
      { id: 'zelf', kop: 'Wat doe ik zelf?', tekst: `Weinig. Je doet twee dingen:

- **Stekker erin** als je thuiskomt.
- **Zorg dat je planning klopt** met de tijd waarop je weggaat.

De rest doet EV-Control Pro. Het zoekt de goedkoopste manier om je auto op tijd vol genoeg te krijgen. Eerst met zon. Daarna met de goedkoopste kwartieren van het net. Een vangnet zorgt dat de auto op tijd klaar is.

**Voorbeeld.** Je komt om 18:00 thuis. De accu staat op 40%. Morgen om 07:30 wil je 80%. Je steekt de stekker erin en gaat eten. Vannacht laadt de auto in de goedkoopste kwartieren.

**Dit stel je één keer in:**

- [[Instellingen › Auto en laadpaal › Accu-inhoud en vol bij]]: hoe groot de accu is en wanneer de auto als vol telt. Standaard 60 kWh en 80%.
- [[Instellingen › Contract en prijzen]]: je energiecontract. Daarmee rekent de app met de prijs die jij echt betaalt.
- [[Instellingen › Meldingen › Welke telefoons]]: waar de meldingen heen gaan.

Het laadvermogen meet EV-Control Pro zelf. Klopt er iets niet, tik dan in [[Instellingen]] op [[Controleer mijn installatie]]. Daar staat per onderdeel wat er ontbreekt.

**Eerst alleen kijken?** Zet [[Sturen]] bovenaan uit. EV-Control Pro rekent en plant dan gewoon mee, maar bedient je laadpaal niet.` },
      { id: 'plannen', kop: 'Plannen', tekst: `Tik in de knoppenrij op de naam van je auto. Je ziet drie dingen:

- [[Ritme]]: je vaste week. Kies hoe laat de auto klaar moet zijn en hoe vol. Tik op een dag om hem aan of uit te zetten, of om die dag een eigen tijd of percentage te geven.
- [[Alleen deze keer]]: een uitzondering voor de eerstvolgende keer. Kies [[Overslaan]] of [[Andere tijd of %]]. Daarna gaat het ritme vanzelf verder.
- [[Kalender]]: voor een andere dag of een vakantie. Tik op een dag om hem uit te zetten, of om een vrije dag aan te zetten. Met [[+ Vakantie]] zet je een hele periode uit.

Onder [[Komende week]] op het hoofdscherm zie je wat er gepland staat.

**Voorbeeld.** Je werkt maandag tot en met vrijdag en vertrekt om 07:30. Zet in het ritme die vijf dagen aan, met 07:30 en 80%. Zaterdag ga je op reis: tik in de kalender twee keer snel op zaterdag en kies 09:00 en 100%.

**Hoe het plan de kwartieren kiest.** Je sluit om 18:00 aan met 40% en je wilt 80% om 07:30.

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
- **7. Niets van dit alles?** Dan wacht hij. In het venster [[Rapport]] lees je waarom.

**Goed om te weten:**

- EV-Control Pro laadt pas van het net als de auto meer dan 3% onder het doel zit. Bij een doel van 80% gebeurt er op 78% niets. Op 76% wel.
- Zonder planning is het doel het percentage dat je bij [[Instellingen › Auto en laadpaal › Accu-inhoud en vol bij]] koos.
- Weet je auto zijn accustand niet door te geven? Vul hem dan in bij [[Accustand nu]], in het venster van je auto.` },
      { id: 'nu', kop: 'Nu laden', tekst: `Heb je de auto snel nodig? Tik op de naam van je auto. Kies bij [[Nu laden tot]] een percentage en tik op de knop. De auto laadt meteen, los van zon en prijs. Bij dat percentage stopt hij. Daarna gaat je ritme gewoon verder.

Toch niet nodig? Tik op [[✕ terug naar ritme]].

**Voorbeeld.** Je staat op 35% en moet over twee uur weg. Je kiest 60% en tikt op [[Nu laden tot]]. De auto begint direct.

**Je kunt de laadpaal ook zelf aanzetten**, met zijn schakelaar in Home Assistant of in zijn eigen app. EV-Control Pro laat hem dan met rust: tot het volgende geplande kwartier begint, tot je hem weer uitzet of tot je de stekker eruit haalt. De auto laadt dan meestal van het net, wat de prijs ook is. Met [[Nu laden tot]] stopt hij bij het percentage dat je kiest.

**Kom je vaak met een bijna lege accu thuis?** Zet dan [[Instellingen › Laden › Minimumlading]] aan. Standaard krijgt de auto dan binnen 3 uur minstens 20%, in de goedkoopste kwartieren van die 3 uur. Zijn er geen prijzen bekend, dan laadt hij meteen.` },
      { id: 'zon', kop: 'Zon', tekst: `Is er genoeg zon, dan laadt de auto op zon. De laadpaal gebruikt daarvoor zijn eigen zonnestand. Wie die stand aanzet, hangt af van je laadpaal:

- **EV-Control Pro doet het**, bijvoorbeeld bij een Wallbox. Normaal staat de zonnestand uit en de laadpaal op pauze. Verwacht EV-Control Pro genoeg zon, dan zet het de zonnestand aan en start het de laadpaal. Is er te weinig zon, dan gaat de stand weer uit en de laadpaal weer op pauze.
- **De laadpaal doet het zelf.** Dan staat hij in zijn zonnestand en kijkt hij zelf of er zon over is.

Gebruik je HPVC, dan vraagt EV-Control Pro eerst aan HPVC om de zon door te laten.

Het laadplan rekent de zon vooraf mee. Zo koop je geen stroom die de zon toch levert. Het gebruikt de voorzichtige verwachting en houdt een beetje over voor je huis.

**Voorbeeld.** Morgen is het zonnig en je vertrekt om 15:00. De auto heeft 20 kWh nodig. De zon levert naar verwachting 12 kWh. Vannacht komt er dan maar 8 kWh van het net.

**Na het laden van het net** blijft de laadpaal niet zomaar aan staan. Anders laadt de auto stilletjes door als de stroom duur is. EV-Control Pro stopt het laden en kijkt of dat gelukt is.

- **Schakelt EV-Control Pro de zonnestand**, zoals bij een Wallbox? Dan blijft de zonnestand uit en de laadpaal op pauze. Pas als er genoeg zon is, start EV-Control Pro hem weer.
- **Regelt de laadpaal de zon zelf?** Dan zet EV-Control Pro hem terug in zijn zonnestand, zodat het volgende zonnige uur vanzelf laadt. Loopt er nog een laadplan, dan kan hij eerst op pauze blijven tot het volgende geplande kwartier.

**Zon en net tegelijk.** Bij sommige laadpalen kan EV-Control Pro de laadstroom instellen. Dan laadt de auto zachter zolang de zon schijnt, zodat er meer van je panelen komt. Dat gebeurt alleen als de auto toch op tijd klaar is. Je hoeft er niets voor aan te zetten.

**Drie fasen.** Sommige laadpalen starten pas als er op elke fase genoeg zon over is. Kies je de sensoren bij [[Instellingen › Meter en zon › Vermogen per fase]], dan meet EV-Control Pro welke fase je laadpaal tegenhoudt. Dit is alleen advies.

In [[Zonverwachting]] zie je wanneer de auto vandaag en morgen op zon kan laden. Wil je niet op zon laden? Zet dan [[Instellingen › Laden › Laden op zon]] uit. Regelt de laadpaal de zon zelf, zet zijn zonnestand dan ook uit in de app van de laadpaal.` },
      { id: 'prijzen', kop: 'Prijzen', tekst: `De stroomprijzen voor morgen komen meestal tussen 13:00 en 14:00. Daarvoor kent niemand ze.

**Vertrek je pas na de laatste bekende prijs?** Is er straks nog tijd genoeg, dan wacht EV-Control Pro op de nieuwe prijzen. Op het hoofdscherm staat dan tot wanneer het wacht. Is die tijd er niet, dan plant het alvast met verwachte prijzen.

**Verwachte prijzen** maakt EV-Control Pro uit je eigen prijzen van de laatste twee weken en de zon van morgen. Dat wordt vanzelf beter:

- **De eerste dag:** er is nog geen verwachting. Het vangnet zorgt dat de auto toch klaar is.
- **Na één volle dag:** een ruwe schatting.
- **Na drie dagen:** een gemiddelde van die dagen.
- **Na twee weken:** een gemiddelde van twee volle weken.

Een bekende prijs gaat voor. Een verwachte prijs wint alleen als hij minstens 2 cent per kWh lager is. Zijn de echte prijzen er, dan gebruikt het plan die.

**Goedkope kansen.** Met [[Instellingen › Laden › Goedkope kansen]] laadt de auto ook buiten je planning, zodra de prijs onder jouw grens zakt. Standaard staat dit uit. Dekt de zon het later die dag, dan slaat EV-Control Pro de kans over.

**Voorbeeld.** Je grens is 5 cent. Zondag om 13:00 kost stroom 3 cent en het is bewolkt. De auto laadt tot het percentage waarop hij als vol telt.

Heb je een vast contract? Dan kiest EV-Control Pro vooral voor zon, en bij een dubbel tarief voor de goedkope uren.` },
      { id: 'batterij', kop: 'Thuisbatterij', tekst: `Alleen als je een thuisbatterij hebt. EV-Control Pro stuurt de thuisbatterij nooit zelf. Het leest alleen hoe vol hij is en of hij laadt.

**Het probleem.** Op een zonnige ochtend pakt de thuisbatterij eerst alle zon. De laadpaal ziet dan niets over en wacht.

**De oplossing.** Zet [[Instellingen › Laden › Thuisbatterij en auto (kickstart)]] aan. Is er vandaag genoeg zon voor allebei, dan geeft EV-Control Pro de laadpaal een duwtje. De thuisbatterij maakt plaats en de auto laadt op zon. Is er later op de dag nog net genoeg zon voor de thuisbatterij, dan stopt de auto. Zo is de batterij 's avonds vol.

**Voorbeeld.** Het is 10:00. De thuisbatterij heeft nog 4 kWh nodig en er komt vandaag nog 15 kWh zon over. De auto mag beginnen.

- Tijdens het duwtje kan de thuisbatterij heel even wat stroom aan de auto geven. Dat is normaal.
- Standaard gebeurt dit hoogstens 1 keer per dag. Je kunt dat aantal zelf hoger zetten. Er zit altijd een half uur tussen.
- Het gebeurt niet terwijl een laadplan laadt en niet na zonsondergang.
- Schakelt EV-Control Pro de zonnestand van je laadpaal, zoals bij een Wallbox? Dan gaat het altijd zo, ook als deze instelling uit staat. Vul je thuisbatterij dan helemaal in. Is hij maar half ingevuld, dan laadt de auto niet op zon.

Vul bij [[Instellingen › Thuisbatterij]] de accustand, het vermogen en de grootte in.

**Experiment:** [[Auto uit thuisbatterij]]. De auto laadt dan 's nachts uit de thuisbatterij, als Batterijplan Pro daar ruimte voor geeft. Je zet het aan bij [[Instellingen › Experimenten]].` },
      { id: 'kosten', kop: 'Kosten', tekst: `**Wat gaat het kosten?** Dat staat op het hoofdscherm, bij de verwachte laadkosten. Het bedrag telt alleen de stroom van het net die echt gepland staat.

**Wat heeft het gekost?** Tik op [[Kosten]]. Je kiest dagen, weken, maanden, kwartalen of een jaar. Je ziet hoeveel er in de auto ging, hoeveel daarvan van de zon kwam en hoeveel van het net, en wat het kostte.

- **Van het net:** de prijs van dat kwartier, met je eigen contract.
- **Van de zon:** wat je voor die stroom had gekregen als je hem had teruggeleverd.

**Voorbeeld.** Je laadt 10 kWh: 4 van de zon en 6 van het net. Het net kost 20 cent en terugleveren levert 5 cent op. Dan kostte het laden € 1,20 van het net en € 0,20 van de zon.

Met [[Exporteren naar spreadsheet (CSV)]] onderaan zet je de gekozen periode in een bestand voor bijvoorbeeld Excel. De bedragen staan in de munt van je prijzen.

Klopt een bedrag niet? Kijk dan eerst bij [[Instellingen › Contract en prijzen]].` },
      { id: 'telefoon', kop: 'Telefoon en horloge', tekst: `Je gebruikt de app van Home Assistant, ook als je niet thuis bent.

**Meldingen.** Kies je telefoon bij [[Instellingen › Meldingen › Welke telefoons]] en stuur een test. Je krijgt bericht als het doel niet gehaald is, als de laadpaal niet doet wat hij moet en als de auto buiten het plan laadt. Per soort zet je het uit bij [[Instellingen › Meldingen › Waarschuwingen per soort]].

- [[Instellingen › Meldingen › Herinnering: auto aansluiten]]: een bericht als er morgen geladen moet worden en de stekker er nog niet in zit. Standaard om 22:00.
- [[Instellingen › Meldingen › Dagelijkse update]]: één bericht per dag met de accustand, het volgende plan en de zon. Standaard uit.

**Widget of horloge.** Zet de sensor "Samenvatting voor telefoon en horloge" als widget op je telefoon of als complicatie op je Apple Watch. Je ziet de accustand, het doel en wat de auto doet. Op een iPhone ververst hij hoogstens elke 20 minuten.

**Android.** Zet dezelfde sensor in een widget. Met een widget of tegel voor een knop start je bijvoorbeeld nu laden, of sla je een dag over.

**Siri of Opdrachten.** Maak een opdracht met een actie van Home Assistant, bijvoorbeeld "EV-Control Pro: Laadplan instellen" of "EV-Control Pro: Nu laden".

**Voorbeeld.** Je noemt de opdracht "Laad de auto". Je zegt "Hé Siri, laad de auto" en het laden begint.` },
      { id: 'situaties', kop: 'Situaties', tekst: `**Ik rijd elke werkdag naar mijn werk.** Zet die dagen aan in je [[Ritme]]. Stekker erin als je thuiskomt. Klaar.

**Zaterdag ga ik op reis.** Tik in de [[Kalender]] twee keer snel op zaterdag. Kies de tijd en 100%. Het ritme blijft zoals het was.

**Morgen ben ik vrij.** Tik bij [[Alleen deze keer]] op [[Overslaan]].

**De auto blijft een paar dagen thuis.** Je hoeft niets te doen. De auto laadt op zon en pakt goedkope kansen als je die aan hebt staan.

**Ik ga op vakantie.** Tik in de kalender op [[+ Vakantie]], dan op de eerste en de laatste dag. Daarna gaat het ritme vanzelf verder. Laden op zon gaat gewoon door.

**Ik kom terug van vakantie en wil dan een volle auto.** Laat de vakantie een dag eerder eindigen, of zet die dag aan in de kalender.

**Ik kom thuis met een bijna lege accu.** Gebruik [[Nu laden tot]], of zet [[Instellingen › Laden › Minimumlading]] aan.

**Ik heb laat aangesloten. Is er nog tijd?** EV-Control Pro kijkt daar steeds naar. Is er nog maar net genoeg tijd, dan start het meteen. Lukt het toch niet, dan krijg je op je vertrektijd bericht hoe ver de auto kwam.

**Morgen wordt het zonnig.** Het plan rekent die zon al mee en koopt minder van het net.

**De prijzen van morgen zijn er nog niet.** Dat is normaal vóór 14:00. Zie het hoofdstuk Prijzen.

**Mijn thuisbatterij pakt alle zon.** Zie het hoofdstuk Thuisbatterij.

**We hebben twee auto's.** Elke auto heeft een eigen knop en een eigen ritme. EV-Control Pro kijkt wie er wanneer kan laden. Delen ze één laadpaal, dan staat op het hoofdscherm wanneer je de kabel omzet, en krijg je een herinnering.` },
      { id: 'vragen', kop: 'Vragen', tekst: `**Waarom laadt mijn auto nu niet?** Kijk op het hoofdscherm. Daar staat wanneer hij laadt en waarom. Meer staat in het [[Rapport]], bovenaan onder "Je auto nu".

**Waarom stopt mijn auto bij 80%?** Veel auto's hebben zelf een grens. Ligt die onder je doel, dan stopt de laadpaal vanzelf. Kies een lager doel, of verhoog de grens in de auto.

**De laadpaal reageert niet.** Sommige laadpalen werken via internet en reageren pas na een minuut of twee. EV-Control Pro kijkt of de opdracht gelukt is en probeert het anders opnieuw. Gaat pauzeren na 5 minuten nog niet, dan krijg je bericht. EV-Control Pro blijft het proberen.

**De auto start drie keer niet.** Dan stopt EV-Control Pro met proberen voor dit laadplan en krijg je bericht. Kijk of de stekker goed zit en of de auto wil laden. Vlak voor je vertrek probeert het nog één keer.

**Home Assistant is opnieuw gestart.** Dat geeft niets. EV-Control Pro gebruikt het laatste plan nog 10 minuten. Sommige waarden zijn eerst even leeg. Na een kwartier hoort alles er weer te staan. Staat er dan nog een oranje regel op het hoofdscherm, tik er dan op.

**Waar zie ik wat EV-Control Pro doet?**

- Het hoofdscherm: het plan van elke auto, de prijs, de zon en de accu.
- [[Zonverwachting]]: wat er aan zon komt en wat er echt kwam.
- [[Kosten]]: wat er in de auto ging en wat het kostte.
- [[Rapport]]: alles wat EV-Control Pro mat en besloot.

**Ik heb een fout gevonden of een wens.** Tik op [[Iets melden]]. Je ziet zelf wat er mee gaat en je verstuurt het zelf.

**Hoe bewaar ik mijn instellingen?** Bij [[Instellingen › Systeem › Back-up maken en terugzetten]].` }
    ],
    en: [
      { id: 'zelf', kop: 'What do I do myself?', tekst: `Not much. You do two things:

- **Plug in** when you get home.
- **Make sure your planning is right** for the time you leave.

EV-Control Pro does the rest. It looks for the cheapest way to get your car full enough in time. First with sun. Then with the cheapest quarters from the grid. A safety net makes sure the car is ready on time.

**Example.** You get home at 18:00. The battery is at 40%. You want 80% at 07:30 tomorrow. You plug in and have dinner. Tonight the car charges in the cheapest quarters.

**You set this once:**

- [[Settings › Car and charger › Battery size and full at]]: how big the battery is and when the car counts as full. Standard 60 kWh and 80%.
- [[Settings › Contract and prices]]: your energy contract. With it the app counts with the price you really pay.
- [[Settings › Notifications › Which phones]]: where the notifications go.

EV-Control Pro measures the charging power itself. If something is not right, tap [[Check my installation]] in [[Settings]]. It shows per part what is missing.

**Just want to watch first?** Switch [[Steer]] off at the top. EV-Control Pro then keeps working out and planning, but does not touch your charger.` },
      { id: 'plannen', kop: 'Planning', tekst: `Tap the name of your car in the button row. You see three things:

- [[Rhythm]]: your fixed week. Choose when the car must be ready and how full. Tap a day to switch it on or off, or to give that day its own time or percentage.
- [[This time only]]: an exception for the next time. Choose [[Skip]] or [[Other time or %]]. After that the rhythm goes on by itself.
- [[Calendar]]: for another day or a holiday. Tap a day to switch it off, or to switch a free day on. With [[+ Holiday]] you switch off a whole period.

Under [[Coming week]] on the main screen you see what is planned.

**Example.** You work Monday to Friday and leave at 07:30. Switch on those five days in the rhythm, with 07:30 and 80%. On Saturday you go on a trip: double-tap Saturday in the calendar and choose 09:00 and 100%.

**How the plan picks the quarters.** You plug in at 18:00 with 40% and want 80% at 07:30.

- **How much is needed?** 40% of 60 kWh is 24 kWh.
- **How much comes from the sun?** Nothing, it is night. If you leave at 14:00, the morning sun counts.
- **How long does that take?** With 11 kW about 9 quarters.
- **Which 9?** The cheapest ones between now and 07:30.

**What EV-Control Pro looks at, every 30 seconds:**

- **1. Is there sun?** Then the car charges on sun.
- **2. Is this a planned quarter?** Then it charges from the grid.
- **3. Is time running out?** Then the safety net starts. The car charges, whatever the price.
- **4. Is it almost time and is the goal not reached yet?** Then it charges on to the goal. By default EV-Control Pro checks this in the last hour.
- **5. Is power very cheap now?** Then it takes that chance, if you switched that on.
- **6. Is the battery almost empty?** Then it first charges to your minimum, if you switched that on.
- **7. None of these?** Then it waits. The window [[Report]] tells you why.

**Good to know:**

- EV-Control Pro only charges from the grid when the car is more than 3% below the goal. With a goal of 80% nothing happens at 78%. At 76% it does.
- Without a planning the goal is the percentage you chose at [[Settings › Car and charger › Battery size and full at]].
- Can your car not pass on its battery level? Then fill it in at [[Battery level now]], in the window of your car.` },
      { id: 'nu', kop: 'Charge now', tekst: `Need the car soon? Tap the name of your car. Choose a percentage at [[Charge now to]] and tap the button. The car charges at once, whatever the sun and the price. It stops at that percentage. After that your rhythm just goes on.

Not needed after all? Tap [[✕ back to rhythm]].

**Example.** You are at 35% and have to leave in two hours. You choose 60% and tap [[Charge now to]]. The car starts at once.

**You can also switch the charger on yourself**, with its switch in Home Assistant or in its own app. EV-Control Pro then leaves it alone: until the next planned quarter starts, until you switch it off again or until you unplug. The car then usually charges from the grid, whatever the price. With [[Charge now to]] it stops at the percentage you choose.

**Do you often come home with an almost empty battery?** Then switch on [[Settings › Charging › Minimum charge]]. By default the car then gets at least 20% within 3 hours, in the cheapest quarters of those 3 hours. If no prices are known, it charges at once.` },
      { id: 'zon', kop: 'Sun', tekst: `If there is enough sun, the car charges on sun. The charger uses its own solar mode for that. Who switches that mode on depends on your charger:

- **EV-Control Pro does it**, for example with a Wallbox. Normally the solar mode is off and the charger is paused. If EV-Control Pro expects enough sun, it switches the solar mode on and starts the charger. When there is too little sun, the mode goes off again and the charger is paused again.
- **The charger does it itself.** Then it stays in its solar mode and checks for itself whether there is sun left over.

If you use HPVC, EV-Control Pro first asks HPVC to let the sun through.

The charge plan counts the sun in advance. That way you don't buy power that the sun will deliver anyway. It uses the cautious forecast and keeps a little for your house.

**Example.** Tomorrow is sunny and you leave at 15:00. The car needs 20 kWh. The sun is expected to deliver 12 kWh. Then only 8 kWh comes from the grid tonight.

**After charging from the grid** the charger does not just stay on. Otherwise the car would quietly go on charging when power is expensive. EV-Control Pro stops the charging and checks whether that worked.

- **Does EV-Control Pro switch the solar mode**, as with a Wallbox? Then the solar mode stays off and the charger stays paused. Only when there is enough sun does EV-Control Pro start it again.
- **Does the charger handle the sun itself?** Then EV-Control Pro puts it back in its solar mode, so the next sunny hour charges by itself. If a charge plan is still running, it may first stay paused until the next planned quarter.

**Sun and grid together.** With some chargers EV-Control Pro can set the charging current. The car then charges more slowly while the sun shines, so more comes from your panels. This only happens when the car is still ready on time. You don't have to switch anything on.

**Three phases.** Some chargers only start when there is enough sun left on every phase. If you choose the sensors at [[Settings › Meter and solar › Power per phase]], EV-Control Pro measures which phase holds your charger back. This is only advice.

In [[Solar forecast]] you see when the car can charge on sun today and tomorrow. Don't want to charge on sun? Then switch off [[Settings › Charging › Charge on solar]]. If the charger handles the sun itself, also switch off its solar mode in the charger's own app.` },
      { id: 'prijzen', kop: 'Prices', tekst: `The power prices for tomorrow usually come between 13:00 and 14:00. Before that nobody knows them.

**Do you leave after the last known price?** If there will be enough time, EV-Control Pro waits for the new prices. The main screen then says until when it waits. If there is not enough time, it already plans with expected prices.

**Expected prices** are made from your own prices of the last two weeks and tomorrow's sun. That gets better by itself:

- **The first day:** there is no forecast yet. The safety net still makes sure the car is ready.
- **After one full day:** a rough estimate.
- **After three days:** an average of those days.
- **After two weeks:** an average of two full weeks.

A known price goes first. An expected price only wins when it is at least 2 cents per kWh lower. Once the real prices are there, the plan uses those.

**Cheap moments.** With [[Settings › Charging › Cheap moments]] the car also charges outside your planning, as soon as the price drops below your limit. By default this is off. If the sun covers it later that day, EV-Control Pro skips the chance.

**Example.** Your limit is 5 cents. On Sunday at 13:00 power costs 3 cents and it is cloudy. The car charges to the percentage at which it counts as full.

Do you have a fixed contract? Then EV-Control Pro mainly chooses sun, and with a dual rate the cheap hours.` },
      { id: 'batterij', kop: 'Home battery', tekst: `Only if you have a home battery. EV-Control Pro never controls the home battery itself. It only reads how full it is and whether it charges.

**The problem.** On a sunny morning the home battery takes all the sun first. The charger then sees nothing left and waits.

**The solution.** Switch on [[Settings › Charging › Home battery and car (kickstart)]]. If there is enough sun today for both, EV-Control Pro gives the charger a nudge. The home battery makes room and the car charges on sun. If later in the day there is only just enough sun left for the home battery, the car stops. That way the battery is full in the evening.

**Example.** It is 10:00. The home battery still needs 4 kWh and 15 kWh of sun is still to spare today. The car may start.

- During the nudge the home battery may give the car a little power for a moment. That is normal.
- By default this happens at most once a day. You can set that number higher. There is always half an hour in between.
- It does not happen while a charge plan is charging, and not after sunset.
- Does EV-Control Pro switch the solar mode of your charger, as with a Wallbox? Then it always works this way, also when this setting is off. In that case fill in your home battery completely. If it is only half filled in, the car does not charge on sun.

Fill in the charge level, the power and the size at [[Settings › Home battery]].

**Experiment:** [[Car from home battery]]. The car then charges from the home battery at night, when Batterijplan Pro gives room for it. You switch it on at [[Settings › Experiments]].` },
      { id: 'kosten', kop: 'Costs', tekst: `**What will it cost?** That is on the main screen, at the expected charging cost. The amount only counts the power from the grid that is really planned.

**What did it cost?** Tap [[Costs]]. You choose days, weeks, months, quarters or a year. You see how much went into the car, how much of it came from the sun and how much from the grid, and what it cost.

- **From the grid:** the price of that quarter, with your own contract.
- **From the sun:** what you would have got for that power if you had fed it in.

**Example.** You charge 10 kWh: 4 from the sun and 6 from the grid. The grid costs 20 cents and feeding in pays 5 cents. Then the charge cost € 1.20 from the grid and € 0.20 from the sun.

With [[Export to spreadsheet (CSV)]] at the bottom you put the chosen period in a file for Excel, for example. The amounts are in the currency of your prices.

Is an amount wrong? Then first look at [[Settings › Contract and prices]].` },
      { id: 'telefoon', kop: 'Phone and watch', tekst: `You use the Home Assistant app, also when you are not at home.

**Notifications.** Choose your phone at [[Settings › Notifications › Which phones]] and send a test. You get a message when the goal is not reached, when the charger does not do what it should and when the car charges outside the plan. You switch it off per kind at [[Settings › Notifications › Warnings per kind]].

- [[Settings › Notifications › Reminder: plug in the car]]: a message when the car has to charge tomorrow and is not plugged in yet. By default at 22:00.
- [[Settings › Notifications › Daily update]]: one message a day with the battery level, the next plan and the sun. Off by default.

**Widget or watch.** Put the sensor "Summary for phone and watch" on your phone as a widget or on your Apple Watch as a complication. You see the battery level, the goal and what the car is doing. On an iPhone it refreshes at most every 20 minutes.

**Android.** Put the same sensor in a widget. With a widget or tile for a button you start charging now, for example, or skip a day.

**Siri or Shortcuts.** Make a shortcut with an action of Home Assistant, for example "EV-Control Pro: Set charge plan" or "EV-Control Pro: Charge now".

**Example.** You call the shortcut "Charge the car". You say "Hey Siri, charge the car" and charging starts.` },
      { id: 'situaties', kop: 'Situations', tekst: `**I drive to work every weekday.** Switch on those days in your [[Rhythm]]. Plug in when you get home. Done.

**On Saturday I go on a trip.** Double-tap Saturday in the [[Calendar]]. Choose the time and 100%. The rhythm stays as it was.

**Tomorrow I have the day off.** Tap [[Skip]] at [[This time only]].

**The car stays at home for a few days.** You don't have to do anything. The car charges on sun and takes cheap moments if you switched those on.

**I'm going on holiday.** Tap [[+ Holiday]] in the calendar, then the first and the last day. After that the rhythm goes on by itself. Charging on sun just goes on.

**I come back from holiday and want a full car then.** Let the holiday end a day earlier, or switch that day on in the calendar.

**I get home with an almost empty battery.** Use [[Charge now to]], or switch on [[Settings › Charging › Minimum charge]].

**I plugged in late. Is there still time?** EV-Control Pro keeps looking at that. If there is only just enough time, it starts at once. If it still doesn't work out, you get a message at the time you leave, saying how far the car got.

**Tomorrow will be sunny.** The plan already counts that sun and buys less from the grid.

**Tomorrow's prices are not there yet.** That is normal before 14:00. See the chapter Prices.

**My home battery takes all the sun.** See the chapter Home battery.

**We have two cars.** Each car has its own button and its own rhythm. EV-Control Pro works out which one can charge when. If they share one charger, the main screen says when to move the cable, and you get a reminder.` },
      { id: 'vragen', kop: 'Questions', tekst: `**Why is my car not charging now?** Look at the main screen. It says when the car charges and why. There is more in the [[Report]], at the top under "Your car".

**Why does my car stop at 80%?** Many cars have a limit of their own. If that is below your goal, the charger stops by itself. Choose a lower goal, or raise the limit in the car.

**The charger does not respond.** Some chargers work through the internet and only react after a minute or two. EV-Control Pro checks whether the command worked and otherwise tries again. If pausing still fails after 5 minutes, you get a message. EV-Control Pro keeps trying.

**The car does not start three times.** Then EV-Control Pro stops trying for this charge plan and you get a message. Check whether the plug is in properly and whether the car wants to charge. Just before you leave it tries one more time.

**Home Assistant was restarted.** That is no problem. EV-Control Pro keeps using the last plan for 10 minutes. Some values are empty at first. After a quarter of an hour everything should be back. If there is still an orange line on the main screen, tap it.

**Where do I see what EV-Control Pro does?**

- The main screen: the plan of each car, the price, the sun and the battery.
- [[Solar forecast]]: how much sun is coming and how much really came.
- [[Costs]]: what went into the car and what it cost.
- [[Report]]: everything EV-Control Pro measured and decided.

**I found a mistake or have a wish.** Tap [[Report something]]. You see for yourself what goes with it, and you send it yourself.

**How do I keep my settings?** At [[Settings › System › Make and put back a back-up]].` }
    ],
    de: [
      { id: 'zelf', kop: 'Was mache ich selbst?', tekst: `Wenig. Du machst zwei Dinge:

- **Stecker rein**, wenn du nach Hause kommst.
- **Sorge dafür, dass deine Planung stimmt**, passend zu deiner Abfahrtszeit.

Den Rest macht EV-Control Pro. Es sucht den günstigsten Weg, dein Auto rechtzeitig voll genug zu bekommen. Zuerst mit Sonne. Danach mit den günstigsten Viertelstunden aus dem Netz. Ein Sicherheitsnetz sorgt dafür, dass das Auto rechtzeitig fertig ist.

**Beispiel.** Du kommst um 18:00 nach Hause. Der Akku steht bei 40%. Morgen um 07:30 willst du 80%. Du steckst den Stecker ein und gehst essen. Heute Nacht lädt das Auto in den günstigsten Viertelstunden.

**Das stellst du einmal ein:**

- [[Einstellungen › Auto und Wallbox › Akkugröße und voll bei]]: wie groß der Akku ist und wann das Auto als voll zählt. Standard 60 kWh und 80%.
- [[Einstellungen › Vertrag und Preise]]: dein Energievertrag. Damit rechnet die App mit dem Preis, den du wirklich zahlst.
- [[Einstellungen › Benachrichtigungen › Welche Telefone]]: wohin die Benachrichtigungen gehen.

Die Ladeleistung misst EV-Control Pro selbst. Stimmt etwas nicht, tippe in [[Einstellungen]] auf [[Meine Installation prüfen]]. Dort steht für jeden Teil, was fehlt.

**Erst nur zuschauen?** Schalte oben [[Steuern]] aus. EV-Control Pro rechnet und plant dann weiter mit, bedient deine Wallbox aber nicht.` },
      { id: 'plannen', kop: 'Planen', tekst: `Tippe in der Schaltflächenreihe auf den Namen deines Autos. Du siehst drei Dinge:

- [[Rhythmus]]: deine feste Woche. Wähle, wann das Auto fertig sein muss und wie voll. Tippe auf einen Tag, um ihn ein- oder auszuschalten oder ihm eine eigene Zeit oder einen eigenen Prozentwert zu geben.
- [[Nur dieses Mal]]: eine Ausnahme für das nächste Mal. Wähle [[Überspringen]] oder [[Andere Zeit oder %]]. Danach geht der Rhythmus von selbst weiter.
- [[Kalender]]: für einen anderen Tag oder einen Urlaub. Tippe auf einen Tag, um ihn auszuschalten, oder um einen freien Tag einzuschalten. Mit [[+ Urlaub]] schaltest du einen ganzen Zeitraum aus.

Unter [[Kommende Woche]] auf dem Hauptbildschirm siehst du, was geplant ist.

**Beispiel.** Du arbeitest Montag bis Freitag und fährst um 07:30 los. Schalte im Rhythmus diese fünf Tage ein, mit 07:30 und 80%. Am Samstag verreist du: Tippe im Kalender zweimal schnell auf Samstag und wähle 09:00 und 100%.

**Wie der Plan die Viertelstunden wählt.** Du steckst um 18:00 mit 40% ein und willst 80% um 07:30.

- **Wie viel wird gebraucht?** 40% von 60 kWh sind 24 kWh.
- **Wie viel kommt von der Sonne?** Nichts, es ist Nacht. Fährst du erst um 14:00 los, zählt die Morgensonne mit.
- **Wie lange dauert das?** Mit 11 kW etwa 9 Viertelstunden.
- **Welche 9?** Die günstigsten zwischen jetzt und 07:30.

**Darauf schaut EV-Control Pro, alle 30 Sekunden neu:**

- **1. Scheint die Sonne?** Dann lädt das Auto mit Sonne.
- **2. Ist das eine geplante Viertelstunde?** Dann lädt es aus dem Netz.
- **3. Wird die Zeit knapp?** Dann greift das Sicherheitsnetz. Das Auto lädt, egal zu welchem Preis.
- **4. Ist es fast so weit und das Ziel noch nicht erreicht?** Dann lädt es weiter bis zum Ziel. Standardmäßig prüft EV-Control Pro das in der letzten Stunde.
- **5. Ist der Strom gerade sehr günstig?** Dann nutzt es diese Chance, wenn du das eingeschaltet hast.
- **6. Ist der Akku fast leer?** Dann lädt es zuerst bis zu deinem Minimum, wenn du das eingeschaltet hast.
- **7. Nichts davon?** Dann wartet es. Im Fenster [[Bericht]] liest du, warum.

**Gut zu wissen:**

- EV-Control Pro lädt erst aus dem Netz, wenn das Auto mehr als 3% unter dem Ziel liegt. Bei einem Ziel von 80% passiert bei 78% nichts. Bei 76% schon.
- Ohne Planung ist das Ziel der Prozentwert, den du bei [[Einstellungen › Auto und Wallbox › Akkugröße und voll bei]] gewählt hast.
- Kann dein Auto seinen Ladestand nicht weitergeben? Dann trage ihn bei [[Ladestand jetzt]] ein, im Fenster deines Autos.` },
      { id: 'nu', kop: 'Jetzt laden', tekst: `Brauchst du das Auto bald? Tippe auf den Namen deines Autos. Wähle bei [[Jetzt laden bis]] einen Prozentwert und tippe auf die Schaltfläche. Das Auto lädt sofort, unabhängig von Sonne und Preis. Bei diesem Prozentwert hört es auf. Danach geht dein Rhythmus einfach weiter.

Doch nicht nötig? Tippe auf [[✕ zurück zum Rhythmus]].

**Beispiel.** Du stehst bei 35% und musst in zwei Stunden los. Du wählst 60% und tippst auf [[Jetzt laden bis]]. Das Auto fängt sofort an.

**Du kannst die Wallbox auch selbst einschalten**, mit ihrem Schalter in Home Assistant oder in ihrer eigenen App. EV-Control Pro lässt sie dann in Ruhe: bis die nächste geplante Viertelstunde beginnt, bis du sie wieder ausschaltest oder bis du den Stecker ziehst. Das Auto lädt dann meist aus dem Netz, egal zu welchem Preis. Mit [[Jetzt laden bis]] hört es bei dem Prozentwert auf, den du wählst.

**Kommst du oft mit fast leerem Akku nach Hause?** Dann schalte [[Einstellungen › Laden › Mindestladung]] ein. Standardmäßig bekommt das Auto dann innerhalb von 3 Stunden mindestens 20%, in den günstigsten Viertelstunden dieser 3 Stunden. Sind keine Preise bekannt, lädt es sofort.` },
      { id: 'zon', kop: 'Sonne', tekst: `Gibt es genug Sonne, lädt das Auto mit Sonne. Die Wallbox nutzt dafür ihren eigenen Solarmodus. Wer diesen Modus einschaltet, hängt von deiner Wallbox ab:

- **EV-Control Pro macht es**, zum Beispiel bei einer Wallbox der Marke Wallbox. Normalerweise ist der Solarmodus aus und die Wallbox pausiert. Erwartet EV-Control Pro genug Sonne, schaltet es den Solarmodus ein und startet die Wallbox. Gibt es zu wenig Sonne, geht der Modus wieder aus und die Wallbox pausiert wieder.
- **Die Wallbox macht es selbst.** Dann bleibt sie in ihrem Solarmodus und prüft selbst, ob Sonne übrig ist.

Verwendest du HPVC, bittet EV-Control Pro zuerst HPVC, die Sonne durchzulassen.

Der Ladeplan rechnet die Sonne im Voraus mit. So kaufst du keinen Strom, den die Sonne sowieso liefert. Er nutzt die vorsichtige Prognose und lässt etwas für dein Haus übrig.

**Beispiel.** Morgen ist es sonnig und du fährst um 15:00 los. Das Auto braucht 20 kWh. Die Sonne liefert voraussichtlich 12 kWh. Heute Nacht kommen dann nur 8 kWh aus dem Netz.

**Nach dem Laden aus dem Netz** bleibt die Wallbox nicht einfach an. Sonst würde das Auto still weiterladen, wenn der Strom teuer ist. EV-Control Pro beendet das Laden und prüft, ob das geklappt hat.

- **Schaltet EV-Control Pro den Solarmodus**, wie bei der Marke Wallbox? Dann bleibt der Solarmodus aus und die Wallbox pausiert. Erst wenn es genug Sonne gibt, startet EV-Control Pro sie wieder.
- **Regelt die Wallbox die Sonne selbst?** Dann schaltet EV-Control Pro sie zurück in ihren Solarmodus, sodass die nächste sonnige Stunde von selbst lädt. Läuft noch ein Ladeplan, kann sie zuerst bis zur nächsten geplanten Viertelstunde pausieren.

**Sonne und Netz zugleich.** Bei manchen Wallboxen kann EV-Control Pro den Ladestrom einstellen. Das Auto lädt dann langsamer, solange die Sonne scheint, damit mehr von deinen Modulen kommt. Das passiert nur, wenn das Auto trotzdem rechtzeitig fertig ist. Du musst dafür nichts einschalten.

**Drei Phasen.** Manche Wallboxen starten erst, wenn auf jeder Phase genug Sonne übrig ist. Wählst du die Sensoren bei [[Einstellungen › Zähler und Solar › Leistung je Phase]], misst EV-Control Pro, welche Phase deine Wallbox bremst. Das ist nur ein Rat.

In [[Solarprognose]] siehst du, wann das Auto heute und morgen mit Sonne laden kann. Willst du nicht mit Sonne laden? Dann schalte [[Einstellungen › Laden › Laden mit Sonne]] aus. Regelt die Wallbox die Sonne selbst, schalte ihren Solarmodus auch in der App der Wallbox aus.` },
      { id: 'prijzen', kop: 'Preise', tekst: `Die Strompreise für morgen kommen meist zwischen 13:00 und 14:00. Vorher kennt sie niemand.

**Fährst du erst nach dem letzten bekannten Preis los?** Bleibt dann noch genug Zeit, wartet EV-Control Pro auf die neuen Preise. Auf dem Hauptbildschirm steht dann, bis wann es wartet. Ist die Zeit nicht da, plant es schon mit erwarteten Preisen.

**Erwartete Preise** macht EV-Control Pro aus deinen eigenen Preisen der letzten zwei Wochen und der Sonne von morgen. Das wird von selbst besser:

- **Am ersten Tag:** Es gibt noch keine Prognose. Das Sicherheitsnetz sorgt dafür, dass das Auto trotzdem fertig ist.
- **Nach einem vollen Tag:** eine grobe Schätzung.
- **Nach drei Tagen:** ein Durchschnitt dieser Tage.
- **Nach zwei Wochen:** ein Durchschnitt von zwei vollen Wochen.

Ein bekannter Preis geht vor. Ein erwarteter Preis gewinnt nur, wenn er mindestens 2 Cent pro kWh niedriger ist. Sind die echten Preise da, nutzt der Plan diese.

**Günstige Momente.** Mit [[Einstellungen › Laden › Günstige Momente]] lädt das Auto auch außerhalb deiner Planung, sobald der Preis unter deine Grenze fällt. Standardmäßig ist das aus. Deckt die Sonne es später am Tag, lässt EV-Control Pro die Chance aus.

**Beispiel.** Deine Grenze ist 5 Cent. Am Sonntag um 13:00 kostet Strom 3 Cent und es ist bewölkt. Das Auto lädt bis zu dem Prozentwert, bei dem es als voll zählt.

Hast du einen festen Vertrag? Dann wählt EV-Control Pro vor allem Sonne, und bei einem Zweitarif die günstigen Stunden.` },
      { id: 'batterij', kop: 'Hausbatterie', tekst: `Nur wenn du eine Hausbatterie hast. EV-Control Pro steuert die Hausbatterie nie selbst. Es liest nur, wie voll sie ist und ob sie lädt.

**Das Problem.** An einem sonnigen Morgen nimmt die Hausbatterie zuerst die ganze Sonne. Die Wallbox sieht dann nichts übrig und wartet.

**Die Lösung.** Schalte [[Einstellungen › Laden › Hausbatterie und Auto (Kickstart)]] ein. Gibt es heute genug Sonne für beide, gibt EV-Control Pro der Wallbox einen Schubs. Die Hausbatterie macht Platz und das Auto lädt mit Sonne. Reicht die Sonne später am Tag gerade noch für die Hausbatterie, hört das Auto auf. So ist die Batterie am Abend voll.

**Beispiel.** Es ist 10:00. Die Hausbatterie braucht noch 4 kWh und heute bleiben noch 15 kWh Sonne übrig. Das Auto darf anfangen.

- Während des Schubses kann die Hausbatterie dem Auto ganz kurz etwas Strom geben. Das ist normal.
- Standardmäßig passiert das höchstens 1 Mal pro Tag. Du kannst die Zahl selbst höher stellen. Dazwischen liegt immer eine halbe Stunde.
- Es passiert nicht, während ein Ladeplan lädt, und nicht nach Sonnenuntergang.
- Schaltet EV-Control Pro den Solarmodus deiner Wallbox, wie bei der Marke Wallbox? Dann läuft es immer so, auch wenn diese Einstellung aus ist. Trage deine Hausbatterie dann vollständig ein. Ist sie nur halb eingetragen, lädt das Auto nicht mit Sonne.

Trage bei [[Einstellungen › Hausbatterie]] den Ladestand, die Leistung und die Größe ein.

**Experiment:** [[Auto aus der Hausbatterie]]. Das Auto lädt dann nachts aus der Hausbatterie, wenn Batterijplan Pro dafür Platz gibt. Du schaltest es bei [[Einstellungen › Experimente]] ein.` },
      { id: 'kosten', kop: 'Kosten', tekst: `**Was wird es kosten?** Das steht auf dem Hauptbildschirm, bei den erwarteten Ladekosten. Der Betrag zählt nur den Strom aus dem Netz, der wirklich geplant ist.

**Was hat es gekostet?** Tippe auf [[Kosten]]. Du wählst Tage, Wochen, Monate, Quartale oder ein Jahr. Du siehst, wie viel ins Auto ging, wie viel davon von der Sonne und wie viel aus dem Netz kam, und was es gekostet hat.

- **Aus dem Netz:** der Preis dieser Viertelstunde, mit deinem eigenen Vertrag.
- **Von der Sonne:** was du für diesen Strom bekommen hättest, wenn du ihn eingespeist hättest.

**Beispiel.** Du lädst 10 kWh: 4 von der Sonne und 6 aus dem Netz. Das Netz kostet 20 Cent und Einspeisen bringt 5 Cent. Dann kostete das Laden € 1,20 aus dem Netz und € 0,20 von der Sonne.

Mit [[In Tabelle exportieren (CSV)]] ganz unten legst du den gewählten Zeitraum in eine Datei, zum Beispiel für Excel. Die Beträge stehen in der Währung deiner Preise.

Stimmt ein Betrag nicht? Schau zuerst bei [[Einstellungen › Vertrag und Preise]].` },
      { id: 'telefoon', kop: 'Telefon und Uhr', tekst: `Du nutzt die App von Home Assistant, auch wenn du nicht zu Hause bist.

**Benachrichtigungen.** Wähle dein Telefon bei [[Einstellungen › Benachrichtigungen › Welche Telefone]] und sende einen Test. Du bekommst eine Nachricht, wenn das Ziel nicht erreicht ist, wenn die Wallbox nicht tut, was sie soll, und wenn das Auto außerhalb des Plans lädt. Je Art schaltest du es bei [[Einstellungen › Benachrichtigungen › Warnungen je Art]] aus.

- [[Einstellungen › Benachrichtigungen › Erinnerung: Auto anschließen]]: eine Nachricht, wenn morgen geladen werden muss und der Stecker noch nicht steckt. Standardmäßig um 22:00.
- [[Einstellungen › Benachrichtigungen › Tägliches Update]]: eine Nachricht pro Tag mit dem Ladestand, dem nächsten Plan und der Sonne. Standardmäßig aus.

**Widget oder Uhr.** Lege den Sensor "Zusammenfassung für Telefon und Uhr" als Widget auf dein Telefon oder als Komplikation auf deine Apple Watch. Du siehst den Ladestand, das Ziel und was das Auto macht. Auf einem iPhone aktualisiert er sich höchstens alle 20 Minuten.

**Android.** Lege denselben Sensor in ein Widget. Mit einem Widget oder einer Kachel für eine Schaltfläche startest du zum Beispiel jetzt laden oder überspringst einen Tag.

**Siri oder Kurzbefehle.** Mache einen Kurzbefehl mit einer Aktion von Home Assistant, zum Beispiel "EV-Control Pro: Ladeplan festlegen" oder "EV-Control Pro: Jetzt laden".

**Beispiel.** Du nennst den Kurzbefehl "Lade das Auto". Du sagst "Hey Siri, lade das Auto" und das Laden beginnt.` },
      { id: 'situaties', kop: 'Situationen', tekst: `**Ich fahre jeden Werktag zur Arbeit.** Schalte diese Tage in deinem [[Rhythmus]] ein. Stecker rein, wenn du nach Hause kommst. Fertig.

**Am Samstag verreise ich.** Tippe im [[Kalender]] zweimal schnell auf Samstag. Wähle die Zeit und 100%. Der Rhythmus bleibt, wie er war.

**Morgen habe ich frei.** Tippe bei [[Nur dieses Mal]] auf [[Überspringen]].

**Das Auto bleibt ein paar Tage zu Hause.** Du musst nichts tun. Das Auto lädt mit Sonne und nutzt günstige Momente, wenn du sie eingeschaltet hast.

**Ich fahre in den Urlaub.** Tippe im Kalender auf [[+ Urlaub]], dann auf den ersten und den letzten Tag. Danach geht der Rhythmus von selbst weiter. Laden mit Sonne läuft einfach weiter.

**Ich komme aus dem Urlaub zurück und will dann ein volles Auto.** Lass den Urlaub einen Tag früher enden oder schalte diesen Tag im Kalender ein.

**Ich komme mit fast leerem Akku nach Hause.** Nutze [[Jetzt laden bis]] oder schalte [[Einstellungen › Laden › Mindestladung]] ein.

**Ich habe spät eingesteckt. Reicht die Zeit noch?** EV-Control Pro prüft das ständig. Reicht die Zeit gerade noch, startet es sofort. Klappt es trotzdem nicht, bekommst du zu deiner Abfahrtszeit eine Nachricht, wie weit das Auto gekommen ist.

**Morgen wird es sonnig.** Der Plan rechnet diese Sonne schon mit und kauft weniger aus dem Netz.

**Die Preise für morgen sind noch nicht da.** Das ist vor 14:00 normal. Siehe das Kapitel Preise.

**Meine Hausbatterie nimmt die ganze Sonne.** Siehe das Kapitel Hausbatterie.

**Wir haben zwei Autos.** Jedes Auto hat eine eigene Schaltfläche und einen eigenen Rhythmus. EV-Control Pro prüft, wer wann laden kann. Teilen sie sich eine Wallbox, steht auf dem Hauptbildschirm, wann du das Kabel umsteckst, und du bekommst eine Erinnerung.` },
      { id: 'vragen', kop: 'Fragen', tekst: `**Warum lädt mein Auto jetzt nicht?** Schau auf den Hauptbildschirm. Dort steht, wann es lädt und warum. Mehr steht im [[Bericht]], ganz oben unter "Dein Auto jetzt".

**Warum hört mein Auto bei 80% auf?** Viele Autos haben selbst eine Grenze. Liegt sie unter deinem Ziel, hört die Wallbox von selbst auf. Wähle ein niedrigeres Ziel oder erhöhe die Grenze im Auto.

**Die Wallbox reagiert nicht.** Manche Wallboxen arbeiten über das Internet und reagieren erst nach ein bis zwei Minuten. EV-Control Pro prüft, ob der Befehl geklappt hat, und versucht es sonst erneut. Klappt das Pausieren nach 5 Minuten noch nicht, bekommst du eine Nachricht. EV-Control Pro versucht es weiter.

**Das Auto startet dreimal nicht.** Dann hört EV-Control Pro für diesen Ladeplan auf und du bekommst eine Nachricht. Prüfe, ob der Stecker richtig sitzt und ob das Auto laden will. Kurz vor deiner Abfahrt versucht es das noch einmal.

**Home Assistant wurde neu gestartet.** Das macht nichts. EV-Control Pro nutzt den letzten Plan noch 10 Minuten. Manche Werte sind zuerst leer. Nach einer Viertelstunde sollte alles wieder da sein. Steht dann noch eine orange Zeile auf dem Hauptbildschirm, tippe darauf.

**Wo sehe ich, was EV-Control Pro macht?**

- Der Hauptbildschirm: der Plan jedes Autos, der Preis, die Sonne und der Akku.
- [[Solarprognose]]: wie viel Sonne kommt und wie viel wirklich kam.
- [[Kosten]]: was ins Auto ging und was es gekostet hat.
- [[Bericht]]: alles, was EV-Control Pro gemessen und entschieden hat.

**Ich habe einen Fehler gefunden oder einen Wunsch.** Tippe auf [[Etwas melden]]. Du siehst selbst, was mitgeht, und du schickst es selbst ab.

**Wie bewahre ich meine Einstellungen auf?** Bei [[Einstellungen › System › Sicherung erstellen und zurücksetzen]].` }
    ]
  };
  var MEER = { nl: 'Alle details staan in de handleiding op GitHub', en: 'All details are in the manual on GitHub', de: 'Alle Details stehen in der Anleitung auf GitHub' };

  function taalVan(cfg, h) {
    var l = String((cfg && cfg.taal) || (h && (h.locale && h.locale.language || h.language)) || 'en').slice(0, 2).toLowerCase();
    return TEKST[l] ? l : 'en';
  }
  function html(taal) {
    var B = window.HescBasis;
    return '<nav class="gaNaar">' + TEKST[taal].map(function (d) { return '<button type="button" data-naar="' + d.id + '">' + B.esc(d.kop) + '</button>'; }).join('') + '</nav>'
      + TEKST[taal].map(function (d) { return '<section data-deel="' + d.id + '"><h3 tabindex="-1">' + B.esc(d.kop) + '</h3>' + B.eenvoudigeTekst(d.tekst.replace(/\[\[(.+?)\]\]/g, function (_, n) { return '**' + n + '**'; })) + '</section>'; }).join('')
      + '<p class="meer"><a href="' + B.REPO + '/blob/main/' + README[taal] + '" target="_blank" rel="noopener noreferrer">' + MEER[taal] + '</a></p>';
  }
  var CSS = ':host{display:block}.u{max-width:760px;font-size:14px;line-height:1.55;color:var(--primary-text-color);overflow-wrap:anywhere}'
    + '.gaNaar{display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 14px}.gaNaar button{font:inherit;font-size:13px;color:var(--primary-text-color);background:transparent;border:1px solid var(--evc-rand,var(--divider-color));border-radius:999px;padding:7px 13px;min-height:34px;cursor:pointer}'
    + '.gaNaar button:hover{border-color:var(--primary-color)}.gaNaar button:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}'
    + 'section{border-top:1px solid var(--evc-rand,var(--divider-color));padding:14px 0 6px;scroll-margin-top:52px}h3{font-size:16px;font-weight:600;margin:0 0 8px;outline:none}p{margin:0 0 10px}ul{margin:0 0 10px;padding-left:20px}li{margin:3px 0}b{font-weight:600}.meer{margin-top:14px}a{color:var(--primary-color)}'
    + '.blad{margin:0 auto;padding:18px 16px 40px;box-sizing:border-box}@media (pointer:coarse){.gaNaar button{min-height:40px}}';
  class HescHandleiding extends HTMLElement {
    setConfig(c) { this._c = c || {}; this._taal = null; if (this._h) this._teken(); }
    set hass(h) { this._h = h; this._teken(); }
    getCardSize() { return 12; }
    _teken() {
      var taal = taalVan(this._c, this._h), zelf = this; if (taal === this._taal || !window.HescBasis) return; this._taal = taal;
      if (!this.shadowRoot) {
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.addEventListener('click', function (e) { var b = e.target.closest('[data-naar]'); if (!b) return; var s = zelf.shadowRoot.querySelector('[data-deel="' + b.dataset.naar + '"]'); s.scrollIntoView({ block: 'start' }); s.querySelector('h3').focus({ preventScroll: true }); });
      }
      this.shadowRoot.innerHTML = '<style>' + CSS + '</style><div class="u' + (this._c.taal ? ' blad' : '') + '" lang="' + taal + '">' + html(taal) + '</div>';
    }
  }
  window.HescHandleiding = { TEKST: TEKST, html: html };
  // Home Assistant swaps the browser's list of elements for its own while it starts. An element that was put in the list before that is lost: an empty place or an error card. So wait until Home Assistant itself is there (at most 20 s), as hesc-cards.js does.
  (function wacht(n) {
    if (n < 400 && document.querySelector('home-assistant') && !window.customElements.get('home-assistant')) { setTimeout(function () { wacht(n + 1); }, 50); return; }
    if (!customElements.get('hesc-handleiding')) customElements.define('hesc-handleiding', HescHandleiding);
  })(0);
})();
