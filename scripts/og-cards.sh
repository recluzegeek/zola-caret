#!/bin/sh
# Screenshot every social card in <public>/og-cards.html to <public>/og/<path>.png.
# usage: scripts/og-cards.sh [public-dir]
# Run after `zola build`. Needs Chromium or Chrome; set CHROME to pick the binary.
# ponytail: one browser launch per card (~0.5 s each); batch through one
# browser session if a site ever has hundreds of posts.
set -eu
dir=$(cd "${1:-public}" && pwd)
chrome=${CHROME:-$(command -v chromium || command -v chromium-browser || command -v google-chrome || command -v google-chrome-stable || true)}
[ -n "$chrome" ] || { echo "og-cards: no Chromium/Chrome found; set CHROME" >&2; exit 1; }
[ -f "$dir/og-cards.html" ] || { echo "og-cards: $dir/og-cards.html missing; add it to feed_filenames" >&2; exit 1; }

grep -o 'data-og="[^"]*"' "$dir/og-cards.html" | cut -d'"' -f2 | while read -r out; do
  mkdir -p "$dir/$(dirname "$out")"
  "$chrome" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
    --window-size=1200,630 --virtual-time-budget=3000 \
    --screenshot="$dir/$out" "file://$dir/og-cards.html#$out" >/dev/null 2>&1
  [ -s "$dir/$out" ] || { echo "og-cards: failed to render $out" >&2; exit 1; }
  echo "$out"
done
