> **Aktueller Stand: Überarbeitung vom 7. September 2026.** Maßgeblich sind jetzt README.md, docs/QA.md und docs/ASSET_REVIEW.md. Die folgenden älteren Übergaben sind Projektgeschichte und enthalten überholte Aufgabenlisten.
>
> Neu: Higgsfield-Titelszene, sichtbare Flauschwiese, responsive Darstellung, korrekt geschichtete Dialoge/Vordergrundmaske, direkt anklickbare NPCs, dauerhafte Prüfungsgegner, automatische Speicherstände, abbruchfeste Aktionen, symmetrische Fell-Kombination, sechs Würdepunkte und abwechselnde Hunde im Bossduell. Belohnungen und Toröffnung werden mit `settleDuel` erst beim Schließen des Siegesdialogs übernommen. Tests: `npm test`.
# Handoff — Tessa & Fufu

Dieses Dokument ist die **Eintrittstür für jeden neuen Claude-Code-Chat**, der
am Projekt weiterarbeiten soll. Wenn du als Anwender einen neuen Chat
startest, paste die ersten zwei Absätze davon (oder verweise auf diese Datei)
als erste Nachricht. Wenn du als Claude diese Datei liest: lies zuerst hier,
dann die referenzierten Dateien.

---

## 1. Projekt in einem Satz

`Tessa & Fufu: Benutze Fell mit Wiese` ist ein deutschsprachiges Point-and-
Click-Adventure im SCUMM-Stil mit zwei Hunden, Vite + React + TypeScript,
prozeduralem WebAudio-Chiptune, eigenständig als Single-HTML deploybar.

---

## 2. Wo liegt was

| Ort                                              | Was                                          |
|--------------------------------------------------|----------------------------------------------|
| `F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK\`      | Projekt-Root (Windows)                       |
| `src/`                                           | TypeScript-Code                              |
| `src/assets/`                                    | Bilder (scene/tessa/fufu .jpg)               |
| `dist/`                                          | Multi-File-Build für Hosting                 |
| `dist-single/index.html`                         | Standalone-HTML, alles inline (~1.1 MB)      |
| `README.md`                                      | Spieler-/Entwickler-Doku                     |
| `DEPLOY.md`                                      | Drei Wege online: Single-File, Netlify, GitHub Pages |
| `META_PROMPT.md`                                 | **Designspec für V2** (LucasArts-Cartoon, Walkbox, …) |
| `~/.claude/plans/snuggly-zooming-patterson.md`   | Aktuelles Plan-File (V2-Implementierungsplan) |
| `HANDOFF.md`                                     | Diese Datei                                  |

Git-Branch: `main`. Repository ist lokal, noch nicht zu GitHub gepusht.

---

## 3. Wo wir gerade stehen

**V1 ist fertig und läuft.** Komplett spielbare Quest, 25 Bell-Duelle, alle
Easter Eggs. Single-HTML-Build funktioniert.

**V2 ist substanziell durch — alle Hauptpunkte aus Phase 1.9 + Phase 4 (Polish-
Kern) sind umgesetzt.** Spiel ist von Stage 0 bis Stage 4 durchspielbar mit
sichtbarem Tor-Visual, MP3-Musik, und PNG-Sprites für beide Hunde.

**Engine-Foundation (Phasen 1–1.6):**
- Level-Schema (`src/levels/parkplatz/*`), A*-Pathfinding (`useWalk`),
  HotspotEditor (Ctrl+Shift+H/W/O/E/S), AssetManifest mit Live-Validierung
- Story-Premise „Tor öffnen → Park → Knochen holen" implementiert,
  Quest-Hints führend statt SCUMM-vage
- Item-Namen philosophisch konsistent (FLAUSCHE-Fell, Sokratische Socke,
  Stockphilosoph, Kaffeebecher der Erleuchtung)
- Hund-zu-Hund-Interaktion mit Achievements
- „Gehe zu" via Click, Multi-NPC-Companion-System
- NPC-Größen: Menschen `defaultScale: 1.8`, Tiere 1.0, **Röchelieu jetzt
  1.5** (vorher 1.2)
- Jogger/Postbote mit `pauseAt` sichtbar; Röchelieu-Position auf Hotspot
  synchronisiert; ID-Mismatch (`roechelieu` vs `röchelieu`) gefixt

**Phase 1.9 (Teilbundle 2 + 5 + 6, vollständig durch):**
- NPC-Pfützen-Overlap behoben
- Portrait-PNGs in UI: **jetzt 140×140** (vorher 88×88), Button 156 breit,
  Name 11pt — Portrait-Spalte breiter
- Vertrauen-Gating: „Bellen" auf fremden Hund nur nach Schnüffel-Achievement
- Alte tessa.jpg/fufu.jpg-Imports entfernt

**Phase 4 (Polish-Kern, neu umgesetzt):**
- **Tor-Visual komplett:** [src/components/Gate.tsx](src/components/Gate.tsx)
  - SVG-Stand-In + automatischer PNG-Override (`gate-left.png` / `gate-right.png`
    sind beide vom User generiert und in `src/assets/`)
  - 3D-rotateY-Animation 82° in 1100 ms, Cubic-Bezier ease-out
  - Perspective auf `.gate-root` selbst (`.scene` hat `filter` → stacking-context
    blockiert 3D-Kinder; war wesentlicher Bug-Fix)
  - Opacity-Fadeout der Hälften in den letzten 350 ms → kein Doppel-Tor
  - Crossfade zwischen `scene-bg.png` und `scene-bg-gate-open.png` (1100 ms
    `opacity`-Transition) synchron zur Tor-Animation
  - Tür-Knirsch-SFX `'gate-open'` (bandpass-Sweep 420→180 Hz + Sägezahn-Wobble
    95→58 Hz + Thud bei +1.0 s)
  - DEV-Toggle-Button oben rechts (magenta, nur `import.meta.env.DEV`)
- **Tessa + Fufu PNG-Sprites:** [src/sprite/TessaSprite.tsx](src/sprite/TessaSprite.tsx),
  [src/sprite/FufuSprite.tsx](src/sprite/FufuSprite.tsx)
  - PNG-First mit SVG-Fallback, gemeinsamer Resolver
    [src/sprite/dogAssetResolver.ts](src/sprite/dogAssetResolver.ts)
  - Alle 6 Sprites pro Hund vorhanden: idle, walk-right, walk-left (gespiegelt),
    walk-up, walk-down, bark
  - **Tessa rendert 25% größer** als Fufu (`TESSA_SIZE_MULTIPLIER = 1.25` in
    TessaSprite.tsx) — sie ist der größere Hund
  - CSS-Animationen greifen weiter (idle-breathe, walk-bounce), weil `<img>`
    die Klasse `dog-svg` bekommt
- **MP3-Musik-System:** [src/audio.ts](src/audio.ts) +
  [src/musicSelector.ts](src/musicSelector.ts)
  - 6 Tracks in [src/music/](src/music/): `stage-chill`, `stage-flausch`,
    `stage-normal`, `stage-dackel`, `stage-finale`, `duel-finale` (~14 MB total)
  - Auto-Mapping via `selectMusicTrack(state)` mit Prioritätsregel
    (Credits/Finale > Duel-Opponent > Röchelieu/Stage3 > Dackel-Event >
    Stage 2/1/Default)
  - Crossfade 600 ms aus / 800 ms ein, Volume 0.42
  - `loop = false` + `onended`-Restart (kein hartes Loop-Seam)
  - Race-safe gegen schnelle State-Wechsel
  - Chiptune-Code intakt, aber Scheduler nicht mehr gestartet — kann später
    als nostalgischer Toggle reaktiviert werden
  - `musicMasterGain` als gemeinsamer Eltern-Gain → `setMusicOn` togglt beide
    Music-Pfade synchron
- **Bell-Duell-Inhalt (25 Pairs) durchgegangen mit User (Mai 2026):**
  - `BELL_DUEL_EASY` (12): 9 editiert, 3 behalten — mehr Lokalisierung
    (Kassel-Südstadt), Insider (MORPHEUS), schärferer Sprachwitz
  - `BELL_DUEL_RHYME` (8): komplett unverändert
  - `BELL_DUEL_BOSS` (5): 2 behalten, 3 editiert/komplett neu — Boss-23 mit
    politisch-medizinischem Doppelwitz („Brustkorb, der um Republik bittet"),
    Boss-24 + Boss-25 neu in adliger Diktion. CMI-Hommage in Pair 25 jetzt im
    Spirit statt 1:1 (Kommentar im Code entsprechend angepasst)

**Was vom Plan offen ist:**
- **Phase 1.9 Rest:**
  - Punkt 3: Röchelieu-Boss V2 — beide Hunde gegen ihn, härtere Pair-Pools
    (siehe Bell-Duell-V2-Plan)
  - Punkt 4: Dackel + Seniorin visuell synchron (Companion-Offset)
- **Phase 4 (Rest):** NPC-Sprite-Sheets (4-Frame Walk), bark-Animation triggern
  (PNG vorhanden, kein Controller), PNG-Foreground-Occlusion, Atmosphäre
  (Wind, Vögel, Pfütze-Reflex)
- **Phase 5:** Single-HTML-Build & Deploy (User hat klargestellt: niemals
  öffentlich, nur Privat-Sharing → kein Hosting auf Netlify/GitHub Pages)
- **Phase 6 (Backlog, Langzeit) — Bell-Duell V2:** Insult-Sword-Fighting-
  Mechanik (gelerntes Konter-Vokabular pro Tier, Hybrid-Lehrmodus) +
  Content-Schärfung aller 24 Bell-Duell-Pairs nach Pair-für-Pair-Triage
  mit User. Vollständiger Plan inklusive Triage-Tabelle, MI-Adaptions-
  Werkbank und Boss-5-CMI-Übernahme:
  `~/.claude/plans/ich-finde-dieses-duell-mutable-aho.md`. **Nicht für
  sofortige Umsetzung — Feinschliff für später.**
- **Backlog — Atmosphäre-NPCs langsam horizontal floaten:** jogger,
  radfahrer, postbote, labrador, kind (nicht story-relevant, aber
  klickbar/pinkelbar) sollen sich extrem langsam horizontal durchs Bild
  bewegen statt statisch am pauseAt erscheinen. Kein Walk-Animation-
  Cycle, nur Position-Drift via CSS-Transition oder rAF-Lerp von
  spawnPoint → exitPoint über z.B. 30-60 Sekunden.
  **Mechanik-Konsequenzen (vor Umsetzung prüfen):**
  - NPC-Sprites haben aktuell `pointerEvents: 'none'`, Klicks gehen
    über statische Hotspot-Boxen. Wenn NPC sich bewegt, muss der
    Hotspot mitbewegen (entweder via React-State oder via
    `pointer-events: auto` direkt auf den Sprite legen).
  - `currentRandomEvent.ttl` muss zur Float-Dauer passen (z.B. 40s),
    sonst verschwindet der NPC mitten im Bild.
  - `pauseDurationMs` wird im aktuellen Code nicht genutzt — bei
    Float-Mode würde es zur „still-stehen-am-pauseAt"-Phase, falls
    pauseAt gesetzt ist. Definiere: Float-NPCs haben **kein** pauseAt
    und gleiten von spawn → exit linear.
  - Story-relevante NPCs (passant-becher, seniorin-dackel, anderer-
    hund, taube, röchelieu) bleiben statisch am pauseAt — die brauchen
    einen festen Klickpunkt für Quest-Logik.
  - `pee` und andere Verben auf wandernde NPCs: weiterhin möglich, aber
    User muss schneller klicken bevor NPC vorbei ist.
  Non-destruktiver Vorschlag: neues Feld `float: true` in
  `NPCEventDefinition` + Scene.tsx Render-Pfad branched auf
  `float === true` für linear-interpolated Position. Bestehende NPCs
  bleiben statisch, Float-NPCs werden nach und nach umgestellt.
- **Side-Issue (erledigt):** Quest-Hint Stage 2 in `App.tsx:47` sagt jetzt
  „Wächterin des Weges bezähmen" — das verräterische „(Taube)" ist raus.

---

## 4. Was im aktuellen Chat noch passiert ist

(„Spur" der letzten Iteration für den neuen Chat.)

- **Tor-Visual komplett:** Gate.tsx mit SVG-Stand-In + PNG-Override, 3D-rotateY
  Animation, perspective auf gate-root (war nötig wegen `.scene` filter-stacking),
  Opacity-Fadeout, scene-bg-Crossfade, Knirsch-SFX. User hat zwischenzeitlich
  `gate-left.png`, `gate-right.png` und `scene-bg-gate-open.png` generiert —
  alle drei jetzt im Spiel sichtbar.
- **Tessa/Fufu PNG-Sprites:** Refactor von prozeduralem SVG auf PNG-First mit
  SVG-Fallback. Tessa 25% größer dargestellt (sie ist der größere Hund).
- **MP3-Musik-System:** 6 Tracks ersetzen Chiptune-Loop. Auto-Mapping auf
  Game-State, Crossfade, race-safe. Chiptune-Code intakt aber passiv.
- **Bell-Duell-Content:** 25 Pairs einzeln mit User durchgegangen. EASY-Gruppe
  primär geschärft (Kassel-Lokalisierung, Insider-Witze, knappere Repliken).
  BOSS-Gruppe stark editiert (politisch-medizinischer Doppelwitz, neuere
  aristokratische Diktion). RHYME unverändert.
- **Röchelieu jetzt `defaultScale: 1.5`** (vorher 1.2) für mehr Boss-Präsenz.
- **Portraits 140×140** (vorher 88×88), Buttons 156 breit, Name 11pt.
- `npm run typecheck` und `npm run build` laufen sauber. MP3s und PNG-Assets
  alle im dist/.

---

## 5. Was als nächstes zu tun ist

**Phase 1.9 Rest:**

1. **Röchelieu-Boss V2:** Multi-Dog-Boss-Variante mit 6 Würde-Punkten und
   schwierigerem Pair-Pool. Beide Hunde gegen Röchelieu. (Plan-File:
   `~/.claude/plans/ich-finde-dieses-duell-mutable-aho.md`.)
2. **Dackel + Seniorin nicht visuell synchron:** Companion-Offset feinjustieren
   ODER `npc-seniorin.png` neu rendern mit Dackel im Bild.

**Phase 4 (Polish, später):**
- NPC-Sprite-Sheets (4 Frames Walk-Cycle — aktuell statische Sprites)
- bark-Animation triggern bei „Bellen"-Verb (PNG vorhanden, kein Controller setzt
  derzeit den State)
- Atmosphäre-NPCs floaten (jogger, radfahrer, postbote, labrador, kind) — slow
  horizontal drift via CSS-Transition
- Tor-Animation: `gate-left.png` + `gate-right.png` rotieren bei
  Röchelieu-Spawn — Assets noch nicht generiert, war so geplant
- Foreground-Occlusion-PNG-Overlay (zusätzlich zu Polygon-Occluder)
- Atmosphäre (Wind, Vögel, Pfütze-Reflex)
- NPC-Walk-Animation: aktuell stehen NPCs statisch am pauseAt — Phase 3
  könnte CSS-Transitions spawnPoint → pauseAt → exitPoint einbauen

**Phase 5:** Single-HTML-Build & Deploy.

Vollständiger Plan: `~/.claude/plans/falls-mit-parkplatz-das-tender-curry.md`.

---

## 6. Wenn du ein neuer Claude-Chat bist

Empfohlene Schritt-für-Schritt-Lese-Reihenfolge:

1. Diese Datei (HANDOFF.md) komplett
2. `META_PROMPT.md` §1-3 (Vision, Was bleibt/geht, Stil) und §15 (ChatGPT-Schärfungen)
3. `~/.claude/plans/snuggly-zooming-patterson.md` (Plan)
4. `src/types.ts` (Datenmodell)
5. `src/gameData.ts` (Inhalt — wichtig: 24 Bell-Duell-Paare, Combos, NPCs sind hier)
6. `src/engine.ts` (Logik — `resolve()`, `applyResult()`, `buildDuel()`)
7. `src/App.tsx` (Wiring)

Dann frag den User: „Ich habe das Projekt gelesen. Wir stehen in Phase 1
der V2-Implementierung. Soll ich konkret bei Schritt X weitermachen, oder
hast du eine andere Priorität?"

---

## 7. Wenn du der User bist und einen neuen Chat startest

Tipps für den Code-Anfänger:

**So startest du einen neuen Claude-Code-Chat im Projekt:**

1. Öffne PowerShell.
2. Navigiere zum Projekt:
   ```powershell
   cd "F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK"
   ```
3. Starte Claude Code im Projekt-Ordner:
   ```powershell
   claude
   ```
   (oder wie auch immer du Claude Code startest — der Befehl heißt `claude` in der CLI)
4. Erste Nachricht an Claude:
   > Lies HANDOFF.md, dann sag mir wo wir stehen und schlag den nächsten
   > Schritt vor.

Das war's. Claude weiß dann automatisch alles Wichtige.

**Falls Claude in dem neuen Chat irgendwas nicht weiß:** in HANDOFF.md
und META_PROMPT.md steht die ganze Designentscheidung mit Begründung.

---

## 8. Wichtige Spielregeln für diese Codebasis

- **TypeScript strict ist an** (`tsconfig.json`)
- **Build muss laufen** (`npm run build` vor Commit testen)
- **Niemals Foto-URLs hart in Komponenten** (immer über `src/assets.ts`
  importieren, damit Single-File-Build die Bilder inlinen kann)
- **WebAudio nur nach erstem User-Klick starten** (Autoplay-Policy)
- **Keine Abkürzungen im UI**, immer Vollnamen („Philosophischer Stock"
  nicht „Phil. Stock")
- **Koordinaten in Prozent**, nicht in Pixel
- **Neue Szenen als `SceneDefinition`** in `src/levels/<scene-id>/`,
  nicht hart in React-Komponenten

---

## 9. Quick-Commands

```powershell
# Im Projekt-Ordner, PowerShell
cd "F:\CLAUDE CODE F\FUN\DOG PEE POINT CLICK"

# Falls Node nicht im PATH (z.B. nach Neustart):
$env:Path = "C:\Program Files\nodejs;" + $env:Path

# Dev-Server starten (Live-Reload):
npm run dev

# Production-Build (Multi-File für Hosting):
npm run build

# Single-HTML-Build (für Download/Share):
npm run build:single

# Portable Windows .exe bauen (Standalone-App, läuft ohne Install):
npm run build:exe
# Ergebnis: release/TessaUndFufu-Portable.exe (~113 MB, inkl. Chromium)

# Electron-Schnelltest ohne EXE-Bake (lädt dist-single in Electron-Window):
npm run electron

# TypeScript checken ohne Build:
npm run typecheck

# Vorschau vom Production-Build:
npm run preview

# Git-Stand:
git status
git log --oneline

# Aktuellen Build per Cloudflare-Tunnel teilen:
# (cloudflared liegt unter $env:TEMP\cloudflared.exe)
& "$env:TEMP\cloudflared.exe" tunnel --url http://localhost:5173
```

---

## 10. Bekannte Stolperfallen

- **„npm wird nicht erkannt":** Node.js ist nicht im PATH. Fix:
  `$env:Path = "C:\Program Files\nodejs;" + $env:Path` einmalig in der
  PowerShell-Session.
- **Vite-403 vom Tunnel:** in `vite.config.ts` muss `server.host: true`
  und `server.allowedHosts: true` gesetzt sein (ist bereits drin).
- **CRLF-Warnung von Git:** ignorieren, Windows-typisch, ändert nichts.
- **Bild im Single-File fehlt:** Bild muss aus `src/assets/` über
  `src/assets.ts` importiert sein, nicht aus `public/` referenziert.
- **Bell-Duell startet nicht bei Klick auf Hund:** Verb muss „Bellen"
  oder „Fufu-Blick" sein. „Schau an" oder „Schnüffle an" zeigen nur
  Text.

---

## 11. Verantwortlichkeiten

| Person | Macht                                                       |
|--------|-------------------------------------------------------------|
| User (Dennis)   | KI-Bildgenerierung (Scene + NPCs + Items), Reviews, Style-Entscheidungen |
| Claude          | Code, Architektur, Engine-Logik, prozedurale SVG-Sprites für Hunde, Builds |
| ChatGPT (extern)| Cross-Review der Design-Specs, Architektur-Feedback         |
