# Tessa & Fufu: Benutze Fell mit Wiese

Ein deutsches Point-and-Click-Adventure mit zwei Hunden, zehn Verben und einem ausgesprochen selbstbewussten Mops. Überarbeitet am 7. September 2026.

## Spielen

- `dist-single/index.html` im Browser öffnen: das vollständige Spiel in einer Datei, inklusive Bildern und Musik. Keine Internetverbindung erforderlich.
- `release/TessaUndFufu-Portable.exe`: portable Windows-Ausgabe.
- Entwicklung: `npm install`, anschließend `npm run dev`.

## Steuerung

1. Verb auswählen, dann ein Objekt oder einen Hund anklicken. Ohne Verb bedeutet ein Objektklick „Schau an“; ein Klick auf freien Boden lässt den aktiven Hund dorthin laufen.
2. „Benutze“ verbindet ein Inventarstück mit einem Objekt. Die Reihenfolge ist frei. „Kombiniere“ verbindet zwei Inventarstücke.
3. Die Porträts wechseln zwischen Tessa und Fufu. Tessa blickt majestätisch; Fufu urteilt.
4. Escape verwirft die laufende Aktion. Ein neuer Auftrag oder Hundwechsel ersetzt den vorherigen Auftrag.
5. „Gedanken ordnen“ zeigt bei Bedarf einen Hinweis. Hinweise sind zunächst eingeklappt.
6. Im Bell-Duell bleibt die gewählte Antwort lesbar. „Weiterbellen“ führt zur nächsten Runde. Eine Niederlage lässt sich wiederholen.

Der Fortschritt wird im Browser automatisch gespeichert. „Spaziergang fortsetzen“ lädt ihn beim nächsten Start. Ein unterbrochenes Duell beginnt beim erneuten Herausfordern von vorn; gelöste Rätsel bleiben erhalten. Speicherstände gelten pro Browser und Herkunft der geöffneten Datei. Ist lokales Speichern gesperrt, zeigt das Spiel „Ohne Speicher“ und bleibt spielbar.

Auf schmalen Bildschirmen ordnen sich die Verben und Porträts neu. Das Inventar kann dort gescrollt werden. Szenenobjekte und Hunde sind auch über Tab und Enter/Leertaste erreichbar.

## Geschichte und Stil

Tessa und Fufu wollen den legendären Knochen von Kassel. Der Weg führt über eine Flauschwiese, drei Prüfungen und Röchelieus Bell-Duell. Beide Hunde antworten im Finale abwechselnd. Der persönliche Humor, die Inventarkombinationen und die klassischen SCUMM-Verben bleiben erhalten.

<details><summary>Komplettlösung</summary>

- Tessas Fell mit der Wiese benutzen; anschließend die Info-Tafel ansehen.
- Tessa an Fufu schnüffeln lassen und Fufu an Tessa. Dann den fremden Hund anbellen und sein Duell gewinnen.
- Die Taube mit dem Stock oder einem Leckerli überzeugen; alternativ dreimal anbellen.
- Am Mülleimer schnüffeln und die gefundene Socke mit dem Stock kombinieren.
- Die Prüfungen können in beliebiger Reihenfolge gelöst werden. Taube und fremder Hund warten zuverlässig in der Szene.
- Röchelieu anbellen, sechs treffende Antworten geben, den Siegesdialog schließen und den Knochen nehmen.

</details>

## Prüfen und bauen

```text
npm test                # Rätsel, Duelle, Speicherstände
npm run typecheck       # TypeScript
npm run build           # Browserausgabe in dist/
npm run build:single    # vollständige HTML-Datei in dist-single/
npm run build:exe       # portable Windows-Ausgabe
```

Die Bildprüfung lässt sich mit Python und Pillow über `python scripts/audit-assets.py` wiederholen. Sie schreibt Dateimaße, Transparenz und Größen nach `docs/asset-audit.json` und einen Kontaktbogen nach `tmp/qa/`.

## Gestaltung und Nachweise

- Die neue Titelillustration wurde über Higgsfield erzeugt; Herkunft und Bearbeitung stehen in `docs/ASSET_REVIEW.md`.
- Die bestehenden Bildoriginale bleiben erhalten. Das Spiel verwendet komprimierte WebP-Fassungen der großen Szenenbilder.
- Checker-Vorschauen und unbenutzte Foto-Porträts werden nicht mitgebündelt.
- `docs/QA.md` dokumentiert Prüfungen und Grenzen.
- `DEPLOY.md` beschreibt Veröffentlichungsmöglichkeiten. Diese Überarbeitung veröffentlicht nichts automatisch.
