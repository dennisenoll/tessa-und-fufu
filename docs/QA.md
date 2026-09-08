# Prüfbericht · 7. September 2026

## Erfolgs-Checkliste

- [x] **Mehr Persönlichkeit und Witz:** neue Eröffnung und Titelszene, präzisere Konter, besser lesbare Duellreaktionen und der gewünschte Kuh-Konterspruch im Finale.
- [x] **SCUMM-Struktur bewahren:** Verbwahl, Gegenstände kombinieren, zwei spielbare Hunde, alternative Rätsellösungen und Beleidigungsduelle bleiben das Zentrum des Spiels.
- [x] **Level optisch und dramaturgisch verbessern:** korrektes Seitenverhältnis, sichtbare Flauschwiese, skalierende Figuren, direkte NPC-Interaktion, saubere Toröffnung und eine ungestörte Schlusssequenz. Auf schmalen Displays steht der Erzählertext unter der Szene und verdeckt die Hunde nicht.
- [x] **Higgsfield einsetzen:** neues illustriertes Titelmotiv tatsächlich mit Higgsfield erzeugt und im Spiel eingebaut. Auftrag, Modellrückgabe und Quelldatei sind in ASSET_REVIEW.md dokumentiert.
- [x] **Alle Assets prüfen:** 63 Bilddateien vollständig dekodiert und im Kontaktbogen gesichtet; acht MP3-Dateien vollständig technisch geprüft. Passende vorhandene Figuren und Musik bewusst beibehalten. Vier große Laufzeitbilder zusammen um rund 88 % verkleinert.
- [x] **Bekannte Ablaufprobleme beheben:** Zustandsrennen bei Laufwegen, mehrfach vergebene Duellbelohnungen, vorzeitig erreichbarer Knochen, verbrauchte Gegenstände, Wiederholungsaktionen und Unterbrechungen des Finales abgesichert. Automatisches Speichern und Fortsetzen ergänzt.
- [x] **Spielbare Ausgaben erzeugen:** regulärer Web-Build, eigenständige HTML-Datei und portable Windows-EXE erfolgreich erstellt.

## Tatsächlich ausgeführte Prüfungen

### Automatisch

`npm test`: **91 Prüfungen bestanden**. Abgedeckt sind beide Reihenfolgen von Fell/Wiese, wiederholte Aktionen, Vertrauensvoraussetzungen, Gegenstandsverbrauch, alternative Taubenlösung, vorgezogene Stock-Socken-Kombination, vollständiger Fortschritt einschließlich regulärer Duellwertung und Belohnungen, Siege und Niederlagen aller Duellarten, abgeschlossene Duelle sowie gültige, beschädigte und nicht verfügbare Spielstandspeicherung.

`npm run build` und `npm run build:exe`: erfolgreich, einschließlich TypeScript-Prüfung, Vite-Build und Windows-Paketierung. Das HTML im fertigen Electron-Archiv stimmt bytegenau mit der aktuellen eigenständigen HTML-Ausgabe überein. `git diff --check`: keine Fehler.

### Im Chromium-Browser

Zwei vollständige Durchläufe bis zum Abspann mit verschiedenen Lösungen/Reihenfolgen:

1. Fell zuerst, gegenseitiges Beschnüffeln, abgebrochener Laufweg, Stock-Socken-Kombination vor der Taube, Leckerli-Lösung, Neuladen und Fortsetzen, beide Duelle gewonnen, Knochen aufgenommen.
2. Wiese zuerst, Stock zuerst an die Taube, spätere Kombination, absichtliche Niederlage mit anschließendem Wiederholen, regulärer Sieg und sechs Runden gegen Röchelieu, Toröffnung, Knochen und Abspann.

Zusätzlich geprüft: kein Knochen vor dem Schließen des Siegesdialogs; sichtbarer Übergang zum Boss; keine zufälligen Unterbrechungen des Finales; korrekt geschichtete Duellfenster; geöffneter Durchgang ohne geschlossenes Tor aus der Vordergrundmaske; passendes Knochenformat; erhaltene Flauschwiese nach Fortsetzen.

Desktopdarstellung und schmale Darstellung mit **390 × 844** geprüft, einschließlich Titel, Spielfläche, Inventar und Duell. Letzte mobile Änderung separat in der endgültigen HTML-Fassung kontrolliert: Figuren frei sichtbar, Erzählertext darunter, kein horizontaler Seitenüberlauf. Alle 15 beim Spielstart vorhandenen Bildelemente geladen. Keine externen Skript- oder Stylesheet-Verweise in dieser Ausgabe.

## Grenzen der Aussage

Eine absolute Fehlerfreiheit lässt sich nicht garantieren. Die beschriebenen Spielwege und Regressionen wurden geprüft; nicht jede denkbare Klickfolge wurde manuell gespielt. Die Windows-EXE wurde gebaut und ihr eingebetteter Inhalt geprüft, aber das native Fenster wurde in dieser Sitzung nicht bedient. Die eigenständige HTML-Datei wurde über einen lokalen HTTP-Server gestartet; ein separater Doppelklick-Test mit `file://` steht aus. Andere Browser, echte Mobilgeräte und ein vollständiger Durchlauf ausschließlich per Tastatur wurden nicht geprüft. Die Audioprüfung belegt technische Integrität, keine vollständige subjektive Hörabnahme.

## Ausgaben

- `release/TessaUndFufu-Portable.exe` – portable Windows-Ausgabe, ca. 112 MB.
- `dist-single/index.html` – eigenständige HTML-Ausgabe inklusive Medien, ca. 27 MB.
- `dist/` – reguläre Web-Ausgabe.
- `docs/ASSET_REVIEW.md` und `docs/asset-audit.json` – Asset-Entscheidungen und technische Bilddaten.

Die Originalgrafiken bleiben erhalten. Es wurde nichts veröffentlicht und kein Git-Commit erstellt.
