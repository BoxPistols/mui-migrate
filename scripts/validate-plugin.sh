#!/usr/bin/env bash
# claude plugin validate で marketplace.json と plugin.json の両方を検証する。
# リポジトリ直下には marketplace.json があるため、plugin.json 単体は一時ディレクトリに写して検証する。
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
claude plugin validate "$ROOT" --strict
TMP="$(mktemp -d)"
mkdir -p "$TMP/.claude-plugin"
cp "$ROOT/.claude-plugin/plugin.json" "$ROOT/.claude-plugin/icon.png" "$TMP/.claude-plugin/"
# 一覧への提出の検査は README を読むので、これも写す
cp "$ROOT/README.md" "$TMP/"
cp -r "$ROOT/skills" "$ROOT/agents" "$ROOT/hooks" "$TMP/"
claude plugin validate "$TMP" --strict
rm -rf "$TMP"
