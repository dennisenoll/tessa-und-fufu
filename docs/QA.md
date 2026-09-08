# Prüfbericht · Karlsaue-Erweiterung · 8. September 2026

**Geprüfter spielbarer Zwischenstand.** Neue Ortsfotos, Lerninhalte, Duellregie und Dennis’ Rückruf sind eingebunden, im angegebenen Umfang im Browser bedient und neu gebaut. Automatische Tests und Paketprüfung sind abgeschlossen; bei der Szenenprüfung blieben keine offenen Appfehler. Tatsächliche ElevenLabs-Produktion und persönliche Ortsabnahme durch Dennis stehen noch aus. Der Bericht trennt aktuelle Szenenprüfungen von den vollständigen früheren Enddurchläufen bei `9e1ac31` und nennt die nicht geprüften Geräte- und Bedienfälle.

Arbeitskopie: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue`, Branch `codex/karlsaue-expansion`.

## Aktueller Quellstand: bereits belegte Prüfungen

| Prüfung | Ergebnis | Aussage und Grenze |
|---|---:|---|
| `scripts/test-world.mjs` | **1.131 bestanden** | Welt, Dialoge, Rätsel, neun Lernfragen, Zugangssperren, Migration und szenenbezogene Pfade. |
| `scripts/test-bridge.mjs` | **80 bestanden** | Simulierte Sprungfolgen beider Hunde bei 20–144 FPS, Zwischenstände und Eingabetoleranzen. |
| `scripts/test-duel-presentation.mjs` | **1.984 bestanden** | Gezielte Prüfung der neuen Duellpräsentation mit neun individuellen Rundenregien und 36 Antwortposen; kein vollständiger Browsernachweis aller Duelle. |
| `scripts/test-raccoon-recall.mjs` | **139 bestanden** | Eigenständiges Rückrufmodul mit Rückorientierung, Ruf, Rückkehr, Belohnung, Rückfall und gespeichertem Abschluss; ergänzender Browsernachweis unten. |
| `scripts/test-recall-integration.mjs` | **39 bestanden** | Automatische Prüfungen der Rückrufintegration; kein Ersatz für die vollständige sichtbare Bedienfolge. |
| `scripts/test-walkbox.mjs` | **37 bestanden** | Korrigierte Gehflächen und Pfade einschließlich der neuen engen Kulissen. |
| `scripts/test-music.mjs` | **36 bestanden** | Auswahl vorhandener lokaler Musik; keine neue Musikproduktion oder Hörabnahme. |
| `scripts/validate-audio.mjs` | **55 bestanden** | Sprachspieler und vorbereitete Produktionsdaten; weiterhin 0 neue Aufnahmen. |
| Neue Higgsfield-Ortsbilder | **3 Jobs, 2 Ersatzkulissen** | Referenzen und endgültige Bilder visuell angesehen; erster Brombeerversuch verworfen, gezielte Tempelkorrektur übernommen. Laufzeitanzahl unverändert 27. |
| Neue Lerninhalte | **Integriert und bedient** | Neun Fragen in der Weltlogik; Lernkarten in App und Weltkarte. Fragen, Fehlantwort, Neuladen und schmale Kartenansicht im Browser geprüft. |

`npm test` bestand damit **3.501 Prüfungen**. Typprüfung, Web-Build und `build:exe` einschließlich Einzel-HTML waren ebenfalls erfolgreich. Die Gehflächen und Laufwege sind an die engere Uferzone und die Bank im neu gezeichneten Baumkreis angepasst und automatisch geprüft; die vollständige Szenenbedienung bleibt ein eigener Nachweis.

Der abschließende erneute Lauf dieser Prüfungen und Builds enthält die Review-Korrekturen am Rückruf: Während Tessas initialem Anlauf zum Stamm dürfen Entscheidungen die Rückrufphase noch nicht fortschalten. Außerdem wurde eine doppelte Ankunftsoption entfernt. Die unten dokumentierten Paketwerte gehören zum Bau nach diesen Korrekturen.

## Neue Builds und Paketprüfung

Prüfung: **8. September 2026, 09:26:53 Uhr MESZ** (`2026-09-08T07:26:53.084Z`). Quelle: `tmp/qa/package-audit.json`, Modus `static-package-audit-no-app-launch`. **14/14 Checks bestanden.** Die Ausgaben stammen aus dem geänderten Arbeitsstand auf Basis von `9e1ac31`; der Bericht vermerkt zu diesem Zeitpunkt einen noch nicht eingecheckten Arbeitsbaum.

| Datei | Größe | SHA-256 |
|---|---:|---|
| Einzel-HTML, gebaut 09:25:28 Uhr MESZ | 36.984.463 Bytes | `bddb2461ff190703a59e3fbe10fa1f77c42e625389be7822374beb941612f4e4` |
| Portable-EXE, gebaut 09:26:52 Uhr MESZ | 119.129.366 Bytes | `3ceb83e52458605d691c934bf6d4f536c4be9e084dbdaa41bc40f69a51dea71a` |

Alle **27 Weltgrafiken**, einschließlich der beiden Ersatzkulissen, stimmen bytegenau mit den eingebetteten Medien überein. Es gibt 79 unterschiedliche eingebettete Medieninhalte. Die **27 privaten Referenzdateien** wurden auf exakte Originalbytes geprüft: keine Treffer. Rohfoto-, Originalarchiv- und Quellordner fehlen im Paket. Das ist eine Prüfung der gelieferten Originaldateien, keine allgemeine Bildähnlichkeitsanalyse.

Das aus der Portable-EXE gelesene `app.asar` ist bytegleich mit dem gebauten Archiv und enthält exakt die neue Einzel-HTML. Die Einzeldatei benötigt keine separaten Skript-, Stil-, Bild- oder Mediendateien. Drei ausdrücklich zugelassene Quellenlinks führen zu OpenStax und AVSAB; sie sind Referenzlinks und keine Downloads für den Spielbetrieb. Die Electron-Anwendung im Paket ist x64. **Die Paketprüfung startet die EXE nicht und ersetzt keinen Spieltest im Windows-Fenster.**

## Aktueller Browsernachweis

- Titel bei **1280 Pixeln Breite** mit ferner Hundefigur und Fufus Gedanken angesehen.
- Neue Mila-Duellbühne bei **390 Pixeln Breite** über drei Runden bedient: Gleichstand, Sieg, Sieg. Antworten waren erreichbar; beim Sieg war das vorgesehene Abwenden sichtbar.
- Ein zusätzlicher eigener Opera-Tab auf `localhost:5180` wurde unabhängig vom Nutzer bedient: neuer Tor-Abschnitt einschließlich Mila **2:1** und Röchelieu **2:0**, anschließend Kirschgarten und Brombeeren. Gemischte Aktionen einer anderen gleichzeitig vom Nutzer bedienten Seite wurden für diesen Nachweis nicht verwendet.

**Rückruf:** Ein zu früher Rufversuch ließ das Signal ungesprochen. Zwei Beobachtungsschritte führten zur Rückorientierung; anschließend wurden tatsächliche Rückkehr, ausbleibendes Leckerli, tatsächlicher Rücklauf zum Stamm und ein zweiter erfolgreicher Versuch mit Belohnung bedient. Linksblick und Standpose wurden visuell sowie über die Darstellung geprüft; ein vermuteter Posenfehler beruhte auf einer älteren Aufnahme. Der zuletzt ergänzte Schutz gegen Entscheidungen während Tessas initialem Anlauf wurde statisch geprüft und neu gebaut, aber nach seiner Ergänzung nicht nochmals gezielt während dieses Anlaufs im Browser ausgelöst.

**Lernen und Speichern:** Alle neun Fragen wurden abgeschlossen, einschließlich einer falschen Antwort mit Erklärung und erneuter Antwortmöglichkeit. Nach Neuladen und Wiederbesuch waren Quiz und praktischer Rückruf weiterhin abgeschlossen; Tessa war frei beweglich. Das zeigt auch, dass der Abschluss beider Teile unabhängig erhalten bleibt. Bei **390 Pixeln Breite** waren Rückruf und Lernkarten bedienbar: Auf-/Zuklappen und Scrollen funktionierten; `clientWidth` und `scrollWidth` betrugen jeweils 390, ohne horizontales Überlaufen.

**Brombeeren:** Der notwendige Schildkröten-Erstbesuch wurde bestätigt. Fufu blieb vor der Ernte am Busch; ein Wegklick zeigte die passende Meldung. Als Fufu konnte der Mensch zum Pflücken angesprochen werden, danach war Fufu wieder frei beweglich. Basti, Sunny und Morpheus erschienen erstmals hier; Bastis Ausrede öffnete den Rückweg. Beim Wiederbesuch startete Fufu keinen erneuten Anlauf. Die Tempel-Betrachtung und die zusammengesetzte Szene mit beiden Hunden, NPCs und kleinem verdecktem Tempel wurden visuell geprüft.

Die abschließenden Fehler- und Warnprotokolle waren leer (`[]`), die temporäre Fenstergröße wurde zurückgesetzt. **Keine offenen Appfehler gemeldet.** Eine erneute Brückenüberquerung oder gesamte Wetterroute bis zum Ende war nicht Bestandteil dieses neuen Durchlaufs; dafür bleiben die älteren, getrennten Nachweise unten maßgeblich.

### Browserprüfung der Einzel-HTML

Eine isolierte In-App-Browserseite unter `http://127.0.0.1:5183/` lieferte die damals neu gebaute `dist-single/index.html`, noch vor dem Anlauf-Guard und der Bereinigung der Ankunftsauswahl. Der Titel wurde bei **390 × 844 Pixeln** visuell geprüft: vollständige Bildkomposition mit unbeschnittenen Hunden, Fufus Gedankenblase und erreichbarem Startknopf. Die Seite lässt sich dabei regulär vertikal scrollen; die temporäre Fenstergröße wurde anschließend zurückgesetzt. Dieser konkrete Browsernachweis wird nicht ohne erneute Bedienung dem späteren Paket mit neuer Prüfsumme zugerechnet.

Das Spiel startete per **Enter**. Anschließend wurde mit der Maus im Inventar **Benutze → Fell → Wiese** ausgeführt; die Flauschwiese erschien sichtbar. Nach Neuladen und Klick auf **Fortsetzen** blieb dieser Fortschritt erhalten. Die abgefragten Fehler- und Warnprotokolle waren leer (`[]`).

**Nach dem endgültigen Neubau mit den Rückrufkorrekturen** wurde dieselbe isolierte Seite erneut per Navigation geladen und lieferte die finale Einzel-HTML mit der oben dokumentierten Prüfsumme. Auf dem Titel erschien „Spaziergang fortsetzen“. Nach dem Klick war die Flauschwiese weiterhin sichtbar und das Spiel bedienbar; Fehler- und Warnprotokolle waren erneut leer (`[]`). Damit liegt auch für die finale Datei ein tatsächlicher Lade-/Fortsetztest vor. Die 390-Pixel-Prüfung wurde in diesem letzten Durchgang nicht wiederholt. Beide Prüfungen sind **kein vollständiger Offline-Handlungsdurchlauf**; das Windows-EXE-Fenster wurde weiterhin nicht gestartet.

## Aktuelle Bilder, Geografie und Texte

Die neuen Dateien `Kirschgarten_Baumkreis.jpeg`, `Baumkreis_Kirschgarten_bottom_up.JPEG` und `brombeer_Bush_mit_Tessa.jpg` ergänzen den lokalen Referenzbestand von 24 auf **27 Dateien**. `photo-refinement-manifest.json` dokumentiert drei tatsächliche Higgsfield-Jobs und zwei ersetzte Hintergründe; insgesamt bleiben **10 WebP- und 17 PNG-Laufzeitgrafiken**. Die neuen Dateien ersetzen nur Kirschgarten und Brombeeren. Fotoreferenzen, Prompts, endgültige Einzelbilder und zusammengesetzte Szenen wurden visuell geprüft. Dennis’ persönliche Bewertung der Originaltreue ist davon getrennt und noch offen.

Dennis bestätigte den Brombeerblick mit Wasser links, hohem Busch rechts und einem kleinen, teilweise verdeckten Tempel dahinter. Fufu und Tessa sind unabhängige Figuren. Der Tempel wurde gezielt verkleinert und verdeckt, bleibt aber etwas deutlicher als in der Fotovorlage. Im Baumkreis bestimmen grüne Bänke, Kiesfläche, unregelmäßige Bäume und dichtes Blätterdach die Kulisse; dort ist kein Wasser. Die Brückengestalt bleibt die bereits gekennzeichnete freie Rekonstruktion. Details: [WORLD_ART.md](WORLD_ART.md), [WORLD_SOURCES.md](WORLD_SOURCES.md).

Die neun Lernfragen und optionalen Karten wurden mit einem dokumentierten Definitionsabgleich ergänzt: [DOG_LEARNING_SOURCES.md](DOG_LEARNING_SOURCES.md). Lesen der Karten beantwortet keine Frage. Der Rückruf folgt Dennis’ inzwischen bestätigter situativer Regie und ist vom Quiz unabhängig. Erst nach Tessas Rückblick folgt **„Zuuuuuu mir“**, dann die tatsächliche Rückkehr und das Leckerli nach Ankunft. Ohne Belohnung läuft sie in dieser Spielszene wieder zum Stamm. Das ist keine universelle Rückrufgarantie.

Basti, Sunny und Morpheus sind aus dem Tor-Einstieg entfernt und erscheinen erst bei den Brombeeren. Geschützte Eintrittsläufe führen Tessa zum Stamm und Fufu zum Busch, danach gilt wieder das Normaltempo. Die neue Begegnung und die später wieder freie Bewegung wurden in den oben beschriebenen Fällen bestätigt.

## Historische Nachweise: Fassung bei 9e1ac31

Die folgenden Ergebnisse wurden **vor der aktuellen Foto-, Lern-, Duell- und Rückrufüberarbeitung** erzielt. Sie bleiben Belege für diesen früheren Stand, keine pauschale Freigabe neuer Änderungen.

| Frühere Prüfung | Ergebnis |
|---|---:|
| Welt, Duelle, Gehflächen, Spielstandmigration | 1.092 bestanden |
| Brückenphysik bei 20–144 FPS | 80 bestanden |
| Auswahl vorhandener lokaler Musik | 36 bestanden |
| Sprachspieler und Audio-Produktionsdaten | 55 bestanden; 0 neue Aufnahmen |
| Typprüfung, Web-, Einzel-HTML- und Windows-Bau | bestanden |
| Separate Paketprüfung | 14/14 bestanden |

Die damaligen Weltprüfungen umfassten beide Wetterwege bis zum Knochen, Insel-Sperren, optionale Begegnungen und beschädigte/alte Spielstände. Die Brückenprüfung simulierte vollständige Sprungfolgen beider Hunde; sie war kein Browser- oder Gerätetest. Die Musikprüfung war keine Hörabnahme.

Tatsächliche frühere Browserdurchläufe:

1. Tor neu gelöst: Flausch, Tafel, Vertrauen, Taube und Stock-Socke; Mila und Röchelieu gewonnen. Eiche mit Höhle und getrennter Notiz, Kirschgarten mit einer falschen und drei richtigen damaligen Quizantworten, Schildkröten-Erstkontakt, Basti-Ausrede, Morpheus-Betrachtung und Beerenpflücken bedient.
2. Wasseruhr-Weg mit Kurbel-Rückweg abgeschlossen. Beide Hunde überquerten die trockene Brücke mit Sprunghilfe, jeweils über vier Lücken; erst dann folgten Insel, gemeinsame Tempelsuche, Knochen und Abspann: **7/7 Orte, zwei Duellsiege, kein Würdeverlust**.
3. Vollständiger neuer Frostlauf ohne Kirschgarten: Beide Hunde überwanden alle vier Lücken mit kurzen echten D-/W-Eingaben bei ausgeschalteter Sprunghilfe. Sichtbare Positionen und Steinstatus bestätigten den Fortschritt; nach Tessa wechselte die Steuerung zu Fufu, der Abschluss wurde erst nach beiden freigegeben. Kein direkter Eingriff in den App-Zustand, kein Debug. Langes menschliches Gedrückthalten wurde nicht geprüft. Tempel und Abspann: **6/7 Orte, zwei Duellsiege, ein Würdeverlust** nach einer schwachen ersten Mila-Antwort, anschließend zwei Rundensiegen. Fehler-/Warnprotokolle leer. Dieser Nachweis entstand auf dem unveränderten Code von `6a2dc66` und wurde später bei `9e1ac31` dokumentiert.

Speichern, Neuladen und Fortsetzen im Wasseruhr-Weg sowie tatsächlicher Neustart am Tor nach dem Abspann wurden geprüft. Q wechselte den Hund, Tab den Fokus; Escape schloss die Karte mit Fokus-Rückkehr. Bei 390 × 844 Pixeln wurden Tor, Inventar, Karte, Journal und Abspann bedient und verbessert. Das war kein vollständiger mobiler Durchlauf und kein Test auf einem physischen Mobilgerät.

Die damalige Einzel-HTML wurde über einen lokalen Server gestartet: Szene mit Hunden/Flausch, Inventaraktion mit Fell auf der Wiese und Neuladen/Fortsetzen funktionierten; Fehler-/Warnprotokolle waren leer. Die 14 damaligen Paketprüfungen bestätigten 27 Weltgrafiken innerhalb von 79 eingebetteten Medien, identische SHA-256-Werte der Grafiken sowie Übereinstimmung des aus der Portable-EXE gelesenen `app.asar` und seiner HTML mit den gebauten Dateien. Die damals 24 geprüften privaten Fotodateien wurden nicht als Originalbytes gefunden; Rohfotoordner und externe Laufzeit-Assets waren nicht enthalten. Die aktuelle Paketprüfung weiter oben berücksichtigt zusätzlich die drei neuen Fotos und beide Ersatzkulissen.

Ein Entwicklungsserver-Abbruch beim Windows-Bau wurde auf die Überwachung einer gesperrten temporären Datei unter `release/` zurückgeführt. Erzeugte Ausgaben wurden aus der Dateiüberwachung ausgeschlossen; beim Folge-Build blieb die Seite mit HTTP 200 erreichbar. Figurenstand, Seniorinnenleine, Radfahrerrichtung, Schild/Flausch und Laufphasen wurden in den damaligen zusammengesetzten Szenen geprüft und korrigiert.

## Aktuelle Erfolgs- und Abnahmecheckliste

- [x] Neue Fotos auswerten, Kamerarichtung bestätigen und zwei Ersatzkulissen mit tatsächlichen Higgsfield-Jobs erzeugen.
- [x] Basti, Sunny und Morpheus aus dem Tor entfernen und auf die Brombeerbegegnung begrenzen.
- [x] Neun Lernfragen und Lernkarten in Weltlogik, App und Karte einbinden.
- [x] Rückruf-Regie mit Dennis klären und eigenständiges Modul automatisch prüfen.
- [x] Neue Duellpräsentation automatisch prüfen und Mila bei 390 Pixeln bedienen.
- [x] 3.501 Gesamttests, Typprüfung, neue Builds und 14 Paketprüfungen mit 27 Fotoreferenzen abschließen.
- [x] Einzel-HTML vor den letzten Rückrufkorrekturen im Browser prüfen: Titel bei 390 × 844, Start per Enter, Flauschwiese per Maus und Neuladen/Fortsetzen mit erhaltenem Fortschritt; Fehler-/Warnprotokolle leer.
- [x] Finale Einzel-HTML nach den Rückrufkorrekturen erneut laden und fortsetzen: Flauschwiese erhalten, Spiel bedienbar, Fehler-/Warnprotokolle leer.
- [x] Neue Brombeer-/Kirschgartenszenen samt Gehflächen, Eintrittsläufen, Figurenstand und Wiederbesuch in den beschriebenen Fällen bedienen und visuell prüfen.
- [x] Rückruf einschließlich Fehlversuch, tatsächlicher Rückkehr, Belohnung und gespeichertem Abschluss in der Oberfläche prüfen; Grenze des nachträglichen Anlauf-Guards oben dokumentiert.
- [x] Alle neun Lernfragen, Fehlantwort, Neuladen und unabhängigen Rückrufabschluss in der Oberfläche prüfen.
- [x] Neuen Tor-Abschnitt einschließlich Mila und Röchelieu sowie den Weg zu den überarbeiteten Szenen im eigenen Browserlauf prüfen.
- [ ] Persönliche Ortsabnahme durch Dennis; eigene Referenz-, Bild- und Szenenprüfungen sind abgeschlossen.
- [ ] Vollständigen Offline-Handlungsdurchlauf der finalen Einzeldatei durchführen; bisherige funktionale Teilbelege sind oben ausgewiesen.
- [ ] Vollständigen mobilen Durchlauf auf einem echten Gerät prüfen.
- [ ] Tatsächlichen Start und Spielbetrieb der Windows-EXE prüfen.
- [ ] Echte ElevenLabs-Stimmen und SFX erzeugen, integrieren, dekodieren und hören; Offline-Abdeckung nachweisen.

## Ausgabeziele und verbleibende Abnahme

- Web: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue\dist\index.html`.
- Einzel-HTML: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue\dist-single\index.html`.
- Windows: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue\release\TessaUndFufu-Portable.exe`.

Die früher gemessenen **36.692.142 Bytes HTML** und **118.830.224 Bytes EXE** gehören zum vorherigen Stand bei `9e1ac31`. Maßgeblich für den neuen Bau sind die weiter oben dokumentierten Größen und SHA-256-Werte vom 8. September 2026, 09:26:53 Uhr MESZ. Die beschriebenen Szenenprüfungen sind abgeschlossen. Persönliche Ortsabnahme, vollständiger Offline-Enddurchlauf, physisches Touchgerät und tatsächlicher Start-/Spieltest im EXE-Fenster bleiben offen. Ein vollständiger neuer Wetterweg bis zum Ende wird nicht behauptet.

ElevenLabs bleibt bei **0 neuen Aufnahmen**, 16 Rollenprofilen und 24 bestehenden Geräusch-Briefs. [Produktionsstand](ELEVENLABS_PRODUCTION.md) und [Claude-Code-Auftrag](CLAUDE_AUDIO_PROMPT.md) verlangen die erneute Extraktion der neuen Rückruf-, Lern-, Bell- und Titeltexte aus dem aktuellen Code. Der Auftrag ist vorbereitet und noch nicht gesendet; eine Hörabnahme ist folglich noch nicht abgeschlossen.
