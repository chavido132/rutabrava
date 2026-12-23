// Puente seguro: el juego llama window.STEAM.logro('ID') y aquí se manda a Steam
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('STEAM', {
  logro: id => ipcRenderer.invoke('logro', id),
  nombre: () => ipcRenderer.invoke('nombre')
});
