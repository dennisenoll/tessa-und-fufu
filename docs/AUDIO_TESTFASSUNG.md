# Audio-Testfassung zur Hörabnahme · 8. September 2026

Dennis hört die Stimmen direkt im Spiel. Eine separate Auswahlrunde entfällt. **Technische Integration abgeschlossen; klangliche Abnahme offen.** Es wurde keine neue Medienproduktion beauftragt oder durchgeführt.

## Umfang und Herkunft

112 vorhandene ElevenLabs-Sprachclips für Bell-Duelle (63), Schildkröten (19), Fufus weitere Gedanken (24) und Basti (6). Fufu spricht zusätzlich drei Gedanken innerhalb der Duelle. Die fünf Einzelbeller sind Schnitte des vorhandenen Tessa-Geräuschs und keine ElevenLabs-Generierung. Der lokale Soundtrack und die vorhandenen übrigen Geräusche bleiben erhalten. Fufu bellt nicht.

Quelle ist Claudes Lieferordner `F:\CLAUDE CODE F\FUN\Tessa-Fufu-Audio-Produktion\2026-09-karlsaue`. Nur `runtime/manifest.json`, die 112 Laufzeit-MP3 und `sfx/duels/bark.tessa.single-1.mp3` bis `-5.mp3` wurden übernommen. Rohdateien, Master und Hörproben verbleiben dort. Vor dem Import passten alle 18 Quellprüfsummen des Produktionsnachweises zum Spielstand `25aa0c631c408cfd6ec3932024dfd7c676609fbe`. Das importierte Manifest bleibt bytegleich. Claudes Dokumentation nennt das Modell `elevenlabs`; eine präzisere Modellversion ist nicht belegt.

Die Abgrenzung übernimmt Claudes dokumentierte direkten Figurenäußerungen. Indirekte Erzählerbeschreibungen über Fufu und nicht beauftragte Figuren sind keine zusätzlichen Aufnahmen. Die 16 alten Besetzungsprofile und 24 Geräusch-Briefs sind ein Vorrat; nicht alle wurden produziert. Durchgang 2 bleibt ausgeschlossen.

## Bedienung

- Titel: **Fufus Gedanken anhören** startet zwei vorhandene Gedanken nacheinander, erst nach Anklicken. „Stimmen an/aus“ stoppt oder erlaubt die Wiedergabe; Einschalten startet keine verworfene Folge neu.
- Duell: Antwort wählen → Tessas ausdrücklich hinterlegte null bis drei Beller → gewählter Konter → passende Rundenrückmeldung → vorhandener Fufu-Zwischengedanke. Die fünf Schnitte wechseln fortlaufend; zwischen aufeinanderfolgenden Bellern liegen 150 ms. Die nächste Provokation startet erst mit dem nächsten Schlagabtausch.
- Jede Antwort und jedes Ergebnis bleibt ohne Wartezeit bedienbar. Weiterklicken, Escape, Schließen, Neustart, Szenenwechsel und Ausschalten der Stimmen verwerfen auch noch ausstehende Beller. Die Stimmensteuerung ist im Duell erreichbar.
- Bastis Gespräch hat einen beschrifteten Hörknopf für seine Überschrift. Fufus Brombeer-Ausrede wird ausschließlich nach erfolgreicher Auswahl mit Fufu gesprochen, danach die vorhandene zugeordnete Antwort. Nicht gewählte Optionen bleiben stumm.
- Lernkarten: **Fufus Motto anhören** liest nur das aufgenommene Motto. Lesen und Hören beantwortet keine Quizfrage.
- Alle 37 gelieferten Absatzfolgen bleiben erhalten. Sechs zusätzliche, eng begrenzte Zuordnungen verbinden reine Schildkrötenzitate mit Anführungszeichen und dem Erzählerlabel der Oberfläche; das Produktionsmanifest wurde dafür nicht umgeschrieben. In gemischten Absätzen bleiben alle Untertitel sichtbar, während nur aufgenommene Äußerungen gesprochen werden.

## Technische Prüfung

- **5.962 automatische Prüfungen bestanden:** 1.131 Welt, 80 Brücke, 1.984 Duellregie, 139 Rückrufmodul, 39 Rückrufintegration, 37 Gehflächen, 36 Musik, 1.399 Audiobestand und 1.117 Audiointegration.
- Alle 112 IDs, 37 Absatzfolgen, zusätzliche Schildkrötenzuordnungen aus echten Weltaktionen, alle Duelloptionen/Endergebnisse und die zusätzlichen Hörstellen sind abgedeckt. Simulierte Audio-Enden prüfen Reihenfolge, Doppelklick, genau 150 ms Abstand, Unterbrechungen, späte Ereignisse, Tabwechsel, Stummschaltung, fehlende Dateien und Timerfreigabe.
- **117/117 Dateien vollständig mit FFmpeg dekodiert**, ohne Fehler; bytegleich zur Lieferung. MP3, Mono, 44.100 Hz; gemessene Sprachdauer stimmt mit dem Manifest überein. Eigener Bericht: `tmp/qa/audio-decode.json`. Dies prüft Dateiintegrität und technische Abspielbarkeit, nicht Sprache, Betonung oder Humor.
- Webfassung, Einzel-HTML und Windows-Paket werden aus diesem Branch gebaut. Der Paketnachweis prüft alle 112 Sprachclips und fünf Beller bytegenau in der Einzel-HTML und dieselbe HTML im ASAR sowie in der portablen EXE. Keine Rohdateien, Master oder Hörproben im Paket.
- Entwicklerausgaben zum Sprachstatus bleiben lokal in der Konsole des Entwicklungsservers. Sie sind in den Auslieferungsdateien nicht enthalten und senden keine Daten.

## Browsernachweis der Audiointegration

Eigener Prüfspielstand auf `127.0.0.1:5184`, ohne den Spielstand auf der bisherigen Adresse zu überschreiben. Alle folgenden Szenen wurden über normale Spielhandlungen erreicht; keine Zustandsinjektion. Lokale Entwicklerprotokolle bestätigen tatsächliche `play()`-Annahme und die Reihenfolge der Endereignisse. Sie ersetzen keine Hörabnahme.

| Bereich | Tatsächlich bedient und geprüft |
|---|---|
| Titel | Beide Fufu-Gedanken nacheinander, Doppelklick startet keine zweite Folge, Hörknopf bei ausgeschalteten Stimmen deaktiviert, Fortsetzen erreichbar. |
| Mila | Drei Runden (Gleichstand, Sieg, Sieg), Rückmeldung und Fufus „Die Tagesordnung leidet.“; anschließend Siegesclip und Fufus Kommentar beim Schließen. |
| Dackel | Über normale Zufallsbegegnung erreicht; Fehlantwort, stumme richtige Antwort, erneutes Einschalten, dritte Runde und Fufus „Ein langer Hund …“, Sieg. |
| Röchelieu | Ausschalten 36 ms nach Beginn eines Bellers: keine nachfolgenden Clips dieser Folge. Erneutes Einschalten startet erst bei der nächsten Runde neue Rede. Zweite Antwort → Rückmeldung → Fufu → Siegesrede und Tor-Abschluss. |
| Unterbrechung | Weiterklicken, Stummschalten, Dialogende, Kartenöffnung und Ortswechsel bleiben bedienbar. In den geprüften Abläufen keine überlagerte oder verspätet wieder einsetzende Folge. Die kontrollierten 150-ms-Grenzfälle und verspäteten Audioereignisse sind zusätzlich automatisch geprüft. |
| Basti | Begrüßung beim Betreten, Dialogrede, Überschrift-Hörknopf mit Doppelklick und Fahrradschlauch-Antwort. Erfolgloser Tessa-Versuch bleibt ohne Fufu-Clip. Erfolgreiche Auswahl mit Fufu: `fufu.basti.ausrede.v1` → `basti.brombeerausrede.antwort.v1`. |
| Lernkarten | Im Kirschgarten über Karte geöffnet; Motto-Hörknopf mit Doppelklick, tatsächliches Abspielende, kein beantwortetes Quiz dadurch. |
| Schildkröten | Erstkontakt, zweigliedriger Inselhinweis, reines Wiederbesuch-Zitat, Beerenübergabe mit Schildkröte → Fufu. Wasseruhr-Hinweise ohne und nach dem tatsächlichen Holen der Kurbel; anschließend Frost-Dialog und geöffneter Frostweg. |

Der aktuelle Browserlauf prüft die Gespräche beider Wetteroptionen. Er ist kein erneuter vollständiger Durchlauf beider Inselwege bis zum Knochen; diese Weltpfade bleiben automatisch und durch frühere gesonderte Durchläufe geprüft. Nicht jeder der 112 Clips wurde einzeln im Browser abgespielt. Alle IDs und Zuordnungen sind automatisch geprüft.

Die fertige Einzel-HTML wurde zusätzlich auf `127.0.0.1:5185` geladen: Titel, Hörknopf mit Doppelklick, Unterbrechung durch Stimmen-Schalter, Spielstart und Fortsetzen nach Neuladen. Titel bei 1280 px und 390 × 844 px geprüft; die neue Anordnung überlappt die Gedankenblase nicht. Bei 390 px beträgt auch die Inhaltsbreite 390 px, vertikales Scrollen bleibt möglich. Fehler- und Warnprotokolle sowohl im Szenenlauf als auch in der gebauten Ausgabe waren leer. Die letzte Korrektur betraf nur Anordnung/Optik der Hör- und Startknöpfe, keine Abspiel- oder Spielregeln.

## Erfolgscheckliste des Audio-Auftrags

- [x] Nur gelieferte Laufzeitmedien importiert; vier Bereiche eingehalten, keine Produktion und kein Durchgang 2.
- [x] 37 vorhandene Absatzfolgen erhalten; sechs zusätzlich benötigte genaue Schildkrötenzuordnungen ergänzt.
- [x] Die 18 vormals auslöserlosen Clips erhalten die vereinbarten Zugänge; ungewählte Optionen bleiben stumm.
- [x] Gemeinsame Wiedergabesteuerung, ausdrückliche Bellanzahl, wechselnde Schnitte und 150-ms-Abstand umgesetzt.
- [x] Reihenfolge, Doppelklick, Unterbrechungen, stumme Bedienung und fehlende Dateien automatisch geprüft; konkrete Browserabläufe oben dokumentiert.
- [x] 117 importierte Dateien vollständig dekodiert und mit der Produktion verglichen.
- [x] Web-, Offline-HTML- und Windows-Ausgabe gebaut; 16 Paketprüfungen bestanden.
- [x] Technische Ergebnisse und Clipregister für spätere Korrekturen dokumentiert. Arbeitsbranch `codex/karlsaue-expansion`; `main` und Produktionsordner sind keine Schreibziele.
- [ ] Persönliche Hörabnahme durch Dennis: ausdrücklich offen. Die Testfassung ist dafür bereit.

## Bereitgestellte Pakete

Paketprüfung: **16/16 bestanden**, 2026-09-08T15:40:01.804Z (UTC). 27 Weltgrafiken, 112 Sprachclips und fünf Beller bytegenau eingebettet; keine fehlenden Dateien. Der portable Starter enthält die identische geprüfte ASAR und Einzel-HTML. Die enthaltene Electron-Anwendung ist x64.

| Ausgabe | Bytes | SHA-256 |
|---|---:|---|
| `dist-single/index.html` | 46555378 | `edc945983d858fb089c4bebb2f2b7be20cd5046904729dcfd54f62fb0e30bf6e` |
| `release/TessaUndFufu-Portable.exe` | 126077374 | `42d4fb735326e8660944ba9fea705a9a272b020a22fa4700ad9b69090859671e` |

Webausgabe: `dist/index.html` mit lokalem `assets/`-Ordner. Unveränderte Medien müssen beim Webhosting zusammen ausgeliefert werden. Die Einzel-HTML benötigt diesen Ordner nicht. Paketnachweis: `tmp/qa/package-audit.json`; dauerhafte technische Nachweise samt Quellprüfsummen: [audio-technical-qa.json](audio-technical-qa.json).

## Hörabnahme durch Dennis

Bitte Auffälligkeiten mit **Figur + Szene + sichtbarem Satz** melden, beispielsweise „Fufu, Titel, Ich gehe schon mal vor: Betonung unpassend“. Die Tabelle unten ermöglicht eine eindeutige Zuordnung zur Clip-ID. Danach können einzelne Aufnahmen gezielt korrigiert werden. Eine persönliche Hörkontrolle durch Codex wird nicht behauptet.

Abnahme offen: Aussprache (insbesondere Namen), Unterscheidbarkeit der Figuren, Sprechtempo, Lautstärke im Zusammenspiel mit Musik und Timing der Pointen. Die Windows-Anwendung wurde gebaut und statisch geprüft; ein vollständiger Durchlauf im EXE-Fenster und auf einem echten Mobilgerät ist nicht Teil dieses Browsernachweises.

## Clipregister für Korrekturen

| Figur | Clip-ID | Aufgenommener Satz |
|---|---|---|
| mila | `duell.mila.r1.provokation.v1` | Bitte treten Sie geordnet zurück. Diese Wiese unterliegt meiner Zuständigkeit. |
| tessa | `duell.mila.r1.correct.v1` | Wie praktisch. Dann melden Sie sich bitte selbst als liegen gebliebenen Stock. |
| tessa | `duell.mila.r1.neutral.v1` | Wir könnten uns die Wiese einfach teilen. |
| tessa | `duell.mila.r1.weak.v1` | Entschuldigung. Ich wusste nicht, dass Gras eine Personalabteilung hat. |
| tessa | `duell.mila.r1.absurd.v1` | Ich beantrage drei Durchschläge und einen Keks in DIN A4. |
| mila | `duell.mila.r2.provokation.v1` | Karim nennt mich einen außergewöhnlich gut organisierten Hund. |
| tessa | `duell.mila.r2.correct.v1` | Natürlich. Sogar dein Größenwahn liegt alphabetisch ab. |
| tessa | `duell.mila.r2.neutral.v1` | Organisation hat sicher ihre Vorteile. |
| tessa | `duell.mila.r2.weak.v1` | Mein Mensch sagt meistens nur „Tessa, nein“. |
| tessa | `duell.mila.r2.absurd.v1` | Mein Stammbaum ist ein Bürostuhl. Wir rollen seit Generationen. |
| mila | `duell.mila.r3.provokation.v1` | Ich habe das letzte Wort. Das wurde bereits schriftlich festgehalten. |
| tessa | `duell.mila.r3.correct.v1` | Dann heb es gut auf. Es ist vermutlich dein einziges brauchbares. |
| tessa | `duell.mila.r3.neutral.v1` | Ein letztes Wort wäre für alle angenehm. |
| tessa | `duell.mila.r3.weak.v1` | Dürfte ich danach eventuell noch kurz winseln? |
| tessa | `duell.mila.r3.absurd.v1` | Mein letztes Wort lautet Kartoffelgerichtsbarkeit. |
| dackel | `duell.dackel.r1.provokation.v1` | Noch einen Schritt, Plüschgebirge, und du lernst Respekt! |
| tessa | `duell.dackel.r1.correct.v1` | Gern. Sag Bescheid, sobald er bis zu mir heraufkommt. |
| tessa | `duell.dackel.r1.neutral.v1` | Du hast dir einen sehr ordentlichen Standplatz ausgesucht. |
| tessa | `duell.dackel.r1.weak.v1` | Ich kann mich gern kleiner machen. Irgendwie. |
| tessa | `duell.dackel.r1.absurd.v1` | Bist du ein Hund oder ein ausgerolltes Fax? |
| dackel | `duell.dackel.r2.provokation.v1` | In diesen kurzen Beinen steckt die Kraft von zehn Wölfen! |
| tessa | `duell.dackel.r2.correct.v1` | Wie umsichtig, sie so platzsparend zu verstauen. |
| tessa | `duell.dackel.r2.neutral.v1` | Kraft ist nicht allein eine Frage der Größe. |
| tessa | `duell.dackel.r2.weak.v1` | Oh. Dann nehme ich meine Pfoten lieber weg. |
| tessa | `duell.dackel.r2.absurd.v1` | Sind die Wölfe vakuumverpackt? |
| dackel | `duell.dackel.r3.provokation.v1` | Ich habe schon ganz andere Hunde in die Knie gezwungen! |
| tessa | `duell.dackel.r3.correct.v1` | Ja. Sonst hätten sie dich beim Gespräch nicht gesehen. |
| tessa | `duell.dackel.r3.neutral.v1` | Dann hast du bestimmt viel erlebt. |
| tessa | `duell.dackel.r3.weak.v1` | Wäre Hinsetzen ein akzeptabler Kompromiss? |
| tessa | `duell.dackel.r3.absurd.v1` | Ich kenne auch ein Sofa mit ähnlicher Wirkung. |
| roechelieu | `duell.roechelieu.r1.provokation.v1` | Khrrr… Ich kämpfe mit der Eleganz eines königlichen Stiers. |
| tessa | `duell.roechelieu.r1.correct.v1` | Oh, wie passend. Du kämpfst wie eine Kuh. |
| tessa | `duell.roechelieu.r1.neutral.v1` | Der königliche Hof hat offenbar einen großen Stall. |
| tessa | `duell.roechelieu.r1.weak.v1` | Ich kenne mich mit Rindern leider nur geruchlich aus. |
| tessa | `duell.roechelieu.r1.absurd.v1` | Dann hätte ich gern einen Liter Argument, fettarm. |
| roechelieu | `duell.roechelieu.r2.provokation.v1` | Mein Adel reicht zurück bis zur Gründung dieser ehrwürdigen Schwelle. |
| tessa | `duell.roechelieu.r2.correct.v1` | Dann bist du also seit Generationen nicht weitergekommen. |
| tessa | `duell.roechelieu.r2.neutral.v1` | Ein alter Posten verdient eine gelegentliche Pause. |
| tessa | `duell.roechelieu.r2.weak.v1` | Beeindruckend. Wir könnten auch draußen bleiben. |
| tessa | `duell.roechelieu.r2.absurd.v1` | Ist der Stammbaum laminiert oder darf man daran pinkeln? |
| roechelieu | `duell.roechelieu.r3.provokation.v1` | Vor mir verstummen selbst die schärfsten Zungen der Aue. |
| tessa | `duell.roechelieu.r3.correct.v1` | Natürlich. Irgendwann ist Höflichkeit die einzige Antwort auf Monologe. |
| tessa | `duell.roechelieu.r3.neutral.v1` | Ein wenig Stille würde diesem Tor gut stehen. |
| tessa | `duell.roechelieu.r3.weak.v1` | Dann sollte ich vermutlich ebenfalls still sein. |
| tessa | `duell.roechelieu.r3.absurd.v1` | Meine Zunge besitzt leider keine Mops-Kompatibilität. |
| fufu | `duell.mila.r2.interlude.fufu.v1` | Die Tagesordnung leidet. |
| fufu | `duell.dackel.r3.interlude.fufu.v1` | Ein langer Hund. Ein erfreulich kurzes Protokoll. |
| fufu | `duell.roechelieu.r2.interlude.fufu.v1` | Familientradition oder Stau. Eine Frage des Blickwinkels. |
| narrator | `duell.ergebnis.sieg.wuerde.v1` | Würde verteidigt. Welt geordnet. |
| narrator | `duell.ergebnis.sieg.witz.v1` | Der Gegner zieht ab wie ein nicht angekommener Witz. |
| narrator | `duell.ergebnis.sieg.haltung.v1` | Sieg. Ohne Häme. Mit Haltung. |
| narrator | `duell.ergebnis.sieg.recht.v1` | Bellen ist die kürzeste Form von Recht haben. |
| roechelieu | `duell.roechelieu.sieg.v1` | Khrrr... Bravo. Möget ihr nie heiser werden. |
| narrator | `duell.ergebnis.niederlage.v1` | Du verlierst Würde, aber nicht dich selbst. Außer vielleicht kurz. |
| narrator | `duell.ergebnis.gleichstand.v1` | Drei Runden. Niemand hat zweimal überzeugt. Ein neuer Versuch, ganz ohne Gesichtsverlust. |
| narrator | `duell.runde.treffer.v1` | Treffer. Das gegnerische Ego verliert kurz den Bodenkontakt. |
| narrator | `duell.runde.gleichstand.v1` | Der Gegner hält inne. Das lässt sich hören. Gleichstand in dieser Runde. |
| narrator | `duell.runde.verloren.v1` | Eine kurze Stille. Leider keine beeindruckte. |
| mila | `duell.eroeffnung.mila.gesperrt.v1` | Wer einander nicht kennt, kann mich nicht prüfen. |
| dackel | `duell.eroeffnung.dackel.gesperrt.v1` | Erst schnüffelt ihr euch ab. Dann redet ihr mit mir. |
| roechelieu | `duell.eroeffnung.roechelieu.ansprechen.v1` | Khrrr... Sprecht nicht. Bellt. Das Duell beginnt, ob ihr wollt oder nicht. |
| roechelieu | `duell.eroeffnung.roechelieu.banal.v1` | Khrrr... Banal. |
| schildkroete | `schildkroete.erstkontakt.eilig.v1` | Ihr habt es eilig |
| schildkroete | `schildkroete.erstkontakt.ziel.v1` | Das erkennt man am Ziel. |
| schildkroete | `schildkroete.betrachten.erstmals.v1` | Wir sonnen uns nicht aus Faulheit. Wir haben nur ein anderes Verhältnis zu Eile. |
| schildkroete | `schildkroete.betrachten.wiederbesuch.v1` | Willkommen zurück. Die Sonne war in der Zwischenzeit außerordentlich produktiv. |
| schildkroete | `schildkroete.insel.erstfrage.v1` | Erst begegnen, dann fragen, dann teilen |
| schildkroete | `schildkroete.insel.brombeerhinweis.v1` | Am Brombeerbusch wartet euer nächster Gedanke. Und ein Gespräch, das länger ist als unser Ast. |
| schildkroete | `schildkroete.insel.nachbeeren.v1` | Denkt die Notiz der Eiche zu Ende: die Sonne darf aussetzen, oder das Wasser tritt zur Seite. Die Wasseruhr hat einen ausgesprochen poetischen Mechanismus. |
| schildkroete | `schildkroete.insel.wegoffen.v1` | Euer Weg ist offen. Geht zum südlichen Brückenanfang und folgt den hellen Platten nordwärts zur Schwaneninsel. |
| schildkroete | `schildkroete.insel.rueckblick.v1` | Ihr kennt den Weg bereits. Manchmal ist der Rückblick der langsamere Teil einer Reise. |
| schildkroete | `schildkroete.beeren.leerepfote.v1` | Ein Angebot aus leerer Pfote ist sehr philosophisch. Die drei Zauber-Brombeeren fehlen trotzdem. |
| schildkroete | `schildkroete.beeren.ohnenotiz.v1` | Eine süße Frage. Aber ohne die Notiz aus der Eiche fehlt uns noch die Grammatik. |
| schildkroete | `schildkroete.beeren.angenommen.v1` | Nun können wir über unmögliches Wetter reden. |
| schildkroete | `schildkroete.frost.tragfaehig.v1` | Gedanken sind hier ausnahmsweise tragfähig |
| schildkroete | `schildkroete.frost.brueckenanfang.v1` | Nun zum südlichen Brückenanfang. |
| schildkroete | `schildkroete.wasseruhr.mitkurbel.v1` | Die Kurbel passt zur Wasseruhr direkt hier am Ufer. Manche Probleme muss man einfach herumdrehen. |
| schildkroete | `schildkroete.wasseruhr.ohnekurbel.v1` | Am gelben Tor habt ihr einen Kasten übersehen. Holt die Kurbel, kehrt zu uns zurück und benutzt sie mit dem Wasserzeichen. |
| schildkroete | `schildkroete.bonus.wegbekannt.v1` | Ihr habt den Weg bereits gefunden. Behaltet die Beobachtung vom Baum: Ein lauter Wunsch und eine passende Handlung sind nicht immer dasselbe. |
| schildkroete | `schildkroete.bonus.kurbelda.v1` | Die Kurbel habt ihr schon. Eure Wasseruhr wartet direkt hier am Ufer. |
| schildkroete | `schildkroete.bonus.stamm.v1` | Ein Stamm bleibt ein Stamm, auch wenn man ihn anschreit. Und ein Kasten bleibt verschlossen, solange man nur daran vorbeigeht. |
| basti | `basti.betrachten.v1` | Nur ganz kurz … |
| basti | `basti.ansprechen.v1` | Nur eine Sache noch. Also eigentlich drei. Wobei die erste eine Vorgeschichte hat. |
| basti | `basti.begruessung.brombeeren.v1` | Ach, wo ich euch gerade treffe … |
| basti | `basti.gespraechsueberschrift.v1` | Wo ich dich gerade treffe … |
| basti | `basti.fahrradschlauch.v1` | Also, bevor ich zu dem Schlauch komme, muss ich kurz erklären, wie ich überhaupt zum Radfahren kam … |
| basti | `basti.brombeerausrede.antwort.v1` | Wir müssen die Brombeer-Angelegenheit dringend klären. |
| fufu | `fufu.titel.plan.v1` | Der Hund da hinten. Ich sollte mich vorstellen. |
| fufu | `fufu.titel.vorgehen.v1` | Ich gehe schon mal vor. |
| fufu | `fufu.flausch.wiese.v1` | Diese Wiese ist nun sozial übergriffig weich. |
| fufu | `fufu.tor.tuersteher.v1` | Für einen Türsteher ziemlich gesprächig. |
| roechelieu | `duell.roechelieu.passieren.v1` | Khrrr… Ihr dürft passieren. |
| fufu | `fufu.mila.formular.v1` | Immerhin gab es kein Formular. |
| fufu | `fufu.bellen.abteilung.v1` | Für die akustische Abteilung ist Tessa zuständig. |
| fufu | `fufu.roechelieu.beschwerde.v1` | Tessa. Der Herr wünscht eine akustische Beschwerde. |
| fufu | `fufu.duell.beschnueffeln.v1` | Erst beschnüffeln wir einander. Beide. Dann zerlegen wir fremde Egos. |
| fufu | `fufu.duell.einschaetzung.v1` | Das war meine abschließende Einschätzung. Tessa übernimmt den hörbaren Teil. |
| fufu | `fufu.spielstand.geladen.v1` | Wir waren nie weg. Die Welt hat nur kurz aufgehört, uns zu laden. |
| fufu | `fufu.wasserzeichen.verwaltungsakt.v1` | Endlich ein Verwaltungsakt mit zwei Ausgängen. |
| fufu | `fufu.tempel.rotefaden.v1` | Sie hat einen unzerstörbaren roten Faden. |
| fufu | `fufu.eiche.klingelschilder.v1` | Und niemand hat Klingelschilder angebracht. |
| fufu | `fufu.bruecke.abkuerzung.v1` | Eine Abkürzung mit erstaunlich viel Vorgeschichte. |
| fufu | `fufu.basti.ausrede.v1` | Wir müssen jetzt dringend pflücken. |
| fufu | `fufu.cache.besitz.v1` | Besitz ist überschätzt. Lesekompetenz nicht. |
| fufu | `fufu.schildkroeten.gespraechsfolge.v1` | Endlich eine brauchbare Gesprächsfolge. |
| fufu | `fufu.waschbaer.reihenfolge.v1` | Die Reihenfolge ist hier offenbar das eigentliche Problem. |
| fufu | `fufu.tempel.zusammenarbeit.v1` | Zusammenarbeit ist, wenn beide recht haben und niemand eine Sitzung einberuft. |
| fufu | `fufu.morpheus.klugersieg.v1` | Ein kluger Sieg hat manchmal keinen Gegner. |
| fufu | `fufu.frieda.nachmittag.v1` | Es gibt mehr als eine Art, einen Nachmittag zu gestalten. |
| fufu | `fufu.wasseruhr.geloest.v1` | Ein gelöstes Problem muss man nicht zur Sicherheit noch einmal verdrehen. |
| fufu | `fufu.wasseruhr.wenigerinhalt.v1` | Ausnahmsweise ist weniger Inhalt die Lösung. |
| fufu | `fufu.lernnotizen.motto.v1` | Erst verstehen. Dann beeindruckend schauen. |
