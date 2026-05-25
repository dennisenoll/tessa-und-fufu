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
Easter Eggs, WebAudio-Chiptune. Single-HTML-Build funktioniert. Cloudflared-
Tunnel war zuletzt aktiv unter `https://advantage-violations-felt-mapping.trycloudflare.com`
(läuft solange der Rechner an ist und der Tunnel-Prozess lebt).

**V1 hat aber bekannte Schwächen** (Foto statt LucasArts-Look, statische
Hunde-Thumbnails statt Sprites, Text-Floater statt animierte NPCs,
Hotspot-Boxen verrutscht, Buchstaben-Glyphen im Inventar). Siehe
META_PROMPT.md §2 für die komplette Liste.

**V2 ist designt, noch nicht implementiert.** Der Plan steht in
META_PROMPT.md und ~/.claude/plans/snuggly-zooming-patterson.md.

ChatGPT hat Cross-Feedback gegeben (siehe META_PROMPT.md §15) und
Architektur-Punkte verschärft: LevelDefinition-Schema, Occluder-Layer,
AssetManifest, Dev-Editor als Pflichtfeature, normalisierte Prozent-
Koordinaten, Gate als veränderbares Objekt, NPC mit mindestens 2-4
Animationsframes statt Slide-Animation.

---

## 4. Was im aktuellen Chat noch passiert ist

(Dieser Abschnitt ist die „Spur" der letzten Iteration, damit ein neuer
Chat weiß was schon angefasst wurde.)

- Inventar-Namen auf Vollnamen umgestellt (keine Abkürzungen mehr im
  `gameData.ts`)
- META_PROMPT.md um §15 „ChatGPT-Schärfungen" erweitert
- Foundation-Module skizziert in `src/types.ts` und `src/walkbox.ts`
  (Schema + Mathematik, noch keine Anbindung an Komponenten)
- Plan-File mit Phase-1-Scope und offenen Punkten geupdatet

Nichts davon hat das laufende V1 kaputt gemacht — Build und Dev-Server
laufen weiter.

---

## 5. Was als nächstes zu tun ist

**Phase 1 (Engine + Architektur, asset-unabhängig):**

1. `src/levels/parkplatz/{level,assets,hotspots,events,quest}.ts` anlegen
   und `SceneDefinition`-Schema aus types.ts befüllen mit dem aktuellen
   Inhalt aus `gameData.ts` (Hotspots, Events, Quest-Steps)
2. `src/sprite/TessaSprite.tsx` und `FufuSprite.tsx` — prozedurale SVG-
   Hunde mit Idle / Walk(4 Richtungen) / Bark
3. `src/hooks/useWalk.ts` — Walk-to-Target mit A* aus walkbox.ts
4. `src/scene/HotspotEditor.tsx` — Strg+H / Strg+E / Strg+S Dev-Modus
   (Pflichtfeature laut ChatGPT-Feedback)
5. `src/scene/AssetManifest.ts` — Validierung welche Assets fehlen
6. `App.tsx` `executeAction` so refaktorieren, dass auf Walk-Promise
   gewartet wird
7. `Scene.tsx` umbauen auf neue Layer-Struktur (Background, NPCs,
   Occluder-Foreground, Hotspots, Dogs)

**Phase 2 (User-Aufgabe, parallel):**

Der User generiert mit den Prompts aus META_PROMPT.md §4.1-4.20 die
Bilder:
- `src/assets/scene-bg.png` (1920×1200, leer von Charakteren)
- `src/assets/scene-foreground-occlusion.png` (RGBA, nur Vordergrund-
  Maske über Pfeiler/Tor/Geländer/Bank — Rest transparent)
- 10 NPC-PNGs (`npc-*.png`, 256×256, RGBA)
- 9 Item-Icons (`item-*.png`, 128×128, RGBA)
- 1 Prop-Bild (`prop-knochen.png`)

Zusätzlich erwogen (ChatGPT-Feedback): `gate-left.png` / `gate-right.png`
als animierbare Torflügel.

**Phase 3-5:** Asset-Integration, Atmosphäre, Build, Deploy. Details in
META_PROMPT.md §12.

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
