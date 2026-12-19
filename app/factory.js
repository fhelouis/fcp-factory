// FCP Factory · interfaccia (aggiornabile in remoto: https://felicianochiriaco.it/factory/). Tutto passa da window.factory
// (preload.js del guscio): niente rete dal renderer. Se una funzione nuova manca in un guscio vecchio, la pagina la salta.
'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const F = window.factory || {};
/* dati remoti (catalog.json sul sito, modificabile da Feliciano): solo testo e indirizzi https di felicianochiriaco.it.
   Nessun HTML ne' codice: ogni testo passa da esc(), ogni indirizzo da okU(); i campi sconosciuti si ignorano. */
const okU = u => typeof u === 'string' && /^https:\/\/(www\.)?felicianochiriaco\.it\/[^\s"'<>]*$/.test(u) ? u : '';
const tx = (v, n = 600) => typeof v === 'string' ? v.slice(0, n) : (typeof v === 'number' ? String(v) : '');
const arr = (v, n = 30) => Array.isArray(v) ? v.slice(0, n) : [];
const items = (v, f, n) => arr(v, n).map(f).filter(Boolean);
function cleanDetail(d) { d = d && typeof d === 'object' ? d : {};
  return { about: items(d.about, x => tx(x, 1500) || null), features: items(d.features, x => tx(x, 320) || null),
    images: items(d.images, x => okU(x && x.src) ? { src: okU(x.src), caption: tx(x.caption, 160) } : null).slice(0, 8),
    tutorials: items(d.tutorials, x => tx(x && x.title, 160) ? { title: tx(x.title, 160), what: tx(x.what, 200), url: okU(x.url) } : null),
    extensions: items(d.extensions, x => tx(x && x.name, 80) ? { name: tx(x.name, 80), what: tx(x.what, 300), url: okU(x.url) } : null),
    patches: tx(d.patches, 20), requirements: items(d.requirements, x => tx(x, 300) || null),
    license: d.license ? { name: tx(d.license.name, 80), text: tx(d.license.text, 600), url: okU(d.license.url) } : null,
    code: items(d.code, x => okU(x && x.url) ? { title: tx(x.title, 120), url: okU(x.url) } : null),
    links: items(d.links, x => okU(x && x.url) ? { title: tx(x.title, 120), url: okU(x.url) } : null) }; }
function cleanCatalog(c) { c = c && typeof c === 'object' ? c : {};
  const P = items(c.products, p => p && /^[a-z0-9-]{1,30}$/.test(p.id || '') ? { id: p.id, name: tx(p.name, 60), tagline: tx(p.tagline, 300), state: p.state === 'available' ? 'available' : 'coming',
    version: tx(p.version, 30), icon: /^icons\/[a-z0-9-]{1,30}\.svg$/.test(p.icon || '') ? p.icon : '', page: okU(p.page), standalone: !!p.standalone, plugin: !!p.plugin, price: tx(p.price, 120), appName: /^[\w -]{1,40}$/.test(p.appName || '') ? p.appName : '', mac: !!p.mac, win: !!p.win, linux: !!p.linux, detail: cleanDetail(p.detail) } : null);
  return { products: P, support: okU(c.support), site: okU(c.site), /* 03/12: un video senza indirizzo ma con il suo id (es. fluid-01-overview) e' un segnaposto: si vede come In arrivo finche' Feliciano non mette l'url */
    docs: items(c.docs, d => d && (okU(d.url) || (d.kind === 'video' && /^[a-z0-9-]{3,60}$/.test(d.id || '') && tx(d.title, 120))) ? { product: tx(d.product, 20), title: tx(d.title, 120), what: tx(d.what, 200), url: okU(d.url), kind: d.kind === 'video' ? 'video' : 'pdf', id: /^[a-z0-9-]{3,60}$/.test(d.id || '') ? d.id : '' } : null, 120), /* 03/12: fino a 120 (manuali + un video per argomento: 50 video tutorial 2.4 e i prossimi) */
    github: c.github ? { profile: okU(c.github.profile), note: tx(c.github.note, 600), repos: items(c.github.repos, r => tx(r && r.name, 60) ? { name: tx(r.name, 60), what: tx(r.what, 200), url: okU(r.url), state: tx(r.state, 20) } : null) } : { repos: [] } }; }
window.__cleanCatalog = cleanCatalog; // per i test
const S = { catalog: null, installed: {}, email: '', status: null, packs: null, news: [] };

const plat = p => [p.mac && 'Mac', p.win && 'Windows', p.linux && 'Linux'].filter(Boolean).join(' · ');
const initials = n => n.replace(/^FCP /, '').split(/\s+/).map(w => w[0]).join('').slice(0, 2);
// 03/12: logo del prodotto (icons/*.svg, gli stessi del sito); senza icona restano le iniziali
const tile = (p, big) => p.icon ? `<div class="tile ic${big ? ' big' : ''}"><img src="${esc(p.icon)}" alt=""></div>` : `<div class="tile${big ? ' big' : ''}">${esc(initials(p.name))}</div>`;
const ver = v => v ? (/^\d/.test(v) ? 'v' + v : v) : '';
// 10/12/2026: "tutti i software FCP" = il server da' anche un software fuori dalla famiglia VIXER (PRECISION, HOMER, ...): succede solo
// con una donazione da 30 € o per il proprietario (server/Code.gs supCalc_, campo all). Prima si guardava solo 'precision'.
function allFCP(st) { if (st && Array.isArray(st.products) && st.products.includes('fcpall')) return true; /* 13/12/2026: gusci vecchi, senza 'all' (server status_) */ if (st && typeof st.all === 'boolean') return st.all; /* 10/12/2026: il server dice se e' FCP supporter */ const L = Array.isArray(st && st.products) ? st.products : []; return !!(st && st.donor) && L.some(x => !['vixer', 'fluid', 'shapez', 'dhron', 'body', 'human'].includes(x)); }
// scritta del supporter (13/12/2026, Feliciano: solo il cuoricino e "Supporter [tipo] FCP All Access" o l'elenco dei software, senza prezzi)
function supLabel(st) {
  const L = Array.isArray(st.products) ? st.products : st.fluidDonor ? ['fluid'] : [], vix = st.donor || L.includes('vixer');
  const t = (L.find(x => /^tipo[a-z]+$/.test(x)) || '').slice(4), head = 'Supporter ' + (t ? t[0].toUpperCase() + t.slice(1) + ' ' : '') + 'FCP ';
  if (allFCP(st)) return head + 'All Access';
  const fam = ['fluid', 'shapez', 'dhron', 'body', 'human'];
  const own = L.filter(x => x !== 'vixer' && x !== 'fcpall' && !/^tipo/.test(x) && !(vix && fam.includes(x))).map(id => ((S.catalog.products.find(p => p.id === id) || {}).name || (id === 'sissy' ? 'DESY' : id.toUpperCase())).replace(/^FCP[ -]/, ''));
  const names = (vix ? ['VIXER', 'FLUID'] : []).concat(own.filter((x, i, a) => a.indexOf(x) === i));
  return names.length ? head + names.join(', ') : '';
}
// cuoricino sulla scheda dei software sostenuti. Solo informativo: non sblocca e non blocca niente.
function lic(p) {
  const st = S.status; if (!S.email || !st || !st.ok || !st.known) return '';
  const L = Array.isArray(st.products) ? st.products : st.fluidDonor ? ['fluid'] : [], vix = st.donor || L.includes('vixer');
  const fam = ['fluid', 'shapez', 'dhron', 'body', 'human'].includes(p.id);
  return allFCP(st) || L.includes(p.id) || (vix && (fam || p.id === 'vixer')) ? '♥ Supporter' : '';
}
function card(p) {
  const inst = S.installed[p.id], l = lic(p);
  const meta = [ver(p.version), plat(p)].filter(Boolean).join(' · ');
  const acts = p.state === 'available'
    ? `<button data-dl="${esc(p.id)}">Download</button>` + (inst ? `<button class="out" data-run="${esc(p.id)}">Open</button>` : '') + `<button class="ghost" data-detail="${esc(p.id)}">Details</button>`
    : `<button class="ghost" data-detail="${esc(p.id)}">Details</button>`;
  return `<div class="card ${esc(p.state)}" data-id="${esc(p.id)}"><div class="top">${tile(p)}
    <div><h3>${esc(p.name)}</h3><div class="meta">${esc(meta)}</div></div>
    <span style="margin-left:auto" class="badge${inst ? ' inst' : ''}">${inst ? 'Installed ' + esc(inst) : p.state !== 'available' ? 'Coming soon' : p.plugin ? 'AU · VST3 plug-in' : 'Not installed'}</span></div>
    <p>${esc(p.tagline)}</p>${l ? `<div class="lic">${esc(l)}</div>` : ''}<div class="acts">${acts}</div></div>`;
}

/* FCP Remote tra i software (14/12/2026, Feliciano: "metti un tastone tra i software"): non e' un programma da scaricare, sta dentro VIXER e FLUID. Il tastone porta
   al riquadro di Documentation (link e QR, o come trovarli); sta subito dopo VIXER e FLUID. */
function remoteCard() {
  const run = ['vixer', 'fluid'].filter(id => S.installed[id]).map(id => `<button class="out" data-run="${id}">${esc('Open ' + (id === 'vixer' ? 'VIXER' : 'FLUID'))}</button>`).join('');
  return `<div class="card available" data-id="remote"><div class="top"><div class="tile ic"><img src="icons/remote.svg" alt=""></div><div><h3>FCP Remote</h3><div class="meta">iPhone · Android · iPad · Mac · Windows · Linux</div></div>
    <span style="margin-left:auto" class="badge">Inside VIXER and FLUID</span></div><p>VIXER and FLUID from your phone, a tablet or another computer: a web page on your network, nothing to install.</p>
    <button class="rmbig" data-rmgo="1">${F.remote ? 'Link and QR code' : 'Connect your phone'}</button><div class="acts">${run}<button class="ghost" data-url="https://felicianochiriaco.it/software-vixer.html#remote">Details</button></div></div>`;
}

// stato sostenitore (D-14): solo informativo, non sblocca e non blocca niente
function statusBox() {
  const b = $('#status'); b.className = 'status';
  const set = (cls, t, s, btn) => { if (cls) b.classList.add(cls); b.innerHTML = `${cls === 'donor' ? '<i style="font-style:normal;font-size:20px;color:var(--ember)">♥</i>' : '<i class="dot"></i>'}<div><b>${esc(t)}</b>${s ? `<span>${esc(s)}</span>` : ''}</div>${btn || ''}`; };
  if (!S.email) return set('', 'Not signed in', 'Sign in with your email to use FCP Factory.', '<button class="out" id="signIn">Sign in</button>'); // 03/12/2026: email obbligatoria
  const st = S.status;
  if (!st) return set('', 'Checking ' + S.email + '…', '');
  if (!st.ok) return set('', S.email, st.error === 'unknown_action' ? 'Supporter status not available yet (server update pending).' : st.error === 'offline' ? 'Offline: supporter status not available. Downloads still work.' : 'Supporter status not available.');
  if (!st.known) return set('', 'This email is not in the FCP list yet', 'Download any FCP software from the site with this email, or start one of the apps with it.', '<button class="out" data-open="site">Open the site</button>');
  const label = supLabel(st);
  if (label) return set('donor', label, '');
  return set('', 'Free user', 'Every FCP software is free and complete. Donations go to MID SIDE APS.', '<button class="out" data-open="support">Support</button>');
}

function render() {
  const ps = S.catalog.products;
  const av = ps.filter(p => p.state === 'available'), last = av.reduce((n, p, i) => p.id === 'vixer' || p.id === 'fluid' ? i : n, -1);
  $('#avail').innerHTML = av.map((p, i) => card(p) + (i === last ? remoteCard() : '')).join('');
  $('#coming').innerHTML = ps.filter(p => p.state !== 'available').map(card).join(''); applyFilter('soft');
  /* 03/12 (Feliciano): l'email non si mostra in alto ne' nel titolo; resta solo in Settings › Account */
  $('#acct').innerHTML = S.email ? `<button class="ghost" id="signOut">Sign out</button>` : '';
  $('#mine').hidden = !S.email; $('#mine').textContent = S.email ? 'Your page' : '';
  statusBox();
}
// 11/12/2026: la shell 0.2.0 (gia' distribuita) non passa "all" e con donor perde i software: il proprietario si riconosce qui come nei plugin (stesso hash)
const OWNER_H = 'b4addd78e48686c38d096d9bbe0eb2fe59643d9ff2ea73c2535a062d78a8405c';
async function isOwner(e) { try { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(e || '').trim().toLowerCase())); return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('') === OWNER_H; } catch (x) { return false; } }
async function refreshStatus() { S.status = null; delete document.body.dataset.st; render(); if (S.email) { const st = await F.status(); if (st && st.ok && await isOwner(S.email)) Object.assign(st, { known: true, donor: true, all: true }); S.status = st; render(); document.body.dataset.st = S.email; } }
/* 03/12/2026 (decisione dell'utente): l'email e' obbligatoria. Senza email si vede solo l'accesso (body[data-gate] nasconde menu,
   ricerca, messaggi e sezioni) e non c'e' modo di saltarlo; anche il guscio senza email non da' catalogo, patch ne' avvio delle app. */
function showLogin(on) { if (on) { document.body.dataset.gate = '1'; spotClose(); ['soft', 'detail', 'patches', 'docs', 'tuts', 'github', 'news', 'settings'].forEach(k => { $('#' + k).hidden = true; }); $('#login').hidden = false; $('#email').focus(); }
  else { delete document.body.dataset.gate; $('#login').hidden = true; } }
function view(v) { if (!S.email) return showLogin(true); if (v !== 'detail') { $('#dBody').innerHTML = ''; delete document.body.dataset.detail; } document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.v === v)); ['soft', 'detail', 'patches', 'docs', 'tuts', 'github', 'news', 'settings'].forEach(k => { $('#' + k).hidden = k !== v; }); $('#login').hidden = true; if (v === 'patches') return loadPatches(); if (v === 'settings') renderSettings(); if (v === 'docs') renderRemote(); }

// tendine per prodotto (Patches, Documentation): l'ordine segue il catalogo, i prodotti nuovi compaiono da soli
const LABELS = { VIXER: 'VIXER', FLUID: 'FLUID', TOUCHR: 'FCP TouchR Bridge', FCP: 'All FCP software', VIRTUALDAC: 'VIRTUAL DAC' };
/* 03/12 (Feliciano): SMOKE, SHAPEZ, HUMAN, DHRON e BODY sono motori di FLUID, non prodotti: manuali, video e patch stanno sotto FLUID (il nome del motore resta nel titolo) */
const prod = k => /^(SMOKE|SHAPEZ|HUMAN|DHRON|BODY)$/i.test(String(k)) ? 'FLUID' : String(k);
const label = k => LABELS[prod(k).toUpperCase()] || prod(k);
function fold(list, key, title, row, kind, openAll) {
  // 10/12/2026 (Feliciano): prima FCP (tutto l'ecosistema), poi i software come nel catalogo, dall'ultimo uscito al primo
  const order = ['FCP'].concat(((S.catalog && S.catalog.products) || []).map(p => String(p.id).toUpperCase())), ks = [...new Set(list.map(x => prod(key(x))))];
  ks.sort((a, b) => ((order.indexOf(a.toUpperCase()) + 1) || 99) - ((order.indexOf(b.toUpperCase()) + 1) || 99));
  return ks.map((k, i) => { const xs = list.filter(x => prod(key(x)) === k);
    return `<details class="grpd" data-g="${esc(k)}"${openAll || i === 0 ? ' open' : ''}><summary><h3 class="grp ${esc(k.toLowerCase())}">${esc(title(k))}</h3><small>${xs.length} ${kind}${xs.length > 1 ? 'es'.slice(kind.endsWith('h') ? 0 : 1) : ''}</small></summary><div class="gbody">${xs.map(row).join('')}</div></details>`; }).join('');
}
// filtro per sezione (lo spotlight di ogni pagina): nasconde le righe che non corrispondono e apre le tendine con risultati
const norm = t => String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const FILTERS = { soft: '.card', patches: '.prow', docs: '.prow', tuts: '.prow', github: '.prow', news: '.n', settings: '.prow' };
function applyFilter(v) {
  const sec = $('#' + v), inp = sec && sec.querySelector('.filt'); if (!inp) return; const q = norm(inp.value).split(/\s+/).filter(Boolean);
  sec.querySelectorAll(FILTERS[v]).forEach(el => { const t = norm(el.textContent + ' ' + (el.dataset.kw || '')); el.classList.toggle('hidden-f', !q.every(w => t.includes(w))); });
  sec.querySelectorAll('details.grpd').forEach(d => { const n = d.querySelectorAll(FILTERS[v] + ':not(.hidden-f)').length; d.classList.toggle('hidden-f', !n); if (q.length && n) d.open = true; });
  sec.querySelectorAll('h2.gh').forEach(h => { const g = h.nextElementSibling; if (g) h.classList.toggle('hidden-f', q.length > 0 && !g.querySelector(FILTERS[v] + ':not(.hidden-f)')); });
}
function addFilters() {
  const ph = { soft: 'Filter software…', patches: 'Filter patches (Max, Ableton, TouchOSC, FLUID…)', docs: 'Filter manuals and videos…', tuts: 'Filter videos…', github: 'Filter repositories…', news: 'Filter news…', settings: 'Filter settings…' };
  Object.keys(ph).forEach(v => { const sec = $('#' + v); if (!sec || sec.querySelector('.filt')) return; const i = document.createElement('input'); i.type = 'search'; i.className = 'filt'; i.placeholder = ph[v]; i.dataset.f = v;
    i.addEventListener('input', () => applyFilter(v)); const h = sec.querySelector('h2') || sec.firstElementChild; h.after(i); });
}
// 04/12: "Download" avvia subito l'installer giusto per sistema e processore (download/get.html legge i link da catalog.json "dl"; il catalogo qui e' ripulito e non li ha)
async function dlStart(p) {
  const info = F.info ? await F.info().catch(() => ({})) : {}, pl = info.platform || (/Win/.test(navigator.platform) ? 'win32' : /Mac/.test(navigator.platform) ? 'darwin' : 'linux');
  let k = pl === 'win32' ? 'win' : pl === 'linux' ? 'linux' : 'mac_arm64';
  if (pl === 'darwin') { try { const a = await navigator.userAgentData.getHighEntropyValues(['architecture']); k = a.architecture === 'x86' ? 'mac_x64' : 'mac_arm64'; } catch (e) {} }
  F.open('https://felicianochiriaco.it/download/get.html?p=' + encodeURIComponent(p.id) + '&k=' + k);
}
// Settings di FCP Factory: account, cartella delle patch, copia in uso, messaggi, scorciatoie
async function renderSettings() {
  const info = F.info ? await F.info() : {}, seen = (() => { try { return JSON.parse(localStorage.getItem('fcpMsgSeen') || '[]').length; } catch (e) { return 0; } })();
  const row = (kw, t, d, b) => `<div class="prow" data-kw="${esc(kw)}"><div><b>${esc(t)}</b><span>${esc(d)}</span></div>${b || ''}</div>`;
  $('#setL').innerHTML = row('account email sign login logout accesso supporter licenza', 'Account', S.email ? 'Signed in as ' + S.email + ' · supporter status is read-only' : 'Not signed in. Your email shows your page and supporter status.', S.email ? '<button class="ghost" id="signOut">Sign out</button>' : '<button class="out" id="signIn">Sign in</button>')
    + row('patches download folder cartella scaricati sha checksum', 'Patch downloads', 'Patches are saved in Downloads › FCP Patches after the SHA-256 check.', '')
    + row('messages messaggi notifiche feliciano reset', 'Messages from Feliciano', seen ? seen + ' closed message(s) on this computer.' : 'No closed messages.', seen ? '<button class="ghost" id="msgReset">Show them again</button>' : '')
    + row('website sito internet felicianochiriaco browser', 'Website', 'felicianochiriaco.it opens in your browser.', '<button class="out" data-url="https://felicianochiriaco.it/">Open the website</button>')
    + row('search spotlight cerca shortcut scorciatoia keyboard tastiera cmd ctrl k', 'Search', 'Press ⌘K (Mac) or Ctrl+K (Windows) anywhere to search software, patches, manuals, extensions, news and settings. Each page also has its own filter.', '<button class="ghost" data-spot="1">Search now</button>')
    + row('language lingua italiano english inglese', 'Language', 'Language of FCP Factory, like the language packs of VIXER and FLUID. Product names stay in English.', window.FL ? `<select id="langSel" data-noi18n>${FL.langs.map(([k, n]) => `<option value="${k}"${k === FL.lang ? ' selected' : ''}>${n}</option>`).join('')}</select>` : '')
    + row('version versione update aggiornamento online offline remote cache', 'FCP Factory', 'Always up to date: the interface loads from felicianochiriaco.it' + (info.mode === 'local' ? ' — now offline, using the copy inside the app.' : '.') + (info.version ? ' Shell ' + info.version + ', API ' + info.api + '.' : ''), '');
  applyFilter('settings');
}
// spotlight generale (⌘K / Ctrl+K): software, schede, estensioni, patch, documenti, GitHub, news, Settings
function spotIndex() {
  const I = [], add = (k, t, d, go, kw) => I.push({ k, t, d: d || '', go, s: norm([k, t, d, kw].join(' ')) });
  for (const p of S.catalog.products) { const d = p.detail;
    add('Software', p.name, p.tagline, () => showDetail(p.id), [p.state === 'available' ? 'available download' : 'coming soon', d.about.join(' '), d.features.join(' ')].join(' '));
    d.extensions.forEach(x => add('Extension', x.name + ' · ' + p.name, x.what, () => showDetail(p.id)));
    d.tutorials.forEach(x => add('Video', x.title, x.what + ' · ' + p.name, () => x.url ? F.open(x.url) : showDetail(p.id), 'tutorial youtube'));
    if (p.page) add('Web page', p.name + ' on felicianochiriaco.it', p.page, () => F.open(p.page)); }
  (S.packs || []).forEach(x => add('Patch', x.name, x.what + ' · ' + label(x.product || 'VIXER'), () => openSection('patches', x.id), x.id + ' ' + (x.product || '')));
  (S.catalog.docs || []).forEach(x => add(x.kind === 'video' ? 'Video' : 'Manual', x.title, x.what + ' · ' + label(x.product), () => x.url ? F.open(x.url) : view(x.kind === 'video' ? 'tuts' : 'docs'), (x.kind === 'video' ? 'tutorial youtube ' + x.id : 'documentation guide pdf manuale')));
  ((S.catalog.github || {}).repos || []).forEach(r => add('GitHub', r.name, r.what, () => r.url ? F.open(r.url) : view('github'), 'source code repository'));
  (S.news || []).forEach(n => add('News', n.title, n.text, () => view('news')));
  [['Patches', 'patches'], ['Documentation', 'docs'], ['Tutorials', 'tuts'], ['GitHub', 'github'], ['News', 'news'], ['Settings', 'settings'], ['Software', 'soft']].forEach(([t, v]) => add('Section', t, 'Go to ' + t, () => view(v)));
  [['Account · sign in / sign out', 'email login supporter licenza'], ['Patch downloads folder', 'cartella patches'], ['Messages from Feliciano', 'messaggi'], ['Search shortcut ⌘K', 'spotlight cerca']].forEach(([t, kw]) => add('Settings', t, 'FCP Factory settings', () => view('settings'), kw));
  add('FCP Remote', 'FCP Remote · link and QR code', 'VIXER and FLUID from a phone, a tablet or another computer', () => view('docs'), 'telecomando telefono tablet touch fluid mixer qr link indirizzo iphone android');
  add('Website', 'felicianochiriaco.it', 'Open Feliciano Chiriaco’s website', () => F.open('https://felicianochiriaco.it/'), 'sito home site');
  return I;
}
function openSection(v, id) { view(v); if (v === 'patches' && id) setTimeout(() => { const r = document.querySelector(`#patchL .prow[data-p="${CSS.escape(id)}"]`); if (r) { r.closest('details').open = true; r.scrollIntoView({ block: 'center' }); r.classList.add('flash'); } }, 300); }
const SP = { list: [], i: 0 };
function spotRun() {
  const q = norm($('#spotQ').value).split(/\s+/).filter(Boolean), all = spotIndex();
  SP.list = (q.length ? all.filter(x => q.every(w => x.s.includes(w))).sort((a, b) => (norm(b.t).startsWith(q[0]) - norm(a.t).startsWith(q[0]))) : all.filter(x => x.k === 'Software' || x.k === 'Section')).slice(0, 40); SP.i = 0;
  $('#spotR').innerHTML = SP.list.length ? SP.list.map((x, i) => `<div class="it${i ? '' : ' on'}" data-i="${i}"><em class="k">${esc(x.k)}</em><div><b>${esc(x.t)}</b><span>${esc(x.d.slice(0, 140))}</span></div></div>`).join('') : '<div class="none">No results.</div>';
}
async function spotOpen() { if (!S.email) return; if (!S.packs && F.patches) { const r = await F.patches().catch(() => ({})); if (r && r.ok) S.packs = r.packs; } $('#spot').hidden = false; $('#spotQ').value = ''; spotRun(); $('#spotQ').focus(); document.body.dataset.spot = '1'; }
function spotClose() { $('#spot').hidden = true; delete document.body.dataset.spot; }
function spotGo(i) { const x = SP.list[i]; if (!x) return; spotClose(); x.go(); }
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#spot').hidden ? spotOpen() : spotClose(); return; }
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'f') { const v = ['soft', 'patches', 'docs', 'tuts', 'github', 'news', 'settings'].find(k => !$('#' + k).hidden), i = v && $('#' + v + ' .filt'); if (i) { e.preventDefault(); i.focus(); i.select(); } return; }
  if ($('#spot').hidden) return;
  if (e.key === 'Escape') spotClose();
  else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); SP.i = Math.max(0, Math.min(SP.list.length - 1, SP.i + (e.key === 'ArrowDown' ? 1 : -1))); $('#spotR').querySelectorAll('.it').forEach((el, i) => el.classList.toggle('on', i === SP.i)); const on = $('#spotR .it.on'); if (on) on.scrollIntoView({ block: 'nearest' }); }
  else if (e.key === 'Enter') { e.preventDefault(); spotGo(SP.i); }
});
$('#spotQ').addEventListener('input', spotRun);
$('#spot').addEventListener('mousedown', e => { if (e.target.id === 'spot') spotClose(); });
$('#spotR').addEventListener('click', e => { const it = e.target.closest('.it'); if (it) spotGo(+it.dataset.i); });

// patch: elenco dal sito (patches.json) e download fatto dal guscio, con controllo SHA-256
async function loadPatches() {
  const L = $('#patchL'); if (!F.patches) { L.innerHTML = '<p class="intro">Update FCP Factory to download patches here.</p>'; return; }
  L.innerHTML = '<p class="intro">Loading…</p>'; const r = await F.patches();
  if (!r.ok) { L.innerHTML = '<p class="intro">Offline: the patch list is not available. The same patches are inside VIXER and FLUID (menu Patches).</p>'; return; }
  const kb = n => n > 1e6 ? (n / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1e3)) + ' KB';
  const row = p => `<div class="prow" data-p="${esc(p.id)}"><div><b>${esc(p.name)}</b><span>${esc(p.what)} · ${kb(p.size)}</span><small>SHA-256 ${esc(String(p.sha256).slice(0, 16))}…</small></div>
    <em class="pst"></em><button data-patch="${esc(p.id)}">Download</button></div>`;
  S.packs = r.packs;
  L.innerHTML = fold(r.packs, p => p.product || 'VIXER', k => 'For ' + label(k), row, 'patch');
  document.body.dataset.patches = String(r.packs.length); applyFilter('patches');
}
async function getPatch(id, btn) {
  const row = btn.closest('.prow'), st = row.querySelector('.pst'); btn.disabled = true; st.textContent = 'Downloading…'; st.className = 'pst';
  const r = await F.patchGet(id); btn.disabled = false;
  st.textContent = r.ok ? 'Saved in Downloads › FCP Patches · verified ✓' : r.error === 'checksum' ? 'File check failed: not saved. Try again later.' : 'Not available offline.';
  st.className = 'pst ' + (r.ok ? 'ok' : 'bad');
}
// scheda del prodotto: tutto da catalog.json (detail), aggiornabile dal sito
async function showDetail(id) {
  const p = S.catalog.products.find(x => x.id === id); if (!p) return; const d = p.detail || cleanDetail({}), inst = S.installed[p.id], l = lic(p);
  const sec = (t, h) => h ? `<h2>${esc(t)}</h2>${h}` : '';
  const btn = (u, t, cls = 'out') => u ? `<button class="${cls}" data-url="${esc(u)}">${esc(t)}</button>` : '';
  view('detail'); for (const e of [document.scrollingElement, document.querySelector('main')]) if (e) e.scrollTop = 0; // 04/12/2026: ogni scheda si apre dall'inizio
  $('#dBody').innerHTML = `<div class="dhead">${tile(p, true)}<div><h1>${esc(p.name)}</h1><p>${esc(p.tagline)}</p>
      <div class="meta">${esc([ver(p.version), plat(p)].filter(Boolean).join(' · '))}${inst ? ' · Installed ' + esc(inst) : ''}${l ? ' · ' + esc(l) : ''}</div>
      <div class="acts">${p.state === 'available' ? `<button data-dl="${esc(p.id)}">Download</button>` : ''}${inst ? `<button class="out" data-run="${esc(p.id)}">Open</button>` : ''}${btn(p.page, 'Web page')}</div></div></div>`
    + (d.images.length ? `<div class="gal">${d.images.map(i => `<figure><img src="${esc(i.src)}" alt="${esc(i.caption)}" loading="lazy"><figcaption>${esc(i.caption)}</figcaption></figure>`).join('')}</div>` : '')
    + sec('About', d.about.map(t => `<p>${esc(t)}</p>`).join('') + (d.features.length ? `<ul>${d.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>` : ''))
    + (p.id === 'vixer' || p.id === 'fluid' ? `<div class="rmbox" data-rm="${p.id}"></div>` : '')
    + sec('Video tutorials', d.tutorials.map(t => `<div class="prow"><div><b>▶ ${esc(t.title)}</b><span>${esc(t.what)}</span></div>${t.url ? btn(t.url, 'Watch', '') : '<span class="badge">Coming soon</span>'}</div>`).join(''))
    + sec('Manuals and guides', S.catalog.docs.filter(x => x.kind !== 'video' && (prod(x.product).toLowerCase() === (d.patches || p.id).toLowerCase() || prod(x.product).toLowerCase() === p.id)).map(x => `<div class="prow"><div><b>${x.kind === 'video' ? '▶' : '📄'} ${esc(x.title)}</b><span>${esc(x.what)}</span></div>${btn(x.url, x.kind === 'video' ? 'Watch' : 'Open', '')}</div>`).join(''))
    + sec('Extensions', d.extensions.map(x => `<div class="prow"><div><b>${esc(x.name)}</b><span>${esc(x.what)}</span></div>${btn(x.url, 'More')}</div>`).join(''))
    + (d.patches ? `<h2>Patches</h2><div id="dPatches" class="plist"><p class="intro">Loading…</p></div>` : '')
    + sec('Requirements', d.requirements.length ? `<ul>${d.requirements.map(r => `<li>${esc(r)}</li>`).join('')}</ul>` : '')
    + sec('License', d.license ? `<p><b>${esc(d.license.name)}</b> — ${esc(d.license.text)}</p>${btn(d.license.url, 'Read the license')}` : '')
    + sec('Source code', d.code.map(c => btn(c.url, c.title || 'Source code')).join(' '))
    + sec('Links', d.links.map(x => btn(x.url, x.title)).join(' '));
  $('#dBody').querySelectorAll('.gal img').forEach(i => { i.onerror = () => { i.parentNode.hidden = true; }; }); // immagine assente (offline): si nasconde
  document.body.dataset.detail = p.id; renderRemote();
  if (d.patches && F.patches) { const r = await F.patches(), box = $('#dPatches'); if (!box) return;
    const ps = r.ok ? r.packs.filter(x => prod(x.product || 'VIXER') === d.patches) : [];
    box.innerHTML = ps.length ? ps.map(x => `<div class="prow" data-p="${esc(x.id)}"><div><b>${esc(x.name)}</b><span>${esc(x.what)}</span></div><em class="pst"></em><button data-patch="${esc(x.id)}">Download</button></div>`).join('') : '<p class="intro">Not available offline.</p>'; }
}
/* FCP Remote (14/12/2026): link e QR del telecomando di VIXER e FLUID aperti su questo computer. Ogni computer e ogni rete ha il suo indirizzo: li da' il
   guscio (api 3), che li chiede all'app accesa. Due pagine: tutti i controlli e FLUID Touch (l'immagine di FLUID sotto le dita). Si rilegge ogni 4 s
   finche' il riquadro si vede: cosi' compare da solo quando si accende FCP Remote o si collega un cavo. Guscio vecchio: spiega dove trovarli nell'app. */
const RMT = { t: 0, sig: {}, net: {}, busy: false };
const okR = u => typeof u === 'string' && /^http:\/\/[a-z0-9.-]{1,80}:\d{4,5}\/\?k=[a-z0-9]{6}(&p=touch)?$/i.test(u) ? u : '';
const okQ = u => typeof u === 'string' && /^data:image\/svg\+xml;base64,[A-Za-z0-9+/=]+$/.test(u) ? u : '';
const rmHow = n => `<ol class="rmhow"><li>${esc('Open ' + n + ' on this computer.')}</li><li>Turn on ⚙ Settings › FCP Remote.</li><li>The link and the QR code appear here by themselves.</li></ol>`;
function rmApp(a) {
  const inst = S.installed[a.id], run = inst ? `<button class="out" data-run="${esc(a.id)}">${esc('Open ' + a.name)}</button>` : '';
  if (a.state === 'old') return `<div class="rmapp"><div class="rmh"><b>${esc(a.name)}</b><em class="rmst on">On</em></div><p>FCP Remote is on, but this version does not give its link to FCP Factory: update it, or use the link and the QR code in ⚙ Settings › FCP Remote.</p></div>`;
  if (a.state !== 'on') return `<div class="rmapp"><div class="rmh"><b>${esc(a.name)}</b><em class="rmst">Off</em>${run}</div>${rmHow(a.name)}</div>`;
  const N = (a.nets || []).filter(n => okR(n.url) && okR(n.touch)); if (!N.length) return `<div class="rmapp"><div class="rmh"><b>${esc(a.name)}</b><em class="rmst on">On</em></div><p>No network found: connect this computer to a Wi-Fi or a cable.</p></div>`;
  const n = N.find(x => x.name === RMT.net[a.id]) || N[0];
  const page = (t, d, u, q) => `<div class="rmpage">${okQ(q) ? `<img class="rmqr" src="${esc(q)}" alt="QR">` : ''}<div><b>${esc(t)}</b><span>${esc(d)}</span><a href="#" class="rmlink" data-rmopen="${esc(u)}" data-noi18n>${esc(u)}</a><button data-rmopen="${esc(u)}">Open on this computer</button></div></div>`;
  return `<div class="rmapp" data-app="${esc(a.id)}"><div class="rmh"><b>${esc(a.name)}</b><em class="rmst on">On</em>${a.clients ? `<small>${esc(a.clients + (a.clients > 1 ? ' devices connected' : ' device connected'))}</small>` : ''}</div>
    ${N.length > 1 ? `<div class="rmnets">${N.map(x => `<button class="ghost${x === n ? ' on' : ''}" data-rmnet="${esc(a.id)}" data-n="${esc(x.name)}">${esc(x.name)}</button>`).join('')}</div>` : ''}
    <div class="rmpages">${page('FCP Remote · all controls', 'Mixer, presets, macros, keyboards and a live preview of the output.', n.url, n.qr)}${page('FLUID Touch', 'The image of FLUID under your fingers: play it as you do with the mouse.', n.touch, n.touchQr)}</div></div>`;
}
async function renderRemote(force) {
  const B = [...document.querySelectorAll('.rmbox')].filter(b => b.offsetParent || force); if (!B.length || RMT.busy) return; RMT.busy = true;
  let L = null; try { if (F.remote) L = await F.remote(); } catch (e) {} RMT.busy = false; RMT.last = L;
  const head = '<h2 class="gh">FCP Remote</h2><p class="intro">VIXER and FLUID from a phone, a tablet or another computer on the same network, with nothing to install. The link belongs to this computer and to its network: scan the QR code with the phone, or click the link to open it here.</p>';
  B.forEach(b => { const w = b.dataset.rm; let h;
    if (!Array.isArray(L)) h = '<h2 class="gh">FCP Remote</h2><p class="intro">VIXER and FLUID from a phone, a tablet or another computer on the same network, with nothing to install.</p><div class="rmapp"><ol class="rmhow"><li>Open VIXER or FLUID on this computer.</li><li>Turn on ⚙ Settings › FCP Remote.</li><li>Phone or tablet: scan the QR code you see there. Computer: type the address in the browser.</li></ol><p>The link is different on every computer and every network. On the same network it stays the same, also after an update: save it.</p></div>';
    else { let A = L.filter(a => w === 'all' || a.id === w); if (w === 'all') { const on = A.filter(a => a.state !== 'off'), ins = A.filter(a => S.installed[a.id]); A = on.length ? on : ins.length ? ins : A.slice(0, 1); } h = head + A.map(rmApp).join(''); }
    if (b.__h !== h) { b.__h = h; b.innerHTML = h; } });
}
setInterval(() => renderRemote(), 4000);
// documentazione e GitHub: dati in catalog.json (si aggiornano dal sito); i link esterni passano da felicianochiriaco.it/go/...
function renderDocs() {
  /* 03/12: Documentation = manuali e guide; Tutorials = video (uno per argomento; senza url = segnaposto In arrivo, con il suo id) */
  const D = S.catalog.docs || [], row = d => `<div class="prow" data-kw="${esc(d.id || '')}"><div><b>${d.kind === 'video' ? '▶' : '📄'} ${esc(d.title)}</b><span>${esc(d.what)}</span></div>` +
    (d.url ? `<button data-url="${esc(d.url)}">${d.kind === 'video' ? 'Watch' : 'Open'}</button>` : '<span class="badge">Coming soon</span>') + '</div>';
  $('#docL').innerHTML = fold(D.filter(d => d.kind !== 'video'), d => d.product || 'FCP', label, row, 'doc', true) || '<p class="intro">Coming soon.</p>';
  $('#tutL').innerHTML = fold(D.filter(d => d.kind === 'video'), d => d.product || 'FCP', label, row, 'video', true) || '<p class="intro">Coming soon.</p>';
  const G = S.catalog.github || { repos: [] };
  $('#ghNote').textContent = G.note || ''; $('#ghProfile').hidden = !G.profile;
  $('#ghL').innerHTML = (G.repos || []).map(r => `<div class="prow"><div><b>${esc(r.name)}</b><span>${esc(r.what || '')}</span></div>` +
    (r.url ? `<button data-url="${esc(r.url)}">Open</button>` : `<span class="badge">${r.state === 'soon' ? 'Public soon' : 'Private'}</span>`) + '</div>').join('');
}
// messaggi di Feliciano (messages.json): un riquadro chiudibile, ricordato su questo computer
async function loadMessages() {
  if (!F.messages) return; let seen = []; try { seen = JSON.parse(localStorage.getItem('fcpMsgSeen') || '[]'); } catch (e) {}
  const list = (await F.messages()).filter(m => !seen.includes(m.id));
  const brandOf = m => m.brand || ((/software-([a-z]+)\.html/.exec(m.url || '') || [])[1]) || ''; // 10/12/2026: il messaggio prende i colori del prodotto di cui parla
  $('#msgs').innerHTML = list.map(m => `<div class="msg" data-m="${esc(m.id)}" data-brand="${esc(brandOf(m))}"><div><small>Message from Feliciano</small><b>${esc(m.title)}</b><p>${esc(m.text)}</p></div>
    ${m.url ? `<button data-url="${esc(m.url)}">${esc(m.button)}</button>` : ''}<button class="ghost" data-close="${esc(m.id)}">✕</button></div>`).join('');
}

document.addEventListener('click', async e => {
  const t = e.target.closest('button,a'); if (!t) return;
  if (t.dataset.rmgo) { view('docs'); scrollTo(0, 0); }
  else if (t.dataset.rmopen) { e.preventDefault(); if (F.remoteOpen) F.remoteOpen(t.dataset.rmopen); }
  else if (t.dataset.rmnet) { RMT.net[t.dataset.rmnet] = t.dataset.n; renderRemote(); }
  else if (t.dataset.dl) { const p = S.catalog.products.find(x => x.id === t.dataset.dl); if (p) dlStart(p); }
  else if (t.dataset.run) F.launch(t.dataset.run);
  else if (t.dataset.detail) showDetail(t.dataset.detail);
  else if (t.id === 'dBack') view('soft');
  else if (t.dataset.patch) getPatch(t.dataset.patch, t);
  else if (t.dataset.open) F.open(S.catalog[t.dataset.open]);
  else if (t.dataset.url) { e.preventDefault(); F.open(t.dataset.url); }
  else if (t.dataset.close) { let s = []; try { s = JSON.parse(localStorage.getItem('fcpMsgSeen') || '[]'); } catch (x) {} s.push(t.dataset.close); localStorage.setItem('fcpMsgSeen', JSON.stringify(s.slice(-100))); t.closest('.msg').remove(); }
  else if (t.id === 'ghProfile') F.open((S.catalog.github || {}).profile);
  else if (t.id === 'siteBtn') F.open('https://felicianochiriaco.it/');
  else if (t.id === 'spotBtn' || t.dataset.spot) spotOpen();
  else if (t.id === 'msgReset') { localStorage.removeItem('fcpMsgSeen'); await loadMessages().catch(() => {}); renderSettings(); }
  else if (t.id === 'siteA') { e.preventDefault(); F.open(S.catalog.site); }
  else if (t.id === 'signIn' || t.id === 'signIn2') showLogin(true);
  else if (t.id === 'signOut') { await F.setEmail(''); S.email = ''; S.status = null; delete document.body.dataset.st; $('#email').value = ''; showLogin(true); } // Sign out: si torna all'accesso
  else if (t.dataset.v) view(t.dataset.v);
});
document.addEventListener('change', e => { if (e.target && (e.target.id === 'langSel' || e.target.id === 'loginLang') && window.FL) FL.set(e.target.value); });
$('#loginF').addEventListener('submit', async e => {
  e.preventDefault(); const r = await F.setEmail($('#email').value, window.FL ? FL.lang : 'en'); // il guscio invia "register" in sottofondo
  if (!r.ok || !r.email) { $('#loginErr').textContent = 'Invalid email address.'; return; }
  $('#loginErr').textContent = ''; S.email = r.email; showLogin(false); await loadAll(); view('soft'); refreshStatus();
});

let loaded = false;
async function loadAll() { // dati dei software: solo dopo l'accesso (03/12/2026: email obbligatoria)
  if (loaded) return; loaded = true;
  [S.catalog, S.installed] = await Promise.all([F.catalog(), F.installed()]); S.catalog = cleanCatalog(S.catalog);
  const news = await F.news(); S.news = (news.items || []).slice(0, 20);
  $('#newsL').innerHTML = (news.items || []).slice(0, 5).map(n => `<div class="n"><small>${esc(n.date)}</small><b>${esc(n.title)}</b><p>${esc(n.text)}</p>${n.url ? `<a href="#" data-url="${esc(n.url)}">Read more</a>` : ''}</div>`).join('');
  render(); renderDocs(); addFilters(); await loadMessages().catch(() => {});
}
(async () => {
  const info = F.info ? await F.info() : { mode: '' };
  $('#offline').hidden = info.mode !== 'local'; document.body.dataset.mode = info.mode || '';
  if (window.FL) $('#loginLang').value = FL.lang;
  S.email = (await F.email()) || '';
  if (S.email) { await loadAll(); refreshStatus(); } else showLogin(true); // senza email: solo la schermata di accesso, non si salta
  document.body.dataset.ready = '1';
})();

// ---------- guida a riquadri della prima apertura (guide.js, uguale in tutti i software FCP): dopo l'email, una volta sola.
// La pagina arriva dal sito: anche le Factory gia' installate la ricevono (guide.js e' nella copia di scripts/sync-sito.py).
if (window.FCPGuide) {
  FCPGuide.init({
    accent: 'var(--amber, #E8A935)', lang: () => window.FL && FL.lang === 'it' ? 'it' : 'en', delay: 1500,
    load: () => { try { return localStorage.getItem('fcpFactoryGuide'); } catch (e) { return null; } },
    save: v => { try { localStorage.setItem('fcpFactoryGuide', v); } catch (e) {} },
    busy: () => document.body.dataset.ready !== '1' || document.body.dataset.gate === '1' || !S.email || !$('#spot').hidden,
    steps: [
      { sel: null, t: ['Welcome to FCP Factory', 'Benvenuto in FCP Factory'],
        x: ['All FCP software in one place: install it, keep it up to date and find patches, manuals and tutorials. The ? button opens this guide again.',
            'Tutti i software FCP in un solo posto: installali, tienili aggiornati e trova patch, manuali e tutorial. Il pulsante ? riapre questa guida.'] },
      { sel: 'header nav', t: ['Sections', 'Sezioni'], x: ['Software, Patches, Documentation, Tutorials, GitHub, News and Settings.', 'Software, Patch, Documentazione, Tutorial, GitHub, Novita\' e Impostazioni.'] },
      { sel: '#avail', t: ['The software', 'I software'], x: ['Each card installs, updates or opens a program. Click the name for the details, the manuals and the versions.', 'Ogni scheda installa, aggiorna o apre un programma. Clic sul nome per i dettagli, i manuali e le versioni.'] },
      { sel: '#coming', t: ['Coming soon', 'In arrivo'], x: ['The next FCP software, still in the works.', 'I prossimi software FCP, ancora in lavorazione.'] },
      { sel: '#spotBtn', t: ['Search', 'Cerca'], x: ['Finds software, patches, manuals and videos (⌘K or Ctrl+K).', 'Trova software, patch, manuali e video (⌘K o Ctrl+K).'] },
      { sel: '#acct', t: ['Your account', 'Il tuo account'], x: ['Your email and your supporter status.', 'La tua email e il tuo stato di supporter.'] }
    ]
  });
  const gb = document.getElementById('guideBtn'); if (gb) gb.onclick = () => FCPGuide.open();
}
