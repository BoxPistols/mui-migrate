#!/usr/bin/env bash
# claude plugin validate で marketplace.json と plugin.json の両方を検証する。
# リポジトリ直下には marketplace.json があるため、plugin.json 単体は一時ディレクトリに写して検証する。
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
claude plugin validate "$ROOT" --strict
# プラグインの中身は、配布と同じくscripts/build-plugin.mjsで書き出したものを検証する
TMP="$(mktemp -d)"
node "$ROOT/scripts/build-plugin.mjs" "$TMP/plugin" >/dev/null
claude plugin validate "$TMP/plugin" --strict
rm -rf "$TMP"
