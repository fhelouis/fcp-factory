// FCP Factory · interfaccia (aggiornabile in remoto: https://felicianochiriaco.it/factory/). Tutto passa da window.factory
// (preload.js del guscio): niente rete dal renderer. Se una funzione nuova manca in un guscio vecchio, la pagina la salta.
'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const F = window.factory || {};
const S = { catalog: null, installed: {}, email: '', status: null };

const plat = p => [p.mac && 'Mac', p.win && 'Windows', p.linux && 'Linux'].filter(Boolean).join(' · ');
const initials = n => n.replace(/^FCP /, '').split(/\s+/).map(w => w[0]).join('').slice(0, 2);
// licenza per prodotto (D-14): la "pagina" dell'email. Solo informativa: non sblocca e non blocca niente.
function lic(p) {
  const st = S.status; if (!S.email || !st || !st.ok || !st.known) return '';
  if (p.id === 'vixer') return st.donor ? 'Supporter ✓' : '';
  if (p.id === 'fluid') return st.donor ? 'Supporter ✓ · with VIXER' : st.fluidDonor ? 'Supporter ✓' : '';
  return '';
}
function card(p) {
  const inst = S.installed[p.id], l = lic(p);
  const meta = [p.version && 'v' + p.version, plat(p)].filter(Boolean).join(' · ');
  const acts = p.state === 'available'
    ? `<button data-dl="${esc(p.id)}">Download</button>` + (inst ? `<button class="out" data-run="${esc(p.id)}">Open</button>` : '')
    : `<button class="ghost" data-dl="${esc(p.id)}">Learn more</button>`;
  return `<div class="card ${esc(p.state)}" data-id="${esc(p.id)}"><div class="top"><div class="tile">${esc(initials(p.name))}</div>
    <div><h3>${esc(p.name)}</h3><div class="meta">${esc(meta)}</div></div>
    <span style="margin-left:auto" class="badge${inst ? ' inst' : ''}">${inst ? 'Installed ' + esc(inst) : p.state === 'available' ? 'Not installed' : 'Coming soon'}</span></div>
    <p>${esc(p.tagline)}</p>${l ? `<div class="lic">${esc(l)}</div>` : p.price ? `<div class="price">${esc(p.price)}</div>` : ''}<div class="acts">${acts}</div></div>`;
}

// stato sostenitore (D-14): solo informativo, non sblocca e non blocca niente
function statusBox() {
  const b = $('#status'); b.className = 'status';
  const set = (cls, t, s, btn) => { if (cls) b.classList.add(cls); b.innerHTML = `<i class="dot"></i><div><b>${esc(t)}</b><span>${esc(s)}</span></div>${btn || ''}`; };
  if (!S.email) return set('', 'Not signed in', 'Sign in with your email to see your page: your software and your supporter status. Everything works without it.', '<button class="out" id="signIn">Sign in</button>');
  const st = S.status;
  if (!st) return set('', 'Checking ' + S.email + '…', '');
  if (!st.ok) return set('', S.email, st.error === 'unknown_action' ? 'Supporter status not available yet (server update pending).' : st.error === 'offline' ? 'Offline: supporter status not available. Downloads still work.' : 'Supporter status not available.');
  if (!st.known) return set('', 'This email is not in the FCP list yet', 'Download VIXER or FLUID from the site with this email, or start one of the apps with it.', '<button class="out" data-open="site">Open the site</button>');
  if (st.donor) return set('donor', 'VIXER supporter — FLUID included', 'Thank you for supporting MID SIDE APS.');
  if (st.fluidDonor) return set('fluid', 'FLUID supporter', 'Complete VIXER with 20 € (30 € in all, FLUID included).', '<button class="out" data-open="support">Support VIXER</button>');
  return set('', 'Free user', 'Suggested donations: VIXER 30 € (FLUID included) · FLUID 10 €.', '<button class="out" data-open="support">Support</button>');
}

function render() {
  const ps = S.catalog.products;
  $('#avail').innerHTML = ps.filter(p => p.state === 'available').map(card).join('');
  $('#coming').innerHTML = ps.filter(p => p.state !== 'available').map(card).join('');
  $('#acct').innerHTML = S.email ? `<span id="acctE">${esc(S.email)}</span><button class="ghost" id="signOut">Sign out</button>` : '<button class="out" id="signIn2">Sign in</button>';
  $('#mine').hidden = !S.email; $('#mine').textContent = S.email ? 'Your page · ' + S.email : '';
  statusBox();
}
async function refreshStatus() { S.status = null; delete document.body.dataset.st; render(); if (S.email) { S.status = await F.status(); render(); document.body.dataset.st = S.email; } }
function showLogin(on) { $('#login').hidden = !on; $('#soft').hidden = on; if (on) $('#email').focus(); }
function view(v) { document.querySelectorAll('nav button').forEach(b => b.classList.toggle('on', b.dataset.v === v)); ['soft', 'patches', 'docs', 'github', 'news'].forEach(k => { $('#' + k).hidden = k !== v; }); $('#login').hidden = true; if (v === 'patches') loadPatches(); }

// patch: elenco dal sito (patches.json) e download fatto dal guscio, con controllo SHA-256
async function loadPatches() {
  const L = $('#patchL'); if (!F.patches) { L.innerHTML = '<p class="intro">Update FCP Factory to download patches here.</p>'; return; }
  L.innerHTML = '<p class="intro">Loading…</p>'; const r = await F.patches();
  if (!r.ok) { L.innerHTML = '<p class="intro">Offline: the patch list is not available. The same patches are inside VIXER and FLUID (menu Patches).</p>'; return; }
  const kb = n => n > 1e6 ? (n / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1e3)) + ' KB';
  const row = p => `<div class="prow" data-p="${esc(p.id)}"><div><b>${esc(p.name)}</b><span>${esc(p.what)} · ${kb(p.size)}</span><small>SHA-256 ${esc(String(p.sha256).slice(0, 16))}…</small></div>
    <em class="pst"></em><button data-patch="${esc(p.id)}">Download</button></div>`;
  const groups = [['VIXER', 'For VIXER'], ['FLUID', 'For FLUID Standalone']];
  L.innerHTML = groups.map(([k, t]) => { const ps = r.packs.filter(p => (p.product || 'VIXER') === k); return ps.length ? `<h3 class="grp ${k.toLowerCase()}">${t}</h3>` + ps.map(row).join('') : ''; }).join('');
  document.body.dataset.patches = String(r.packs.length);
}
async function getPatch(id, btn) {
  const row = btn.closest('.prow'), st = row.querySelector('.pst'); btn.disabled = true; st.textContent = 'Downloading…'; st.className = 'pst';
  const r = await F.patchGet(id); btn.disabled = false;
  st.textContent = r.ok ? 'Saved in Downloads › FCP Patches · verified ✓' : r.error === 'checksum' ? 'File check failed: not saved. Try again later.' : 'Not available offline.';
  st.className = 'pst ' + (r.ok ? 'ok' : 'bad');
}
// documentazione e GitHub: dati in catalog.json (si aggiornano dal sito); i link esterni passano da felicianochiriaco.it/go/...
function renderDocs() {
  const D = S.catalog.docs || [], ic = k => k === 'video' ? '▶' : '📄';
  const groups = [['VIXER', 'VIXER'], ['FLUID', 'FLUID Standalone'], ['FCP', 'All FCP software']];
  $('#docL').innerHTML = groups.map(([k, t]) => { const ds = D.filter(d => d.product === k); return ds.length ? `<h3 class="grp ${k.toLowerCase()}">${t}</h3>` + ds.map(d =>
    `<div class="prow"><div><b>${ic(d.kind)} ${esc(d.title)}</b><span>${esc(d.what)}</span></div><button data-url="${esc(d.url)}">${d.kind === 'video' ? 'Watch' : 'Open'}</button></div>`).join('') : ''; }).join('') || '<p class="intro">Coming soon.</p>';
  const G = S.catalog.github || { repos: [] };
  $('#ghNote').textContent = G.note || ''; $('#ghProfile').hidden = !G.profile;
  $('#ghL').innerHTML = (G.repos || []).map(r => `<div class="prow"><div><b>${esc(r.name)}</b><span>${esc(r.what || '')}</span></div>` +
    (r.url ? `<button data-url="${esc(r.url)}">Open</button>` : `<span class="badge">${r.state === 'soon' ? 'Public soon' : 'Private'}</span>`) + '</div>').join('');
}
// messaggi di Feliciano (messages.json): un riquadro chiudibile, ricordato su questo computer
async function loadMessages() {
  if (!F.messages) return; let seen = []; try { seen = JSON.parse(localStorage.getItem('fcpMsgSeen') || '[]'); } catch (e) {}
  const list = (await F.messages()).filter(m => !seen.includes(m.id));
  $('#msgs').innerHTML = list.map(m => `<div class="msg" data-m="${esc(m.id)}"><div><small>Message from Feliciano</small><b>${esc(m.title)}</b><p>${esc(m.text)}</p></div>
    ${m.url ? `<button data-url="${esc(m.url)}">${esc(m.button)}</button>` : ''}<button class="ghost" data-close="${esc(m.id)}">✕</button></div>`).join('');
}

document.addEventListener('click', async e => {
  const t = e.target.closest('button,a'); if (!t) return;
  if (t.dataset.dl) { const p = S.catalog.products.find(x => x.id === t.dataset.dl); if (p) F.open(p.page); }
  else if (t.dataset.run) F.launch(t.dataset.run);
  else if (t.dataset.patch) getPatch(t.dataset.patch, t);
  else if (t.dataset.open) F.open(S.catalog[t.dataset.open]);
  else if (t.dataset.url) { e.preventDefault(); F.open(t.dataset.url); }
  else if (t.dataset.close) { let s = []; try { s = JSON.parse(localStorage.getItem('fcpMsgSeen') || '[]'); } catch (x) {} s.push(t.dataset.close); localStorage.setItem('fcpMsgSeen', JSON.stringify(s.slice(-100))); t.closest('.msg').remove(); }
  else if (t.id === 'ghProfile') F.open((S.catalog.github || {}).profile);
  else if (t.id === 'siteA') { e.preventDefault(); F.open(S.catalog.site); }
  else if (t.id === 'signIn' || t.id === 'signIn2') { view('soft'); showLogin(true); }
  else if (t.id === 'signOut') { await F.setEmail(''); S.email = ''; S.status = null; delete document.body.dataset.st; render(); }
  else if (t.id === 'skip') showLogin(false);
  else if (t.dataset.v) view(t.dataset.v);
});
$('#loginF').addEventListener('submit', async e => {
  e.preventDefault(); const r = await F.setEmail($('#email').value);
  if (!r.ok) { $('#loginErr').textContent = 'Invalid email address.'; return; }
  $('#loginErr').textContent = ''; S.email = r.email; showLogin(false); refreshStatus();
});

(async () => {
  const info = F.info ? await F.info() : { mode: '' };
  $('#offline').hidden = info.mode !== 'local'; document.body.dataset.mode = info.mode || '';
  [S.catalog, S.installed, S.email] = await Promise.all([F.catalog(), F.installed(), F.email()]);
  const news = await F.news();
  $('#newsL').innerHTML = (news.items || []).slice(0, 5).map(n => `<div class="n"><small>${esc(n.date)}</small><b>${esc(n.title)}</b><p>${esc(n.text)}</p>${n.url ? `<a href="#" data-url="${esc(n.url)}">Read more</a>` : ''}</div>`).join('');
  render(); renderDocs(); await loadMessages().catch(() => {}); document.body.dataset.ready = '1';
  if (S.email) refreshStatus(); else showLogin(true); // primo avvio: proposta di accesso, si puo' saltare
})();
