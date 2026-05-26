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

**V1 ist fertig und läuft.** Komplett spielbare Quest, 24 Bell-Duelle, alle
Easter Eggs, WebAudio-Chiptune. Single-HTML-Build funktioniert.

**V2 Phasen 1, 1.5, 1.6, 1.7, 1.8 und 1.9-Teilbundle sind umgesetzt** —
Spiel ist durchspielbar von Stage 0 bis Stage 4. Aktueller Stand:

- Engine-Foundation komplett: Level-Schema (`src/levels/parkplatz/*`),
  prozedurale SVG-Hunde, A*-Pathfinding (`useWalk`), HotspotEditor
  (Ctrl+Shift+H/W/O/E/S), AssetManifest mit Live-Validierung
- Story-Premise „Tor öffnen → Park → Knochen holen" implementiert;
  Quest-Hints sind narrativ verkettet und führend statt SCUMM-vage
- Item-Namen philosophisch konsistent (Tessas FLAUSCHE-Fell, Sokratische
  Socke, Sokratischer Stockphilosoph, Kaffeebecher der Erleuchtung)
- Dynamische Hint-Texte für Info-Tafel, Schild und Tor je nach
  Quest-Stage
- Hund-zu-Hund-Interaktion mit Achievements „Symbiose der
  Persönlichkeiten" und „Gegenseitiges Vertrauen"
- „Gehe zu" via Click auf leeren Hintergrund (mit Walkbox-Bypass im
  Editor-Modus)
- Multi-NPC-Companion-System (Seniorin + Dackel zusammen)
- NPC-Größen-Skalierung: Menschen `defaultScale: 1.8`, Tiere 1.0,
  Röchelieu 1.2
- Jogger + Postbote haben jetzt `pauseAt` → sichtbar
- Röchelieu-Position synchronisiert mit Hotspot-Klickbox; ID-Mismatch
  (`roechelieu-arrives` vs `röchelieu-arrives`) gefixt → Boss erscheint
  jetzt nach Stage-3-Trigger
- KI-Assets vom User: `scene-bg.png`, 11 NPCs, 3 Props, 9 Item-Icons,
  `fx-flauschwiese.png`, Occlusion-Maske, **NEU:** `tessa-portrait.png`
  und `fufu-portrait.png` (noch nicht in UI integriert)
- CSS-Fix: scene füllt den Container mit `background-size: 100% 100%`
  statt cover (kein Crop, leichte Streckung wenn Container ≠ 16:9)
- **Phase 1.9 (Teilbundle, Punkte 2/5/6):**
  - NPC-Pfützen-Overlap behoben: passant, labrador, anderer-hund, taube
    haben jetzt pauseAt-x ≥ 50 (raus aus Pfütze x:23.7-43.6); ihre
    Hotspot-Rects und interactAt-Punkte sind außerhalb der Pfütze
  - Portrait-PNGs (tessa-portrait.png, fufu-portrait.png) sind in der UI
    integriert: 88×88 statt 60×60, Portrait-Spalte breiter (Grid
    0.9/1.1/1.3), bottom-row min-height 220, name 10pt
  - Alte ungenutzte tessa.jpg/fufu.jpg-Imports entfernt (-333 kB Bundle)
  - Vertrauen-Gating: „Bellen" auf den fremden Hund startet das Würde-
    Duell jetzt nur, wenn Achievement „Gegenseitiges Vertrauen" schon
    erspielt wurde (= beide Hunde haben einander geschnüffelt). Sonst
    schickt der Hund euch erst zurück zum Schnüffeln. Quest-Hint und
    Info-Tafel-Text spiegeln das.

**Was vom Plan offen ist:**
- **Phase 1.9 (Rest, Punkte 1/3/4)** — siehe §5 unten
- **Phase 4** (Polish): NPC-Sprite-Sheets (4-Frame Walk), Tessa/Fufu
  PNG-Sprites, **Tor-Öffnungs-Animation** (`gate-left.png` +
  `gate-right.png` — Assets noch nicht generiert, war so geplant),
  PNG-Foreground-Occlusion, Atmosphäre (Wind, Vögel, Pfütze-Reflex)
- **Phase 5**: Single-HTML-Build & Deploy (Anmerkung: User hat
  klargestellt, dass das Spiel **niemals öffentlich deployt** wird —
  Single-HTML-Build bleibt also für Privat-Sharing relevant, kein
  Hosting auf Netlify/GitHub Pages)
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
- **Side-Issue (Mini-Fix):** Quest-Hint Stage 2 in `App.tsx:47` verrät
  die Lösung des Wächterin-Rätsels („Wächterin (Taube) bezähmen" → das
  „(Taube)" weglassen). Details auch im Bell-Duell-Plan-File §Side-Issue.

---

## 4. Was im aktuellen Chat noch passiert ist

(„Spur" der letzten Iteration für den neuen Chat.)

- **Phase 1.7 — Quest-Rework:** Story-Premise „Tor öffnen", Item-
  Umbenennungen, dynamische Schilder-/Tafel-Texte, `gateOpen`-Flag,
  Knochen-Hotspot hinter Tor verschoben, 3 statt 4 Sub-Quests in
  Stage 2.
- **Phase 1.8 — Playtest-Bundle:** NPC-Größen-Skalierung für Menschen,
  Jogger+Postbote pauseAt, Multi-NPC-Companion-Schema (Dackel beim
  Seniorin-Event), Röchelieu-Position auf Hotspot abgestimmt, Combine-
  Fehlertext verbessert, Asset-Größen-Commitment in ASSET_PROMPTS.md.
- **Röchelieu ID-Hotfix:** `events.ts` und `quest.ts` benutzten
  `roechelieu-arrives` (oe) statt `röchelieu-arrives` (ö, Konvention im
  Rest des Codes). Wurde im Lookup nicht gefunden → Boss erschien
  nie sichtbar. Gefixt.
- **CSS-Fix für scene-bg:** zwei Iterationen — aspect-ratio-Versuch hat
  scene auf 0 kollabieren lassen (kein Bild sichtbar), zurück auf
  `width/height: 100%` + `background-size: 100% 100%`. Tradeoff: leichte
  Streckung wenn Container ≠ 16:9, dafür kein Crop und Hotspots passen.
- `npm run typecheck` und `npm run build` laufen sauber.
- Spiel ist von Anfang bis Stage 4 durchspielbar.

---

## 5. Was als nächstes zu tun ist

**Phase 1.9 — Playtest-Bundle 2** (Punkte 2, 5, 6 sind erledigt,
siehe §3 oben — hier nur noch der Rest):

1. **Tor öffnet sich visuell nicht** — Phase-4-Asset (gate-left/right)
   noch nicht generiert. Workaround: knochen-prop mit CSS-Glow/Pulse
   sichtbarer machen, oder Tor-Hotspot visuell hervorheben.
3. **Röchelieu-Boss: beide Hunde gegen ihn, härtere Pairs** — Multi-Dog-
   Boss-Variante mit 6 Würde-Punkten und schwierigeren Pair-Pool.
4. **Dackel + Seniorin nicht visuell synchron** — Companion-Offset
   feinjustieren ODER `npc-seniorin.png` neu generieren mit Dackel
   im Bild.

**Phase 4 (Polish, später):**
- NPC-Sprite-Sheets (4 Frames Walk)
- Tessa/Fufu PNG-Sprites (statt prozedural)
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
