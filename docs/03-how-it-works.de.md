# 03 · So funktioniert es

*[Zurück zur README](../README.de.md) · English: [03-how-it-works.md](03-how-it-works.md) · Nederlands: [03-how-it-works.nl.md](03-how-it-works.nl.md)*

## An, aus und Schatten

| Schalter | Was er tut |
|---|---|
| **EV-Control Pro an oder aus** (*Einstellungen › Laden*) | Hauptschalter. Aus = EV-Control Pro tut nichts. |
| **Steuern oder Schatten** (*Einstellungen › Laden* und der Schalter *Steuern* oben) | Schatten = EV-Control Pro rechnet und zeigt, was es tun würde, steuert aber nichts. |
| **Dieses Auto steuern** (*Einstellungen › Laden*, pro Auto) | Aus = EV-Control Pro plant noch für dieses Auto, steuert aber dieses Auto und seine eigene Wallbox nicht. Ein anderes Auto macht einfach weiter. |

## Wie der Plan die Viertelstunden wählt

Du steckst um 18:00 mit 40% ein und willst 80% um 07:30.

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
- **7. Nichts davon?** Dann wartet es. Im Fenster **Bericht** liest du, warum.

**Gut zu wissen:**

- EV-Control Pro lädt erst aus dem Netz, wenn das Auto mehr als 3% unter dem Ziel liegt. Bei einem Ziel von 80% passiert bei 78% nichts. Bei 76% schon.
- Ohne Planung ist das Ziel der Prozentwert, den du bei **Einstellungen › Auto und Wallbox › Akkugröße und voll bei** gewählt hast.
- Kann dein Auto seinen Ladestand nicht weitergeben? Dann trage ihn bei **Ladestand jetzt** ein, im Fenster deines Autos.

## Sonne

Gibt es genug Sonne, lädt das Auto mit Sonne. Die Wallbox nutzt dafür ihren eigenen Solarmodus. Wer diesen Modus einschaltet, hängt von deiner Wallbox ab:

- **EV-Control Pro macht es**, zum Beispiel bei einer Wallbox der Marke Wallbox. Normalerweise ist der Solarmodus aus und die Wallbox pausiert. Erwartet EV-Control Pro genug Sonne, schaltet es den Solarmodus ein und startet die Wallbox. Gibt es zu wenig Sonne, geht der Modus wieder aus und die Wallbox pausiert wieder.
- **Die Wallbox macht es selbst.** Dann bleibt sie in ihrem Solarmodus und prüft selbst, ob Sonne übrig ist.

Verwendest du HPVC, bittet EV-Control Pro zuerst HPVC, die Sonne durchzulassen.

Der Ladeplan rechnet die Sonne im Voraus mit. So kaufst du keinen Strom, den die Sonne sowieso liefert. Er nutzt die vorsichtige Prognose und lässt etwas für dein Haus übrig.

**Beispiel.** Morgen ist es sonnig und du fährst um 15:00 los. Das Auto braucht 20 kWh. Die Sonne liefert voraussichtlich 12 kWh. Heute Nacht kommen dann nur 8 kWh aus dem Netz.

**Nach dem Laden aus dem Netz** bleibt die Wallbox nicht einfach an. Sonst würde das Auto still weiterladen, wenn der Strom teuer ist. EV-Control Pro beendet das Laden und prüft, ob das geklappt hat.

- **Schaltet EV-Control Pro den Solarmodus**, wie bei der Marke Wallbox? Dann bleibt der Solarmodus aus und die Wallbox pausiert. Erst wenn es genug Sonne gibt, startet EV-Control Pro sie wieder.
- **Regelt die Wallbox die Sonne selbst?** Dann schaltet EV-Control Pro sie zurück in ihren Solarmodus, sodass die nächste sonnige Stunde von selbst lädt. Läuft noch ein Ladeplan, kann sie zuerst bis zur nächsten geplanten Viertelstunde pausieren.

**Sonne und Netz zugleich.** Bei manchen Wallboxen kann EV-Control Pro den Ladestrom einstellen. Das Auto lädt dann langsamer, solange die Sonne scheint, damit mehr von deinen Modulen kommt. Das passiert nur, wenn das Auto trotzdem rechtzeitig fertig ist. Du musst dafür nichts einschalten.

**Drei Phasen.** Manche Wallboxen starten erst, wenn auf jeder Phase genug Sonne übrig ist. Wählst du die Sensoren bei **Einstellungen › Zähler und Solar › Leistung je Phase**, misst EV-Control Pro, welche Phase deine Wallbox bremst. Das ist nur ein Rat.

In **Solarprognose** siehst du, wann das Auto heute und morgen mit Sonne laden kann. Willst du nicht mit Sonne laden? Dann schalte **Einstellungen › Laden › Laden mit Sonne** aus. Regelt die Wallbox die Sonne selbst, schalte ihren Solarmodus auch in der App der Wallbox aus.

## Preise

Die Strompreise für morgen kommen meist zwischen 13:00 und 14:00. Vorher kennt sie niemand.

**Fährst du erst nach dem letzten bekannten Preis los?** Bleibt dann noch genug Zeit, wartet EV-Control Pro auf die neuen Preise. Auf dem Hauptbildschirm steht dann, bis wann es wartet. Ist die Zeit nicht da, plant es schon mit erwarteten Preisen.

**Erwartete Preise** macht EV-Control Pro aus deinen eigenen Preisen der letzten zwei Wochen und der Sonne von morgen. Das wird von selbst besser:

- **Am ersten Tag:** Es gibt noch keine Prognose. Das Sicherheitsnetz sorgt dafür, dass das Auto trotzdem fertig ist.
- **Nach einem vollen Tag:** eine grobe Schätzung.
- **Nach drei Tagen:** ein Durchschnitt dieser Tage.
- **Nach zwei Wochen:** ein Durchschnitt von zwei vollen Wochen.

Ein bekannter Preis geht vor. Ein erwarteter Preis gewinnt nur, wenn er mindestens 2 Cent pro kWh niedriger ist. Sind die echten Preise da, nutzt der Plan diese.

**Günstige Momente.** Mit **Einstellungen › Laden › Günstige Momente** lädt das Auto auch außerhalb deiner Planung, sobald der Preis unter deine Grenze fällt. Standardmäßig ist das aus. Deckt die Sonne es später am Tag, lässt EV-Control Pro die Chance aus.

**Beispiel.** Deine Grenze ist 5 Cent. Am Sonntag um 13:00 kostet Strom 3 Cent und es ist bewölkt. Das Auto lädt bis zu dem Prozentwert, bei dem es als voll zählt.

Hast du einen festen Vertrag? Dann wählt EV-Control Pro vor allem Sonne, und bei einem Zweitarif die günstigen Stunden.

## Hausbatterie

Nur wenn du eine Hausbatterie hast. EV-Control Pro steuert die Hausbatterie nie selbst. Es liest nur, wie voll sie ist und ob sie lädt.

**Das Problem.** An einem sonnigen Morgen nimmt die Hausbatterie zuerst die ganze Sonne. Die Wallbox sieht dann nichts übrig und wartet.

**Die Lösung.** Schalte **Einstellungen › Laden › Hausbatterie und Auto (Kickstart)** ein. Gibt es heute genug Sonne für beide, gibt EV-Control Pro der Wallbox einen Schubs. Die Hausbatterie macht Platz und das Auto lädt mit Sonne. Reicht die Sonne später am Tag gerade noch für die Hausbatterie, hört das Auto auf. So ist die Batterie am Abend voll.

**Beispiel.** Es ist 10:00. Die Hausbatterie braucht noch 4 kWh und heute bleiben noch 15 kWh Sonne übrig. Das Auto darf anfangen.

- Während des Schubses kann die Hausbatterie dem Auto ganz kurz etwas Strom geben. Das ist normal.
- Standardmäßig passiert das höchstens 1 Mal pro Tag. Du kannst die Zahl selbst höher stellen. Dazwischen liegt immer eine halbe Stunde.
- Es passiert nicht, während ein Ladeplan lädt, und nicht nach Sonnenuntergang.
- Schaltet EV-Control Pro den Solarmodus deiner Wallbox, wie bei der Marke Wallbox? Dann läuft es immer so, auch wenn diese Einstellung aus ist. Trage deine Hausbatterie dann vollständig ein. Ist sie nur halb eingetragen, lädt das Auto nicht mit Sonne.

Trage bei **Einstellungen › Hausbatterie** den Ladestand, die Leistung und die Größe ein.

**Experiment:** **Auto aus der Hausbatterie**. Das Auto lädt dann nachts aus der Hausbatterie, wenn Batterijplan Pro dafür Platz gibt. Du schaltest es bei **Einstellungen › Experimente** ein.

## Kosten

**Was wird es kosten?** Das steht auf dem Hauptbildschirm, bei den erwarteten Ladekosten. Der Betrag zählt nur den Strom aus dem Netz, der wirklich geplant ist.

**Was hat es gekostet?** Tippe auf **Kosten**. Du wählst Tage, Wochen, Monate, Quartale oder ein Jahr. Du siehst, wie viel ins Auto ging, wie viel davon von der Sonne und wie viel aus dem Netz kam, und was es gekostet hat.

- **Aus dem Netz:** der Preis dieser Viertelstunde, mit deinem eigenen Vertrag.
- **Von der Sonne:** was du für diesen Strom bekommen hättest, wenn du ihn eingespeist hättest.

**Beispiel.** Du lädst 10 kWh: 4 von der Sonne und 6 aus dem Netz. Das Netz kostet 20 Cent und Einspeisen bringt 5 Cent. Dann kostete das Laden € 1,20 aus dem Netz und € 0,20 von der Sonne.

Mit **In Tabelle exportieren (CSV)** ganz unten legst du den gewählten Zeitraum in eine Datei, zum Beispiel für Excel. Die Beträge stehen in der Währung deiner Preise.

Stimmt ein Betrag nicht? Schau zuerst bei **Einstellungen › Vertrag und Preise**.

## Wallbox-Steuerung und Stromvertrag

**Wallbox-Steuerung.** Mit Start/Stopp-Schalter und Solarmodus schaltet EV-Control Pro beides in fester Reihenfolge: erst den Solarmodus, dann starten; Solarmodus aus, dann pausieren. Netzladen läuft mit ausgeschaltetem Solarmodus, nachts mit vollem Strom. Lädt EV-Control Pro nicht, ist die Wallbox pausiert. Einschalten von Hand wird respektiert, bis das Auto abgesteckt wird oder die nächste geplante Viertelstunde beginnt. Klappt Pausieren oder Fortsetzen nicht, versucht EV-Control Pro es erneut und meldet es aufs Handy.

**Solarladen** gibt EV-Control Pro bei so einer Wallbox selbst frei; der Kickstart-Schalter ist dafür nicht nötig. Mit dem Schalter *Laden mit Sonne* (standardmäßig an) schaltest du es aus; der Plan rechnet dann keine Sonne ein. Mit Hausbatterie: wenn heute mehr Sonne übrig ist, als die Hausbatterie noch braucht, und die Prognose für jetzt die Startschwelle erreicht (*Einstellungen › Laden › Startschwellen für Sonne*); höchstens so viele Freigaben pro Tag, wie du bei *Hausbatterie und Auto (Kickstart)* einstellst (Standard 1). Ohne Hausbatterie (keine Sensoren und keine Größe eingetragen): sobald diese Prognose die Startschwelle erreicht, ohne Tagesgrenze. Zwischen zwei Freigaben liegen immer 30 Minuten. Ohne Solarprognose (alle Prognosefelder leer) und ohne Hausbatterie richtet sich EV-Control Pro nach der gemessenen Solarleistung oder nach der Einstrahlung deiner Wetterstation. Mit Hausbatterie ist die Prognose für heute nötig. Hast du eine Prognose für heute gewählt, wähle auch *Erwartete Leistung jetzt* (*Einstellungen › Zähler und Solar*).

**Stromvertrag** (*Einstellungen › Vertrag und Preise*): dynamisch oder fest, Anbieterprofile und Einspeiseregeln. Planung und Kosten rechnen mit dem, was du wirklich zahlst. Mit Batterijplan Pro und aktiver EMS-Verbindung in beiden gibst du den Vertrag nur in Batterijplan Pro ein und änderst ihn auch nur dort; EV-Control Pro zeigt ihn.

## Deine Daten

Planen und Steuern passieren in deinem eigenen Home Assistant. EV-Control Pro sendet nie von selbst einen Bericht oder eine Fehlermeldung an den Hersteller: Bei **Etwas melden** siehst du vorher, was mitgeht, und du versendest es selbst.

Weiter: [04 · Wartung und Aktualisieren](04-maintenance.de.md)
