// Ruta Brava para Steam: abre el mismo index.html del navegador en una ventana de escritorio (Electron)
const { app, BrowserWindow } = require('electron');
const path = require('path'), fs = require('fs');
let steam = null;
try { steam = require('steamworks.js').init(Number(process.env.STEAM_APP_ID || 480)); } catch (e) { console.log('Steam no disponible:', e.message); }
app.commandLine.appendSwitch('enable-unsafe-webgpu'); // listo para WebGPU cuando migremos
app.commandLine.appendSwitch('ignore-gpu-blocklist');
function win() {
  const w = new BrowserWindow({ width: 1600, height: 900, fullscreen: true, backgroundColor: '#000',
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true } });
  const local = path.join(process.resourcesPath || __dirname, 'juego', 'index.html');
  w.loadFile(fs.existsSync(local) ? local : path.join(__dirname, '..', 'index.html'));
  w.setMenuBarVisibility(false);
}
app.whenReady().then(win);
app.on('window-all-closed', () => app.quit());
const { ipcMain } = require('electron');
ipcMain.handle('logro', (_e, id) => { try { return steam ? steam.achievement.activate(id) : false; } catch (_) { return false; } });
ipcMain.handle('nombre', () => { try { return steam ? steam.localplayer.getName() : null; } catch (_) { return null; } });
