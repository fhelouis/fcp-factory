// FCP Factory · pacchetto italiano (03/12, come in VIXER e FLUID: Settings › Language). L'interfaccia e' scritta in inglese; questo file
// traduce i testi della pagina (testi, title, placeholder, aria-label) con un dizionario "testo inglese esatto -> italiano" e poche regole,
// anche quelli che nascono dopo (schede, Settings, ricerca). Non si traducono: nomi dei prodotti, email, valori, dati dentro [data-noi18n].
// Si carica prima di factory.js: window.FL = { lang, set(l), t(s) }. Scelta salvata in localStorage 'fcpFactoryLang' (en | it).
'use strict';
(function () {
  const KEY = 'fcpFactoryLang', LANGS = [['en', 'English'], ['it', 'Italiano']];
  let LANG = 'en'; try { LANG = localStorage.getItem(KEY) || 'en'; } catch (e) {} if (!LANGS.some(l => l[0] === LANG)) LANG = 'en';
  const IT = {
    /* intestazione e sezioni */
    'Software': 'Software', 'Patches': 'Patch', 'Documentation': 'Documentazione', 'Tutorials': 'Tutorial', 'News': 'Novità', 'Settings': 'Impostazioni',
    'Search everything (⌘K / Ctrl+K)': 'Cerca in tutto (⌘K / Ctrl+K)', 'Open the guide': 'Apri la guida', '⌕ Search': '⌕ Cerca', 'Open felicianochiriaco.it in your browser': 'Apri felicianochiriaco.it nel browser',
    'Offline copy: news and the latest software list will update when you are online.': 'Copia offline: le novità e l’elenco aggiornato dei software arrivano quando sei online.',
    /* accesso */
    'Sign in with your email': 'Accedi con la tua email',
    /* 03/12/2026: email obbligatoria, niente "Non ora" */
    'Every FCP software needs your email. Use the email of your download or of your donation. No password: FCP Factory registers this computer and reads your supporter status.':
      'Ogni software FCP richiede la tua email. Usa l’email del tuo download o della tua donazione. Nessuna password: FCP Factory registra questo computer e legge il tuo stato di sostenitore.',
    'Your email is registered by Feliciano Chiriaco Plugins and added to the FCP mailing list (new versions and news). You can unsubscribe at any time with the link at the bottom of every email. No internet now? Sign in anyway: the email is sent at the next start.':
      'La tua email viene registrata da Feliciano Chiriaco Plugins e aggiunta alla mailing list FCP (nuove versioni e novità). Puoi disiscriverti quando vuoi con il link in fondo a ogni email. Niente internet adesso? Accedi lo stesso: l’email parte al prossimo avvio.',
    'Offline: supporter status not available. Downloads still work.': 'Offline: stato di sostenitore non disponibile. I download funzionano lo stesso.',
    'Not signed in': 'Accesso non fatto', 'Sign in with your email to use FCP Factory.': 'Accedi con la tua email per usare FCP Factory.',
    'Continue': 'Continua', 'Not now': 'Non ora', 'Invalid email address.': 'Indirizzo email non valido.',
    /* software */
    'Available': 'Disponibili', 'Coming soon': 'In arrivo', 'Coming soon.': 'In arrivo.', 'Every download is also available directly from': 'Ogni download è disponibile anche direttamente da',
    '. VIXER and FLUID are free: donations go to MID SIDE APS and unlock nothing.': '. VIXER e FLUID sono gratuiti: le donazioni vanno a MID SIDE APS e non sbloccano niente.', 'Downloads › FCP Patches': 'Download › FCP Patches',
    'Manuals and guides of the FCP software, in English and Italian. The videos are in Tutorials.': 'Manuali e guide dei software FCP, in inglese e in italiano. I video sono in Tutorial.',
    'VIXER and FLUID are free: donations go to MID SIDE APS and unlock nothing.': 'VIXER e FLUID sono gratuiti: le donazioni vanno a MID SIDE APS e non sbloccano niente.',
    '← All software': '← Tutti i software', 'Download': 'Scarica', 'Downloading…': 'Scarico…', 'Open': 'Apri', 'Details': 'Dettagli', 'Web page': 'Pagina web', 'More': 'Altro', 'Read more': 'Leggi di più',
    'About': 'Che cos’è', 'Video tutorials': 'Video tutorial', 'Manuals and guides': 'Manuali e guide', 'Extensions': 'Estensioni', 'Extension': 'Estensione', 'Requirements': 'Requisiti',
    'License': 'Licenza', 'Read the license': 'Leggi la licenza', 'Source code': 'Codice sorgente', 'Links': 'Link', 'Watch': 'Guarda', 'Manual': 'Manuale', 'Video': 'Video', 'Section': 'Sezione',
    '. Every FCP software is free and open source: donations go to MID SIDE APS.': '. Ogni software FCP è gratuito e open source: le donazioni vanno a MID SIDE APS.',
    'Every FCP software is free and complete. Donations go to MID SIDE APS.': 'Ogni software FCP è gratuito e completo. Le donazioni vanno a MID SIDE APS.',
    'VIXER supporter — VIXER and FLUID included': 'Sostenitore di VIXER — VIXER e FLUID inclusi',
    'Free user': 'Utente gratuito', 'Donations go to MID SIDE APS and unlock nothing.': 'Le donazioni vanno a MID SIDE APS e non sbloccano niente.',
    'FCP supporter ✓': 'Sostenitore FCP ✓', 'FCP supporter ✓ · everything included': 'Sostenitore FCP ✓ · tutto incluso', 'FCP supporter ✓ · with VIXER': 'Sostenitore FCP ✓ · con VIXER',
    'FCP supporter — every FCP software included': 'Sostenitore FCP — tutti i software FCP inclusi', 'FCP supporter — VIXER and FLUID included': 'Sostenitore FCP — VIXER e FLUID inclusi', 'everything included': 'tutto incluso',
    'Supporter ✓': 'Sostenitore ✓', 'Supporter ✓ · all FCP software': 'Sostenitore ✓ · tutti i software FCP', 'Supporter ✓ · with VIXER': 'Sostenitore ✓ · con VIXER',
    'Thank you for supporting MID SIDE APS.': 'Grazie per sostenere MID SIDE APS.', 'Support': 'Sostieni', 'Support VIXER': 'Sostieni VIXER', 'All FCP software': 'Tutti i software FCP',
    /* patch */
    'Ready patches and layouts for Ableton Live and Push, Max, Pure Data, TouchDesigner and TouchOSC. FCP Factory downloads them itself and checks every file (SHA-256), so Windows does not block them. They go to': 'Patch e layout pronti per Ableton Live e Push, Max, Pure Data, TouchDesigner e TouchOSC. FCP Factory li scarica da sé e controlla ogni file (SHA-256), così Windows non li blocca. Vanno in',
    '. The same files are inside VIXER and FLUID (menu Patches).': '. Gli stessi file sono dentro VIXER e FLUID (menu Patch).',
    'Loading…': 'Carico…', 'Not available offline.': 'Non disponibile offline.', 'Update FCP Factory to download patches here.': 'Aggiorna FCP Factory per scaricare qui le patch.',
    'Offline: the patch list is not available. The same patches are inside VIXER and FLUID (menu Patches).': 'Offline: l’elenco delle patch non è disponibile. Le stesse patch sono dentro VIXER e FLUID (menu Patch).',
    'Saved in Downloads › FCP Patches · verified ✓': 'Salvato in Download › FCP Patches · verificato ✓', 'File check failed: not saved. Try again later.': 'Controllo del file fallito: non salvato. Riprova più tardi.',
    /* 14/12/2026: FCP Remote (link e QR di questo computer) */
    'VIXER and FLUID from a phone, a tablet or another computer on the same network, with nothing to install. The link belongs to this computer and to its network: scan the QR code with the phone, or click the link to open it here.':
      'VIXER e FLUID da un telefono, un tablet o un altro computer sulla stessa rete, senza installare niente. Il link è di questo computer e della sua rete: inquadra il QR code con il telefono, oppure clicca il link per aprirlo qui.',
    'VIXER and FLUID from a phone, a tablet or another computer on the same network, with nothing to install.': 'VIXER e FLUID da un telefono, un tablet o un altro computer sulla stessa rete, senza installare niente.',
    'Inside VIXER and FLUID': 'Dentro VIXER e FLUID', 'Link and QR code': 'Link e QR code', 'Connect your phone': 'Collega il telefono', 'iPhone · Android · iPad · Mac · Windows · Linux': 'iPhone · Android · iPad · Mac · Windows · Linux',
    'VIXER and FLUID from your phone, a tablet or another computer: a web page on your network, nothing to install.': 'VIXER e FLUID dal telefono, da un tablet o da un altro computer: una pagina web sulla tua rete, niente da installare.',
    'Open VIXER or FLUID on this computer.': 'Apri VIXER o FLUID su questo computer.',
    'Phone or tablet: scan the QR code you see there. Computer: type the address in the browser.': 'Telefono o tablet: inquadra il QR code che vedi lì. Computer: scrivi l’indirizzo nel browser.',
    'The link is different on every computer and every network. On the same network it stays the same, also after an update: save it.': 'Il link è diverso per ogni computer e per ogni rete. Sulla stessa rete resta uguale, anche dopo un aggiornamento: salvalo.',
    'FCP Remote is on, but this version does not give its link to FCP Factory: update it, or use the link and the QR code in ⚙ Settings › FCP Remote.': 'FCP Remote è acceso, ma questa versione non dà il suo link a FCP Factory: aggiornala, oppure usa il link e il QR code in ⚙ Impostazioni › FCP Remote.',
    'No network found: connect this computer to a Wi-Fi or a cable.': 'Nessuna rete trovata: collega questo computer a una Wi-Fi o a un cavo.', 'On': 'Acceso', 'Off': 'Spento',
    'Turn on ⚙ Settings › FCP Remote.': 'Accendi ⚙ Impostazioni › FCP Remote.', 'The link and the QR code appear here by themselves.': 'Il link e il QR code compaiono qui da soli.',
    'FCP Remote · all controls': 'FCP Remote · tutti i controlli', 'Mixer, presets, macros, keyboards and a live preview of the output.': 'Mixer, preset, macro, tastiere e anteprima dal vivo dell’uscita.',
    'The image of FLUID under your fingers: play it as you do with the mouse.': 'L’immagine di FLUID sotto le dita: la suoni come fai col mouse.', 'Open on this computer': 'Apri su questo computer', 'Name (Bonjour)': 'Nome (Bonjour)',
    'iPhone hotspot (Wi-Fi)': 'Hotspot iPhone (Wi-Fi)', 'Android hotspot (Wi-Fi)': 'Hotspot Android (Wi-Fi)', 'Internet Sharing': 'Condivisione Internet', '1 device connected': '1 dispositivo collegato',
    'FCP Remote · link and QR code': 'FCP Remote · link e QR code', 'VIXER and FLUID from a phone, a tablet or another computer': 'VIXER e FLUID da un telefono, un tablet o un altro computer',
    'FCP Remote: phone and tablet guide': 'FCP Remote: guida per telefono e tablet', 'Web page · connect, link and QR code, FLUID Touch': 'Pagina web · collegarsi, link e QR code, FLUID Touch',
    'FCP Remote in FLUID: the image under your fingers': 'FCP Remote in FLUID: l’immagine sotto le dita',
    /* documentazione e tutorial */
    'Manuals and video tutorials of the FCP software. More videos are coming on YouTube.': 'Manuali e video tutorial dei software FCP. Altri video arrivano su YouTube.',
    'Video tutorials of the FCP software, one per topic, in English and Italian. They are published on YouTube; until then each one is marked Coming soon.': 'I video tutorial dei software FCP, uno per argomento, in inglese e in italiano. Escono su YouTube; finché non ci sono, ognuno è segnato In arrivo.',
    'English · PDF': 'Inglese · PDF', 'Italiano · PDF': 'Italiano · PDF', 'Coming on YouTube': 'In arrivo su YouTube', 'YouTube · English and Italian captions': 'YouTube · sottotitoli in inglese e in italiano',
    'English and Italian captions': 'Sottotitoli in inglese e in italiano', 'On the YouTube channel': 'Sul canale YouTube', 'More tutorials': 'Altri tutorial',
    /* GitHub */
    'Open the GitHub profile': 'Apri il profilo GitHub', 'Private': 'Privato', 'Public soon': 'Presto pubblico',
    /* impostazioni */
    'Account': 'Account', 'Sign in': 'Accedi', 'Sign out': 'Esci', 'Not signed in. Your email shows your page and supporter status.': 'Non hai fatto l’accesso. La tua email mostra la tua pagina e lo stato di sostenitore.',
    'Patch downloads': 'Patch scaricate', 'Patches are saved in Downloads › FCP Patches after the SHA-256 check.': 'Le patch si salvano in Download › FCP Patches dopo il controllo SHA-256.',
    'Messages from Feliciano': 'Messaggi di Feliciano', 'Message from Feliciano': 'Messaggio di Feliciano', 'No closed messages.': 'Nessun messaggio chiuso.', 'Show them again': 'Mostrali di nuovo',
    'Website': 'Sito', 'felicianochiriaco.it opens in your browser.': 'felicianochiriaco.it si apre nel browser.', 'Open the website': 'Apri il sito', 'Open the site': 'Apri il sito',
    'Search': 'Cerca', 'Search now': 'Cerca ora', 'Press ⌘K (Mac) or Ctrl+K (Windows) anywhere to search software, patches, manuals, extensions, news and settings. Each page also has its own filter.':
      'Premi ⌘K (Mac) o Ctrl+K (Windows) ovunque per cercare software, patch, manuali, estensioni, novità e impostazioni. Ogni pagina ha anche il suo filtro.',
    'Language': 'Lingua', 'Language of FCP Factory, like the language packs of VIXER and FLUID. Product names stay in English.': 'Lingua di FCP Factory, come i pacchetti lingua di VIXER e FLUID. I nomi dei prodotti restano in inglese.',
    /* filtri e ricerca */
    'Filter software…': 'Filtra i software…', 'Filter patches (Max, Ableton, TouchOSC, FLUID…)': 'Filtra le patch (Max, Ableton, TouchOSC, FLUID…)', 'Filter manuals and videos…': 'Filtra manuali e video…',
    'Filter videos…': 'Filtra i video…', 'Filter repositories…': 'Filtra i repository…', 'Filter news…': 'Filtra le novità…', 'Filter settings…': 'Filtra le impostazioni…',
    'Search software, patches, manuals, extensions, news, settings…': 'Cerca software, patch, manuali, estensioni, novità, impostazioni…', '↑↓ choose · Enter open · Esc close': '↑↓ scegli · Invio apri · Esc chiudi',
    'No results.': 'Nessun risultato.', 'Account · sign in / sign out': 'Account · accedi / esci', 'Patch downloads folder': 'Cartella delle patch scaricate', 'Search shortcut ⌘K': 'Scorciatoia di ricerca ⌘K',
    'FCP Factory settings': 'Impostazioni di FCP Factory', 'Open Feliciano Chiriaco’s website': 'Apri il sito di Feliciano Chiriaco'
  };
  /* 04/12/2026 · testi che arrivano dai dati (catalog.json, news.json, messages.json) e scritte rimaste in inglese.
     REGOLA: i termini tecnici restano SEMPRE in inglese (layer, clip, generator, mapping, timeline, automation, output, preset, macro,
     engine, synth, sample, fader, plug-in, folder, VCA, send, control surface, display, Assistant, moduli di PRECISION…); in italiano solo
     le spiegazioni. Quando si cambia un testo in catalog.json / news.json / messages.json va cambiata anche la riga qui sotto:
     scripts/lingua-mancanti.js elenca quelle che mancano. */
  const CONTENT = {
    /* interfaccia */
    'Your page': 'La tua pagina', 'Not installed': 'Non installato', 'VIXER supporter — every FCP software included': 'Sostenitore VIXER — tutti i software FCP inclusi',
    /* 04/12/2026: prezzi 20 / 10 / 30 */
    'Supporter — every FCP software included': 'Sostenitore — tutti i software FCP inclusi', 'VIXER supporter — FLUID included': 'Sostenitore VIXER — FLUID incluso',
        'Suggested donation 20 € · FLUID included · every FCP software 30 €': 'Donazione suggerita 20 € · FLUID incluso · tutti i software FCP 30 €',
    'Suggested donation 10 € · included in VIXER': 'Donazione suggerita 10 € · incluso in VIXER',
    'Suggested donation 10 € · every FCP software 30 €': 'Donazione suggerita 10 € · tutti i software FCP 30 €',
    /* anche per l'interfaccia ancora online (prima dell'email obbligatoria) */
    'VIXER (30 €) includes FLUID: complete it with 15 €.': 'VIXER (30 €) include FLUID: completalo con 15 €.',
    'Offline: supporter status not available. Downloads still work.': 'Offline: stato di sostenitore non disponibile. I download funzionano lo stesso.',
    'FLUID supporter': 'Sostenitore FLUID', 'VIXER includes FLUID: support VIXER to have both.': 'VIXER include FLUID: sostieni VIXER per averli entrambi.',
    'This email is not in the FCP list yet': 'Questa email non è ancora nell’elenco FCP', 'Supporter status not available.': 'Stato di sostenitore non disponibile.',
    'Download any FCP software from the site with this email, or start one of the apps with it.': 'Scarica un software FCP dal sito con questa email, oppure avvia una delle app con questa email.',
    'every FCP software included': 'tutti i software FCP inclusi', 'all FCP software': 'tutti i software FCP', 'with VIXER': 'con VIXER',
    'free': 'gratuito', 'Free': 'Gratuito', 'installer for Mac, Windows and Linux': 'installer per Mac, Windows e Linux',
    'included in VIXER': 'incluso in VIXER', 'included in VIXER (30 €)': 'incluso in VIXER (30 €)', 'Support MID SIDE APS': 'Sostieni MID SIDE APS',
    'Overview': 'Panoramica', 'First steps': 'Primi passi', 'All FCP videos': 'Tutti i video FCP',
    'YouTube channel': 'Canale YouTube', 'tutorials coming': 'tutorial in arrivo', 'YouTube, English and Italian': 'YouTube, in inglese e in italiano',
    'English with captions, description also in Italian': 'in inglese con sottotitoli, descrizione anche in italiano', 'FCP patches': 'Patch FCP', 'FCP layouts': 'Layout FCP',
    'Manual (English, PDF)': 'Manuale (inglese, PDF)', 'VIXER video tutorial': 'Video tutorial di VIXER',
    /* VIXER */
    'Audio-reactive live video mixer: layers, effects, mapping, timeline, 4 outputs. FLUID inside (SMOKE, SHAPEZ, HUMAN, DHRON, BODY).':
      'Video mixer audio-reactive per il live: layer, effetti, mapping, timeline, 4 output. FLUID dentro (SMOKE, SHAPEZ, HUMAN, DHRON, BODY).',
    'VIXER is a live video mixer that reacts to sound: clips, cameras and generators on unlimited layers, 25 effects, CHAOS and MAGIC, video mapping on buildings, a timeline with automation of everything, up to four projectors, 4K outputs, multichannel and spatial audio.':
      'VIXER è un video mixer per il live che reagisce al suono: clip, videocamere e generator su layer illimitati, 25 effetti, CHAOS e MAGIC, video mapping sugli edifici, una timeline con l’automation di tutto, fino a quattro proiettori, output 4K, audio multicanale e spaziale.',
    'FLUID, the fluid light synth, is included. BODY, HUMAN, SHAPEZ and DHRON are coming as extensions.': 'FLUID, il synth di luce fluida, è incluso. BODY, HUMAN, SHAPEZ e DHRON arrivano come estensioni.',
    'Layers, effects, CHAOS, MAGIC': 'Layer, effetti, CHAOS, MAGIC', 'Video mapping with letters and logos': 'Video mapping con lettere e loghi',
    'Timeline like a DAW, with automation': 'Timeline come in una DAW, con automation', 'Up to 4 outputs, Virtual Camera (Mac)': 'Fino a 4 output, Virtual Camera (Mac)',
    'MIDI, OSC on up to 6 ports, Ableton Link, Push': 'MIDI, OSC fino a 6 porte, Ableton Link, Push', 'Audio-reactive on every control': 'Audio-reactive su ogni controllo',
    'Layers, effects and the bar': 'Layer, effetti e la barra', 'Mapping with letters': 'Mapping con lettere', 'Timeline with automation': 'Timeline con automation',
    'Fluid light synth (included)': 'Synth di luce fluida (incluso)', 'Body tracking, human figures, shape synth, sound synth (included in FLUID)': 'Body tracking, figure umane, shape synth, sound synth (dentro FLUID)',
    'A GPU with WebGL; an audio interface is optional': 'Una GPU con WebGL; la scheda audio è facoltativa',
    'Free and open source. Attribution to Feliciano Chiriaco stays visible; the names and logos FCP, VIXER and FLUID are not licensed as trademarks. Donations to MID SIDE APS are voluntary.':
      'Gratuito e open source. L’attribuzione a Feliciano Chiriaco resta visibile; i nomi e i loghi FCP, VIXER e FLUID non sono concessi in licenza come marchi. Le donazioni a MID SIDE APS sono volontarie.',
    /* FLUID */
    'Synthesizer of light, shapes, figures and sound: SMOKE, SHAPEZ, HUMAN, DHRON and BODY, alone or together. 2 layers, 8 clips, one output. Included in VIXER.':
      'Synth di luce, forme, figure e suono: SMOKE, SHAPEZ, HUMAN, DHRON e BODY, da soli o insieme. 2 layer, 8 clip, un output. Incluso in VIXER.',
    'FLUID is a synthesizer that joins five engines: SMOKE (the light fluid: smoke, ink, sparks), SHAPEZ (shapes played by MIDI notes), HUMAN (human figures), DHRON (synthesis, sampling and granular sound that moves the visuals) and BODY (body and hands from the camera).':
      'FLUID è un synth che unisce cinque engine: SMOKE (il fluido di luce: fumo, inchiostro, scintille), SHAPEZ (forme suonate dalle note MIDI), HUMAN (figure umane), DHRON (synthesis, sampling e suono granular che muove le immagini) e BODY (corpo e mani dalla videocamera).',
    'Use one engine or several together: links between engines, 8 mega macros, mega presets with crossfade and one output. FLUID is inside VIXER and also an app of its own with 2 layers, up to 8 clips and one output.':
      'Usa un engine o più engine insieme: link tra gli engine, 8 mega macro, mega preset con crossfade e un output. FLUID è dentro VIXER ed è anche un’app a sé con 2 layer, fino a 8 clip e un output.',
    'SMOKE · SHAPEZ · HUMAN · DHRON · BODY in one synthesizer': 'SMOKE · SHAPEZ · HUMAN · DHRON · BODY in un solo synth',
    '8 mega macros and mega presets (P1–P8, crossfade 0–10 s)': '8 mega macro e mega preset (P1–P8, crossfade 0–10 s)',
    'Links: BODY moves HUMAN, hands paint SMOKE, sound moves the visuals': 'Link: BODY muove HUMAN, le mani dipingono SMOKE, il suono muove le immagini',
    'MIDI, OSC, Ableton Link, TouchOSC; transparent background; Virtual Camera (Mac)': 'MIDI, OSC, Ableton Link, TouchOSC; sfondo trasparente; Virtual Camera (Mac)',
    'Brush, colours, shapes': 'Brush, colori, forme', 'Presets on pads': 'Preset sui pad',
    'The five engines, the window, the image you can play': 'I cinque engine, la finestra, l’immagine da suonare',
    'Performance presets and mega presets': 'Performance preset e mega preset', 'P1–P8, Fade, mega presets': 'P1–P8, Fade, mega preset',
    'Play the image': 'Suona l’immagine', 'Mouse, hands, OSC multitouch, MIDI/MPE, FCP Remote': 'Mouse, mani, OSC multitouch, MIDI/MPE, FCP Remote',
    'The engine mixer': 'L’engine mixer', 'The five engines': 'I cinque engine', 'Morph and Auto paths': 'Morph e Auto path',
    'Four presets, paths, loop, speed in bars, REC': 'Quattro preset, path, loop, speed in battute, REC', 'Mega macros': 'Mega macro',
    'M1–M8 and assigning with the target': 'M1–M8 e l’assegnazione con il target', 'One engine inside another': 'Un engine dentro l’altro',
    'Notes that make images': 'Note che fanno immagini', 'Shapes, smoke and light for every note': 'Forme, fumo e luce per ogni nota',
    'Describe it': 'Descrivilo', 'FLUID from words, offline': 'FLUID dalle parole, offline', 'MIDI, MPE, OSC and patches': 'MIDI, MPE, OSC e patch',
    'Audio restoration: app with the spectrum, editor and modules inside the DAW (AU / VST3, C++, Electron)': 'Restauro audio: app con lo spettro, editor e moduli dentro la DAW (AU / VST3, C++, Electron)',
    'Pitch editor for voice, instruments and chords (AU / VST3, app, C++, Electron)': 'Editor di intonazione per voce, strumenti e accordi (AU / VST3, app, C++, Electron)',
    /* TouchR Bridge */
    'REAPER and Behringer X-Touch working as one control surface.': 'REAPER e Behringer X-Touch come una sola control surface.',
    'FCP TouchR Bridge turns the Behringer X-Touch into a real control surface for REAPER, based on CSI (Control Surface Integrator) and on an X-Touch profile written by Feliciano Chiriaco.':
      'FCP TouchR Bridge trasforma la Behringer X-Touch in una vera control surface per REAPER, basata su CSI (Control Surface Integrator) e su un profilo X-Touch scritto da Feliciano Chiriaco.',
    'Faders that stay where you leave them': 'Fader che restano dove li lasci', 'Plug-ins on the knobs': 'Plug-in sulle manopole',
    'Folders, VCAs, sends, receives': 'Folder, VCA, send, receive', 'Transport, markers, automation, F1-F8': 'Transport, marker, automation, F1-F8',
    'Behringer X-Touch in MC mode': 'Behringer X-Touch in modalità MC',
    'Internet during installation: the installer downloads CSI v7 from its official source': 'Internet durante l’installazione: l’installer scarica CSI v7 dalla fonte ufficiale',
    'The X-Touch profile and the guide are by Feliciano Chiriaco. CSI is a separate free extension with its own terms.':
      'Il profilo X-Touch e la guida sono di Feliciano Chiriaco. CSI è un’estensione gratuita separata, con i suoi termini.',
    'Download for macOS (Apple Silicon and Intel)': 'Scarica per macOS (Apple Silicon e Intel)', 'Download for Windows 10/11': 'Scarica per Windows 10/11', 'Download for Linux': 'Scarica per Linux',
    'install, button map, customisation': 'installazione, button map, personalizzazione',
    /* PRECISION */
    'Mastering, manual or automatic: 11 studio modules (passive EQ, colour comp, Glue, multiband, de-esser, saturation, transients, stereo, clipper, true-peak limiter), genre and voice recognition. App and plug-ins for macOS (AU / VST3), Windows and Linux (VST3, Beta).':
      'Mastering manuale o automatico: 11 moduli da studio (passive EQ, colour comp, Glue, multiband, de-esser, saturation, transients, stereo, clipper, true-peak limiter), riconoscimento del genere e della voce. App e plug-in per macOS (AU / VST3), Windows e Linux (VST3, Beta).',
    'FCP PRECISION is a mastering tool: one DSP engine for the app and for the AU and VST3 plug-ins, with the same interface.':
      'FCP PRECISION è uno strumento di mastering: un solo engine DSP per l’app e per i plug-in AU e VST3, con la stessa interfaccia.',
    'Two modes, always switchable: manual (every parameter by hand) and automatic, which analyses the track, recognises the genre and the voice with a neural network running on your computer (YAMNet), or matches a reference track, and fills the same controls you then fine-tune. Voice protection (HTDemucs) keeps the voice from dropping when the beat comes in.':
      'Due modalità, sempre intercambiabili: manuale (ogni parametro a mano) e automatica, che analizza il brano, riconosce il genere e la voce con una rete neurale che gira sul tuo computer (YAMNet), oppure segue una reference track, e compila gli stessi controlli che poi rifinisci. La Voice protection (HTDemucs) evita che la voce cali quando entra il beat.',
    'Automatic or manual mastering, genre profiles (Rap, Electronic, Ambient, Classical, Neutral) or Recognise': 'Mastering automatico o manuale, profili di genere (Rap, Electronic, Ambient, Classical, Neutral) o Recognise',
    'New in 1.5: 11 movable modules — passive EQ with RTA, colour mastering compressor, console Glue, multiband with expansion, smart de-esser, 5-style saturation with tone and focus, transient shaper with before/after scope, console stereo image, classic clipper, 4x true-peak limiter':
      'Novità della 1.5: 11 moduli spostabili — passive EQ con RTA, colour mastering compressor, Glue da console, multiband con expansion, de-esser intelligente, saturation in 5 stili con tone e focus, transient shaper con scope before/after, stereo image da console, classic clipper, true-peak limiter 4x',
    'The assistant uses only the modules the track needs: boosts on the passive EQ, sibilants intact, a guard that keeps the low end clean, voice protection when the beat comes in':
      'L’Assistant usa solo i moduli che servono al brano: boost sul passive EQ, sibilanti intatte, una guard che tiene pulite le basse, voice protection quando entra il beat',
    'Six displays: spectrogram, waveform, sonogram, spectrum, loudness, vectorscope': 'Sei display: spectrogram, waveform, sonogram, spectrum, loudness, vectorscope',
    'EBU R128 and true peak, MASTER / ORIGINAL with Match level, WAV 16/24/32 float export': 'EBU R128 e true peak, MASTER / ORIGINAL con Match level, export WAV 16/24/32 float',
    'Factory presets for rap, trap, electronic, ambient, classical, pop, rock, lo-fi and voice': 'Factory preset per rap, trap, electronic, ambient, classical, pop, rock, lo-fi e voce',
    'The window, the 11-module chain, the displays, MASTER / ORIGINAL and Match level': 'La finestra, la catena di 11 moduli, i display, MASTER / ORIGINAL e Match level',
    'Automatic master': 'Master automatico', "Genre or Recognise, loudness target, reference track, the assistant's notes": 'Genre o Recognise, loudness target, reference track, le note dell’Assistant',
    'The modules by hand': 'I moduli a mano', 'Voice protection and clean low end': 'Voice protection e basse pulite',
    'The voice never drops when the beat comes in; the saturation guard': 'La voce non cala mai quando entra il beat; la saturation guard',
    'The AU / VST3 plug-in': 'Il plug-in AU / VST3', 'Listen, Stop, Analyse and master inside the DAW': 'Listen, Stop, Analyse e mastering dentro la DAW',
    'macOS 11+ (Apple Silicon and Intel)': 'macOS 11+ (Apple Silicon e Intel)', 'For the plug-in: a DAW that loads AU or VST3': 'Per il plug-in: una DAW che carica AU o VST3',
    'An email at first launch (the same for app and plug-in)': 'Un’email al primo avvio (la stessa per app e plug-in)',
    'Free and open source. Attribution to Feliciano Chiriaco stays visible; the names and logos FCP and PRECISION are not licensed as trademarks. YAMNet (Google, Apache 2.0), HTDemucs (Meta, MIT), the VST3 SDK (Steinberg, MIT), Eigen (MPL 2.0) and miniaudio (MIT-0) keep their licences, included in the app and plug-ins. Donations to MID SIDE APS are voluntary.':
      'Gratuito e open source. L’attribuzione a Feliciano Chiriaco resta visibile; i nomi e i loghi FCP e PRECISION non sono concessi in licenza come marchi. YAMNet (Google, Apache 2.0), HTDemucs (Meta, MIT), il VST3 SDK (Steinberg, MIT), Eigen (MPL 2.0) e miniaudio (MIT-0) mantengono le loro licenze, incluse nell’app e nei plug-in. Le donazioni a MID SIDE APS sono volontarie.',
    'Download for Apple Silicon Mac (macOS 11+) · .pkg with app, AU, VST3 and FCP Factory · 290 MB': 'Scarica per Mac Apple Silicon (macOS 11+) · .pkg con app, AU, VST3 e FCP Factory · 290 MB',
    'Download for Intel Mac (macOS 11+) · .pkg with app, AU, VST3 and FCP Factory · 302 MB': 'Scarica per Mac Intel (macOS 11+) · .pkg con app, AU, VST3 e FCP Factory · 302 MB',
    /* 04/12/2026: PRECISION anche per Windows e Linux */
    'New, in Beta: also for Windows (app and VST3 plug-in with the full window) and Linux (app and VST3 plug-in with the controls of the DAW).':
      'Novità, in Beta: anche per Windows (app e plug-in VST3 con la finestra completa) e Linux (app e plug-in VST3 con i controlli della DAW).',
    'macOS 11+ (Apple Silicon and Intel), Windows 10 / 11 (64 bit, Beta) or Linux (64 bit, glibc 2.28+, Beta)': 'macOS 11+ (Apple Silicon e Intel), Windows 10 / 11 (64 bit, Beta) o Linux (64 bit, glibc 2.28+, Beta)',
    'For the plug-in: a DAW that loads AU or VST3 (VST3 only on Windows and Linux)': 'Per il plug-in: una DAW che carica AU o VST3 (solo VST3 su Windows e Linux)',
    'Download for Windows 10 / 11 (Beta) · setup with app, VST3 and FCP Factory · 268 MB': 'Scarica per Windows 10 / 11 (Beta) · setup con app, VST3 e FCP Factory · 268 MB',
    'Download for Linux (64 bit, Beta) · .tar.gz with app, VST3 and FCP Factory · 323 MB': 'Scarica per Linux (64 bit, Beta) · .tar.gz con app, VST3 e FCP Factory · 323 MB',
    'FCP PRECISION is now on Windows and Linux (Beta)': 'FCP PRECISION ora c’è anche per Windows e Linux (Beta)',
    'The mastering app and the VST3 plug-in now run on Windows 10 / 11 and Linux too, besides macOS, as a Beta. Free, from the site or from FCP Factory.':
      'L’app di mastering e il plug-in VST3 ora funzionano anche su Windows 10 / 11 e Linux, oltre che su macOS, in versione Beta. Gratuito, dal sito o da FCP Factory.',
    'Download PRECISION': 'Scarica PRECISION',
    'Controller pages for Ableton Push and other hardware controllers: every module on eight knobs that follow the selected page (AU and VST3)':
      'Pagine per controller per Ableton Push e gli altri controller hardware: ogni modulo su otto manopole che seguono la pagina scelta (AU e VST3)',
    'FCP PRECISION 1.5: now with Ableton Push control':
      'FCP PRECISION 1.5: ora con il controllo per Ableton Push',
    'PRECISION 1.5.0 now shows every module on Ableton Push and on other hardware controllers: a page selector and eight knobs that follow the module you choose. Also fixed: two knobs that were hidden under the panel in small windows. Download it again and reinstall it (Mac, Windows and Linux). Your settings stay. Manual in English and Italian updated.':
      'PRECISION 1.5.0 ora mostra ogni modulo su Ableton Push e sugli altri controller hardware: un selettore di pagina e otto manopole che seguono il modulo scelto. Corrette anche due manopole che restavano nascoste sotto il pannello nelle finestre piccole. Riscaricala e reinstallala (Mac, Windows e Linux). Le impostazioni restano. Manuale in italiano e inglese aggiornato.',
    'FCP PRECISION 1.5: Ableton Push control':
      'FCP PRECISION 1.5: il controllo per Ableton Push',
    'Every module of PRECISION is now on Ableton Push and on other hardware controllers: the plug-in has controller pages (Input, EQ, M/S, Dynamics, De-esser, Saturation, Clipper, Glue, Passive EQ, Color, Limiter…) and eight knobs that follow the selected page, with real names and values. Also fixed two hidden knobs in small windows. Manual updated, chapter 28.':
      'Ogni modulo di PRECISION ora è sul Push di Ableton e sugli altri controller hardware: il plug-in ha le pagine per controller (Input, EQ, M/S, Dynamics, De-esser, Saturation, Clipper, Glue, Passive EQ, Color, Limiter…) e otto manopole che seguono la pagina scelta, con i nomi e i valori veri. Corrette anche due manopole nascoste nelle finestre piccole. Manuale aggiornato, capitolo 28.',
    'FCP PRECISION 1.5: download it again': 'FCP PRECISION 1.5: riscaricala',
    'New in version 1.5.0: choose the audio output of the app (on Windows also ASIO drivers), the top bar fits any window and the assistant hints are translated. If you installed PRECISION on or before 4 December, download it again and reinstall it (Mac, Windows and Linux). Your settings stay.':
      'Novità della versione 1.5.0: scegli l’uscita audio dell’app (su Windows anche i driver ASIO), la barra in alto si adatta a ogni finestra e i suggerimenti dell’Assistant sono tradotti. Se hai installato PRECISION il 4 dicembre o prima, riscaricala e reinstallala (Mac, Windows e Linux). Le tue impostazioni restano.',
    'Choose the audio output of the app: any interface on Mac and Linux, WASAPI, DirectSound, MME or ASIO drivers on Windows': 'Scegli l’uscita audio dell’app: qualsiasi scheda su Mac e Linux, driver WASAPI, DirectSound, MME o ASIO su Windows',
    'FCP PRECISION on Windows and Linux (Beta)': 'FCP PRECISION su Windows e Linux (Beta)',
    'PRECISION 1.5 now runs on Windows 10 / 11 and Linux too, as a Beta: the mastering app with the same 11 modules and the assistant, and the VST3 plug-in (full window on Windows, DAW controls on Linux). Setup for Windows and archive for Linux, each with FCP Factory inside.':
      'PRECISION 1.5 ora funziona anche su Windows 10 / 11 e Linux, in Beta: l’app di mastering con gli stessi 11 moduli e l’Assistant, e il plug-in VST3 (finestra completa su Windows, controlli della DAW su Linux). Setup per Windows e archivio per Linux, ciascuno con dentro FCP Factory.',
    'The window, the six displays, MASTER / ORIGINAL and Match level': 'La finestra, i sei display, MASTER / ORIGINAL e Match level',
    'Genre or Recognise, loudness target, reference track': 'Genre o Recognise, loudness target, reference track',
    'Input, EQ curve, 3-band dynamics, stereo, true-peak limiter': 'Input, EQ curve, dynamics a 3 bande, stereo, true-peak limiter',
    'The voice never drops when the beat comes in': 'La voce non cala mai quando entra il beat',
    /* 09/12/2026: PRECISION 1.6 e PRECISION Suite (catalog.json, news.json, messages.json) */
    'Mastering, manual or automatic, in mono, stereo and multichannel up to 7.1.4: 13 modules with up to 3 instances, genre and voice recognition, and the new PRECISION Suite (every module, a meter and six visualizers as separate AU / VST3 plug-ins). Mac 1.6.2; Windows and Linux 1.6.2 Beta (VST3).':
      'Mastering manuale o automatico, in mono, stereo e multicanale fino al 7.1.4: 13 moduli con fino a 3 istanze, riconoscimento del genere e della voce, e la nuova PRECISION Suite (ogni modulo, un meter e sei visualizer come plug-in AU / VST3 separati). Mac 1.6.2; Windows e Linux 1.6.2 Beta (VST3).',
    'New in 1.6: mono, stereo and multichannel mastering up to 7.1.4 with a view for every channel, the new Input and M/S EQ modules, an 8-band Passive EQ and up to 3 instances of the optional modules. The PRECISION Suite turns every module into a separate AU / VST3 plug-in (PRECISION Saturator, PRECISION Glue Compressor, PRECISION Limiter…), plus PRECISION Meter and six visualizers, all included in the download (on Linux the 13 modules).':
      'Novità della 1.6: mastering in mono, stereo e multicanale fino al 7.1.4 con una vista per ogni canale, i nuovi moduli Input e M/S EQ, un Passive EQ a 8 bande e fino a 3 istanze dei moduli facoltativi. La PRECISION Suite trasforma ogni modulo in un plug-in AU / VST3 separato (PRECISION Saturator, PRECISION Glue Compressor, PRECISION Limiter…), più PRECISION Meter e sei visualizer, tutti inclusi nel download (su Linux i 13 moduli).',
    '1.6.2 runs on Mac (Apple Silicon and Intel) and, as a Beta, on Windows (app and VST3 plug-ins with the full window) and Linux (app and VST3 plug-ins with the controls of the DAW; of the Suite, the 13 modules).':
      'La 1.6.2 funziona su Mac (Apple Silicon e Intel) e, in Beta, su Windows (app e plug-in VST3 con la finestra completa) e Linux (app e plug-in VST3 con i controlli della DAW; della Suite, i 13 moduli).',
    'Multichannel up to 7.1.4 (mono, stereo, quad, 5.1, 7.1, 7.1.4) in the app, the plug-in and the export, with per-channel trims, LFE handling and one linked true-peak limiter':
      'Multicanale fino al 7.1.4 (mono, stereo, quad, 5.1, 7.1, 7.1.4) nell’app, nel plug-in e nell’export, con trim per canale, gestione dell’LFE e un solo true-peak limiter collegato',
    'Per-channel views: waveform, spectrogram, sonogram and spectrum with one lane per channel, LEVELS meters with one bar per channel':
      'Viste per canale: waveform, spectrogram, sonogram e spectrum con una corsia per canale, meter LEVELS con una barra per canale',
    '13 modules: Input, M/S EQ, Equalizer, 8-band Passive EQ, De-esser v3, Dynamics, Colour comp, Transient, Saturation, Stereo, Clipper, Glue, Limiter':
      '13 moduli: Input, M/S EQ, Equalizer, Passive EQ a 8 bande, De-esser v3, Dynamics, Colour comp, Transient, Saturation, Stereo, Clipper, Glue, Limiter',
    'Up to 3 instances of the seven optional modules, each with its own controls':
      'Fino a 3 istanze dei sette moduli facoltativi, ognuna con i suoi controlli',
    'PRECISION Suite: every module as a separate AU / VST3 plug-in, plus PRECISION Meter and six visualizers (Spectrum, Spectrogram, Sonogram, Waveform, Loudness, Stereo Scope); Mac and Windows, on Linux the 13 modules; manufacturer FCP Plugins, no Assistant':
      'PRECISION Suite: ogni modulo come plug-in AU / VST3 separato, più PRECISION Meter e sei visualizer (Spectrum, Spectrogram, Sonogram, Waveform, Loudness, Stereo Scope); Mac e Windows, su Linux i 13 moduli; produttore FCP Plugins, senza Assistant',
    'A 5.1 track, one lane per channel':
      'Un brano 5.1, una corsia per canale',
    'Instances 2 and 3':
      'Istanze 2 e 3',
    'PRECISION 1.6 · Overview video':
      'PRECISION 1.6 · Video di presentazione',
    'The Assistant, the modules, instances, multichannel · 3:34, English captions':
      'L’Assistant, i moduli, le istanze, il multicanale · 3:34, didascalie in inglese',
    'The window, the module chain, the displays, MASTER / ORIGINAL and Match level':
      'La finestra, la catena dei moduli, i display, MASTER / ORIGINAL e Match level',
    'PRECISION 1.6.2 and the PRECISION Suite: macOS 11+ (Apple Silicon and Intel)':
      'PRECISION 1.6.2 e la PRECISION Suite: macOS 11+ (Apple Silicon e Intel)',
    'PRECISION 1.6.2 Beta: Windows 10 / 11 (64 bit, WebView2) or Linux (64 bit, glibc 2.28+)':
      'PRECISION 1.6.2 Beta: Windows 10 / 11 (64 bit, WebView2) o Linux (64 bit, glibc 2.28+)',
    'For multichannel: a quad, 5.1, 7.1 or 7.1.4 track or bus in the DAW':
      'Per il multicanale: una traccia o un bus quad, 5.1, 7.1 o 7.1.4 nella DAW',
    'An email at first launch (the same for the app, the plug-in and the whole Suite)':
      'Un’email al primo avvio (la stessa per l’app, il plug-in e tutta la Suite)',
    'Free and open source. Attribution to Feliciano Chiriaco stays visible; the names and logos FCP and PRECISION are not licensed as trademarks. YAMNet (Google, Apache 2.0), HTDemucs (Meta, MIT), the VST3 SDK (Steinberg, MIT), Eigen (MPL 2.0), miniaudio (MIT-0) and, on Windows, Microsoft WebView2 (Microsoft terms) keep their licences, included in the app and plug-ins. Donations to MID SIDE APS are voluntary.':
      'Gratuito e open source. L’attribuzione a Feliciano Chiriaco resta visibile; i nomi e i loghi FCP e PRECISION non sono concessi in licenza come marchi. YAMNet (Google, Apache 2.0), HTDemucs (Meta, MIT), il VST3 SDK (Steinberg, MIT), Eigen (MPL 2.0), miniaudio (MIT-0) e, su Windows, Microsoft WebView2 (termini Microsoft) mantengono le loro licenze, incluse nell’app e nei plug-in. Le donazioni a MID SIDE APS sono volontarie.',
    'Quick guide (English, PDF)':
      'Guida rapida (inglese, PDF)',
    'Download 1.6.2 for Apple Silicon Mac (macOS 11+) · .pkg with app, AU / VST3, Suite and FCP Factory · 423 MB':
      'Scarica la 1.6.2 per Mac Apple Silicon (macOS 11+) · .pkg con app, AU / VST3, Suite e FCP Factory · 423 MB',
    'Download 1.6.2 for Intel Mac (macOS 11+) · .pkg with app, AU / VST3, Suite and FCP Factory · 431 MB':
      'Scarica la 1.6.2 per Mac Intel (macOS 11+) · .pkg con app, AU / VST3, Suite e FCP Factory · 431 MB',
    'Download 1.6.2 Beta for Windows 10 / 11 · setup with app, VST3, Suite and FCP Factory · 288 MB':
      'Scarica la 1.6.2 Beta per Windows 10 / 11 · setup con app, VST3, Suite e FCP Factory · 288 MB',
    'Download 1.6.2 Beta for Linux (64 bit) · .tar.gz with app, VST3, Suite and FCP Factory · 339 MB':
      'Scarica la 1.6.2 Beta per Linux (64 bit) · .tar.gz con app, VST3, Suite e FCP Factory · 339 MB',
    'PRECISION quick guide':
      'Guida rapida di PRECISION',
    'FCP PRECISION 1.6 and the PRECISION Suite':
      'FCP PRECISION 1.6 e la PRECISION Suite',
    'PRECISION 1.6 masters in mono, stereo and multichannel up to 7.1.4, with a view for every channel, new Input and M/S EQ modules, an 8-band Passive EQ and up to 3 instances of the optional modules. The new PRECISION Suite turns every module into a separate AU / VST3 plug-in (Saturator, Glue Compressor, Limiter…), plus PRECISION Meter and six visualizers, all included in the download (on Linux the 13 modules). New manual, quick guide and video in English and Italian. Windows and Linux get 1.6.0 too, as a Beta.':
      'PRECISION 1.6 masterizza in mono, stereo e multicanale fino al 7.1.4, con una vista per ogni canale, i nuovi moduli Input e M/S EQ, un Passive EQ a 8 bande e fino a 3 istanze dei moduli facoltativi. La nuova PRECISION Suite trasforma ogni modulo in un plug-in AU / VST3 separato (Saturator, Glue Compressor, Limiter…), più PRECISION Meter e sei visualizer, tutti inclusi nel download (su Linux i 13 moduli). Manuale nuovo, guida rapida e video in italiano e inglese. Anche Windows e Linux passano alla 1.6.0, in Beta.',
    'FCP PRECISION 1.6 is out':
      'È uscito FCP PRECISION 1.6',
    'Free update. New in 1.6: multichannel mastering up to 7.1.4 with per-channel views, every module duplicable up to 3 times, new Input and M/S EQ modules, an 8-band Passive EQ, and the PRECISION Suite: each module, a complete Meter and six visualizers as separate AU / VST3 plug-ins, all included in the download. New manual in English and Italian with video. Download it and install it over this version: your settings stay.':
      'Aggiornamento gratuito. Novità della 1.6: mastering multicanale fino al 7.1.4 con viste per canale, ogni modulo duplicabile fino a 3 volte, i nuovi moduli Input e M/S EQ, un Passive EQ a 8 bande e la PRECISION Suite: ogni modulo, un Meter completo e sei visualizer come plug-in AU / VST3 separati, tutti inclusi nel download. Manuale nuovo in italiano e inglese, con video. Scaricala e installala sopra questa versione: le tue impostazioni restano.',
    'Download PRECISION 1.6':
      'Scarica PRECISION 1.6',
    'Mastering up to 7.1.4, duplicable modules and the new PRECISION Suite: Saturator, Glue Compressor, Limiter, Meter and every other module as separate AU / VST3 plug-ins, all included in the PRECISION download. Free, from the site or from FCP Factory.':
      'Mastering fino al 7.1.4, moduli duplicabili e la nuova PRECISION Suite: Saturator, Glue Compressor, Limiter, Meter e ogni altro modulo come plug-in AU / VST3 separati, tutti inclusi nel download di PRECISION. Gratuito, dal sito o da FCP Factory.',
    /* VIRTUAL DAC */
    'Virtual audio router between apps on macOS.': 'Router audio virtuale tra le app su macOS.',
    'VIRTUAL DAC routes audio between apps on macOS without cables: Ableton, the browser, DHRON into VIXER and FLUID.': 'VIRTUAL DAC porta l’audio tra le app su macOS senza cavi: Ableton, il browser, DHRON dentro VIXER e FLUID.',
    'In development: it will arrive here first. Follow the news.': 'In sviluppo: arriverà prima qui. Segui le novità.',
    /* documentazione e tutorial */
    'Ableton, Max, Pure Data, TouchDesigner, TouchOSC, every OSC address': 'Ableton, Max, Pure Data, TouchDesigner, TouchOSC, ogni indirizzo OSC',
    'Software, patches, documentation, tutorials, search, language': 'Software, patch, documentazione, tutorial, ricerca, lingua',
    'Change the language (English / Italiano)': 'Cambiare la lingua (English / Italiano)', 'Quick Start: from first launch to projection': 'Quick Start: dal primo avvio alla proiezione',
    'The interface': 'L’interfaccia', 'Layers, clips and generators': 'Layer, clip e generator', 'Effects, macros and audio reactivity': 'Effetti, macro e audio reactivity',
    'Timeline and automation': 'Timeline e automation', 'Outputs, REC and streaming': 'Output, REC e streaming', 'PROGRAM: scenes of the whole set': 'PROGRAM: le scene di tutto il set',
    'HANDS and Push / MPE': 'HANDS e Push / MPE', 'MIDI, OSC and ready-made patches': 'MIDI, OSC e patch pronte',
    'Connect a phone or tablet to VIXER': 'Collegare un telefono o un tablet a VIXER', 'The pages: Performance, Mixer, panels, search': 'Le pagine: Performance, Mixer, pannelli, ricerca',
    'Assign macros from the phone, live preview': 'Assegnare le macro dal telefono, preview live', 'Without internet, by USB cable (iPhone and Android)': 'Senza internet, con il cavo USB (iPhone e Android)',
    'Play the image with FLUID from the phone': 'Suonare l’immagine con FLUID dal telefono', 'Paint with the fluid (FLUID and VIXER)': 'Dipingere con il fluido (FLUID e VIXER)',
    'SHAPEZ for FLUID and VIXER': 'SHAPEZ per FLUID e VIXER', 'HUMAN for VIXER and FLUID': 'HUMAN per VIXER e FLUID', 'DHRON for VIXER and FLUID': 'DHRON per VIXER e FLUID',
    'Notes and voices': 'Note e voci', 'The 23 generators': 'I 23 generator', 'Clones and look': 'Cloni e look', 'Modulation and macros': 'Modulation e macro',
    'Presets, pads, playlist': 'Preset, pad, playlist', 'Gestures: hands, MPE, OSC': 'Gesti: mani, MPE, OSC', 'OSC, MIDI and the patches': 'OSC, MIDI e le patch',
    'Camera and Live: you, humanized live': 'Camera e Live: tu, umanizzato dal vivo', 'Person: a real face and real hands, alive': 'Person: un volto vero e mani vere, vivi',
    'Photos, presets and control': 'Foto, preset e controllo', 'Synthesis: oscillators, tunings, filter, LFO': 'Synthesis: oscillator, tuning, filter, LFO',
    'Samples: library, your voice, resample': 'Sample: library, la tua voce, resample', 'Grains, live granulator and glitch': 'Grain, granulator dal vivo e glitch',
    'Play with your hands (camera)': 'Suonare con le mani (camera)', 'Arpeggiator, MPE, MIDI, OSC and Max for Live': 'Arpeggiator, MPE, MIDI, OSC e Max for Live',
    'Ableton Live and Push: VIXER-Remote for Max for Live': 'Ableton Live e Push: VIXER-Remote per Max for Live', 'Max: play VIXER and FLUID from Max': 'Max: suonare VIXER e FLUID da Max',
    'Pure Data: play FLUID inside VIXER from Pd': 'Pure Data: suonare FLUID dentro VIXER da Pd', 'TouchDesigner: play FLUID inside VIXER from TouchDesigner': 'TouchDesigner: suonare FLUID dentro VIXER da TouchDesigner',
    'TouchOSC: a phone or tablet remote for VIXER and FLUID': 'TouchOSC: un remote su telefono o tablet per VIXER e FLUID',
    /* GitHub */
    'Source code of the FCP software on GitHub (GNU AGPL-3.0). FCP Factory, the plug-ins, PRECISION, VIXER and FLUID are public; TouchR Bridge and Virtual DAC follow.':
      'Il codice sorgente dei software FCP su GitHub (GNU AGPL-3.0). FCP Factory, i plugin, PRECISION, VIXER e FLUID sono pubblici; TouchR Bridge e Virtual DAC seguiranno.',
    'Convolution and algorithmic reverb with an app to measure spaces (AU / VST3, C++, Electron)': 'Riverbero a convoluzione e algoritmico con l\'app per misurare gli spazi (AU / VST3, C++, Electron)',
    'De-esser for vocals (AU / VST3, C++)': 'De-esser per la voce (AU / VST3, C++)', 'Vocal body saturator (AU / VST3, C++)': 'Saturatore del corpo della voce (AU / VST3, C++)',
    'Tape machine (AU / VST3, C++)': 'Macchina a nastro (AU / VST3, C++)', 'Psychoacoustic processor (AU / VST3, C++)': 'Processore psicoacustico (AU / VST3, C++)',
    'Audio-reactive video mixer (Electron, WebGL)': 'Video mixer audio-reactive (Electron, WebGL)', 'Fluid light synth (extension and standalone)': 'Synth di luce fluida (estensione e standalone)',
    'This app: shell + remote interface': 'Questa app: shell + interfaccia remota', 'Mastering app and AU / VST3 plug-ins (C++, Electron)': 'App di mastering e plug-in AU / VST3 (C++, Electron)',
    'Virtual audio router for macOS': 'Router audio virtuale per macOS',
    /* news e messaggi */
    'Mastering for macOS, app and AU / VST3 plug-ins: 11 studio modules (passive EQ with RTA, colour comp, Glue, de-esser, saturation, transients, clipper…), an assistant that uses only what the track needs and keeps the low end clean and the sibilants intact, voice protection. Manual in English and Italian. Free and open source.':
      'Mastering per macOS, app e plug-in AU / VST3: 11 moduli da studio (passive EQ con RTA, colour comp, Glue, de-esser, saturation, transients, clipper…), un Assistant che usa solo quello che serve al brano, tiene pulite le basse e lascia intatte le sibilanti, voice protection. Manuale in inglese e in italiano. Gratuito e open source.',
    'Free for everyone on Mac, Windows and Linux: FCP Remote from your phone or tablet, OSC on up to 6 ports, macro pages, MIDI Program Change and FLUID 1.0 inside, with SMOKE, SHAPEZ, HUMAN, DHRON and BODY.':
      'Gratuito per tutti su Mac, Windows e Linux: FCP Remote dal telefono o dal tablet, OSC fino a 6 porte, macro pages, MIDI Program Change e FLUID 1.0 dentro, con SMOKE, SHAPEZ, HUMAN, DHRON e BODY.',
    'The FLUID synthesizer of light, shapes, figures and sound as an app of its own: SMOKE, SHAPEZ, HUMAN, DHRON and BODY, alone or together. Mac, Windows and Linux. Included in VIXER.':
      'Il synth FLUID di luce, forme, figure e suono come app a sé: SMOKE, SHAPEZ, HUMAN, DHRON e BODY, da soli o insieme. Mac, Windows e Linux. Incluso in VIXER.',
    'REAPER and Behringer X-Touch as one control surface: faders that stay put, plug-ins on the knobs, folders and VCAs. Free installer for Mac, Windows and Linux, with the guide.':
      'REAPER e Behringer X-Touch come una sola control surface: fader che restano fermi, plug-in sulle manopole, folder e VCA. Installer gratuito per Mac, Windows e Linux, con la guida.',
    'FCP Factory prototype': 'Prototipo di FCP Factory',
    'One free app to find, download and update all Feliciano Chiriaco Plugins software. Direct downloads from the site stay available.':
      'Una sola app gratuita per trovare, scaricare e aggiornare tutti i software di Feliciano Chiriaco Plugins. I download diretti dal sito restano disponibili.',
    'The FLUID light synth as an app of its own. Included with VIXER, or on its own.': 'Il synth di luce FLUID come app a sé. Incluso con VIXER, o da solo.',
    'Mastering for macOS, app and AU / VST3 plug-ins: 11 studio modules and an assistant that keeps the low end clean and the voice steady. Free, from the site or from FCP Factory.':
      'Mastering per macOS, app e plug-in AU / VST3: 11 moduli da studio e un Assistant che tiene pulite le basse e stabile la voce. Gratuito, dal sito o da FCP Factory.',
    'A new free version of VIXER is ready: FCP Remote from your phone or tablet, OSC on 6 ports, macro pages and FLUID 1.0 inside. Download it now: your version keeps working.':
      'È pronta una nuova versione gratuita di VIXER: FCP Remote dal telefono o dal tablet, OSC su 6 porte, macro pages e FLUID 1.0 dentro. Scaricala ora: la tua versione continua a funzionare.',
    'The first full version of FLUID Standalone is ready: SMOKE, SHAPEZ, HUMAN, DHRON and BODY, alone or together. Download it now: your version keeps working.':
      'La prima versione completa di FLUID Standalone è pronta: SMOKE, SHAPEZ, HUMAN, DHRON e BODY, da soli o insieme. Scaricala ora: la tua versione continua a funzionare.',
    'Free update with FCP Remote, OSC on 6 ports, macro pages and FLUID 1.0 inside. Download it from the site or from FCP Factory.':
      'Aggiornamento gratuito con FCP Remote, OSC su 6 porte, macro pages e FLUID 1.0 dentro. Scaricalo dal sito o da FCP Factory.',
    /* 09/12/2026: FCP HOMER 1.0 (catalog.json, news.json, messages.json) */
    'HOMER 1.0.2 Beta: Windows 10 / 11 (64 bit, WebView2) or Linux (64 bit, glibc 2.28+), VST3':
      'HOMER 1.0.2 Beta: Windows 10 / 11 (64 bit, WebView2) o Linux (64 bit, glibc 2.28+), VST3',
    'Download 1.0.2 Beta for Windows 10 / 11 · setup with VST3 and FCP Factory · 83 MB':
      'Scarica la 1.0.2 Beta per Windows 10 / 11 · setup con VST3 e FCP Factory · 83 MB',
    'Download 1.0.2 Beta for Linux (64 bit) · .tar.gz with VST3, install.sh and FCP Factory · 108 MB':
      'Scarica la 1.0.2 Beta per Linux (64 bit) · .tar.gz con VST3, install.sh e FCP Factory · 108 MB',
    'Psychoacoustic processor, AU / VST3: bass, presence, air and stereo width with a few knobs. Protected esses and voice, ISO 226 adaptive bands, loudness-matched A/B, multichannel up to 7.1.4. Mac 1.0.2; Windows and Linux 1.0.2 Beta (VST3).':
      'Processore psicoacustico, AU / VST3: bassi, presenza, aria e larghezza stereo con poche manopole. Esse e voce protette, bande adattive ISO 226, A/B allo stesso volume, multicanale fino al 7.1.4. Mac 1.0.2; Windows e Linux 1.0.2 Beta (VST3).',
    'FCP HOMER is a psychoacoustic processor: it lets you hear better what is already in the mix but stays masked. With a few knobs it brings out the low end (round or tight), moves detail forward, adds soft air and widens the stereo image.':
      'FCP HOMER è un processore psicoacustico: fa sentire meglio quello che nel mix c’è già ma resta coperto. Con poche manopole tira fuori i bassi (rotondi o asciutti), porta avanti i dettagli, aggiunge aria morbida e allarga l’immagine stereo.',
    'It works like the classic studio hardware enhancers, with improvements those machines never had: the HOMER GUARD keeps the esses as in the original and the voice steady when the beat comes in, the Adaptive bands follow the ISO 226 equal-loudness curves at your listening level, Match compares at the same loudness and Delta lets you hear only what HOMER adds.':
      'Lavora come i classici enhancer hardware da studio, con migliorie che quelle macchine non avevano: la HOMER GUARD tiene le esse come nell’originale e la voce ferma quando entra il beat, le bande Adaptive seguono le curve di uguale loudness ISO 226 al tuo livello d’ascolto, Match confronta alla stessa loudness e Delta fa ascoltare solo ciò che HOMER aggiunge.',
    'AU and VST3 plug-in with zero latency, mono, stereo and multichannel up to 16 channels (5.1, 7.1, 7.1.4) with the input and output channel order, the HOMER SCOPE meters, 21 factory presets and memories A B C D. Mac (Apple Silicon and Intel); Windows (VST3 with the full window) and Linux (VST3 with the controls of the DAW) as a Beta.':
      'Plug-in AU e VST3 a latenza zero, mono, stereo e multicanale fino a 16 canali (5.1, 7.1, 7.1.4) con l’ordine dei canali in ingresso e in uscita, i misuratori HOMER SCOPE, 21 preset di fabbrica e le memorie A B C D. Mac (Apple Silicon e Intel); Windows (VST3 con la finestra completa) e Linux (VST3 con i controlli della DAW) in Beta.',
    'Drive, Bass SOFT / TIGHT with its own compressor, Tune and Process, LC-EQ for air, Stereo Expander':
      'Drive, Bass SOFT / TIGHT con il suo compressore, Tune e Process, LC-EQ per l’aria, Stereo Expander',
    'Ess Guard: the esses stay as recorded · Voice Guard: the voice never drops when the beat comes in':
      'Ess Guard: le esse restano come registrate · Voice Guard: la voce non cala quando entra il beat',
    'Adaptive ISO 226 bands at your listening level':
      'Bande Adaptive ISO 226 al tuo livello d’ascolto',
    'Match (BS.1770 loudness) for A/B at the same volume, Delta to hear only what HOMER adds':
      'Match (loudness BS.1770) per l’A/B allo stesso volume, Delta per ascoltare solo ciò che HOMER aggiunge',
    'Mono safe: the mono sum never changes, mono lows on request, widening that pulls back on low correlation':
      'Mono sicuro: la somma mono non cambia mai, bassi mono a richiesta, allargamento che si ritira se la correlazione scende',
    'Multichannel up to 7.1.4 with the channel order selector: SMPTE / ITU, Film / Pro Tools, DTS, AAC':
      'Multicanale fino al 7.1.4 con il selettore dell’ordine dei canali: SMPTE / ITU, Film / Pro Tools, DTS, AAC',
    'HOMER SCOPE: goniometer, waveform, 60 s spectrogram and sonogram, from IN, OUT or DELTA':
      'HOMER SCOPE: goniometro, forma d’onda, spettrogramma di 60 s e sonogramma, da IN, OUT o DELTA',
    'Parameters in the eight-knob banks of Ableton Push, click on a value to type it':
      'Parametri nei banchi da otto manopole di Ableton Push, clic su un valore per scriverlo',
    '21 factory presets in six groups (mix bus, mastering, vocals, drums and bass, instruments, restoration) and your own presets':
      '21 preset di fabbrica in sei gruppi (mix bus, mastering, voci, batteria e bassi, strumenti, restauro) e i tuoi preset',
    'Channel order on a 5.1 track':
      'L’ordine dei canali su una traccia 5.1',
    'The preset menu':
      'Il menu dei preset',
    'macOS 11+ (Apple Silicon and Intel), a DAW that loads AU or VST3':
      'macOS 11+ (Apple Silicon e Intel), una DAW che carica AU o VST3',
    'An email at first launch (taken from FCP Factory or PRECISION if you already gave it)':
      'Un’email al primo avvio (la prende da FCP Factory o PRECISION se l’hai già data)',
    'Free and open source. Attribution to Feliciano Chiriaco stays visible; the names and logos FCP and HOMER are not licensed as trademarks. The VST3 SDK (Steinberg, MIT) and, on Windows, Microsoft WebView2 (Microsoft terms) keep their licences, included in the plug-ins. Donations to MID SIDE APS are voluntary.':
      'Gratuito e open source. L’attribuzione a Feliciano Chiriaco resta visibile; i nomi e i loghi FCP e HOMER non sono concessi in licenza come marchi. Il VST3 SDK (Steinberg, MIT) e, su Windows, Microsoft WebView2 (termini Microsoft) mantengono le loro licenze, incluse nei plug-in. Le donazioni a MID SIDE APS sono volontarie.',
    'HOMER page':
      'Pagina di HOMER',
    'Download 1.0.2 for Apple Silicon Mac (macOS 11+) · .pkg with AU / VST3 and FCP Factory · 99 MB':
      'Scarica la 1.0.2 per Mac Apple Silicon (macOS 11+) · .pkg con AU / VST3 e FCP Factory · 99 MB',
    'Download 1.0.2 for Intel Mac (macOS 11+) · .pkg with AU / VST3 and FCP Factory · 105 MB':
      'Scarica la 1.0.2 per Mac Intel (macOS 11+) · .pkg con AU / VST3 e FCP Factory · 105 MB',
    'HOMER · Manual (English)':
      'HOMER · Manuale (inglese)',
    'Every control, HOMER GUARD, meters, SCOPE, presets, multichannel, DAWs and Ableton Push':
      'Ogni comando, HOMER GUARD, misuratori, SCOPE, preset, multicanale, DAW e Ableton Push',
    'HOMER · Quick guide (English)':
      'HOMER · Guida rapida (inglese)',
    'Six steps and every control in two pages':
      'Sei passi e tutti i comandi in due pagine',
    'FCP HOMER 1.0: a new psychoacoustic plug-in':
      'FCP HOMER 1.0: un nuovo plug-in psicoacustico',
    'HOMER is a new AU / VST3 plug-in: a psychoacoustic processor that lets you hear better what stays masked in the mix. With a few knobs it brings out the low end, moves detail forward, adds air and widens the stereo image, like the classic hardware enhancers, but with protected esses and voice, ISO 226 adaptive bands, loudness-matched A/B and multichannel up to 7.1.4. Mac, Windows and Linux (Beta). Manual and quick guide in English and Italian.':
      'HOMER è un nuovo plug-in AU / VST3: un processore psicoacustico che fa sentire meglio quello che nel mix resta coperto. Con poche manopole tira fuori i bassi, porta avanti i dettagli, aggiunge aria e allarga lo stereo, come i classici enhancer hardware, ma con le esse e la voce protette, bande adattive ISO 226, A/B allo stesso volume e il multicanale fino al 7.1.4. Mac, Windows e Linux (Beta). Manuale e guida rapida in inglese e in italiano.',
    'New: FCP HOMER 1.0':
      'Novità: FCP HOMER 1.0',
    'A new free plug-in, AU and VST3: a psychoacoustic processor for bass, presence, air and stereo width, with protected esses and voice, adaptive bands, A/B at the same volume and multichannel up to 7.1.4. Download it from the site or from FCP Factory.':
      'Un nuovo plug-in gratuito, AU e VST3: un processore psicoacustico per bassi, presenza, aria e larghezza stereo, con esse e voce protette, bande adattive, A/B allo stesso volume e multicanale fino al 7.1.4. Scaricalo dal sito o da FCP Factory.',
    'Discover HOMER':
      'Scopri HOMER',
    /* 10/12/2026: FCP SATH 1.0 (catalog.json, news.json, messages.json) */
    "Vocal body saturator, AU / VST3: saturates only the body zone (200-250 Hz, adjustable), in parallel, at the same loudness. Five curves at 4x, Ride, harmonics kept away from the esses, loudness-matched A/B, up to 7.1.4. Mac 1.0.2; Windows and Linux 1.0.2 Beta (VST3).":
      "Saturatore del corpo della voce, AU / VST3: satura solo la zona del corpo (200-250 Hz, regolabile), in parallelo, allo stesso volume. Cinque curve a 4x, Ride, armoniche lontane dalle esse, A/B allo stesso volume, fino al 7.1.4. Mac 1.0.2; Windows e Linux 1.0.2 Beta (VST3).",
    "FCP SATH is a vocal body saturator: it saturates only the zone where the body of the voice lives (usually 200-250 Hz, adjustable), blends it in parallel with the voice and gives it back at the same loudness. The voice gets fuller, warmer and more present in the mix, without dirtying presence and esses.":
      "FCP SATH è un saturatore per il corpo della voce: satura solo la zona dove sta il corpo (di solito 200-250 Hz, regolabile), la mescola in parallelo alla voce e la restituisce allo stesso volume. La voce diventa più piena, calda e presente nel mix, senza sporcare presenza ed esse.",
    "To give a voice character you saturate its body zone, around 200-250 Hz, often with a saturator like a cannon in parallel. SATH does it in one plug-in: five curves at 4x, Ride for the same saturation on whispers and screams, Harmonics to keep the added harmonics away from the esses, Match and Delta to judge the character and not the volume.":
      "Per dare carattere a una voce si satura la zona del corpo, intorno ai 200-250 Hz, spesso con un saturatore a cannone in parallelo. SATH lo fa in un solo plug-in: cinque curve a 4x, Ride per la stessa saturazione su sussurri e urla, Harmonics per tenere le armoniche aggiunte lontane dalle esse, Match e Delta per giudicare il carattere e non il volume.",
    "AU and VST3 plug-in with 16 samples of latency, mono, stereo and multichannel up to 16 channels (5.1, 7.1, 7.1.4) with the input and output channel order, the SATH SCOPE meters, 11 factory presets and memories A B C D. Mac (Apple Silicon and Intel); Windows (VST3 with the full window) and Linux (VST3 with the controls of the DAW) as a Beta.":
      "Plug-in AU e VST3 con 16 campioni di latenza, mono, stereo e multicanale fino a 16 canali (5.1, 7.1, 7.1.4) con l’ordine dei canali in ingresso e in uscita, i misuratori SATH SCOPE, 11 preset di fabbrica e le memorie A B C D. Mac (Apple Silicon e Intel); Windows (VST3 con la finestra completa) e Linux (VST3 con i controlli della DAW) in Beta.",
    "Only the body zone goes through the curve: flat-sum three-band crossover, Focus 120-600 Hz, Width 0.5-3 octaves":
      "Solo la zona del corpo passa dalla curva: crossover a tre bande a somma piatta, Focus 120-600 Hz, Width 0,5-3 ottave",
    "Five curves with linear-phase 4x oversampling: TUBE, TAPE, IRON, CONSOLE, FUZZ":
      "Cinque curve con sovracampionamento 4x a fase lineare: TUBE, TAPE, IRON, CONSOLE, FUZZ",
    "Ride: the same saturation on soft and loud phrases, on quiet and loud takes":
      "Ride: la stessa saturazione su frasi piano e forti, su take basse e alte",
    "Harmonics: the added harmonics stay below the frequency you choose, nothing on presence and esses":
      "Harmonics: le armoniche aggiunte restano sotto la frequenza che scegli, niente su presenza ed esse",
    "Mix in parallel and Low Cut on the output":
      "Mix in parallelo e Low Cut sull’uscita",
    "Match (K-weighted loudness) for A/B at the same volume, Delta to hear only what SATH adds, Active off bit-identical":
      "Match (loudness con pesatura K) per l’A/B allo stesso volume, Delta per ascoltare solo ciò che SATH aggiunge, Active spento identico bit per bit",
    "SATH SCOPE: goniometer, waveform, 60 s spectrogram and sonogram, from IN, OUT or DELTA":
      "SATH SCOPE: goniometro, forma d’onda, spettrogramma di 60 s e sonogramma, da IN, OUT o DELTA",
    "Multichannel up to 7.1.4 with the channel order selector, LFE untouched":
      "Multicanale fino al 7.1.4 con il selettore dell’ordine dei canali, LFE intatto",
    "11 factory presets (GEDEM body, Parallel cannon, Thin voice fix, Sung vocal warmth, Podcast chest…) and your own presets":
      "11 preset di fabbrica (GEDEM body, Parallel cannon, Thin voice fix, Sung vocal warmth, Podcast chest…) e i tuoi preset",
    "The help line in the footer":
      "La riga d’aiuto nel piede",
    "SATH 1.0.2 Beta: Windows 10 / 11 (64 bit, WebView2) or Linux (64 bit, glibc 2.28+), VST3":
      "SATH 1.0.2 Beta: Windows 10 / 11 (64 bit, WebView2) o Linux (64 bit, glibc 2.28+), VST3",
    "An email at first launch (taken from FCP Factory or PRECISION if you already gave it)":
      "Un’email al primo avvio (la prende da FCP Factory o PRECISION se l’hai già data)",
    "Free and open source. Attribution to Feliciano Chiriaco stays visible; the names and logos FCP and SATH are not licensed as trademarks. The VST3 SDK (Steinberg, MIT) and, on Windows, Microsoft WebView2 (Microsoft terms) keep their licences, included in the plug-ins. Donations to MID SIDE APS are voluntary.":
      "Gratuito e open source. L’attribuzione a Feliciano Chiriaco resta visibile; i nomi e i loghi FCP e SATH non sono concessi in licenza come marchi. Il VST3 SDK (Steinberg, MIT) e, su Windows, Microsoft WebView2 (termini Microsoft) mantengono le loro licenze, incluse nei plug-in. Le donazioni a MID SIDE APS sono volontarie.",
    "SATH page":
      "Pagina di SATH",
    "SATH · Manual (English)":
      "SATH · Manuale (inglese)",
    "Every control, the five curves, Ride, Match and Delta, meters, SCOPE, presets, multichannel, DAWs and recipes":
      "Ogni comando, le cinque curve, Ride, Match e Delta, misuratori, SCOPE, preset, multicanale, DAW e ricette",
    "SATH · Quick guide (English)":
      "SATH · Guida rapida (inglese)",
    "FCP SATH 1.0: a new vocal saturator plug-in":
      "FCP SATH 1.0: un nuovo plug-in di saturazione per la voce",
    "SATH is a new AU / VST3 plug-in for vocals: it saturates only the body zone (200-250 Hz, adjustable), blends it in parallel and gives the voice back at the same loudness, fuller and warmer, without dirtying presence and esses. Five curves at 4x, Ride for the same saturation on soft and loud phrases, Match and Delta for A/B, multichannel up to 7.1.4. Mac, Windows and Linux (Beta). Manual and quick guide in English and Italian.":
      "SATH è un nuovo plug-in AU / VST3 per la voce: satura solo la zona del corpo (200-250 Hz, regolabile), la mescola in parallelo e restituisce la voce allo stesso volume, più piena e calda, senza sporcare presenza ed esse. Cinque curve a 4x, Ride per la stessa saturazione su frasi piano e forti, Match e Delta per l’A/B, multicanale fino al 7.1.4. Mac, Windows e Linux (Beta). Manuale e guida rapida in inglese e in italiano.",
    "New: FCP SATH 1.0":
      "Novità: FCP SATH 1.0",
    "A new free plug-in, AU and VST3, for vocals: it saturates only the body of the voice (200-250 Hz), in parallel and at the same loudness, with five curves, Ride, clean esses and A/B at the same volume. Download it from the site or from FCP Factory.":
      "Un nuovo plug-in gratuito, AU e VST3, per la voce: satura solo il corpo della voce (200-250 Hz), in parallelo e allo stesso volume, con cinque curve, Ride, esse pulite e A/B allo stesso volume. Scaricalo dal sito o da FCP Factory.",
    "Discover SATH":
      "Scopri SATH",
    /* 10/12/2026: FCP NASTRO 1.0 (catalog.json, news.json, messages.json; tools/factory-nastro.py) */
    "Tape machine, AU / VST3: seven calibrated machines, Drive, Bias, wow & flutter and hiss, SOURCE/TAPE Mix with Auto Gain, console EQ and compressor before or after the tape, up to 7.1.4. Mac 1.0.2; Windows and Linux 1.0.2 Beta (VST3).":
      "Registratore a nastro, AU / VST3: sette macchine tarate, Drive, Bias, wow & flutter e fruscio, Mix SOURCE/TAPE con Auto Gain, EQ da console e compressore prima o dopo il nastro, fino al 7.1.4. Mac 1.0.2; Windows e Linux 1.0.2 Beta (VST3).",
    "FCP NASTRO is a tape machine with the console around it. It records your track on a tape model and plays it back: Drive pushes the level on tape, the highs saturate first, transients get rounder, the low end takes the head bump of the machine and the transport adds wow & flutter and hiss, as much as you want.":
      "FCP NASTRO è un registratore a nastro con la console intorno. Registra la traccia su un modello di nastro e la riproduce: il Drive spinge il livello sul nastro, gli acuti saturano per primi, i transienti si arrotondano, i bassi prendono l’head bump della macchina e il trasporto aggiunge wow & flutter e fruscio, quanto ne vuoi.",
    "Seven machines calibrated on measurements of tape recorders, from a 1/2\" 2-track for mastering to a 4-track cassette, with three speeds and three tape types. A 3-band console EQ and a compressor/limiter work before or after the tape, and Auto Gain keeps the level steady so you judge the sound, not the volume.":
      "Sette macchine tarate su misure di registratori a nastro, dal 2 tracce da 1/2\" da mastering alla cassetta a 4 tracce, con tre velocità e tre tipi di nastro. Un EQ da console a 3 bande e un compressore/limiter lavorano prima o dopo il nastro, e Auto Gain tiene fermo il livello così giudichi il suono e non il volume.",
    "AU and VST3 plug-in with 3 ms of latency (oversampling), mono, stereo and multichannel up to 16 channels (5.1, 7.1, 7.1.4) with the input and output channel order, reel-to-reel panel with VU meters and the NASTRO SCOPE, 17 factory presets and memories A B C D. Mac (Apple Silicon and Intel); Windows (VST3 with the full window) and Linux (VST3 with the controls of the DAW) as a Beta.":
      "Plug-in AU e VST3 con 3 ms di latenza (sovracampionamento), mono, stereo e multicanale fino a 16 canali (5.1, 7.1, 7.1.4) con l’ordine dei canali in ingresso e in uscita, pannello a bobine con i VU e il NASTRO SCOPE, 17 preset di fabbrica e le memorie A B C D. Mac (Apple Silicon e Intel); Windows (VST3 con la finestra completa) e Linux (VST3 con i controlli della DAW) in Beta.",
    "Seven machines: Swiss 2-track, American 24-track, Vintage 8-track, Mastering 2-track, Studio 16-track, Semi-pro 4-track, Cassette":
      "Sette macchine: Swiss 2-track, American 24-track, Vintage 8-track, Mastering 2-track, Studio 16-track, Semi-pro 4-track, Cassette",
    "Speed Half / Normal / Double and tape Vintage / Classic / High Output":
      "Speed Half / Normal / Double e nastro Vintage / Classic / High Output",
    "Drive into a hysteresis tape model with oversampling, Bias, Econo":
      "Drive in un modello di nastro con isteresi e sovracampionamento, Bias, Econo",
    "Mix from SOURCE to TAPE, time-aligned, and Auto Gain: the level stays the same while you raise the Drive":
      "Mix da SOURCE a TAPE, allineati nel tempo, e Auto Gain: il livello resta uguale mentre alzi il Drive",
    "Noise and Wow & Flutter from off to twice the machine":
      "Noise e Wow & Flutter da spenti al doppio della macchina",
    "Console EQ with HPF in three models and a compressor/limiter, each before or after the tape":
      "EQ da console con HPF in tre modelli e compressore/limiter, ognuno prima o dopo il nastro",
    "VU meters TAPE / OUT / GR, 4-band TAPE vs IN, saturation, correlation and tape counter":
      "VU TAPE / OUT / GR, TAPE vs IN a 4 bande, saturazione, correlazione e contatore del nastro",
    "NASTRO SCOPE: goniometer, waveform, spectrogram and sonogram, from IN, OUT or DELTA":
      "NASTRO SCOPE: goniometro, forma d’onda, spettrogramma e sonogramma, da IN, OUT o DELTA",
    "Multichannel up to 7.1.4 with the channel order selector: SMPTE / ITU, Film / Pro Tools, DTS, AAC":
      "Multicanale fino al 7.1.4 con il selettore dell’ordine dei canali: SMPTE / ITU, Film / Pro Tools, DTS, AAC",
    "16 factory presets (mix bus, mastering, drums, bass, vocals…) and your own presets":
      "16 preset di fabbrica (mix bus, mastering, batteria, basso, voce…) e i tuoi preset",
    "NASTRO SCOPE · SONO":
      "NASTRO SCOPE · SONO",
    "NASTRO 1.0.2 Beta: Windows 10 / 11 (64 bit, WebView2) or Linux (64 bit, glibc 2.28+), VST3":
      "NASTRO 1.0.2 Beta: Windows 10 / 11 (64 bit, WebView2) o Linux (64 bit, glibc 2.28+), VST3",
    "An email at first launch (taken from FCP Factory or PRECISION if you already gave it)":
      "Un’email al primo avvio (la prende da FCP Factory o PRECISION se l’hai già data)",
    "Free and open source. Attribution to Feliciano Chiriaco stays visible; the names and logos FCP and NASTRO are not licensed as trademarks. The VST3 SDK (Steinberg, MIT) and, on Windows, Microsoft WebView2 (Microsoft terms) keep their licences, included in the plug-ins. Donations to MID SIDE APS are voluntary.":
      "Gratuito e open source. L’attribuzione a Feliciano Chiriaco resta visibile; i nomi e i loghi FCP e NASTRO non sono concessi in licenza come marchi. Il VST3 SDK (Steinberg, MIT) e, su Windows, Microsoft WebView2 (termini Microsoft) mantengono le loro licenze, incluse nei plug-in. Le donazioni a MID SIDE APS sono volontarie.",
    "NASTRO page":
      "Pagina di NASTRO",
    "NASTRO · Manual (English)":
      "NASTRO · Manuale (inglese)",
    "Every control, the seven machines, console EQ and compressor, meters, SCOPE, presets, multichannel, DAWs":
      "Ogni comando, le sette macchine, EQ e compressore della console, misuratori, SCOPE, preset, multicanale, DAW",
    "NASTRO · Quick guide (English)":
      "NASTRO · Guida rapida (inglese)",
    "FCP NASTRO 1.0: a new tape machine plug-in":
      "FCP NASTRO 1.0: un nuovo plug-in a nastro",
    "NASTRO is a new AU / VST3 plug-in: a tape machine with the console around it. Seven machines calibrated on measurements of real recorders, from a mastering 2-track to a cassette, with Drive, Bias, wow & flutter and hiss, SOURCE/TAPE Mix with Auto Gain, a console EQ and a compressor before or after the tape, multichannel up to 7.1.4. Mac, Windows and Linux (Beta). Manual and quick guide in English and Italian.":
      "NASTRO è un nuovo plug-in AU / VST3: un registratore a nastro con la console intorno. Sette macchine tarate su misure di registratori veri, dal 2 tracce da mastering alla cassetta, con Drive, Bias, wow & flutter e fruscio, Mix SOURCE/TAPE con Auto Gain, un EQ da console e un compressore prima o dopo il nastro, multicanale fino al 7.1.4. Mac, Windows e Linux (Beta). Manuale e guida rapida in inglese e italiano.",
    "New: FCP NASTRO 1.0":
      "Novità: FCP NASTRO 1.0",
    "A new free plug-in, AU and VST3: a tape machine with seven calibrated machines, Drive, Bias, wow & flutter, a console EQ and a compressor before or after the tape, and multichannel up to 7.1.4. Download it from the site or from FCP Factory.":
      "Un nuovo plug-in gratuito, AU e VST3: un registratore a nastro con sette macchine tarate, Drive, Bias, wow & flutter, un EQ da console e un compressore prima o dopo il nastro, e il multicanale fino al 7.1.4. Scaricalo dal sito o da FCP Factory.",
    "Discover NASTRO":
      "Scopri NASTRO",
    "Download 1.0.2 for Apple Silicon Mac (macOS 11+) · .pkg with AU / VST3 and FCP Factory · 99 MB":
      "Scarica la 1.0.2 per Mac Apple Silicon (macOS 11+) · .pkg con AU / VST3 e FCP Factory · 99 MB",
    "Download 1.0.2 for Intel Mac (macOS 11+) · .pkg with AU / VST3 and FCP Factory · 105 MB":
      "Scarica la 1.0.2 per Mac Intel (macOS 11+) · .pkg con AU / VST3 e FCP Factory · 105 MB",
    "Download 1.0.2 Beta for Windows 10 / 11 · setup with VST3 and FCP Factory · 83 MB":
      "Scarica la 1.0.2 Beta per Windows 10 / 11 · setup con VST3 e FCP Factory · 83 MB",
    "Download 1.0.2 Beta for Linux (64 bit) · .tar.gz with VST3, install.sh and FCP Factory · 108 MB":
      "Scarica la 1.0.2 Beta per Linux (64 bit) · .tar.gz con VST3, install.sh e FCP Factory · 108 MB",
    /* 11/12/2026: FCP NAVATA 1.0 (catalog.json, news.json, messages.json; tools/factory-navata.py) */
    "Convolution and algorithmic reverb, AU / VST3, with an app to measure real spaces: 34 rooms, nine types, eleven MACHINES, HYBRID, tape ECHO and SPECTRAL, zero latency, up to 7.1.4 and Ambisonics. Mac 1.1.0; Windows and Linux 1.1.0 Beta.":
      "Riverbero a convoluzione e algoritmico, AU / VST3, con un’app per misurare gli spazi veri: 34 stanze, nove tipi, undici MACHINE, HYBRID, ECHO a nastro e SPECTRAL, latenza zero, fino al 7.1.4 e all’Ambisonics. Mac 1.1.0; Windows e Linux 1.1.0 Beta.",
    "FCP NAVATA is a reverb with two souls. ROOMS · IR is a zero-latency convolution reverb: 34 spaces measured and rebuilt by NAVATA, from a vocal booth to a cathedral, your own measurements and any audio file dropped on the window. ALGORITHMS is an algorithmic reverb with nine types and eleven MACHINES, the characters of the digital reverbs that made history. HYBRID plays them together.":
      "FCP NAVATA è un riverbero con due anime. STANZE · IR è un riverbero a convoluzione senza latenza: 34 spazi misurati e ricostruiti da NAVATA, dalla cabina vocale alla cattedrale, le tue misure e qualsiasi file audio trascinato sulla finestra. ALGORITMI è un riverbero algoritmico con nove tipi e undici MACHINE, i caratteri dei riverberi digitali che hanno fatto la storia. HYBRID li suona insieme.",
    "With the NAVATA app you measure a real space, a church, a theatre, your own room: it plays a sweep through your speakers, records it with your microphones and computes the impulse response, with a verdict on the quality of the measurement. The MEASURE A SPACE button in the plug-in opens it, and the measurement lands in the room list.":
      "Con l’app NAVATA misuri uno spazio vero, una chiesa, un teatro, la tua sala: suona uno sweep nelle casse, lo registra con i tuoi microfoni e calcola la risposta all’impulso, con il giudizio sulla qualità della misura. Il tasto MISURA UNO SPAZIO del plugin la apre, e la misura finisce nell’elenco delle stanze.",
    "AU and VST3 plug-in with zero latency, mono, stereo and multichannel up to 7.1.4 and 3rd-order Ambisonics, a 3-band EQ on the sound entering the space, tape ECHO, SPECTRAL (freeze, shimmer, clouds), NAVATA SCOPE, factory presets and memories A B C D. Mac (Apple Silicon and Intel); Windows (VST3 with the full window) and Linux (VST3 with the controls of the DAW), each with the measurement app, as a Beta.":
      "Plug-in AU e VST3 a latenza zero, mono, stereo e multicanale fino al 7.1.4 e all’Ambisonics di 3° ordine, EQ a 3 bande sul suono che entra nello spazio, ECHO a nastro, SPECTRAL (freeze, shimmer, nuvole), NAVATA SCOPE, preset di fabbrica e memorie A B C D. Mac (Apple Silicon e Intel); Windows (VST3 con la finestra completa) e Linux (VST3 con i controlli della DAW), ognuno con l’app di misura, in Beta.",
    "ROOMS · IR: 34 rooms of the NAVATA library in seven families, your measurements, your IR folder and any WAV dropped on the window":
      "STANZE · IR: 34 stanze della libreria NAVATA in sette famiglie, le tue misure, la tua cartella IR e qualsiasi WAV trascinato sulla finestra",
    "IR Decay from ×0.25 to ×2: the measured room longer or shorter, each band keeping its shape":
      "IR Decay da ×0,25 a ×2: la stanza misurata più lunga o più corta, ogni banda con la sua forma",
    "ALGORITHMS: Hall, Plate, Room, Chamber, Church, Ambience, Spring, Non-Lin, Reverse":
      "ALGORITMI: Hall, Plate, Room, Chamber, Church, Ambience, Spring, Non-Lin, Reverse",
    "Eleven MACHINES with the character of classic digital reverbs, and the CLEAN / VINTAGE / LO-FI era on the reverb only":
      "Undici MACHINE con il carattere dei riverberi digitali classici, ed epoca CLEAN / VINTAGE / LO-FI solo sul riverbero",
    "HYBRID: a measured room and an algorithm together, in parallel or the room inside the algorithm":
      "HYBRID: una stanza misurata e un algoritmo insieme, in parallelo o la stanza dentro l’algoritmo",
    "NAVATA app: guided measurement with repeated sweeps, EDT, T20, T30, C80 and D50 per band, quality verdict, impulse ready in the plug-in":
      "App NAVATA: misura guidata con sweep ripetuti, EDT, T20, T30, C80 e D50 per banda, giudizio sulla qualità, impulso pronto nel plugin",
    "EQ on the sound entering the space; the dry is never touched":
      "EQ sul suono che entra nello spazio; il dry non si tocca",
    "Tape ECHO before, inside or after the reverb, NORMAL / PING-PONG / WIDE, free or synced":
      "ECHO a nastro prima, dentro o dopo il riverbero, NORMAL / PING-PONG / WIDE, libero o a tempo",
    "SPECTRAL: freeze, per-frequency delays, spray, blur and shimmer, before or after the space":
      "SPECTRAL: freeze, ritardi per frequenza, spray, blur e shimmer, prima o dopo lo spazio",
    "From mono to 7.1.4 and 3rd-order Ambisonics, no clicks when moving any control, NAVATA SCOPE, presets and A B C D memories":
      "Da mono al 7.1.4 e all’Ambisonics di 3° ordine, nessun click muovendo i comandi, NAVATA SCOPE, preset e memorie A B C D",
    "ROOMS · IR":
      "STANZE · IR",
    "The eleven MACHINES":
      "Le undici MACHINE",
    "macOS 11+ (Apple Silicon and Intel), a DAW that loads AU or VST3; to measure: an audio interface, a speaker and one or two microphones":
      "macOS 11+ (Apple Silicon e Intel), una DAW che carica AU o VST3; per misurare: una scheda audio, una cassa e uno o due microfoni",
    "NAVATA 1.1.0 Beta: Windows 10 / 11 (64 bit, WebView2) or Linux (64 bit, glibc 2.28+), VST3 and measurement app":
      "NAVATA 1.1.0 Beta: Windows 10 / 11 (64 bit, WebView2) o Linux (64 bit, glibc 2.28+), VST3 e app di misura",
    "An email at first launch (taken from FCP Factory or PRECISION if you already gave it)":
      "Un’email al primo avvio (la prende da FCP Factory o PRECISION se l’hai già data)",
    "Free and open source. Attribution to Feliciano Chiriaco stays visible; the names and logos FCP and NAVATA are not licensed as trademarks. The VST3 SDK (Steinberg, MIT), Electron (MIT), miniaudio (MIT-0) and, on Windows, Microsoft WebView2 (Microsoft terms) keep their licences, included in the plug-ins and the app. Donations to MID SIDE APS are voluntary.":
      "Gratuito e open source. L’attribuzione a Feliciano Chiriaco resta visibile; i nomi e i loghi FCP e NAVATA non sono concessi in licenza come marchi. Il VST3 SDK (Steinberg, MIT), Electron (MIT), miniaudio (MIT-0) e, su Windows, Microsoft WebView2 (termini Microsoft) mantengono le loro licenze, incluse nei plug-in e nell’app. Le donazioni a MID SIDE APS sono volontarie.",
    "NAVATA page":
      "Pagina di NAVATA",
    "NAVATA · Manual (English)":
      "NAVATA · Manuale (inglese)",
    "The three modes, types and MACHINES, every control, the rooms, measuring a space with the app, EQ, ECHO, SPECTRAL, multichannel, DAWs":
      "Le tre modalità, tipi e MACHINE, ogni comando, le stanze, misurare uno spazio con l’app, EQ, ECHO, SPECTRAL, multicanale, DAW",
    "NAVATA · Quick guide (English)":
      "NAVATA · Guida rapida (inglese)",
    "First steps and every control in two pages":
      "Primi passi e tutti i comandi in due pagine",
    "FCP NAVATA 1.0: a new reverb plug-in, with an app to measure spaces":
      "FCP NAVATA 1.0: un nuovo riverbero, con un’app per misurare gli spazi",
    "NAVATA is a new AU / VST3 plug-in: a convolution and algorithmic reverb. 34 rooms rebuilt by NAVATA, your own measurements and any audio file as a space; nine algorithmic types with eleven MACHINES; HYBRID, tape ECHO and SPECTRAL with freeze and shimmer; zero latency, up to 7.1.4 and Ambisonics. With the NAVATA app you measure real spaces with your speakers and microphones. Mac, Windows and Linux (Beta). Manual and quick guide in English and Italian.":
      "NAVATA è un nuovo plug-in AU / VST3: un riverbero a convoluzione e algoritmico. 34 stanze ricostruite da NAVATA, le tue misure e qualsiasi file audio come spazio; nove tipi algoritmici con undici MACHINE; HYBRID, ECHO a nastro e SPECTRAL con freeze e shimmer; latenza zero, fino al 7.1.4 e all’Ambisonics. Con l’app NAVATA misuri gli spazi veri con le tue casse e i tuoi microfoni. Mac, Windows e Linux (Beta). Manuale e guida rapida in inglese e italiano.",
    "New: FCP NAVATA 1.0":
      "Novità: FCP NAVATA 1.0",
    "A new free plug-in, AU and VST3: a convolution and algorithmic reverb with 34 rooms, eleven MACHINES, HYBRID, ECHO and SPECTRAL, and an app to measure your own spaces. Download it from the site or from FCP Factory.":
      "Un nuovo plug-in gratuito, AU e VST3: un riverbero a convoluzione e algoritmico con 34 stanze, undici MACHINE, HYBRID, ECHO e SPECTRAL, e un’app per misurare i tuoi spazi. Scaricalo dal sito o da FCP Factory.",
    "Discover NAVATA":
      "Scopri NAVATA",
    "Download 1.1.0 for Apple Silicon Mac (macOS 11+) · .pkg with AU / VST3, app and FCP Factory · 198 MB":
      "Scarica la 1.1.0 per Mac Apple Silicon (macOS 11+) · .pkg con AU / VST3, app e FCP Factory · 198 MB",
    "Download 1.1.0 for Intel Mac (macOS 11+) · .pkg with AU / VST3, app and FCP Factory · 211 MB":
      "Scarica la 1.1.0 per Mac Intel (macOS 11+) · .pkg con AU / VST3, app e FCP Factory · 211 MB",
    "Download 1.1.0 Beta for Windows 10 / 11 · setup with VST3, app and FCP Factory · 165 MB":
      "Scarica la 1.1.0 Beta per Windows 10 / 11 · setup con VST3, app e FCP Factory · 165 MB",
    "Download 1.1.0 Beta for Linux (64 bit) · .tar.gz with VST3, app, install.sh and FCP Factory · 217 MB":
      "Scarica la 1.1.0 Beta per Linux (64 bit) · .tar.gz con VST3, app, install.sh e FCP Factory · 217 MB",
    /* 10/12/2026: FCP DESY 1.0 (catalog.json, news.json, messages.json; DESY/tools/factory-desy.py) */
    "FCP DESY 1.0.2: the new name in Logic Pro too":
      "FCP DESY 1.0.2: il nome nuovo anche in Logic Pro",
    "If you had installed the first version, Logic Pro could keep showing the de-esser with its previous name. 1.0.2 makes Logic read the plug-in again, so the list says FCP DESY. The sound, the controls and your projects do not change.":
      "A chi aveva installato la prima versione, Logic Pro poteva mostrare ancora il de-esser con il nome precedente. La 1.0.2 fa rileggere il plugin a Logic, così nell’elenco compare FCP DESY. Suono, comandi e progetti non cambiano.",
    "FCP DESY 1.0.1: a new name for the de-esser":
      "FCP DESY 1.0.1: il de-esser ha un nome nuovo",
    "The de-esser for vocals is now called DESY, thanks to the person who pointed it out. With 1.0.1, projects you already saved open with the same settings and the installer removes the previous version. Donations and supporters stay valid.":
      "Il de-esser per la voce ora si chiama DESY, grazie a chi me l’ha fatto notare. Con la 1.0.1 i progetti già salvati si aprono con le stesse impostazioni e l’installer toglie la versione precedente. Donazioni e sostenitori restano validi.",
    "De-esser for vocals, AU / VST3: tames the esses without a lisp and without eating the t's. Target level, T Guard for t, k and p, the whole ess lowered like a fader, Delta to hear the cut, up to 7.1.4. Mac 1.0.4; Windows and Linux 1.0.4 Beta (VST3).":
      "De-esser per la voce, AU / VST3: doma le esse senza renderle scialenghe e senza mangiare le t. Livello obiettivo, T Guard per t, k e p, tutta la esse abbassata come un fader, Delta per sentire il taglio, fino al 7.1.4. Mac 1.0.4; Windows e Linux 1.0.4 Beta (VST3).",
    "FCP DESY is a de-esser for vocals: it turns down esses that are too loud and leaves everything else alone. It recognises every ess 8 ms ahead, brings it to a target level relative to the voice and lowers it as a whole, like a fader, so the ess keeps its colour and does not lisp.":
      "FCP DESY è un de-esser per la voce: abbassa le esse troppo forti e lascia stare tutto il resto. Riconosce ogni esse con 8 ms di anticipo, la porta a un livello obiettivo rispetto alla voce e la abbassa tutta insieme, come un fader, così la s non cambia colore e non diventa scialenga.",
    "It was born on a rap vocal with very loud esses around 10 kHz: to tame them, classic de-essers turned the s into \"sh\" and ate the t's of \"stare\", \"strano\", \"artisti\". DESY protects the bursts of t, k and p (T Guard), limits the cut with Range (5 dB, set with listening tests) and with Delta lets you hear only what it removes.":
      "Nasce su una voce rap con esse fortissime intorno ai 10 kHz: i de-esser classici, per domarle, rendevano la s una «sh» e si mangiavano le t di «stare», «strano», «artisti». DESY protegge gli scoppi di t, k e p (T Guard), limita il taglio con Range (5 dB, tarato con le prove d’ascolto) e con Delta fa sentire solo quello che toglie.",
    "AU and VST3 plug-in with 12 ms of latency (lookahead), mono, stereo and multichannel up to 16 channels (5.1, 7.1, 7.1.4) with the input and output channel order, the DESY SCOPE meters, 9 factory presets and memories A B C D. Mac (Apple Silicon and Intel); Windows (VST3 with the full window) and Linux (VST3 with the controls of the DAW) as a Beta.":
      "Plug-in AU e VST3 con 12 ms di latenza (lookahead), mono, stereo e multicanale fino a 16 canali (5.1, 7.1, 7.1.4) con l’ordine dei canali in ingresso e in uscita, i misuratori DESY SCOPE, 9 preset di fabbrica e le memorie A B C D. Mac (Apple Silicon e Intel); Windows (VST3 con la finestra completa) e Linux (VST3 con i controlli della DAW) in Beta.",
    "Detection in 1 ms frames with 8 ms of lookahead: the cut starts before the ess and closes within 3 ms":
      "Rilevazione a fotogrammi di 1 ms con 8 ms di anticipo: il taglio parte prima della esse e si chiude in 3 ms",
    "T Guard: the bursts of t, k and p are never cut":
      "T Guard: gli scoppi di t, k e p non vengono mai tagliati",
    "Target level instead of a threshold: Target, Amount and Range (5 dB, the anti-lisp limit)":
      "Livello obiettivo invece della soglia: Target, Amount e Range (5 dB, il limite anti-lisp)",
    "VOICE mode: the whole ess goes down like a fader, no change of colour; MIX mode for mix and master":
      "Modo VOICE: tutta la esse scende come un fader, senza cambiare colore; modo MIX per mix e master",
    "Shape and Lisp Guard for a single harsh band":
      "Shape e Lisp Guard per una sola banda dura",
    "Delta to hear only the cut, S and T LEDs, last ess in dB and cut per band":
      "Delta per sentire solo il taglio, LED S e T, ultima esse in dB e taglio per banda",
    "DESY SCOPE: goniometer, waveform, spectrogram and sonogram, from IN, OUT or DELTA":
      "DESY SCOPE: goniometro, forma d’onda, spettrogramma e sonogramma, da IN, OUT o DELTA",
    "Multichannel up to 7.1.4 with the channel order selector, LFE never cut":
      "Multicanale fino al 7.1.4 con il selettore dell’ordine dei canali, LFE mai tagliato",
    "9 factory presets (Rap vocal, Rap vocal hard esses, Sung vocal, Podcast voice, Mix bus esses…) and your own presets":
      "9 preset di fabbrica (Rap vocal, Rap vocal hard esses, Sung vocal, Podcast voice, Mix bus esses…) e i tuoi preset",
    "DELTA: only the cut":
      "DELTA: solo il taglio",
    "The help line":
      "La riga d’aiuto",
    "DESY 1.0.4 Beta: Windows 10 / 11 (64 bit, WebView2) or Linux (64 bit, glibc 2.28+), VST3":
      "DESY 1.0.4 Beta: Windows 10 / 11 (64 bit, WebView2) o Linux (64 bit, glibc 2.28+), VST3",
    "An email at first launch (taken from FCP Factory or PRECISION if you already gave it)":
      "Un’email al primo avvio (la prende da FCP Factory o PRECISION se l’hai già data)",
    "Free and open source. Attribution to Feliciano Chiriaco stays visible; the names and logos FCP and DESY are not licensed as trademarks. The VST3 SDK (Steinberg, MIT) and, on Windows, Microsoft WebView2 (Microsoft terms) keep their licences, included in the plug-ins. Donations to MID SIDE APS are voluntary and unlock nothing.":
      "Gratuito e open source. L’attribuzione a Feliciano Chiriaco resta visibile; i nomi e i loghi FCP e DESY non sono concessi in licenza come marchi. Il VST3 SDK (Steinberg, MIT) e, su Windows, Microsoft WebView2 (termini Microsoft) mantengono le loro licenze, incluse nei plug-in. Le donazioni a MID SIDE APS sono volontarie e non sbloccano niente.",
    "Every control, why an ess lisps, T Guard, meters, SCOPE, presets, multichannel, DAWs and recipes":
      "Ogni comando, perché la s scialenga, T Guard, misuratori, SCOPE, preset, multicanale, DAW e ricette",
    "DESY page":
      "Pagina di DESY",
    "DESY · Manual (English)":
      "DESY · Manuale (inglese)",
    "DESY · Quick guide (English)":
      "DESY · Guida rapida (inglese)",
    "FCP DESY 1.0: a new de-esser plug-in":
      "FCP DESY 1.0: un nuovo de-esser",
    "DESY is a new AU / VST3 plug-in: a de-esser for vocals that turns down esses that are too loud without making them lisp and without eating the t's. It recognises every ess 8 ms ahead, brings it to a target level relative to the voice and lowers it as a whole, like a fader; T Guard protects t, k and p, Delta plays only what it removes. Multichannel up to 7.1.4. Mac, Windows and Linux (Beta). Manual and quick guide in English and Italian.":
      "DESY è un nuovo plug-in AU / VST3: un de-esser per la voce che abbassa le esse troppo forti senza renderle scialenghe e senza mangiare le t. Riconosce ogni esse con 8 ms di anticipo, la porta a un livello obiettivo rispetto alla voce e la abbassa tutta insieme, come un fader; T Guard protegge t, k e p, Delta fa sentire solo quello che toglie. Multicanale fino al 7.1.4. Mac, Windows e Linux (Beta). Manuale e guida rapida in inglese e italiano.",
    "New: FCP DESY 1.0":
      "Novità: FCP DESY 1.0",
    "A new free plug-in, AU and VST3: a de-esser for vocals that tames the esses without a lisp and without eating the t's, with a target level, T Guard, Delta and multichannel up to 7.1.4. Download it from the site or from FCP Factory.":
      "Un nuovo plug-in gratuito, AU e VST3: un de-esser per la voce che doma le esse senza renderle scialenghe e senza mangiare le t, con livello obiettivo, T Guard, Delta e il multicanale fino al 7.1.4. Scaricalo dal sito o da FCP Factory.",
    "Discover DESY":
      "Scopri DESY",
    "Download 1.0.4 for Apple Silicon Mac (macOS 11+) · .pkg with AU / VST3 and FCP Factory · 99 MB":
      "Scarica la 1.0.4 per Mac Apple Silicon (macOS 11+) · .pkg con AU / VST3 e FCP Factory · 99 MB",
    "Download 1.0.4 for Intel Mac (macOS 11+) · .pkg with AU / VST3 and FCP Factory · 105 MB":
      "Scarica la 1.0.4 per Mac Intel (macOS 11+) · .pkg con AU / VST3 e FCP Factory · 105 MB",
    "Download 1.0.4 Beta for Windows 10 / 11 · setup with VST3 and FCP Factory · 83 MB":
      "Scarica la 1.0.4 Beta per Windows 10 / 11 · setup con VST3 e FCP Factory · 83 MB",
    "Download 1.0.4 Beta for Linux (64 bit) · .tar.gz with VST3, install.sh and FCP Factory · 108 MB":
      "Scarica la 1.0.4 Beta per Linux (64 bit) · .tar.gz con VST3, install.sh e FCP Factory · 108 MB",
    /* 16/12/2026: FCP SCIAME (catalog.json, news.json, messages.json; SCIAME/tools/factory-sciame.py) */
    "Granular plug-in with a text assistant, AU / VST3: effect and instrument, XY pad for touch and Push, 8 macros, play a sample with MIDI and MPE (LOAD, drag or CAPTURE). Mac 0.2.1; Windows and Linux 0.2.1 Beta (VST3).":
      "Plugin granulare con assistente a parole, AU / VST3: effetto e strumento, pad XY per il touch e Push, 8 macro, campione da suonare col MIDI e l’MPE (LOAD, trascina o CAPTURE). Mac 0.2.1; Windows e Linux 0.2.1 Beta (VST3).",
    "FCP SCIAME turns sound into a swarm of grains. On a track it works live on what you play or sing: clouds, choirs, frozen notes, echoes that crumble, glitches in time. You describe the sound in words, in English or Italian (\"dark cloud in fifths\", \"glitch 1/16 reversed\"), and the assistant sets the engine and the 8 macros for you.":
      "FCP SCIAME trasforma il suono in uno sciame di grani. Su una traccia lavora dal vivo su quello che suoni o canti: nuvole, cori, note congelate, echi che si sbriciolano, glitch a tempo. Descrivi il suono a parole, in italiano o in inglese («nuvola scura in quinta», «glitch a 1/16 al contrario»), e l’assistente imposta per te il motore e le 8 macro.",
    "With a sample it becomes an instrument: LOAD a file, drag one onto the window (also from the Ableton Live browser) or CAPTURE the last 30 seconds of the track, then play it with MIDI notes, Push and MPE controllers. FCP SCIAME Instrument does the same on a MIDI track, with START, ADSR, velocity and DRONE.":
      "Con un campione diventa uno strumento: LOAD per un file, trascinane uno sulla finestra (anche dal browser di Ableton Live) o CAPTURE degli ultimi 30 secondi della traccia, poi lo suoni con le note MIDI, con Push e con i controller MPE. FCP SCIAME Instrument fa lo stesso su una traccia MIDI, con START, ADSR, velocity e DRONE.",
    "Made for Ableton Live and Push: the XY pad works with the mouse, a finger or Push, the 8 encoders are the 8 macros (two of them are the pad X and Y) and the parameter pages are the tabs of the window. 134 presets in 19 groups. Mac (Apple Silicon and Intel) AU and VST3; Windows (VST3 with the full window) and Linux (VST3 with the controls of the DAW) as a Beta.":
      "Pensato per Ableton Live e Push: il pad XY va col mouse, col dito o con Push, le 8 manopole sono le 8 macro (due sono la X e la Y del pad) e le pagine dei parametri sono le schede della finestra. 134 preset in 19 gruppi. Mac (Apple Silicon e Intel) AU e VST3; Windows (VST3 con la finestra completa) e Linux (VST3 con i controlli della DAW) in Beta.",
    "Coming soon: it will arrive here first. Follow the news.":
      "In arrivo: arriverà prima qui. Segui le novità.",
    "Text assistant in English and Italian: it listens to the input and sets the engine and the 8 macros":
      "Assistente a parole in italiano e inglese: ascolta l’ingresso e imposta il motore e le 8 macro",
    "XY pad for the mouse, a finger on a touch screen or Push; X and Y are macros 7 and 8":
      "Pad XY per il mouse, il dito su uno schermo touch o Push; X e Y sono le macro 7 e 8",
    "8 macros with MAP: each one moves several controls by its own amount":
      "8 macro con MAP: ognuna muove più comandi, ciascuno della sua quantità",
    "Two plug-ins: FCP SCIAME (effect) and FCP SCIAME Instrument":
      "Due plugin: FCP SCIAME (effetto) e FCP SCIAME Instrument",
    "Samples: LOAD, drag from the Finder or the Ableton browser, CAPTURE the last 30 s, LAST capture":
      "Campioni: LOAD, trascina dal Finder o dal browser di Ableton, CAPTURE degli ultimi 30 s, LAST",
    "Play with MIDI and MPE: up to 8 notes, per-note bend and pressure, START, ADSR, VELOCITY, DRONE":
      "Si suona col MIDI e l’MPE: fino a 8 note, bend e pressione per nota, START, ADSR, VELOCITY, DRONE",
    "Engine: density, size, position, spray, pitch with scales, reverse, freeze and scan, feedback, tempo sync":
      "Motore: density, size, position, spray, pitch con le scale, reverse, freeze e scan, feedback, sync a tempo",
    "Colour on the grains: filter, drive, crush, width, reverb, duck":
      "Colore sui grani: filtro, drive, crush, width, riverbero, duck",
    "Push pages = tabs: MACROS, GRAINS, MOTION, COLOR, PLAY, OUTPUT":
      "Pagine di Push = schede: MACROS, GRAINS, MOTION, COLOR, PLAY, OUTPUT",
    "134 presets in 19 groups, your own presets, latency 0":
      "134 preset in 19 gruppi, i tuoi preset, latenza 0",
    "A captured sample":
      "Un campione catturato",
    "SCIAME 0.2.1 Beta: Windows 10 / 11 (64 bit, WebView2) or Linux (64 bit, glibc 2.28+), VST3":
      "SCIAME 0.2.1 Beta: Windows 10 / 11 (64 bit, WebView2) o Linux (64 bit, glibc 2.28+), VST3",
    "An email at first launch (taken from FCP Factory if you already gave it)":
      "Un’email al primo avvio (la prende da FCP Factory se l’hai già data)",
    "Free and open source. Attribution to Feliciano Chiriaco stays visible; the names and logos FCP and SCIAME are not licensed as trademarks. The VST3 SDK (Steinberg, MIT), miniaudio (public domain / MIT-0) and, on Windows, Microsoft WebView2 (Microsoft terms) keep their licences, included in the plug-ins. Donations to MID SIDE APS are voluntary and unlock nothing.":
      "Gratuito e open source. L’attribuzione a Feliciano Chiriaco resta visibile; i nomi e i loghi FCP e SCIAME non sono concessi in licenza come marchi. Il VST3 SDK (Steinberg, MIT), miniaudio (pubblico dominio / MIT-0) e, su Windows, Microsoft WebView2 (termini Microsoft) mantengono le loro licenze, incluse nei plug-in. Le donazioni a MID SIDE APS sono volontarie e non sbloccano niente.",
    "Granular plug-in with a text assistant, effect and instrument (AU / VST3, C++)":
      "Plugin granulare con assistente a parole, effetto e strumento (AU / VST3, C++)",
    "SCIAME page":
      "Pagina di SCIAME",
    "SCIAME · Manual (English)":
      "SCIAME · Manuale (inglese)",
    "Pad, macros and MAP, assistant, every control, samples and the instrument, Live and Push, MIDI and MPE, presets":
      "Pad, macro e MAP, assistente, ogni comando, campioni e strumento, Live e Push, MIDI e MPE, preset",
    "SCIAME · Quick guide (English)":
      "SCIAME · Guida rapida (inglese)",
    "Six steps, the macros and what to know in two pages":
      "Sei passi, le macro e cosa sapere in due pagine",
    "FCP NAVATA 1.1: one place, many positions":
      "FCP NAVATA 1.1: un luogo, tante posizioni",
    "The positions measured in the same place keep their real differences in level and time (PLACE), or the impulse plays exactly as measured. SPLIT divides it into direct sound, reflections and tail. You choose how to read 4-channel files, and in Ambisonics the early reflections have a direction. Everything new starts switched off: projects made with 1.0 sound the same. Update from FCP Factory or from the site.":
      "Le posizioni misurate nello stesso luogo conservano le differenze vere di livello e di tempo (PLACE), oppure l’impulso suona esattamente come è stato misurato. SPLIT lo divide in diretto, riflessioni e coda. Scegli come leggere i file a 4 canali, e in Ambisonics le prime riflessioni hanno una direzione. Le novità partono spente: i progetti fatti con la 1.0 suonano uguali. Si aggiorna da FCP Factory o dal sito.",
    "IR: PLACE and SPLIT":
      "IR: PLACE e SPLIT",
    "PLACE: the positions measured in the same place keep their real differences in level and time; AS MEASURED plays the impulse exactly as it is":
      "PLACE: le posizioni misurate nello stesso luogo conservano le differenze vere di livello e di tempo; AS MEASURED suona l’impulso esattamente com’è",
    "SPLIT: direct sound, reflections and tail with their own level and delay; 4-channel files read as True Stereo, AmbiX, FuMa or Quad":
      "SPLIT: diretto, riflessioni e coda con livello e ritardo propri; file a 4 canali letti come True Stereo, AmbiX, FuMa o Quad",
    "A guide in every plug-in, and RESTAURO follows the DAW grid":
      "Una guida in ogni plugin, e RESTAURO segue la griglia della DAW",
    "New versions of DESY, HOMER, SATH, NASTRO, NAVATA, SCIAME, RESTAURO, CORISTA and PRECISION, while VIXER and FLUID stay the same: a short guide shows each area the first time you open them (the ? button opens it again), and news messages appear only in the first window you open. Inside the DAW, the SPECTRUM page of RESTAURO now shows the bars and beats of your project. Update from FCP Factory or from the site.":
      "Nuove versioni di DESY, HOMER, SATH, NASTRO, NAVATA, SCIAME, RESTAURO, CORISTA e PRECISION, mentre VIXER e FLUID restano uguali: una guida breve mostra ogni zona la prima volta che li apri (il pulsante ? la riapre) e i messaggi delle novità escono solo nella prima finestra aperta. Dentro la DAW la pagina SPECTRUM di RESTAURO ora mostra le battute e i movimenti del progetto. Si aggiorna da FCP Factory o dal sito.",
    "FCP SCIAME 0.2.1: a granular plug-in with a text assistant":
      "FCP SCIAME 0.2.1: un plugin granulare con assistente a parole",
    "SCIAME is a new AU / VST3 plug-in that turns sound into a swarm of grains. Describe the sound in words and the assistant sets it; play the XY pad with a finger or Push; load, drag or capture a sample and play it with MIDI and MPE, also with FCP SCIAME Instrument. Made for Ableton Live and Push. Mac, Windows and Linux (Beta). Manual and quick guide in English and Italian.":
      "SCIAME è un nuovo plugin AU / VST3 che trasforma il suono in uno sciame di grani. Descrivi il suono a parole e l’assistente lo imposta; suona il pad XY col dito o con Push; carica, trascina o cattura un campione e suonalo col MIDI e l’MPE, anche con FCP SCIAME Instrument. Pensato per Ableton Live e Push. Mac, Windows e Linux (Beta). Manuale e guida rapida in italiano e inglese.",
    "New: FCP SCIAME 0.2.1":
      "Novità: FCP SCIAME 0.2.1",
    "A new free plug-in, AU and VST3: a granular swarm you set with words, play with the XY pad and with Push, and a sampler instrument for MIDI and MPE. Download it from the site or from FCP Factory.":
      "Un nuovo plugin gratuito, AU e VST3: uno sciame granulare che imposti a parole, suoni col pad XY e con Push, e uno strumento a campioni per il MIDI e l’MPE. Scaricalo dal sito o da FCP Factory.",
    "Discover SCIAME":
      "Scopri SCIAME",
    "Download 0.2.1 for Apple Silicon Mac (macOS 11+) · .pkg with AU / VST3 and FCP Factory · 99 MB":
      "Scarica la 0.2.1 per Mac Apple Silicon (macOS 11+) · .pkg con AU / VST3 e FCP Factory · 99 MB",
    "Download 0.2.1 for Intel Mac (macOS 11+) · .pkg with AU / VST3 and FCP Factory · 105 MB":
      "Scarica la 0.2.1 per Mac Intel (macOS 11+) · .pkg con AU / VST3 e FCP Factory · 105 MB",
    "Download 0.2.1 Beta for Windows 10 / 11 · setup with VST3 and FCP Factory · 84 MB":
      "Scarica la 0.2.1 Beta per Windows 10 / 11 · setup con VST3 e FCP Factory · 84 MB",
    "Download 0.2.1 Beta for Linux (64 bit) · .tar.gz with VST3, install.sh and FCP Factory · 108 MB":
      "Scarica la 0.2.1 Beta per Linux (64 bit) · .tar.gz con VST3, install.sh e FCP Factory · 108 MB",
    /* FCP CORISTA (catalog.json, news.json, messages.json; tools/factory-corista.py) */
    "Pitch editor for voice, instruments and chords, app and AU / VST3: an assistant finds the key and tunes the notes, then you edit each one by hand. LIVE tunes the microphone. Mac 1.1.0; Windows 1.1.0 Beta; Linux 1.1.0 Beta.":
      "Editor di intonazione per voce, strumenti e accordi, app e AU / VST3: un assistente trova la tonalità e intona le note, poi ognuna si ritocca a mano. LIVE intona il microfono. Mac 1.1.0; Windows 1.1.0 Beta; Linux 1.1.0 Beta.",
    "FCP CORISTA is a pitch editor inside your DAW and a standalone app for your audio files. Give it the part: the assistant splits it into notes, finds the key and moves the notes onto the scale, marking the doubtful ones. Then you edit every note by hand: pitch, start, end, position in time, vibrato and drift.":
      "FCP CORISTA è un editor di intonazione dentro la DAW e un’app autonoma per i tuoi file audio. Dai la parte: l’assistente la divide in note, trova la tonalità e sposta le note sulla scala, segnalando quelle dubbie. Poi ritocchi ogni nota a mano: altezza, inizio, fine, posizione nel tempo, vibrato e oscillazione.",
    "It works on voices and single-note instruments and on chords, where every note moves on its own. With LIVE it tunes the microphone while you sing, from natural to the hard effect.":
      "Lavora su voci e strumenti a una nota per volta e sugli accordi, dove ogni nota si sposta da sola. Con LIVE intona il microfono mentre canti, dal naturale all’effetto hard.",
    "Your audio never leaves your computer. Version 0.3 was tested on Mac in Logic Pro, REAPER and Ableton Live 12; 1.0.2 passed the automatic tests and has not been retested in the DAWs yet. The Windows and Linux versions are Beta and have never been tested on real computers; on Linux the app has the full editor, while the plug-in has no window yet, so in the DAW only LIVE works.":
      "L’audio non lascia mai il tuo computer. La 0.3 è stata provata su Mac in Logic Pro, REAPER e Ableton Live 12; la 1.0.2 ha superato le prove automatiche e nelle DAW è ancora da riprovare. Le versioni Windows e Linux sono Beta e non sono mai state provate su computer veri; su Linux l’app ha l’editor completo, mentre il plugin non ha ancora la finestra, quindi nella DAW funziona solo LIVE.",
    "Assistant: finds the key, tunes every note to the scale and marks the ones to check":
      "Assistente: trova la tonalità, intona ogni nota sulla scala e segnala quelle da controllare",
    "Every note by hand: pitch, timing, length, split, join, mute, copy and paste":
      "Ogni nota a mano: altezza, tempo, durata, dividi, unisci, mute, copia e incolla",
    "Natural, Modern and Hard styles, with Strength, Drift, Vibrato, Glide, Level and Timing":
      "Stili Natural, Modern e Hard, con Strength, Drift, Vibrato, Glide, Level e Timing",
    "Chords: every note of a chord is separate (recognition is not perfect: a few notes may need fixing)":
      "Accordi: ogni nota dell’accordo è separata (il riconoscimento non è perfetto: qualche nota va corretta)",
    "LIVE: tunes the microphone as you sing, one voice at a time":
      "LIVE: intona il microfono mentre canti, una voce per volta",
    "Follows the DAW timeline: bars, meter, tempo changes and loop; no ARA needed":
      "Segue la timeline della DAW: battute, metro, cambi di tempo e loop; non serve ARA",
    "Export the tuned part as WAV and the notes as MIDI":
      "Esporta la parte intonata in WAV e le note in MIDI",
    "Standalone app: open audio files without a DAW, one window each, and save the session":
      "App autonoma: apre i file audio senza DAW, una finestra ciascuno, e salva la sessione",
    "Editing a note":
      "Il ritocco di una nota",
    "Chords, note by note":
      "Accordi, nota per nota",
    "LIVE with the microphone":
      "LIVE col microfono",
    "macOS 11+ (Apple Silicon and Intel): app, AU and VST3. Windows 10/11 64-bit (Beta): app and VST3. Linux 64-bit (Beta): app and VST3 (LIVE only in the DAW)":
      "macOS 11+ (Apple Silicon e Intel): app, AU e VST3. Windows 10/11 a 64 bit (Beta): app e VST3. Linux a 64 bit (Beta): app e VST3 (nella DAW solo LIVE)",
    "The app runs on its own; the plug-ins need a DAW that loads AU or VST3 (CORISTA goes first on the track). Mono and stereo":
      "L’app funziona da sola; i plugin vogliono una DAW che carica AU o VST3 (CORISTA va per primo sulla traccia). Mono e stereo",
    "An email at first launch (taken from FCP Factory or PRECISION if you already gave it)":
      "Un’email al primo avvio (la prende da FCP Factory o PRECISION se l’hai già data)",
    "Free and open source. Attribution to Feliciano Chiriaco stays visible; the names and logos FCP and CORISTA are not licensed as trademarks. The VST3 SDK (Steinberg, MIT) and WebView2 (Microsoft, BSD-3, Windows) keep their licences, included in the plug-ins. Donations to MID SIDE APS are voluntary and unlock nothing.":
      "Gratuito e open source. L’attribuzione a Feliciano Chiriaco resta visibile; i nomi e i loghi FCP e CORISTA non sono concessi in licenza come marchi. Il VST3 SDK (Steinberg, MIT) e WebView2 (Microsoft, BSD-3, Windows) mantengono le loro licenze, incluse nei plug-in. Le donazioni a MID SIDE APS sono volontarie e non sbloccano niente.",
    "CORISTA page":
      "Pagina di CORISTA",
    "CORISTA · Manual (English)":
      "CORISTA · Manuale (inglese)",
    "The assistant, editing the notes, chords, LIVE, shortcuts":
      "L’assistente, il ritocco delle note, gli accordi, LIVE, le scorciatoie",
    "CORISTA · Quick guide (English)":
      "CORISTA · Guida rapida (inglese)",
    "First steps on one page":
      "I primi passi in una pagina",
    "FCP CORISTA 1.1: pitch editor for voice and chords":
      "FCP CORISTA 1.1: editor di intonazione per voce e accordi",
    "CORISTA is new free software to tune voices, instruments and chords inside your DAW, or as an app on audio files. Give it the part and the assistant finds the key and tunes the notes; then you edit each one by hand. LIVE tunes the microphone while you sing. For Mac; Windows and Linux in Beta, never tested on real computers (LIVE only on Linux). Manual and quick guide in English and Italian.":
      "CORISTA è un software gratuito nuovo per intonare voci, strumenti e accordi dentro la DAW, o come app sui file audio. Dai la parte e l’assistente trova la tonalità e intona le note; poi le ritocchi una per una. LIVE intona il microfono mentre canti. Per Mac; Windows e Linux in Beta, mai provati su computer veri (su Linux il plugin nella DAW fa solo LIVE; l’app è completa). Manuale e guida rapida in inglese e italiano.",
    "New: FCP CORISTA 1.1":
      "Novità: FCP CORISTA 1.1",
    "New free software to tune voice, instruments and chords in your DAW or in the app: an assistant finds the key, you edit every note, LIVE tunes the microphone. App and AU/VST3 plug-ins for Mac, Windows and Linux Beta. Download it from the site or from FCP Factory.":
      "Un software gratuito nuovo per intonare voce, strumenti e accordi nella DAW: un assistente trova la tonalità, tu ritocchi ogni nota, LIVE intona il microfono. App e plugin AU/VST3 per Mac, Windows e Linux Beta. Scaricalo dal sito o da FCP Factory.",
    "Discover CORISTA":
      "Scopri CORISTA",
    "Download 1.1.0 for Apple Silicon Mac (macOS 11+) · .pkg with app, AU / VST3 and FCP Factory · 198 MB":
      "Scarica la 1.1.0 per Mac Apple Silicon (macOS 11+) · .pkg con app, AU / VST3 e FCP Factory · 198 MB",
    "Download 1.1.0 for Intel Mac (macOS 11+) · .pkg with app, AU / VST3 and FCP Factory · 211 MB":
      "Scarica la 1.1.0 per Mac Intel (macOS 11+) · .pkg con app, AU / VST3 e FCP Factory · 211 MB",
    "Download 1.1.0 Beta for Windows · setup with app, VST3 and FCP Factory · 168 MB":
      "Scarica la 1.1.0 Beta per Windows · setup con app, VST3 e FCP Factory · 168 MB",
    "Download 1.1.0 Beta for Linux · .tar.gz with app, VST3 and FCP Factory · 216 MB":
      "Scarica la 1.1.0 Beta per Linux · .tar.gz con app, VST3 e FCP Factory · 216 MB",
    /* FCP RESTAURO (catalog.json, news.json, messages.json; tools/factory-restauro.py) */
    "Audio restoration with an assistant that cleans by itself: an app built around the spectrum, the same editor inside your DAW and 14 live modules, AU / VST3. Voice separation, ready-made chains, everything on your computer. Mac 1.4.3; Windows and Linux 1.4.3 Beta.":
      "Restauro audio con un assistente che pulisce da solo: app con lo spettro, lo stesso editor dentro la DAW e 14 moduli dal vivo, AU / VST3. Voce separata dal resto, catene pronte, tutto nel tuo computer. Mac 1.4.3; Windows e Linux 1.4.3 Beta.",
    "FCP RESTAURO cleans damaged recordings: hiss, hum, clicks, mouth noise, clipped peaks, room, wind, breaths, harsh esses. Open a file and press CLEAN IT: the assistant recognises what is playing, measures the damage, tries the settings on your audio and builds the chain by itself, keeping the strongest cleaning that does not lower the body of the voice. You can also write what is wrong, in English or Italian.":
      "FCP RESTAURO pulisce le registrazioni rovinate: fruscio, ronzio, click, schiocchi di bocca, picchi tagliati, stanza, vento, respiri, esse dure. Apri un file e premi CLEAN IT: l’assistente riconosce che cosa suona, misura i difetti, prova le regolazioni sul tuo audio e costruisce la catena da solo, con la pulizia più forte che non abbassa il corpo della voce. Puoi anche scrivergli che cosa non va, in italiano o in inglese.",
    "Then you work on the spectrum: select a time, a frequency, a rectangle, or draw with the lasso or the brush, and the module works only in there. The same editor opens inside your DAW: CAPTURE records the track while it plays, and with IN TRACK the project plays the clean version in place of the original.":
      "Poi lavori sullo spettro: selezioni un tempo, una frequenza, un rettangolo, oppure disegni con il lazo o il pennello, e il modulo agisce solo lì dentro. Lo stesso editor si apre dentro la DAW: CAPTURE registra la traccia mentre suona, e con IN TRACK il progetto suona la versione pulita al posto dell’originale.",
    "AU and VST3 plug-ins: FCP RESTAURO with the live chain and the spectrum, plus 14 small single modules. Your audio never leaves your computer. Version 1.4.3 was tested in Logic Pro, Ableton Live 12 and REAPER on Apple Silicon; not yet tested on Intel Macs. Windows and Linux builds are in Beta, not yet tested on real computers.":
      "Plug-in AU e VST3: FCP RESTAURO con la catena dal vivo e lo spettro, più 14 moduli piccoli staccati. L’audio non lascia mai il tuo computer. La 1.4.3 è stata provata in Logic Pro, Ableton Live 12 e REAPER su Apple Silicon; su Mac Intel non è ancora provato. Le versioni Windows e Linux sono in Beta, non ancora provate su computer veri.",
    "Assistant: recognises speech, singing, music and old records, measures the damage and tries every setting on the audio":
      "Assistente: riconosce parlato, canto, musica e dischi vecchi, misura i difetti e prova ogni regolazione sull’audio",
    "Write what is wrong in your own words, in English or Italian: you see the chain before it runs":
      "Scrivi a parole che cosa non va, in italiano o in inglese: vedi la catena prima che parta",
    "Spectrum with time, frequency, rectangle, lasso and brush selections; outside the selection the sound stays identical":
      "Spettro con selezioni di tempo, frequenza, rettangolo, lazo e pennello; fuori dalla selezione il suono resta identico",
    "RETOUCH removes a single sound and fills the hole; FIND ALIKE finds the other sounds like it":
      "RETOUCH toglie un suono solo e riempie il buco; FIND ALIKE trova gli altri uguali",
    "Voice Only: a neural network separates the voice from everything else, on your computer":
      "Voice Only: una rete neurale separa la voce da tutto il resto, nel tuo computer",
    "Inside the DAW: CAPTURE, clean, IN TRACK, with no exporting and importing back":
      "Dentro la DAW: CAPTURE, pulisci, IN TRACK, senza esportare e reimportare",
    "14 live modules as small plug-ins: Clipping, Clicks, Crackle, Mouth Noise, Hum, Plosives, Noise, Less Room, Wind, Breaths, Esses, Tone, Steady Level, Pauses":
      "14 moduli dal vivo come plugin piccoli: Clipping, Clicks, Crackle, Mouth Noise, Hum, Plosives, Noise, Less Room, Wind, Breaths, Esses, Tone, Steady Level, Pauses",
    "Lost Highs, Tape Drift, Dropouts, Bleed, Feedback, Guitar Noise, Stretch & Tune, Delivery Level in LUFS and more in the editor":
      "Nell’editor anche Lost Highs, Tape Drift, Dropouts, Bleed, Feedback, Guitar Noise, Stretch & Tune, Delivery Level in LUFS e altri",
    "14 ready-made chains and your own; MANY FILES runs the same chain on many files":
      "14 catene pronte e le tue; MANY FILES passa la stessa catena su tanti file",
    "The assistant":
      "L’assistente",
    "The spectrum inside the DAW":
      "Lo spettro dentro la DAW",
    "The single modules":
      "I moduli staccati",
    "macOS 11+ (Apple Silicon and Intel). The app works on its own; the plug-ins need a DAW that loads AU or VST3":
      "macOS 11+ (Apple Silicon e Intel). L’app funziona da sola; per i plugin serve una DAW che carica AU o VST3",
    "In the DAW the live chain has 335 ms of latency, compensated: use it to clean and mix, not to monitor while recording":
      "Nella DAW la catena dal vivo ha 335 ms di latenza, compensata: serve per pulire e mixare, non per ascoltarsi mentre si registra",
    "Windows 10/11 and Linux (Beta): app for WAV, MP3 and FLAC, VST3 plug-in; on Linux the plug-in shows the DAW controls":
      "Windows 10/11 e Linux (Beta): app per WAV, MP3 e FLAC, plugin VST3; su Linux il plugin mostra i controlli della DAW",
    "An email at first launch (taken from FCP Factory or PRECISION if you already gave it)":
      "Un’email al primo avvio (la prende da FCP Factory o PRECISION se l’hai già data)",
    "Free and open source. Attribution to Feliciano Chiriaco stays visible; the names and logos FCP and RESTAURO are not licensed as trademarks. The VST3 SDK (Steinberg, MIT), Electron (MIT), YAMNet (Google, Apache 2.0) and HTDemucs (Meta, MIT) keep their licences, included in the plug-ins and the app. Donations to MID SIDE APS are voluntary and unlock nothing.":
      "Gratuito e open source. L’attribuzione a Feliciano Chiriaco resta visibile; i nomi e i loghi FCP e RESTAURO non sono concessi in licenza come marchi. Il VST3 SDK (Steinberg, MIT), Electron (MIT), YAMNet (Google, Apache 2.0) e HTDemucs (Meta, MIT) mantengono le loro licenze, incluse nei plug-in e nell’app. Le donazioni a MID SIDE APS sono volontarie e non sbloccano niente.",
    "RESTAURO page":
      "Pagina di RESTAURO",
    "RESTAURO · Manual (English)":
      "RESTAURO · Manuale (inglese)",
    "The assistant, the spectrum and selections, every module, the chains, the DAW and the single plug-ins":
      "L’assistente, lo spettro e le selezioni, ogni modulo, le catene, la DAW e i plugin staccati",
    "RESTAURO · Quick guide (English)":
      "RESTAURO · Guida rapida (inglese)",
    "First steps in two pages":
      "I primi passi in due pagine",
    "FCP RESTAURO 1.4: audio restoration with an assistant":
      "FCP RESTAURO 1.4: restauro audio con un assistente",
    "RESTAURO is new software to clean damaged recordings. Open a file and the assistant recognises the sound, measures the damage and builds the chain by itself; then work on the spectrum with lasso and brush, in the app or inside your DAW. It removes hiss, hum, clicks, room and breaths, separates the voice from the music and has 14 modules to use live. Your audio never leaves your computer. For Mac, Windows and Linux (the last two in Beta); manual and quick guide in English and Italian.":
      "RESTAURO è un software nuovo per pulire le registrazioni rovinate. Apri un file e l’assistente riconosce il suono, misura i difetti e costruisce la catena da solo; poi lavori sullo spettro con lazo e pennello, nell’app o dentro la DAW. Toglie fruscio, ronzio, click, stanza e respiri, separa la voce dalla musica e ha 14 moduli da usare dal vivo. L’audio non lascia mai il tuo computer. Per Mac, Windows e Linux (questi due in Beta); manuale e guida rapida in inglese e italiano.",
    "New: FCP RESTAURO 1.4":
      "Novità: FCP RESTAURO 1.4",
    "New free software to clean damaged recordings: an assistant that builds the chain by itself, a spectrum you work on in the app or inside your DAW, voice separation and 14 live modules, AU and VST3. Download it from the site or from FCP Factory.":
      "Un software gratuito nuovo per pulire le registrazioni rovinate: un assistente che costruisce la catena da solo, lo spettro su cui lavorare nell’app o dentro la DAW, la voce separata dal resto e 14 moduli dal vivo, AU e VST3. Scaricalo dal sito o da FCP Factory.",
    "Discover RESTAURO":
      "Scopri RESTAURO",
    "Download 1.4.3 for Apple Silicon Mac (macOS 11+) · .pkg with app, AU / VST3 and FCP Factory · 319 MB":
      "Scarica la 1.4.3 per Mac Apple Silicon (macOS 11+) · .pkg con app, AU / VST3 e FCP Factory · 319 MB",
    "Download 1.4.3 for Intel Mac (macOS 11+) · .pkg with app, AU / VST3 and FCP Factory · 331 MB":
      "Scarica la 1.4.3 per Mac Intel (macOS 11+) · .pkg con app, AU / VST3 e FCP Factory · 331 MB",
    "Download 1.4.3 for Windows (Beta) · setup with app, VST3 and FCP Factory · 258 MB":
      "Scarica la 1.4.3 per Windows (Beta) · setup con app, VST3 e FCP Factory · 258 MB",
    "Download 1.4.3 for Linux (Beta) · .tar.gz with app, VST3 and FCP Factory · 309 MB":
      "Scarica la 1.4.3 per Linux (Beta) · .tar.gz con app, VST3 e FCP Factory · 309 MB",
    'AU · VST3 plug-in':
      'Plug-in AU · VST3',
    'FCP Factory is here': 'È arrivata FCP Factory',
    'One free app to download and update all FCP software and patches. Direct downloads from the site stay available.':
      'Una sola app gratuita per scaricare e aggiornare tutti i software e le patch FCP. I download diretti dal sito restano disponibili.'
  };
  /* nomi, termini tecnici e valori che restano uguali (cosi' FL.missing() non li segnala) */
  const KEEP = ['FCP Remote', 'FLUID Touch', 'Wi-Fi', 'Ethernet', 'iPhone USB', 'Android USB', 'VPN', 'QR', 'Factory', 'Feliciano Chiriaco Plugins', 'GitHub', 'felicianochiriaco.it', 'felicianochiriaco.it ↗', 'VIXER', 'FLUID', 'FLUID Standalone', 'FLUID Standalone beta',
    'FCP TouchR Bridge', 'FCP TouchR Bridge beta', 'TouchR Bridge', 'FCP PRECISION', 'PRECISION', 'PRECISION 1.5', 'FCP HOMER', 'HOMER', '📄 HOMER · Manuale (italiano)', '📄 HOMER · Guida rapida (italiano)', 'FCP SATH', 'SATH', 'SATH 1.0', '📄 SATH · Manuale (italiano)', '📄 SATH · Guida rapida (italiano)', 'FCP NASTRO', 'NASTRO', 'NASTRO 1.0', 'NASTRO SCOPE · STEREO', '📄 NASTRO · Manuale (italiano)', '📄 NASTRO · Guida rapida (italiano)', 'FCP DESY', 'DESY', 'DESY 1.0', 'DESY SCOPE', '📄 DESY · Manuale (italiano)', '📄 DESY · Guida rapida (italiano)', 'FCP NAVATA', 'NAVATA', 'NAVATA 1.0', 'NAVATA 1.1', 'SPECTRAL', '📄 NAVATA · Manuale (italiano)', '📄 NAVATA · Guida rapida (italiano)', 'FCP CORISTA', 'CORISTA', 'CORISTA 1.0', 'LIVE', '📄 CORISTA · Manuale (italiano)', '📄 CORISTA · Guida rapida (italiano)', 'FCP RESTAURO', 'RESTAURO', 'RESTAURO 1.4', 'CHAINS', '📄 RESTAURO · Manuale (italiano)', '📄 RESTAURO · Guida rapida (italiano)', 'FCP SCIAME', 'SCIAME', 'SCIAME 0.2.0', 'FCP SCIAME Instrument', '📄 SCIAME · Manuale (italiano)', '📄 SCIAME · Guida rapida (italiano)', 'SCIAME 0.2.1', 'CORISTA 1.1', 'VIRTUAL DAC', 'FCP Factory', 'FCP Remote', 'SMOKE', 'SHAPEZ', 'HUMAN', 'DHRON', 'BODY',
    'Mac', 'Windows', 'Linux', 'PDF', 'English', 'Italiano', 'Tour', 'Mapping', 'Crossings', 'Master EQ', 'GNU AGPL-3.0', 'REAPER 7', 'REAPER + X-Touch', 'Voice protection', 'Passive EQ with RTA', 'Classic clipper',
    'BODY · HUMAN · SHAPEZ · DHRON', 'SMOKE, SHAPEZ, HUMAN, DHRON, BODY', 'On, Solo, lock, P, Level, Blend', 'MIDI Map, Push, OSC, TouchOSC, Ableton, Max, Pure Data, TouchDesigner',
    'Passive EQ, colour comp, Glue, multiband, de-esser, saturation, transients, stereo, clipper, limiter', 'Arp, audio trigger, key zones',
    'macOS 12+, Windows 10/11, Linux (AppImage in .tar.gz)', 'VIXER 2.4',
    /* gia' in italiano nei dati (le voci dei manuali italiani) */
    'Manuale di VIXER', 'Manuale di FLUID', 'Manuale di PRECISION', 'Guida di FCP Factory', 'Manuale (italiano, PDF)',
    /* 09/12/2026: PRECISION 1.6 */
    'PRECISION 1.6', 'PRECISION Saturator', 'PRECISION Glue Compressor', 'PRECISION Meter', 'Guida rapida di PRECISION', 'Guida rapida (italiano, PDF)', 'PRECISION 1.6 · Video in italiano', 'L’Assistant, i moduli, le istanze, il multicanale · 3:34, didascalie in italiano'];
  /* solo dentro le scritte composte con " · " (non il menu della lingua, che resta "English / Italiano") */
  const SEG = { 'English': 'Inglese', 'Italian': 'Italiano' };
  Object.keys(CONTENT).forEach(k => { if (IT[k] === undefined) IT[k] = CONTENT[k]; }); KEEP.forEach(k => { if (IT[k] === undefined) IT[k] = k; });
  const RULES = [
    [/^Signed in as (.+) · supporter status is read-only$/, 'Accesso come $1 · lo stato di sostenitore è in sola lettura'],
    [/^(\d+) closed message\(s\) on this computer\.$/, '$1 messaggi chiusi su questo computer.'],
    [/^Always up to date: the interface loads from felicianochiriaco\.it( — now offline, using the copy inside the app\.|\.)( Shell (\S+), API (\S+)\.)?$/,
      (m, a, b, v, api) => 'Sempre aggiornata: l’interfaccia arriva da felicianochiriaco.it' + (a.length > 1 ? ' — ora offline, uso la copia dentro l’app.' : '.') + (b ? ' Guscio ' + v + ', API ' + api + '.' : '')],
    [/^Open (VIXER|FLUID) on this computer\.$/, 'Apri $1 su questo computer.'], [/^Open (VIXER|FLUID)$/, 'Apri $1'], [/^(\d+) devices connected$/, '$1 dispositivi collegati'],
    [/^Supporter of (.+)$/, 'Sostenitore di $1'],
    [/^Installed (.+)$/, 'Installato $1'], [/^Your page · (.+)$/, 'La tua pagina · $1'], [/^Go to (.+)$/, 'Vai a $1'], [/^For (.+)$/, 'Per $1'],
    [/^(\d+) docs?$/, (m, n) => n + (n === '1' ? ' documento' : ' documenti')], [/^(\d+) videos?$/, '$1 video'], [/^(\d+) patch(es)?$/, '$1 patch'],
    [/^(.+) · Coming soon$/, (m, a) => (IT[a] || a) + ' · In arrivo'],
    /* 04/12/2026: titoli composti dai dati */
    [/^(.+) is out$/, 'È uscito $1'], [/^Discover (.+)$/, 'Scopri $1'], [/^(?:Download|Get) ([A-Z][A-Za-z ]+ \d[\d.]*)$/, 'Scarica $1'],
    [/^Suggested donation (.+)$/, 'Donazione suggerita $1'], [/^([^·]+) on felicianochiriaco\.it$/, '$1 su felicianochiriaco.it'], [/^([^·]+) on GitHub$/, '$1 su GitHub'],
    [/^([^·]+) patches guide$/, 'Guida alle patch di $1'], [/^([^·]+) guide$/, 'Guida di $1'], [/^([^·]+) manual$/, 'Manuale di $1'], [/^([^·]+) tutorial$/, 'Tutorial di $1'],
    [/^([^·]+) page$/, 'Pagina di $1']
  ];
  const OUT = new Set(Object.values(IT)), norm = s => String(s).replace(/\s+/g, ' ').trim();
  function one(n) { let v = IT[n]; if (v !== undefined) return v;
    for (const [re, rep] of RULES) { if (re.test(n)) { const x = n.replace(re, rep); if (x !== n) return x; } } }
  function look(n) { let v = one(n); if (v !== undefined) return v;
    const p = n.match(/^(📄 |▶ |— )(.+)$/); if (p) { const r = look(p[2]); return r === undefined ? undefined : p[1] + r; } // icona o trattino davanti
    if (n.includes(' · ')) { let ch = false; const parts = n.split(' · ').map(x => { const y = SEG[x] ?? one(x); if (y !== undefined && y !== x) { ch = true; return y; } return x; });
      if (ch) return parts.join(' · '); }
    if (n.length >= 100) { const k = Object.keys(IT).find(k => k.length > n.length && k.startsWith(n)); if (k) return IT[k].slice(0, n.length); } // descrizioni accorciate (ricerca)
  }
  function tr(s) { if (LANG !== 'it' || s == null) return null; const n = norm(s); if (!n || OUT.has(n)) return null; let v = look(n);
    if (v === undefined || v === n) return null; OUT.add(norm(v)); const t = String(s); return t.match(/^\s*/)[0] + v + t.match(/\s*$/)[0]; }
  const t = s => tr(s) ?? s, ATTRS = ['title', 'placeholder', 'aria-label'];
  const skip = el => !el || (el.closest && el.closest('script,style,textarea,[data-noi18n],.noi18n'));
  function doText(n) { if (skip(n.parentElement)) return; const v = tr(n.nodeValue); if (v !== null && v !== n.nodeValue) n.nodeValue = v; }
  function doAttr(el, a) { if (skip(el) && el.tagName !== 'INPUT') return; const o = el.getAttribute(a); if (o == null) return; const v = tr(o); if (v !== null && v !== o) el.setAttribute(a, v); }
  function scan(root) { if (LANG !== 'it' || !root) return; if (root.nodeType === 3) return doText(root); if (root.nodeType !== 1) return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n; while ((n = w.nextNode())) doText(n);
    ATTRS.forEach(a => { if (root.hasAttribute(a)) doAttr(root, a); root.querySelectorAll('[' + a + ']').forEach(el => doAttr(el, a)); }); }
  let obs = null;
  function start() { if (LANG !== 'it') return; document.documentElement.lang = 'it'; scan(document.body); if (obs) return;
    obs = new MutationObserver(ms => { for (const m of ms) { if (m.type === 'childList') m.addedNodes.forEach(scan); else if (m.type === 'characterData') doText(m.target); else doAttr(m.target, m.attributeName); } });
    obs.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS }); }
  /* cambiare lingua: verso l'italiano subito; verso l'inglese si ricarica la pagina (i testi tradotti non si riportano indietro) */
  function set(l) { if (!LANGS.some(x => x[0] === l) || l === LANG) return; try { localStorage.setItem(KEY, l); } catch (e) {} if (l === 'en') { location.reload(); return; } LANG = l; start(); }
  function missing() { const M = new Set(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { const p = n.parentElement, s = norm(n.nodeValue); if (!s || skip(p) || p.closest('[hidden]') || !/[A-Za-z]{3}/.test(s)) continue; if (!known(s)) M.add(s); } return [...M]; }
  function known(s) { if (OUT.has(s) || IT[s] !== undefined || /^\S+@\S+\.\S+$|^https?:\/\//.test(s)) return true; const p = s.match(/^(📄 |▶ |— )(.+)$/); if (p) return known(p[2]);
    if (look(s) !== undefined) return true; return s.includes(' · ') && s.split(' · ').every(x => known(x) || /^(v?\d[\d.]*|beta|\d+ MB)$/.test(x)); }
  window.FL = { get lang() { return LANG; }, langs: LANGS, set, t, tr, missing, size: () => Object.keys(IT).length };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
