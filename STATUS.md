# Karlsaue-Erweiterung · Arbeitsstand 8. September 2026

**Geprüfter spielbarer Zwischenstand.** Dennis’ neue Ortsfotos, bestätigte Brombeer-Kamerarichtung und konkrete Rückruf-Regie sind zusammen mit Lerninhalten und neuer Duellregie eingebunden. Die geänderten Szenen wurden im Browser geprüft; automatische Tests, neue Builds und Paketprüfung sind abgeschlossen. Tatsächliche ElevenLabs-Produktion und Dennis’ persönliche Ortsabnahme bleiben offen, deshalb ist der Gesamtauftrag noch nicht vollständig erfüllt. Frühere Enddurchläufe bei `9e1ac31` bleiben getrennt dokumentiert.

## Arbeitsort und Zusammenarbeit

- Eigener Branch: `codex/karlsaue-expansion`.
- Eigene Arbeitskopie: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue`.
- Ausgangsbasis: `a400dbd`; vorheriger geprüfter Zwischenstand dokumentiert bei `9e1ac31`.
- Änderungen entstehen in dieser Arbeitskopie. `main` und Groks `karlsaue-impulse` sind keine Änderungsziele; Beiträge von Claude Code oder Grok werden vor einer Übernahme verglichen.
- Der [Audio-Auftrag](docs/CLAUDE_AUDIO_PROMPT.md) sieht einen getrennten Lieferordner vor. Er ist vorbereitet, wurde aber noch nicht an Claude Code gesendet.

## Bestehender Spielumfang

Sieben verbundene Orte führen vom Tor/Parkplatz über Eiche, Schildkröten und Brombeeren zur Brücke und Schwaneninsel; der Kirschgarten/Baumkreis bleibt optional. Weltkarte, Journal, Hinweise, SCUMM-Verben, Inventarkombinationen und Spielstandmigration sind vorhanden. Der Knochen wird erst nach der Überquerung durch beide Hunde und gemeinsamer Suche am Inseltempel erreichbar.

Der Tor-Abschnitt behält Flauschwiese, Tafel, gegenseitiges Vertrauen, Taube, Stock-Socken-Kombination sowie Mila und Röchelieu. Zwei gewonnene Runden entscheiden die Duelle bei höchstens drei Runden. Fufu bellt nicht. Mila ist Karims Schäferhündin; der optionale Dackel ersetzt ihre Pflichtprüfung nicht.

Der Schildkröten-Erstbesuch kommt vor den Brombeeren. Mit Beeren und Eichen-Notiz öffnen sich zwei alternative Wege: Fufus Frost oder Wasseruhr mit Kurbel-Rückweg zum Tor. Baumhöhle und Eremiten-Lebensraum bleiben unberührt; die Rätselnotiz wird aus einer getrennten Nische abgeschrieben. Morpheus behält den Gegenstand im Fang und erhält kein Duell.

## Aktuelle Änderungen

- **Basti, Sunny und Morpheus erst bei den Brombeeren.** Ihr früherer Tor-Auftritt ist auf Dennis’ Wunsch entfernt. Die freundliche Gesprächsflucht und Morpheus’ Abstand bleiben Bestandteil der späteren Begegnung.
- **Zwei neue Fotokulissen.** Drei neue Fotos ergänzen den lokalen Referenzbestand auf 27 Dateien. Drei echte Higgsfield-Jobs – darunter eine gezielte Tempelkorrektur – ersetzen Kirschgarten und Brombeeren. Es bleiben **27 Laufzeitgrafiken: 10 WebP und 17 PNG**, einschließlich zweier Laufatlanten. Referenzen, verworfener Versuch und verbleibende Bildabweichungen stehen in [WORLD_ART.md](docs/WORLD_ART.md) und `photo-refinement-manifest.json`.
- **Bestätigte Ortsmerkmale.** Kirschgarten: grüner Baumkreis, Bänke, Kies und Blätterdach, kein Wasser. Brombeeren: Wasser links, hoher Busch rechts, schmaler Grasstreifen, kleiner teilweise verdeckter Tempel dahinter; Tessa und Fufu bleiben getrennte Figuren. Gehpfade sind angepasst und automatisch geprüft. Fotoreferenzen, endgültige Einzelbilder und zusammengesetzte Szenen wurden visuell geprüft; Dennis’ persönliche Ortsabnahme ist davon getrennt.
- **Neue Duellbühne.** Neun individuelle Rundenregien und 36 Antwortposen unterscheiden Bellverhalten, Körperhaltung und Reaktionen. Der Titel erhält einen fernen Hund und Fufus Gedanken. Tessa läuft beim Kirschgarten-Eintritt zum Stamm, Fufu beim Brombeer-Eintritt zum Busch; diese kurzen Läufe werden bis zum Ziel geschützt, anschließend gilt wieder das normale Tempo.
- **Neun Lernfragen und „Hundeerziehung 101“.** Weltlogik, Quiz und Lernkarten sind verbunden. Die Karten sind im Quiz und nach dem Kirschgartenbesuch über die Weltkarte erreichbar; Lesen beantwortet keine Frage. Der fachliche Definitionsabgleich steht in [DOG_LEARNING_SOURCES.md](docs/DOG_LEARNING_SOURCES.md).
- **Rückruf nach Dennis’ Regie.** Tessa schaut zuerst zurück; dann folgt das vorher eingeübte **„Zuuuuuu mir“**. Nach ihrer Ankunft gibt Dennis ein Leckerli. Geht er ohne Belohnung weiter, läuft sie zurück zum Stamm; ein weiterer Versuch bleibt möglich. Ablauf, Fehlversuch, erneuter Erfolg und gespeicherter Abschluss wurden im Browser geprüft. Das Quiz löst den Rückruf nicht automatisch; `retrievalPending` bezeichnet den offenen Spielvorgang, keine fehlende Auskunft von Dennis.

## Abgeschlossene Prüfungen dieses Zwischenstands

**3.501 automatische Prüfungen bestanden:** 1.131 Welt, 80 Brückenphysik, 1.984 Duellpräsentation, 139 Rückrufmodul, 39 Rückrufintegration, 37 Gehflächen, 36 Musik und 55 Audio. Typprüfung, Web-Build und Windows-Build einschließlich Einzel-HTML waren erfolgreich. Die anschließende **Paketprüfung am 8. September 2026 um 09:26:53 Uhr MESZ bestand 14/14 Checks**; 27 Weltgrafiken und 27 private Referenzdateien wurden geprüft.

Der Browsernachweis umfasst den Titel bei 1280 Pixeln Breite und die neue Mila-Bühne bei 390 Pixeln: drei Runden mit Gleichstand, Sieg und Sieg, bedienbare Antworten und sichtbares Abwenden beim Sieg. In einem eigenen weiteren Browserlauf wurden der Tor-Abschnitt mit Mila 2:1 und Röchelieu 2:0, Kirschgarten und Brombeeren geprüft.

Der Rückruf bestand einen zu frühen Rufversuch, zwei Beobachtungsschritte, tatsächliche Rückkehr, Rücklauf zum Stamm ohne Leckerli und einen erfolgreichen zweiten Versuch mit Belohnung. Alle neun Quizfragen, falsche Antwort mit Erklärung sowie Neuladen/Wiederbesuch wurden geprüft; Quiz und Rückruf blieben abgeschlossen, Tessa frei beweglich. Bei 390 Pixeln waren Rückruf und Lernkarten bedienbar, ohne horizontales Überlaufen. Am Brombeerbusch wurden Fufus Bindung vor der Ernte, Pflücken durch den Menschen, ihre anschließende Beweglichkeit, Bastis Ausrede, Rückweg und Wiederbesuch ohne erneuten Anlauf bestätigt. Die abschließenden Fehler-/Warnprotokolle waren leer; es wurden keine offenen Appfehler gefunden.

Die **Einzel-HTML vor den letzten Rückrufkorrekturen** wurde zusätzlich in einer isolierten Browserseite geprüft: Titel bei 390 × 844 Pixeln mit vollständig sichtbaren Hunden, Fufus Gedankenblase und erreichbarem Startknopf; vertikales Scrollen ist vorgesehen. Nach Zurücksetzen der Fenstergröße startete Enter das Spiel. Die Mausaktion „Benutze → Fell → Wiese“ erzeugte die sichtbare Flauschwiese; Neuladen und „Fortsetzen“ erhielten diesen Fortschritt. Fehler-/Warnprotokolle waren leer. Anschließend wurden Rückrufentscheidungen während des Anlaufs gesperrt und eine doppelte Ankunftsoption entfernt; die frischen Paketwerte unten gehören zum danach neu gebauten Stand.

**Auch die finale Einzel-HTML wurde danach erneut geladen und fortgesetzt.** Die Flauschwiese blieb sichtbar, das Spiel bedienbar, Fehler-/Warnprotokolle leer. Die schmale Titelansicht wurde dabei nicht erneut geprüft. Dies ist kein vollständiger Offline-Handlungsdurchlauf oder EXE-Fenstertest.

Der zuletzt ergänzte Schutz gegen Rückrufentscheidungen während Tessas initialem Anlauf wurde statisch geprüft und neu gebaut, jedoch nicht nochmals gezielt während dieses Anlaufs im Browser ausgelöst. Die Wetterwege und Brücke wurden nach dieser Überarbeitung nicht erneut vollständig gespielt. Die jeweiligen Belege und Grenzen stehen in [QA.md](docs/QA.md).

## Nachweise des vorherigen Standes bei 9e1ac31

Für die vorherige Fassung bestanden **1.092 Welt-, 80 Brückenphysik-, 36 Musik- und 55 Audio-Prüfungen** sowie Typprüfung, Web-/Einzel-HTML-/Windows-Bau und **14 Paketprüfungen**. Im Browser wurde der Wasseruhr-Weg mit Sprunghilfe bis zum Abspann gespielt: 7/7 Orte, zwei Duellsiege, kein Würdeverlust. Der Frostweg wurde mit beiden Hunden über alle vier Lücken durch kurze echte D-/W-Eingaben bei ausgeschalteter Sprunghilfe abgeschlossen: 6/7 Orte, zwei Duellsiege, ein Würdeverlust. Speichern/Fortsetzen, Neustart, schmale Ansicht und Einzel-HTML wurden ebenfalls geprüft.

Diese Ergebnisse bleiben nachvollziehbare frühere Belege. Sie sind **keine abschließende Prüfung der aktuell geänderten Kulissen, Texte, Duelle oder Rückrufsequenz**. Der vollständige frühere Bericht und die Abgrenzung stehen in [QA.md](docs/QA.md).

## Ausgaben

- Web: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue\dist\index.html`.
- Einzel-HTML: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue\dist-single\index.html`.
- Windows: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue\release\TessaUndFufu-Portable.exe`.

Die neu geprüfte HTML-Datei umfasst **36.984.463 Bytes**, die neue EXE **119.129.366 Bytes**. Bau und Paketprüfung vom 8. September 2026 um 09:26:53 Uhr MESZ sind samt SHA-256-Werten in [QA.md](docs/QA.md) festgehalten. Alle Spielmedien sind lokal; drei bewusst verlinkte Fachquellen sind keine Laufzeit-Abhängigkeiten. Das tatsächliche Spielen im EXE-Fenster wurde bisher nicht geprüft.

## Persönliche Abnahme und externe Produktion

- Dennis’ persönliche Einschätzung der dargestellten Orte. Fotovergleich, Bildprüfung und Szenenbedienung durch Codex sind abgeschlossen; sie ersetzen seine Ortskenntnis nicht.
- Vollständigen mobilen Durchlauf auf einem echten Gerät sowie Start und Spielbetrieb im Windows-EXE-Fenster prüfen.
- ElevenLabs-Durchgang 1 produzieren, integrieren und hören: ausschließlich Bell-Duelle samt zugehörigen Hundelauten, Schildkröten, sämtliche Gedanken Fufus und Bastis Aussagen. Übrige Stimmen, Geräusche, Atmosphären und neue Musik sind im ersten Durchgang ausgeschlossen; ein zweiter Schritt ist optional und braucht einen neuen Auftrag. Bestand weiterhin **0 neue Aufnahmen**; 16 Rollenprofile und 24 SFX-Briefs sind ein Vorrat. Der eingegrenzte Übergabeprompt ist vorbereitet und noch nicht gesendet.

Die Brücke folgt Dennis’ bestätigter Richtung **Süden → Norden, aus Richtung Siebenbergen zur Schwaneninsel**. Ihre Bauform bleibt eine Spielrekonstruktion ohne Foto der ehemaligen Anlage. Quellen, Lernbeispiele und fiktionale Elemente sind in [WORLD_SOURCES.md](docs/WORLD_SOURCES.md) getrennt beschrieben.
