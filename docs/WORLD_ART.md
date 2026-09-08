# Karlsaue – Bildwelt und Herkunft

Die Erweiterung verwendet tatsächlich mit Higgsfield erzeugte, einzeln visuell geprüfte Grafiken. Die Laufzeitdateien liegen in `src/assets/world/`. `manifest.json` dokumentiert die erste Produktionsserie mit allen Prompts, Referenzen, Job-IDs und verworfenen Versuchen; `technical-audit.json` hält Abmessungen und Transparenzprüfungen fest. Die angefragte Modellbezeichnung war `nano_banana_pro`, der Dienst meldete bei abgeschlossenen Ergebnissen `nano_banana_2`.

## Gemeinsame Gestaltung

Detaillierte Pixelgrafik im Stil später 1990er-Point-and-Click-Adventures: konturierte Figuren, erkennbare Farbflächen, warmes Licht und kühle grüne Schatten. Kulissen sind 1600 × 900 Pixel große WebP-Dateien. Figuren sind getrennte PNGs mit echtem Alphakanal, ohne eingebrannte Benutzeroberfläche. Magenta-Hintergründe der Generierung wurden in der Higgsfield-Medienumgebung entfernt; Randfarbreste wurden bereinigt. Einzelne Figuren wurden auf maximal 640 Pixel begrenzt, ohne die Laufzeitdarstellung festzulegen.

## Kulissen und Sicherheit der Ortsbezüge

| Datei | Bezug und Grenzen |
|---|---|
| `eiche.webp` | Tatsächliches Eichenfoto als Referenz. Der gewaltige Stamm mit Höhlung beherrscht die linke Bildmitte; begehbarer Vordergrund. |
| `schildkroeten.webp` | Westufer-Foto mit schrägem gefallenem Stamm im Vordergrund; Blick zur Schwaneninsel. Schildkröten bleiben separat. |
| `kirschgarten.webp` | Die beiden älteren, vom Nutzer als Kirschgarten/Baumkreis benannten Außen-/Innenfotos: reife Bäume, grünes Parkmobiliar, Kieswege. Für das Spiel wurde die Anordnung neu komponiert. Kein Nachweis exakter metrischer Geometrie. Neue Fotos können diese Kulisse verfeinern. |
| `brombeeren.webp` | Vorläufiger gestalterischer Uferentwurf. Der konkrete Brombeerstandort ist noch nicht fotografisch bestätigt. Nicht als originalgetreue Ortsrekonstruktion ausgeben. |
| `schwaneninsel.webp` | Nutzerreferenz mit weißem Rundtempel und kupfergrüner Kuppel. Künstlerische spielbare Sicht, keine Vermessung. |
| `bruecke.webp` | Ausdrücklich fiktive historische Brückenrekonstruktion mit südlichem Zugang und nördlicher Inselrichtung. Keine Behauptung über das Aussehen einer realen alten Brücke. |
| `bruecke-frost.webp` | Zusammenhängende vereiste Variante derselben fiktiven Brücke. |
| `bruecke-trocken.webp` | Zusammenhängende trockene Variante derselben fiktiven Brücke. |
| `ending.webp` | Gestaltete Abendansicht als Abschluss; kein dokumentarischer Originalstandpunkt. |

## Figuren

Tessa folgt der kräftigen rotgoldenen Leonbergerin mit dunkler Schnauze; Fufu dem weißen Spitz-/Akita-Typ mit hellblauen Augen. Sunny ist überwiegend schwarz mit braunen Partien an Beinen und Unterseite. Morpheus ist ein heller cremefarbener Labrador-Mischling; sein orangefarbenes Spielzeug bleibt erkennbar. Basti und sein blaues Fahrrad, Mila, Karim und Frieda wurden anhand der bereitgestellten Dateinamen und visuell betrachteten Fotos erarbeitet. Frieda ist schwarz, lockig und trägt die helle Brustzeichnung.

`npc-schildkroeten.png` enthält drei Schildkröten ohne Stamm, `npc-waschbaer.png` den separat platzierbaren Waschbären. Diese Trennung erlaubt Zustandswechsel, Tiefenstaffelung und Interaktion. `tessa-bark-up.png` zeigt Tessa mit allen vier Pfoten am Boden und nach oben gerichtetem Kopf.

Bei Karim und Frieda enthielten erste direkte Fotoreferenz-Generierungen störende Fotoanteile. Die final eingesetzten Fassungen wurden deshalb aus präzisen Beschreibungen der zuvor betrachteten Nutzerfotos erzeugt. Ihre Provenienz ist als beschreibungsbasiert dokumentiert; keine automatisierte identische Gesichtsrekonstruktion wird behauptet.

## Prüfung und Integration

- 22 finale Dateien der ersten Serie wurden ausgewählt; verworfene Bilder mit Text, fotografischen Resten oder falscher Komposition sind keine Laufzeitdateien.
- Alle 13 Figuren-PNGs der ersten Serie haben nachgewiesene vollständige Transparenz außerhalb der Figur und deckende Innenbereiche.
- Die Originalgenerierungen und Verarbeitungsarchive liegen ausschließlich unter `world/originals/`, damit die Quelldateien nachvollziehbar bleiben. Dieser Ordner gehört nicht in den Laufzeit-Asset-Import oder in veröffentlichte Pakete.
- Änderungen an Ortskenntnis erfordern eine neue Bildfreigabe. Besonders Brombeeren, Brückenbauform und die genaue räumliche Anordnung im Kirschgarten sind bewusst gekennzeichnet.
- Menschliche Portraits und Hundeähnlichkeit bleiben künstlerische Annäherungen. Neue vom Nutzer bestätigte Merkmale sollten zuerst in den Referenznotizen ergänzt werden.

## Zweite Serie: Bewegung, Seniorin und Titel

`motion-manifest.json` und `motion-technical-audit.json` protokollieren die Zusatzserie. `tessa-walk.png` und `fufu-walk.png` sind je 1280 × 320 Pixel große Alpha-Blätter mit vier Zellen à 320 × 320, Blickrichtung rechts und Bodenlinie y=310. Empfohlene Wiedergabe: 150 Millisekunden pro Phase. Es handelt sich um vier verschiedene Beinzeichnungen; keine bloß verschobene Standpose. Tessa wurde aus acht generierten Phasen auf vier kuratierte Phasen reduziert. Alle Zellen eines Hundes wurden mit demselben Faktor skaliert, am vordersten Nasenpunkt und an der Bodenlinie ausgerichtet. Die Vorschau-GIFs unter `originals/` sind nur zur Kontrolle bestimmt.

Tessas sichtbare Höhe beträgt etwa 236 Pixel innerhalb der 320er-Zelle; Fufus etwa 288. Die Laufzeit muss diesen transparenten Kopfraum beim Abgleich mit den Standgrafiken berücksichtigen. Leichte stilistische und anatomische Schwankungen zwischen generierten Phasen bleiben möglich.

`npc-seniorin.png` ersetzt die fehlerhafte frei auslaufende Leine durch genau eine Verbindung von der Hand zum Halsband. Der erste Versuch mit zwei Leinen wurde verworfen. Das vollständige Paar wurde anhand der bestehenden Originalgrafik neu gezeichnet; es handelt sich nicht um eine pixelidentische Retusche.

`title.webp` verbindet beide Helden rechts, Fufus hellblaue Augen und eine offene linke Fläche mit dem Abendlicht der Karlsaue. Der Tempel und die Uferwege sind eine künstlerische Komposition, kein exakter Aussichtspunkt.

Der Helfermensch wird aus `Dennis_der_Hundetrainer.JPEG` abgeleitet: Dutt, dunkeloliver Hoodie und der vorhandene weiße THE WALKING DAD-Aufdruck. Seine pflückende Haltung und der auf dem Foto nicht sichtbare untere Körperbereich sind gestalterische Ergänzungen. Er besitzt normale menschliche Arme; die Wortwahl „Teleskop-Armaffe“ beschreibt nur Fufus Dialogwitz.
