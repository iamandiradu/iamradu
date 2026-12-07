#!/bin/sh
# Render cover.html to a 2x PNG (3168 x 792) for the LinkedIn profile banner.
set -e
cd "$(dirname "$0")"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --hide-scrollbars \
  --allow-file-access-from-files \
  --window-size=1584,396 --force-device-scale-factor=2 \
  --virtual-time-budget=3000 \
  --screenshot="$PWD/linkedin-cover.png" \
  "file://$PWD/cover.html"
