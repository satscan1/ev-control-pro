# 02 · Der Bildschirm

*[Zurück zur README](../README.de.md) · English: [02-screen.md](02-screen.md) · Nederlands: [02-screen.nl.md](02-screen.nl.md)*

Die Beträge im Bild sind Beispielzahlen.

Das Panel folgt der Sprache deines Home-Assistant-Profils: Niederländisch, Deutsch, und Englisch für alle anderen Sprachen. Namen deiner eigenen Geräte kommen aus Home Assistant.

## Hauptbildschirm

<p align="center"><img src="images/overview-numbered-de.webp" width="95%" alt="EV-Control Pro: der Hauptbildschirm mit Nummern"></p>

1. **Steuern**: EV-Control Pro steuert die Wallbox oder schaut nur zu.
2. **Mit EMS verbinden**: Verbindung mit deinen anderen Apps.
3. **Schaltflächen**: Planung pro Auto, Kosten, Solarprognose, Einstellungen, Bericht, Anleitung, Etwas melden und Discord.
4. **Pro Auto**: wann es lädt, von wie viel auf wie viel Prozent, was es kostet und ob es eingesteckt ist.
5. **Preis jetzt**: der Preis dieser Viertelstunde oder Stunde, alles inklusive, darunter was das geplante Laden im Schnitt pro kWh kostet.
6. **Erwartete Ladekosten zusammen**: was das geplante Laden kostet, darunter der Betrag pro Auto.
7. **Akku jetzt → Ziel**: Ladestand jedes Autos jetzt und wohin es geht.
8. **Diagramm**: Strompreis, Akku jedes Autos und die Solarprognose, von jetzt bis morgen.
9. **Balken unter dem Diagramm**: pro Viertelstunde, wann jedes Auto lädt.
10. **Kommende Woche**: pro Auto die Abfahrtszeit und der gewünschte Ladestand pro Tag.

Fehlt etwas? Dann steht über dem Diagramm eine Zeile, was es ist. Tippe darauf, um es zu beheben.

Ist das Experiment **Auto aus der Hausbatterie** an, gibt es oben rechts eine weitere Schaltfläche: was Batterijplan Pro heute Nacht aus der Hausbatterie für das Auto freigibt und wann das Auto daraus lädt. Standardmäßig aus; einschalten unter *Einstellungen › Experimente*.

Oben eine Reihe Schaltflächen: **Steuern**, **Mit EMS verbinden**, die Planung pro Auto, **Kosten**, **Solarprognose**, **Einstellungen**, **Bericht**, **Anleitung**, **Etwas melden** und **Discord**. Jede öffnet ein Fenster auf dem Hauptbildschirm.

**Heute und morgen** — links ein kurzer Brief pro Auto (wann es lädt, mit Sonne oder Netz, bis wie viel % und was es kostet), rechts die Grafik mit Solarprognose, Preis und den Ladezeiten pro Auto. **Kommende Woche** — pro Auto die nächsten sieben Tage; tippe ein Auto oder einen Tag an, um die Planung zu öffnen.

<p align="center"><img src="screenshots/de/01-overview.webp" width="95%" alt="Übersicht"></p>

## Planung

<p align="center"><img src="screenshots/de/02-planning-car-1.webp" width="95%" alt="Planung des blauen Autos"></p>

<p align="center"><img src="screenshots/de/03-planning-car-2.webp" width="95%" alt="Planung des roten Autos"></p>

- **Rhythmus** — eine Standard-Fertigzeit und Akku-%, pro Wochentag an oder aus, oder mit eigener Zeit oder %.
- **Nur dieses Mal** — das nächste Mal überspringen, oder eine andere Zeit oder %.
- **Kalender** — einzelne freie oder zusätzliche Tage, und Urlaub (vom ersten bis zum letzten Tag ziehen). Mit Doppeltipp bekommt ein zusätzlicher Tag eine eigene Zeit oder eigene Akku-%. Am Handy: **+ Urlaub**, dann den ersten und den letzten Tag antippen.
- **Jetzt laden bis** — wähle einen Prozentwert und lade sofort, unabhängig von Sonne und Preis.
- **Akkustand jetzt** — trage den Stand selbst ein, wenn das Auto ihn nicht weitergeben kann.
- **Erinnerung: Auto anschließen** — eine Erinnerung, wenn das Auto abends nicht an der Wallbox hängt.

**Jetzt laden ist geschützt.** Die Pfeile wählen nur das Ziel. EV-Control Pro lädt erst aus dem Netz, wenn du auf **Jetzt laden bis** tippst und es mit **Start** bestätigst. Stoppen geht immer.

**Beispiel.** Du arbeitest Montag bis Freitag und fährst um 07:30 los. Schalte im Rhythmus diese fünf Tage ein, mit 07:30 und 80%. Am Samstag verreist du: Tippe im Kalender zweimal schnell auf Samstag und wähle 09:00 und 100%.

## Jetzt laden

Brauchst du das Auto bald? Tippe auf den Namen deines Autos. Wähle bei **Jetzt laden bis** einen Prozentwert und tippe auf die Schaltfläche. Das Auto lädt sofort, unabhängig von Sonne und Preis. Bei diesem Prozentwert hört es auf. Danach geht dein Rhythmus einfach weiter.

Doch nicht nötig? Tippe auf **✕ zurück zum Rhythmus**.

**Beispiel.** Du stehst bei 35% und musst in zwei Stunden los. Du wählst 60% und tippst auf **Jetzt laden bis**. Das Auto fängt sofort an.

**Du kannst die Wallbox auch selbst einschalten**, mit ihrem Schalter in Home Assistant oder in ihrer eigenen App. EV-Control Pro lässt sie dann in Ruhe: bis die nächste geplante Viertelstunde beginnt, bis du sie wieder ausschaltest oder bis du den Stecker ziehst. Das Auto lädt dann meist aus dem Netz, egal zu welchem Preis. Mit **Jetzt laden bis** hört es bei dem Prozentwert auf, den du wählst.

**Kommst du oft mit fast leerem Akku nach Hause?** Dann schalte **Einstellungen › Laden › Mindestladung** ein. Standardmäßig bekommt das Auto dann innerhalb von 3 Stunden mindestens 20%, in den günstigsten Viertelstunden dieser 3 Stunden. Sind keine Preise bekannt, lädt es sofort.

## Kosten

<p align="center"><img src="screenshots/de/04-costs.webp" width="95%" alt="Kosten"></p>

**Du siehst:** was das Laden gekostet hat, pro Tag, Woche, Monat, Quartal und Jahr, aus Sonne und aus dem Netz; bei zwei Autos pro Auto. Der Monat erscheint als Kalender. Der Wert der Sonne ist der Einspeisepreis aus deinem Stromvertrag. Laden außerhalb des Plans zählt mit. **In Tabelle exportieren (CSV)** lädt den angezeigten Zeitraum herunter.

**Du tust:** wähle oben einen Zeitraum. Stimmt ein Betrag nicht, schau bei **Einstellungen › Vertrag und Preise**.

## Solarprognose

<p align="center"><img src="screenshots/de/05-solar-forecast.webp" width="95%" alt="Solarprognose"></p>

**Du siehst:** erwartete gegen tatsächliche Sonne, und wann das Auto mit Solarstrom laden kann.

**Du tust:** sieh nach, wann das Auto mit Sonne laden kann. Du musst nichts einstellen.

## Einstellungen

<p align="center"><img src="screenshots/de/06-settings.webp" width="95%" alt="Einstellungen als Kacheln"></p>

Neun Kacheln; tippe auf eine Kachel, um sie zu öffnen:

- **Auto und Wallbox** — Name und Farbe, Akkugröße, Ladestand, Typ der Wallbox und ihre Sensoren. Hier fügst du auch ein Auto oder eine Wallbox hinzu oder entfernst sie.
- **Laden** — EV-Control Pro an oder aus, Steuern oder Schatten, pro Auto, ob EV-Control Pro es steuert, Laden mit Sonne, günstige Momente, Mindestladung und Hausbatterie und Auto (Kickstart).
- **Vertrag und Preise** — Lieferant, Art des Vertrags, Einspeisung, Preisquelle, MwSt. und Energiesteuer.
- **Zähler und Solar** — Stromzähler, Solaranlage, Solarprognose, HPVC und deine eigene Wetterstation.
- **Hausanschluss** — Hauptsicherung, Lastmanagement und wie viel die Wallbox höchstens ziehen darf.
- **Hausbatterie** — Ladestand, Leistung und Größe.
- **Benachrichtigungen** — welche Telefone, Erinnerungen, das tägliche Update und Warnungen je Art.
- **System** — Mit EMS verbinden, Sicherung, den ersten Start erneut durchlaufen und die Farben.
- **Experimente** — neue Funktionen zum Ausprobieren, standardmäßig aus.

**Suchen** oben findet eine Einstellung nach ihrem Namen oder nach einem anderen Wort dafür. **Meine Installation prüfen** zeigt je Teil, was EV-Control Pro jetzt liest, mit einer Schaltfläche **Beheben**, wenn etwas fehlt. Was du selten brauchst, steht hinter *Mehr*. Eine Änderung wird sofort gespeichert und lässt sich rückgängig machen.

**Sensoren wählen.** Tippe auf ein Sensorfeld: du bekommst eine kurze Liste, oben die aktuelle Wahl und der **Vorschlag** von EV-Control Pro. Nach OK speichert EV-Control Pro sofort. Die Modi deiner Wallbox für *Laden mit Sonne* und *kein Auto* hakst du an.

## Bericht

<p align="center"><img src="screenshots/de/07-report.webp" width="95%" alt="Bericht"></p>

**Du siehst:** zuerst dein Auto: wie es ihm jetzt geht, der Ladeplan, die Ladevorgänge, die Kosten pro Tag und die Wallbox. Danach, wie das Laden mit Sonne lief, pro Tag, mit Empfehlung.

**Du tust:** lies, warum das Auto lädt oder nicht lädt, und folge der Empfehlung, wenn du möchtest.

## Etwas melden

Für einen Fehler, einen Wunsch oder ein neues Gerät. Du siehst vorher, was mitgeht, und du versendest es selbst.

## Mit EMS verbinden

<p align="center"><img src="screenshots/de/08-connect-to-ems.webp" width="50%" alt="Mit EMS verbinden"></p>

**Mit EMS verbinden** (standardmäßig aus) teilt mit anderen SatScan-Apps je Auto den Ladestatus, ob es angeschlossen ist, die letzten 24 Stunden, den Ladeplan und die kommende Woche, und auch die benötigte Energie, den Wert des Ladens jetzt, den Preis pro Tag, die Preisprognose, offene Meldungen, die Prüfung deiner Installation und den Bericht. Das funktioniert direkt zwischen den Apps; eine zusätzliche App ist nicht nötig. Der Schalter steht in der Knopfleiste neben *Steuern*. Der Punkt zeigt, ob das Teilen funktioniert (grau aus, grün alles in Ordnung, orange etwas blockiert oder keine andere SatScan-App gefunden, rot nichts geteilt); halte die Maus auf den Schalter oder tippe auf den Punkt für die Erklärung. Ausschalten fragt nach einer Bestätigung.

## Telefon und Uhr

Du nutzt die App von Home Assistant, auch wenn du nicht zu Hause bist.

**Benachrichtigungen.** Wähle dein Telefon bei **Einstellungen › Benachrichtigungen › Welche Telefone** und sende einen Test. Du bekommst eine Nachricht, wenn das Ziel nicht erreicht ist, wenn die Wallbox nicht tut, was sie soll, und wenn das Auto außerhalb des Plans lädt. Je Art schaltest du es bei **Einstellungen › Benachrichtigungen › Warnungen je Art** aus.

- **Einstellungen › Benachrichtigungen › Erinnerung: Auto anschließen**: eine Nachricht, wenn morgen geladen werden muss und der Stecker noch nicht steckt. Standardmäßig um 22:00.
- **Einstellungen › Benachrichtigungen › Tägliches Update**: eine Nachricht pro Tag mit dem Ladestand, dem nächsten Plan und der Sonne. Standardmäßig aus.

**Widget oder Uhr.** Lege den Sensor "Zusammenfassung für Telefon und Uhr" als Widget auf dein Telefon oder als Komplikation auf deine Apple Watch. Du siehst den Ladestand, das Ziel und was das Auto macht. Auf einem iPhone aktualisiert er sich höchstens alle 20 Minuten.

**Android.** Lege denselben Sensor in ein Widget. Mit einem Widget oder einer Kachel für eine Schaltfläche startest du zum Beispiel jetzt laden oder überspringst einen Tag.

**Siri oder Kurzbefehle.** Mache einen Kurzbefehl mit einer Aktion von Home Assistant, zum Beispiel "EV-Control Pro: Ladeplan festlegen" oder "EV-Control Pro: Jetzt laden".

**Beispiel.** Du nennst den Kurzbefehl "Lade das Auto". Du sagst "Hey Siri, lade das Auto" und das Laden beginnt.

Weiter: [03 · So funktioniert es](03-how-it-works.de.md)
