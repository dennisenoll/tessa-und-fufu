# Tessa & Fufu — online bringen

Drei Wege, sortiert nach Aufwand. Die ersten beiden brauchen keinen Account.

---

## Weg 1 (Null Reibung): Eine einzelne HTML-Datei verteilen

Du hast nach dem Build im Ordner `dist-single/` genau **eine** Datei:

```
dist-single/index.html   (~1.1 MB, enthält Bilder + Code + Musik-Engine)
```

**Was du damit machen kannst:**

- **Per E-Mail / Messenger schicken**: Empfänger speichert die Datei, Doppelklick → spielt im Browser.
- **In eine Cloud (Dropbox/Drive/OneDrive) legen** und den Freigabe-Link teilen.
- **Auf jeden Webserver hochladen** (FTP, Strato, all-inkl, etc.) — ein einziges File.
- **Lokal spielen**: Doppelklick öffnet sie im Standardbrowser. Keine Internetverbindung nötig (nur die Google-Font lädt nach, sonst tut alles offline).

So baust du sie neu:

```powershell
npm run build:single
```

Tipp: benenne die Datei vor dem Verteilen um, z. B. `tessa-und-fufu.html`.

---

## Weg 2 (Null Account): Drag & Drop auf Netlify Drop

1. Build erzeugen:
   ```powershell
   npm run build
   ```
   Das macht den Ordner `dist/`.
2. Im Browser **https://app.netlify.com/drop** öffnen.
3. Den **kompletten `dist/`-Ordner** auf die Seite ziehen.
4. Netlify gibt dir nach ~10 Sekunden eine URL wie `https://random-name-12345.netlify.app` — fertig.

Diese URL kannst du teilen. Ohne Anmeldung ist sie ein paar Tage gültig. Mit kostenlosem Account dauerhaft + eigene Subdomain wählbar.

---

## Weg 3 (Dauerhaft & professionell): GitHub Pages mit Auto-Deploy

Bei jedem `git push` baut GitHub automatisch und veröffentlicht. Einmaliges Setup:

### A. GitHub-Repo anlegen

1. Auf https://github.com/new ein neues, **öffentliches** Repo erstellen (z. B. `tessa-und-fufu`). **Nicht** „initialize with README" anhaken.
2. GitHub zeigt dir Kommandos. Bei dir lokal:
   ```powershell
   git remote add origin https://github.com/DEIN-USERNAME/tessa-und-fufu.git
   git push -u origin main
   ```
3. Beim ersten Push fragt Git nach Login. Falls du noch keinen Personal Access Token hast: https://github.com/settings/tokens (classic, scope `repo`) → als Passwort eingeben.

### B. GitHub Pages aktivieren

1. Im Repo auf **Settings → Pages**.
2. Unter **Source**: „GitHub Actions" wählen (nicht „Deploy from branch").
3. Speichern. Damit aktivierst du den Workflow `.github/workflows/deploy.yml`, der schon im Repo liegt.

### C. Erstmal pushen, dann fertig

Der nächste `git push` (oder du klickst im Tab **Actions** auf „Run workflow") triggert den Build. Nach ~1 Minute ist deine URL erreichbar:

```
https://DEIN-USERNAME.github.io/tessa-und-fufu/
```

Ab jetzt: jede Änderung committen + pushen → Live-Seite aktualisiert sich automatisch.

---

## Bonus: itch.io (für die Indie-Game-Community)

itch.io ist Heimat tausender SCUMM-Klone und Browser-Games. Kostenlos hochladen, Spielcover hinzufügen, Beschreibung schreiben — fertige Spieleseite mit Bewertungssystem.

1. Account auf https://itch.io anlegen.
2. Build:
   ```powershell
   npm run build
   ```
3. `dist/` als ZIP packen (`dist.zip`).
4. itch.io → Dashboard → „Create new project".
5. **Kind of project**: HTML.
6. **Upload files**: `dist.zip` hochladen, danach „This file will be played in the browser" ankreuzen.
7. **Viewport dimensions**: 1280 × 720 (oder „mobile friendly").
8. Speichern, dann „Edit project" → „View page".

---

## Während du entwickelst

```powershell
npm run dev
```

Lokaler Dev-Server auf http://localhost:5173 mit Live-Reload. Beim Speichern jeder Quelldatei lädt der Browser neu.

```powershell
npm run typecheck
```

TypeScript-Check ohne Build (schnell).

```powershell
npm run preview
```

Lokales Vorschau vom Production-Build (zum Testen, ob die gebaute Version genauso läuft wie der Dev-Server).

---

## Welcher Weg für was

| Ziel                                                  | Empfehlung   |
|-------------------------------------------------------|--------------|
| Schnell jemandem schicken, der das Spiel mal anspielt | **Weg 1**    |
| Anonyme Test-URL zum Vorzeigen                        | **Weg 2**    |
| Eigene Dauer-URL, ggf. eigene Domain                  | **Weg 3**    |
| In einer Spielecommunity vorstellen                   | **Bonus**    |

Alle vier Wege funktionieren mit demselben Code. Du musst nichts umbauen.
