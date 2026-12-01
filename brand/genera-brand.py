# FCP FACTORY · brand kit. Genera gli SVG del marchio e la tavola (brand-board.html) da un'unica definizione.
# uso (da VIXER): python3 -I brand/factory/genera-brand.py  -> brand/factory/*.svg + brand-board.html
# La PNG dell'icona (1024) si ottiene da factory-icon.svg con FCP-FACTORY-app/scripts/brand-png.js
# Il logo e' la sola scritta "FCP": stessa geometria del marchio FCP di VIXER (svg "fcpmark" in app/index.html),
# tre tratti da 44 con il taglio orizzontale, cosi' FCP Factory si riconosce come la "casa" di tutti i software FCP.
import os
D = os.path.dirname(os.path.abspath(__file__))
INK, CREAM, STONE = '#1D1A1B', '#F3EFE8', '#A9A19A'   # famiglia FCP (VIXER)
AMBER, EMBER, NIGHT = '#E8A935', '#C8512E', '#141112'  # Amber = colore FCP; Ember = accento Factory (fornace)

# marchio FCP (da app/index.html, svg.fcpmark): F, C, P a tratto 44 + fessura orizzontale (maschera = trasparente vero)
VB = (-2, -2, 540, 226)
def mark(c, mid='fxm'):
    return (f'<mask id="{mid}" maskUnits="userSpaceOnUse" x="-40" y="-40" width="620" height="300">'
            f'<rect x="-40" y="-40" width="620" height="300" fill="#fff"/><rect x="-40" y="95" width="620" height="11" fill="#000"/></mask>'
            f'<g mask="url(#{mid})" fill="none" stroke="{c}" stroke-width="44">'
            '<path d="M22 200V22H140M22 108H120"/>'
            '<path d="M152.2 42A78 78 0 1 0 152.2 158" transform="translate(168 0)"/>'
            '<path d="M22 200V22H92A43 43 0 0 1 92 108H22" transform="translate(360 0)"/></g>')

GRAD = f'<linearGradient id="fxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{AMBER}"/><stop offset="1" stop-color="{EMBER}"/></linearGradient>'

def svg(w, h, body, vb=None, bg=None):
    v = ' '.join(map(str, vb)) if vb else f'0 0 {w} {h}'
    b = f'<rect x="{vb[0] if vb else 0}" y="{vb[1] if vb else 0}" width="100%" height="100%" fill="{bg}"/>' if bg else ''
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{v}" width="{w}" height="{h}"><defs>{GRAD}</defs>{b}{body}</svg>\n'

def logo(c, bg=None):  # logo con margine (spazio di rispetto = altezza della fessura x 4)
    return svg(640, 326, f'<g transform="translate(52 52)">{mark(c)}</g>', vb=(0, 0, 640, 326), bg=bg)

# icona macOS: griglia Apple (corpo 824 su 1024 a 100,100, angoli 185, fondo trasparente intorno, ombra leggera)
# sotto la scritta: lo "scaffale" dei software FCP (quattro tasselli, il primo acceso)
def icon():
    s, cx = 1.18, 512
    tx, ty = cx - 268 * s, 262
    tiles = ''.join(f'<rect x="{262 + i * 136}" y="672" width="96" height="96" rx="22" fill="{f}"/>'
                    for i, f in enumerate(['url(#fxg)', '#3A3436', '#3A3436', '#3A3436']))
    body = (f'<filter id="fxs" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="10" stdDeviation="14" flood-color="#000" flood-opacity=".35"/></filter>'
            f'<rect x="100" y="100" width="824" height="824" rx="185" fill="{INK}" filter="url(#fxs)"/>'
            f'<rect x="101.5" y="101.5" width="821" height="821" rx="183.5" fill="none" stroke="#fff" stroke-opacity=".06" stroke-width="3"/>'
            f'<g transform="translate({tx:.1f} {ty}) scale({s})">{mark("url(#fxg)")}</g>{tiles}')
    return svg(1024, 1024, body)

files = {
    'factory-logo.svg': logo(AMBER),                       # colore FCP, fondo trasparente
    'factory-logo-dark.svg': logo(AMBER, INK),             # su fondo scuro
    'factory-logo-light.svg': logo(INK, CREAM),            # su fondo chiaro (l'ambra su crema non ha contrasto)
    'factory-logo-mono-light.svg': logo(CREAM),            # monocromatico per fondi scuri
    'factory-logo-mono-dark.svg': logo(INK),               # monocromatico per fondi chiari
    'factory-logo-gradient.svg': logo('url(#fxg)'),        # ambra -> brace, solo per icona e grandi formati
    'factory-icon.svg': icon(),
}
for n, s in files.items():
    open(os.path.join(D, n), 'w', encoding='utf-8').write(s)

# ---------- tavola del brand kit ----------
def u(s, k):  # id unici quando piu' SVG stanno nella stessa pagina
    for i in ('fxg', 'fxm', 'fxs'): s = s.replace(f'id="{i}"', f'id="{i}{k}"').replace(f'url(#{i})', f'url(#{i}{k})')
    return s
def sz(s, w, h): return s.replace('width="640" height="326"', f'width="{w}" height="{h}"').replace('width="1024" height="1024"', f'width="{w}" height="{h}"', 1)
def sw(c, n, r): return f'<div class=s><i style="background:{c}"></i><b>{n}</b><span>{c}</span><em>{r}</em></div>'
html = f'''<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>FCP Factory · brand kit</title>
<style>body{{margin:0;background:{NIGHT};color:{CREAM};font:16px Inter,Helvetica,Arial,sans-serif}}.wrap{{padding:40px;max-width:1500px}}
h1{{font:700 14px Raleway,Helvetica,Arial,sans-serif;letter-spacing:.3em;color:{STONE};margin:0 0 8px}}h2{{font:600 13px Inter,Helvetica,Arial,sans-serif;color:{STONE};margin:28px 0 12px;letter-spacing:.08em}}
.row{{display:flex;flex-wrap:wrap;gap:24px;align-items:center}}.card{{border-radius:14px;overflow:hidden;flex:0 0 auto}}.card svg{{display:block}}
.chk{{background-color:#2a2627;background-image:linear-gradient(45deg,#332e30 25%,transparent 25%,transparent 75%,#332e30 75%),linear-gradient(45deg,#332e30 25%,transparent 25%,transparent 75%,#332e30 75%);background-size:24px 24px;background-position:0 0,12px 12px}}
.s{{display:flex;flex-direction:column;gap:5px;width:150px}}.s i{{display:block;height:80px;border-radius:12px;border:1px solid #3b3536}}.s b{{font-weight:600}}.s span{{color:{STONE};font:13px monospace}}.s em{{color:{STONE};font-size:12px;font-style:normal}}
.t{{background:{INK};border-radius:14px;padding:24px 28px;flex:1;min-width:300px;line-height:1.6}}.t .a{{font:700 13px Raleway,Helvetica,Arial,sans-serif;letter-spacing:.3em;color:{STONE}}}.t .b{{font:600 30px Inter,Helvetica,Arial,sans-serif;margin:4px 0 8px}}.t .c{{color:{STONE}}}
.ui{{background:{INK};border-radius:14px;padding:18px;width:420px}}.ui .p{{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border:1px solid #3b3536;border-radius:10px;margin-top:8px}}
.ui button{{font:600 13px Inter,sans-serif;border:0;border-radius:8px;padding:8px 14px;background:{AMBER};color:{INK}}}.ui .g{{background:transparent;border:1.5px solid {AMBER};color:{AMBER}}}.ui small{{color:{STONE}}}</style>
<div class=wrap><h1>FCP FACTORY — BRAND KIT (PROPOSTA 01/12/2026)</h1>
<h2>LOGO · LA SOLA SCRITTA "FCP" (SU SCURO, SU CHIARO, TRASPARENTE)</h2><div class=row>
<div class=card>{u(sz(files['factory-logo-dark.svg'], 420, 214), 1)}</div><div class=card>{u(sz(files['factory-logo-light.svg'], 420, 214), 2)}</div>
<div class="card chk">{u(sz(files['factory-logo-gradient.svg'], 420, 214), 3)}</div></div>
<h2>MONOCROMATICO · ICONA macOS (GRIGLIA APPLE, FONDO TRASPARENTE)</h2><div class=row>
<div class=card style="background:{INK}">{u(sz(files['factory-logo-mono-light.svg'], 260, 132), 4)}</div>
<div class=card style="background:{CREAM}">{u(sz(files['factory-logo-mono-dark.svg'], 260, 132), 5)}</div>
<div class="card chk" style="padding:10px">{u(sz(files['factory-icon.svg'], 220, 220), 6)}</div>
<div class=card style="background:{CREAM};padding:10px">{u(sz(files['factory-icon.svg'], 128, 128), 7)}</div>
<div class=card style="background:{CREAM};padding:10px">{u(sz(files['factory-icon.svg'], 64, 64), 8)}</div>
<div class=card style="background:{INK};padding:10px">{u(sz(files['factory-icon.svg'], 32, 32), 9)}</div></div>
<h2>PALETTE</h2><div class=row>{sw(AMBER, 'Amber', 'marchio FCP, azioni')}{sw(EMBER, 'Ember', 'accento Factory')}{sw(INK, 'Ink', 'pannelli')}{sw(NIGHT, 'Night', 'fondo finestra')}{sw(CREAM, 'Cream', 'testo')}{sw(STONE, 'Stone', 'testo secondario')}</div>
<h2>TIPOGRAFIA · UI</h2><div class=row><div class=t><div class=a>FELICIANO CHIRIACO PLUGINS</div><div class=b>FCP Factory</div><div class=c>Nome dell'app: "FCP Factory" (Inter 600). Riga di famiglia: Raleway 700 maiuscolo spaziato.<br>Testo: Inter 400/600. Gradiente Amber → Ember a 135°, solo nell'icona e nei grandi formati.<br>Il logo resta la sola scritta FCP: niente "Factory" dentro il marchio.</div></div>
<div class=ui><small>I tuoi software</small><div class=p><div><b>VIXER</b><br><small>2.3.0 · sostenitore</small></div><button>Scarica</button></div><div class=p><div><b>FLUID Standalone</b><br><small>incluso in VIXER</small></div><button class=g>Apri pagina</button></div></div></div></div>'''
open(os.path.join(D, 'brand-board.html'), 'w', encoding='utf-8').write(html)
print('creati:', ', '.join(files), '+ brand-board.html')
