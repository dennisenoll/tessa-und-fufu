# Karlsaue-Erweiterung · Arbeitsstand 8. September 2026

Dies ist ein Zwischenstand der größeren Erweiterung, **keine Erklärung, dass der gesamte Auftrag abgeschlossen ist**. Dennis hat die Arbeit während seiner Gassirunde ausdrücklich freigegeben. Neue Fotos vom Kirschgarten und vom Brombeerbusch sowie seine konkrete Rückruf-Regie werden noch berücksichtigt, bevor diese Teile als endgültig abgenommen gelten.

## Arbeitsort und Zusammenarbeit

- Eigener Branch: `codex/karlsaue-expansion`.
- Eigene Arbeitskopie: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue`.
- Ausgangsstand dieser Erweiterung: `a400dbd` (`Preserve reviewed adventure baseline before Karlsaue expansion`).
- Neue Spieländerungen entstehen in dieser Arbeitskopie. `main` und der Grok-Branch `karlsaue-impulse` sind keine Ziele für diese Änderungen. Kein automatisches Zusammenführen mit parallel laufender Claude-Code-/Grok-Arbeit.
- Der Audio-Auftrag für Claude Code hat einen getrennten Lieferordner; er soll keine Engine-, App- oder Branch-Änderungen vornehmen. Siehe [Audio-Auftrag](docs/CLAUDE_AUDIO_PROMPT.md).

## Umgesetzt und durch Engine-Tests belegt

- Sieben verbundene Orte: Tor/Parkplatz, monumentale Eiche, Schildkröten, Brombeeren, Kirschgarten, Brücke, Schwaneninsel. Wege sind zustandsabhängig; ein Journal und nächste Hinweise bleiben verfügbar.
- Der bisherige Tor-Abschnitt bleibt mit Flauschwiese, Tafel, gegenseitigem Vertrauen, Taube, Stock-Socken-Kombination und Röchelieu erhalten. Der Knochen liegt nicht mehr direkt hinter dem Tor.
- Mila ist Karims Schäferhündin und die Gegnerin der Pflichtprüfung. Ein optional gewonnener Dackel-Kampf ersetzt diese Prüfung nicht.
- Rhetorische Duelle: vier Antwortmöglichkeiten, richtige/ausgleichende/schwache/absurde Antwort, höchstens drei Runden, zwei gewonnene Runden zum Sieg. Ein ungelöstes Ergebnis ist ein wiederholbarer Gleichstand. Fufu bellt nicht; Tessa übernimmt die hörbare Bell-Rolle.
- Basti, Sunny und Morpheus können nach dem Mila-Sieg kurz am Tor auftauchen. Diese Begegnung ist optional und überlagert den Röchelieu-Eintritt nicht. Fufus Brombeer-Ausrede beendet sie, ohne die spätere Begegnung am Busch vorwegzunehmen.
- Am Brombeerbusch hilft der Mensch beim Pflücken. Basti wird freundlich verabschiedet; Sunny bleibt freundlich, Morpheus behält seinen Gegenstand. Kein Morpheus-Duell und kein Wegnehmen aus dem Fang.
- An der Eiche führt Beobachten zum Hinweis. Der Käfer und sein Lebensraum bleiben unberührt; der Zettel stammt aus einer getrennten Rätselnische und wird nur abgeschrieben.
- Erstkontakt mit den Schildkröten kommt vor dem Brombeer-Ort. Die Rückkehr mit Beeren und Eichen-Notiz öffnet zwei alternative Zauberwege: Fufus Frost oder die Wasseruhr. Für die Wasseruhr muss die Kurbel am Tor geholt und zurückgebracht werden.
- Der Kirschgarten ist ein optionaler Seitenpfad. Tessa bleibt unten am Stamm, der Waschbär oben. Drei Wissensfragen sind spielbar, falsche Antworten verursachen kein Game Over. Frieda ist eine optionale Spielpartnerin für Fufu; die Begegnung löst Tessas Rückruf nicht heimlich mit.
- Der Knochen wird erst auf der Schwaneninsel nach abgeschlossener Brückenüberquerung und gemeinsamer Suche am Tempel erreichbar.
- Spielstände v2 speichern Orte, Rätsel, Wetter und Journal. Alte abgeschlossene Spielstände werden mit erhaltenem Tor-Sieg an der Eiche fortgesetzt; der alte Knochen beendet nicht versehentlich die neue Geschichte. Teilweise gespielte alte Spielstände behalten ihren Fortschritt.

## Oberfläche und Medien im aktuellen Quellstand

- Ortsdarstellung, Weltkarte, Wege, Gespräche und Journal sind in die Oberfläche integriert.
- Der Brückenabschnitt besitzt Bewegung und Sprünge für beide Hunde, Zwischenstände sowie eine zuschaltbare Sprunghilfe. Erst wenn beide Hunde das andere Ufer erreichen, wird die Schwaneninsel geöffnet. Beide Hunde haben die trockene Brücke im Browser mit Sprunghilfe und die Frostbrücke vollständig mit kurzen D-/W-Tastatureingaben bei ausgeschalteter Sprunghilfe überquert.
- **27 tatsächlich erzeugte Higgsfield-Grafiken** sind eingebunden: 10 WebP-Kulissen bzw. Abschluss-/Titelbilder und 17 PNG-Figuren, Porträts und Atlanten, darunter zwei Laufatlanten. Die Bilder wurden visuell angesehen. Auftragstexte, Referenzen und Job-IDs stehen unter `src/assets/world/`; Details: [Grafikproduktion](docs/WORLD_ART.md).
- Zusammengesetzte Szenen wurden auf Figurenstand, Boden, Seniorinnenleine, Fahrrad-Richtung, Schild/Flausch und Laufphasen geprüft und korrigiert. Karte, Journal, Inventar und Abspann wurden auch bei 390 × 844 Pixeln geprüft und verbessert.
- Der Kirschgarten beruht bislang auf den älteren Fotos `Kirschgarten_Baumkreis_1_von_außen.jpeg` und `Kirschgarten_Baumkreis_1_von_innen_mit_Tessa_und_FRIDA.jpeg`. Der Brombeerbereich bleibt bis zu aktuellen Bodenaufnahmen vorläufig.
- Friedas Foto-Dateinamen verwenden sowohl `Frieda` als auch `FRIDA`. Der aktuelle Anzeigename lautet einheitlich „Frieda“; zusätzliche Lebensgeschichte oder Rassebehauptungen wurden daraus nicht erfunden.
- Sprachspieler, Rollenprofile, Geräusch-Briefs und Claude-Code-Übergabe sind vorbereitet. **Der aktuelle Sprachkatalog enthält noch keine neuen Aufnahmen.** Vollständige ElevenLabs-Vertonung und neue ElevenLabs-Geräusche sind damit noch nicht erfüllt. Details: [ElevenLabs-Produktion](docs/ELEVENLABS_PRODUCTION.md).

## Verifikation dieses Zwischenstands

`npm test`: **1.092 Welt-/Engine-Prüfungen, 80 Brückenphysik-Prüfungen, 36 Musik-Prüfungen und 55 Audio-Prüfungen bestanden**. Die Weltprüfung umfasst beide vollständigen Lösungswege, Duelle, optionale Begegnungen, Quiz, Gehflächen und Spielstandmigration. Die Brückenprüfung simuliert vollständige Sprungfolgen beider Hunde bei 20–144 FPS. Der Sprachkatalog enthält weiterhin **0 neue Aufnahmen**, 16 Rollenprofile und 24 Geräusch-Briefs; die Audio-Prüfungen bestätigen keine fertige Vertonung.

Im Browser wurde der Tor-Abschnitt neu gelöst, danach Eiche, Kirschgarten mit falscher und drei richtigen Quizantworten, Schildkröten und Brombeeren gespielt. Der Wasseruhr-Weg wurde mit Kurbel-Rückweg bis zum Ende gespielt: beide Hunde über die trockene Brücke mit Sprunghilfe, gemeinsame Tempelsuche, Knochen und Abspann mit **7/7 Orten, zwei Duellsiegen und keinem Würdeverlust**.

Ein weiterer vollständiger Browserlauf führte vom neuen Spiel über Tor, Eiche, Schildkröten und Brombeeren zu Fufus Frost und bis zum Knochen am Tempel. **Beide Hunde sprangen bei ausgeschalteter Sprunghilfe über alle vier Lücken, ausschließlich mit echten kurzen D-/W-Eingaben an der Oberfläche.** Sichtbare Positionen, Steinstatus und Abschluss bestätigten den Fortschritt; der Szenenwechsel wurde erst nach beiden Hunden freigegeben. Dieser Lauf ließ den optionalen Kirschgarten aus und endete mit **6/7 Orten, zwei Duellsiegen und einem Würdeverlust** nach einer schwachen ersten Mila-Antwort. Die Fehler-/Warnprotokolle waren leer. Langes menschliches Gedrückthalten wurde nicht getestet; der vollständige Tastaturlauf erfolgte mit kurzen aufeinanderfolgenden Eingaben.

Speichern, Neuladen und Fortsetzen wurden tatsächlich ausprobiert. Der korrigierte Neustart nach dem Abspann beginnt ein neues Spiel. Hundwechsel mit Q und regulärer Fokuswechsel mit Tab wurden ebenfalls ausprobiert.

Typprüfung, Web-Build und aktueller Windows-Build sind erfolgreich. **14/14 separate Paketprüfungen** bestanden. Die aktuelle Einzel-HTML wurde im Browser gestartet: gerenderte Szene und Inventar bedient, Flausch eingesetzt und nach Neuladen erfolgreich fortgesetzt; Fehler-/Warnprotokolle waren leer. Ein Konflikt des Entwicklungsservers mit einer gesperrten temporären Datei während des Windows-Baus wurde durch passende Ausnahmen für erzeugte Dateien behoben; beim Folge-Build blieb der Server erreichbar. Der aktuelle [Prüfbericht](docs/QA.md) trennt automatische Tests, tatsächliche Browser-Bedienung und noch offene Abnahmen.

## Fertige Dateien

- Web-Ausgabe: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue\dist\index.html`.
- Einzeldatei mit eingebetteten Medien: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue\dist-single\index.html`.
- Windows-Ausgabe: `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue\release\TessaUndFufu-Portable.exe`.

Die aktuellen Builds wurden erfolgreich erzeugt und separat geprüft. Die Einzel-HTML umfasst **36.692.142 Bytes**, die EXE **118.830.224 Bytes**. Die Paketprüfung bestätigt unter anderem die eingebetteten 27 Weltgrafiken sowie identische HTML-Inhalte im Windows-Paket. Das tatsächliche Starten und Spielen im EXE-Fenster wurde noch nicht geprüft.

## Bewusst noch offen

- Aktuelle Ortsfotos von Kirschgarten und Brombeerbusch einarbeiten; genaue Blickrichtung und markante Formen an den endgültigen Kulissen prüfen.
- Dennis’ persönliche Rückruf-/Retrieval-Regie für Tessa am Stamm. `retrievalPending` hält diese Grenze ausdrücklich fest. Das Beobachtungsquiz allein ist keine praktisch abgenommene Rückrufmethode.
- Vollständige Stimmen- und SFX-Produktion, Wortlaut-/Rollenabgleich, technische Prüfung und Hörabnahme; anschließend Offline-Abdeckung nachweisen.
- Einen vollständigen mobilen Durchlauf auf einem echten Gerät sowie das Start-/Spielverhalten der EXE prüfen. Die schmale Browseransicht wurde geprüft, ein physisches Mobilgerät bisher nicht.
- Tatsächliche ElevenLabs-Produktion an Claude Code übergeben. Der [fertige Auftrag](docs/CLAUDE_AUDIO_PROMPT.md) wurde vorbereitet, aber noch nicht gesendet.

## Bestätigte Geografie und Fiktion

Dennis bestätigte den Kirschgarten als „Baumkreis“. Die Brücke führt **von Süden nach Norden**, aus Richtung Insel Siebenbergen nach oben auf der Karte zur Schwaneninsel. Fotos ihres ehemaligen Verlaufs oder ihrer Überreste liegen nicht vor. Die gezeichnete Brückenform ist daher eine **Spielrekonstruktion**, kein Nachweis einer historischen Bauform. Karte, Eremitenfigur, Cache-Rätsel und Wetterzauber sind entsprechend eingeordnet in [Quellen und Grenzen](docs/WORLD_SOURCES.md).
