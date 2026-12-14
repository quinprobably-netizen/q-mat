#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
node build.mjs
node test/package.mjs
node test/render.mjs
# Create a fresh archive so removed pages never survive an incremental update.
temp=$(mktemp -d)
trap 'rm -f "$temp/night-shift.zip"; rmdir "$temp"' EXIT
(cd dist && zip -Xq "$temp/night-shift.zip" ./*.html)
zip -T "$temp/night-shift.zip"
mv "$temp/night-shift.zip" night-shift.zip
