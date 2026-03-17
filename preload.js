const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    guardarIMC: (datos) => ipcRenderer.invoke('guardar-imc', datos),
    obtenerHistorial: () => ipcRenderer.invoke('leer-historial')
});