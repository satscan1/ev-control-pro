# 06 · Häufige Fragen

*[Zurück zur README](../README.de.md) · English: [06-faq.md](06-faq.md) · Nederlands: [06-faq.nl.md](06-faq.nl.md)*

Geht etwas schief oder bleibt etwas leer? Dann sieh in [05 · Probleme lösen](05-troubleshooting.de.md) nach.

## 1. Brauche ich eine Solaranlage oder eine Hausbatterie?

Nein. Ohne Solaranlage lädt EV-Control Pro zu den günstigsten Zeiten aus dem Netz. Es funktioniert auch mit einem festen oder variablen Vertrag.

## 2. Kann ich zwei Autos an einer Wallbox laden?

Ja. Auf dem Hauptbildschirm steht, zwischen welchen Zeiten du das Kabel umsteckst, und du bekommst eine Erinnerung auf dein Telefon. Zwei Wallboxen gehen auch, von derselben Marke oder verschieden.

## 3. Steuert EV-Control Pro meine Hausbatterie?

Nein. Es liest nur, wie voll sie ist und ob sie lädt. Mehr steht in [03 · So funktioniert es](03-how-it-works.de.md).

## 4. Warum lädt mein Auto jetzt nicht?

Schau auf den Hauptbildschirm. Dort steht, wann es lädt und warum. Mehr steht im **Bericht**, ganz oben unter "Dein Auto jetzt".

## 5. Warum hört mein Auto bei 80% auf?

Viele Autos haben selbst eine Grenze. Liegt sie unter deinem Ziel, hört die Wallbox von selbst auf. Wähle ein niedrigeres Ziel oder erhöhe die Grenze im Auto.

## 6. Die Wallbox reagiert nicht

Manche Wallboxen arbeiten über das Internet und reagieren erst nach ein bis zwei Minuten. EV-Control Pro prüft, ob der Befehl geklappt hat, und versucht es sonst erneut. Klappt das Pausieren nach 5 Minuten noch nicht, bekommst du eine Nachricht. EV-Control Pro versucht es weiter.

## 7. Das Auto startet dreimal nicht

Dann hört EV-Control Pro für diesen Ladeplan auf und du bekommst eine Nachricht. Prüfe, ob der Stecker richtig sitzt und ob das Auto laden will. Kurz vor deiner Abfahrt versucht es das noch einmal.

## 8. Home Assistant wurde neu gestartet

Das macht nichts. EV-Control Pro nutzt den letzten Plan noch 10 Minuten. Manche Werte sind zuerst leer. Nach einer Viertelstunde sollte alles wieder da sein. Steht dann noch eine orange Zeile auf dem Hauptbildschirm, tippe darauf.

## 9. Wo sehe ich, was EV-Control Pro macht?

- Der Hauptbildschirm: der Plan jedes Autos, der Preis, die Sonne und der Akku.
- **Solarprognose**: wie viel Sonne kommt und wie viel wirklich kam.
- **Kosten**: was ins Auto ging und was es gekostet hat.
- **Bericht**: alles, was EV-Control Pro gemessen und entschieden hat.

## 10. Ich habe einen Fehler gefunden oder einen Wunsch

Tippe auf **Etwas melden**. Du siehst selbst, was mitgeht, und du schickst es selbst ab.

## 11. Wie bewahre ich meine Einstellungen auf?

Bei **Einstellungen › System › Sicherung erstellen und zurücksetzen**.

## Situationen

**Ich fahre jeden Werktag zur Arbeit.** Schalte diese Tage in deinem **Rhythmus** ein. Stecker rein, wenn du nach Hause kommst. Fertig.

**Am Samstag verreise ich.** Tippe im **Kalender** zweimal schnell auf Samstag. Wähle die Zeit und 100%. Der Rhythmus bleibt, wie er war.

**Morgen habe ich frei.** Tippe bei **Nur dieses Mal** auf **Überspringen**.

**Das Auto bleibt ein paar Tage zu Hause.** Du musst nichts tun. Das Auto lädt mit Sonne und nutzt günstige Momente, wenn du sie eingeschaltet hast.

**Ich fahre in den Urlaub.** Tippe im Kalender auf **+ Urlaub**, dann auf den ersten und den letzten Tag. Danach geht der Rhythmus von selbst weiter. Laden mit Sonne läuft einfach weiter.

**Ich komme aus dem Urlaub zurück und will dann ein volles Auto.** Lass den Urlaub einen Tag früher enden oder schalte diesen Tag im Kalender ein.

**Ich komme mit fast leerem Akku nach Hause.** Nutze **Jetzt laden bis** oder schalte **Einstellungen › Laden › Mindestladung** ein.

**Ich habe spät eingesteckt. Reicht die Zeit noch?** EV-Control Pro prüft das ständig. Reicht die Zeit gerade noch, startet es sofort. Klappt es trotzdem nicht, bekommst du zu deiner Abfahrtszeit eine Nachricht, wie weit das Auto gekommen ist.

**Morgen wird es sonnig.** Der Plan rechnet diese Sonne schon mit und kauft weniger aus dem Netz.

**Die Preise für morgen sind noch nicht da.** Das ist vor 14:00 normal. Siehe **Preise** in [03 · So funktioniert es](03-how-it-works.de.md).

**Meine Hausbatterie nimmt die ganze Sonne.** Siehe **Hausbatterie** in [03 · So funktioniert es](03-how-it-works.de.md).

**Wir haben zwei Autos.** Jedes Auto hat eine eigene Schaltfläche und einen eigenen Rhythmus. EV-Control Pro prüft, wer wann laden kann. Teilen sie sich eine Wallbox, steht auf dem Hauptbildschirm, wann du das Kabel umsteckst, und du bekommst eine Erinnerung.
