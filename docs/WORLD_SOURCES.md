# Karlsaue: Quellen, Referenzen und Grenzen

Stand: 8. September 2026. Diese Datei trennt die reale Vorlage von frei gestaltetem Adventure-Inhalt. Produktionshinweise stehen hier und im Arbeitsstand, damit Figuren nicht über noch offene Entwicklungsarbeiten sprechen müssen.

## Geografie und Foto-Vorlagen

Die maßgebliche Orientierung kommt von Dennis’ beschrifteter Karte `MAP_terrain_Auepark_Gameworld.png` und den Dateien in `new_asset_photo_grundlagen`, insbesondere den benannten iCloud-Fotos. Dateinamen und sichtbare Bildmerkmale werden gemeinsam verwendet. Aus einem Foto allein folgen keine Diagnose, vollständige Biografie oder sichere historische Datierung.

Dennis hat den **Kirschgarten als Baumkreis** benannt und die Brückenrichtung **Süden → Norden, aus Richtung Insel Siebenbergen zur Schwaneninsel** ausdrücklich klargestellt. Es gibt keine gelieferten Aufnahmen der ehemaligen Brückenüberreste oder des genauen früheren Bauwerks. Form, Pfeiler, Lücken und Sprungstrecke der Spielbrücke sind deshalb frei gestaltet. Die Karte im Spiel ist schematisch; ihre Bildkoordinaten sind keine Vermessung.

Die älteren Kirschgarten-Ansichten bleiben als Produktionshistorie erhalten. Die aktuellen Ersatzkulissen beruhen auf drei neu gelieferten Fotos: `Kirschgarten_Baumkreis.jpeg`, `Baumkreis_Kirschgarten_bottom_up.JPEG` und `brombeer_Bush_mit_Tessa.jpg`. Der Referenzbestand enthält damit 27 Dateien. Die Bodenaufnahme zeigt den grünen Baumkreis mit grünen Bänken und Kiesfläche ohne Wasser; die Aufnahme nach oben ergänzt die Baumkronen.

Dennis bestätigte für den Brombeerblick ausdrücklich **Wasser links, hohen Busch rechts**, Fufu als zusätzliche eigenständige Figur sowie den kleinen, teilweise hinter dem Busch verdeckten Tempel. Diese Blickrichtung wurde in der neuen Kulisse umgesetzt. Eine gezielte Higgsfield-Korrektur verringerte Größe und Sichtbarkeit des Tempels; seine Darstellung ist noch etwas deutlicher als im Foto. Panoramabreite und begehbarer Vordergrund bleiben Anpassungen für das Spiel, keine Vermessung. Die Schildkröten-/Inselbilder geben weitere Bezugspunkte; erfundene Ufertechnik wird nicht als real vorhanden behauptet.

Die Produktionsbelege stehen in `src/assets/world/manifest.json`, `motion-manifest.json` und `photo-refinement-manifest.json`. Letzteres dokumentiert drei weitere tatsächliche Higgsfield-Jobs für zwei ersetzte Kulissen einschließlich des verworfenen ersten Brombeerversuchs. Angefordertes und gemeldetes Modell, Referenzen, Prompttexte und verbleibende Bildabweichungen sind getrennt festgehalten. Rohfotos werden nicht ins Spiel oder Git übernommen.

## Eiche und Eremit

- [Baumkunde: Eiche in der Karlsaue](https://www.baumkunde.de/baumregister/1351-eiche_in_der_karlsaue/) ist die vom Nutzer genannte Referenz für den Baum. Die Erweiterung übernimmt keine ungeprüften präzisen Alters-, Maß- oder Geschichtsangaben.
- [Bundesamt für Naturschutz: Eremit, Osmoderma eremita](https://www.bfn.de/artenportraits/osmoderma-eremita) wurde im laufenden Hauptauftrag mit Firecrawl abgerufen. Das Artenporträt beschreibt den verborgenen Lebensraum in geeigneten alten Baumhöhlen und Holzmulm als Larvenlebensraum; es stützt die Beobachtungs- und Erhaltungsbotschaft.
- **Nicht belegt ist damit ein konkretes Eremitenvorkommen an genau dieser Eiche.** Die Figur steht im Spiel exemplarisch für diesen Lebensraum. Der separat platzierte Geocache und sein Rätselzettel sind gestaltete Spielobjekte, keine Empfehlung, einen realen Baum zu durchsuchen. Kein Graben, Entnehmen oder Füttern löst das Rätsel; Beobachten und Abschreiben tun es.

## Figuren

- Sunny und Morpheus werden anhand von `BASTI_SUNNY(schwarz)_MORPHEUS_GEFAEHRLICH_(rechts).JPEG` und Dennis’ Erläuterung unterschieden: Sunny freundlich, dunkles Fell mit helleren Beinpartien; Morpheus cremefarben mit Gegenstand im Fang. Spielerisches Verhalten: Abstand halten, Gegenstand belassen, kein Duell. Die Dateibezeichnung ist keine medizinische Quelle.
- Basti erhält Fahrrad und lange Gespräche als persönliche Erzählmerkmale. Auf Dennis’ Wunsch beginnt die Begegnung mit Basti, Sunny und Morpheus erst am Brombeerbusch; ihr früherer Tor-Auftritt ist entfernt. Sprechrollen sind fiktiv; weder eine Stimme noch eine Diagnose oder ein Akzent wird aus dem Foto konstruiert.
- Mila ist Karims Schäferhündin; Referenzbilder bestimmen ihr Aussehen. Die formale Duellrhetorik ist frei geschriebene Hunde-Gedankenkomik.
- `Tessa_und_Frieda.JPEG` und die mit `FRIDA` benannte Kirschgarten-Aufnahme verwenden verschiedene Schreibweisen. Aktuell steht im Spiel „Frieda“. Schwarzes welliges Fell und weiße Brust sind die sichtbaren Merkmale, die Spielpause die gewählte kleine Interaktion. Keine zusätzliche reale Biografie wird behauptet.
- Fufu bellt nicht. Ihre Stimme ist ein Gedanken-Overlay. Tessa bleibt am Waschbärenbaum auf dem Boden; sie kann nicht klettern.

## Hundeverhalten, Lernkarten und bestätigte Rückruf-Regie

Das integrierte Quiz enthält neun Fragen. Die zusätzlichen Karten „Hundeerziehung 101“ trennen klassische Reizverknüpfung, operante Konsequenzen, Verstärkung/Bestrafung und Dennis’ konkrete Parkbeispiele. Der fachliche Definitionsabgleich mit OpenStax und der AVSAB-Stellungnahme ist in [DOG_LEARNING_SOURCES.md](DOG_LEARNING_SOURCES.md) dokumentiert. Er ist keine systematische Literaturübersicht oder Messung dieser Hunde. Das Spiel behauptet keine feste „Drei-Sekunden-Regel“, sichere Prognose aus einer einzelnen Geste oder universelle Rückrufgarantie. Lesen der Karten beantwortet keine Quizfrage; das Quiz löst den Rückruf nicht automatisch.

Dennis hat die konkrete Rückruf-Regie inzwischen vorgegeben: auf Tessas Rückblick warten, dann das vorher eingeübte Signal **„Zuuuuuu mir“** geben und ihre Ankunft unmittelbar mit einem Leckerli belohnen. Geht Dennis ohne Belohnung weiter, läuft Tessa in dieser Spielszene wieder zum Stamm. Der erneute Versuch ist möglich, der erfolgreiche Abschluss wird gespeichert. Der Ablauf ist unabhängig vom Lernquiz. Modul und Integration sind automatisch geprüft; früher Rufversuch, Rückkehr, Rückfall, erneuter Erfolg und gespeicherter Abschluss wurden im Browser bedient. Die gesonderte Grenze der nachträglich ergänzten Anlauf-Sperre steht in [QA.md](QA.md). `retrievalPending` beschreibt den noch nicht erfolgreich abgeschlossenen Spielvorgang, keine fehlende persönliche Auskunft.

Das vom Nutzer genannte [GitHub-Repository](https://github.com/dennisenoll/wood-reef-arrow-solar) bleibt ein Kontextverweis. Maßgeblich für diese Szene sind Dennis’ bestätigte Angaben, nicht eine daraus abgeleitete allgemeine Trainingsmethode. Seine „1.000-Euro-Regel“ ist eine Entscheidungshilfe im Beispiel und kein wissenschaftlich validierter Schwellenwert.

## Magie und kreative Inspiration

Frostgedanke, Wasseruhr, Zauberkurbel, sprechende Schildkröten, Zauberbeeren, Geocache-Code und legendärer Knochen sind Adventure-Fiktion. Das Spiel liefert keinen realen Zugang zur Insel über Eis und keine Anleitung zur Manipulation eines Teichs. Echte Wildtiere werden nicht gefüttert. Ein märchenhafter Mechanismus wird nicht als vorhandene Infrastruktur oder historische Tatsache ausgegeben.

Der [Grok-Branch karlsaue-impulse](https://github.com/dennisenoll/tessa-und-fufu/tree/karlsaue-impulse) dient der kreativen Inspiration. Widersprüchliche Orts-/Brückenaussagen daraus werden nicht mit Dennis’ bestätigter Süd-Nord-Richtung gleichgesetzt. Monkey-Island-artige Rhetorik ist ein Stilimpuls; die neuen Duellzeilen sind eigenständig geschrieben, abgesehen vom ausdrücklich gewünschten kurzen Kuh-Konter.

Die vollständige Vertonung bleibt eine eigene Produktion mit technischen Belegen und Hörprüfung: [ElevenLabs-Produktionsstand](ELEVENLABS_PRODUCTION.md).
