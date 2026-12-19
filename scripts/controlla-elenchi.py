#!/usr/bin/env python3
# FCP · prima di ogni uscita: nessun elenco di software deve restare indietro quando esce un prodotto nuovo. Copyright (C) 2026 Feliciano Chiriaco - AGPL-3.0-only
# uso (da qualsiasi cartella): python3 -I VIXER/FCP-FACTORY-app/scripts/controlla-elenchi.py
# Controlla, su sito IT/EN, FCP Factory e kit social: frasi che elencano i software senza qualcuno, sitemap, redirect /go/github-*, repo nella Factory,
# link interni e ancore, dati strutturati, pagina inglese che rimanda a un'altra pagina. Esce con 1 se trova qualcosa.
import re, json, glob, os, sys
V = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')); S = os.path.join(V, 'sito-2.0'); A = os.path.join(V, 'FCP-FACTORY-app', 'app')
CAT = json.load(open(os.path.join(A, 'catalog.json'), encoding='utf-8')); err = []
PROD = [p for p in CAT['products'] if p.get('state') == 'available']
NOME = {p['id']: p['name'].replace('FCP ', '').replace(' Bridge', '') for p in PROD}  # 'sissy' = DESY (id interno)
SLUG = {p['id']: 'desy' if p['id'] == 'sissy' else p['id'] for p in PROD}
OBBL = [n for i, n in NOME.items() if i != 'touchr']  # TouchR puo' mancare: il suo codice non e' ancora pubblico
def testo(h):
    h = re.sub(r'<(script|style)\b.*?</\1>', ' ', h, flags=re.S); h = re.sub(r'</?(?:b|i|em|strong|a|span|small)\b[^>]*>', ' ', h)
    return re.sub(r'<[^>]+>', '\n', h)
def elenchi(t, dove):  # una frase con 4 o piu' nomi separati da virgole li deve avere tutti (salvo "e gli altri")
    for r in re.split(r'\n|(?<=[.;:])\s', t):
        for m in re.finditer(r'(?:[^,()]*\b(?:%s)\b[^,()]{0,25}(?:,|\be\b|\band\b)\s*){3,}[^,()]*' % '|'.join(OBBL + ['TouchR', 'FCP Factory']), r):
            c = m.group(0); n = [x for x in OBBL if re.search(r'\b%s\b' % x, c)]
            if len(n) >= 4 and len(n) < len(OBBL) and not re.search(r'gli altri|the others|and more|…', r): err.append(f'{dove}: mancano {", ".join(x for x in OBBL if x not in n)} in "{c.strip()[:90]}"')
pag = sorted(glob.glob(S + '/*.html') + glob.glob(S + '/en/*.html')); HT = {f: open(f, encoding='utf-8').read() for f in pag}
go = set(re.findall(r'\^/go/([\w.-]+)', open(S + '/go/.htaccess', encoding='utf-8').read())); sm = open(S + '/sitemap.xml', encoding='utf-8').read()
ids = {f: set(re.findall(r'\b(?:id|name)=["\']([^"\']+)', h)) for f, h in HT.items()}
for f, h in HT.items():
    b = os.path.relpath(f, S); elenchi(testo(h), b)
    for d in re.findall(r'<meta[^>]*(?:description)"[^>]*content="([^"]*)"', h): elenchi(d, b + ' (meta)')
    for j in re.findall(r'<script[^>]*ld\+json[^>]*>(.*?)</script>', h, re.S):
        try: json.loads(j)
        except ValueError as e: err.append(f'{b}: dati strutturati rotti ({e})')
    m = re.search(r'class="lang" href="([^"]+)"', h)
    if m and 'software-' in b and os.path.basename(m.group(1)) != os.path.basename(b): err.append(f'{b}: il pulsante della lingua porta a {m.group(1)}')
    for p, a in re.findall(r'\b(?:href|src)=["\']([^"\'#?]*)(?:\?[^"\'#]*)?(#[^"\']*)?["\']', re.sub(r'<script(?![^>]*src)[^>]*>.*?</script>', '', h, flags=re.S)):
        p = p.replace('https://felicianochiriaco.it/', '/')
        if re.match(r'\w+:|//', p) or '${' in p: continue
        g = re.search(r'(?:^|/)go/([\w.-]+)/?$', p)
        if g:
            if g.group(1) not in go: err.append(f'{b}: redirect inesistente {p}')
            continue
        q = os.path.normpath(S + p if p.startswith('/') else os.path.join(os.path.dirname(f), p)) if p else f
        if os.path.isdir(q): q = os.path.join(q, 'index.html')
        if not os.path.exists(q): err.append(f'{b}: file inesistente {p}')
        elif a and len(a) > 1 and 'software' in b and q in ids and os.path.basename(q).startswith('software') and a[1:] not in ids[q]: err.append(f'{b}: ancora inesistente {p}{a}')
repo = ' '.join(r.get('url', '') for r in CAT['github']['repos'])
for i, s in SLUG.items():
    for l in ('', 'en/'):
        if f'/{l}software-{s}.html</loc>' not in sm: err.append(f'sitemap.xml: manca {l}software-{s}.html')
        if f'{l}software-{s}.html' not in [os.path.relpath(f, S) for f in HT]: err.append(f'manca la pagina {l}software-{s}.html')
    if i != 'touchr' and f'github-{s}' not in repo: err.append(f'Factory, sezione GitHub: manca {NOME[i]}')
    if i != 'touchr' and f'github-{s}' not in go: err.append(f'go/.htaccess: manca github-{s}')
for n in ('catalog.json', 'messages.json', 'news.json'):
    def w(x):
        if isinstance(x, dict): [w(v) for v in x.values()]
        elif isinstance(x, list): [w(v) for v in x]
        elif isinstance(x, str): elenchi(x, 'Factory ' + n)
    if not os.path.exists(os.path.join(A, n)): continue
    j = json.load(open(os.path.join(A, n), encoding='utf-8'))
    if n == 'news.json':  # 16/12: le notizie vecchie sono storia (quella del 13/12 elenca le versioni uscite quel giorno): si controllano solo le ultime
        u = max(x.get('date', '') for x in j['items']); j = [x for x in j['items'] if x.get('date', '') == u]
    w(j)
d = os.path.join(V, '..', '_SOCIAL', 'DIDASCALIE.md')
if os.path.exists(d):
    t = open(d, encoding='utf-8').read(); elenchi(t, 'DIDASCALIE.md')
    for n in NOME.values():
        if not re.search(r'^## .*' + re.escape(n), t, re.M): err.append(f'DIDASCALIE.md: manca la sezione {n}')
err = list(dict.fromkeys(err))
print('\n'.join('NO  ' + e for e in err) or f'TUTTO A POSTO: {len(HT)} pagine, {len(PROD)} software'); sys.exit(bool(err))
