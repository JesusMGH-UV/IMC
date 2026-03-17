const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

const pathArchivo = path.join(app.getPath('userData'), 'historial.json');

function createWindow() {
    const win = new BrowserWindow({
        width: 600,
        height: 500,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
        }
    });
    win.loadFile('index.html');
}

ipcMain.handle('leer-historial', () => {
    if (!fs.existsSync(pathArchivo)) return [];
    const contenido = fs.readFileSync(pathArchivo, 'utf8');
    return JSON.parse(contenido);
});

ipcMain.handle('guardar-imc', (event, nuevoRegistro) => {
    let historial = [];
    if (fs.existsSync(pathArchivo)) {
        historial = JSON.parse(fs.readFileSync(pathArchivo, 'utf8'));
    }
    historial.push(nuevoRegistro);
    fs.writeFileSync(pathArchivo, JSON.stringify(historial, null, 2));
    return historial;
});

app.whenReady().then(createWindow);