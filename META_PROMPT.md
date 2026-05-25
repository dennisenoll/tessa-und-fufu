# Meta-Prompt für Tessa & Fufu V2

Dieser Prompt beschreibt die zweite Iteration. Ziel: vom „Foto + Text-Overlays"
zum echten LucasArts-Adventure mit animierten Charakteren, sichtbaren Events
und voll begehbarer Walkbox.

---

## 1. Vision in einem Satz

Ein VGA-Cartoon-Adventure im Stil von *Day of the Tentacle* und *Sam & Max*,
in dem Tessa (Leonberger) und Fufu (Akita-Inu) als animierte Hund-Sprites durch
eine illustrierte Parkplatz-Szene laufen, mit allen Random-Events als sichtbare
NPCs, perspektivischer Tiefenskalierung und bebildertem Inventar.

---

## 2. Was bleibt, was geht

**Bleibt:**
- Gesamte Story, Quest-Struktur, Dialoge, Bell-Duell-Paare, Random-Event-Texte
- Engine-Logik (`resolve`, `applyResult`, `buildDuel`, `checkQuestProgress`)
- Sound-Engine (WebAudio-Chiptune)
- 9 Verben, Bell-Duell-Mechanik, Quest-Fortschritt
- Achievements, Easter Eggs, Konami-Code, HUNDAUFLEGEN

**Geht:**
- Foto-Hintergrund als Hauptbildebene → wird ersetzt durch illustrierte Szene
- Buchstaben-Glyphen (FE, BL, LK…) im Inventar → ersetzt durch gezeichnete Icons
- Statische Hunde-Foto-Thumbnails in der Szene → ersetzt durch animierte Sprites
- Random-Event-Floater-Labels → ersetzt durch echte NPC-Sprites die durchs Bild laufen
- Abkürzungen wie „Phil. Stock" → voller Name „Philosophischer Stock"
- Misaligned Hotspot-Rechtecke → neu vermessen auf der neuen Szene

---

## 3. Visueller Stil: VGA-Cartoon

Referenzen: Day of the Tentacle (1993), Sam & Max Hit the Road (1993),
Curse of Monkey Island (1997, der frühe Teil), die markant überzeichneten
Hintergründe von Peter Chan / Larry Ahern.

**Stil-Merkmale:**
- Saturierte, leicht überzeichnete Farben
- Klare schwarze Outlines an Charakteren
- Schiefe Perspektiven, „weird angles"
- Schatten als flache Flächen, kein Gradient
- Ironische Über-Detaillierung in Hintergrund-Elementen
- Charaktere mit übergroßen Köpfen / Pfoten relativ zum Körper
- Maximal 32 Farben pro Bild (DOTT-Konvention)

**Farbpalette (Hinweis-Werte):**
- Asphalt: `#6c6058` / `#4a4138`
- Wiese: `#5fa53d` / `#3d7126`
- Sandstein-Tor: `#e8c878` / `#c69152`
- Häuschen: `#f5d97e` Wände, `#3a6b3a` Fensterläden
- Himmel: `#a8d4e8` → `#e8b8d0` (Sonnenuntergang-Touch optional)
- Hervorhebungen: `#f4d57a`

---

## 4. Asset-Pipeline

| Asset                          | Quelle               | Wer                |
|--------------------------------|----------------------|--------------------|
| Hintergrundszene (Parkplatz)   | AI-generiert         | Du, mit Prompt 4.1 |
| Tessa-Sprite (5 Animations)    | SVG, prozedural      | Ich, im Code       |
| Fufu-Sprite (5 Animations)     | SVG, prozedural      | Ich, im Code       |
| 10 NPC-Sprites                 | AI-generiert (PNGs mit Transparenz) | Du, Prompts 4.2-4.11 |
| 8 Inventar-Icons               | AI-generiert         | Du, Prompts 4.12-4.19 |
| Bank, Laterne, Pfütze, Tafel etc. (overlay objects) | AI-generiert oder SVG | Du oder Ich (deine Wahl) |
| Walkbox-Maske                  | Ich definiere im Code | Ich               |

**Datei-Konvention für AI-Assets:**
- Alles in `src/assets/` ablegen
- Format: PNG mit Transparenz (RGBA), 8-bit
- Auflösung NPCs/Items: 256×256 px (für Hi-DPI)
- Hintergrund: 1920×1200 px (skaliert dann)
- Naming: `scene.png`, `npc-jogger.png`, `item-stock.png`, etc.

---

## 4.1 AI-Prompt für die Hintergrundszene

```
A LucasArts-style VGA cartoon background, in the style of Day of the Tentacle
and Sam & Max Hit the Road (1993), digitally painted by Peter Chan or Larry Ahern.

Scene: A parking lot in front of a small park entrance gate, late afternoon
soft golden light. From left to right: a green lawn with a wooden park bench
at the edge, a wrought-iron gate (closed) flanked by two ornate yellow
sandstone pillars (one with a small wooden information board attached), a
small yellow stone gatekeeper cottage with green window shutters, dark green
slate roof, and four narrow stone steps with a black iron railing going up
to the cottage door. A black metal lantern post stands beside the cottage.
A small puddle reflects the sky on the asphalt in the foreground. An empty
bike rack to the left of the cottage. A wooden sign on the lawn that says
"Hunde dürfen hier nur philosophisch bellen" in stylized handwriting.

Style: Vibrant saturated colors, 32-color palette, strong black outlines on
all objects, slightly tilted whimsical perspective, flat block shadows, no
gradients. Empty of characters (no people or animals — they will be added as
sprites). Background reads like a stage set. Hand-painted cartoon feel.

Composition: 16:10 aspect ratio (1920×1200). The gate is roughly centered
at the horizon line. The lawn occupies the left third (visible bench at
its edge), the cottage occupies the right third. The puddle is in the
foreground bottom-center-left on the asphalt. There must be clear unbroken
walkable asphalt space from the foreground all the way to the gate.

Negative: no humans, no dogs, no cats, no animals, no text overlays (the
sign text can be unreadable scribble), no UI elements, no watermarks,
not photorealistic, not 3D rendered.
```

Speichern als `src/assets/scene.png`.

---

## 4.2 NPC-Prompts (Template)

Jeder NPC bekommt 1-3 Frames (für simple Walk-Animation per CSS sprite-
toggle). Falls Aufwand zu groß: 1 Frame pro NPC reicht für eine reine
Slide-Animation übers Bild.

**Format pro NPC:**
- 256×256 PNG, transparenter Hintergrund
- Figur zentriert, Bodenkontakt unten
- Seitenprofil (Blickrichtung nach rechts), wir spiegeln per CSS für linke Richtung
- DOTT-Cartoon-Stil, schwarze Outlines, flache Schatten

### 4.2 Jogger
```
A LucasArts Day-of-the-Tentacle style cartoon jogger, side profile facing
right, mid-stride. Wears a bright red running shirt, black shorts, white
sneakers, sweatband on forehead. Slightly tilted angular face, exaggerated
calf muscles. Vibrant saturated colors, 32-color palette, strong black
outlines, flat shadow puddle under feet. Transparent background, 256x256.
No text, no UI.
```
Datei: `src/assets/npc-jogger.png`

### 4.3 Fahrradfahrer
```
A LucasArts cartoon cyclist on an old bicycle, side profile facing right.
Annoyed expression, leaning forward, ringing a bell. DOTT/Sam-&-Max style:
vibrant saturated colors, strong black outlines, flat shadows, slightly
exaggerated proportions. Transparent background, 256x256.
```
Datei: `src/assets/npc-radfahrer.png`

### 4.4 Passant (mit Kaffeebecher)
```
A LucasArts cartoon adult pedestrian, side profile facing right, holding a
takeaway coffee cup. Wears a light jacket and beanie, slightly tired
expression. DOTT/Sam-&-Max cartoon style: saturated colors, black outlines,
flat shadows, expressive cartoon face. Transparent background, 256x256.
```
Datei: `src/assets/npc-passant.png`

### 4.5 Seniorin mit Dackel (zwei separate Bilder)
```
A LucasArts cartoon elderly lady in side profile facing right, holding a
leash. Long grey coat, sensible walking shoes, kind but stern face. Same
DOTT/Sam-&-Max cartoon style, saturated colors, black outlines, flat
shadows. Transparent background, 256x256.
```
Datei: `src/assets/npc-seniorin.png`

```
A LucasArts cartoon dachshund (sausage dog) in side profile facing right,
walking proudly, with leash going up out of frame. Slight knurr-expression.
Long brown body, short legs, alert ears. DOTT/Sam-&-Max style: saturated
colors, black outlines, flat shadows. Transparent background, 256x256.
```
Datei: `src/assets/npc-dackel.png`

### 4.6 Labrador
```
A LucasArts cartoon yellow Labrador retriever in side profile facing right,
walking, with mouth slightly open looking dumb-happy. DOTT/Sam-&-Max style:
saturated colors, black outlines, flat shadows. Transparent background,
256x256.
```
Datei: `src/assets/npc-labrador.png`

### 4.7 Postbote (auf E-Roller)
```
A LucasArts cartoon postal worker on a small electric scooter, side profile
facing right. Yellow postal uniform, helmet, empty mail bag. DOTT/Sam-&-Max
style: saturated colors, black outlines, flat shadows. Transparent
background, 256x256.
```
Datei: `src/assets/npc-postbote.png`

### 4.8 Kind
```
A LucasArts cartoon small child (about 5 years old), side profile facing
right, pointing excitedly off-frame. Red rain boots, blue jumper, messy
hair. DOTT/Sam-&-Max style: saturated colors, black outlines, flat shadows,
huge expressive eyes. Transparent background, 256x256.
```
Datei: `src/assets/npc-kind.png`

### 4.9 Taube
```
A LucasArts cartoon pigeon, three-quarter view, standing with one all-knowing
beady eye visible. Slightly judgmental posture. Grey body, iridescent neck,
orange feet. DOTT/Sam-&-Max style: saturated colors, black outlines, flat
shadows. Transparent background, 256x256.
```
Datei: `src/assets/npc-taube.png`

### 4.10 Fremder Hund (Mischling)
```
A LucasArts cartoon medium-sized mixed-breed dog, side profile facing right,
posturing with raised chin (about to start a bark-off). Brown and white fur
patches, alert ears. DOTT/Sam-&-Max style: saturated colors, black outlines,
flat shadows. Transparent background, 256x256.
```
Datei: `src/assets/npc-fremderhund.png`

### 4.11 Röchelieu (heiserer Mops, Boss)
```
A LucasArts cartoon pug dog, dramatic side profile facing right, wearing a
small monocle and a tiny dust-collar around the neck. Wheezing posture,
slightly tongue out, regal but exhausted. Beige and black face, bulging
eyes. Background slightly more dramatic — small floating dust particles
around him suggesting "khrrr". DOTT/Sam-&-Max style: saturated colors,
strong black outlines, flat shadows, melodramatic vibe. Transparent
background, 256x256.
```
Datei: `src/assets/npc-roechelieu.png`

---

## 4.12 Inventar-Item-Prompts

**Format pro Item:**
- 128×128 PNG, transparenter Hintergrund
- Item zentriert, leichter „Standschatten" am Boden des Bildes
- DOTT-Cartoon-Stil, schwarze Outlines, flache Schatten, max 16 Farben

### 4.12 Tessa-Fell
```
A LucasArts DOTT-cartoon-style icon: a fluffy tuft of golden-brown
Leonberger dog fur floating like an abstract concept, with sparkle marks
around it suggesting "essence of fluff". 128x128, transparent background,
strong black outlines, flat shadows.
```
Datei: `src/assets/item-tessa-fell.png`

### 4.13 Fufu-Blick
```
A LucasArts DOTT-cartoon-style icon: a single intense judgmental eye
floating in space, representing "the Fufu gaze". Slightly aristocratic
narrowed shape, single eyebrow raised. 128x128, transparent background,
strong black outlines, flat shadows.
```
Datei: `src/assets/item-fufu-blick.png`

### 4.14 Leckerli
```
A LucasArts DOTT-cartoon-style icon: a single dog treat / biscuit, beige
brown color, bone-shaped, with a small bite mark. 128x128, transparent
background, strong black outlines, flat shadows.
```
Datei: `src/assets/item-leckerli.png`

### 4.15 Kotbeutel
```
A LucasArts DOTT-cartoon-style icon: a small empty green plastic dog-waste
bag, slightly crumpled, dangling. 128x128, transparent background, strong
black outlines, flat shadows.
```
Datei: `src/assets/item-kotbeutel.png`

### 4.16 Philosophischer Stock
```
A LucasArts DOTT-cartoon-style icon: an old wooden stick with a small leaf
sprout at one end and a slight philosophical aura (subtle thought bubbles).
Diagonal composition. 128x128, transparent background, strong black
outlines, flat shadows.
```
Datei: `src/assets/item-stock.png`

### 4.17 Mysteriöse Socke
```
A LucasArts DOTT-cartoon-style icon: a single lonely lost sock, blue-purple
with darker stripes, slightly worn, with a small question mark floating
above it. 128x128, transparent background, strong black outlines, flat
shadows.
```
Datei: `src/assets/item-socke.png`

### 4.18 Kaffeebecher
```
A LucasArts DOTT-cartoon-style icon: a takeaway coffee cup with white lid,
brown sleeve, slight steam rising. Cup slightly tilted. 128x128, transparent
background, strong black outlines, flat shadows.
```
Datei: `src/assets/item-becher.png`

### 4.19 Mopsorden der feuchten Aussprache
```
A LucasArts DOTT-cartoon-style icon: an ornate gold medal on a red ribbon,
with a small pug face engraved in the center, slightly wet drool drop on
the bottom edge. 128x128, transparent background, strong black outlines,
flat shadows.
```
Datei: `src/assets/item-mopsorden.png`

### 4.20 Stock-Socken-Hybrid (gecraftet)
```
A LucasArts DOTT-cartoon-style icon: a wooden stick with a single lonely
sock impaled on one end, looking absurd and confused. 128x128, transparent
background, strong black outlines, flat shadows.
```
Datei: `src/assets/item-hybrid.png`

---

## 5. Tessa & Fufu — Sprite-Specs (von mir prozedural in SVG)

Da du den Mix gewählt hast, zeichne ich beide Hunde-Charaktere prozedural
als animierte SVG-Sprites im DOTT-Stil basierend auf den Original-Fotos.

**Tessa (Leonberger):**
- Farbgebung: warm braun-gold, schwarze Schnauze, weiße Brust-Bläss
- Großer plüschiger Körper, langes Fell-Outline
- Gemütlicher, breitbeiniger Gang
- Idle: tiefes Atmen, gelegentliches Schwanzwedeln (langsam)

**Fufu (Akita-Inu-Mischling):**
- Farbgebung: beige-creme + weiß, dunklere Maske
- Schlankerer Körper, aufgerichtete Spitzohren, eingerollter Schwanz
- Aufrechter, würdevoller Gang
- Idle: aufmerksames Schauen, gelegentliches Ohrenzucken

**Animationszustände (beide):**

| State    | Frames | Beschreibung                                    |
|----------|--------|-------------------------------------------------|
| idle     | 2-4    | Stehen + atmen / Schwanzwedeln / Ohrenzucken    |
| walk-r   | 4-6    | Lauf-Zyklus nach rechts                          |
| walk-l   | 4-6    | Lauf-Zyklus nach links (gespiegelt von walk-r)   |
| walk-up  | 4-6    | Lauf-Zyklus von Kamera weg (Hinteransicht)       |
| walk-down| 4-6    | Lauf-Zyklus zur Kamera hin                       |
| bark     | 2      | Maul auf / zu, Brust raus                        |

Spezial-Posen (Maj. Blicken, Urteilen) bekommen nur eine Sprechblase oben
am Sprite, kein eigener Animations-State (sparen Aufwand).

**Sprite-Tech:** ich render die SVG-Frames als React-Komponenten mit CSS-
Animations (`@keyframes` durch die Frames), nicht als Bitmap-Sprite-Sheet.
Vorteil: skaliert beliebig, frame-perfect, kein Pre-rendering nötig.

---

## 6. Walkbox & Tiefen-Skalierung

**Walkbox:** Polygon im Code, das beschreibt wo Hunde stehen/laufen dürfen.
Ungefähr: Asphalt-Bereich + Wiese, exklusive Bank, Mülleimer, Tor, Häuschen.

**Tiefen-Skalierung:** Zwei Referenzpunkte:
- Vorne (y ≈ 95% des Bildes): Sprite-Größe 1.0× (100%)
- Hinten am Tor (y ≈ 35%): Sprite-Größe 0.4× (40%)

Linear interpoliert zwischen den beiden Y-Positionen.

**Pathfinding:** simpel — A* auf einem 32×20 Grid über der Walkbox. Klick
außerhalb der Walkbox → Hund läuft zur nächsten gültigen Position innerhalb.

**Walk-Mechanik:**
- Klick auf Hotspot → aktiver Hund läuft zum Hotspot (Ziel-Y oberhalb des
  Hotspots, sodass der Hund „davorsteht")
- Während des Laufens: walk-Sprite, richtungs-aware
- Bei Ankunft: idle-Sprite, dann Aktion (Bellen, Schauen etc.)
- Geschwindigkeit: ca. 120 px/s × Skalierungs-Faktor

---

## 7. Random-Event-Animation-System

Jeder NPC bekommt:
- Spawn-Punkt (außerhalb des Bildes)
- Exit-Punkt (am anderen Bildrand)
- Lauf-Geschwindigkeit
- Walk-Cycle (Bild-Toggle alle 200ms oder Bouncing-Animation)
- Optional: Pause-Position (z.B. Passant bleibt stehen, lässt Becher fallen)

**Beispiele:**
- Jogger: spawn rechts, exit links, durchlaufend, 4 Sekunden
- Radfahrer: spawn rechts, exit links, schneller, klingelt mittig
- Passant: spawn links, läuft bis Mitte, lässt Kaffeebecher fallen, bleibt stehen, kann angeklickt werden
- Seniorin + Dackel: gemeinsam von rechts, Dackel zieht vor, knurrt im Vorbeigehen
- Labrador: trottet quer durchs Bild, schnüffelt zwischendurch
- Postbote: fährt diagonal durchs Bild
- Kind: hüpft am Rand, ruft Tessa „LÖWE!"
- Taube: hopst zur Mitte des Wegs, blockiert
- Fremder Hund: kommt aus dem Tor, postiert sich
- Röchelieu: dramatischer Auftritt durch das Tor (Tor öffnet sich kurz)

Jedes NPC-Element hat eine Sprechblase die bei Klick oder im richtigen
Moment erscheint mit der Erzähler-Zeile.

---

## 8. Inventar-Visualisierung

**Layout:** 4×2 Grid (8 Slots), wie gehabt.

**Pro Slot:**
- 64×64 Item-Icon-Thumbnail (vom AI-generierten PNG)
- Voller Item-Name darunter (1-2 Zeilen, ohne Abkürzung)
- Hover: heller Border + leichter Pop-out, Tooltip mit Beschreibung
- Selected (für Use/Combine): goldener Glow + Pulse-Animation

Buchstaben-Glyphen (FE, BL, LK, KB, ST, SO, BE, MO, HY) entfallen komplett.
Falls ein Icon-PNG fehlt: SVG-Platzhalter mit dem ersten Buchstaben des
Items.

---

## 9. Hotspot-Remap

Wenn die neue Szene da ist:
1. Ich lese das Bild ein und überlege die Bounding-Boxen anhand der
   sichtbaren Objekte neu (oder ich baue einen Dev-Mode, in dem du auf
   dem Bild die Hotspots aufziehen kannst — siehe unten).
2. Alle 12 Hotspot-Rechtecke werden so kalibriert, dass sie wirklich
   über den entsprechenden Bildelementen liegen.

**Optional: Hotspot-Editor.** Drei zusätzliche Tastenkombinationen im
Dev-Mode:
- `Strg+H`: Hotspot-Outlines dauerhaft sichtbar
- `Strg+E`: Edit-Modus, Drag-Rechtecke neu zeichnen
- `Strg+S`: Aktuelle Koordinaten als TypeScript ins gameData.ts kopieren

Macht das Re-Kalibrieren beim Wechsel der Szene trivial.

---

## 10. Wetter / Atmosphäre

Subtile Hintergrund-Animationen die das Bild lebendig machen:
- **Wind in Bäumen:** sanftes CSS-Transform-Skew an den Baumkronen, 3s-Loop
- **Lichtänderung:** alle 60s langsam zwischen warm/kühl wechselnd (CSS-Filter)
- **Vogelschwarm:** alle 90-120s zieht ein kleiner Vogelschwarm als
  SVG-Punkte-Animation über den Himmel
- **Pfütze-Reflexion:** sanftes Wellenmuster (CSS-Keyframes)
- **Laterne:** dezentes Flackern wenn die Lichtphase „abendlich" ist
- **Schornstein-Rauch:** falls in der Szene generiert (kleiner Hauch über
  dem Häuschen, SVG-Animation)

Alles via CSS oder SVG, kein Asset-Aufwand.

---

## 11. Code-Architektur-Änderungen

**Neue Module:**
```
src/
  walkbox.ts          Polygon-Definition + Pathfinding + Y-Skalierung
  sprite/
    TessaSprite.tsx   SVG-Hund mit allen Animations-States
    FufuSprite.tsx    SVG-Hund
    NPCSprite.tsx     Generic NPC-Wrapper für PNG-Sprites + Walk-Pfad
    ItemIcon.tsx      Generic Item-Icon-Wrapper für PNG + Fallback
  scene/
    SceneBackground.tsx   AI-generierte Szene als Layer
    SceneObjects.tsx      Atmosphäre-Layer (Wind, Vögel, Pfütze-Reflex)
    HotspotLayer.tsx      Hotspot-Rechtecke + optional Dev-Edit-Mode
    NPCLayer.tsx          Render aller aktiven NPCs mit Walk-Pfaden
    DogLayer.tsx          Tessa + Fufu mit Walk + Pathfinding
  hooks/
    useWalk.ts        Hook für Dog-Walk-to-Target
    useNPCSpawn.ts    Hook für Random-Event-NPC-Lifecycle
```

**Engine-Anpassungen:**
- `executeAction` wartet auf Dog-Walk-Completion (Promise) bevor Aktion ausgeführt wird
- `PendingAction` bekommt `targetPosition: {x, y}` für Walk-Ziel
- `resolveBark` wird gleich, aber während Walk wird Animation `walk`, dann `bark`

**State-Änderungen in GameState:**
```ts
interface DogState {
  position: { x: number; y: number };  // % der Szene
  direction: 'left' | 'right' | 'up' | 'down';
  animState: 'idle' | 'walk' | 'bark';
  walkPath: { x: number; y: number }[] | null;
  walkTarget: PendingAction | null;
}

interface GameState {
  // ... bestehend
  tessa: DogState;
  fufu: DogState;
}
```

---

## 12. Iterations-Plan (was passiert nach deinem GO)

1. **Phase 1 — Engine-Vorbereitung** (ohne Assets)
   - Walkbox + Pathfinding implementieren
   - DogSprite-Komponenten in SVG zeichnen (Tessa + Fufu, alle States)
   - executeAction um Walk-Wait erweitern
   - Hotspot-Editor-Modus für späteren Remap
   - Inventory-Layout mit Placeholder-Icons (falls PNGs fehlen)

2. **Phase 2 — Du generierst Assets** (parallel zu meiner Phase 1)
   - Hintergrundszene via Prompt 4.1 → `src/assets/scene.png`
   - 10 NPC-PNGs via Prompts 4.2-4.11 → `src/assets/npc-*.png`
   - 8 Item-Icons via Prompts 4.12-4.19 → `src/assets/item-*.png`

3. **Phase 3 — Integration**
   - Neue Szene einbinden, Hotspots remappen
   - NPC-Sprites einbinden, Walk-Pfade definieren
   - Item-Icons einbinden, Buchstaben entfernen
   - Atmosphäre-Animationen aktivieren

4. **Phase 4 — Polish**
   - Schatten unter Sprites tiefen-skaliert
   - Sprechblasen für NPC-Interaktionen
   - Tessa/Fufu Idle-Animationen verfeinern
   - Mobile-Optimierung (Touch-Targets vergrößern)

5. **Phase 5 — Neuer Build & Deploy**
   - Single-HTML neu bauen (vermutlich ~3-5 MB durch Bilder)
   - Tunnel neu starten / GitHub-Pages-Push

---

## 13. Was ich von dir brauche um zu starten

Minimum: **dein GO** zu diesem Template. Ich starte dann Phase 1 (Engine-
Vorbereitung mit prozeduralen SVG-Hunden + Walkbox + Hotspot-Editor) und
lege die SVG-Sprites schon mal an. Du kannst parallel die AI-Bilder
generieren und in `src/assets/` ablegen.

Bonus für ein noch schöneres Ergebnis:
- Falls du eine spezifische Färbung für Tessa/Fufu im Cartoon-Stil willst,
  sag's mir (sonst nehme ich Leonberger gold-braun / Akita beige-weiß)
- Falls du ein bestimmtes AI-Tool nutzt (Midjourney/DALL-E/Sora) und einen
  Style-Anker schon hast, schick ihn

---

## 14. Was wir NICHT verlieren

- Tessas Voice (warm, großherzig, leicht majestätisch)
- Fufus Voice (trocken, aristokratisch, knapp)
- Erzähler-Voice (ironisch-liebevoll)
- Alle 24 Bell-Duell-Paare (12 einfach, 8 gereimt, 4 Boss)
- Quest-Struktur mit 4 Sub-Steps (Passant-Dialog, Taube ablenken, Bell-Duell, Socke+Stock)
- Röchelieu als Boss, Mopsorden, Knochen-Finale
- Konami-Code, HUNDAUFLEGEN, Bergvogelfedern-Easter-Egg
- WebAudio-Chiptune-Loop
- Bell-Duell-Mechanik mit Würde-Orbs

---

## 15. ChatGPT-Schärfungen (verbindlich für V2)

Diese Punkte stammen aus einem Cross-AI-Review und ersetzen / präzisieren
frühere Sektionen, wo sich Konflikte ergeben.

### 15.1 Keine Text-Behauptung darf als Event gelten

Wenn ein Random Event sagt „Seniorin mit Dackel kommt vorbei", müssen
beide tatsächlich als sichtbare Sprites mit Spawnpunkt, Laufpfad,
Tiefenskalierung, Z-Index, Sprechblase und Interaktions-Hitbox
erscheinen. Gilt analog für **alle** 10 NPCs.

### 15.2 NPC-Animation: mindestens 2-4 Frames

Ein einzelnes statisches PNG, das durchs Bild gleitet, ist nur Fallback,
nicht Zielqualität. Zielqualität:
- Hunde-NPCs: walk-Cycle (2-4 Frames) + bark/knurr-Pose
- Radfahrer: Fahrbewegung + Klingelpose
- Passant: walk + idle + cup-drop-Pose
- Taube: hop + idle
- Röchelieu: wheeze + bark + boss-entrance

Bei Asset-Knappheit fällt der NPC zurück auf 1-Frame-Slide, das ist aber
visuell gekennzeichnet.

### 15.3 Tessa & Fufu permanent sichtbar

Beide Hunde sind permanent als Spielfiguren in der Szene, nicht nur als
Portrait-Thumbnail in der UI. Der aktive Hund reagiert auf Klicks und
läuft zum Ziel. Der inaktive Hund bleibt sichtbar an seiner letzten
Position (oder folgt mit Versatz, später konfigurierbar). Beide haben
Idle, Walk in 4 Richtungen und Bark.

### 15.4 Erweiterbare Level-Engine, nicht einmalige Szene

Statt die Parkplatz-Szene direkt in React-Komponenten zu hardcoden:

```
src/levels/
  parkplatz/
    level.ts        Re-Export aller Definitionen
    assets.ts       Asset-Manifest pro Szene
    hotspots.ts     12 Hotspots als HotspotDefinition[]
    events.ts       10 NPC-Events als NPCEventDefinition[]
    quest.ts        Quest-Steps für diese Szene
    occluders.ts    Vordergrund-Maskenpunkte
    walkbox.ts      Polygon + Tiefenskalierungs-Anker
```

Schema in `src/types.ts`:

```ts
interface SceneDefinition {
  id: string;
  title: string;
  assets: SceneAssets;
  size: { width: number; height: number; aspect: string };
  walkboxes: Polygon[];
  blockedAreas: Polygon[];
  occluders: OccluderDefinition[];
  depth: { nearY: number; farY: number; nearScale: number; farScale: number };
  dogStartPositions: Record<'tessa' | 'fufu', Point>;
  hotspots: HotspotDefinition[];
  props: PropDefinition[];
  npcEvents: NPCEventDefinition[];
  exits: SceneExitDefinition[];
  musicTheme: string;
  questHooks: QuestHookDefinition[];
}
```

### 15.5 Koordinaten in Prozent, nicht in Pixeln

Hotspots, Walkboxen, Spawnpunkte, Exitpunkte, Anker — alles als Prozent
relativ zur Szenengröße. Macht Hintergrund-Austausch trivial. Skalierung
und Renderung übersetzen erst beim Rendern in Pixel.

### 15.6 AssetManifest mit Validierung

`src/scene/AssetManifest.ts` führt eine vollständige Liste erwarteter
Assets pro Szene. Beim App-Start prüft sie, was fehlt, und gibt im Dev-
Modus eine klare Liste aus (Console + Overlay). Fehlende Assets bekommen
Fallbacks (z.B. SVG-Platzhalter), aber der Dev-Modus zeigt klar an: „4
Assets fehlen, läuft im Fallback-Modus".

### 15.7 Occlusion / Foreground-Layer

Hunde und NPCs müssen hinter Vordergrundobjekten teilweise verschwinden
können (Pfeiler, Bank, Torflügel, Treppengeländer). Zwei Mechanismen
kombiniert:

- **Baseline-Y-Sortierung:** Sprites mit niedrigerem Bottom-Y werden
  unter Sprites mit höherem Bottom-Y gerendert (sortierter
  Render-Pass)
- **Foreground-Mask:** `scene-foreground-occlusion.png` als transparente
  Vordergrund-Maske über allen Sprites. Maske bedeckt z.B. den vorderen
  Teil der Bank, die Pfeiler-Vorderseiten, das Treppengeländer.

### 15.8 Tor als veränderbares Objekt

Röchelieus Auftritt erfordert ein animierbares Tor. Zwei Optionen:
- **Variante A:** `gate-left.png` + `gate-right.png` als separate
  Sprites mit Open-Animation (Rotate-Transform)
- **Variante B:** Zwei Hintergrund-Versionen: `scene-bg-gate-closed.png`
  und `scene-bg-gate-open.png`, Crossfade im richtigen Moment

Default-Empfehlung: Variante A, weil pixelgenaue Ausrichtung der zwei
Torflügel über Transform sauberer ist als Bild-Crossfade.

### 15.9 Ergänzte Assets

Über die in §4.1-4.20 genannten Assets hinaus brauchen wir:

- `item-knochen.png` (für eventuellen Inventar-State vor Game-End)
- `prop-knochen.png` (256×256, RGBA, glitzernd, auf Wiese sichtbar)
- `prop-kaffeebecher-dropped.png` (umgekippter Becher auf Asphalt)
- `prop-mysterioese-socke.png` (am Mülleimer-Fuß sichtbar bevor genommen)
- `fx-flauschwiese.png` ODER CSS/SVG-Flausch-Overlay (Wiese nach Fell-Kombi)
- `fx-puddle-reflection.png` (Pfützen-Wellen-Animation)
- `scene-foreground-occlusion.png` (siehe §15.7)
- **optional:** `gate-left.png`, `gate-right.png` (siehe §15.8)
- **optional:** `scene-bg-night.png` für späte Tagesphase

### 15.10 Inventar ohne Abkürzungen

Vollständige Namen, immer:
- „Philosophischer Stock" statt „Phil. Stock"
- „Mopsorden der feuchten Aussprache" statt „Mopsorden"
- „Kotbeutel (halb vergessen)" statt „Kotbeutel"
- „Stock-Socken-Hybrid" statt „Stock-Socke-Hybrid"

Keine 2-Buchstaben-Glyphen (FE, BL, …) mehr in den Slots. Stattdessen
echtes Item-Icon-PNG, mit SVG-Buchstaben-Fallback nur falls PNG fehlt.

### 15.11 Hotspot-/Walkbox-Editor als Pflichtfeature

Nicht optional, sondern eingebaut:
- **Strg+H:** Hotspots-Outlines dauerhaft sichtbar
- **Strg+W:** Walkbox-Polygon sichtbar
- **Strg+O:** Occluder-Polygone sichtbar
- **Strg+E:** Edit-Modus: Drag/Resize von Hotspots, Walkbox, Occluders
- **Strg+S:** Aktuelle Koordinaten als JSON/TypeScript in Clipboard

Macht das Neukalibrieren bei jedem Szenen-Wechsel trivial.

### 15.12 Strikte Phase-1-Grenze

Phase 1 endet mit einem nachweisbaren Zwischenstand:
- LevelDefinition-Schema in types.ts
- `parkplatz/`-Level mit aktuellem Inhalt aus gameData.ts
- Walkbox + Tiefenskalierung funktional
- Tessa/Fufu als SVG-Platzhalter sichtbar und laufend
- NPC/Event-System mit SVG-Platzhalter-Sprites
- Hotspot-/Walkbox-Editor
- AssetManifest mit Console-Output
- Inventar mit Vollnamen + Item-Icon-Komponente (PNG mit SVG-Fallback)

Dann **STOPP**, Statusbericht an User mit Screenshot/Tunnel-URL.
Erst danach Phase 2 (echte Assets) und 3 (Integration).

### 15.13 GameState global, SceneRuntimeState pro Szene

Trennen, damit Level 2 später nicht ein Spaghetti-Anbau wird:

- **Global:** Inventory, Achievements, globale Questflags, Active Dog,
  Bell-Duels-Won-Counter, Audio-State
- **Pro Szene** (namespaced, z.B. `parkplatz.taubeAbgelenkt`):
  Hotspot-Zustände, NPC-Spawns, lokale Props, gelöste Szenen-Events

### 15.14 AI-Bildprompts: operationale Stilbeschreibung

Statt „painted by Peter Chan" lieber operationalisierte Merkmale:
„90s VGA hand-painted cartoon adventure background, exaggerated tilted
perspective, saturated 32-color palette, strong black outlines on all
objects, flat block shadows (no gradients), whimsical over-detailed
props". Die Künstler-Namen funktionieren bei Midjourney manchmal, sind
aber nicht reproduzierbar und können bei DALL-E zu Output-Verweigerung
führen. Die Prompts in §4.1-4.20 sollten entsprechend angepasst werden
bevor du sie verwendest.

### 15.15 Sprite-Identität für Tessa und Fufu

Prozedurale SVG-Hunde sind Phase-1-tauglich als Bewegungs-Platzhalter,
aber für Identität (sodass Tessa nach Leonberger und Fufu nach Akita
aussieht) reicht das nicht. Optionen für Phase 4 (Polish):

- **Option A:** Du lieferst Referenzbilder aus 3 Perspektiven (Seite,
  Front, von hinten) je Hund, ich übersetze in detailliertere SVG
- **Option B:** Du generierst ein KI-Sprite-Sheet je Hund (vier
  Richtungen × idle + walk + bark) basierend auf dem Foto
- **Option C:** Wir akzeptieren die prozedurale SVG-Variante als
  „stilisiert genug" für das Spielgefühl und bleiben dabei

Default ist C (für Speed), Upgrade auf B optional wenn die SVG-Hunde
visuell nicht überzeugen.
