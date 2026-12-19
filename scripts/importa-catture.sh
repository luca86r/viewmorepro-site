#!/bin/sh
# Copia le catture dell'app (../viewmorepro/build/site/<lingua>) nel sito, con i nomi dell'inglese.
# Uso: sh scripts/importa-catture.sh es de fr …
# Il telefono scende a 800 px di larghezza, quanto basta; morse-hello resta intera, perché una pagina la ingrandisce.
cd "$(dirname "$0")/.." || exit 1
for l in "$@"; do
  mkdir -p "src/catture/$l"
  for f in src/catture/en/*.png; do
    n=$(basename "$f"); from="../viewmorepro/build/site/$l/$n"
    [ -f "$from" ] || { echo "manca $l/$n"; exit 1; }
    case $n in
      watch-*|morse-hello.png) cp "$from" "src/catture/$l/$n" ;;
      *) sips --resampleWidth 800 "$from" --out "src/catture/$l/$n" >/dev/null ;;
    esac
  done
done
