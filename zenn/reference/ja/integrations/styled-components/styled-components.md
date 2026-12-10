---
title: "styled-componentsを使う（Using styled-components）"
original: "Using styled-components"
---

# styled-componentsを使う（Using styled-components）

<p class="description">Material UIで、Emotionの代わりにstyled-componentsを使う方法を説明します。</p>

:::error
2021年の後半の時点で、[styled-components](https://github.com/styled-components/styled-components)は、サーバーでレンダーするMaterial UIのプロジェクトとは「互換性がありません」。`babel-plugin-styled-components`が、`@mui`のパッケージの中にある`styled()`ユーティリティを扱えないためです。詳しくは[このGitHubのissue](https://github.com/mui/material-ui/issues/29742)を参照してください。

SSRのプロジェクトでは、Emotionを使うことを強く勧めます。
:::

:::annot
このページの要点
- Material UIは既定で、Emotionを使ってCSSのスタイルを作ります
- `@mui/styled-engine`を`@mui/styled-engine-sc`に差し替えると、styled-componentsを使えます
- 差し替えは、yarnならpackage resolution、npmならバンドラーのエイリアスで行い、TypeScriptでは`tsconfig.json`の`paths`も直します
- サーバーでレンダーするプロジェクトではstyled-componentsは使えないため、Emotionを使います
:::

既定では、Material UIは[Emotion](https://github.com/emotion-js/emotion)を使ってCSSのスタイルを作ります。すべてのコンポーネントは、`styled()`のAPIを使ってCSSをページに入れています。このAPIは広く使われている複数のスタイルのライブラリが備えているので、Material UIではそれらを切り替えて使えます。

選んだスタイルの仕組みをMaterial UIと互換にするために、包むためのパッケージを2つ用意しています。

- `@mui/styled-engine`：Emotionの[`styled()`](https://emotion.sh/docs/styled)のAPIを薄く包んだもので、`<GlobalStyles />`コンポーネント、`css`と`keyframe`のヘルパーなど、必要なユーティリティを含みます。これが既定なので、インストールする必要はありません。
- `@mui/styled-engine-sc`：同じように包んだものですが、styled-componentsに合わせて作られています。Material UIでstyled-componentsを使うには、このパッケージをインストールして組み込む必要があります。

:::annot
補足：MUI v9.6.0の`@mui/styled-engine`が書き出しているヘルパーの名前は`keyframes`です（根拠：MUI v9.6.0の型`@mui/styled-engine/index.d.ts`）。
:::

この2つのパッケージは同じインターフェースを実装しているので、入れ替えて使えます。

## バンドラーの設定（Bundler configuration）

既定では、`@mui/material`は`@mui/styled-engine`に依存しています。styled-componentsを使うには、これを`@mui/styled-engine-sc`に置き換えるようにバンドラーを設定する必要があります。

:::annot
補足：インストールのコマンド（`@mui/material`、`@mui/styled-engine-sc`、`styled-components`を入れるもの）は、公式のInstallationのページに載っています（根拠：公式のInstallationのページ）。
:::

### yarnの場合（With yarn）

yarnを使っている場合は、package resolutionで設定できます。

<!-- #npm-tag-reference -->

```diff title="package.json"
 {
   "dependencies": {
-    "@mui/styled-engine": "latest"
+    "@mui/styled-engine": "npm:@mui/styled-engine-sc@latest"
   },
+  "resolutions": {
+    "@mui/styled-engine": "npm:@mui/styled-engine-sc@latest"
+  },
 }
```

### npmの場合（With npm）

npmではpackage resolutionが使えないので、バンドラーの設定を変えてこのエイリアスを足す必要があります。次の例は、webpackでの設定の仕方です。

```diff title="webpack.config.js"
 module.exports = {
   //...
+  resolve: {
+    alias: {
+      '@mui/styled-engine': '@mui/styled-engine-sc'
+    },
+  },
 };
```

TypeScriptでは、次のように`tsconfig.json`も変える必要があります。

```diff title="tsconfig.json"
 {
   "compilerOptions": {
+    "paths": {
+      "@mui/styled-engine": ["./node_modules/@mui/styled-engine-sc"]
+    }
   },
 }
```

### Next.js

```diff title="next.config.js"
+const withTM = require('next-transpile-modules')([
+  '@mui/material',
+  '@mui/system',
+  '@mui/icons-material', // If @mui/icons-material is being used
+]);

+module.exports = withTM({
 webpack: (config) => {
   config.resolve.alias = {
     ...config.resolve.alias,
+    '@mui/styled-engine': '@mui/styled-engine-sc',
    };
    return config;
  }
+});
```

:::info
バージョンの互換性：`@mui/styled-engine-sc`は、Material UIのパッケージと同じメジャーバージョンを使ってください。たとえば、`@mui/material@9.x`には`@mui/styled-engine-sc@9.x`を使います。

インストールする`styled-components`のバージョンは、`@mui/styled-engine-sc`のpeer dependencyを満たしていれば十分です。Material UI v7とv9では、`styled-components@^6.0.0`です。
:::
