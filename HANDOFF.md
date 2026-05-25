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

**V2 Phase 1 ist umgesetzt** (Engine-Foundation, asset-unabhängig). Konkret:
- Neues Level-Schema `src/levels/parkplatz/{level,assets,hotspots,events,quest}.ts`
- Prozedurale SVG-Hunde `src/sprite/{Tessa,Fufu}Sprite.tsx` mit
  Idle/Walk-4-Richtungen/Bark
- Pathfinding-Hook `src/hooks/useWalk.ts` mit A* aus `walkbox.ts`
- Hotspot-/Walkbox-Editor `src/scene/HotspotEditor.tsx`
  (Ctrl+H/W/O/E/S, Pflichtfeature)
- AssetManifest mit Live-Validierung `src/scene/AssetManifest.ts` +
  `AssetStatusOverlay.tsx`
- NPCSprite + ItemIcon generische Wrapper mit PNG/SVG-Fallback
- App.tsx `executeAction` ist async, wartet auf Walk-Promise zum
  `interactionPoint` bevor die Aktion ausgeführt wird
- Scene.tsx umgebaut: Layer-Struktur, neue Hotspot-Koordinaten auf
  scene-bg.png (16:9) kalibriert, alte Foto-Thumbnails entfernt
- Inventory.tsx verwendet ItemIcon mit Glyph-Fallback

**Was vom Plan offen ist (Phase 2-5):**
- Phase 2: User generiert die echten KI-Assets nach ASSET_PROMPTS.md
  Priorität A (Minimal-Set: scene-bg + 5 NPCs + 2 Props)
- Phase 3: Hotspots/Walkbox am neuen Bild per HotspotEditor feintunen,
  NPC-Spawn-Walks animieren
- Phase 4: Polish (NPC-Sprite-Sheets, Tor-Animation, Atmosphäre)
- Phase 5: Single-HTML-Build & Deploy

ChatGPT hat Cross-Feedback gegeben (siehe META_PROMPT.md §15 und
`~/.claude/plans/falls-mit-parkplatz-das-tender-curry.md` Architektur-
Entscheidungen 1-10) — alle Punkte sind in Phase 1 implementiert oder
explizit als Phase-4-nice-to-have deklariert.

---

## 4. Was im aktuellen Chat noch passiert ist

(Dieser Abschnitt ist die „Spur" der letzten Iteration, damit ein neuer
Chat weiß was schon angefasst wurde.)

- Plan `~/.claude/plans/falls-mit-parkplatz-das-tender-curry.md`
  geschrieben (Phase-1-Architektur mit ChatGPT-Punkten 1-10 abgehandelt)
- 12 neue Files für Phase 1 angelegt, 4 bestehende erweitert
- `scene-bg.png` (1920×1080) wurde vom User generiert und liegt unter
  `src/assets/`
- `ASSET_PROMPTS.md` umstrukturiert: Priorität A (Minimal-Set, ~8 Assets)
  vor Priorität B (kann komplett entfallen)
- `npm run typecheck` und `npm run build` laufen sauber

---

## 5. Was als nächstes zu tun ist

**Phase 2 (User-Aufgabe — Assets generieren, Priorität A):**

In dieser Reihenfolge nach `src/assets/` ablegen:
1. ✅ `scene-bg.png` (1920×1080, schon da)
2. `npc-passant.png`
3. `npc-seniorin.png`
4. `npc-dackel.png`
5. `npc-taube.png`
6. `npc-roechelieu.png`
7. `prop-knochen.png`
8. `prop-kaffeebecher-dropped.png`

Prompts: siehe `ASSET_PROMPTS.md`. Restliche Assets sind Priorität B und
können komplett entfallen.

**Phase 3 (Integration — wenn Assets da):**
- HotspotEditor (Ctrl+H im Dev) zum Feintunen der Hotspot-Koordinaten
  auf dem neuen scene-bg.png nutzen, Ctrl+S exportiert ins Clipboard,
  Snippet zurück in `src/levels/parkplatz/hotspots.ts` paste
- NPC-Walk-Animation: aktuell stehen NPCs statisch am pauseAt. In Phase 3
  CSS-Transitions vom spawnPoint zum pauseAt einbauen
- Inventory-Icons: wenn item-*.png-Files generiert wurden, automatisch
  via AssetManifest geladen — sonst SVG-Glyph-Fallback

**Phase 4 (Polish):**
- NPC-Sprite-Sheets (4 Frames Walk)
- Tessa/Fufu PNG-Sprites (statt prozedural)
- Tor-Animation (gate-left/right rotieren bei Röchelieu-Spawn)
- Foreground-Occlusion-PNG-Overlay (zusätzlich zu Polygon-Occluder)
- Atmosphäre (Wind, Vögel, Pfütze-Reflex)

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
