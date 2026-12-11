# Guida di FCP Factory (EN e IT) -> guide-en.html / guide-it.html, poi PDF con guida-pdf.js
# (sito-2.0/doc/FCP-Factory_Guide.pdf e FCP-Factory_Guida.pdf, elencati in Factory › Documentation).
# Immagini: FCP-VIXER-app/test/out/factory-shots/*.png (test/run.sh tshots-factory.js, Factory vera collegata al sito).
# uso (da VIXER): python3 -I FCP-FACTORY-app/guide/genera-guida.py
import base64, os, re
H = os.path.dirname(os.path.abspath(__file__)); V = os.path.join(H, '..', '..'); SH = os.path.join(V, 'FCP-VIXER-app', 'test', 'out', 'factory-shots')
logo = open(os.path.join(V, 'brand', 'factory', 'factory-logo-dark.svg'), encoding='utf-8').read()
logo = re.sub(r'<rect width="100%" height="100%" fill="[^"]+"/>', '', logo, count=1)
logo = re.sub(r' width="\d+" height="\d+"', ' style="height:60px;width:auto;display:block"', logo, count=1)
img = lambda f: f'<img src="data:image/png;base64,{base64.b64encode(open(os.path.join(SH, f), "rb").read()).decode()}">' if os.path.exists(os.path.join(SH, f)) else ''
T = {
 'en': dict(k='FELICIANO CHIRIACO PLUGINS · GUIDE', sub='FCP Factory: all the plugins of Feliciano Chiriaco in one free app, always up to date.', S=[
  ('What it is', '<p>FCP Factory is the free app from which you <b>download, open and update</b> all FCP software: VIXER, FLUID, SHAPEZ, DHRON, BODY, HUMAN, FCP TouchR Bridge, FCP PRECISION (mastering: app and plug-ins, AU / VST3 for macOS, VST3 for Windows and Linux) and the ones to come. The app is installed <b>once</b>: its pages load from felicianochiriaco.it every time, so it is always the latest version. Without internet it opens the last copy it saw.</p>'),
  ('Software', img('01-software.png') + '<p>Each card shows the version, the platforms, whether it is <b>installed</b> on this Mac (with <b>Open</b>) and the suggested donation: <b>10 €</b> for each standalone (FLUID, SHAPEZ, DHRON, BODY, HUMAN), <b>20 €</b> for VIXER with all of them inside, <b>30 €</b> for all FCP software. Donations go to MID SIDE APS and unlock nothing.</p>'),
  ('The sheet of each software', img('02-scheda.png') + '<p><b>Details</b> opens the full sheet: images, features, video tutorials, manuals and guides, extensions, patches, requirements, license, source code and links.</p>'),
  ('Patches', img('03-patches.png') + '<p>Ready patches and layouts for <b>Ableton Live and Push, Max, Pure Data, TouchDesigner and TouchOSC</b>, in drop-downs per software. Factory downloads them itself and checks every file (SHA-256): Windows does not block them. They go to <b>Downloads › FCP Patches</b>. Each pack has a PDF guide and the list of OSC addresses.</p>'),
  ('Documentation', img('04-docs.png') + '<p>Manuals (PDF) and video tutorials of every software, grouped per software.</p>'),
  ('Search everything: ⌘K', img('06-spotlight.png') + '<p>Press <b>⌘K</b> (Mac) or <b>Ctrl+K</b> (Windows) anywhere: it searches software, sheets, extensions, videos, patches, manuals, GitHub, news and settings. ↑↓ to choose, Enter to open. Every page also has its own filter (⌘F).</p>'),
  ('Your page and settings', img('07-accesso.png') + img('05-settings.png') + '<p><b>Sign in</b> with the email of your download or donation (no password): your page shows which software you support. <b>Settings</b>: account, patch folder, messages from Feliciano, the website, shortcuts and the version.</p>'),
  ('Website', '<p>The <b>felicianochiriaco.it ↗</b> button opens the website in your browser. Messages from Feliciano (updates, news) appear at the top and can be closed.</p>')]),
 'it': dict(k='FELICIANO CHIRIACO PLUGINS · GUIDA', sub='FCP Factory: tutti i plugin di Feliciano Chiriaco in un’unica app gratuita, sempre aggiornata.', S=[
  ('Cos’è', '<p>FCP Factory è l’app gratuita da cui <b>scarichi, apri e aggiorni</b> tutti i software FCP: VIXER, FLUID, SHAPEZ, DHRON, BODY, HUMAN, FCP TouchR Bridge, FCP PRECISION (mastering: app e plugin, AU / VST3 per macOS, VST3 per Windows e Linux) e quelli in arrivo. Si installa <b>una volta</b>: le sue pagine si caricano ogni volta da felicianochiriaco.it, quindi è sempre l’ultima versione. Senza internet apre l’ultima copia vista.</p>'),
  ('Software', img('01-software.png') + '<p>Ogni scheda mostra versione, piattaforme, se è <b>installato</b> su questo Mac (con <b>Open</b>) e la donazione suggerita: <b>10 €</b> per ogni app standalone (FLUID, SHAPEZ, DHRON, BODY, HUMAN), <b>20 €</b> per VIXER con tutte dentro, <b>30 €</b> per tutti i software FCP. Le donazioni vanno a MID SIDE APS e non sbloccano niente.</p>'),
  ('La scheda di ogni software', img('02-scheda.png') + '<p><b>Details</b> apre la scheda completa: immagini, funzioni, video tutorial, manuali e guide, estensioni, patch, requisiti, licenza, codice sorgente e link.</p>'),
  ('Patches', img('03-patches.png') + '<p>Patch e layout pronti per <b>Ableton Live e Push, Max, Pure Data, TouchDesigner e TouchOSC</b>, in tendine per software. Factory li scarica da sé e controlla ogni file (SHA-256): Windows non li blocca. Finiscono in <b>Download › FCP Patches</b>. Ogni pacchetto ha una guida PDF e l’elenco degli indirizzi OSC.</p>'),
  ('Documentation', img('04-docs.png') + '<p>Manuali (PDF) e video tutorial di ogni software, raggruppati per software.</p>'),
  ('Cerca tutto: ⌘K', img('06-spotlight.png') + '<p>Premi <b>⌘K</b> (Mac) o <b>Ctrl+K</b> (Windows) ovunque: cerca software, schede, estensioni, video, patch, manuali, GitHub, news e impostazioni. ↑↓ per scegliere, Invio per aprire. Ogni pagina ha anche il suo filtro (⌘F).</p>'),
  ('La tua pagina e le impostazioni', img('07-accesso.png') + img('05-settings.png') + '<p><b>Sign in</b> con l’email del download o della donazione (nessuna password): la tua pagina mostra quali software sostieni. <b>Settings</b>: account, cartella delle patch, messaggi di Feliciano, sito, scorciatoie e versione.</p>'),
  ('Sito', '<p>Il pulsante <b>felicianochiriaco.it ↗</b> apre il sito nel browser. I messaggi di Feliciano (aggiornamenti, novità) compaiono in alto e si possono chiudere.</p>')])}
CSS = '''/*FONTS*/body{font:12.5px/1.6 Inter,Helvetica,Arial,sans-serif;color:#1b1b1b;margin:0}.cov{background:#141112;color:#F3EFE8;padding:34px 40px;border-radius:0 0 18px 18px}
.cov small{font:700 10px Raleway,Helvetica,Arial,sans-serif;letter-spacing:.3em;color:#A9A19A}.cov p{margin:14px 0 0}main{padding:6px 40px}
h2{font:700 11px Raleway,Helvetica,Arial,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#C8512E;margin:22px 0 8px;border-bottom:2px solid #E8A935;padding-bottom:4px;page-break-after:avoid}
img{width:100%;border-radius:8px;border:1px solid #ccd;margin:4px 0 8px;page-break-inside:avoid}'''
for k, t in T.items():
    h = f'<!doctype html><html lang="{k}"><meta charset="utf-8"><title>FCP Factory</title><style>{CSS}</style><div class="cov"><small>{t["k"]}</small>{logo}<p>{t["sub"]}</p></div><main>' + ''.join(f'<h2>{a}</h2>{b}' for a, b in t['S']) + '<p style="margin-top:24px;color:#777">felicianochiriaco.it · FCP Factory · code GNU AGPL-3.0, names and marks not licensed.</p></main></html>'
    open(os.path.join(H, f'guide-{k}.html'), 'w', encoding='utf-8').write(h); print(k, len(h))
