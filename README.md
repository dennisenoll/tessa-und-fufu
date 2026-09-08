# Tessa & Fufu · Ein sehr großer Spaziergang

Ein deutsches SCUMM-Point-and-Click-Abenteuer mit zwei Hunden, zehn Verben, sieben Orten der Karlsaue und erstaunlich viel Gesprächsbedarf. Die Erweiterung vom 8. September 2026 führt vom gelben Tor über Eiche, Schildkröten und Brombeeren zur Brücke und Schwaneninsel. Der Kirschgarten/Baumkreis ist ein optionaler Seitenpfad. **Der Knochen wartet erst am Inseltempel.**

Dies ist die laufende Erweiterung. Neue Ortsfotos, Dennis’ konkrete Rückruf-Regie und die vollständige ElevenLabs-Produktion stehen noch aus. Der aktuelle kleine Stand enthält bereits die zusammenhängende Geschichte und beide Inselwege; er enthält **noch kein fertig entwickeltes Rückrufsystem**. Siehe [Arbeitsstand](STATUS.md), [Plan](PLAN.md) und [Prüfbericht](docs/QA.md).

## Starten

Für den aktuellen Quellstand: `npm install`, danach `npm run dev` und die angezeigte lokale Adresse öffnen.

Nach einem neuen Build stehen diese Ausgabeziele zur Verfügung:

- `dist/`: reguläre Browserausgabe.
- `dist-single/index.html`: eine HTML-Datei mit eingebetteten Bildern und vorhandener Musik.
- `release/TessaUndFufu-Portable.exe`: portable Windows-Ausgabe.

Alle drei Ausgaben wurden für diesen Stand neu gebaut. Die Einzeldatei wurde im Browser gestartet und mit Speichern/Fortsetzen geprüft; 14 Paketprüfungen bestätigen die eingebetteten Medien und die Übereinstimmung der Windows-Ausgabe. Das Windows-Fenster selbst wurde noch nicht durchgespielt. Einzelheiten und verbleibende Prüfungen stehen im [Prüfbericht](docs/QA.md).

## Steuerung

1. Verb wählen, dann Objekt oder Hund anklicken. Ohne Verb betrachtet ein Objektklick das Ziel; ein Klick auf freien, begehbaren Boden bewegt den aktiven Hund.
2. „Benutze“ verbindet Inventarstück und Szenenobjekt, auch in umgekehrter Auswahlreihenfolge. „Kombiniere“ verbindet zwei Inventarstücke. Die Porträts wechseln zwischen den Hunden.
3. **Tessa bellt. Fufu bleibt still:** Ihre Würde erscheint als Blick und Gedanken. Für die Bell-Duelle Tessa wählen.
4. **Karte & Notizen** zeigt Orte, direkte Wege und das Journal. Erreichbare Nachbarorte können angeklickt werden. **Spuren zeigen** macht Interaktionsbereiche sichtbar. „Gedanken ordnen“ liefert einen nächsten Hinweis.
5. Escape verwirft einen laufenden Auftrag bzw. schließt das vordere Dialogfenster. Eine neue Aktion oder ein Hundwechsel ersetzt den vorherigen Laufauftrag.
6. Duelle bieten **vier Antworten**, höchstens **drei Runden** und benötigen **zwei Rundensiege**. Die ausgleichende Antwort verursacht einen Rundengleichstand. Ohne zwei Siege endet das Duell unentschieden; Niederlage und Gleichstand sind wiederholbar. Nach dem Lesen der Reaktion führt „Nächster Schlagabtausch“ weiter.

Auf der **Brücken-Spielfläche**: A/D oder Pfeiltasten laufen, W/Pfeil hoch/Leertaste springen, S vorsichtig gehen, **Q** den Hund wechseln. Tab bedient die Schaltflächen. Die sichtbaren Richtungsknöpfe dienen auch der Touchbedienung. Beide Hunde müssen einzeln hinüber; jeder sichere Stein setzt ihren eigenen Zwischenstand. Die zuschaltbare **Sprunghilfe** führt Stein für Stein weiter. Escape führt zurück ans Ufer. Die Weltreise verläuft vom südlichen Zugang aus Richtung Siebenbergen nordwärts zur Insel; der Sprungabschnitt ist dafür seitlich dargestellt.

## Speichern und Ton

Der Fortschritt wird automatisch lokal gespeichert. „Spaziergang fortsetzen“ lädt ihn beim nächsten Start. Orte, Rätsel, Wetter, Inventar und Journal gehören zum Spielstand v2; unterbrochene Gespräche schließen sicher, unterbrochene Duelle beginnen beim erneuten Herausfordern neu.

Alte Spielstände werden übernommen: Noch offene Tor-Prüfungen bleiben erhalten. Wer das alte Spiel bereits beendet hatte, setzt mit offenem Tor an der Eiche fort. Der alte Knochen wird entfernt, damit die neue Geschichte nicht vorzeitig endet. Speicherung gilt jeweils für Browser und Herkunft der Datei/Seite; bei gesperrtem Speicher bleibt das Spiel bedienbar und meldet den fehlenden Speicherzugriff.

Der **vorhandene lokale Soundtrack** begleitet Orte, Duelle und Finale. Das ist keine neue ElevenLabs-Musikproduktion. Für ElevenLabs sind Sprachspieler, 16 Rollenprofile und 24 Geräusch-Briefs vorbereitet; der Aufnahmekatalog enthält derzeit **0 echte neue Sprachaufnahmen**. Sämtliche Texte sind sichtbar spielbar. Die gewünschte umfangreiche Vertonung folgt über den [Claude-Code-Auftrag](docs/CLAUDE_AUDIO_PROMPT.md) und den dokumentierten [Produktionsablauf](docs/ELEVENLABS_PRODUCTION.md).

<details><summary>Spoiler: kompakter Lösungsweg der aktuellen Fassung</summary>

1. Tessas Fell mit der Wiese benutzen und die Info-Tafel ansehen. Tessa an Fufu und Fufu an Tessa schnüffeln lassen. Als Tessa Mila anbellen und zwei Runden gewinnen.
2. Taube mit Stock oder Leckerli ablenken, alternativ dreimal als Tessa anbellen. Am Müll schnüffeln; Socke mit Stock kombinieren. Falls der Stock bereits im Hybrid steckt, bleibt die Taubenlösung durch Bellen oder Leckerli verfügbar.
3. Röchelieu als Tessa herausfordern, zwei Runden gewinnen und den Siegesdialog schließen. Das Tor führt zur Eiche, noch nicht zum Knochen. Basti, Sunny und Morpheus können zuvor optional auftauchen; Fufus Brombeer-Ausrede beendet das Gespräch ohne Duell.
4. An der Eiche die große Höhle oder den Eremiten beobachten. Die getrennte Geocache-Nische ansehen und den Zettel abschreiben. Nichts aus dem Lebensraum nehmen. Die Notiz kann auch nach dem Brombeerbesuch nachgeholt werden.
5. **Zuerst die Schildkröten am Ast kennenlernen**, dann zum Brombeerbusch gehen. Fufu wählen, den Helfermenschen ansprechen und pflücken lassen. Basti mit Fufus Brombeer-Ausrede verabschieden; bei Morpheus Abstand halten. Mit Beeren und Eichen-Notiz zu den Schildkröten zurückkehren und die Beeren anbieten.
6. **Frostweg:** Als Fufu im Schildkrötengespräch den Frostgedanken wählen. **Wasseruhr-Weg:** Die Wasseruhr erklären lassen, über die Eiche zum Tor zurückkehren, die Zauberkurbel aus dem Kasten nehmen und bei den Schildkröten mit dem Wasserzeichen benutzen. Ein tatsächlich geöffneter Weg bleibt für diesen Durchlauf erhalten.
7. Zum südlichen Brückenanfang gehen. Beide Hunde über die sicheren Steine bringen, bei Bedarf mit Sprunghilfe; danach die Schwaneninsel betreten.
8. Am Tempel gemeinsam suchen: Tessa schnüffelt, Fufu behält den Überblick. Den sichtbar gewordenen Knochen in der Nische nehmen.

Optional ab Eiche: Kirschgarten besuchen. Tessa bleibt unten am Stamm, der Waschbär oben. Die drei Beobachtungsfragen beantworten; falsche Antworten dürfen wiederholt werden. Anschließend zum Hauptweg zurückkehren und die Schildkröten nach dem Bonus-Hinweis fragen. Frieda bietet Fufu eine optionale Spielpause. Das Quiz und der Seitenpfad ersetzen kein bereits abgenommenes praktisches Rückrufsystem.

</details>

## Prüfen, bauen und zusammenarbeiten

```text
npm test                # Welt, Duelle, Speicherstände, Brückenphysik, Musik, Sprachspieler
npm run typecheck       # TypeScript
npm run build           # Browserausgabe in dist/
npm run build:single    # eingebettete HTML-Datei in dist-single/
npm run build:exe       # portable Windows-Ausgabe
node scripts/verify-package.mjs  # Inhalt der frisch gebauten HTML- und EXE-Datei prüfen
```

Die Codex-Erweiterung liegt auf **`codex/karlsaue-expansion`** in der isolierten Arbeitskopie `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue`. `main` und Groks `karlsaue-impulse` sind keine direkten Änderungsziele. Claude Code liefert Audio getrennt von Engine und Oberfläche; fremde Änderungen werden vor einer Übernahme verglichen. Nicht gleichzeitig denselben Branch oder dieselben Quelldateien bearbeiten.

- [Higgsfield-Bildwelt und Produktionsbelege](docs/WORLD_ART.md)
- [Reale Vorlagen, Quellen und Grenzen](docs/WORLD_SOURCES.md)
- [ElevenLabs-Auftrag für Claude Code](docs/CLAUDE_AUDIO_PROMPT.md)
- [Aktuelle Prüfungen und verbleibende Abnahme](docs/QA.md)

Der Kirschgarten nutzt bisher ältere Nutzerfotos; der Brombeerbereich bleibt bis zu aktuellen Bodenaufnahmen vorläufig. Die Brücke folgt Dennis’ bestätigter Süd-Nord-Richtung, ihre Bauform ist eine frei gestaltete Spielrekonstruktion. Alte Bildoriginale und Produktionsbelege bleiben getrennt von den kompakten Laufzeitdateien erhalten.
