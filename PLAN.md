# Karlsaue-Erweiterung · verbindlicher Arbeitsrahmen

Stand: 8. September 2026. Der zunächst verlangte Planungsstopp wurde durch Dennis’ spätere Aufforderung aufgehoben, während seiner Abwesenheit alles unabhängig Mögliche umzusetzen. Diese Datei beschreibt die laufende Umsetzung und die verbleibende Abnahme; der tatsächliche Stand steht in [STATUS.md](STATUS.md).

## Ziel und Grenzen

Ein längeres, humorvolles SCUMM-Abenteuer für Dennis und Menschen, die Tessa, Fufu und ihre Karlsaue-Runde mögen. Persönliche Figuren, erkennbare Orte, rhetorische Duelle und kooperative Hunde bleiben der Kern. Das Spiel ist weder Ortsvermessung noch historische Rekonstruktion, Hundetrainingsanleitung oder Diagnose einer realen Person bzw. eines realen Hundes.

Der bestehende Einstiegsabschnitt erhält gezielten Feinschliff. Änderungen entstehen ausschließlich auf `codex/karlsaue-expansion` in der eigenen Arbeitskopie. `main` und Groks Inspirationsbranch bleiben außerhalb des Änderungsumfangs. Neue Beiträge anderer Werkzeuge werden vor einer Übernahme als konkrete Dateien und Änderungen verglichen.

## Spielablauf und verbindliche Entscheidungen

1. **Tor/Parkplatz:** Flausch- und Verb-Einstieg erhalten. Nach Tafel und gegenseitigem Beschnüffeln bestreitet Tessa das Mila-Duell. Taube und Hybrid bleiben in variabler Reihenfolge lösbar. Optionaler Basti-Auftritt nach Mila, ohne Fortschrittszwang; Fufu liefert die Brombeer-Ausrede. Röchelieu gibt anschließend den Weg zur Eiche frei.
2. **Monumentale Eiche:** Baumhöhle und Eremit beobachten, Lebensraum unberührt lassen, den Hinweis in der getrennten Cache-Nische abschreiben. Der Hinweis bleibt später nachholbar. Wege führen zurück zum Tor, zu den Schildkröten und optional zum Kirschgarten.
3. **Schildkröten zuerst:** Familie auf dem Ast kennenlernen. Erst danach öffnet sich der Weg zum Brombeerbusch. Noch keine Wetterlösung ohne die nachfolgenden Hinweise.
4. **Brombeeren:** Fufu entdeckt den Busch und lässt den Menschen pflücken. Der Hinweis nennt die Schwaneninsel und führt zu den Schildkröten zurück. Basti mit Brombeerplan oder bereits bekanntem Waschbären-Vorfall freundlich verlassen; Morpheus mit Gegenstand im Fang wird mit Abstand passiert. Ein frühes Gespräch am Tor ersetzt diese Begegnung nicht.
5. **Schildkröten erneut:** Beeren und Eichen-Notiz verbinden. Variante A: Fufus kühler Gedanke schafft magischen Frost. Variante B: Wasseruhr erklärt bekommen, Kurbel im übersehenen Kasten am Tor holen, zum Teich zurückkehren und benutzen. Beide Varianten führen zum gleichen südlichen Brückenanfang und sind ohne Zufallsfund lösbar. Sobald ein Weg tatsächlich geöffnet ist, bleibt er in diesem Durchlauf erhalten; Gespräche schalten ihn nicht versehentlich um.
6. **Brücke:** Seitliche Adventure-Bewegung wechselt in einen kurzen Sprungabschnitt. A/D laufen, W/Leertaste springen, S langsam gehen, Hundwechsel und Touchknöpfe verfügbar. Beide Hunde müssen ankommen. Stürze setzen auf den letzten sicheren Pfeiler zurück; Sprunghilfe überwindet die gleichen Abschnitte ohne Strafe. Geografische Reiserichtung: Süden → Norden aus Richtung Siebenbergen.
7. **Schwaneninsel:** Tempel gemeinsam untersuchen, Versteck finden, erst hier den legendären Knochen aufnehmen. Der Abspann gehört dieser erweiterten Geschichte.

**Optionaler Kirschgarten/Baumkreis:** Dämmerungsbegegnung, Tessa beschleunigt bis zum Stamm und bleibt auf dem Boden; Waschbär auf dem Ast. Drei Beobachtungsfragen zu Appetenz, Reizverknüpfung und Körpersignalen. Fehler sind wiederholbar und nicht tödlich. Ein Bonus-Hinweis der Schildkröten ist verfügbar. Frieda mit schwarzem welligem Fell und weißer Brust bietet Fufu eine optionale Spielpause an. Die konkrete Rückrufsequenz für Tessa wird erst auf Dennis’ situativer Regie aufgebaut; der Seitenpfad blockiert bis dahin keinen Hauptfortschritt.

**Duelle:** Tessa bellt, Fufu hat Gedanken und einen stillen Blick. Mila formal/kühl, Dackel mit Größenkontrast, Röchelieu mit adeligem Pathos. Vier konkrete Antworten pro Runde: stark, ausgleichend, schwach, absurd. Höchstens drei Runden; zwei Siege gewinnen das Duell. Ohne zwei Siege entsteht ein wiederholbarer Gleichstand. Zwischenregie zeigt Körpersprache und kurze Reaktionen. Der gewünschte Kuh-Konter bleibt enthalten. Morpheus erhält kein Duell.

## Technik, Grafik und Audio

- Eine erweiterte Welt speichert Szene, besuchte Orte, Rätselzustände, Wetter und Journal. Wege und Dialogoptionen ergeben sich aus diesem Zustand. Die Brückenoberfläche meldet erst ihren tatsächlichen Abschluss. Alte Tor-Spielstände bleiben nutzbar; der vorzeitige alte Knochen wird bei der Migration entfernt.
- Gegenstände und Orte bleiben über SCUMM-Verben erreichbar. Verwendete Gegenstände werden zuverlässig geprüft; Fernauslösung von Rätseln in einer anderen Szene ist gesperrt. Fehlversuche zerstören keine wichtigen Gegenstände.
- Higgsfield erzeugt Hintergründe, Figuren und Zustandsvarianten nach ausgewerteten Referenzen. Fotos und Personennamen werden als Vorlage genutzt, nicht als Gelegenheit für erfundene Biografie oder Diagnose. Originale, Produktionsprompts und Referenzbezüge bleiben dokumentiert. Aktuelle Kirschgarten-/Brombeerfotos ersetzen bzw. korrigieren die betroffenen vorläufigen Kulissen.
- Frische Schritte und begrenzte Animationsphasen sollen den SCUMM-Stil halten. Leine, Fahrrad-Fahrtrichtung und Vordergrundschild werden in der echten Szene geprüft, ebenso Fufus langsamer Grundgang und ihr kurzer Brombeer-Fokus sowie Tessas Bodenposition am Waschbärenbaum.
- ElevenLabs-Rollen zunächst über Hörproben besetzen. Danach alle tatsächlich gesprochenen Zeilen und Geräusche erzeugen, prüfen und lokal einbinden. Fehlende direkte Zugänge werden über den vorbereiteten Claude-Code-Auftrag bedient. Keine API-Schlüssel im Spiel, keine als ElevenLabs ausgegebene Ersatzstimme. Die Untertitel bleiben stets unabhängig verwendbar.

## Abnahme und kleinster nützlicher Zwischenstand

Der kleinste nützliche Stand ist die zusammenhängend spielbare Erweiterung mit beiden Inselwegen, vorläufiger Ortsgrafik und lesbaren Dialogen. Dieser Stand ersetzt nicht das Endziel mit originalgetreu abgenommenen Kulissen und umfangreicher tatsächlicher Vertonung.

- [x] Originale Level-1-Rätsel in beiden Reihenfolgen prüfen; automatische Reihenfolgeprüfungen und erneute Browser-Durchläufe bestanden.
- [x] Beide Wetterwege samt Rückweg zum Tor in der Oberfläche bis zum Knochen durchspielen: Wasseruhr mit Sprunghilfe, Frost mit tatsächlichen kurzen Tastatureingaben ohne Hilfe.
- [x] Jeden Duelltyp mit Sieg, Niederlage und Gleichstand automatisch prüfen; Rollen und sichtbare Reaktionen zusätzlich im Browser kontrollieren.
- [x] Frühen Basti-Auftritt, spätere Flucht und Morpheus-Abstand ohne Duell prüfen; Frieda bleibt optional.
- [ ] Kirschgarten aktuell bebildern; Tessa bleibt unten, Waschbär oben; Wissensphase wiederholbar; konkrete Retrieval-Regie mit Dennis abstimmen und umsetzen.
- [ ] Vergleich der endgültigen Kulissen mit bestätigten Ortsfotos; bei der Brücke nur den belegten Verlauf beanspruchen.
- [x] Weltkarte, Wege, Journal, Objektkombinationen, Speicherstände und alte Spielstandmigration prüfen.
- [ ] Brücke mit Tastatur, Touch und Sprunghilfe prüfen; Tastatur und Sprunghilfe bestanden, vollständige Bedienung auf einem echten Touchgerät steht aus.
- [ ] Tatsächliche ElevenLabs-Aufnahmen aller festgelegten Rollen/Zeilen und SFX vorlegen, dekodieren, hören und offline im Spiel kontrollieren.
- [ ] Desktop und schmale Ansicht, Web-Build, Einzeldatei und Windows-Paket fertig prüfen; Ergebnisse ehrlich im neuen Prüfbericht festhalten.

## Noch benötigter persönlicher Input

Aktuelle Fotos vom Kirschgarten und Brombeerbusch; danach nur konkrete Abweichungen der Ortszuordnung klären. Für den Rückruf: Dennis’ Ablauf in den ersten Sekunden am Stamm, sinnvolle Distanz/Position, beobachtbare Umschaltmomente, passend verstärkte Handlung und Fehler, die im Spiel erlaubt sein sollen. Bis dahin wird weder ein universeller Rückruf behauptet noch die Hauptgeschichte an diesem offenen Punkt angehalten.
