// FCP Factory · icona 1024 PNG da VIXER/brand/factory/factory-icon.svg (anche build/icon.png per l'app e l'installer).
// uso (da FCP-FACTORY-app): ../FCP-VIXER-app/node_modules/electron/dist/Electron.app/Contents/MacOS/Electron scripts/brand-png.js
const { app, BrowserWindow } = require('electron'); const fs = require('fs'), path = require('path');
const B = path.join(__dirname, '..', '..', 'brand', 'factory');
app.whenReady().then(async () => {
  const win = new BrowserWindow({ show: false, width: 1024, height: 1024, useContentSize: true, transparent: true, backgroundColor: '#00000000', webPreferences: { offscreen: true } });
  const tmp = path.join(require('os').tmpdir(), 'factory-icon-' + Date.now() + '.html');
  fs.writeFileSync(tmp, '<meta charset=utf-8><style>html,body{margin:0;background:transparent}</style>' + fs.readFileSync(path.join(B, 'factory-icon.svg'), 'utf8'));
  await win.loadFile(tmp); fs.rmSync(tmp, { force: true }); await new Promise(r => setTimeout(r, 700));
  const png = (await win.webContents.capturePage({ x: 0, y: 0, width: 1024, height: 1024 })).toPNG();
  fs.writeFileSync(path.join(B, 'factory-icon-1024.png'), png); fs.writeFileSync(path.join(__dirname, '..', 'build', 'icon.png'), png);
  console.log('icona 1024:', png.length, 'byte'); app.quit();
});
