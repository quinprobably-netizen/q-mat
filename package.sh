#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
node build.mjs
node test/package.mjs
node test/render.mjs
if [[ -n ${CHROMIUM:-} ]]; then
  node test/browser.mjs
else
  echo "Skipped the browser tests. Set CHROMIUM to a Chromium binary to run them."
fi
# A web server has to be able to read what comes out of the archive.
chmod 644 dist/*.html
# Create a fresh archive so removed pages never survive an incremental update.
temp=$(mktemp -d)
trap 'rm -f "$temp/night-shift.zip"; rmdir "$temp"' EXIT
(cd dist && zip -Xq "$temp/night-shift.zip" ./*.html)
zip -T "$temp/night-shift.zip"
mv "$temp/night-shift.zip" night-shift.zip
