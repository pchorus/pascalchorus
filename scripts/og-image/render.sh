#!/usr/bin/env bash
# Rendert das Vorschaubild für geteilte Links (Open Graph) aus og-image.html nach public/og-image.jpg.
# Voraussetzungen: macOS mit Google Chrome (Headless-Screenshot) und sips (JPEG-Umwandlung).
# Aufruf: scripts/og-image/render.sh
set -euo pipefail

dir="$(cd "$(dirname "$0")" && pwd)"
root="$(cd "$dir/../.." && pwd)"
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

"$chrome" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --virtual-time-budget=3000 \
  --screenshot="$tmp/og-image.png" "file://$dir/og-image.html" >/dev/null 2>&1

sips -s format jpeg -s formatOptions 85 "$tmp/og-image.png" --out "$root/public/og-image.jpg" >/dev/null
echo "public/og-image.jpg aktualisiert"
