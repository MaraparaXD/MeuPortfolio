#!/usr/bin/env sh
# Gera public/og-image.png (1200x630) a partir de og-image.html com o Chrome headless.
# Uso, na raiz do projeto: sh scripts/og/render.sh [caminho-do-chrome]
set -e
CHROME="${1:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
  --force-device-scale-factor=1 --window-size=1200,630 --virtual-time-budget=3000 \
  --screenshot="$(pwd)/public/og-image.png" "file:///$(pwd -W 2>/dev/null || pwd)/scripts/og/og-image.html"
