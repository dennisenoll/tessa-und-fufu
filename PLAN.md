# Karlsaue-Erweiterung · verbindlicher Arbeitsrahmen

Stand: 8. September 2026. Dennis hat die Umsetzung nach der Abstimmung freigegeben. Diese Datei hält die Entscheidungen, den geprüften spielbaren Zwischenstand und die noch offenen Abnahmepunkte fest; technische Nachweise stehen in [QA.md](docs/QA.md), der Überblick in [STATUS.md](STATUS.md).

## Ziel und Grenzen

Ein längeres, humorvolles SCUMM-Abenteuer für Dennis und Menschen, die Tessa, Fufu und ihre Karlsaue-Runde mögen. Persönliche Figuren, erkennbare Orte, rhetorische Duelle und kooperative Hunde bleiben der Kern. Das Spiel ist weder Ortsvermessung noch historische Rekonstruktion, Hundetrainingsanleitung oder Diagnose einer realen Person bzw. eines realen Hundes.

Der bestehende Einstiegsabschnitt erhält gezielten Feinschliff. Änderungen entstehen ausschließlich auf `codex/karlsaue-expansion` in der eigenen Arbeitskopie. `main` und Groks Inspirationsbranch bleiben außerhalb des Änderungsumfangs. Neue Beiträge anderer Werkzeuge werden vor einer Übernahme als konkrete Dateien und Änderungen verglichen.

## Spielablauf und verbindliche Entscheidungen

1. **Tor/Parkplatz:** Flausch- und Verb-Einstieg erhalten. Nach Tafel und gegenseitigem Beschnüffeln bestreitet Tessa das Mila-Duell. Taube und Hybrid bleiben in variabler Reihenfolge lösbar. Basti, Sunny und Morpheus erscheinen hier auf Dennis’ Wunsch nicht mehr. Röchelieu gibt anschließend den Weg zur Eiche frei. Der Titel erhält den fernen Hund und Fufus Gedanken.
2. **Monumentale Eiche:** Baumhöhle und Eremit beobachten, Lebensraum unberührt lassen, den Hinweis in der getrennten Cache-Nische abschreiben. Der Hinweis bleibt später nachholbar. Wege führen zurück zum Tor, zu den Schildkröten und optional zum Kirschgarten.
3. **Schildkröten zuerst:** Familie auf dem Ast kennenlernen. Erst danach öffnet sich der Weg zum Brombeerbusch. Noch keine Wetterlösung ohne die nachfolgenden Hinweise.
4. **Brombeeren:** Fufu entdeckt den Busch, läuft kurz beschleunigt dorthin und lässt den Menschen pflücken. Erst hier begegnen die Hunde Basti, Sunny und Morpheus. Der Hinweis nennt die Schwaneninsel und führt zu den Schildkröten zurück. Basti mit Brombeerplan oder bereits bekanntem Waschbären-Vorfall freundlich verlassen; Morpheus mit Gegenstand im Fang wird mit Abstand passiert. Bestätigter Blick: Wasser links, hoher Busch rechts, Tempel klein und teilweise hinter dem Busch verdeckt; Fufu ist eine unabhängige Figur.
5. **Schildkröten erneut:** Beeren und Eichen-Notiz verbinden. Variante A: Fufus kühler Gedanke schafft magischen Frost. Variante B: Wasseruhr erklärt bekommen, Kurbel im übersehenen Kasten am Tor holen, zum Teich zurückkehren und benutzen. Beide Varianten führen zum gleichen südlichen Brückenanfang und sind ohne Zufallsfund lösbar. Sobald ein Weg tatsächlich geöffnet ist, bleibt er in diesem Durchlauf erhalten; Gespräche schalten ihn nicht versehentlich um.
6. **Brücke:** Seitliche Adventure-Bewegung wechselt in einen kurzen Sprungabschnitt. A/D laufen, W/Leertaste springen, S langsam gehen, Hundwechsel und Touchknöpfe verfügbar. Beide Hunde müssen ankommen. Stürze setzen auf den letzten sicheren Pfeiler zurück; Sprunghilfe überwindet die gleichen Abschnitte ohne Strafe. Geografische Reiserichtung: Süden → Norden aus Richtung Siebenbergen.
7. **Schwaneninsel:** Tempel gemeinsam untersuchen, Versteck finden, erst hier den legendären Knochen aufnehmen. Der Abspann gehört dieser erweiterten Geschichte.

**Optionaler Kirschgarten/Baumkreis:** Tessa beschleunigt bis zum Stamm und bleibt auf dem Boden; Waschbär auf dem Ast. Ihr Eintrittslauf und Fufus Brombeerlauf werden bis zum Ziel geschützt, danach gilt wieder das normale Tempo. Neun wiederholbare Lernfragen sowie optionale Karten „Hundeerziehung 101“ vermitteln die abgestimmten Begriffe; Quellen und Grenzen stehen in [DOG_LEARNING_SOURCES.md](docs/DOG_LEARNING_SOURCES.md). Frieda mit schwarzem welligem Fell und weißer Brust bietet Fufu eine optionale Spielpause an.

**Rückruf, unabhängig vom Quiz:** Dennis wartet Tessas Rückorientierung ab. Erst wenn sie zurückblickt, folgt sein zuvor eingeübtes Signal **„Zuuuuuu mir“**. Tessa kehrt zu ihm zurück und wird nach der Ankunft mit einem Leckerli belohnt. Ohne Leckerli läuft sie wieder zum Stamm; der Versuch bleibt wiederholbar. Der erfolgreiche Abschluss wird gespeichert. Diese bestätigte situative Spielregie ersetzt keine allgemeine Trainingsanleitung; das Quiz löst sie nicht automatisch.

**Duelle:** Tessa bellt, Fufu hat Gedanken und einen stillen Blick. Mila formal/kühl, Dackel mit Größenkontrast, Röchelieu mit adeligem Pathos. Vier konkrete Antworten pro Runde: stark, ausgleichend, schwach, absurd. Höchstens drei Runden; zwei Siege gewinnen das Duell. Ohne zwei Siege entsteht ein wiederholbarer Gleichstand. Neun individuelle Rundenregien und 36 Antwortposen zeigen unterscheidbare Körpersprache; bei Mila wurde das Abwenden beim Sieg bestätigt. Der gewünschte Kuh-Konter bleibt enthalten. Morpheus erhält kein Duell.

## Technik, Grafik und Audio

- Eine erweiterte Welt speichert Szene, besuchte Orte, Rätselzustände, Wetter und Journal. Wege und Dialogoptionen ergeben sich aus diesem Zustand. Die Brückenoberfläche meldet erst ihren tatsächlichen Abschluss. Alte Tor-Spielstände bleiben nutzbar; der vorzeitige alte Knochen wird bei der Migration entfernt.
- Gegenstände und Orte bleiben über SCUMM-Verben erreichbar. Verwendete Gegenstände werden zuverlässig geprüft; Fernauslösung von Rätseln in einer anderen Szene ist gesperrt. Fehlversuche zerstören keine wichtigen Gegenstände.
- Higgsfield erzeugt Hintergründe, Figuren und Zustandsvarianten nach ausgewerteten Referenzen. Fotos und Personennamen werden als Vorlage genutzt, nicht als Gelegenheit für erfundene Biografie oder Diagnose. Drei neue Ortsfotos wurden in drei weiteren Higgsfield-Jobs verarbeitet; zwei Laufzeitkulissen sind ersetzt, die Gesamtzahl bleibt 27. Originale, Produktionsprompts, verworfener Versuch und verbleibende Bildabweichungen sind dokumentiert. Gehflächen sind an die engeren Kulissen angepasst und geprüft.
- Frische Schritte und begrenzte Animationsphasen sollen den SCUMM-Stil halten. Leine, Fahrrad-Fahrtrichtung und Vordergrundschild werden in der echten Szene geprüft, ebenso Fufus langsamer Grundgang und ihr kurzer Brombeer-Fokus sowie Tessas Bodenposition am Waschbärenbaum.
- ElevenLabs-Durchgang 1: Die vorhandene Lieferung ist als Testfassung integriert — 112 Sprachclips und fünf Schnitte des bestehenden Tessa-Bellers. Keine weitere Produktion, keine neue Stimmenauswahl und kein Durchgang 2. Dennis hört direkt im Spiel; die technische Prüfung ist getrennt dokumentiert. Untertitel bleiben unabhängig nutzbar.

## Abnahme der Welt-Erweiterung vor der Audiointegration

Der geprüfte spielbare Zwischenstand enthält die neuen Fotokulissen, Duellregien, Lerninhalte und Dennis’ Rückrufszene. Er hat 3.501 automatische Prüfungen, neue Builds und 14 Paketprüfungen bestanden. Tor, verpflichtende Duelle, Rückruf, neun Lernfragen und Brombeerbegegnung wurden in der neuen Oberfläche bedient. Beide vollständigen Wetterwege bis zum Ende wurden bereits auf der Fassung bei `9e1ac31` geprüft und nach den aktuellen Änderungen nicht nochmals durchgespielt. Die folgende Checkliste trennt erfüllte Arbeiten von persönlicher Ortsabnahme, externem Audio und noch nicht geprüften Geräten.

- [x] **Tor-Rätsel erhalten und prüfen:** automatische Reihenfolgeprüfungen sowie neuer tatsächlicher Browserlauf durch Vertrauen, Taube, Stock-Socke und Tor bestanden.
- [x] **Duelle gestalten und prüfen:** alle Duelltypen automatisch mit ihren Ergebnissen geprüft; neue Mila- und Röchelieu-Duelle im Browser beendet. Mila bei 390 Pixeln bedienbar; Abwenden beim Sieg sichtbar.
- [x] **Beide Inselwege spielbar machen:** Wasseruhr mit Sprunghilfe und Frost mit kurzen echten Tastatureingaben ohne Hilfe bis zum Knochen auf dem vorherigen Stand bei `9e1ac31` durchgespielt. Die aktuelle Weltprüfung deckt beide Wege weiterhin automatisch ab.
- [x] **Basti, Sunny und Morpheus erst an den Brombeeren zeigen:** Tor-Auftritt entfernt; erste Begegnung am Busch, Basti-Ausrede, geöffneter Rückweg und Wiederbesuch im Browser bestätigt.
- [x] **Brombeerhandlung prüfen:** Schildkröten-Erstbesuch als Voraussetzung, Fufu vor Ernte am Busch gebunden, Pflücken durch den Menschen, danach Fufu frei beweglich; beim Wiederbesuch kein erneuter Anlauf.
- [x] **Neue Fotos umsetzen:** Kirschgarten-/Brombeerfotos ausgewertet, Kamerarichtung bestätigt und zwei Ersatzkulissen in drei echten Higgsfield-Jobs erzeugt.
- [x] **Fotovergleich und eigene Sichtprüfung abschließen:** Referenzen, Prompts, endgültige Einzelbilder und zusammengesetzte Szenen im Browser geprüft. Figuren, Ufer und verdeckter Tempel angesehen; verbleibende künstlerische Abweichungen dokumentiert. Die Brückenbauform bleibt Fiktion.
- [ ] **Persönliche Ortsabnahme durch Dennis:** seine Einschätzung, ob die gezeichneten Orte ausreichend originalgetreu getroffen sind, steht noch aus.
- [x] **Neun Lernfragen und Lernkarten prüfen:** alle Fragen einschließlich falscher Antwort mit Erklärung und Wiederholung bedient; Lernkarten öffnen, schließen und scrollen bei 390 Pixeln ohne horizontales Überlaufen. Abschluss nach Neuladen bestätigt.
- [x] **Rückruf als eigenständige Szene prüfen:** früher Rufversuch, zwei Beobachtungsschritte, Rückkehr, fehlendes Leckerli mit Rücklauf zum Stamm und erneuter Erfolg mit Belohnung im Browser bestätigt. Quiz und Rückruf bleiben unabhängig.
- [x] **Rückrufabschluss speichern:** nach Neuladen/Wiederbesuch bleibt der Rückruf erledigt und Tessa frei beweglich. Der nachträgliche Schutz gegen Entscheidungen während des initialen Anlaufs wurde statisch geprüft und neu gebaut; diese genaue Eingabe wurde nicht noch einmal im Browser ausgelöst.
- [x] **Welt und Speicher prüfen:** Karte, Wege, Journal, Objektkombinationen sowie alte, beschädigte und neue Spielstände automatisch und in den dokumentierten UI-Fällen geprüft.
- [x] **Desktop und schmale Browseransicht prüfen:** neue Duelle, Rückruf und Lernkarten bei 390 Pixeln sowie Titel und zusammengesetzte Ortsbilder angesehen; keine offenen Appfehler gemeldet, abschließende Fehler-/Warnprotokolle leer.
- [x] **Neue Ausgaben bauen und prüfen:** 3.501 Tests, Typprüfung, Web-/Einzel-HTML-/Windows-Bau und 14 Paketprüfungen bestanden; 27 private Fotoreferenzen berücksichtigt. Prüfstand 8. September 2026, 09:26:53 Uhr MESZ.
- [x] **Einzeldatei bedienbar prüfen:** Titel/Inventaraktion und Speichern/Fortsetzen vor den letzten Rückrufkorrekturen geprüft; finale Datei danach erneut geladen und mit erhaltener Flauschwiese fortgesetzt. Alle Laufzeitmedien lokal eingebettet; drei Quellenlinks sind keine Spielabhängigkeiten.
- [ ] **Vollständiger Offline-Handlungsdurchlauf:** die finale Einzeldatei wurde nicht komplett bis zum Abspann ohne Verbindung durchgespielt; bisherige Paket- und Bedienbelege sind oben getrennt genannt.
- [ ] **Echtes Touchgerät:** vollständiger mobiler Durchlauf einschließlich Brückensteuerung auf einem physischen Gerät bisher ungeprüft; die schmale Browseransicht ersetzt ihn nicht.
- [ ] **Windows-Fenster:** EXE-Inhalt geprüft, tatsächliches Starten und Spielen im EXE-Fenster bisher ungeprüft.
- [x] **Audio-Testfassung integrieren:** 112 vorhandene Sprachclips und fünf bestehende Bellschnitte übernehmen, zusätzliche Hörstellen anbinden, Unterbrechungen und stumme Bedienung prüfen. Technischer Nachweis: [AUDIO_TESTFASSUNG.md](docs/AUDIO_TESTFASSUNG.md).
- [ ] **Hörabnahme durch Dennis:** Stimmen, Aussprache und Pointen direkt im Spiel beurteilen. Eine vorherige separate Stimmenauswahl entfällt; Durchgang 2 bleibt ausgeschlossen.

## Persönlicher Kontext und verbleibende Abstimmung

Neue Fotos, Brombeer-Kamerarichtung und Rückruf-Regie liegen vor und sind umgesetzt; sie werden nicht erneut pauschal angefragt. Eigene Foto- und Szenenprüfungen sind abgeschlossen. Dennis’ persönliche Ortsabnahme und die Hörabnahme im Spiel bleiben offen. Die gelieferten 112 Sprachclips sind integriert. Weitere Ortsfragen sind nur bei konkreten Unklarheiten nötig. Die Rückrufszene bleibt Dennis’ konkretes Parkbeispiel, keine universelle Erfolgsgarantie.
