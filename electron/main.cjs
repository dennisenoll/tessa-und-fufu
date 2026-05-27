// Electron main process — wraps the single-HTML build in a Chromium window.
// The game itself (src/) knows nothing about Electron and doesn't need to.
const { app, BrowserWindow, Menu } = require('electron');
const path = require('node:path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    title: 'Tessa & Fufu: Benutze Fell mit Wiese',
    backgroundColor: '#1c1a30',
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  // Remove the default menubar entirely (Alt-key still toggles auto-hidden
  // menu if not nulled).
  Menu.setApplicationMenu(null);

  // Load the production single-HTML build. Path resolves from this file's
  // location: electron/main.cjs → ../dist-single/index.html
  win.loadFile(path.join(__dirname, '..', 'dist-single', 'index.html'));
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    // macOS: re-create window when dock icon clicked and no windows open.
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  // On macOS apps usually stay open even after all windows close. On
  // Windows/Linux quit when the last window closes.
  if (process.platform !== 'darwin') app.quit();
});
