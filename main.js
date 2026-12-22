const { app, BrowserWindow } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let serverProc = null;
let win = null;

function resolveServerScript() {
  const packaged = path.join(process.resourcesPath, 'server', 'index.js');
  const local = path.join(__dirname, '..', 'server', 'index.js');
  return app.isPackaged ? packaged : local;
}

function startServer() {
  const serverScript = resolveServerScript();
  serverProc = spawn(process.execPath, [serverScript], {
    env: {
      ...process.env,
      PORT: '3000',
      ELECTRON_RUN_AS_NODE: '1'
    },
    stdio: 'ignore',
    windowsHide: true
  });
}

function createWindow() {
  win = new BrowserWindow({
    fullscreen: true,
    frame: false,
    autoHideMenuBar: true,
    backgroundColor: '#ffffff',
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });
  win.loadURL('http://localhost:3000/?role=view');
}

app.whenReady().then(() => {
  startServer();
  setTimeout(createWindow, 900);
});

app.on('window-all-closed', () => {
  if (serverProc) serverProc.kill();
  if (process.platform !== 'darwin') app.quit();
});
