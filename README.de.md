<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/images/logo.png" width="200" alt="EV-Control Pro"></p>

<p align="center"><a href="https://github.com/satscan1/ev-control-pro/releases"><img src="https://img.shields.io/github/v/release/satscan1/ev-control-pro" alt="Release"></a> <a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=satscan1&repository=ev-control-pro&category=integration"><img src="https://img.shields.io/badge/Marketplace-Default-41BDF5.svg" alt="Marketplace"></a> <a href="https://github.com/satscan1/ev-control-pro"><img src="https://img.shields.io/github/stars/satscan1/ev-control-pro?style=flat&logo=github" alt="Stars"></a> <a href="https://ko-fi.com/satscan"><img src="https://img.shields.io/badge/Ko--fi-satscan-FF5E5B?logo=kofi&logoColor=white" alt="Support me on Ko-fi"></a></p>

# EV-Control Pro

*Smart EV Charging Management. Ladeplanung einrichten. Nach Hause kommen, anschließen und EV-Control Pro erledigt den Rest.*

*English: [README.md](README.md) · Nederlands: [README.nl.md](README.nl.md)*

*Version 5.2.2*

EV-Control Pro lädt dein Elektroauto so viel wie möglich mit deinem eigenen Solarstrom und, wenn die Sonne nicht reicht, aus dem Netz zu den günstigsten Zeiten. EV-Control Pro ist der Nachfolger von HESC: einfacher einzurichten, mit einem eigenen Panel in Home Assistant und mit **zwei Autos und zwei Wallboxen**.

✨ **[Was macht EV-Control Pro so besonders?](docs/why-ev-control-pro.de.md)** Lies die sechs Merkmale →

<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/images/infographic-de.webp" width="95%" alt="EV-Control Pro auf einen Blick"></p>

## Was EV-Control Pro tut

- **Rechtzeitig fertig.** Du wählst, wann und wie voll; EV-Control Pro sorgt dafür, dass das Auto es schafft.
- **So günstig wie möglich.** Zuerst deine eigene Sonne, danach die günstigsten Viertelstunden aus dem Netz.
- **Ein oder zwei Autos.** Mit einer oder zwei Wallboxen, auch von verschiedenen Marken.
- **Einmal einstellen.** Du stellst deine Woche ein; eine andere Zeit, ein freier Tag oder Urlaub geht immer.
- **Prüft die Wallbox.** Klappt ein Befehl nicht, versucht es ihn erneut und du bekommst eine Nachricht.
- **Ehrliche Kosten.** Was das Laden gekostet hat, aus Sonne und aus dem Netz, pro Auto und pro Zeitraum.
- **Arbeitet zusammen.** Mit „Mit EMS verbinden“ teilt es seine Daten mit deinen anderen SatScan-Apps.
- **Drei Sprachen.** Deutsch, Englisch und Niederländisch.

## Was du siehst

<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/images/overview-numbered-de.webp" width="95%" alt="EV-Control Pro: der Hauptbildschirm mit Nummern"></p>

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

Die Erklärung je Bildschirm steht in [02 · Der Bildschirm](docs/02-screen.de.md).

**Andere Bildschirme**

Planung, Kosten, Solarprognose, Einstellungen und Bericht, mit Beispielzahlen und erfundenen Autos.

<p align="center"><img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/screenshots/de/02-planning-car-1.webp" width="48%" alt="Planung des blauen Autos"> <img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/screenshots/de/04-costs.webp" width="48%" alt="Kosten"> <img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/screenshots/de/05-solar-forecast.webp" width="48%" alt="Solarprognose"> <img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/screenshots/de/06-settings.webp" width="48%" alt="Einstellungen"> <img src="https://raw.githubusercontent.com/satscan1/ev-control-pro/main/docs/screenshots/de/07-report.webp" width="48%" alt="Bericht"></p>

## Neu in 5.2.2

🎆 **Frohes neues Jahr!** Version 5.2.2 heißt „Backbone“: pünktlich und geladen.

- **Mehr geteilt je Auto.** Mit „Mit EMS verbinden“ an teilt EV-Control Pro je Auto, wie voll es ist, was es getan hat und was es tun wird.
- **Ein ruhigeres Diagramm.** Die Balken zeigen nur noch, wann jedes Auto lädt.
- **Sofort dunkelblau.** Das Dashboard öffnet, ohne zuerst einen schwarzen Moment.

Alle Änderungen stehen im [CHANGELOG](CHANGELOG.md) und in den [Release Notes von 5.2.2](docs/release-notes-5.2.2.md) (Englisch).

## Was du brauchst

| | Was |
|---|---|
| Home Assistant | 2026.10.1 oder neuer |
| Wallbox | Eine Wallbox, die schon in Home Assistant ist: Wallbox, Peblar, Alfen, go-e, Wattpilot, SMA, evcc, Ohme, Zappi oder Easee. Eine andere Marke richtest du selbst ein. |
| Auto | Eins oder zwei. Gibt dein Auto seinen Ladestand nicht weiter, trägst du ihn selbst ein. |
| Solaranlage | Optional |
| Hausbatterie | Optional |

## Installation

<p align="center"><a href="https://my.home-assistant.io/redirect/hacs_repository/?owner=satscan1&repository=ev-control-pro&category=integration"><img src="https://my.home-assistant.io/badges/hacs_repository.svg" alt="Open EV-Control Pro im Marketplace"></a></p>

1. Ab Home Assistant 2026.11: **Einstellungen → Marketplace**, suche nach **EV-Control Pro** und installiere es. (Nicht gefunden? **Add from link** → `satscan1/ev-control-pro`.) Starte Home Assistant neu.
2. *Einstellungen → Geräte & Dienste → Integration hinzufügen → EV-Control Pro*.
3. Eine Frage: **EV-Control Pro installieren?** Ist HESC v3 installiert, kannst du auch die Einstellungen von v3 übernehmen.
4. In der Seitenleiste erscheint **EV-Control Pro**. Dort beginnt der erste Start.

Nach der Installation ist EV-Control Pro im **Schattenmodus**: es rechnet und zeigt, was es tun würde, schaltet aber nichts. Erst nach dem ersten Start kannst du den Schattenmodus ausschalten.

Mehr Erklärung, auch zum ersten Start: [01 · Installation](docs/01-installation.de.md).

## Dokumentation

| | |
|---|---|
| [Was macht EV-Control Pro so besonders?](docs/why-ev-control-pro.de.md) | Die sechs Merkmale |
| [01 · Installation](docs/01-installation.de.md) | Was du brauchst, Installation und der erste Start |
| [02 · Der Bildschirm](docs/02-screen.de.md) | Was jeder Bildschirm zeigt und was du tust |
| [03 · So funktioniert es](docs/03-how-it-works.de.md) | Wie der Plan wählt: Sonne, Preise, Hausbatterie und Wallbox |
| [04 · Wartung und Aktualisieren](docs/04-maintenance.de.md) | Aktualisieren, ein Auto oder eine Wallbox hinzufügen oder entfernen, Backup |
| [05 · Probleme lösen](docs/05-troubleshooting.de.md) | Wenn etwas nicht funktioniert oder nicht stimmt |
| [06 · Häufige Fragen](docs/06-faq.de.md) | Kurze Antworten und häufige Situationen |

## Fragen und Probleme

Siehst du etwas Seltsames? Schau zuerst unter [Probleme lösen](docs/05-troubleshooting.de.md).

Erstelle ein Issue auf [GitHub Issues](https://github.com/satscan1/ev-control-pro/issues) oder frage auf [Discord](https://discord.gg/eASY4eu7rF). Im Dashboard führen dich der Button **Etwas melden** (Fehler, Wunsch oder neues Gerät) und der Button **Discord** daneben dorthin.

## Unterstütze dieses Projekt

Findest du EV-Control Pro nützlich? Gib ihm einen ⭐ auf GitHub, damit andere es auch finden.

Möchtest du etwas mehr tun? Unterstütze mich auf [Ko-fi](https://ko-fi.com/satscan).

## Lizenz

Code: [GPL-3.0](LICENSE). Logo und Bilder: siehe [LICENSE-ICONS.md](LICENSE-ICONS.md).
