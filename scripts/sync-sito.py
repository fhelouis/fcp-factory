# FCP Factory · copia l'interfaccia (app/) nel sito: sito-2.0/factory/. Poi si carica /www/factory/ con FileZilla
# e TUTTE le app FCP Factory la ricaricano al prossimo avvio (aggiornamento in remoto, senza nuove build).
# uso (da VIXER): python3 -I FCP-FACTORY-app/scripts/sync-sito.py
import os, shutil, hashlib
H = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.join(H, '..', 'app'); DST = os.path.join(H, '..', '..', 'sito-2.0', 'factory')
os.makedirs(DST, exist_ok=True)
for f in ('index.html', 'guide.js', 'lang.js', 'factory.js', 'style.css', 'catalog.json', 'news.json', 'messages.json'):
    shutil.copyfile(os.path.join(SRC, f), os.path.join(DST, f)); print(f'{f:14}', hashlib.md5(open(os.path.join(DST, f), 'rb').read()).hexdigest())
# niente cache: ogni avvio vede subito la versione nuova; JSON e testi con il tipo giusto
open(os.path.join(DST, '.htaccess'), 'w').write('''# FCP Factory · interfaccia remota: sempre fresca (le app la ricaricano a ogni avvio)
<IfModule mod_expires.c>
  ExpiresActive Off
</IfModule>
<IfModule mod_headers.c>
  Header set Cache-Control "no-cache, must-revalidate"
</IfModule>
AddType application/json .json
AddDefaultCharset utf-8
''')
shutil.copytree(os.path.join(SRC, 'icons'), os.path.join(DST, 'icons'), dirs_exist_ok=True); print('icons/ ok')
print('.htaccess ok ->', os.path.normpath(DST))
