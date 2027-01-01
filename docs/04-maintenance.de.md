# 04 · Wartung und Aktualisieren

*[Zurück zur README](../README.de.md) · English: [04-maintenance.md](04-maintenance.md) · Nederlands: [04-maintenance.nl.md](04-maintenance.nl.md)*

## Was machst du selbst?

Wenig. Du machst zwei Dinge:

- **Stecker rein**, wenn du nach Hause kommst.
- **Sorge dafür, dass deine Planung stimmt**, passend zu deiner Abfahrtszeit.

Den Rest macht EV-Control Pro. Es sucht den günstigsten Weg, dein Auto rechtzeitig voll genug zu bekommen. Zuerst mit Sonne. Danach mit den günstigsten Viertelstunden aus dem Netz. Ein Sicherheitsnetz sorgt dafür, dass das Auto rechtzeitig fertig ist.

**Beispiel.** Du kommst um 18:00 nach Hause. Der Akku steht bei 40%. Morgen um 07:30 willst du 80%. Du steckst den Stecker ein und gehst essen. Heute Nacht lädt das Auto in den günstigsten Viertelstunden.

**Das stellst du einmal ein:**

- **Einstellungen › Auto und Wallbox › Akkugröße und voll bei**: wie groß der Akku ist und wann das Auto als voll zählt. Standard 60 kWh und 80%.
- **Einstellungen › Vertrag und Preise**: dein Energievertrag. Damit rechnet die App mit dem Preis, den du wirklich zahlst.
- **Einstellungen › Benachrichtigungen › Welche Telefone**: wohin die Benachrichtigungen gehen.

Die Ladeleistung misst EV-Control Pro selbst. Stimmt etwas nicht, tippe in **Einstellungen** auf **Meine Installation prüfen**. Dort steht für jeden Teil, was fehlt.

**Erst nur zuschauen?** Schalte oben **Steuern** aus. EV-Control Pro rechnet und plant dann weiter mit, bedient deine Wallbox aber nicht.

## Aktualisieren

Aktualisiere EV-Control Pro im Marketplace und starte danach Home Assistant neu. Siehst du noch den alten Bildschirm, lade die Seite neu oder schließe die App und öffne sie wieder. Deine Einstellungen und der Verlauf bleiben.

Was sich je Version ändert, steht im [CHANGELOG](../CHANGELOG.md).

## Ein Auto oder eine Wallbox hinzufügen oder entfernen

Hinzufügen und Entfernen geht unter *Einstellungen › Auto und Wallbox › Autos und Wallboxen hinzufügen oder entfernen*:
- **+ Auto hinzufügen** — ein zweites Auto, an derselben Wallbox oder mit einer eigenen.
- **+ Wallbox hinzufügen** — wenn zwei Autos eine Wallbox teilen, bekommt Auto 2 eine eigene Wallbox.
- **Entfernen** — nur Auto 2 und Wallbox 2. EV-Control Pro zeigt zuerst, was wegfällt, und fragt nach einer Bestätigung. Ladekosten und Verlauf werden nicht gelöscht, sondern behalten.

## Backup

Eine Sicherung machst du unter **Einstellungen › System › Sicherung erstellen und zurücksetzen**. Es gibt drei Arten: vollständig (in `/config/hesc_backup/`), anonym zum Teilen, oder kurz für eine Fehlermeldung.

## Umstieg von HESC

EV-Control Pro ist der Nachfolger von HESC. Mit HESC v3 kannst du beim Hinzufügen von EV-Control Pro die Einstellungen von v3 übernehmen. Mit HESC 4.x aktualisierst du einfach im Marketplace und entfernst die Integration nicht.

## Entfernen

Möchtest du deine Einstellungen behalten, mache zuerst eine Sicherung. Entferne danach die Integration unter Einstellungen, Geräte & Dienste, und entferne EV-Control Pro im Marketplace. Starte Home Assistant neu.

Weiter: [05 · Probleme lösen](05-troubleshooting.de.md)
