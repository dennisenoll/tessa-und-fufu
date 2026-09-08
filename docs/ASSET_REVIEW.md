# Asset-Prüfung · 7. September 2026

## Umfang

63 Bilddateien in `src/assets/` (PNG, WebP, JPG und ICO) wurden vollständig dekodiert, auf Maße und Alphakanal geprüft und im Kontaktbogen visuell gesichtet. Dateidetails: `asset-audit.json`. Zusätzlich wurden alle acht MP3-Dateien mit FFmpeg vollständig dekodiert und mit ffprobe geprüft: MP3, Stereo, 48 kHz, gültige Laufzeiten. Die Musikaufnahmen wurden beibehalten; die Prüfung ist eine technische Prüfung und keine neue musikalische Produktion.

## Entscheidungen nach Asset-Gruppe

| Gruppe | Befund und Umsetzung |
| --- | --- |
| Tessa und Fufu, inklusive Porträts und Bewegungszustände | Wiedererkennbare, zusammenpassende Figuren beibehalten. Darstellung skaliert jetzt mit der Szenenbreite, statt auf kleinen Bildschirmen zu große Figuren zu erzeugen. Tastaturbedienbare Interaktionsflächen. |
| NPCs | Bestehende Illustrationen beibehalten. Der Dackel steckt bereits in der Seniorinnen-Grafik; der zusätzliche Dackel wurde aus dieser Szene entfernt. Figuren sind direkt anklickbar. Wichtige Prüfungsgegner bleiben erreichbar. |
| Hintergrund geschlossen/offen | Identische Bildabmessungen beibehalten; WebP-Ausgaben statt PNG im Spiel. Szene bleibt im Seitenverhältnis, statt gestreckt zu werden. |
| Torhälften | Beibehalten. Der sichtbare Öffnungsübergang beginnt beim Schließen des Siegesdialogs. |
| Vordergrundmaske | An die vorhandenen Occluder-Polygone gebunden. Bank- und Pfeilerteile können Figuren entsprechend ihrer Tiefe verdecken; die geschlossene Tormaske wird nicht über den offenen Durchgang gelegt. |
| Flauschwiese | Bisher ungenutzte Grafik wird nach dem ersten Fell-Rätsel als sichtbare Veränderung eingeblendet. WebP mit Alpha. |
| Inventar-Icons | Freigestellte Spielgrafiken beibehalten; Checker-Ansichten ausgeschlossen. Kein Abschneiden des Inventars nach dem achten Gegenstand. Vollständiger Eintrag für den Knochen ergänzt. |
| Knochen in der Szene | Verkleinert, damit die Belohnung hinter dem Tor in die Perspektive passt. |
| Kaffeebecher-/Socken-Requisiten | Als vorhandene Reserven beibehalten; keine zusätzlichen Questbedingungen daraus abgeleitet. |
| Referenzfotos und Checker-Bilder | Originale bleiben als Arbeitsmaterial erhalten. Die Foto-Porträts und Checker-Dateien werden nicht im Spiel gebündelt. `scene.jpg` bleibt ein technischer Hintergrund-Fallback. |
| Musik und Bell-Samples | Alle acht Dateien dekodierbar. Spitzenpegel zwischen -10,4 und -0,1 dBFS; keine digitalen Vollaussteuerungswerte im gemessenen Material. Vorhandene Musikwechsel und Samples bleiben erhalten. |

## Higgsfield-Titelillustration

- Job: `c6abb034-1abd-441e-9cc7-0bff73a4d277`
- Angefragt: `nano_banana_pro`; Ergebnis meldet `nano_banana_2`.
- Original: `src/assets/title-higgsfield.png`, 2752 × 1536 Pixel.
- Spielversion: `src/assets/title-higgsfield.webp`.
- Vorab-Kostenschätzung: 2 Credits. Kein zusätzliches Abo abgeschlossen.
- Motiv: großer goldbrauner Leonberger mit schwarzer Schnauze, kleiner creme-goldener Akita mit skeptischem Blick, Röchelieu vor einem gelben Sandsteintor. Die linke Bildhälfte bietet Platz für echte, zugängliche Titeltexte aus der Oberfläche.
- Es wurden keine privaten Referenzfotos hochgeladen. Die Bildbeschreibung orientiert sich am vorhandenen illustrierten Spiel.

## Bildgrößen im ausgelieferten Spiel

| Asset | PNG-Original | WebP-Ausgabe |
| --- | ---: | ---: |
| Hintergrund | 2.741.563 B | 517.106 B |
| Geöffnetes Tor / Hintergrund | 4.027.782 B | 465.182 B |
| Flauschwiese | 711.842 B | 59.968 B |
| Higgsfield-Titel | 10.306.624 B | 1.120.136 B |
| Gesamt | 17.787.811 B | 2.162.392 B |

Gleiche Pixelmaße, WebP-Qualität 92. Die Ausgabe spart bei diesen vier eingebundenen Bildern rund 88 Prozent. Die PNG-Originale bleiben für spätere Weiterbearbeitung erhalten.
