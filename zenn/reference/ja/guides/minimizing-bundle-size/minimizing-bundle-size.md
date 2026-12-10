---
title: "バンドルサイズを小さくする（Minimizing bundle size）"
original: "Minimizing bundle size"
---

# バンドルサイズを小さくする（Minimizing bundle size）

<p class="description">コストの高いimportの書き方を避けて、バンドルサイズを減らし、開発時の性能を上げる方法を説明します。</p>

:::annot
このページの要点
- 本番のビルドでは使っていないコードはツリーシェイキングで除かれるので、問題になるのは開発時の起動と再ビルドの遅さです
- `@mui/material`や`@mui/icons-material`からまとめてimportせず、`@mui/material/Button`のようにパスでimportします
- 既存のコードは`path-imports`のcodemodで書き換えられ、ESLintの`no-restricted-imports`とVS Codeの設定で再発を防げます
- Next.js 13.5以降では`optimizePackageImports`で自動的に最適化されます
:::

## バンドルサイズは大事です（Bundle size matters）

Material UIのメンテナーは、バンドルサイズを非常に重く見ています。コミットのたびに、すべてのパッケージと、パッケージの重要な部分について、サイズのスナップショットを取っています。[dangerJS](https://danger.systems/js/)と組み合わせて、プルリクエストごとに[バンドルサイズの変化の詳細](https://github.com/mui/material-ui/pull/14638#issuecomment-466658459)を確かめられるようにしています。

## バレルからのimportを避ける（Avoid barrel imports）

今のバンドラーは、本番のビルドで使っていないコードをすでにツリーシェイキングで除くので、最上位からimportしても本番のことを心配する必要はありません。性能が本当に問題になるのは開発時です。`@mui/material`や`@mui/icons-material`のような「バレルからのimport」（barrel imports）は、起動と再ビルドの時間を大きく遅くすることがあります。

```js
// ✅ Preferred
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
```

次のように書く代わりに、上のように書きます。

```js
// ❌ Slower in dev
import { Button, TextField } from '@mui/material';
```

これは`@mui/icons-material`を使う場合に特に当てはまります。名前付きのimportは、パスによる既定のimportより最大で6倍遅くなることがあります。

```js
// 🐌 Slower in dev
import { Delete } from '@mui/icons-material';

// 🚀 Faster in dev
import Delete from '@mui/icons-material/Delete';
```

この書き方なら、パッケージの不要な部分を読み込まずに済み、特別な設定もいりません。私たちの公式の例とデモでも、すべてこの書き方を既定にしています。

コードにすでにバレルからのimportがある場合は、次の`path-imports`の[codemod](https://github.com/mui/material-ui/tree/HEAD/packages/mui-codemod/README.md#path-imports)を使ってコードを移行してください。

```bash
npx @mui/codemod@latest v5.0.0/path-imports <path>
```

## ESLintでよい書き方を徹底する（Enforce best practices with ESLint）

うっかり深いimportをしてしまうのを防ぐには、ESLintの設定で`no-restricted-imports`ルールを使えます。

```json
// .eslintrc
{
  "rules": {
    "no-restricted-imports": [
      "error",
      {
        "patterns": [{ "regex": "^@mui/[^/]+$" }]
      }
    ]
  }
}
```

## VS Codeがバレルのファイルから自動でimportしないようにする（Avoid VS Code auto-importing from barrel files）

VS Codeが`@mui/material`から自動でimportしないようにするには、VS Codeのプロジェクトの設定で`typescript.autoImportSpecifierExcludeRegexes`を使えます。

```json
// .vscode/settings.json
{
  "typescript.preferences.autoImportSpecifierExcludeRegexes": ["^@mui/[^/]+$"]
}
```

## Next.js 13.5以降を使っていますか？（Using Next.js 13.5 or later?）

Next.js 13.5以降を使っているなら、何もしなくても大丈夫です。これらのバージョンには、`optimizePackageImports`のオプションによるimportの自動の最適化が入っています。そのため、importを最適化するための手作業の設定やBabelのプラグインはいりません。

## Parcelを使う場合（Using parcel）

Parcelは、既定ではpackage.jsonの`"exports"`を解決しません。そのため、常にこのライブラリのCommonJSのバージョンが解決されます。ESMのバージョンを最適に使えるようにするには、[`packageExports`のオプションを有効に](https://parceljs.org/features/dependency-resolution/#enabling-package-exports)してください。

```json
// ./package.json
{
  "@parcel/resolver-default": {
    "packageExports": true
  }
}
```
