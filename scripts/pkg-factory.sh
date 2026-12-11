#!/bin/bash
# 03/12 (Feliciano: "in tutti i dmg exe ecc ci deve stare un readme e anche l'installer di fcp factory"): componenti .pkg di
# FCP Factory per gli installer .pkg degli altri software (VIRTUAL DAC, PRECISION). Crea in <cartella> factory-arm64.pkg
# (dist/mac-arm64) e factory-x64.pkg (dist/mac): nel distribution.xml sono due choice nascoste e solo quella del Mac
# giusto e' selezionata (FACTORY_DIST_* qui sotto). Se una build di FCP Factory manca si ferma.
# uso (da build-pkg.sh):  source ".../FCP-FACTORY-app/scripts/pkg-factory.sh" "$B" [arm64|x64]   ->  $FACTORY_DIST_SCRIPT, _OUTLINE, _CHOICES
# 04/12: con il secondo argomento include solo la FCP Factory di quell'architettura (pkg separati Apple Silicon / Intel, meta' peso)
set -euo pipefail
_FB="$1"; _FONLY="${2:-}"; _FD="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/dist"
_FV=$(/usr/bin/python3 -I -c 'import json,sys; print(json.load(open(sys.argv[1]))["version"])' "$_FD/../package.json")
for _a in arm64:mac-arm64 x64:mac; do
  _k=${_a%%:*}; if [ -n "$_FONLY" ] && [ "$_k" != "$_FONLY" ]; then continue; fi; _src="$_FD/${_a#*:}/FCP Factory.app"
  [ -d "$_src" ] || { echo "manca $_src: costruire prima FCP Factory per Mac ($_k)"; exit 1; }
  rm -rf "$_FB/factory-$_k"; mkdir -p "$_FB/factory-$_k/Applications"; cp -R "$_src" "$_FB/factory-$_k/Applications/"
  pkgbuild --analyze --root "$_FB/factory-$_k" "$_FB/factory-$_k.plist" >/dev/null
  /usr/bin/python3 -I -c 'import plistlib,sys
p=sys.argv[1]; d=plistlib.load(open(p,"rb"))
for c in d: c["BundleIsRelocatable"]=False; c["BundleOverwriteAction"]="upgrade"
plistlib.dump(d,open(p,"wb"))' "$_FB/factory-$_k.plist"
  pkgbuild --root "$_FB/factory-$_k" --component-plist "$_FB/factory-$_k.plist" --identifier "it.felicianochiriaco.fcpfactory.$_k.pkg" \
    --version "$_FV" --install-location / "$_FB/factory-$_k.pkg" >/dev/null
  rm -rf "$_FB/factory-$_k" "$_FB/factory-$_k.plist"; echo "FCP Factory $_FV ($_k) inclusa"
done
FACTORY_DIST_SCRIPT='<script>function fcpArm(){ return system.sysctl("hw.optional.arm64") == 1; }</script>'
FACTORY_DIST_OUTLINE='<line choice="factory_arm64"/><line choice="factory_x64"/>'
FACTORY_DIST_CHOICES="<choice id=\"factory_arm64\" title=\"FCP Factory\" visible=\"false\" selected=\"fcpArm()\"><pkg-ref id=\"it.felicianochiriaco.fcpfactory.arm64.pkg\"/></choice>
  <choice id=\"factory_x64\" title=\"FCP Factory\" visible=\"false\" selected=\"!fcpArm()\"><pkg-ref id=\"it.felicianochiriaco.fcpfactory.x64.pkg\"/></choice>
  <pkg-ref id=\"it.felicianochiriaco.fcpfactory.arm64.pkg\" version=\"$_FV\" onConclusion=\"none\">factory-arm64.pkg</pkg-ref>
  <pkg-ref id=\"it.felicianochiriaco.fcpfactory.x64.pkg\" version=\"$_FV\" onConclusion=\"none\">factory-x64.pkg</pkg-ref>"
if [ -n "$_FONLY" ]; then
  FACTORY_DIST_SCRIPT=''
  FACTORY_DIST_OUTLINE="<line choice=\"factory_$_FONLY\"/>"
  FACTORY_DIST_CHOICES="<choice id=\"factory_$_FONLY\" title=\"FCP Factory\" visible=\"false\"><pkg-ref id=\"it.felicianochiriaco.fcpfactory.$_FONLY.pkg\"/></choice>
  <pkg-ref id=\"it.felicianochiriaco.fcpfactory.$_FONLY.pkg\" version=\"$_FV\" onConclusion=\"none\">factory-$_FONLY.pkg</pkg-ref>"
fi
