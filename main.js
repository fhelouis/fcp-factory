// FCP Factory · "guscio" (richiesta dell'utente 01/12/2026: interfaccia aperta da internet, aggiornabile in remoto).
// L'interfaccia (HTML/JS/CSS + catalog.json + news.json) vive su https://felicianochiriaco.it/factory/ : Feliciano la aggiorna
// caricando i file con FileZilla e tutte le app la ricaricano al prossimo avvio. Senza rete si apre la copia inclusa (app/).
// Il guscio da' alla pagina solo le funzioni di preload.js, e SOLO se la pagina viene da BASE o dalla copia inclusa.
// Lo stato dell'email si legge dal server in SOLA LETTURA (azione "status"). Niente pagamenti, niente installazioni.
// 03/12/2026 (decisione dell'utente): l'email e' OBBLIGATORIA per usare qualsiasi software FCP. Senza email la pagina mostra solo
// l'accesso e il guscio non da' catalogo, novita', patch ne' avvio delle app. Dopo l'accesso e a ogni avvio il guscio invia
// "register" (product "factory") in sottofondo: offline si entra lo stesso e l'invio si ritenta al prossimo avvio.
// Specifica: FCP_ECOSYSTEM/PROJECT/ARCHITECTURE.md, sezione "FCP Factory".
// avvio in sviluppo (da VIXER/FCP-FACTORY-app): ../FCP-VIXER-app/node_modules/electron/dist/Electron.app/Contents/MacOS/Electron .
const { app, BrowserWindow, ipcMain, shell, net, session } = require('electron');
const fs = require('fs'), path = require('path'), crypto = require('crypto'), os = require('os');
const { pathToFileURL } = require('url');

app.setName('FCP Factory');
if (process.env.FCP_USERDATA) app.setPath('userData', process.env.FCP_USERDATA); // solo test: profilo separato
const SHELL_API = 3; // versione delle funzioni offerte alla pagina (la pagina remota la legge con factory.api)
const BASE = process.env.FCP_FACTORY_URL || 'https://felicianochiriaco.it/factory/'; // interfaccia remota (finisce con /)
const PATCHES = process.env.FCP_FACTORY_PATCHES || 'https://felicianochiriaco.it/download/patches/';
const SERVER = process.env.FCP_FACTORY_SERVER || 'https://script.google.com/macros/s/AKfycbzcNs9qtD67_cmCjNOPdhsZIZLbBZHByu_RTJFM9QLEScBsRMWdf1kpXIr1FefgTRA/exec';
const APPS_DIR = process.env.FCP_APPS_DIR || '/Applications';
const NOOPEN = !!process.env.FCP_FACTORY_NOOPEN; // test: registra cosa si aprirebbe invece di aprirlo
const LOCAL = path.join(__dirname, 'app'), LOCAL_URL = pathToFileURL(LOCAL + path.sep).href;
global.__opened = []; global.__mode = '';

// pagina fidata: l'interfaccia remota (stessa origine e percorso di BASE) o la copia inclusa
const trusted = u => typeof u === 'string' && (u.startsWith(BASE) || u.startsWith(LOCAL_URL));
const guard = fn => async (e, ...a) => { const u = e.senderFrame && e.senderFrame.url; if (!trusted(u)) throw new Error('untrusted page'); return fn(...a); };

const rdLocal = f => { try { return JSON.parse(fs.readFileSync(path.join(LOCAL, f), 'utf8')); } catch (e) { return null; } };
async function getJson(url, ms = 8000) {
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), ms);
  try { const r = await net.fetch(url, { signal: ctrl.signal, cache: 'no-store' }); if (!r.ok) throw new Error('HTTP ' + r.status); return await r.json(); } finally { clearTimeout(t); }
}
// catalogo e news: dal sito quando la pagina e' remota, altrimenti (o se il sito non risponde) dalla copia inclusa
let CATALOG = rdLocal('catalog.json') || { products: [] };
// cache offline: l'ultima copia ricevuta dal sito resta nel profilo e vale senza rete; la copia inclusa e' l'ultima risorsa
const cacheFile = f => path.join(app.getPath('userData'), 'cache-' + f.replace(/[^\w.-]/g, '_'));
async function remoteOr(file) {
  try { const j = await getJson(BASE + file); try { fs.writeFileSync(cacheFile(file), JSON.stringify(j)); } catch (e) {} return j; } catch (e) {}
  try { return JSON.parse(fs.readFileSync(cacheFile(file), 'utf8')); } catch (e) {}
  return rdLocal(file);
}

const cfgFile = () => path.join(app.getPath('userData'), 'factory.json');
const readCfg = () => { try { return JSON.parse(fs.readFileSync(cfgFile(), 'utf8')) || {}; } catch (e) { return {}; } };
const writeCfg = c => { try { fs.mkdirSync(path.dirname(cfgFile()), { recursive: true }); fs.writeFileSync(cfgFile(), JSON.stringify(c, null, 1)); } catch (e) {} };
const validEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const signed = () => validEmail(readCfg().email || ''); // email obbligatoria (03/12/2026): senza, il guscio non da' dati ne' azioni

// registro di chi usa FCP Factory (azione "register" di server/Code.gs, stesso foglio degli altri software). Mai bloccante.
function deviceId() { // identificativo casuale di questa installazione (nessun dato del computer), come in VIXER
  const f = path.join(app.getPath('userData'), 'dispositivo.txt');
  try { const v = fs.readFileSync(f, 'utf8').trim(); if (v) return v; } catch (e) {}
  const v = crypto.randomUUID().slice(0, 8); try { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, v); } catch (e) {} return v;
}
const osLabel = () => `${process.platform === 'darwin' ? 'macOS' : process.platform === 'win32' ? 'Windows' : process.platform} ${os.release()} ${process.arch}`;
async function register() {
  const c = readCfg(); if (!validEmail(c.email || '')) return { ok: false, error: 'no_email' };
  const lang = /^(en|it)$/.test(c.lang || '') ? c.lang : (String(app.getLocale() || '').toLowerCase().startsWith('it') ? 'it' : 'en');
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 8000);
  try {
    const r = await net.fetch(SERVER, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, signal: ctrl.signal,
      body: JSON.stringify({ action: 'register', product: 'factory', email: c.email, device: deviceId(), version: app.getVersion(), os: osLabel(), lang }) });
    const j = await r.json();
    if (j && j.ok) { const n = readCfg(); if (n.email === c.email) { n.registered = new Date().toISOString(); writeCfg(n); } }
    return j || { ok: false, error: 'server' };
  } catch (e) { return { ok: false, error: 'offline' }; } finally { clearTimeout(t); } // offline: si ritenta al prossimo avvio
}

// versione installata (Mac): Info.plist dell'app in /Applications, solo lettura
function installed() {
  const out = {};
  for (const p of CATALOG.products || []) {
    if (!p.appName || (process.platform !== 'darwin' && !process.env.FCP_APPS_DIR)) continue;
    const plist = path.join(APPS_DIR, p.appName + '.app', 'Contents', 'Info.plist');
    try { const m = fs.readFileSync(plist, 'utf8').match(/<key>CFBundleShortVersionString<\/key>\s*<string>([^<]+)<\/string>/); out[p.id] = m ? m[1] : '?'; } catch (e) {}
  }
  return out;
}

// stato dal server: SOLO l'azione "status" (non scrive nel foglio). Qualsiasi errore = stato non disponibile, mai un blocco.
async function status() {
  const email = readCfg().email; if (!email) return { ok: false, error: 'no_email' };
  const ctrl = new AbortController(); const t = setTimeout(() => ctrl.abort(), 8000);
  try {
    const r = await net.fetch(SERVER, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, signal: ctrl.signal, body: JSON.stringify({ action: 'status', email }) });
    const j = await r.json();
    if (!j || !j.ok) return { ok: false, error: (j && j.error) || 'server' };
    const products = Array.isArray(j.products) ? j.products.filter(x => /^[a-z]{2,20}$/.test(x)) : (j.donor || j.fluidDonor ? ['fluid'] : []); // D-16: software sostenuti
    // 10/12/2026: i software sostenuti restano tutti (prima con donor si perdevano i plugin); all = FCP supporter (tutti i software FCP)
    const fam = j.donor ? ['fluid', 'shapez', 'dhron', 'body', 'human'] : [];
    return { ok: true, known: !!j.known, donor: !!j.donor, all: !!j.all, fluidDonor: !!j.fluidDonor || !!j.donor, products: products.concat(fam).filter((x, i, a) => a.indexOf(x) === i) };
  } catch (e) { return { ok: false, error: 'offline' }; } finally { clearTimeout(t); }
}

// patch: elenco (patches.json) e download dentro l'app, con controllo di dimensione e SHA-256.
// I file scritti dall'app non hanno il segno "scaricato da internet" (Mark of the Web): Windows non li blocca.
async function patches() { try { const m = await getJson(PATCHES + 'patches.json'); return { ok: true, packs: m.packs || [] }; } catch (e) { return { ok: false, error: 'offline' }; } }
async function patchGet(id) {
  const l = await patches(); if (!l.ok) return l;
  const p = l.packs.find(x => x.id === id); if (!p || !/^[\w.-]+\.zip$/.test(p.file)) return { ok: false, error: 'unknown' };
  let buf; try { const r = await net.fetch(PATCHES + p.file, { cache: 'no-store' }); if (!r.ok) throw 0; buf = Buffer.from(await r.arrayBuffer()); } catch (e) { return { ok: false, error: 'offline' }; }
  const h = crypto.createHash('sha256').update(buf).digest('hex');
  if (buf.length !== p.size || h !== p.sha256) return { ok: false, error: 'checksum' };
  const dir = process.env.FCP_FACTORY_DLDIR || path.join(app.getPath('downloads'), 'FCP Patches'); fs.mkdirSync(dir, { recursive: true });
  const f = path.join(dir, p.file); fs.writeFileSync(f, buf);
  global.__opened.push('file:' + p.file); if (!NOOPEN) shell.showItemInFolder(f);
  return { ok: true, file: p.file, path: f, sha256: h };
}

// si aprono solo le pagine del sito FCP (https) e solo le app del catalogo
const okUrl = u => { try { const x = new URL(u); return x.protocol === 'https:' && /(^|\.)felicianochiriaco\.it$/.test(x.hostname); } catch (e) { return false; } };
function openUrl(u) { if (!okUrl(u)) return false; global.__opened.push(u); if (!NOOPEN) shell.openExternal(u); return true; }
function launch(id) {
  const p = (CATALOG.products || []).find(x => x.id === id); if (!p || !p.appName) return false;
  const a = path.join(APPS_DIR, p.appName + '.app'); if (!fs.existsSync(a)) return false;
  global.__opened.push('app:' + p.appName); if (!NOOPEN) shell.openPath(a); return true;
}

// FCP Remote (14/12/2026, Feliciano: "sulla Factory metti il link... e il QR code"): indirizzi e QR del telecomando di VIXER e FLUID aperti su QUESTO
// computer. Chiave e porta sono in remote.json nella cartella dati dell'app; l'app risponde su 127.0.0.1 a /info (VIXER 2.4.2, FLUID 1.0.2 in su).
// Niente esce dal computer. La pagina riceve solo testo, indirizzi http controllati e QR come immagini; si apre solo un indirizzo di questo elenco.
const REMOTE_APPS = [['vixer', 'VIXER', 'FCP-VIXER'], ['fluid', 'FLUID', 'FCP-FLUID']];
const REMOTE_DIR = () => process.env.FCP_REMOTE_DIR || app.getPath('appData');
const remoteUrls = new Set();
const okRemote = u => typeof u === 'string' && /^http:\/\/[a-z0-9.-]{1,80}:\d{4,5}\/\?k=[a-z0-9]{6}(&p=touch)?$/i.test(u);
const qrImg = s => typeof s === 'string' && s.length < 60000 && s.startsWith('<svg ') ? 'data:image/svg+xml;base64,' + Buffer.from(s).toString('base64') : '';
async function remoteOne([id, name, dir]) {
  let c = null; try { c = JSON.parse(fs.readFileSync(path.join(REMOTE_DIR(), dir, 'remote.json'), 'utf8')); } catch (e) {}
  if (!c || !/^[a-z0-9]{6}$/.test(c.key || '')) return { id, name, state: 'off' };
  const port = Number.isInteger(c.port) && c.port >= 1024 && c.port <= 65535 ? c.port : 8770, ctrl = new AbortController(), t = setTimeout(() => ctrl.abort(), 1500);
  try {
    const r = await fetch(`http://127.0.0.1:${port}/info?k=${c.key}`, { signal: ctrl.signal });
    if (r.status === 404) return { id, name, state: 'old' }; // acceso, ma di una versione senza /info
    const j = r.ok ? await r.json() : null; if (!j || j.app !== 'fcp-remote') return { id, name, state: 'off' };
    const nets = (Array.isArray(j.nets) ? j.nets : []).slice(0, 12).filter(n => n && okRemote(n.url) && okRemote(n.touch)).map(n => ({ name: String(n.name || '').slice(0, 40), kind: /^[a-z]{1,10}$/.test(n.kind || '') ? n.kind : 'other', url: n.url, touch: n.touch, qr: qrImg(n.qr), touchQr: qrImg(n.touchQr) }));
    nets.forEach(n => { remoteUrls.add(n.url); remoteUrls.add(n.touch); });
    return { id, name, state: 'on', clients: Math.max(0, +j.clients || 0), nets };
  } catch (e) { return { id, name, state: 'off' }; } finally { clearTimeout(t); }
}
const remote = () => Promise.all(REMOTE_APPS.map(remoteOne));
function remoteOpen(u) { if (!okRemote(u) || !remoteUrls.has(u)) return false; global.__opened.push(u); if (!NOOPEN) shell.openExternal(u); return true; }

ipcMain.handle('fx-info', guard(() => ({ api: SHELL_API, version: app.getVersion(), mode: global.__mode, platform: process.platform })));
ipcMain.handle('fx-catalog', guard(async () => { if (!signed()) return { products: [] }; const c = await remoteOr('catalog.json'); if (c && c.products) CATALOG = c; return CATALOG; }));
ipcMain.handle('fx-news', guard(async () => !signed() ? { items: [] } : (await remoteOr('news.json')) || { items: [] }));
ipcMain.handle('fx-installed', guard(() => signed() ? installed() : {}));
ipcMain.handle('fx-email', guard(() => readCfg().email || ''));
ipcMain.handle('fx-set-email', guard((email, lang) => {
  email = String(email || '').trim().toLowerCase(); const c = readCfg();
  if (!email) { delete c.email; delete c.registered; writeCfg(c); return { ok: true }; } // Sign out: la pagina torna all'accesso
  if (!validEmail(email)) return { ok: false, error: 'invalid_email' };
  if (c.email !== email) delete c.registered;
  c.email = email; if (/^(en|it)$/.test(String(lang || ''))) c.lang = String(lang); writeCfg(c);
  register().catch(() => {}); // in sottofondo: la pagina non aspetta il server
  return { ok: true, email };
}));
ipcMain.handle('fx-status', guard(() => status()));
ipcMain.handle('fx-open', guard(u => openUrl(String(u || ''))));
ipcMain.handle('fx-launch', guard(id => signed() && launch(String(id || ''))));
ipcMain.handle('fx-messages', guard(async () => { // messaggi di Feliciano per FCP Factory (stesso messages.json di VIXER e FLUID)
  if (!signed()) return [];
  const j = (await remoteOr('messages.json')) || {}; const today = new Date().toISOString().slice(0, 10);
  return (j.messages || []).filter(m => m && m.id && (!m.products || m.products.includes('factory')) && (!m.until || String(m.until) >= today)).slice(0, 3)
    .map(m => ({ id: String(m.id), title: String(m.title || ''), text: String(m.text || ''), url: okUrl(m.url || '') ? m.url : '', button: String(m.button || 'Open') }));
}));
ipcMain.handle('fx-remote', guard(() => signed() ? remote() : []));
ipcMain.handle('fx-remote-open', guard(u => signed() && remoteOpen(String(u || ''))));
ipcMain.handle('fx-patches', guard(() => signed() ? patches() : { ok: false, error: 'no_email' }));
ipcMain.handle('fx-patch-get', guard(id => signed() ? patchGet(String(id || '')) : { ok: false, error: 'no_email' }));

app.whenReady().then(() => {
  if (signed()) register().catch(() => {}); // a ogni avvio con email: registro (ritenta da solo se l'ultima volta era offline)
  // l'interfaccia remota si ricarica sempre (niente copia vecchia in cache)
  session.defaultSession.webRequest.onBeforeSendHeaders({ urls: [BASE + '*'] }, (d, cb) => { d.requestHeaders['Cache-Control'] = 'no-cache'; cb({ requestHeaders: d.requestHeaders }); });
  const w = new BrowserWindow({ width: 1120, height: 740, minWidth: 860, minHeight: 560, title: 'FCP Factory', backgroundColor: '#141112', show: false,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true, nodeIntegration: false, sandbox: true } });
  w.webContents.setWindowOpenHandler(({ url }) => { openUrl(url); return { action: 'deny' }; });
  w.webContents.on('will-navigate', (e, url) => { if (!trusted(url)) { e.preventDefault(); openUrl(url); } });
  let fellBack = false;
  const local = () => { if (fellBack) return; fellBack = true; global.__mode = 'local'; w.loadFile(path.join(LOCAL, 'index.html')); };
  w.webContents.on('did-fail-load', (_e, code, _d, url, isMain) => { if (isMain && code !== -3 && !fellBack) local(); });
  const t = setTimeout(local, 10000); // sito lento o irraggiungibile: copia inclusa
  w.webContents.once('did-finish-load', () => clearTimeout(t));
  w.once('ready-to-show', () => w.show());
  global.__mode = 'remote'; w.loadURL(BASE + 'index.html').catch(() => {});
});
app.on('window-all-closed', () => app.quit());
