# Auftrag für Claude Code: ElevenLabs – erster Durchgang

Historischer Produktionsauftrag vom 08.09.2026. Claude hat 112 Sprachclips und fünf Schnitte des vorhandenen Tessa-Bellers geliefert; diese sind jetzt integriert. Nicht erneut produzieren. Dennis hat die separate Stimmenauswahl durch eine Hörabnahme direkt im Spiel ersetzt. Aktueller Stand: [Audio-Testfassung](AUDIO_TESTFASSUNG.md). Der folgende Auftrag bleibt als Herkunftsnachweis erhalten.

---

Produziere mit ElevenLabs die deutsche Vertonung für den **ersten Durchgang** von „Tessa und Fufu“. Codex übernimmt später die Integration ins Spiel. Dein Auftrag umfasst ausschließlich die folgenden vier Bereiche.

## 1. Verbindlicher Umfang

| Bereich | Im ersten Durchgang enthalten |
| --- | --- |
| Bell-Duelle | Alle vorhandenen Duelle mit Mila, Dackel und Röchelieu: Eröffnungen, Provokationen, sämtliche wählbaren Konter aller Qualitätsstufen, tatsächlich gesprochene Zwischenreaktionen sowie Sieg, Niederlage und Gleichstand. Dazu die unmittelbar zu diesen Duellen gehörenden Bell- und Mopslaute. Gedankenstimmen und echte Hundelaute getrennt liefern. Regie und Körperhaltungsbeschreibungen nicht vorlesen. |
| Schildkröten | Alles, was die Schildkröten tatsächlich sagen: Erstkontakt, Wiederbesuch, Hinweise, beide Wetterwege und optionale Gesprächszweige. Nur tatsächlich sprechende Schildkröten besetzen; keine zusätzlichen Sprecher aus ungenutzten Profilen erfinden. |
| Fufus Gedanken | Sämtliche vorhandenen Gedanken Fufus im ganzen Spiel, einschließlich Titel, Ortswechsel, Rätsel, Rückrufszene und Finale, soweit dort solche Gedanken stehen. Auch Fufu-Zitate innerhalb eines sonstigen Erzählerabsatzes erfassen. Fufu bellt nicht. |
| Basti | Alles, was Basti tatsächlich sagt, einschließlich Gesprächszweigen und Reaktionen auf die Gesprächsflucht. Sein Auftritt liegt an den Brombeeren; entfernte Torzweige nicht nachproduzieren. |

**Im ersten Durchgang ausdrücklich ausgeschlossen:** allgemeine Erzählertexte, Betrachtungs- und Benutzungsantworten anderer Figuren, Tessas Gedanken außerhalb der Duelle, Dennis’ Rückruf „Zuuuuuu mir“, sonstige Rückrufansagen, Lernfragen/Quizfeedback/Lernkarten, weitere NPC-Stimmen, allgemeine Geräusche, Ortsatmosphären und neue Musik. Ein eindeutig zugeordneter Fufu-Gedanke innerhalb solcher Texte bleibt enthalten; der umgebende Absatz wird dadurch nicht vollständig zum Sprechauftrag. Entsprechend sind bei Schildkröten und Basti nur deren eigene Äußerungen enthalten.

Diese übrigen Inhalte sind **optional für einen zweiten Schritt**. Nicht im ersten Durchgang generieren, probevertonen oder als Pflichtlücken zählen. Nach Abschluss von Durchgang 1 stoppen; Durchgang 2 braucht einen neuen Auftrag von Dennis. Vorhandene Musik und Geräusche bleiben bestehen. Die 16 Rollenprofile und 24 SFX-Briefs im Projekt sind ein Vorrat, kein Auftrag, alles abzuarbeiten.

## 2. Arbeitsort und Quellen

Lies das Spiel ausschließlich unter `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue`, Branch `codex/karlsaue-expansion`. Lies `docs/ELEVENLABS_PRODUCTION.md`, `src/speech/types.ts`, `manifest.json` und `casting.json` im Verzeichnis `src/speech`. Dieser eingegrenzte Auftrag hat Vorrang vor älteren Vollvertonungsplänen und umfangreicheren Profil-/Briefbeständen.

Ermittle die tatsächlich erreichbaren Texte aus dem aktuellen `src`-Baum, besonders `world/duels.ts`, `world/duelPresentation.ts`, `world/world.ts`, `world/raccoonRecall.ts`, `App.tsx`, `gameData.ts`, `components/BellDuel.tsx` und `components/TitleScreen.tsx`. Suche Fufus Gedanken im gesamten Quellbaum, nicht nur nach `speaker: fufu`: Einige stehen zitiert in Erzählertexten. Prüfe dynamische Varianten und Sprecherwechsel inhaltlich; ein bloßer Regex-Auszug aller Strings genügt nicht. Verändere oder erfinde keine Spieltexte. Menübeschriftungen und noch nicht gewählte Optionen werden im Spiel nicht automatisch vorgelesen; die Duellkonter müssen dennoch für jede mögliche spätere Auswahl als Clips vorhanden sein.

Schreibe alle eigenen Dateien ausschließlich nach `F:\CLAUDE CODE F\FUN\Tessa-Fufu-Audio-Produktion\2026-09-karlsaue`. Kein Schreiben in Spielordner oder Codex-Worktree, kein Checkout, Reset, Commit, Merge oder Push. Codex integriert später. Benötigte Änderungen an der Oberfläche oder den Abspielauslösern beschreibst du im Übergabebericht.

Nutze die vorhandenen ElevenLabs-Unterlagen unter `F:\CLAUDE CODE ROOT\_AdminClaude-Code\knowledge\wiki\sprach-ki-elevenlabs.md` und die relevanten gespeicherten Herstellerdokumente unter `F:\CLAUDE CODE ROOT\Web-Scraping-Werkstatt\ausgaben\elevenlabs-2026-09\raw\docs`. Prüfe die beim tatsächlichen Zugang verfügbaren Modelle und Parameter.

## 3. Zugang, Besetzung und Produktion

Prüfe den tatsächlich autorisierten ElevenLabs-Zugang; keine Schlüssel ausgeben oder in Git/Reports schreiben. Fehlt der Zugang, benenne die fehlende Verbindung. Verwende nur echte, beim verfügbaren Zugang auswählbare Stimmen. Ein vom Werkzeug verlangter Stimmenpicker darf nicht durch geratene IDs ersetzt werden.

Besetze nur Rollen, die für die vier Bereiche benötigt werden. Nutze passende fiktive Bibliotheks-/Presetstimmen oder autorisiertes Voice Design, keine Imitationen realer Halter oder Prominenter. Basti bleibt eine fiktive Rollenstimme. Erzeuge zunächst eine kurze Hörprobe je benötigter Rolle; einen zweiten Kandidaten nur bei unpassendem Klang oder unzureichender Unterscheidbarkeit. Besonders Fufu, Basti, Schildkröten und die Duellgegner müssen auseinanderzuhalten sein. Keine Hörproben für ausgeschlossene Nebenrollen.

Prüfe Deutsch, Namen, Pointe und Natürlichkeit durch tatsächliches Anhören. Halte echte Voice-ID, Modell und Einstellungen je Rolle fest. Wenn eine Nutzerwahl nötig ist, bearbeite währenddessen den eingeschränkten Katalog und andere bereits freigegebene Inhalte aus Durchgang 1 weiter, nicht ausgeschlossene SFX. Prüfe vor der Serie verfügbare Kapazität und tatsächliche Kosten; keine Guthaben oder Abonnements kaufen. Höchstens drei Takes je problematischer Zeile, danach den konkreten Mangel melden.

Erzeuge jede ausgewählte Sprechzeile separat. Produziere nur unmittelbar für die Bell-Duelle benötigte Hundelaute über einen echten Sound-Effects-Zugang; TTS ist dafür kein Ersatz. Prüfe dafür gezielt passende Einträge in `sfx-briefs.json` und die konkrete Bellregie. Gleiche Bellmotive dürfen wiederverwendet werden; 36 Antwortposen verlangen nicht automatisch 36 neue Geräusche. Kein Bellen für Fufu, keine allgemeine SFX-Serie und keine Musikproduktion.

## 4. Katalog und Einbindung

Erstelle einen vollständigen Katalog **nur für Durchgang 1** mit stabiler ID, Bereich, Ort, tatsächlichem Sprecher, exakt sichtbarem Quelltext, zu sprechendem Ausschnitt, Herkunft, Regie und Produktionsstatus. Dokumentiere Commit und Dateihashes. Identische Worte derselben Figur dürfen denselben Clip verwenden; unterschiedliche Figuren brauchen eigene Aufnahmen. Wortlautänderungen erhalten neue Revisionen.

Bei gemischten Absätzen bleibt der ganze sichtbare Text erhalten. Nimm nur enthaltene freigegebene Äußerungen auf, etwa Fufus Gedanken oder Bastis direkte Rede. Die `utterances`-Zuordnung referenziert den unveränderten Gesamttext samt UI-Sprecherlabel, ihre `lineIds` aber ausschließlich diese produzierten Ausschnitte in richtiger Reihenfolge. Den ausgelassenen Erzähleranteil im Katalog als bewusst unvertont dokumentieren, nicht als fehlenden Pflichtclip. Fehlt etwa für den Titelgedanken oder einen Duelltext noch ein Abspielauslöser, melde das konkret für Codex; ändere dafür nicht selbst das Spiel.

Das Runtime-Manifest muss dem vorhandenen `SpeechManifest` entsprechen: echte vorhandene Dateien, `provider: elevenlabs`, tatsächliche `voiceId`, Modell und gemessene Dauer. Keine Platzhalter, absoluten Dateipfade oder externen URLs. Produktionsregie und Aussprachehilfen bleiben getrennt von den unveränderten Untertiteln.

## 5. Qualität, Übergabe und Abschluss

Liefere unveränderte Rohdateien, verfügbare verlustfreie Master und Laufzeitdateien. Sprache vorzugsweise Mono-MP3, 44,1 kHz/128 kbit/s; Stimmen und Duellgeräusche getrennt. Vollständig mit FFmpeg dekodieren und jeden Clip auf Wortlaut, Stimme, Aussprache, Beginn/Ende und Artefakte hören. ASR ist nur eine zusätzliche Kontrolle. Kein Zeitstrecken zum Erzwingen einer Länge.

Liefere im separaten Produktionsordner:

- `auditions/` mit kurzen Hörproben der tatsächlich benötigten Rollen und Übersicht.
- `catalog/dialogue-catalog.json`, `voice-cast.json`, `pronunciation.json` und `source-snapshot.json` innerhalb von `catalog/`.
- `runtime/manifest.json` und `runtime/generated/speech/<speaker>/<line-id>.mp3`, einschließlich der benötigten `utterances`-Zuordnungen.
- `sfx/duels/` und `catalog/sound-manifest.json` ausschließlich für die produzierten Duellgeräusche mit Herkunft, Modell, Prompt, Dauer und Spielauslöser.
- `raw/`, `masters/`, `reports/audio-qa.json` und `HANDOFF.md`.

`HANDOFF.md` zählt erwartete, gelieferte, geprüfte und offene Inhalte getrennt für Bell-Duelle, Schildkröten, Fufus Gedanken und Basti. Ausgeschlossene Inhalte stehen separat als „optional, Durchgang 2 – nicht beauftragt“, nicht als Abnahmekriterium. Ein knapper Ausblick genügt; kein vollständiger Produktionskatalog für den Rest.

Der spätere technische Integrationstest `node scripts/validate-audio.mjs --require-recordings` ersetzt weder Abdeckungsprüfung noch Hörtest. Codex führt die Integration und den Spieltest durch. Melde ehrlich, was hörbar vorliegt, geprüft wurde oder noch fehlt. **Durchgang 1 ist abgeschlossen, wenn die vier vereinbarten Bereiche vollständig geliefert und geprüft sind; vollständige Spielvertonung ist dafür nicht erforderlich. Beginne Durchgang 2 nicht automatisch.**
