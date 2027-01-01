# 05 · Probleme lösen

*[Zurück zur README](../README.de.md) · English: [05-troubleshooting.md](05-troubleshooting.md) · Nederlands: [05-troubleshooting.nl.md](05-troubleshooting.nl.md)*

Suche die Überschrift, die zu dem passt, was du siehst. Punkte, die in 5.0.0 behoben wurden, stehen unten.

## Preise ohne Aufschlag nach einer sauberen Installation (ab 5.0.0)

**Warum:** Der Vertrag beginnt dann mit neutralen Werten: der reine Preis, ohne Aufschlag.

**Was tun:** Trag deinen Vertrag unter **Einstellungen → Vertrag und Preise** ein.

## Eine orange Zeile auf dem Hauptbildschirm, oder ein Teil mit noch nicht gewählt, nicht gefunden oder liefert keinen Wert bei Meine Installation prüfen

**Warum:** Ein Sensor ist nicht gewählt, oder Home Assistant hat keinen Wert dafür.

**Was tun:** Tippe auf die Zeile, oder öffne **Einstellungen → Meine Installation prüfen** und tippe auf **Beheben**. Direkt nach einem Neustart kommen manche Sensoren etwas später; hast du den Sensor gewählt, bleibt die Zeile in den ersten fünf Minuten weg.

## Der Vertrag lässt sich nicht ändern in EV-Control Pro

**Warum:** Der Vertrag kommt aus Batterijplan Pro.

**Was tun:** Ändere ihn in Batterijplan Pro. Ist **Mit EMS verbinden** aus, zählt dein eigener Vertrag in EV-Control Pro.

## Die Seite Ladeplan, Einstellungen oder Kosten ist weg (ab 5.1.0)

**Warum:** Das sind jetzt Fenster auf dem Hauptbildschirm.

**Was tun:** Tippe auf die Schaltfläche in der Reihe oben.

## Nachts aus der Hausbatterie laden

**Warum:** EV-Control Pro steuert die Hausbatterie nicht. Es liest nur Stand, Leistung und Größe.

**Was tun:** Läuft deine Hausbatterie im Nulleinspeise-Modus und sieht ihr Zähler die Wallbox mit, hilft sie bis zu ihrer eigenen Leistung; der Rest kommt aus dem Netz. Das gilt nicht, wenn Batterijplan Pro die Hausbatterie steuert: Pro hält sie dann standardmäßig zurück, solange das Auto lädt.

## EV-Control Pro rechnet, schaltet aber nichts

**Warum:** Nach dem Installieren ist er im **Schattenmodus**. Auch der Hauptschalter kann aus sein.

**Was tun:** Den ersten Start abschließen und **Steuern** einschalten. **EV-Control Pro an oder aus** unter **Einstellungen → Laden** prüfen.

## Ein Auto wird nicht gesteuert

**Warum:** **Dieses Auto steuern** ist für dieses Auto aus. EV-Control Pro plant trotzdem.

**Was tun:** **Dieses Auto steuern** unter **Einstellungen → Laden** einschalten.

## Auto lädt nicht mit Sonne

**Warum:** Der Schattenmodus ist an, oder der Schalter **Laden mit Sonne** ist aus.

**Was tun:** **Steuern** und, unter **Einstellungen → Laden**, **Laden mit Sonne** einschalten.

## Auto lädt nicht mit Sonne, mit Hausbatterie

**Warum:** Heute muss mehr Sonne übrig sein, als die Hausbatterie noch braucht, und die aktuelle Prognose muss die Startschwelle erreichen. Es gibt ein Tagesmaximum, mit mindestens 30 Minuten dazwischen.

**Was tun:** Unter **Einstellungen → Zähler und Solar** die Solarprognose für heute und auch *Erwartete Leistung jetzt* wählen. Das Tagesmaximum unter **Einstellungen → Laden → Hausbatterie und Auto (Kickstart)** prüfen und die Hausbatterie vollständig eintragen.

## Von Hand gestartetes Laden wird nicht pausiert

**Warum:** Von Hand einschalten wird respektiert, bis das Auto abgesteckt wird oder bis zur nächsten geplanten Viertelstunde.

**Was tun:** Nichts.

## Meldung, dass Pausieren oder Fortsetzen nicht klappt

**Warum:** Die Wallbox hat den Befehl nicht innerhalb von 5 Minuten ausgeführt. EV-Control Pro versucht es weiter.

**Was tun:** Die Wallbox-Integration in Home Assistant prüfen.

## Keine geplante Viertelstunde direkt nach einem Neustart

**Warum:** Nichts startet, bevor die Preise bis zur Fertig-Zeit bekannt sind.

**Was tun:** Der Plan folgt, sobald die Preise da sind. Sonst die Preisquelle unter **Einstellungen → Vertrag und Preise** prüfen.

## Mit EMS verbinden mit orangem oder rotem Punkt, oder „blockiert“

**Warum:** Ein geteilter Wert ist blockiert, fehlt oder meldet einen Fehler, oder es wurde keine andere SatScan-App gefunden. Rot: wegen Fehlern wird nichts geteilt.

**Was tun:** Auf den Punkt tippen: dort steht, was fehlt. Ohne andere SatScan-App ist Orange normal. Stand dort, dass die Vertragseinstellungen nicht geladen sind: auf 5.0.0 oder neuer aktualisieren.

## Stromvertrag aus Batterijplan Pro — noch nicht geteilt

**Warum:** In Batterijplan Pro ist **Mit EMS verbinden** aus, oder die App ist älter als 1.2.0. Dein eigener Vertrag zählt.

**Was tun:** Batterijplan Pro aktualisieren und auch dort **Mit EMS verbinden** einschalten.

## „EV-Control Pro konnte den ersten Start nicht anzeigen“

**Warum:** Beim Anzeigen des ersten Starts ging etwas schief. Der Text sagt, was.

**Was tun:** Unter **Einstellungen → Geräte & Dienste → EV-Control Pro → Konfigurieren** einrichten und den Text melden.

## „EV-Control Pro ist noch nicht bereit“ auf einem eigenen Dashboard

**Warum:** Die Integration ist nicht hinzugefügt oder Home Assistant wurde noch nicht neu gestartet.

**Was tun:** Aus dem Marketplace installieren, Integration hinzufügen, neu starten und die Seite erneut öffnen.

## Unter Einstellungen → Dashboards → Ressourcen steht nichts von EV-Control Pro

**Warum:** Das ist richtig. Die Integration lädt ihre Karten selbst.

**Was tun:** Nichts tun; keine Ressource hinzufügen.

## Preise höher als vorher

**Warum:** Preise werden all-in angezeigt, wie in deinem Vertrag. Nichts wird doppelt gezählt.

**Was tun:** Nichts; im Zweifel den Vertrag prüfen.

## Vertragsbildschirm grau oder alle `hesc_contract_*`-Entitäten unavailable (behoben in 5.0.0)

**Warum:** Bei einer sauberen Installation ohne alte HESC-Einstellungen wurden die Vertragseinstellungen nicht geladen. Jetzt sind sie innerhalb einer Minute nach dem Start da.

**Was tun:** Auf 5.0.0 oder neuer aktualisieren, Home Assistant neu starten und eine Minute warten.

## „Konfigurationsfehler“ statt Karten, nach einem Neustart (behoben in 5.0.0)

**Warum:** Nach einem Neustart wurden die Tastenreihe und die Planungskarte zweimal aufgebaut; das schlug fehl.

**Was tun:** Auf 5.0.0 oder neuer aktualisieren und neu starten. Immer noch da: Seite neu laden. In der App: **Einstellungen → Companion-App → Fehlerbehebung → Frontend-Cache zurücksetzen** und die App ganz schließen.

## Kein Update gesehen nach HESC 4.x (behoben in 5.0.0)

**Warum:** Zwischenversionen hatten eine niedrigere Nummer als 4.1.0, deshalb bot der Marketplace sie nicht als Update an. Darum geht die Nummerierung bei 5.0.0 weiter.

**Was tun:** Im Marketplace auf 5.0.0 aktualisieren und neu starten. Die Integration nicht entfernen: Einstellungen und Verlauf bleiben.

## Die Übersicht findet drei Schalter nicht (behoben in 5.0.0)

**Warum:** Auf einer neuen Installation standen EV-Control Pro ein/aus und „EV-Control Pro steuert dieses Auto“ auf aus und waren nicht bedienbar.

**Was tun:** Auf 5.0.0 oder neuer aktualisieren und neu starten.

## Es funktioniert immer noch nicht

Erstelle eine Meldung auf [GitHub Issues](https://github.com/satscan1/ev-control-pro/issues), oder frag auf [Discord](https://discord.gg/eASY4eu7rF). Schreib dazu, welche Version du nutzt und was der Bildschirm zeigt. Lies einen Bericht oder ein Bildschirmfoto vorher durch, damit nichts darin steht, was du nicht teilen möchtest.

Weiter: [06 · Häufige Fragen](06-faq.de.md)
