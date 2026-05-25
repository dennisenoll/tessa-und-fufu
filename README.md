# Tessa & Fufu: Benutze Fell mit Wiese

Ein liebevolles Point-and-Click-Adventure im Geist der 90er SCUMM-Klassiker.
Spielort: ein Parkplatz mit Tor zur Parkanlage. Zwei Hunde. Eine Wiese.
Eine Frage: warum ist sie heute so flauschig?

## Starten

```bash
npm install
npm run dev
```

Öffnet automatisch `http://localhost:5173`. Browserempfehlung: Chrome oder Edge.

Build und Preview (optional):

```bash
npm run build
npm run preview
```

## Steuerung

- **Verb anklicken** (z.B. *Benutze*), dann **Objekt anklicken** (Szene oder Inventar).
- Für **Benutze** und **Kombiniere**: erst Verb, dann erstes Objekt, dann zweites Objekt.
- **Ohne Verb**: Klick auf einen Hotspot löst *Schau an* aus.
- **Hundewechsel**: Portrait unten anklicken. *Majestätisch Blicken* nur mit Tessa, *Urteilen* nur mit Fufu.
- **Musik/Vollbild**: Buttons unten rechts.

## Inhalt

- 12 Hotspots im Parkplatz-Bild (Wiese, Tor, Pfütze, Mülleimer, Schild, …).
- 8 Inventarstücke (5 Start + 3 unterwegs).
- 24 Bell-Duell-Paare (12 einfach, 8 gereimt, 4 Boss gegen Röchelieu).
- 22 Kombi-Lines plus 15 Standard-Antworten für Unsinns-Kombis.
- 10 Random Events (Jogger, Passant, Taube, Dackel, Wind, Postbote, …).
- 11 Errungenschaften inkl. Konami-Code, geheime Tastatursequenz und Bergvogelfedern-Easter-Egg.
- Komplett prozedural erzeugte Chiptune-Musik (kein Audio-Asset nötig).

## Quest-Übersicht

1. Tessa-Fell mit Wiese benutzen → Flauschwiese.
2. Passant kommt vorbei, verliert Kaffeebecher.
3. Becher mit Pfütze benutzen → Silhouette eines Knochens erscheint in der Reflexion.
4. Vier Knochen-Suche-Schritte: mit Passant reden, Taube ablenken, ein Bell-Duell gewinnen, Socke + Stock kombinieren.
5. Röchelieu humpelt durchs Tor → Boss-Bell-Duell.
6. Sieg → Mopsorden + Knochen erscheint glitzernd auf der Wiese.
7. Knochen nehmen → Abspann mit Statistik.

## Assets ersetzen

Drei Bilder unter `public/assets/`:

| Datei            | Inhalt                                              |
|------------------|-----------------------------------------------------|
| `scene.jpg`      | Parkplatz mit gelbem Sandstein-Tor & gelbem Häuschen|
| `tessa.jpg`      | Tessa (Leonberger, groß, plüschig)                  |
| `fufu.jpg`       | Fufu (Akita-Inu-Mischling)                          |

Alle drei sind optional. Wenn die Dateien fehlen, schaltet die Engine auf einen
CSS-Pixel-Fallback um (gradientes Hintergrundszenario + Buchstaben-Portraits).
Die Bilder werden mit `image-rendering: pixelated` und einem Kontrast/Sättigungs-
Filter dargestellt, sodass sie nach 16-Farben-Anmutung aussehen, nicht roh.

## Struktur

```
package.json
vite.config.ts
tsconfig.json
index.html
public/assets/{scene,tessa,fufu}.jpg
src/
  main.tsx
  App.tsx
  styles.css
  audio.ts        WebAudio-Chiptune (4-Spuren-Loop, Outro, Röchel-Modus, SFX)
  engine.ts       resolve(action, state), Bell-Duell, Quest-Check, applyResult
  gameData.ts     Hotspots, Items, 24 Bell-Duelle, Kombis, Random Events
  types.ts        GameState, Hotspot, ComboDef, BellDuelPair, …
  components/
    Scene.tsx
    VerbBar.tsx
    Inventory.tsx
    DialogBox.tsx
    BellDuel.tsx
    NarratorLine.tsx
    Toast.tsx
    EndCredits.tsx
    Portraits.tsx
```

## Easter Eggs

- Schnüffle 3-mal an der Pfütze.
- Bellen am Fahrradständer.
- Tessa-Fell 3-mal mit Wiese.
- Fufu-Blick mit Mülleimer.
- 10 sinnlose Kombinationen.
- Konami-Code: ↑ ↑ ↓ ↓ ← → ← → B A.
- Tippe „HUNDAUFLEGEN“ irgendwo.
- Nach 5 Minuten Spielzeit erscheint kurz „Bergvogelfedern“.

Viel Wuff.
