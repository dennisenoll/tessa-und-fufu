# Auftrag für Claude Code: ElevenLabs-Vertonung der Karlsaue

Der folgende Text ist der vollständige Übergabeprompt. Status: vorbereitet, noch nicht an Claude Code gesendet. Die Beispiele in den Projektdateien sind keine bereits produzierten Aufnahmen.

---

Du produzierst die deutsche Vertonung und den Geräuschbestand für „Tessa und Fufu“, ein SCUMM-Point-and-Click-Abenteuer in der Kasseler Karlsaue. Dennis möchte ElevenLabs intensiv nutzen. Codex verantwortet die Spiel-Erweiterung und die spätere Audiointegration. Dein Auftrag ist die Medienproduktion und eine prüfbare Übergabe, nicht die gemeinsame Bearbeitung der Spiel-Engine.

**Arbeitsgrenzen und Quellen**

Lies den Code ausschließlich unter `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue`. Dies ist Codex' Worktree auf `codex/karlsaue-expansion`. Lese zuerst `docs/ELEVENLABS_PRODUCTION.md`, `src/speech/types.ts`, `src/speech/manifest.json`, `src/speech/casting.json` und `src/speech/sfx-briefs.json`. Anschließend die tatsächlich vorhandenen Dialog-, Welt-, Rätsel- und Duelltexte im aktuellen `src`-Baum. Dazu gehören jetzt ausdrücklich `src/world/raccoonRecall.ts`, `dogLearning.ts`, `duelPresentation.ts`, `duels.ts`, `world.ts` und die zugehörigen Texte in `App.tsx`, `TitleScreen.tsx`, `BellDuel.tsx` und `DogLearningNotes.tsx`. Kontrolliere den aktuellen Stand, bevor du Text extrahierst; der Quellstand kann sich nach dieser Übergabe weiter ändern. Der vorherige Stand `9e1ac31` ist kein vollständiger Textkatalog für diese Überarbeitung.

Schreibe sämtliche eigenen Dateien ausschließlich nach `F:\CLAUDE CODE F\FUN\Tessa-Fufu-Audio-Produktion\2026-09-karlsaue`. Lege dort deine Skripte, Kataloge, Master, Takes und Berichte an. Ändere keinen Code, keine Assets und keine Git-Metadaten im Codex-Worktree oder im ursprünglichen Spielordner. Kein Checkout, Reset, Commit, Merge, Push oder gemeinsamer Branch-Wechsel. Widersprüche und benötigte Quelländerungen meldest du in einem Übergabebericht; Codex integriert das abgenommene Paket später.

Lies die vorhandenen ElevenLabs-Unterlagen: `F:\CLAUDE CODE ROOT\_AdminClaude-Code\knowledge\wiki\sprach-ki-elevenlabs.md`; danach die dort verlinkten Sprachausgabe- und Musik/SFX-Quellnotizen und die relevanten offiziellen Rohdokumente in `F:\CLAUDE CODE ROOT\Web-Scraping-Werkstatt\ausgaben\elevenlabs-2026-09\raw\docs`. Nutze sie, aber überprüfe die beim tatsächlichen Aufruf verfügbare Modell- und Parameteroberfläche.

**1. Zugang und kleiner Pilot**

Prüfe zunächst deinen tatsächlich autorisierten ElevenLabs-MCP-, CLI- oder API-Zugang. Nutze vorhandene Anmeldungen; gib keine Schlüssel oder Token aus und schreibe sie nicht ins Spiel, in Reports oder Git. Wenn kein direkter Zugang vorhanden ist, benenne die konkret fehlende Verbindung statt so zu tun, als sei Audio generiert. Higgsfield bietet ElevenLabs-Sprachausgabe über `text2speech_v2`/`variant: elevenlabs`, aber keine SFX. Bei diesem Zugang gelten die Werkzeugregeln zur Stimmenauswahl: keine Voice-ID erfinden oder aus beliebigen Dokumentationsbeispielen übernehmen. Ein erforderlicher Nutzer-Picker darf nicht durch ein geratenes Preset ersetzt werden.

Lies die 16 Rollenprofile in `casting.json`. Verwende fiktive passende Stimmen aus rechtmäßig nutzbaren Presets/Bibliotheksstimmen oder einem autorisierten Voice-Design-Weg. Keine reale Person oder prominente Stimme imitieren; aus Fotos oder Namen folgen keine Stimmmerkmale oder Akzente. Keine Stimmklone von Dennis, Basti, Karim oder anderen Haltern erzeugen.

Erzeuge zuerst für Tessa, Fufu, Mila und eine Schildkröte je zwei kurze Kandidaten mit den vorgegebenen Probesätzen, insgesamt acht Hörproben. Nutze vorrangig Eleven v3 für ausdrucksvolle deutsche Gedanken. Falls Deutsch oder Konstanz eines Kandidaten leiden, vergleiche denselben Text mit Multilingual v2. Höre die Dateien wirklich; ASR allein beurteilt keine Stimme. Liefere eine kompakte Hörprobenübersicht mit eindeutigen Kandidatnamen und tatsächlichen Modell-/Stimmkennungen. Wenn deine Werkzeuge eine Wahl durch Dennis verlangen, halte diese Wahl offen; produziere währenddessen die unabhängigen SFX und den vollständigen Katalog weiter. Ansonsten kannst du innerhalb der freigegebenen Profile die überzeugendsten Kandidaten für einen vorgeschlagenen Cast wählen, klar als Vorschlag markieren und für die weitere Serie konsistent sperren.

Vor einer großen Serie: tatsächliche Batch-Kosten/Zeichenmenge und verfügbare Kapazität aus dem verwendeten Zugang prüfen. Keine Abonnements oder zusätzlichen Guthaben kaufen. Das Ziel ist intensive, gezielte Produktion; erfolglose Varianten nicht unbegrenzt wiederholen. Höchstens drei Takes je problematischer Zeile, danach konkret im QA-Bericht markieren. Gute abgenommene Takes werden wiederverwendet.

**2. Vollständiger Sprechkatalog und feste Rollen**

Erfasse alle tatsächlich aussprechbaren Zeilen der aktuellen Spielversion: Figureninteraktionen und Gedankentexte, Betrachtungs-/Benutzungsantworten, Dialogzweige, Rätselhinweise, Duelleröffnungen, gewählte Antworten aller Qualitätsstufen, Zwischenreaktionen, Siege/Niederlagen, Wetter- und Ortsvarianten sowie das Finale. Prüfe auch dynamisch zusammengesetzte Texte und Alternativwege. Ein bloßer Regex-Auszug aller Stringliterale genügt nicht; gleiche den Katalog mit den tatsächlich erreichten Textquellen und Zweigen ab. Menütexte, technische Fehlermeldungen und noch nicht gewählte Optionen brauchen keine automatische Sprachausgabe. Dokumentiere solche bewussten Ausnahmen.

Die aktuelle Überarbeitung ergänzt folgende Text- und Klangbereiche. Übernimm ihren Wortlaut ausschließlich aus dem aktuellen Code, nicht aus dieser Zusammenfassung:

- **Rückruf im Baumkreis:** Beobachten, Rückorientierung, Ruf, tatsächliche Rückkehr, Leckerli nach Ankunft, Fehler ohne Belohnung, Rücklauf zum Stamm und erneuter Versuch. Dennis’ festgelegtes Signal lautet exakt **„Zuuuuuu mir“**; verändere weder Schreibweise noch Reihenfolge der Szene. Der Ruf erfolgt erst nach Tessas Rückblick. Erzählertext, Dennis’ tatsächlich geäußertes Signal und Hundegedanken bleiben unterschiedliche Sprecher-/Ereignisrollen. Keine neue Rückrufmethode oder Sprecherimitation hinzufügen.
- **Neun Lernfragen und „Hundeerziehung 101“:** alle tatsächlich gesprochenen Fragen, gewählten Antworten und Rückmeldungen erfassen. Lesekarten und Quellenlinks werden nicht ungefragt zu einer langen Pflichtansage; dokumentiere ihre etwaige Nichtvertonung. Fachbegriffe mit `docs/DOG_LEARNING_SOURCES.md` abgleichen, den sichtbaren Wortlaut nicht zur Vereinfachung umschreiben.
- **Neue Duellregie:** neun individuelle Rundenregien und 36 Antwortposen mit ihren tatsächlichen Bell-/Gedanken- und Reaktionstexten prüfen. Posen sind keine automatisch gesprochenen Anweisungen. Ordne nur die im Spiel hörbar vorgesehenen Inhalte Stimmen beziehungsweise Hundegeräuschen zu; tatsächliches Bellen bleibt von Gedanken getrennt.
- **Titel und Begegnungen:** Fufus neuer Titelgedanke und der ferne Hund; Basti, Sunny und Morpheus erst an den Brombeeren. Entfernte Tor-Dialogzweige nicht anhand alter Dateien nachproduzieren.

Speichere `catalog/dialogue-catalog.json` mit stabiler ID, Ort, Sprecher, exakt sichtbarem Text, Herkunft im Quellcode, Sprechtext, Regie, benötigter Aussprache und Produktionsstatus. Zum Katalog gehört der gelesene Git-Commit plus ein Hash der verwendeten Textdateien, damit ein späterer Textwechsel auffällt. Identische Zeilen derselben Figur können auf dieselbe Aufnahme zeigen. Gleiche Worte anderer Figuren benötigen deren eigene Stimme. ID-Schema: `<ort>.<sprecher>.<funktion>.v1`; neue Wortlautfassung erhöht die Revision.

Sperre pro Rolle die echte Voice-ID, das Modell und die Grundeinstellungen in `catalog/voice-cast.json`. Nutze die vorhandenen Rollenprofile; ergänze für andere tatsächlich sprechende Charaktere ein ebenso klares Profil. Tessa ist die Bellerin. Fufu hat hörbare Gedanken, aber niemals einen neu erzeugten Bell-Sound. Waschbären sprechen nicht. Morpheus darf impulsiv sein, aber keine Behinderung imitieren und keine medizinische Zuschreibung vortragen. Dennis’ bestätigte Rückruf-Regie ist eingebunden: sprich nur die im aktuellen freigegebenen Spieltext enthaltenen Zeilen, erfinde keine zusätzliche Methode. In noch offenen Texten keine endgültigen kostenpflichtigen Takes verschwenden.

Aussprache: Tessa, Fufu, Sunny, Morpheus, Röchelieu, Karlsaue und Siebenbergen bewusst im Pilot prüfen. Die markierten offenen Namensbetonungen aus dem Casting bleiben als solche erkennbar. Regie-/Audio-Tags werden getrennt vom Bildschirmtext geführt. Nutze nur vom gewählten Modell unterstützte Aussprache- oder Pausenparameter. Pronunciation-Dictionary, Alias-Version und effektiver Sprechtext gehören in den Produktionsbericht. Der Untertiteltext wird für bessere Aussprache niemals stillschweigend geändert.

Produziere jede gewählte Dialogzeile separat. Ein sichtbarer Absatz mit mehreren Figuren wird als Folge eigener Sprecherclips geliefert; im Runtime-Manifest bildet `utterances` den ganzen sichtbaren Text samt UI-Sprecherlabel auf die Reihenfolge seiner `lineIds` ab. Kein Mensch soll alle Hunde mit einer Stimme vorlesen. Nach dem letzten Take erneut den Quellkatalog abgleichen und neue/geänderte Texte als offen oder nachproduziert melden.

**3. Geräusche, Ortsatmosphäre und Musik**

Produziere alle 24 Briefs und die darin angegebenen Varianten aus `sfx-briefs.json` über den echten ElevenLabs-Sound-Effects-Zugang. Das sind unter anderem Klingel, Fahrradpassage, Beeren, Pfoten, Tessa am Stamm, Waschbär, Ast, Wasser, Frost, Brücke und Mops. Fufus Schnüffeln enthält ausdrücklich kein Bellen. Menschenbrummen bleibt wortlos und fiktiv. Die vier 30-Sekunden-Atmosphären müssen nahtlos und leise loopbar sein. Hörprüfe die Schleife über mindestens drei Wiederholungen. Falls eine Modellgrenze abweicht, halte den tatsächlich verwendeten Parameter fest und optimiere den Schnitt, statt eine Fertigmeldung ohne Hörprobe zu schreiben.

Gleiche diese 24 bestehenden Briefs zusätzlich mit den neuen Auslösern ab: ferner Hund am Titel, einzelne Duell-Bellregien, geschützter Eintrittslauf von Tessa zum Stamm und Fufu zum Busch, Rückkehrpfoten, Leckerliübergabe und Tessas Rücklauf zum Stamm. Passende vorhandene Motive dürfen wiederverwendet werden. Fehlende Motive als zusätzliche Briefs im separaten Produktionsordner dokumentieren; nicht bloß wegen 36 Antwortposen 36 identische Geräusche erzeugen. Die endgültige SFX-Zahl ergibt sich aus dieser belegten Abdeckung, nicht aus dem alten Briefbestand allein.

Nach vollständiger Sprach-/SFX-Vorbereitung kannst du vier instrumentale eigene Musikstücke à 45–75 Sekunden über Eleven Music anlegen: (a) Weg/Brombeeren, leicht komisch und neugierig, (b) Teich/Schildkröten, ruhig und nachdenklich, (c) Kirschgarten bei Dämmerung, gespannte Holzfarben und kleine freche Figuren, (d) Schwaneninsel/Tempel, warmes philosophisches Finale. Stil: eigenständiges 90er-Adventure-Gefühl mit kleinen Holzbläsern, gezupften Saiten und diskreter Synthesefarbe, kein Orchesterbombast, kein Gesang, keine erkennbare Melodie eines bekannten Spiels. Das bestehende Musikmaterial nicht überschreiben. Liefere saubere Übergangspunkte und eine gesonderte Empfehlung, wo ein neuer Track wirklich besser ist.

**4. Qualität und Format**

Alle Texte sind Deutsch, klar und witzig gesprochen. Die Pointe braucht eine natürliche Pause, keine künstlich ausgedehnte Wartezeit. Anfang und Ende dürfen kein Wort beschneiden. Keine automatisch vorgelesenen Audio-Tags, keine fremden Stimmen im Hintergrund, kein zufälliges Lachen. Tessa und Fufu müssen selbst in kurzen Sätzen unterscheidbar bleiben. Hall für Schildkröten sparsam als separater Mix; trockenes Master erhalten.

Speichere verlustfreie Master, soweit der Zugang sie liefert, unveränderte Rohdateien und die abgenommenen Laufzeitdateien. Sprache: Mono-MP3, 44,1 kHz, vorzugsweise 128 kbit/s. Atmosphären stereo. Starte für Sprachmischung etwa bei −18 LUFS integrated und höchstens −1,5 dBTP; dies sind Projektziele, keine behaupteten ElevenLabs-Vorgaben. Sehr kurze Ausrufe nach Gehör/Sample-Peak abstimmen. Keine Zeitstreckung, um die sprechenden Figuren in eine starre Länge zu zwingen. Stimmen, Effekte und Musik bleiben separate Dateien.

Dekodiere jede gelieferte Datei vollständig mit FFmpeg, prüfe Dauer/Kanäle/Spitzen und höre jeden Sprachclip auf Wortlaut, Stimme, Aussprache, Timing und Artefakte. Automatische Transkription darf beim Abgleich helfen, ersetzt aber nicht den Hörtest. Prüfe alle Varianten der SFX und mindestens drei Wiederholungen jeder Atmosphäre. Schreibe pro Datei Ergebnis, Probleme und gewählten Take in `reports/audio-qa.json`.

**5. Konkrete Übergabe**

Liefere in deinem separaten Produktionsordner:

- `auditions/` mit acht Pilotdateien und `auditions/README.md` zur Auswahl.
- `catalog/dialogue-catalog.json`, `catalog/voice-cast.json`, `catalog/pronunciation.json` und `catalog/source-snapshot.json`.
- `runtime/manifest.json` im exakt vorhandenen `SpeechManifest`-Format. Nur vorhandene, gemessene und abgenommene Aufnahmen, mit tatsächlicher `voiceId`, Modell, `provider: elevenlabs`, Dauer in Millisekunden und exakt sichtbarem Text.
- `runtime/generated/speech/<speaker>/<line-id>.mp3` sowie die vollständigen `utterances`-Zuordnungen für Absätze mit wechselnden Sprechern. Keine absoluten Pfade oder externen URLs im Runtime-Manifest.
- `sfx/`, `ambience/` und gegebenenfalls `music/` plus `catalog/sound-manifest.json` mit ID, Datei, Modell, Prompt, tatsächlicher Dauer, Varianten, Loop-Punkten und passendem In-Game-Auslöser.
- `raw/` und `masters/` mit Provenienz; keine API-Schlüssel.
- `reports/audio-qa.json` und `HANDOFF.md`: erwartete/gelieferte/geprüfte/offene Zeilen pro Sprecher und Ort, tatsächliche Produktion, Kosten soweit verfügbar, geprüfte Formate, noch fehlende Nutzerentscheidungen und klare Integrationshinweise für Codex.

Ein möglicher späterer Integrationstest ist `node scripts/validate-audio.mjs --require-recordings`, nachdem Codex die Laufzeitdateien in seinen Worktree übernommen hat. Du führst ihn nicht durch Kopieren in den parallel bearbeiteten Worktree herbei. Du kannst dessen rein lokale Prüfregeln in deinem Übergabeordner nachvollziehen. Die vorhandene Testdatei beweist allein weder lückenlose Vertonung noch Hörqualität.

Berichte zum Schluss ehrlich: was jetzt hörbar vorliegt, was du persönlich bzw. mit verfügbaren Werkzeugen geprüft hast, was nur vorbereitet ist und was noch die Stimmenwahl oder einen autorisierten ElevenLabs-Zugang braucht. Keine Platzhalter als fertige Vertonung ausweisen.
