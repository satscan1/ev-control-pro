<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/images/hesc-v4-logo.png" width="160" alt="EV-Control Pro"></p>

<p align="center"><a href="https://github.com/satscan1/ev-control-pro/releases"><img src="https://img.shields.io/github/v/release/satscan1/ev-control-pro?include_prereleases" alt="Release"></a> <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=satscan1&repository=ev-control-pro&category=integration"><img src="https://img.shields.io/badge/Marketplace-Default-41BDF5.svg" alt="Marketplace"></a> <a href="https://github.com/satscan1/ev-control-pro"><img src="https://img.shields.io/github/stars/satscan1/ev-control-pro?style=flat&logo=github" alt="Stars"></a> <a href="https://ko-fi.com/satscan"><img src="https://img.shields.io/badge/Ko--fi-satscan-FF5E5B?logo=kofi&logoColor=white" alt="Support me on Ko-fi"></a></p>

<p align="center"><a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=satscan1&repository=ev-control-pro&category=integration"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open EV-Control Pro im Marketplace"></a></p>

# EV-Control Pro — Smart EV Charging Management

*Ladeplanung einrichten. Nach Hause kommen, anschließen und EV-Control Pro erledigt den Rest.*

*English: [README.md](README.md) · Nederlands: [README.nl.md](README.nl.md)*

EV-Control Pro lädt dein Elektroauto so viel wie möglich mit deinem eigenen Solarstrom und, wenn die Sonne
nicht reicht, aus dem Netz zu den günstigsten Zeiten. EV-Control Pro ist der Nachfolger von HESC: einfacher
einzurichten, mit einem eigenen Panel in Home Assistant und mit **zwei Autos und zwei Wallboxen**.

✨ **[Was macht EV-Control Pro so besonders?](docs/why-ev-control-pro.de.md)** Lies die sechs Merkmale →

<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/images/infographic-de.png" width="100%" alt="EV-Control Pro auf einen Blick"></p>

> 🎆 **Frohes neues Jahr!** · **Neu in 5.2.2 "Backbone": pünktlich und geladen.** Mit „Mit EMS verbinden“ an teilt EV-Control Pro je Auto, wie voll es ist, was es getan hat und was es tun wird. Das Diagramm ist ruhiger und das Dashboard öffnet sofort in Dunkelblau. Alles Neue steht im [CHANGELOG](CHANGELOG.md).

Das Panel folgt der Sprache deines Home-Assistant-Profils: Niederländisch, Deutsch, und Englisch für alle anderen Sprachen.

<p align="center"><img src="docs/images/v4/de/de-01-uebersicht-uitleg.png" width="95%" alt="EV-Control Pro: der Hauptbildschirm mit Nummern"></p>

Die Beträge im Bild sind Beispielzahlen.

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

## Inhalt

1. [Installieren](#1-installieren)
2. [Der erste Start](#2-der-erste-start)
3. [Was EV-Control Pro selbst findet und was du selbst einträgst](#3-was-ev-control-pro-selbst-findet-und-was-du-selbst-einträgst)
4. [Ein oder zwei Autos, eine oder zwei Wallboxen](#4-ein-oder-zwei-autos-eine-oder-zwei-wallboxen)
5. [Das Panel](#5-das-panel)
6. [Planung](#6-planung)
7. [Einstellungen](#7-einstellungen)
8. [EV-Control Pro an, aus und Schatten](#8-ev-control-pro-an-aus-und-schatten)
9. [Kosten, Solarprognose und Bericht](#9-kosten-solarprognose-und-bericht)
10. [Wallbox-Steuerung, Stromvertrag und EMS](#10-wallbox-steuerung-stromvertrag-und-ems)
11. [Was noch nicht fertig ist](#was-noch-nicht-fertig-ist)
12. [Fehlerbehebung](docs/05-troubleshooting.de.md)

## 1. Installieren

1. Ab Home Assistant 2026.11: **Einstellungen → Marketplace**, suche nach **EV-Control Pro** und installiere es. (Nicht gefunden? **Add from link** → `satscan1/ev-control-pro`.) Starte Home Assistant neu.
2. *Einstellungen → Geräte & Dienste → Integration hinzufügen → EV-Control Pro*.
3. Eine Frage: **EV-Control Pro installieren?** Ist HESC v3 installiert, kannst du auch die Einstellungen von v3 übernehmen.
4. In der Seitenleiste erscheint **EV-Control Pro**. Dort beginnt der erste Start.

Nach der Installation ist EV-Control Pro im **Schattenmodus**: es rechnet und zeigt, was es tun würde, schaltet
aber nichts. Erst nach dem ersten Start kannst du den Schattenmodus ausschalten.

## 2. Der erste Start

Der erste Start fragt zuerst ein paar Dinge und danach nur noch, was EV-Control Pro nicht selbst gefunden hat.

1. **Wie lädst du zu Hause?** Ein Auto · zwei Autos an einer Wallbox · zwei Autos mit je einer eigenen Wallbox.
2. **Dein Haus.** Anschluss (1 oder 3 Phasen, Ampere), Lastmanagement, Solaranlage, dynamische Preise, und
   die Bestätigung, dass deine Installation das Laden verkraftet.
3. **Wallbox.** Wähle die Marke. Hast du zwei Wallboxen derselben Marke, wählst du, welche welche ist.
4. **Auto.** Name, Farbe und Akkukapazität (letztere nur, wenn das Auto sie nicht selbst meldet).
5. **Was EV-Control Pro nicht gefunden hat.** Zum Beispiel den Ladestand-Sensor oder die Preise.

Mit einer Wallbox und einem Auto sind das etwa 9 Klicks.

## 3. Was EV-Control Pro selbst findet und was du selbst einträgst

| Teil | Plug-and-play | Selbst eintragen |
|---|---|---|
| Wallbox | Wallbox, Peblar, Alfen, go-e, Wattpilot, SMA, evcc, Ohme | Zappi und Easee fragen etwas mehr; *Andere* komplett selbst |
| Solarstrom, Smart Meter | meist gefunden; EV-Control Pro macht einen **Vorschlag** | wenn der Vorschlag nicht stimmt |
| Solarprognose | Solcast und andere Prognosen werden gefunden | — |
| Preise | Grid Clock, EnergyZero/ANWB, EasyEnergy, Tibber, Nord Pool, EPEX Spot, ENTSO-e, Energi Data Service, Octopus Energy, Amber, Zonneplan, PVPC, OMIE | *Preisliste in einem Sensor*: wähle den Sensor |
| Akkukapazität | wenn das Auto sie meldet | sonst tippst du sie ein |
| Hausbatterie | EV-Control Pro macht einen Vorschlag | immer selbst wählen (pro Batterie oder ein Summensensor) |
| Wetterstation | — | selbst einschalten und den Sensor wählen |

Bei jeder Einstellung steht ein kleines **(i)** mit ein oder zwei Sätzen Erklärung.

## 4. Ein oder zwei Autos, eine oder zwei Wallboxen

- **Ein Auto, eine Wallbox.** Der übliche Fall.
- **Zwei Autos, eine Wallbox.** EV-Control Pro plant beide Autos: das erste vor der Uhrzeit, zu der du das Kabel
  umsteckst, das andere danach. Die Übersicht sagt, wann du wechselst; eine Erinnerung auf dem Handy ist möglich
  (*Einstellungen › Auto und Wallbox › Kabel umstecken spätestens um*).
- **Zwei Autos, zwei Wallboxen.** Jedes Auto hat seine eigene Wallbox; gleiche Marke oder verschieden.

Hinzufügen und Entfernen geht unter *Einstellungen › Auto und Wallbox › Autos und Wallboxen hinzufügen oder entfernen*:
- **+ Auto hinzufügen** — ein zweites Auto, an derselben Wallbox oder mit einer eigenen.
- **+ Wallbox hinzufügen** — wenn zwei Autos eine Wallbox teilen, bekommt Auto 2 eine eigene Wallbox.
- **Entfernen** — nur Auto 2 und Wallbox 2. EV-Control Pro zeigt zuerst, was wegfällt, und fragt nach einer
  Bestätigung. Ladekosten und Verlauf werden nicht gelöscht, sondern behalten.

## 5. Das Panel

Oben eine Reihe Schaltflächen: **Steuern**, **Mit EMS verbinden**, die Planung pro Auto, **Kosten**,
**Solarprognose**, **Einstellungen**, **Bericht**, **Anleitung**, **Etwas melden** und **Discord**. Jede öffnet ein Fenster auf dem Hauptbildschirm.

**Heute und morgen** — links ein kurzer Brief pro Auto (wann es lädt, mit Sonne oder Netz, bis wie viel
% und was es kostet), rechts die Grafik mit Solarprognose, Preis und den Ladezeiten pro Auto.
**Kommende Woche** — pro Auto die nächsten sieben Tage; tippe ein Auto oder einen Tag an, um die Planung zu öffnen.

![Übersicht](docs/images/v4/de/de-01-uebersicht.png)

## 6. Planung

![Planung des blauen Autos](docs/images/v4/de/de-02-planung-auto-1.png)
![Planung des roten Autos](docs/images/v4/de/de-02-planung-auto-2.png)

- **Rhythmus** — eine Standard-Fertigzeit und Akku-%, pro Wochentag an oder aus, oder mit eigener Zeit oder %.
- **Nur dieses Mal** — das nächste Mal überspringen, oder eine andere Zeit oder %.
- **Kalender** — einzelne freie oder zusätzliche Tage, und Urlaub (vom ersten bis zum letzten Tag ziehen). Mit Doppeltipp bekommt ein zusätzlicher Tag eine eigene Zeit oder eigene Akku-%. Am Handy: **+ Urlaub**, dann den ersten und den letzten Tag antippen.
- **Jetzt laden bis** — wähle einen Prozentwert und lade sofort, unabhängig von Sonne und Preis.
- **Akkustand jetzt** — trage den Stand selbst ein, wenn das Auto ihn nicht weitergeben kann.
- **Erinnerung: Auto anschließen** — eine Erinnerung, wenn das Auto abends nicht an der Wallbox hängt.

**Jetzt laden ist geschützt.** Die Pfeile wählen nur das Ziel. EV-Control Pro lädt erst aus dem Netz, wenn du auf
**Jetzt laden bis** tippst und es mit **Start** bestätigst. Stoppen geht immer.

## 7. Einstellungen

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

**Sensoren wählen.** Tippe auf ein Sensorfeld: du bekommst eine kurze Liste, oben die aktuelle Wahl und
der **Vorschlag** von EV-Control Pro. Nach OK speichert EV-Control Pro sofort. Die Modi deiner Wallbox für *Laden mit Sonne* und *kein Auto* hakst du an.

![Einstellungen als Kacheln](docs/images/v4/de/de-16-einstellungen.png)

## 8. EV-Control Pro an, aus und Schatten

| Schalter | Was er tut |
|---|---|
| **EV-Control Pro an oder aus** (*Einstellungen › Laden*) | Hauptschalter. Aus = EV-Control Pro tut nichts. |
| **Steuern oder Schatten** (*Einstellungen › Laden* und der Schalter *Steuern* oben) | Schatten = EV-Control Pro rechnet und zeigt, was es tun würde, steuert aber nichts. |
| **Dieses Auto steuern** (*Einstellungen › Laden*, pro Auto) | Aus = EV-Control Pro plant noch für dieses Auto, steuert aber dieses Auto und seine eigene Wallbox nicht. Ein anderes Auto macht einfach weiter. |

## 9. Kosten, Solarprognose und Bericht

- **Kosten** — was das Laden gekostet hat, pro Tag, Woche, Monat, Quartal und Jahr, aus Sonne und aus dem Netz; bei zwei Autos pro Auto. Der Monat erscheint als Kalender. Der Wert der Sonne ist der Einspeisepreis aus deinem Stromvertrag. Laden außerhalb des Plans zählt mit. **In Tabelle exportieren (CSV)** lädt den angezeigten Zeitraum herunter.
- **Solarprognose** — erwartete gegen tatsächliche Sonne, und wann das Auto mit Solarstrom laden kann.
- **Bericht** — zuerst dein Auto: wie es ihm jetzt geht, der Ladeplan, die Ladevorgänge, die Kosten pro Tag und die Wallbox. Danach, wie das Laden mit Sonne lief, pro Tag, mit Empfehlung.
- **Etwas melden** — ein Fehler, ein Wunsch oder ein neues Gerät. Du siehst vorher, was mitgeht, und du versendest es selbst.
- **Sicherung aufbewahren oder teilen** (*Einstellungen › System*) — vollständig (in `/config/hesc_backup/`), anonym zum Teilen, oder kurz für eine Fehlermeldung.

![Kosten](docs/images/v4/de/de-15-kosten.png)
![Solarprognose](docs/images/v4/de/de-04-solarprognose.png)
![Bericht](docs/images/v4/de/de-13-bericht.png)

## 10. Wallbox-Steuerung, Stromvertrag und EMS

**Wallbox-Steuerung.** Mit Start/Stopp-Schalter und Solarmodus schaltet EV-Control Pro beides in fester Reihenfolge: erst den Solarmodus, dann starten; Solarmodus aus, dann pausieren. Netzladen läuft mit ausgeschaltetem Solarmodus, nachts mit vollem Strom. Lädt EV-Control Pro nicht, ist die Wallbox pausiert. Einschalten von Hand wird respektiert, bis das Auto abgesteckt wird oder die nächste geplante Viertelstunde beginnt. Klappt Pausieren oder Fortsetzen nicht, versucht EV-Control Pro es erneut und meldet es aufs Handy.

**Solarladen** gibt EV-Control Pro bei so einer Wallbox selbst frei; der Kickstart-Schalter ist dafür nicht nötig. Mit dem Schalter *Laden mit Sonne* (standardmäßig an) schaltest du es aus; der Plan rechnet dann keine Sonne ein. Mit Hausbatterie: wenn heute mehr Sonne übrig ist, als die Hausbatterie noch braucht, und die Prognose für jetzt die Startschwelle erreicht (*Einstellungen › Laden › Startschwellen für Sonne*); höchstens so viele Freigaben pro Tag, wie du bei *Hausbatterie und Auto (Kickstart)* einstellst (Standard 1). Ohne Hausbatterie (keine Sensoren und keine Größe eingetragen): sobald diese Prognose die Startschwelle erreicht, ohne Tagesgrenze. Zwischen zwei Freigaben liegen immer 30 Minuten. Ohne Solarprognose (alle Prognosefelder leer) und ohne Hausbatterie richtet sich EV-Control Pro nach der gemessenen Solarleistung oder nach der Einstrahlung deiner Wetterstation. Mit Hausbatterie ist die Prognose für heute nötig. Hast du eine Prognose für heute gewählt, wähle auch *Erwartete Leistung jetzt* (*Einstellungen › Zähler und Solar*).

**Stromvertrag** (*Einstellungen › Vertrag und Preise*): dynamisch oder fest, Anbieterprofile und Einspeiseregeln. Planung und Kosten rechnen mit dem, was du wirklich zahlst. Mit Batterijplan Pro und aktiver EMS-Verbindung in beiden gibst du den Vertrag nur in Batterijplan Pro ein und änderst ihn auch nur dort; EV-Control Pro zeigt ihn.

**Mit EMS verbinden** (standardmäßig aus) teilt mit anderen SatScan-Apps je Auto den Ladestatus, ob es angeschlossen ist, die letzten 24 Stunden, den Ladeplan und die kommende Woche, und auch die benötigte Energie, den Wert des Ladens jetzt, den Preis pro Tag, die Preisprognose, offene Meldungen, die Prüfung deiner Installation und den Bericht. Das funktioniert direkt zwischen den Apps; eine zusätzliche App ist nicht nötig. Der Schalter steht in der Knopfleiste neben *Steuern*. Der Punkt zeigt, ob das Teilen funktioniert (grau aus, grün alles in Ordnung, orange etwas blockiert oder keine andere SatScan-App gefunden, rot nichts geteilt); halte die Maus auf den Schalter oder tippe auf den Punkt für die Erklärung. Ausschalten fragt nach einer Bestätigung.

![Mit EMS verbinden](docs/images/v4/de/de-17-ems-verbindung.png)

## Was noch nicht fertig ist

- Auf Englisch und Deutsch können noch Texte geschliffen werden; Namen deiner eigenen Geräte kommen aus Home Assistant.

Bildschirmfotos: Testboard mit Demodaten (erfundene Autos, Preise und Ladeverlauf). Auch auf
[Englisch](docs/images/v4/en/) und [Niederländisch](docs/images/v4/nl/).

## Fragen und Probleme

Siehst du etwas Seltsames? Schau zuerst unter [Fehlerbehebung](docs/05-troubleshooting.de.md). 

Erstelle ein Issue auf [GitHub Issues](https://github.com/satscan1/ev-control-pro/issues) oder frage auf [Discord](https://discord.gg/eASY4eu7rF). Im Dashboard führen dich der Button **Etwas melden** (Fehler, Wunsch oder neues Gerät) und der Button **Discord** daneben dorthin.

## Unterstütze dieses Projekt

Findest du EV-Control Pro nützlich? Gib ihm einen ⭐ auf GitHub, damit andere es auch finden.

Möchtest du etwas mehr tun? Unterstütze mich auf [Ko-fi](https://ko-fi.com/satscan).

## Lizenz

[GPL-3.0](LICENSE)
