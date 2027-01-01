# 01 · Installation

*[Zurück zur README](../README.de.md) · English: [01-installation.md](01-installation.md) · Nederlands: [01-installation.nl.md](01-installation.nl.md)*

## Was du brauchst

| | Was |
|---|---|
| Home Assistant | 2026.10.1 oder neuer |
| Wallbox | Eine Wallbox, die schon in Home Assistant ist: Wallbox, Peblar, Alfen, go-e, Wattpilot, SMA, evcc, Ohme, Zappi oder Easee. Eine andere Marke richtest du selbst ein. |
| Auto | Eins oder zwei. Gibt dein Auto seinen Ladestand nicht weiter, trägst du ihn selbst ein. |
| Solaranlage | Optional |
| Hausbatterie | Optional |

## Installation

1. Ab Home Assistant 2026.11: **Einstellungen → Marketplace**, suche nach **EV-Control Pro** und installiere es. (Nicht gefunden? **Add from link** → `satscan1/ev-control-pro`.) Starte Home Assistant neu.
2. *Einstellungen → Geräte & Dienste → Integration hinzufügen → EV-Control Pro*.
3. Eine Frage: **EV-Control Pro installieren?** Ist HESC v3 installiert, kannst du auch die Einstellungen von v3 übernehmen.
4. In der Seitenleiste erscheint **EV-Control Pro**. Dort beginnt der erste Start.

Nach der Installation ist EV-Control Pro im **Schattenmodus**: es rechnet und zeigt, was es tun würde, schaltet aber nichts. Erst nach dem ersten Start kannst du den Schattenmodus ausschalten.

## Der erste Start

Der erste Start fragt zuerst ein paar Dinge und danach nur noch, was EV-Control Pro nicht selbst gefunden hat.

1. **Wie lädst du zu Hause?** Ein Auto · zwei Autos an einer Wallbox · zwei Autos mit je einer eigenen Wallbox.
2. **Dein Haus.** Anschluss (1 oder 3 Phasen, Ampere), Lastmanagement, Solaranlage, dynamische Preise, und die Bestätigung, dass deine Installation das Laden verkraftet.
3. **Wallbox.** Wähle die Marke. Hast du zwei Wallboxen derselben Marke, wählst du, welche welche ist.
4. **Auto.** Name, Farbe und Akkukapazität (letztere nur, wenn das Auto sie nicht selbst meldet).
5. **Was EV-Control Pro nicht gefunden hat.** Zum Beispiel den Ladestand-Sensor oder die Preise.

Mit einer Wallbox und einem Auto sind das etwa 9 Klicks.

## Was EV-Control Pro selbst findet und was du selbst einträgst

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

## Ein oder zwei Autos, eine oder zwei Wallboxen

- **Ein Auto, eine Wallbox.** Der übliche Fall.
- **Zwei Autos, eine Wallbox.** EV-Control Pro plant beide Autos: das erste vor der Uhrzeit, zu der du das Kabel umsteckst, das andere danach. Die Übersicht sagt, wann du wechselst; eine Erinnerung auf dem Handy ist möglich (*Einstellungen › Auto und Wallbox › Kabel umstecken spätestens um*).
- **Zwei Autos, zwei Wallboxen.** Jedes Auto hat seine eigene Wallbox; gleiche Marke oder verschieden.

Ein Auto oder eine Wallbox hinzufügen oder entfernen: siehe [04 · Wartung und Aktualisieren](04-maintenance.de.md).

Weiter: [02 · Der Bildschirm](02-screen.de.md)
