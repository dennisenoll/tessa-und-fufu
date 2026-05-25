# Asset-Prompts — Tessa & Fufu V2, Level 1 (Parkplatz)

Diese Datei ist deine **Arbeitsliste** für die KI-Bildgenerierung. Jeder Prompt
ist **copy-paste-tauglich**: du kannst ihn direkt in ChatGPT Image-Gen,
Midjourney, DALL-E 3, Sora, Imagen oder Stable Diffusion werfen. Der Stil-
Block und die Constraints sind in jeden Prompt eingebaut — kein Anhängen mehr
nötig.

Speichere alle Dateien direkt unter `src/assets/`. Die Dateinamen sind
verbindlich — der Code wird sie genau so importieren.

---

## Empfohlene Reihenfolge — "sichtbare Handlung statt Produktionsfetisch"

**Priorität A (Minimal-Set, ~8 Assets) — alles andere ist optional:**

1. `scene-bg.png` (zentraler Stilanker — wenn der nicht sitzt, lohnt der Rest nicht)
2. `npc-passant.png`
3. `npc-seniorin.png`
4. `npc-dackel.png`
5. `npc-taube.png`
6. `npc-roechelieu.png` (Boss)
7. `prop-knochen.png`
8. `prop-kaffeebecher-dropped.png`

Optional Bonus: `fx-flauschwiese.png`.

**Priorität B (kann komplett entfallen):** Alle Inventar-Item-Icons (SVG-
Fallback reicht), Tessa/Fufu PNG-Sprites (prozedurale SVG bleibt), die
übrigen 5 NPCs (Jogger, Radfahrer, Labrador, Postbote, Kind, Fremder
Hund — laufen als Label-Sprites), Occlusion-Maske (Polygon reicht),
Torflügel (statisches Tor reicht), Sprite-Sheets.

---

## Zentrale Commitments — was JEDEN Prompt durchzieht

Diese Liste ist die unverhandelbare Basis für alle Assets. Sie ist bereits
in jeden Einzelprompt eingebaut, hier nur zur Übersicht damit du den
Stilanker auf einen Blick im Kopf hast:

**Stilistisch:**
- 90s VGA hand-painted cartoon adventure game art (Day of the Tentacle,
  Sam & Max Hit the Road)
- Vibrant saturated colors, limited 32-color palette
- Strong solid black outlines on all edges
- Flat block shadows with hard edges — keine Gradients, keine weichen Schatten
- Bold cel-shading, slightly tilted whimsical perspective
- Slightly oversized cartoon head and limbs
- Match the visual style of `scene-bg.png` (golden-hour warm light,
  cottage greens/yellows, asphalt greys)

**Technisch:**
- Transparent background (alpha channel), no scenery, no ground line,
  no trees, no sky in character/object sprites
- Bottom of figure/object touches the bottom canvas edge (ground anchor)
- **Figur füllt 80-90% der Canvas-Höhe** — kein transparenter Padding
  rundherum, sonst wirkt der NPC im Spiel deutlich zu klein
- No text, no UI elements, no watermarks, no logos, no signatures
- Strict side profile facing right for all character NPCs (we mirror in code
  for left-walking); pigeon is allowed three-quarter for the eye

**Negative-Liste (immer mitgeben):**
> no photorealism, no 3D render, no soft shadows, no gradients, no readable
> text or signage letters, no UI elements, no watermarks, no logos, no
> signatures, no background scenery.

---

## TIER 1 — Pflicht (Spiel sieht ohne diese kaputt aus)

### 1. `scene-bg.png` — Hintergrundszene

**Spec:** 1920×1080 px, PNG (kein Alpha nötig), Aspect 16:9

```
**Output:** 1920×1080 px PNG, full background scene, no transparency needed.

**Style:** 90s VGA hand-painted cartoon adventure game art in the spirit of
Day of the Tentacle and Sam & Max Hit the Road. Vibrant saturated colors,
limited 32-color palette, strong solid black outlines on all edges, flat
block shadows with hard edges (no gradients, no soft shadows), bold cel-
shading, slightly tilted whimsical perspective, over-detailed cartoon props.

**Subject:** A parking lot in front of a small park entrance gate, late
afternoon golden hour light. From left to right:
- LEFT THIRD: a green lawn with a wooden park bench at its edge, a small
  upright wooden sign on the lawn (illegible scribble writing), two leafy
  deciduous trees with full rounded crowns in the background.
- CENTER: a wrought-iron gate (closed) flanked by two ornate yellow
  sandstone pillars with squared decorative caps, a small wooden
  information board attached to the left pillar.
- RIGHT THIRD: a small yellow stone gatekeeper cottage with green wooden
  shutters, dark green slate hip roof, four narrow stone steps with a
  black wrought-iron handrail leading up to the cottage door. A black
  ornate lantern post stands beside the cottage. An empty bicycle rack
  between the cottage and the gate. A small dark trash bin on the right
  edge of the asphalt.
- FOREGROUND: wide unbroken asphalt area from bottom of frame up to the
  gate. A small puddle reflecting a hint of sky in the foreground left-
  center.
- SKY: warm late-afternoon blue with a few stylized cumulus clouds, slight
  golden tint near the horizon.

**Composition:** 16:9 aspect ratio. Gate roughly centered on the horizon
line. Walkable asphalt occupies the bottom 60% of the frame. Empty stage —
no humans, dogs, cats, animals, or people anywhere (they will be added as
sprites later).

**Constraints (strict):**
- 16:9 aspect ratio, exactly 1920×1080 if possible
- No people, no animals, no readable text
- Clear walkable asphalt from foreground to gate
- No watermarks, no UI elements

**Negative:** no photorealism, no 3D render, no soft shadows or gradients,
no readable signage letters, no people, no animals.
```

---

### 2. `scene-foreground-occlusion.png` — Vordergrund-Maske

**Spec:** 1920×1080 px, PNG mit Alpha (RGBA), exakt deckungsgleich mit `scene-bg.png`
**Status:** Priorität B (optional) — Polygon-Occluder im Code übernehmen den Job.

Generiere nur, wenn du visuellen Feinschliff willst. Sonst überspringen.

```
A transparent overlay PNG showing ONLY the front-facing surfaces of foreground
objects from the parkplatz scene, with everything else fully transparent.
Visible: the front edge of the wooden bench seat, the front face of both
sandstone pillars below the gate's horizontal bar, the front of the iron
gate's lower bars, the front face of the stair railing, the trash bin's
front side. Everything else (sky, ground, distant cottage walls, lawn) must
be 100% transparent alpha. Same perspective, same lighting, same color
palette as scene-bg.png. The visible parts must align pixel-exact with their
positions in the main background image.
```

---

### 3-12. Inventar-Item-Icons

**Spec für alle:** 128×128 px, PNG mit Alpha (RGBA), Objekt zentriert mit
kleinem Standschatten unten, transparenter Hintergrund. Stil-Block (90s VGA
cartoon, schwarze Outlines, flache Schatten, gesättigte Farben) gilt für
alle — wird hier knapp gehalten weil Icons klein sind.

#### 3. `item-tessa-fell.png`
```
128×128 PNG, transparent background, no scenery. 90s VGA cartoon icon style,
strong black outlines, flat shadows. A single tuft of fluffy golden-brown
Leonberger dog fur floating like an abstract concept, with 4-5 small white
sparkle marks around it suggesting "essence of fluff". Centered.
```

#### 4. `item-fufu-blick.png`
```
128×128 PNG, transparent background, no scenery. 90s VGA cartoon icon style,
strong black outlines, flat shadows. A single intense judgmental dog eye
floating in space (the "Fufu gaze"). Slightly aristocratic narrowed almond
shape, one raised dark-brown eyebrow above it, beige/cream sclera with a
dark amber iris and black pupil. Centered.
```

#### 5. `item-leckerli.png`
```
128×128 PNG, transparent background, no scenery. 90s VGA cartoon icon style,
strong black outlines, flat shadows. A single classic bone-shaped dog
biscuit, beige-brown color with darker brown speckles, with a small
crescent bite mark on one end. Centered.
```

#### 6. `item-kotbeutel.png`
```
128×128 PNG, transparent background, no scenery. 90s VGA cartoon icon style,
strong black outlines, flat shadows. A small empty bright-green plastic
dog-waste bag, slightly crumpled, dangling vertically as if held by an
invisible hand. Centered.
```

#### 7. `item-stock.png` (Philosophischer Stock)
```
128×128 PNG, transparent background, no scenery. 90s VGA cartoon icon style,
strong black outlines, flat shadows. An old gnarled wooden stick at a
45-degree diagonal angle, brown bark with darker grain lines, a tiny green
leaf sprout growing from one end, with two small white thought-bubble dots
hovering near the sprout (philosophical aura). Centered.
```

#### 8. `item-socke.png` (Mysteriöse Socke)
```
128×128 PNG, transparent background, no scenery. 90s VGA cartoon icon style,
strong black outlines, flat shadows. A single lonely lost cotton sock,
blue-purple base color with darker navy horizontal stripes (4-5 visible),
slightly worn at the elastic cuff, with a small floating cartoon question
mark "?" hovering above it. Centered.
```

#### 9. `item-becher.png` (Kaffeebecher)
```
128×128 PNG, transparent background, no scenery. 90s VGA cartoon icon style,
strong black outlines, flat shadows. A takeaway coffee cup, beige paper
body, white plastic dome lid, brown cardboard heat sleeve, with 2-3 small
white steam wisps rising from the lid hole. Cup tilted 10 degrees to one
side. Centered.
```

#### 10. `item-mopsorden.png` (Mopsorden der feuchten Aussprache)
```
128×128 PNG, transparent background, no scenery. 90s VGA cartoon icon style,
strong black outlines, flat shadows. An ornate gold medal disc on a red
ribbon, with a small simplified pug face engraved in the center of the
medal (wrinkles, bulging eyes, flat nose), and a single wet drool droplet
hanging from the bottom edge of the medal. Centered.
```

#### 11. `item-hybrid.png` (Stock-Socken-Hybrid)
```
128×128 PNG, transparent background, no scenery. 90s VGA cartoon icon style,
strong black outlines, flat shadows. A diagonal wooden stick (brown with
grain lines) with a single blue-purple striped sock impaled on one end,
the sock drooping. Whole thing looks absurd and slightly confused. Centered.
```

#### 12. `item-knochen.png` (Knochen)
**Optional** — wird im Spiel direkt am Ende verbraucht, nicht im Inventar
angezeigt. Nur generieren wenn du für Outro/Credits ein Icon willst.
```
128×128 PNG, transparent background, no scenery. 90s VGA cartoon icon style,
strong black outlines, flat shadows. A classic large cartoon dog bone with
two rounded knob-ends, ivory-white with a slight cream tint, with 4-5 small
golden 4-pointed sparkle stars hovering around it (suggesting "the legendary
bone of Kassel"). Centered.
```

---

## TIER 2 — NPC-Sprites (Welt wird lebendig)

**Spec für alle:** 256×256 px, PNG mit Alpha (RGBA), Figur zentriert mit
Bodenkontakt am unteren Rand, **Seitenprofil nach rechts** (wir spiegeln im
Code für Bewegung nach links).

**Ideal-Variante (Phase 4 Polish):** pro NPC 2-4 Walk-Frames in einem
horizontalen Sprite-Sheet (z.B. 1024×256 mit 4 Frames à 256×256). Phase 1-3:
**ein einzelnes Frame reicht** — Bewegung läuft als „durchs Bild gleiten".

#### 13. `npc-jogger.png`
```
**Output:** 256×256 px transparent PNG, character only, alpha channel.

**Style:** 90s VGA hand-painted cartoon adventure game art in the spirit of
Day of the Tentacle and Sam & Max Hit the Road. Vibrant saturated colors,
limited 32-color palette, strong solid black outlines on all edges, flat
block shadows with hard edges (no gradients, no soft shadows), bold cel-
shading, slightly oversized cartoon head and limbs. Match the visual style
of scene-bg.png (golden hour warm light).

**Subject:** A jogger in their late 30s, strictly side profile facing
right, captured mid-stride with the right knee lifted high and the left
foot pushing off the ground. Wears a bright cherry-red polyester running
shirt, short black athletic shorts with white side stripes, white running
sneakers with chunky soles, a white terry-cloth sweatband on the forehead.
Visible sweat droplets on the temple, mouth slightly open breathing hard,
eyes focused ahead. Exaggerated cartoon calf and forearm muscles. Late-
afternoon warm side light from the upper-left casts a flat hard shadow
under the lifted foot.

**Anchoring:** Bottom of the planted foot touches the bottom edge of the
canvas. Figure fills 80-90% of vertical canvas.

**Constraints (strict):**
- Strict side profile facing right (no front, no 3/4, no back view)
- Transparent background, alpha channel, NO scenery, NO ground line
- No text, no UI, no watermark, no logo
- Exactly 256×256 pixels
- Single character only

**Negative:** no photorealism, no 3D render, no soft shadows, no gradients,
no readable text, no people behind or beside, no scenery.
```

#### 14. `npc-radfahrer.png`
```
**Output:** 256×256 px transparent PNG, character only, alpha channel.

**Style:** 90s VGA hand-painted cartoon adventure game art in the spirit of
Day of the Tentacle and Sam & Max Hit the Road. Vibrant saturated colors,
strong solid black outlines, flat block shadows (no gradients), bold cel-
shading. Match scene-bg.png style.

**Subject:** A cyclist in their 40s riding an old-fashioned single-speed
black bicycle with curved drop handlebars, a leather saddle, and visible
thin spokes on both wheels. Strictly side profile facing right. He wears a
faded blue button-up shirt with rolled-up sleeves, brown corduroy trousers
with the right trouser leg clipped back with a metal band, scuffed brown
leather shoes, a black bike helmet that looks slightly too small. His
expression is irritated, brow furrowed, mouth in a tight line. His right
hand grips the handlebar, his left hand is squeezing a chrome bicycle bell
mounted on the left handlebar (small visible motion lines around the bell
suggest ringing). Leaning aggressively forward over the handlebars.

**Anchoring:** Bottom of both bike wheels touches the bottom edge of the
canvas. Bike and rider fill 90% of horizontal canvas.

**Constraints (strict):**
- Strict side profile facing right
- Transparent background, NO ground line, NO scenery
- No text, no UI, no watermark
- Exactly 256×256 pixels
- Single character + bicycle only

**Negative:** no photorealism, no 3D, no soft shadows, no readable text,
no scenery.
```

#### 15. `npc-passant.png`
```
**Output:** 256×256 px transparent PNG, character only, alpha channel.

**Style:** 90s VGA hand-painted cartoon adventure game art (Day of the
Tentacle / Sam & Max). Vibrant saturated colors, strong solid black
outlines, flat block shadows (no gradients). Match scene-bg.png style.

**Subject:** An adult pedestrian aged around 35, strictly side profile
facing right, walking calmly mid-step. He wears a light camel-brown wool
coat buttoned halfway up, a dark grey beanie hat pulled down to the
eyebrows, dark indigo blue jeans, scuffed brown leather boots. In his
right hand he holds a tall takeaway coffee cup with a white plastic dome
lid and a brown cardboard sleeve — the cup is tilted slightly forward as
if he's about to drop it. His face shows a tired bored expression with
two-day stubble, faint dark circles under the eyes, mouth in a flat
neutral line. Posture: slightly slouched, mid-step with the left foot
forward.

**Anchoring:** Bottom of both feet touches the bottom edge of the canvas.
Figure fills 85% of vertical canvas.

**Constraints (strict):**
- Strict side profile facing right
- Transparent background, NO scenery, NO ground line
- No text, no UI, no watermark, no logo on the coffee cup
- Exactly 256×256 pixels
- Single character only

**Negative:** no photorealism, no 3D, no soft shadows, no readable text,
no scenery.
```

#### 16. `npc-seniorin.png`
```
**Output:** 256×256 px transparent PNG, character only, alpha channel.

**Style:** 90s VGA hand-painted cartoon adventure game art (DOTT/Sam & Max).
Vibrant saturated colors, strong black outlines, flat block shadows.

**Subject:** An elderly lady aged around 70, strictly side profile facing
right, standing mid-step. She wears a long charcoal-grey wool winter coat
buttoned to the neck, a small dark-green wool scarf, sturdy brown low-heel
leather walking shoes, half-moon golden reading glasses sitting low on her
nose, white hair pulled into a tight neat bun at the back of her head. A
brown leather handbag is tucked under her left elbow. Her right hand
firmly grips a brown leather dog leash that goes down and out of the
canvas to the lower-right (only the leash is visible — no dog in this
image). Posture: upright, deliberate, slightly stern but kind. Face
shows thin lips, soft wrinkles around the eyes, the faintest hint of a
smile.

**Anchoring:** Bottom of both feet touches the bottom edge of the canvas.
Figure fills 85-90% of vertical canvas.

**Constraints (strict):**
- Strict side profile facing right
- Transparent background, NO dog visible (only leash going out of frame),
  NO scenery, NO ground line
- No text, no UI, no watermark
- Exactly 256×256 pixels
- Single character only

**Negative:** no photorealism, no 3D, no soft shadows, no readable text,
no dog visible, no scenery.
```

#### 17. `npc-dackel.png`
```
**Output:** 256×256 px transparent PNG, character only, alpha channel.

**Style:** 90s VGA cartoon adventure art (DOTT/Sam & Max). Vibrant
saturated colors, strong black outlines, flat block shadows. Match
scene-bg.png style.

**Subject:** A long-bodied smooth-haired dachshund (sausage dog), strictly
side profile facing right, walking proudly with one front paw lifted mid-
step. Deep mahogany-brown body with a slightly lighter chestnut belly, very
short legs, alert pointed ears standing straight up, a long pointed snout
with a small black nose, dark brown eyes squinted in self-important
judgment. A thin brown leather collar with a small tag. A brown leather
leash goes up from the collar and out of the frame to the upper-right (no
human visible). Tail held horizontal, slightly curled at the tip.
Expression: grumpy and aristocratic, with a faint snarl on the upper lip.

**Anchoring:** Bottom of the three planted paws touches the bottom edge of
the canvas. Body stretches across 80% of horizontal canvas.

**Constraints (strict):**
- Strict side profile facing right
- Transparent background, NO human visible (only leash going out of frame),
  NO scenery, NO ground line
- No text, no UI, no watermark
- Exactly 256×256 pixels
- Single dog only

**Negative:** no photorealism, no 3D, no soft shadows, no readable text,
no human visible, no scenery.
```

#### 18. `npc-labrador.png`
```
**Output:** 256×256 px transparent PNG, character only, alpha channel.

**Style:** 90s VGA cartoon adventure art (DOTT/Sam & Max). Vibrant
saturated colors, strong black outlines, flat block shadows.

**Subject:** A young yellow Labrador retriever, strictly side profile
facing right, walking with a happy bouncing gait. Pale golden-yellow short
coat with slight feathering at the tail base, large floppy hanging ears, a
broad smiling open mouth with the pink tongue lolling out to the right side,
wide friendly brown eyes that look slightly dumb. Tail held high and mid-
wag (3-4 small motion arc lines). Front paws lifted alternately as if mid-
step. Oversized cartoon blocky head and big chunky paws. Slight collar with
a metal tag.

**Anchoring:** Bottom of the planted paws touches the bottom edge of the
canvas. Figure fills 80% of vertical canvas.

**Constraints (strict):**
- Strict side profile facing right
- Transparent background, NO scenery, NO ground line
- No text, no UI, no watermark
- Exactly 256×256 pixels
- Single dog only

**Negative:** no photorealism, no 3D, no soft shadows, no readable text,
no scenery, no other animals.
```

#### 19. `npc-postbote.png`
```
**Output:** 256×256 px transparent PNG, character only, alpha channel.

**Style:** 90s VGA cartoon adventure art. Vibrant saturated colors, strong
black outlines, flat block shadows.

**Subject:** A postal worker in their 30s riding a small black-and-yellow
electric kick-scooter, strictly side profile facing right. He wears a
bright yellow postal-service jacket with two reflective silver strips on
the sleeves (no readable logo or text), dark navy trousers, a black helmet,
sturdy black boots. An empty yellow shoulder mail-bag is slung diagonally
across his chest from left shoulder to right hip. Both hands grip the
scooter handlebars, leaning slightly forward as if cruising. Face: bored
neutral expression, eyes ahead, mouth in a flat line. The scooter has
small black wheels, a flat platform deck where the right foot is planted;
the left foot is just touching off the ground.

**Anchoring:** Bottom of both scooter wheels and the kicking foot touches
the bottom edge of the canvas. Scooter + rider fill 90% of horizontal
canvas.

**Constraints (strict):**
- Strict side profile facing right
- Transparent background, NO scenery, NO ground line
- No readable text or logos on the jacket or scooter
- No watermark, no UI
- Exactly 256×256 pixels
- Single character + scooter only

**Negative:** no photorealism, no 3D, no soft shadows, no readable text,
no logos, no scenery.
```

#### 20. `npc-kind.png`
```
**Output:** 256×256 px transparent PNG, character only, alpha channel.

**Style:** 90s VGA cartoon adventure art. Vibrant saturated colors, strong
black outlines, flat block shadows. Slightly oversized cartoon head and
huge eyes for a kid.

**Subject:** A small child about 5 years old, mostly side profile facing
right but with the head turned slightly toward the camera (3/4) for the
big-eyed expression, standing on tiptoes with the right arm raised high
pointing excitedly off-frame to the upper-right. Wears bright red rubber
rain-boots up to the knees, baggy beige corduroy trousers, a chunky
cobalt-blue knit jumper, messy chestnut-brown bowl-cut hair. Face: huge
round expressive cartoon eyes wide with wonder, mouth open in a big "O"
of excitement showing front teeth, slightly pink cheeks. Posture:
bouncing on toes.

**Anchoring:** Bottom of both feet touches the bottom edge of the canvas.
Figure fills 70-80% of vertical canvas (small kid).

**Constraints (strict):**
- Mostly side profile facing right (head 3/4 toward camera allowed for
  expression)
- Transparent background, NO scenery, NO ground line
- No text, no UI, no watermark
- Exactly 256×256 pixels
- Single character only

**Negative:** no photorealism, no 3D, no soft shadows, no readable text,
no scenery, no adults.
```

#### 21. `npc-taube.png`
```
**Output:** 256×256 px transparent PNG, character only, alpha channel.

**Style:** 90s VGA cartoon adventure art. Vibrant saturated colors, strong
black outlines, flat block shadows.

**Subject:** A city pigeon standing still, three-quarter view (slight side-
front) so one all-knowing beady black eye locks gaze with the camera. Body:
rounded plump shape, charcoal-grey base feathers with a lighter silver-grey
belly, iridescent green-purple shimmer at the throat (rendered as flat cel-
shaded transitions between green and purple zones, not soft gradients).
Small black beak slightly hooked at the tip, bright orange feet with tiny
claws. Posture: chest puffed slightly, head tilted at a judgmental 15-
degree angle. Expression: silently superior.

**Anchoring:** Bottom of both feet touches the bottom edge of the canvas.
Figure fills 50-60% of vertical canvas (small bird).

**Constraints (strict):**
- Three-quarter view (one eye visible, body slightly turned)
- Transparent background, NO scenery, NO ground line
- No text, no UI, no watermark
- Exactly 256×256 pixels
- Single bird only

**Negative:** no photorealism, no 3D, no soft shadows, no readable text,
no scenery, no other birds.
```

#### 22. `npc-fremderhund.png`
```
**Output:** 256×256 px transparent PNG, character only, alpha channel.

**Style:** 90s VGA cartoon adventure art. Vibrant saturated colors, strong
black outlines, flat block shadows.

**Subject:** A medium-sized mixed-breed dog (athletic mongrel, no specific
breed), strictly side profile facing right, standing stiff and tall in a
posturing pose with chin lifted high (about to start a bark-off challenge).
Patchy short coat in chestnut-brown and bright-white: face mostly brown,
chest and belly mostly white, white socks on the front paws. Alert pointed
ears stiffened upright, dark eyes narrowed in challenge, mouth closed but
upper lip slightly curled showing a hint of teeth. Tail held high and
rigid like a flagpole. Front legs straight and braced, hind legs slightly
bent.

**Anchoring:** Bottom of all four paws touches the bottom edge of the
canvas. Figure fills 80% of vertical canvas.

**Constraints (strict):**
- Strict side profile facing right
- Transparent background, NO scenery, NO ground line
- No text, no UI, no watermark
- Exactly 256×256 pixels
- Single dog only

**Negative:** no photorealism, no 3D, no soft shadows, no readable text,
no scenery, no other animals.
```

#### 23. `npc-roechelieu.png` (Boss)
```
**Output:** 256×256 px transparent PNG, character only, alpha channel.

**Style:** 90s VGA cartoon adventure art (DOTT/Sam & Max). Vibrant
saturated colors, strong black outlines, flat block shadows. Slightly more
dramatic lighting than other NPCs (boss character).

**Subject:** A regal but exhausted pug dog, dramatic strictly side profile
facing right, standing as if about to deliver an aristocratic speech.
Wheezing posture with the chest barely lifting. Body: beige-fawn short
coat with a deep black face mask covering the muzzle and around the
bulging eyes, tightly curled tail held over the back. Wears a small round
gold monocle over the visible eye (held in place by the brow muscle), and
a tiny stiff white pleated ruff-collar around the neck (17th-century
French nobility style, like Cardinal Richelieu's ruff). Pink tongue
lolling slightly out of the corner of the mouth, deep wrinkles on the
forehead, eyes droopy and bulging but proud. Around the head: 2-3 small
floating dust particles in a curve, suggesting a "khrrr" wheeze.

**Anchoring:** Bottom of all four paws touches the bottom edge of the
canvas. Figure fills 75-85% of vertical canvas.

**Constraints (strict):**
- Strict side profile facing right
- Transparent background, NO scenery, NO ground line
- No text, no UI, no watermark
- Exactly 256×256 pixels
- Single dog only

**Negative:** no photorealism, no 3D, no soft shadows, no readable text,
no scenery, no other animals.
```

---

## TIER 3 — Props & FX (Polish — können warten)

#### 24. `prop-knochen.png`
```
**Output:** 256×256 px transparent PNG, object only, alpha channel.

**Style:** 90s VGA cartoon adventure art. Vibrant saturated colors, strong
black outlines, flat block shadows.

**Subject:** A classic large cartoon dog bone lying horizontally on a tiny
patch of green lawn-grass (only the small visible grass patch under the
bone, trimmed to the bone's silhouette — no extensive grass field).
Ivory-white with a slight cream tint, two rounded knob-ends, thick black
cartoon outlines. Around the bone, 5-7 small golden 4-pointed sparkle
stars at varying sizes hover 1-3 cm above the bone (cartoon "magic loot"
indicator). A soft warm golden glow halo surrounds the bone as flat
concentric circle alpha rings (not a soft blur — keep the cel-shaded
look).

**Anchoring:** Bone is horizontal, centered. Grass patch under the bone
sits at the bottom of the canvas.

**Constraints (strict):**
- Top-down or slight 3/4 angle (looking at the bone from above)
- Transparent background, only bone + grass patch + sparkles visible
- No text, no UI, no watermark
- Exactly 256×256 pixels

**Negative:** no photorealism, no 3D, no soft blurs, no readable text,
no extended scenery.
```

#### 25. `prop-kaffeebecher-dropped.png`
```
**Output:** 256×256 px transparent PNG, object only, alpha channel.

**Style:** 90s VGA cartoon adventure art. Vibrant saturated colors, strong
black outlines, flat block shadows.

**Subject:** A takeaway coffee cup tipped over on its side, seen from a
near-top-down angle. The cup: beige paper body, white plastic dome lid
still attached, brown cardboard heat sleeve around the cup. A small brown
coffee puddle has spread to the right of the lid, irregular blob shape
with hard edges (cel-shaded, no soft fade). 2-3 tiny coffee splash droplets
scattered around the puddle. Cup at a 30-degree angle to horizontal.

**Anchoring:** Cup lying flat, fills 70-80% of horizontal canvas.

**Constraints (strict):**
- Transparent background, only cup + puddle + splashes visible
- No asphalt or ground texture shown
- No text, no UI, no watermark
- Exactly 256×256 pixels

**Negative:** no photorealism, no 3D, no soft shadows, no readable text,
no scenery.
```

#### 26. `prop-mysterioese-socke.png`
```
**Output:** 256×256 px transparent PNG, object only, alpha channel.

**Style:** 90s VGA cartoon adventure art. Vibrant saturated colors, strong
black outlines, flat block shadows.

**Subject:** A single lost sock crumpled on the ground, side view. Blue-
purple base color with darker navy horizontal stripes (4-5 visible),
slightly worn at the elastic cuff with a few frayed thread bits, the toe
end slightly stained darker. Casual cotton sock shape, partially folded
over itself. A small floating cartoon question mark "?" hovers above the
sock near the top of the canvas.

**Anchoring:** Sock lying flat, fills 60-70% of horizontal canvas, bottom
of sock touches bottom of canvas.

**Constraints (strict):**
- Transparent background, only sock + question mark visible
- No trash bin, no ground, no scenery
- No text other than the question mark, no UI, no watermark
- Exactly 256×256 pixels

**Negative:** no photorealism, no 3D, no soft shadows, no readable text
(except "?"), no scenery.
```

#### 27. `gate-left.png` + `gate-right.png` (optional, für Tor-Öffnungsanimation)
**Spec:** je 512×1024 px, PNG mit Alpha. Beide Status: Priorität B
(optional). Statisches Tor in `scene-bg.png` reicht für V2.

```
LEFT HALF of an ornate wrought-iron park gate, hinged on the left side,
viewed straight-on. Black iron bars with curling scrollwork ornaments at
the top, vertical bars below with horizontal cross-rails. The right edge
of the image is the gate's center where it meets the other half when
closed. Transparent background outside the gate silhouette, alpha channel.
512×1024 PNG. Same color palette and outline weight as scene-bg.png.
```
(Für `gate-right.png`: denselben Prompt, aber LEFT durch RIGHT, hinged
rechts, linke Kante = Tor-Mitte.)

#### 28. `fx-flauschwiese.png` (optional bonus)
```
**Output:** 1024×512 PNG, transparent background, alpha channel.

**Style:** 90s VGA cartoon adventure art. Strong black outlines, flat
shadows.

**Subject:** A soft fluffy texture patch shaped like a rounded patch of
lawn seen from above, made of cloud-like puff balls in pale golden-brown
fur tufts (suggesting "the lawn has been made disturbingly fluffy by dog
fur"). 8-12 individual puff-ball clusters at varying sizes, packed
together into an irregular blob shape.

**Constraints:** Transparent background, only the fluff-patch visible.
No grass blades, no ground texture beneath, no scenery.
```

---

## Optional / später

- `scene-bg-night.png` — selbe Szene in abendlich-blauer Lichtphase (Phase 4)
- 2-4 Walk-Frames pro NPC als Sprite-Sheet (Phase 4 Polish)

---

## Tessa & Fufu

**Diese generierst du NICHT mit KI in Phase 1-3.** Tessa und Fufu sind
prozedurale SVG-Sprites direkt im Code. Phase 4 (optional Upgrade): siehe
Plan-Dokument unter „Phase 4 — Tessa/Fufu Hunde-Asset-Pipeline".

---

## Checkliste (zum Abhaken)

**Tier 1 — Pflicht:**
- [ ] `scene-bg.png` (#1)
- [ ] `scene-foreground-occlusion.png` (#2, optional)
- [ ] `item-tessa-fell.png` (#3)
- [ ] `item-fufu-blick.png` (#4)
- [ ] `item-leckerli.png` (#5)
- [ ] `item-kotbeutel.png` (#6)
- [ ] `item-stock.png` (#7)
- [ ] `item-socke.png` (#8)
- [ ] `item-becher.png` (#9)
- [ ] `item-mopsorden.png` (#10)
- [ ] `item-hybrid.png` (#11)
- [ ] `item-knochen.png` (#12, optional)

**Tier 2 — NPCs:**
- [ ] `npc-jogger.png` (#13)
- [ ] `npc-radfahrer.png` (#14)
- [ ] `npc-passant.png` (#15)
- [ ] `npc-seniorin.png` (#16)
- [ ] `npc-dackel.png` (#17)
- [ ] `npc-labrador.png` (#18)
- [ ] `npc-postbote.png` (#19)
- [ ] `npc-kind.png` (#20)
- [ ] `npc-taube.png` (#21)
- [ ] `npc-fremderhund.png` (#22)
- [ ] `npc-roechelieu.png` (#23)

**Tier 3 — Props:**
- [ ] `prop-knochen.png` (#24)
- [ ] `prop-kaffeebecher-dropped.png` (#25)
- [ ] `prop-mysterioese-socke.png` (#26)
- [ ] `gate-left.png` + `gate-right.png` (#27, optional)
- [ ] `fx-flauschwiese.png` (#28, optional)

---

## Was tun, wenn ein Bild nicht klappt

- **Stil nicht konsistent:** generier 2-3 Varianten, nimm den
  konsistentesten Lauf. Falls die KI scene-bg.png als Stil-Referenz
  akzeptiert (ChatGPT: einfach Bild anhängen, „match this style"),
  hilft das stark.
- **Transparenz fehlt:** in Photoshop / GIMP / Photopea per Zauberstab
  freistellen, oder remove.bg verwenden.
- **Größe stimmt nicht:** Bildbearbeitung → auf Zielgröße skalieren
  (Items 128×128, NPCs 256×256, Hintergrund 1920×1080).
- **NPC sieht nicht nach Profil aus:** im Prompt „strict side profile",
  „body facing right, head facing right", „no front view, no 3/4" wiederholen.
- **Sprite hat Boden/Hintergrund drin:** „transparent background", „alpha
  channel", „no ground line", „no scenery" in den Constraints betonen.

Wenn du gar nicht weiterkommst bei einem Asset: kein Drama, sag mir welches
und ich baue im Code einen sauberen SVG-Fallback dafür.
