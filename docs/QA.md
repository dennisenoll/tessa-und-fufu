# Prüfbericht · Karlsaue-Erweiterung · 8. September 2026

**Zwischenstand, kein Abschluss der gesamten Erweiterung.** Dieser Bericht ersetzt die Aussagen zur Vorgängerversion vom 7. September. Deren damalige vollständige Durchläufe, sechs Mops-Runden und fertige Ausgabepakete belegen nicht die jetzt erweiterte Fassung.

Arbeitskopie: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue`, Branch `codex/karlsaue-expansion`. Der kleinste aktuelle Stand enthält sieben Orte, beide Inselwege und sichtbare Dialoge. Aktuelle Ortsfotos, eine konkrete Rückrufsequenz und tatsächliche ElevenLabs-Aufnahmen fehlen noch für den gewünschten Gesamtumfang.

## Automatische Prüfungen

Zuletzt bestätigter Stand von `npm test`:

| Prüfung | Ergebnis | Was sie belegt |
|---|---:|---|
| `scripts/test-world.mjs` | **1.092 bestanden** | Alte Tor-Rätsel, alle drei-Runden-Ergebnisfolgen der Duelle, beide Welt-Lösungswege, NPC-Begegnungen, Quiz, Insel-Sperren, Spielstandmigration sowie bildbezogene Gehflächen und Pfade. |
| `scripts/test-bridge.mjs` | **80 bestanden** | Simulierte Bewegung/Sprünge beider Hunde über fünf Plattformen bei 20–144 FPS und verschiedenen Absprungzeitpunkten; Zwischenstände, Eingabe-Toleranzen, getrennten Fortschritt und Pausenverhalten. |
| `scripts/test-music.mjs` | **36 bestanden** | Passende Auswahl vorhandener lokaler Musik für Einstieg, Prüfungen, Duelle, sieben Orte und Ende; Existenz der gewählten Dateien. |
| `scripts/validate-audio.mjs` | **55 bestanden** | Schnittstelle und Abbruchverhalten des Sprachspielers sowie strukturell passende Produktionsdaten. **0 Aufnahmen**, 16 Rollenprofile und 24 Geräusch-Briefs. |

Die Weltprüfung spielt beide Wetterwege auf Engine-Ebene bis zum Knochen durch: Frost sowie Kurbel-Rückweg über das Tor. Sie prüft auch verbrauchte Gegenstände, Fufus Schweigen, Morpheus ohne Duell, optionale Basti-/Frieda-Begegnungen, Fehler im Quiz und alte bzw. beschädigte Speicherstände. Der Knochen kann nicht mehr am Tor oder aus einer anderen Szene genommen werden.

Die Brückenprüfung ist eine **Simulation der tatsächlichen Bewegungslogik** und belegt vollständige Sprungfolgen bei den getesteten Bildraten. Der zusätzliche vollständige Tastaturlauf in der tatsächlichen Browseroberfläche wird getrennt unten dokumentiert. Die Musikprüfung ist keine vollständige Hörabnahme. Die Audio-Prüfung belegt ausdrücklich keine fertig erzeugten Stimmen oder Geräusche.

Die aktuelle Typprüfung, der Web-Build und `npm run build:exe` waren erfolgreich; dabei wurde auch die Einzel-HTML erzeugt. Zusätzlich bestanden **14/14 Prüfungen von `scripts/verify-package.mjs` ohne Fehler**. Sie bestätigen 27 Weltgrafiken innerhalb von 79 eingebetteten Medieninhalten. Die SHA-256-Abgleiche aller 27 Weltgrafiken stimmen; das aus der Portable-EXE gelesene `app.asar` entspricht dem gebauten Archiv, seine HTML entspricht der aktuellen Einzel-HTML. Die 24 geprüften privaten Referenzdateien wurden nicht als Originalbytes im Paket gefunden; es enthält keinen Rohfotoordner und keine externen Laufzeit-Assets. Dieser Paketnachweis ersetzt keinen tatsächlichen EXE-Spielstart.

## Tatsächliche Browser-Durchläufe

Im Desktop-Browser wurde die Oberfläche tatsächlich bedient:

1. Neues Spiel am Tor mit Flauschwiese und Tafel, gegenseitigem Vertrauen, Taubenlösung und Stock-Socken-Kombination.
2. Mila mit zwei Rundensiegen und Röchelieu mit zwei Rundensiegen besiegt; danach zur Eiche gewechselt.
3. Eichenhöhle betrachtet und Geocache-Hinweis gelesen.
4. Kirschgarten besucht; eine falsche Quizantwort und anschließend alle drei richtigen Antworten ausprobiert.
5. Schildkröten erstmals besucht.
6. Basti mit Fufus Ausrede verabschiedet, Morpheus mit Gegenstand beobachtet und die Brombeeren mithilfe des Menschen gepflückt.
7. Zu den Schildkröten zurückgekehrt, die Beeren eingesetzt, Frost freigeschaltet und die Frostbrücke angesehen.

In einem zweiten tatsächlichen UI-Lauf wurde der Wasseruhr-Weg gewählt: Kurbel am Tor holen, zu den Schildkröten zurückkehren und das Wasser ablassen. Danach überquerten beide Hunde die trockene Brücke mit der Sprunghilfe, jeweils über vier weitere Steine. Der Übergang wartete auf beide Hunde. Gemeinsame Suche am Tempel und anschließendes Nehmen des Knochens führten zum Abspann: **7/7 Orte, zwei Duellsiege, kein Würdeverlust**.

Ein weiterer vollständiger Browserlauf begann mit einem neuen Spiel und führte über Tor, Eiche, den ersten Schildkrötenbesuch, Brombeeren und Beerenabgabe zu Fufus Frost. **Tessa und Fufu überquerten anschließend sämtliche vier Lücken der Frostbrücke mit echten Tastatureingaben an der Oberfläche, während die Sprunghilfe ausgeschaltet war.** Kurze aufeinanderfolgende D-Eingaben führten jeweils zum sichtbaren Absprungpunkt; W und weitere D-Eingaben führten über die Lücke. Nach Tessas Ankunft wechselte die Steuerung automatisch zu Fufu. Der Abschlussknopf wurde erst freigegeben, nachdem auch Fufu alle Sprünge geschafft hatte.

Sichtbare Positionen, Steinstatus und Abschlussansichten bestätigten diesen **vollständigen Tastaturlauf mit kurzen D-/W-Eingaben**. Der Lauf kam ohne direkte Eingriffe in den App-Zustand, Debugfunktionen oder Sprunghilfe aus. Langes menschliches Gedrückthalten wurde dabei nicht getestet. Anschließend wurden gemeinsame Tempelsuche, Knochen und Abspann erreicht. Der optionale Kirschgarten wurde in diesem Lauf nicht besucht: **6/7 Orte, zwei Duellsiege, ein Würdeverlust**. Der Würdeverlust entstand durch eine schwache erste Mila-Antwort, auf die zwei Rundensiege folgten. Die Fehler- und Warnprotokolle dieses Laufs waren leer.

Damit sind beide Wetterwege in der tatsächlichen Oberfläche bis zum Ende bestätigt: Wasseruhr mit Sprunghilfe und Frost mit Tastatureingaben ohne Hilfe. Hundwechsel mit Q und regulärer Fokuswechsel mit Tab wurden zusätzlich ausprobiert. Der zusätzliche Frost-/Tastaturnachweis bezieht sich auf den unveränderten Quellstand von Commit `6a2dc66`; dafür wurden weder Code noch Builds geändert.

Speichern, Neuladen und Fortsetzen wurden mit erhaltenem Fortschritt im Wasseruhr-Weg ausprobiert. Der korrigierte Neustart im Abspann beginnt jetzt tatsächlich ein neues Spiel am Tor. Die Karte ließ sich mit Escape schließen, der Fokus kehrte zur zugehörigen Schaltfläche zurück.

Die **aktuelle Einzel-HTML** wurde zusätzlich über einen lokalen Server im Browser geprüft: Spielstart, gerenderte Szene mit Hunden und Flausch, Inventarbedienung und Einsatz des Fells auf der Wiese. Nach Neuladen und Fortsetzen blieb dieser Fortschritt erhalten. Die abgefragten Fehler- und Warnprotokolle waren leer. Dies ist eine Prüfung des gebauten Einzeldatei-Spiels; die vollständigen Handlungsdurchläufe oben fanden in der Entwicklungsfassung desselben Quellstands statt.

## Schmale Ansicht und Entwicklungsbetrieb

Bei **390 × 844 Pixeln** wurden Tor-Oberfläche, Inventar, Karte, Journal und Abspann angesehen und bedient. Beschriftungen, Platzverteilung und Abspann wurden verbessert. Dies war weder ein vollständiger mobiler Handlungsdurchlauf noch ein Test auf einem physischen Mobilgerät.

Während eines Windows-Baus griff der Entwicklungsserver auf eine gesperrte temporäre Datei unter `release/` zu und brach ab. Erzeugte Ausgaben und Arbeitsdateien wurden von seiner Dateiüberwachung ausgeschlossen. Beim Folge-Build war die Spielseite weiterhin mit HTTP 200 erreichbar.

## Grafik und Interaktionsflächen

**27 Higgsfield-Grafiken** sind tatsächlich integriert und wurden visuell angesehen: 10 WebP-Dateien und 17 PNG-Dateien, darunter zwei Laufatlanten für Tessa und Fufu. Sie umfassen die neuen Ortskulissen, Frost-/Trockenvarianten, Figuren, Porträts, Titel und Ende. Produktionsprovenienz und technische Grafikprüfungen stehen in [WORLD_ART.md](WORLD_ART.md).

Hotspots wurden an die sichtbaren Formen angepasst: tatsächliche Baumhöhle, Schildkröten auf dem Holz, Waschbär auf dem Ast, Tempel und Nische. Gehflächen folgen dem Vorderweg und dem schrägen Schildkrötenufer; ein pauschaler Boden ab gleicher Bildhöhe würde Wasserlaufen erlauben. Automatisch geprüft wurden die empfohlenen Eintrittspunkte, unerlaubte Wasser-/Buschpunkte und die Zwischenpunkte aller Wege zu den neuen Interaktionszielen.

Zusammengesetzte Szenen wurden im Browser geprüft und korrigiert: Figuren auf festem Boden, Größen und Fußpositionen, Seniorinnenleine, Richtung des Radfahrers, Schild vor dem Flausch und die Laufphasen beider Hunde. Die ältere Kirschgarten-Vorlage und die vorläufige Brombeer-Kulisse müssen noch gegen Dennis’ neue Ortsfotos geprüft werden. Die Brückengestalt bleibt eine freie Spielrekonstruktion; nur die Süd-Nord-Orientierung ist persönlich bestätigt. Siehe [Quellen und Grenzen](WORLD_SOURCES.md).

## Erfolgs- und Abnahmestand

- [x] Sieben verbundene Orte, beide Lösungswege und wichtige Zugangssperren automatisch prüfen.
- [x] Wasseruhr-Weg im Browser mit beiden Hunden und Sprunghilfe bis zum Knochen und Abspann spielen.
- [x] Frostweg vom neuen Spiel bis zum Abspann spielen; beide Hunde über alle vier Brückenlücken mit kurzen D-/W-Tastatureingaben und ausgeschalteter Sprunghilfe führen.
- [x] Echten Tastatursprung, Hundwechsel, regulären Fokuswechsel sowie Speichern/Fortsetzen und Neustart ausprobieren.
- [x] 27 Higgsfield-Grafiken integrieren und die beschriebenen Szenen-, Figuren- und Laufdarstellungen prüfen.
- [x] Tor, Inventar, Karte, Journal und Abspann in der schmalen Browseransicht prüfen und verbessern.
- [x] Aktuelle Web-, Einzel-HTML- und Windows-Ausgaben erfolgreich bauen.
- [x] Einzel-HTML im Browser mit Inventaraktion und Fortsetzen prüfen; alle 14 separaten Paketprüfungen bestehen.
- [ ] Vollständigen mobilen Durchlauf auf einem echten Gerät prüfen.
- [ ] Tatsächlichen Start und Spielbetrieb der Windows-EXE prüfen.
- [ ] Aktuelle Kirschgarten-/Brombeerfotos einarbeiten und die Übereinstimmung mit den realen Orten nachvollziehbar prüfen.
- [ ] Dennis’ situative Rückruf-Regie erheben, als tatsächliches Spielsystem umsetzen und prüfen. Das gegenwärtige optionale Beobachtungsquiz besitzt dieses System noch nicht.
- [ ] Echte ElevenLabs-Stimmen und SFX erzeugen, mit Texten/Sprechern abgleichen, technisch dekodieren und hören; danach tatsächliche Offline-Abdeckung nachweisen.

## Fertige Dateien und Grenzen

Der aktuelle Web- und Windows-Bau war erfolgreich. Erzeugte Dateien:

- Web: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue\dist\index.html`.
- Einzel-HTML: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue\dist-single\index.html`.
- Windows: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue\release\TessaUndFufu-Portable.exe`.

Die geprüfte Einzel-HTML umfasst **36.692.142 Bytes**, die geprüfte EXE **118.830.224 Bytes**. Diese Größen gehören zum aktuellen erfolgreichen Bau. Einzel-HTML-Browserprüfung und 14 separate Paketprüfungen sind oben dokumentiert. Das tatsächliche Starten und Spielen im Windows-EXE-Fenster wurde **noch nicht geprüft**.

Automatische Prüfungen decken konkrete Logikfälle ab, keine beliebigen Klickfolgen oder alle Geräte. Die vollständige ElevenLabs-Produktion ist weiterhin offen; [Produktionsstand](ELEVENLABS_PRODUCTION.md) und [Claude-Code-Auftrag](CLAUDE_AUDIO_PROMPT.md) benennen den vorgesehenen Übergabeweg. Der Auftrag ist vorbereitet, wurde aber noch nicht an Claude Code gesendet. Es gibt **0 neue ElevenLabs-Aufnahmen**, somit auch keine abgeschlossene Hörabnahme. Das Gesamtziel wird durch diese bestandenen Zwischenprüfungen nicht als abgeschlossen markiert.
