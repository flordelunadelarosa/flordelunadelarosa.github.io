#!/bin/sh
# Cambia el dominio público en todo el sitio (canonical, Open Graph, JSON-LD, sitemap, robots y data.js).
# Uso:  sh scripts/set-domain.sh https://flordelunadelarosa.es
set -e
SITE_URL="https://flordelunadelarosa.netlify.app"   # Dominio actual configurado en los archivos
NEW="${1%/}"
case "$NEW" in https://*) ;; *) echo "Indica la nueva URL completa, p. ej.: sh scripts/set-domain.sh https://flordelunadelarosa.es"; exit 1;; esac
cd "$(dirname "$0")/.."
for f in index.html sitemap.xml robots.txt assets/js/data.js scripts/set-domain.sh; do
  sed -i.bak "s#$SITE_URL#$NEW#g" "$f" && rm -f "$f.bak"
done
echo "Dominio cambiado: $SITE_URL -> $NEW"
grep -rn "$NEW" index.html sitemap.xml robots.txt assets/js/data.js | wc -l | xargs echo "Referencias actualizadas:"
