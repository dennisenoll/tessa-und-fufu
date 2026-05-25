# Hinweis für Claude Code: Maße der Szene und Occlusion-Maske

## Kurzfassung

Für das aktuelle V2-Asset-Set wurden folgende Dateien erzeugt:

```text
src/assets/scene-bg.png
src/assets/scene-foreground-occlusion.png
```

Beide Dateien haben **exakt dieselben Pixelmaße**:

```text
1672 × 941 px
Aspect Ratio: ca. 16:9
```

Zusätzlich gibt es eine reine Prüfansicht:

```text
scene-foreground-occlusion-checker.png
```

Diese Checker-Datei ist **nicht für das Spiel gedacht**, sondern nur zur visuellen Kontrolle der Transparenz und Freistellung.

---

## Warum nicht 1920×1080 oder 1920×1200?

Der Prompt verlangte zuletzt explizit **16:9**. Das generierte Hintergrundbild wurde vom Bildgenerator jedoch nicht als 1920×1080 ausgegeben, sondern als:

```text
1672 × 941 px
```

Das entspricht nahezu exakt 16:9:

```text
1672 / 941 ≈ 1.7768
16 / 9 ≈ 1.7778
```

Für eine Occlusion-Maske ist nicht die nominale Wunschauflösung entscheidend, sondern **pixelgenaue Deckungsgleichheit mit dem Hintergrundbild**. Deshalb wurde `scene-foreground-occlusion.png` absichtlich in exakt denselben Maßen erzeugt wie `scene-bg.png`.

Eine nachträgliche Skalierung nur der Maske auf 1920×1080 oder 1920×1200 würde die Maske gegen den Hintergrund verschieben oder weichzeichnen. Bei Alpha-Overlays ist das besonders problematisch, weil schon kleine Abweichungen an Pfeilern, Geländer, Torstäben oder Bankkanten sichtbar werden.

---

## Konsequenz für die Implementierung

Bitte im Code beide Bilder immer als zusammengehöriges Paar behandeln:

```text
scene-bg.png                         1672×941
scene-foreground-occlusion.png       1672×941
```

Beide Layer müssen identisch positioniert und skaliert werden:

```css
.scene-bg,
.scene-foreground-occlusion {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain; /* oder cover, aber für beide identisch */
}

.scene-foreground-occlusion {
  pointer-events: none;
  z-index: <above-dogs-and-npcs>;
}
```

Wichtig: Wenn `object-fit: cover` verwendet wird, dann muss es für Hintergrund und Occlusion-Layer exakt gleich angewendet werden. Unterschiedliche `object-fit`, unterschiedliche Containergrößen oder unterschiedliche Transform-Ursprünge führen sofort zu sichtbarer Fehlregistrierung.

---

## Empfehlung für AssetManifest / SceneDefinition

Falls im Manifest ein `naturalSize`- oder `sourceSize`-Feld vorgesehen ist, bitte diese Werte eintragen:

```ts
scene: {
  id: 'scene-bg',
  path: '/src/assets/scene-bg.png',
  naturalSize: { width: 1672, height: 941 },
  aspectRatio: 1672 / 941,
}

foregroundOcclusion: {
  id: 'scene-foreground-occlusion',
  path: '/src/assets/scene-foreground-occlusion.png',
  naturalSize: { width: 1672, height: 941 },
  optional: true,
}
```

Die Hotspots, Walkboxen, Spawnpunkte, Interaktionspunkte und Occluder-Polygone sollten weiterhin normalisiert in Prozent bzw. 0..100-Szenenkoordinaten gespeichert werden. Dadurch bleibt das Level auch dann stabil, wenn die Szene später doch auf 1920×1080 neu exportiert wird.

---

## Rolle der Occlusion-Maske

`scene-foreground-occlusion.png` enthält transparente Pixel außerhalb der Vordergrundobjekte. Sichtbar sind vor allem Bereiche, die Figuren optisch verdecken können, zum Beispiel:

- Vorderkanten der Sandsteinpfeiler
- Teile der unteren Torstäbe
- Bankkante
- Treppengeländer
- Laterne
- Fahrradständer
- Mülleimer
- kleines Schild links

Diese Maske ist als **visuelles Polish-Overlay** gedacht. Die von dir geplanten polygonbasierten Occluder bleiben weiterhin die robustere Primärlösung. Die PNG-Maske kann zusätzlich genutzt werden, um kleine Vordergrunddetails glaubwürdiger über Hunde und NPCs zu legen.

---

## Checker-Datei

Die Datei

```text
scene-foreground-occlusion-checker.png
```

ist eine Prüfansicht der Maske auf einem Kontrollhintergrund. Sie dient nur dazu, schnell zu sehen, welche Bereiche opak bzw. halbtransparent sind.

Bitte diese Datei **nicht** als Spielasset importieren. Sie kann außerhalb von `src/assets/` bleiben, z. B. in:

```text
docs/asset-checks/scene-foreground-occlusion-checker.png
```

oder einfach lokal als Kontrollbild aufbewahrt werden.

---

## Wenn du später auf 1920×1080 normalisieren willst

Das ist möglich, aber dann bitte **beide Dateien gemeinsam** skalieren:

```text
scene-bg.png
scene-foreground-occlusion.png
```

Beide müssen nach der Skalierung wieder exakt dieselben Maße haben. Außerdem sollte anschließend kurz geprüft werden, ob die Maske an Pfeilern, Geländer, Tor und Bank noch deckungsgleich sitzt.

Für das aktuelle Spaßprojekt ist die natürliche Größe von **1672×941 px** ausreichend und technisch sauberer als ein unnötiger Rescale.
