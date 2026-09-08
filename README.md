# Tessa & Fufu · Ein sehr großer Spaziergang

Ein deutsches SCUMM-Point-and-Click-Abenteuer mit zwei Hunden, zehn Verben, sieben Orten der Karlsaue und erstaunlich viel Gesprächsbedarf. Die Erweiterung vom 8. September 2026 führt vom gelben Tor über Eiche, Schildkröten und Brombeeren zur Brücke und Schwaneninsel. Der Kirschgarten/Baumkreis ist ein optionaler Seitenpfad. **Der Knochen wartet erst am Inseltempel.**

Dies ist ein **geprüfter spielbarer Zwischenstand** mit Dennis’ neuen Ortsfotos und seiner bestätigten Rückruf-Regie. Kirschgarten-/Brombeerbilder, neun Lernfragen, „Hundeerziehung 101“ und Rückruf sind eingebunden; die geänderten Szenen wurden im Browser bedient und neu gebaut. Die tatsächliche ElevenLabs-Produktion und Dennis’ persönliche Ortsabnahme bleiben offen. Siehe [Arbeitsstand](STATUS.md), [Erfolgscheckliste](PLAN.md) und [Prüfbericht](docs/QA.md).

## Starten

Für den aktuellen Quellstand: `npm install`, danach `npm run dev` und die angezeigte lokale Adresse öffnen.

Nach einem neuen Build stehen diese Ausgabeziele zur Verfügung:

- `dist/`: reguläre Browserausgabe.
- `dist-single/index.html`: eine HTML-Datei mit eingebetteten Bildern und vorhandener Musik.
- `release/TessaUndFufu-Portable.exe`: portable Windows-Ausgabe.

Die überarbeiteten Ausgaben wurden am **8. September 2026** neu gebaut: **3.501 automatische Prüfungen**, Typprüfung und **14 Paketprüfungen** bestanden. Die Paketprüfung um 09:26:53 Uhr MESZ bestätigt die lokal eingebetteten Medien einschließlich der beiden Ersatzkulissen. Tor, neue Duelle, Rückruf, neun Lernfragen und Brombeerbegegnung wurden im Browser geprüft. Die vollständigen Wetterwege bis zum Ende gehören zum gesondert dokumentierten früheren Stand bei `9e1ac31`; sie wurden nach dieser Überarbeitung nicht nochmals vollständig gespielt. Das Windows-Fenster selbst wurde bisher nicht durchgespielt. Einzelheiten stehen im [Prüfbericht](docs/QA.md).

## Steuerung

1. Verb wählen, dann Objekt oder Hund anklicken. Ohne Verb betrachtet ein Objektklick das Ziel; ein Klick auf freien, begehbaren Boden bewegt den aktiven Hund.
2. „Benutze“ verbindet Inventarstück und Szenenobjekt, auch in umgekehrter Auswahlreihenfolge. „Kombiniere“ verbindet zwei Inventarstücke. Die Porträts wechseln zwischen den Hunden.
3. **Tessa bellt. Fufu bleibt still:** Ihre Würde erscheint als Blick und Gedanken. Für die Bell-Duelle Tessa wählen.
4. **Karte & Notizen** zeigt Orte, direkte Wege und das Journal. Erreichbare Nachbarorte können angeklickt werden. **Spuren zeigen** macht Interaktionsbereiche sichtbar. „Gedanken ordnen“ liefert einen nächsten Hinweis.
5. Escape verwirft einen gewöhnlichen Auftrag bzw. schließt das vordere Dialogfenster. Eine neue Aktion oder ein Hundwechsel ersetzt gewöhnliche Laufaufträge; die kurzen inszenierten Eintritts- und Rückrufläufe werden bis zu ihrem Ziel geschützt.
6. Duelle bieten **vier Antworten**, höchstens **drei Runden** und benötigen **zwei Rundensiege**. Die ausgleichende Antwort verursacht einen Rundengleichstand. Ohne zwei Siege endet das Duell unentschieden; Niederlage und Gleichstand sind wiederholbar. Nach dem Lesen der Reaktion führt „Nächster Schlagabtausch“ weiter.

Auf der **Brücken-Spielfläche**: A/D oder Pfeiltasten laufen, W/Pfeil hoch/Leertaste springen, S vorsichtig gehen, **Q** den Hund wechseln. Tab bedient die Schaltflächen. Die sichtbaren Richtungsknöpfe dienen auch der Touchbedienung. Beide Hunde müssen einzeln hinüber; jeder sichere Stein setzt ihren eigenen Zwischenstand. Die zuschaltbare **Sprunghilfe** führt Stein für Stein weiter. Escape führt zurück ans Ufer. Die Weltreise verläuft vom südlichen Zugang aus Richtung Siebenbergen nordwärts zur Insel; der Sprungabschnitt ist dafür seitlich dargestellt.

## Speichern und Ton

Der Fortschritt wird automatisch lokal gespeichert. „Spaziergang fortsetzen“ lädt ihn beim nächsten Start. Orte, Rätsel, Wetter, Inventar und Journal gehören zum Spielstand v2; unterbrochene Gespräche schließen sicher, unterbrochene Duelle beginnen beim erneuten Herausfordern neu.

Alte Spielstände werden übernommen: Noch offene Tor-Prüfungen bleiben erhalten. Wer das alte Spiel bereits beendet hatte, setzt mit offenem Tor an der Eiche fort. Der alte Knochen wird entfernt, damit die neue Geschichte nicht vorzeitig endet. Speicherung gilt jeweils für Browser und Herkunft der Datei/Seite; bei gesperrtem Speicher bleibt das Spiel bedienbar und meldet den fehlenden Speicherzugriff.

Der **vorhandene lokale Soundtrack** begleitet Orte, Duelle und Finale. Das ist keine neue ElevenLabs-Musikproduktion. Für ElevenLabs sind Sprachspieler, 16 Rollenprofile und 24 Geräusch-Briefs vorbereitet; der Aufnahmekatalog enthält derzeit **0 echte neue Sprachaufnahmen**. Sämtliche Texte sind sichtbar spielbar. Im ersten Durchgang werden ausschließlich Bell-Duelle samt zugehörigen Hundelauten, Schildkröten, Fufus Gedanken und Basti vertont. Übrige Stimmen, Geräusche, Atmosphären und neue Musik sind jetzt ausgeschlossen und erst in einem zweiten Schritt optional. Maßgeblich sind der [Claude-Code-Auftrag](docs/CLAUDE_AUDIO_PROMPT.md) und der dokumentierte [Produktionsablauf](docs/ELEVENLABS_PRODUCTION.md).

<details><summary>Spoiler: kompakter Lösungsweg der aktuellen Fassung</summary>

1. Tessas Fell mit der Wiese benutzen und die Info-Tafel ansehen. Tessa an Fufu und Fufu an Tessa schnüffeln lassen. Als Tessa Mila anbellen und zwei Runden gewinnen.
2. Taube mit Stock oder Leckerli ablenken, alternativ dreimal als Tessa anbellen. Am Müll schnüffeln; Socke mit Stock kombinieren. Falls der Stock bereits im Hybrid steckt, bleibt die Taubenlösung durch Bellen oder Leckerli verfügbar.
3. Röchelieu als Tessa herausfordern, zwei Runden gewinnen und den Siegesdialog schließen. Das Tor führt zur Eiche, noch nicht zum Knochen. Basti, Sunny und Morpheus erscheinen erst am Brombeerbusch.
4. An der Eiche die große Höhle oder den Eremiten beobachten. Die getrennte Geocache-Nische ansehen und den Zettel abschreiben. Nichts aus dem Lebensraum nehmen. Die Notiz kann auch nach dem Brombeerbesuch nachgeholt werden.
5. **Zuerst die Schildkröten am Ast kennenlernen**, dann zum Brombeerbusch gehen. Fufu wählen, den Helfermenschen ansprechen und pflücken lassen. Basti mit Fufus Brombeer-Ausrede verabschieden; bei Morpheus Abstand halten. Mit Beeren und Eichen-Notiz zu den Schildkröten zurückkehren und die Beeren anbieten.
6. **Frostweg:** Als Fufu im Schildkrötengespräch den Frostgedanken wählen. **Wasseruhr-Weg:** Die Wasseruhr erklären lassen, über die Eiche zum Tor zurückkehren, die Zauberkurbel aus dem Kasten nehmen und bei den Schildkröten mit dem Wasserzeichen benutzen. Ein tatsächlich geöffneter Weg bleibt für diesen Durchlauf erhalten.
7. Zum südlichen Brückenanfang gehen. Beide Hunde über die sicheren Steine bringen, bei Bedarf mit Sprunghilfe; danach die Schwaneninsel betreten.
8. Am Tempel gemeinsam suchen: Tessa schnüffelt, Fufu behält den Überblick. Den sichtbar gewordenen Knochen in der Nische nehmen.

Optional ab Eiche: Kirschgarten besuchen. Tessa bleibt unten am Stamm, der Waschbär oben. Neun Lernfragen behandeln Verhalten und Lernen; falsche Antworten dürfen wiederholt werden. Die aufklappbaren Karten „Hundeerziehung 101“ erklären die Begriffe. Frieda bietet Fufu eine optionale Spielpause.

Der davon unabhängige Rückruf folgt Dennis’ bestätigter Szene: Tessas Rückblick abwarten, das zuvor geübte Signal **„Zuuuuuu mir“** geben und ihr Ankommen mit einem Leckerli belohnen. Wer ohne Belohnung weitergeht, erlebt Tessas Rückkehr zum Stamm und kann es erneut versuchen. Erfolg, Fehlversuch, Wiederholung sowie erhaltener Abschluss nach Neuladen und Wiederbesuch wurden im Browser geprüft. Die Szene ist keine allgemeine Rückrufgarantie.

</details>

## Prüfen, bauen und zusammenarbeiten

```text
npm test                # Welt, Duellregie, Rückruf, Speicherstände, Brücke, Musik, Sprachspieler
npm run typecheck       # TypeScript
npm run build           # Browserausgabe in dist/
npm run build:single    # eingebettete HTML-Datei in dist-single/
npm run build:exe       # portable Windows-Ausgabe
node scripts/verify-package.mjs  # Inhalt der frisch gebauten HTML- und EXE-Datei prüfen
```

Die Codex-Erweiterung liegt auf **`codex/karlsaue-expansion`** in der isolierten Arbeitskopie `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK - Codex Karlsaue`. `main` und Groks `karlsaue-impulse` sind keine direkten Änderungsziele. Claude Code liefert Audio getrennt von Engine und Oberfläche; fremde Änderungen werden vor einer Übernahme verglichen. Nicht gleichzeitig denselben Branch oder dieselben Quelldateien bearbeiten.

- [Higgsfield-Bildwelt und Produktionsbelege](docs/WORLD_ART.md)
- [Reale Vorlagen, Quellen und Grenzen](docs/WORLD_SOURCES.md)
- [Quellen der Lernfragen und Lernkarten](docs/DOG_LEARNING_SOURCES.md)
- [ElevenLabs-Auftrag für Claude Code](docs/CLAUDE_AUDIO_PROMPT.md)
- [Aktuelle Prüfungen und verbleibende Abnahme](docs/QA.md)

Die aktuellen Kulissen nutzen drei neue Ortsfotos. Dennis bestätigte für Brombeeren: Wasser links, hoher Busch rechts, Fufu als eigene Figur und der Tempel klein und teilweise verdeckt dahinter. Der Kirschgarten folgt dem grünen Baumkreis mit Bänken und ohne Wasser. Die Brücke folgt Dennis’ bestätigter Süd-Nord-Richtung, ihre Bauform ist eine frei gestaltete Spielrekonstruktion. Fotovorlagen und Generierungsoriginale bleiben getrennt von den kompakten Laufzeitdateien.
