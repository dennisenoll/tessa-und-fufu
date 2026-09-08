# ElevenLabs: Stimmen und Klang der Karlsaue

Stand: 08.09.2026. Produktionsvorbereitung und Laufzeitschnittstelle sind implementiert. **Noch keine neuen Sprachaufnahmen oder ElevenLabs-Geräusche erzeugt.** Das Spiel bleibt vollständig mit sichtbaren Texten bedienbar. Der leere Aufnahmekatalog ist kein behaupteter Vertonungsabschluss.

## Geprüfter Zugang

Bei der Zugangsprüfung boten die Codex-Werkzeuge Higgsfield `generate_audio` mit `model: text2speech_v2` und `variant: elevenlabs`. Dafür sind eine echte ausgewählte `voice_id` und der zugehörige `voice_type` nötig. Der Stimmenpicker verlangt eine Auswahl im nächsten Nutzerturn; es liegt noch keine solche Auswahl vor. Während der bisherigen Vorbereitung wurde weder ein beliebiger Stimmen-Identifier eingesetzt noch eine andere Engine als ElevenLabs unterschoben.

Higgsfields Sprachwerkzeug erzeugt laut eigener Beschreibung **keine Musik oder Soundeffekte**. In den verfügbaren direkten Tools ist kein separater ElevenLabs-Server vorhanden. Geprüft wurden außerdem nur passende Umgebungsvariablennamen, der installierte CLI-Befehl und die Servernamen bekannter Konfigurationsdateien: kein ElevenLabs-CLI-Befehl und keine passende API-Umgebungsvariable in diesem Prozess; Claudes globale Servernamen sind `firecrawl`, `exa`, `higgsfield`, `sistrix`. Daraus folgt keine Aussage über andere, ununtersuchte Anmeldungen. Schlüsselwerte wurden nicht gelesen oder ausgegeben.

Der vorbereitete [Claude-Code-Auftrag](CLAUDE_AUDIO_PROMPT.md) nutzt Dennis' gewünschten Ausweichweg und wurde **noch nicht gesendet**. Er sieht Medien in einem separaten Produktionsordner vor, ohne Git-Branches, Engine oder App gemeinsam zu bearbeiten. Die neu hinzugekommenen Rückruf-, Lern-, Titel- und Duelltexte sind in seiner Extraktionsanweisung berücksichtigt; dadurch sind noch keine Aufnahmen entstanden.

## Rollen und Hörproben

Die maschinenlesbare Besetzung steht in `src/speech/casting.json`: **16 konkrete Rollenprofile**, je ein Probesatz sowie vorläufige Aussprachehinweise. Dies sind fiktive Rollenstimmen und keine Stimmklone realer Halter. Tessa denkt scharf und elegant; Fufu denkt langsam und philosophisch und **bellt nicht**. Was Hunde tatsächlich äußern, wird als eigener Hunde-Sound abgespielt, getrennt von ihren hörbaren Gedanken.

Zuerst acht kurze Hörproben: Tessa, Fufu, Mila und eine Schildkröte jeweils mit zwei passenden Kandidaten. Diese Probe vergleicht Kontrast, Deutsch, Klang und Timing. Danach die ausgewählten Stimmen mit tatsächlich erhaltenen IDs festhalten, einschließlich Modell und Einstellungen. Die Nebenrollen erhalten eigene, unterscheidbare Profile; dieselbe Person oder Rolle darf innerhalb des Spiels nicht unbemerkt die Stimme wechseln. Zusätzliche tatsächlich sprechende Figuren im endgültigen Skript müssen im Casting ergänzt werden, bevor ihre Zeilen produziert werden.

Für die kurzen ausdrucksstarken Gedanken und Duelle ist `eleven_v3` der erste Produktionskandidat. Falls bei einer Stimme deutsche Aussprache oder Konstanz schlechter ausfallen, denselben Probetext mit `eleven_multilingual_v2` vergleichen. Einen Wechsel je Figur dokumentieren und vor der großen Serie festlegen. Diese Auswahl ist eine Produktionsentscheidung anhand der gespeicherten Doku und muss beim konkreten Zugang auf verfügbare Parameter geprüft werden; sie ist kein Hörqualitätsnachweis.

Basti ist redselig, aber keine Stimmkarikatur einer realen Person. Morpheus' aufgeregte, abrupte Gedanken und sein Besitzverhalten begründen keine medizinische Diagnose. Für Karim wird aus dem Namen kein Akzent abgeleitet. Schildkröten werden trocken aufgenommen; ein kleiner Wasserraum entsteht erst im Mix und darf ihre Wörter nicht verdecken. Waschbären erhalten ausschließlich Tiergeräusche.

### Aussprache

`text` im Manifest ist immer der tatsächlich sichtbare, unveränderte deutsche Untertitel. Aussprache-Hilfstexte, Audio-Tags und Regieanweisungen werden gesondert als Produktionsparameter gespeichert. Satzzeichen und Binnenpausen müssen hörbar natürlich bleiben; Modell-Tags gehören nicht in den Bildschirmtext.

Tessa, Fufu, Sunny, Morpheus, Röchelieu, Karlsaue und Siebenbergen werden im Pilot ausdrücklich gehört. Fufu-Betonung und das Wortspiel Röchelieu sind im Casting als noch zu bestätigende Aussprache markiert. Das stoppt weder das Spiel noch die Vorbereitung der übrigen Zeilen. Bei v3 können Aussprachewörterbücher mit IPA geprüft werden; bei Multilingual v2 ist laut gelesener Doku der Alias-Weg zu verwenden. Keine SSML-Pausentags blind von einem Modell auf ein anderes übertragen.

## Abdeckung und Dateien

Der endgültige Sprechkatalog wird aus dem **fertigen Quellstand** der Erweiterung abgeleitet. Er umfasst alle vorgetragenen deutschen Charakterzeilen: Einführung, Betrachtungs- und Benutzungsantworten, Dialogzweige, Rätselreaktionen, Duelleröffnungen, gewählte Antworten, Zwischenregie, Sieg/Niederlage, Abbruch, Ortswechsel, wetterabhängige Texte, Hilfe innerhalb von Dialogen und Finale. Menübeschriftungen, technische Meldungen und noch nicht gewählte Antwortknöpfe müssen nicht automatisch vorgelesen werden. Nicht gesprochene Texte werden ausdrücklich im Abdeckungsbericht vermerkt.

Die überarbeitete Fassung erweitert diesen Katalog: `raccoonRecall.ts` enthält Dennis’ bestätigte Sequenz mit dem exakten Signal **„Zuuuuuu mir“**, Rückkehr, Belohnung und Rückfall; `dogLearning.ts` enthält neun Fragen. App und Weltkarte zeigen zusätzliche Lernkarten. `duelPresentation.ts` und die Duelloberfläche ergänzen neun individuelle Regien und 36 Antwortposen. Hinzu kommen Fufus Titelgedanke und der ferne Hund. Basti, Sunny und Morpheus erscheinen erst am Brombeerbusch; entfernte Torzweige gehören nicht mehr zur Produktion.

Alle tatsächlich gesprochenen Rückruf-, Lern- und Belltexte müssen erneut aus dem aktuellen Quellstand extrahiert und auf Commit plus Dateihashes bezogen werden. Posen, Lernkarten und Quellenlinks sind nicht automatisch Sprechtexte. Der vorherige Stand `9e1ac31` genügt nicht als vollständige Produktionsgrundlage. Der Bestand bleibt bei **0 neuen Aufnahmen**; 16 Rollenprofile und 24 SFX-Briefs sind Vorbereitung, keine Abdeckungsbestätigung der neuen Texte.

Die IDs bleiben stabil, zum Beispiel `kirschgarten.tessa.trunk.v1`. Ändert sich der hörbare Text, erhält er eine neue Revision. Identischer Text derselben Figur kann eine Aufnahme wiederverwenden; gleicher Text unterschiedlicher Figuren benötigt eigene Clips. Dynamische Texte müssen in ihre erreichbaren Varianten aufgelöst werden, ohne Variablenklammern vorzulesen.

`src/speech/manifest.json` enthält ausschließlich abgenommene, verfügbare Aufnahmen:

```json
{
  "version": 1,
  "language": "de",
  "lines": [
    {
      "id": "kirschgarten.tessa.trunk.v1",
      "speaker": "tessa",
      "text": "Meine Liebe, ein Stamm ist noch keine Karriereleiter.",
      "file": "speech/tessa/kirschgarten.tessa.trunk.v1.mp3",
      "durationMs": 0,
      "provider": "elevenlabs",
      "model": "<tatsächlich verwendetes Modell>",
      "voiceId": "<tatsächlich gewählte Stimme>"
    }
  ],
  "utterances": []
}
```

Dieses Beispiel ist **kein einzufügender fertiger Datensatz**: Dauer und Produktion müssen gemessen beziehungsweise tatsächlich erfolgt sein. Die Prüfung weist Dauer 0 und nicht vorhandene Dateien zurück.

Wenn ein sichtbarer Erzählerabsatz mehrere Hunde-Gedanken enthält, werden die Stimmen nicht in eine Erzählerstimme gequetscht. Jede Figur erhält ihre eigene Zeilenaufnahme; `utterances` ordnet den exakt sichtbaren Absatz einer geordneten Liste `lineIds` zu. Format: `{ id, text, speaker, lineIds }`; `speaker` bezeichnet hier das Sprecherlabel der vorhandenen Oberfläche, während die einzelnen Aufnahmen ihre eigenen Sprecher behalten. Dadurch funktioniert die vorhandene `playText`-Integration auch für wechselnde Stimmen in einem Absatz.

Die Medien liegen unter `src/speech/generated/speech/<speaker>/<line-id>.mp3`. Vite importiert sie beim Bauen als lokale Ressourcen, bei der Einzeldatei-Ausgabe als eingebettete Dateien. Im ausgelieferten Spiel gibt es keinen API-Aufruf, keinen API-Key, keinen Browser-Sprachsynthese-Ersatz und keinen Zwang zum Internetzugang.

## Laufzeitintegration

```ts
import { speech } from './speech';

speech.setScene(sceneId);               // beim tatsächlichen Ortswechsel
speech.setEnabled(voiceEnabled);
speech.setVolume(voiceVolume);          // 0 bis 1, unabhängig von Musik
const accepted = speech.playText(text, speaker);
// Untertitel sofort anzeigen, unabhängig von accepted.
speech.stop();                          // beim Überspringen, Schließen, Neustart
```

`playText` akzeptiert nur einen eindeutigen lokal vorhandenen Clip oder einen vollständig vorhandenen Absatz aus mehreren Clips. `true` bedeutet „lokale Aufnahme zur Wiedergabe angenommen“, nicht „bereits hörbar abgespielt“. Bei fehlendem oder geändertem Text stoppt alte Sprache und die Oberfläche bleibt bei Untertiteln. `play(id)` spricht eine stabile ID, `queueLine(id)` setzt eine ausdrücklich gewollte Unterhaltung fort. Ein erneuter Klick auf dieselbe laufende Zeile oder denselben laufenden Absatz startet sie nicht erneut.

Die Klasse pausiert beim Verbergen des Tabs und setzt beim Zurückkehren fort. Szenenwechsel, `stop`, Ausschalten und `dispose` verwerfen die alte Warteschlange. Verspätete Wiedergabe-Promises können weder übersprungene Zeilen wiederbeleben noch eine neuere Zeile abbrechen. Lade-/Browserfehler blockieren keinen Spielzug; nach 20 Sekunden ohne Wiedergabestart wird der Versuch beendet.

`getStatus()` und `subscribe()` liefern `state`, `enabled`, `volume`, `availableLines`, `lineId`, `text`, `speaker`. Bei `availableLines === 0` muss die Oberfläche beispielsweise „Stimmen in Vorbereitung – alle Texte verfügbar“ sagen. Sie darf keine fertige Vertonung suggerieren. Die sichtbaren Untertitel bleiben Aufgabe der Spieloberfläche; der Player löscht oder verzögert sie nicht.

Die Integration entscheidet eine einzige aktuelle Stimmequelle: offenes Gespräch bzw. Duell vor allgemeiner Erzählerzeile. Auf eine neue Erzählung darf nicht zusätzlich ein konkurrierender Effekt in einem zweiten React-Effekt dieselbe Rede starten. Musikducking bleibt in der bestehenden Audio-Mischung: falls genutzt, beim Status `playing` absenken und nach Pause/Ende/Abbruch wiederherstellen, ohne den Musikschalter zu verändern.

## Geräusche und Atmosphären

`src/speech/sfx-briefs.json` enthält **24 konkrete Produktionsbriefs** mit Dauer und Varianten: Fahrradklingel und Vorbeifahrt, Brombeer-Pflücken, Blattkontakt, Tessa am Stamm, Duellbellen, Turbo-Pfoten, Fufu-Schnüffeln, Waschbär-Laute und Knabbern, Astknacken, Schildkröten-Plumps, Wasserschieber, Frost, Brückenschritt, Mops-Schnauben, Bastis wortloses Nachdenken, Leinenclip, ferner Schwan, Knochenfund sowie vier getrennte Ortsatmosphären.

Die neue Titel-, Duell- und Rückrufregie erfordert einen erneuten Abgleich der Auslöser: ferner Hund, differenzierte Bellreaktionen, Eintrittsläufe, Rückkehr, Leckerli und Rücklauf zum Stamm. Passende Motive dürfen aus dem vorhandenen Briefbestand stammen; fehlende Motive werden im getrennten Audio-Auftrag ergänzt. 36 Antwortposen bedeuten nicht automatisch 36 neue Geräuschdateien.

Die Briefs werden über ElevenLabs' Sound-Effects-Zugang produziert, **nicht** über Higgsfield-TTS. Die Varianten verhindern eine identische Klingel oder einen identischen Pfotenschritt bei jeder Wiederholung. Ambiences sind 30-Sekunden-Schleifen mit zurückhaltenden Hintergrundereignissen. Stimmen, Vordergrund-SFX und Atmosphären bleiben getrennt, damit kein Wort von einer zufällig eingebrannten Klingel verdeckt wird.

Optional entstehen vier neue instrumentale Musikstücke für Weg/Brombeeren, Schildkröten-Teich, Kirschgarten-Dämmerung und Insel-Tempel. Kurze eigene Motive im Adventure-Geist, keine nachgespielte bekannte Melodie, keine Sänger. Der bestehende Soundtrack wird erst nach Hörvergleich ersetzt. Musik ist nachrangig gegenüber vollständiger Sprach- und SFX-Abdeckung.

## Abnahme

- Technisch: `node scripts/validate-audio.mjs` prüft Manifest, Pfade, MP3-Kennung, Sprecher-/Text-Eindeutigkeit, Dauerangaben und kritische Abbruchfälle. `--require-recordings` schlägt fehl, solange kein Clip geliefert wurde. Die Prüfung ist keine vollständige Dekodierung und kein Hörtest.
- Medien: jede Datei zusätzlich vollständig mit FFmpeg dekodieren, Dauer und Kanäle messen. Export: Sprache vorzugsweise Mono-MP3 44,1 kHz/128 kbit/s plus unverändertes WAV-Master; Atmosphären Stereo. Projekt-Mischziel als Startwert: Sprache etwa −18 LUFS integrated, True Peak höchstens −1,5 dBTP. Sehr kurze Ausrufe nach Gehör und Sample-Peak abstimmen, nicht blind nach einer instabilen LUFS-Zahl. Kein Time-Stretch zum Erzwingen einer Länge.
- Inhalt: Wortlaut, Sprecher, Namen, Pointe, Tempo, Beginn/Ende, Audioartefakte und versehentlich gesprochene Regie prüfen. Ablehnungen behalten ihre Rohfassung und erhalten einen neuen Take; abgenommene Dateien nicht ungeprüft überschreiben.
- Spiel: jede Rolle hören; Duellwahl, Doppelklick, Szenenwechsel, Tabwechsel, Lautstärke, stumme Bedienung, kaputte/fehlende Datei und offline gebaute HTML-Version prüfen. Zwischen zwei Rollen in einem Absatz darf kein Sprecher vertauscht werden.
- Vollständigkeit: Anzahl erwarteter, gelieferter, geprüfter und noch offener Zeilen pro Rolle und Ort. Ungeprüfte oder fehlende Aufnahmen bleiben offen. „Alle Stimmen fertig“ ist erst bei vollständiger Abdeckung und bestandenem Hörtest zutreffend.

## Gelesene Grundlagen

Lokaler Einstieg: `F:\CLAUDE CODE ROOT\_AdminClaude-Code\knowledge\wiki\sprach-ki-elevenlabs.md` und die Quellnotizen `2026-09-08_elevenlabs-sprachausgabe-und-stimmklone.md` sowie `2026-09-08_elevenlabs-musik-dubbing-studio.md`. Deren Abrufstand ist 08.09.2026. Zusätzlich direkt gelesen wurden die gespeicherten Herstellerseiten im Ordner `F:\CLAUDE CODE ROOT\Web-Scraping-Werkstatt\ausgaben\elevenlabs-2026-09\raw\docs\`:

- [Text to Speech](https://elevenlabs.io/docs/overview/capabilities/text-to-speech): Modellfamilien und Produktion.
- [Pronunciation dictionaries](https://elevenlabs.io/docs/eleven-api/guides/how-to/text-to-speech/pronunciation-dictionaries): modellabhängige IPA-/Alias-Unterstützung.
- [Sound effects](https://elevenlabs.io/docs/overview/capabilities/sound-effects) und [Sound Effects quickstart](https://elevenlabs.io/docs/eleven-api/guides/cookbooks/sound-effects): separater Geräuschweg, Dauer/Looping, SDK/CLI.

Diese Dokumentationslektüre belegt Fähigkeiten, nicht den angemeldeten Zugang, tatsächlich berechnete Kosten oder die Klangqualität deutscher Rollen. Kosten werden vor dem konkreten Batch anhand des zugänglichen Kontos geprüft; hier wird keine veraltete Preiszahl zugesichert.
