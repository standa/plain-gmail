#!/usr/bin/env bash
# Builds the ZIP to upload to the Chrome Web Store: only the files the extension runs.
set -euo pipefail
cd "$(dirname "$0")/.."

version=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' manifest.json)
out="dist/plain-gmail-${version}.zip"

mkdir -p dist
rm -f "$out"
zip -q -X "$out" manifest.json content.css content.js LICENSE icons/icon-*.png
echo "$out"
