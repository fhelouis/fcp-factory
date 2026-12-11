// FCP Factory · elenca le scritte che in italiano restano in inglese (FL.missing()) su tutte le schermate: accesso, software,
// dettaglio di ogni prodotto, patch, documentazione, tutorial, GitHub, novità, impostazioni, ricerca, e i vari stati di sostenitore.
// Dati di prova come scripts/screenshot-app.js (catalogo e news veri, niente server).
// uso (da FCP-FACTORY-app): ../FCP-VIXER-app/node_modules/electron/dist/Electron.app/Contents/MacOS/Electron scripts/lingua-mancanti.js
// esce: test-out/lingua-mancanti.txt (una riga per testo)
const { app, BrowserWindow } = require('electron'); const fs = require('fs'), path = require('path'), os = require('os');
const APP = process.env.FCP_APP_DIR || path.join(__dirname, '..', 'app'), OUT = path.join(__dirname, '..', 'test-out');

function preload(email) {
  const catalog = fs.readFileSync(path.join(APP, 'catalog.json'), 'utf8'), news = fs.readFileSync(path.join(APP, 'news.json'), 'utf8');
  const msgs = fs.existsSync(path.join(APP, 'messages.json')) ? fs.readFileSync(path.join(APP, 'messages.json'), 'utf8') : '{"messages":[]}';
  return `const { contextBridge } = require('electron'); try { localStorage.setItem('fcpFactoryLang', 'it'); localStorage.removeItem('fcpMsgSeen'); } catch (e) {}
const ok = v => () => Promise.resolve(v), CAT = ${catalog}, NEWS = ${news}, MSG = ${msgs};
contextBridge.exposeInMainWorld('factory', { api: 2,
  info: ok({ platform: 'darwin', mode: '', version: '1.0.0', api: 2 }), catalog: ok(CAT), news: ok(NEWS),
  installed: ok({ vixer: '2.4.0', fluid: '1.0.0' }),
  email: ok(${JSON.stringify(email)}), setEmail: ok({ ok: true }), status: ok({ ok: true, known: true, donor: true, products: ['vixer'] }),
  open: ok(true), launch: ok(true), patches: ok({ ok: true, packs: [] }), messages: ok(MSG.messages || []), patchGet: ok({ ok: false }) });`;
}

async function run(email, steps) {
  const pre = path.join(os.tmpdir(), 'factory-i18n-' + Date.now() + '.js'); fs.writeFileSync(pre, preload(email));
  const win = new BrowserWindow({ show: false, width: 1200, height: 900, webPreferences: { offscreen: true, preload: pre, contextIsolation: true, sandbox: false, partition: 'i18n-' + (email ? 'in' : 'out') } });
  await win.loadFile(path.join(APP, 'index.html'));
  const js = s => win.webContents.executeJavaScript(s), wait = ms => new Promise(r => setTimeout(r, ms)), found = new Map();
  for (let i = 0; i < 40 && !(await js('document.body.dataset.ready === "1"')); i++) await wait(150);
  await wait(600);
  const grab = async where => { for (const s of await js('FL.missing()')) if (!found.has(s)) found.set(s, where); };
  for (const [where, code] of steps) { try { await js(code); } catch (e) { console.log('passo', where, e.message); } await wait(500); await grab(where); }
  fs.rmSync(pre, { force: true }); win.destroy(); return found;
}

app.on('window-all-closed', () => {});
app.whenReady().then(async () => {
  try {
    const cat = JSON.parse(fs.readFileSync(path.join(APP, 'catalog.json'), 'utf8'));
    const views = ['soft', 'patches', 'docs', 'tuts', 'github', 'news', 'settings'];
    const status = [['donor', { ok: true, known: true, donor: true, products: ['vixer'] }], ['fluid', { ok: true, known: true, donor: false, products: ['fluid'] }],
      ['free', { ok: true, known: true, donor: false, products: [] }], ['unknown', { ok: true, known: false }], ['offline', { ok: false, error: 'offline' }], ['err', { ok: false, error: 'x' }]];
    const steps = [['start', '1'],
      ...views.map(v => ['view ' + v, `view(${JSON.stringify(v)})`]),
      ...cat.products.map(p => ['detail ' + p.id, `showDetail(${JSON.stringify(p.id)})`]),
      ['search', 'spotOpen().then(() => { const q = document.querySelector("#spotQ"); q.value = "a"; q.dispatchEvent(new Event("input")); })'],
      ...status.map(([k, st]) => ['status ' + k, `document.querySelector("#spot").hidden = true; view("soft"); S.status = ${JSON.stringify(st)}; render()`])];
    const a = await run('tester@example.com', steps), b = await run('', [['login', '1']]);
    for (const [k, v] of b) if (!a.has(k)) a.set(k, v);
    fs.mkdirSync(OUT, { recursive: true });
    const lines = [...a].map(([s, w]) => w + '\t' + s);
    fs.writeFileSync(path.join(OUT, 'lingua-mancanti.txt'), lines.join('\n') + '\n');
    console.log(lines.length, 'testi non tradotti →', path.join(OUT, 'lingua-mancanti.txt'));
  } catch (e) { console.error(e); }
  app.quit();
});
