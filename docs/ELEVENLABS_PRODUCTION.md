# ElevenLabs: Stimmen und Klang der Karlsaue

Stand: 08.09.2026. **112 von Claude gelieferte ElevenLabs-Sprachclips und fünf bestehende Tessa-Bellschnitte sind in der Testfassung integriert.** Alle importierten Dateien wurden bytegenau verglichen und vollständig dekodiert. Die fünf Beller sind keine ElevenLabs-Neuproduktion. Die Hörabnahme durch Dennis bleibt offen und erfolgt im Spiel; eine separate Stimmenauswahl entfällt. Maßgeblich ist [AUDIO_TESTFASSUNG.md](AUDIO_TESTFASSUNG.md).

Die folgenden Abschnitte dokumentieren den ursprünglichen Umfang und die vorbereitete Schnittstelle. Zugangshinweise und noch offene Produktionsschritte darin gehören zur Vorbereitung vor Claudes Lieferung; sie sind kein neuer Generierungsauftrag.

## Verbindlicher Umfang: erster Durchgang

Dennis hat den Auftrag am 08.09.2026 eingegrenzt. Es werden ausschließlich **Bell-Duelle, Aussagen der Schildkröten, sämtliche Gedanken Fufus und Bastis Aussagen** vertont. Maßgeblich ist der [aktualisierte Claude-Code-Auftrag](CLAUDE_AUDIO_PROMPT.md); er ersetzt den früheren Gesamtauftrag.

Bell-Duelle umfassen Mila, Dackel und Röchelieu einschließlich aller Konter-/Ergebnisvarianten sowie unmittelbar zugehöriger Bell- und Mopslaute. Fufus Gedanken werden im ganzen Spiel erfasst, auch auf dem Titel und innerhalb von Erzählerabsätzen. Fufu bellt nicht. Bei Basti und Schildkröten zählen deren eigene Äußerungen, nicht automatisch die umgebende Erzählung.

Allgemeine Erzählung, Tessas Gedanken außerhalb der Duelle, Dennis’ Rückruf, übrige Rückruftexte, Lernquiz/-karten, andere NPC-Stimmen, allgemeine SFX, Atmosphären und neue Musik sind **im ersten Durchgang ausgeschlossen**. Explizite Fufu-Gedanken innerhalb dieser Texte bleiben enthalten. Der Rest ist optional für einen zweiten Schritt und wird erst nach einem neuen Auftrag produziert. Die 16 Rollenprofile und 24 SFX-Briefs bleiben als Vorrat erhalten, begründen aber keine Pflicht zur vollständigen Produktion.

## Geprüfter Zugang

Bei der Zugangsprüfung boten die Codex-Werkzeuge Higgsfield `generate_audio` mit `model: text2speech_v2` und `variant: elevenlabs`. Dafür sind eine echte ausgewählte `voice_id` und der zugehörige `voice_type` nötig. Der Stimmenpicker verlangt eine Auswahl im nächsten Nutzerturn; es liegt noch keine solche Auswahl vor. Während der bisherigen Vorbereitung wurde weder ein beliebiger Stimmen-Identifier eingesetzt noch eine andere Engine als ElevenLabs unterschoben.

Higgsfields Sprachwerkzeug erzeugt laut eigener Beschreibung **keine Musik oder Soundeffekte**. In den verfügbaren direkten Tools ist kein separater ElevenLabs-Server vorhanden. Geprüft wurden außerdem nur passende Umgebungsvariablennamen, der installierte CLI-Befehl und die Servernamen bekannter Konfigurationsdateien: kein ElevenLabs-CLI-Befehl und keine passende API-Umgebungsvariable in diesem Prozess; Claudes globale Servernamen sind `firecrawl`, `exa`, `higgsfield`, `sistrix`. Daraus folgt keine Aussage über andere, ununtersuchte Anmeldungen. Schlüsselwerte wurden nicht gelesen oder ausgegeben.

Der [historische Claude-Code-Auftrag](CLAUDE_AUDIO_PROMPT.md) führte zu Claudes Lieferung im getrennten Produktionsordner. Die Laufzeitdateien sind jetzt integriert; die ursprüngliche Extraktion und die offene Hörabnahme sind im [Integrationsbericht](AUDIO_TESTFASSUNG.md) eingeordnet.

## Rollen und Hörproben

Die maschinenlesbare Besetzung steht in `src/speech/casting.json`: **16 konkrete Rollenprofile**, je ein Probesatz sowie vorläufige Aussprachehinweise. Dies sind fiktive Rollenstimmen und keine Stimmklone realer Halter. Tessa denkt scharf und elegant; Fufu denkt langsam und philosophisch und **bellt nicht**. Was Hunde tatsächlich äußern, wird als eigener Hunde-Sound abgespielt, getrennt von ihren hörbaren Gedanken.

Zuerst eine kurze Hörprobe je tatsächlich für Durchgang 1 benötigter Rolle; ein zweiter Kandidat nur bei unpassendem Klang oder zu geringer Unterscheidbarkeit. Fufu, Basti, Schildkröten und Duellgegner erhalten konsistente Rollenstimmen. Keine Probeproduktion für ausgeschlossene Nebenrollen und kein Abarbeiten aller 16 Profile. Tatsächliche Stimmenkennungen, Modell und Einstellungen dokumentieren.

Für die kurzen ausdrucksstarken Gedanken und Duelle ist `eleven_v3` der erste Produktionskandidat. Falls bei einer Stimme deutsche Aussprache oder Konstanz schlechter ausfallen, denselben Probetext mit `eleven_multilingual_v2` vergleichen. Einen Wechsel je Figur dokumentieren und vor der großen Serie festlegen. Diese Auswahl ist eine Produktionsentscheidung anhand der gespeicherten Doku und muss beim konkreten Zugang auf verfügbare Parameter geprüft werden; sie ist kein Hörqualitätsnachweis.

Basti ist redselig, bleibt aber eine fiktive Rollenstimme. Schildkröten werden verständlich und trocken aufgenommen. Die vorhandenen Profile weiterer NPCs bleiben für einen möglichen zweiten Durchgang erhalten; daraus folgt jetzt keine Produktion ihrer Stimmen oder Geräusche.

### Aussprache

`text` im Manifest ist immer der tatsächlich sichtbare, unveränderte deutsche Untertitel. Aussprache-Hilfstexte, Audio-Tags und Regieanweisungen werden gesondert als Produktionsparameter gespeichert. Satzzeichen und Binnenpausen müssen hörbar natürlich bleiben; Modell-Tags gehören nicht in den Bildschirmtext.

Tessa, Fufu, Sunny, Morpheus, Röchelieu, Karlsaue und Siebenbergen werden im Pilot ausdrücklich gehört. Fufu-Betonung und das Wortspiel Röchelieu sind im Casting als noch zu bestätigende Aussprache markiert. Das stoppt weder das Spiel noch die Vorbereitung der übrigen Zeilen. Bei v3 können Aussprachewörterbücher mit IPA geprüft werden; bei Multilingual v2 ist laut gelesener Doku der Alias-Weg zu verwenden. Keine SSML-Pausentags blind von einem Modell auf ein anderes übertragen.

## Abdeckung und Dateien

Der endgültige Katalog wird aus dem aktuellen Quellstand abgeleitet und deckt ausschließlich die vier Bereiche des ersten Durchgangs vollständig ab. Bei Duellen zählen sämtliche erreichbaren Konter und Ergebnisse, bei Schildkröten beide Wetterwege und Wiederbesuche. Fufus Gedanken im gesamten Quellbaum suchen, einschließlich eingebetteter Zitate. Bei Basti nur eigene Aussagen übernehmen. Keine weiteren Sprecher oder Erzählpassagen durch gemeinsame Absätze versehentlich einschließen.

Commit und Dateihashes dokumentieren; dynamische Varianten und echte Sprecherwechsel inhaltlich prüfen. Ausgeschlossene Inhalte gehören separat in einen knappen Ausblick auf Durchgang 2 und zählen nicht als fehlende Pflichtaufnahmen. Zur damaligen Vorbereitung lagen noch keine Aufnahmen vor; die Lieferung umfasst inzwischen 112 Sprachclips. Die 16 Rollenprofile und 24 SFX-Briefs sind ein vorbereiteter Vorrat.

Die IDs bleiben stabil, zum Beispiel `titel.fufu.gedanke.v1`. Ändert sich der hörbare Text, erhält er eine neue Revision. Identischer Text derselben Figur kann eine Aufnahme wiederverwenden; gleicher Text unterschiedlicher Figuren benötigt eigene Clips. Dynamische Texte müssen in ihre erreichbaren Varianten aufgelöst werden, ohne Variablenklammern vorzulesen.

`src/speech/manifest.json` enthält ausschließlich abgenommene, verfügbare Aufnahmen:

```json
{
  "version": 1,
  "language": "de",
  "lines": [
    {
      "id": "titel.fufu.gedanke.v1",
      "speaker": "fufu",
      "text": "<exakter Fufu-Gedanke aus dem aktuellen Quellcode>",
      "file": "speech/fufu/titel.fufu.gedanke.v1.mp3",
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

Bei gemischten Absätzen werden ausschließlich die in Durchgang 1 enthaltenen Äußerungen aufgenommen. `utterances` ordnet den unveränderten sichtbaren Gesamttext einer geordneten Liste dieser `lineIds` zu. Format: `{ id, text, speaker, lineIds }`; `speaker` ist das UI-Sprecherlabel, nicht automatisch die Stimme der Clips. Beispielsweise wird nur Fufus zitierter Gedanke gesprochen; der übrige Erzählertext bleibt bewusst stumm. Ausgelassene Abschnitte im Katalog markieren. Fehlende Abspielauslöser für Titel-/Duelltexte als Integrationsbedarf melden, nicht durch zusätzliche Erzähleraufnahmen umgehen.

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

## Geräusche: Duelle jetzt, Rest nur in einem zweiten Schritt

Für Durchgang 1 nur die unmittelbar zu den Bell-Duellen gehörenden Bell-/Mopslaute aus der tatsächlichen Regie ableiten und über einen echten Sound-Effects-Zugang produzieren. Gedankenstimmen und Hundelaute getrennt halten. Fufu bellt nicht. Passende bestehende Motive dürfen wiederverwendet werden; 36 Antwortposen verlangen nicht automatisch 36 Geräuschdateien.

`src/speech/sfx-briefs.json` enthält weiterhin 24 Briefs. Alle sonstigen Geräusche, Ortsatmosphären und neue Musik sind optional für Durchgang 2 und jetzt ausdrücklich ausgeschlossen. Keine entsprechende Probe- oder Serienproduktion, keine automatische Fortsetzung nach Durchgang 1. Der vorhandene Soundtrack und vorhandene Effekte bleiben erhalten.

## Abnahme

- Technisch: `node scripts/validate-audio.mjs` prüft Manifest, Pfade, MP3-Kennung, Sprecher-/Text-Eindeutigkeit, Dauerangaben und kritische Abbruchfälle. `--require-recordings` schlägt fehl, solange kein Clip geliefert wurde. Die Prüfung ist keine vollständige Dekodierung und kein Hörtest.
- Medien: jede Datei zusätzlich vollständig mit FFmpeg dekodieren, Dauer und Kanäle messen. Export: Sprache vorzugsweise Mono-MP3 44,1 kHz/128 kbit/s plus unverändertes WAV-Master; Atmosphären Stereo. Projekt-Mischziel als Startwert: Sprache etwa −18 LUFS integrated, True Peak höchstens −1,5 dBTP. Sehr kurze Ausrufe nach Gehör und Sample-Peak abstimmen, nicht blind nach einer instabilen LUFS-Zahl. Kein Time-Stretch zum Erzwingen einer Länge.
- Inhalt: Wortlaut, Sprecher, Namen, Pointe, Tempo, Beginn/Ende, Audioartefakte und versehentlich gesprochene Regie prüfen. Ablehnungen behalten ihre Rohfassung und erhalten einen neuen Take; abgenommene Dateien nicht ungeprüft überschreiben.
- Spiel: jede Rolle hören; Duellwahl, Doppelklick, Szenenwechsel, Tabwechsel, Lautstärke, stumme Bedienung, kaputte/fehlende Datei und offline gebaute HTML-Version prüfen. Zwischen zwei Rollen in einem Absatz darf kein Sprecher vertauscht werden.
- Vollständigkeit: erwartete, gelieferte, geprüfte und offene Zeilen getrennt für Bell-Duelle, Schildkröten, Fufus Gedanken und Basti zählen. Durchgang 1 ist erst bei vollständiger Abdeckung dieser vier Bereiche und bestandenem Hörtest fertig. Ausgeschlossene Inhalte sind keine Pflichtlücken; Durchgang 2 wird nicht automatisch begonnen.

## Gelesene Grundlagen

Lokaler Einstieg: `F:\CLAUDE CODE ROOT\_AdminClaude-Code\knowledge\wiki\sprach-ki-elevenlabs.md` und die Quellnotizen `2026-09-08_elevenlabs-sprachausgabe-und-stimmklone.md` sowie `2026-09-08_elevenlabs-musik-dubbing-studio.md`. Deren Abrufstand ist 08.09.2026. Zusätzlich direkt gelesen wurden die gespeicherten Herstellerseiten im Ordner `F:\CLAUDE CODE ROOT\Web-Scraping-Werkstatt\ausgaben\elevenlabs-2026-09\raw\docs\`:

- [Text to Speech](https://elevenlabs.io/docs/overview/capabilities/text-to-speech): Modellfamilien und Produktion.
- [Pronunciation dictionaries](https://elevenlabs.io/docs/eleven-api/guides/how-to/text-to-speech/pronunciation-dictionaries): modellabhängige IPA-/Alias-Unterstützung.
- [Sound effects](https://elevenlabs.io/docs/overview/capabilities/sound-effects) und [Sound Effects quickstart](https://elevenlabs.io/docs/eleven-api/guides/cookbooks/sound-effects): separater Geräuschweg, Dauer/Looping, SDK/CLI.

Diese Dokumentationslektüre belegt Fähigkeiten, nicht den angemeldeten Zugang, tatsächlich berechnete Kosten oder die Klangqualität deutscher Rollen. Kosten werden vor dem konkreten Batch anhand des zugänglichen Kontos geprüft; hier wird keine veraltete Preiszahl zugesichert.
