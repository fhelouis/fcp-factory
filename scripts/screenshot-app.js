// FCP Factory · screenshot dell'interfaccia (app/) per sito e email, con dati di prova: catalogo e news veri (app/*.json),
// un'email di esempio, stato "sostenitore VIXER" e VIXER / FLUID / PRECISION installati. Non contatta il server e non registra niente.
// uso (da FCP-FACTORY-app): ../FCP-VIXER-app/node_modules/electron/dist/Electron.app/Contents/MacOS/Electron scripts/screenshot-app.js
// esce: ../sito-2.0/img/factory/factory-app-en.jpg e factory-app-it.jpg (1200 x 900, JPEG 86)
const { app, BrowserWindow } = require('electron'); const fs = require('fs'), path = require('path'), os = require('os');
const APP = path.join(__dirname, '..', 'app'), OUT = path.join(__dirname, '..', '..', 'sito-2.0', 'img', 'factory');
const W = 1200, H = 900; // la pagina e' larga al massimo ~1150 px: cosi' non resta vuoto a destra

function preload(lang) { // finto window.factory: stesse funzioni di preload.js, dati fissi
  const catalog = fs.readFileSync(path.join(APP, 'catalog.json'), 'utf8'), news = fs.readFileSync(path.join(APP, 'news.json'), 'utf8');
  return `const { contextBridge } = require('electron'); try { localStorage.setItem('fcpFactoryLang', ${JSON.stringify(lang)}); } catch (e) {}
const ok = v => () => Promise.resolve(v), CAT = ${catalog}, NEWS = ${news};
contextBridge.exposeInMainWorld('factory', { api: 2,
  info: ok({ platform: 'darwin', mode: '', version: '1.0.0' }), catalog: ok(CAT), news: ok(NEWS),
  installed: ok(Object.fromEntries(CAT.products.filter(p => /^(vixer|fluid|precision)$/.test(p.id)).map(p => [p.id, p.version]))),
  email: ok('tester@example.com'), setEmail: ok({ ok: true }), status: ok({ ok: true, known: true, donor: true, products: ['vixer'] }),
  open: ok(true), launch: ok(true), patches: ok({ ok: true, packs: [] }), messages: ok([]), patchGet: ok({ ok: false }) });`;
}

async function shot(lang) {
  const pre = path.join(os.tmpdir(), 'factory-shot-preload-' + lang + '-' + Date.now() + '.js'); fs.writeFileSync(pre, preload(lang));
  const win = new BrowserWindow({ show: false, width: W, height: H, useContentSize: true, backgroundColor: '#1d1a1b',
    webPreferences: { offscreen: true, preload: pre, contextIsolation: true, sandbox: false, partition: 'shot-' + lang } });
  await win.loadFile(path.join(APP, 'index.html')); // la lingua la salva il preload prima di lang.js
  for (let i = 0; i < 40; i++) { if (await win.webContents.executeJavaScript('document.body.dataset.ready === "1" && !!document.body.dataset.st')) break; await new Promise(r => setTimeout(r, 150)); }
  await new Promise(r => setTimeout(r, 900)); // immagini e icone
  const img = await win.webContents.capturePage({ x: 0, y: 0, width: W, height: H });
  const f = path.join(OUT, 'factory-app-' + lang + '.jpg'); fs.writeFileSync(f, img.resize({ width: W }).toJPEG(86));
  console.log(lang + ':', f, fs.statSync(f).size, 'byte'); fs.rmSync(pre, { force: true }); win.destroy();
}

app.on('window-all-closed', () => {}); // chiusa la finestra EN l'app non deve uscire prima della IT
app.whenReady().then(async () => { try { await shot('en'); await shot('it'); } catch (e) { console.error(e); } app.quit(); });
