---
title: "インストール（Installation）"
original: "Installation"
---

# インストール（Installation）

<p class="description">世界で最も広く使われているReactのUIフレームワーク、Material UIをインストールします。</p>

:::annot
このページの要点
- 既定の組み合わせでは、`@mui/material`と、スタイルのエンジンのEmotion（`@emotion/react`と`@emotion/styled`）をインストールします
- `react`と`react-dom`はピア依存関係で、React 18以下では`react-is`のバージョンを使っているReactに合わせます
- styled-componentsも使えますが、サーバーで描画するプロジェクトではEmotionが強く推奨されています
- Robotoのフォントと、アイコン（`@mui/icons-material`）は別にインストールします
:::

## 既定のインストール（Default installation）

プロジェクトにMaterial UIを加えるには、次のコマンドのどれか1つを実行します。

<!-- #npm-tag-reference -->

<codeblock storageKey="package-manager">

```bash npm
npm install @mui/material @emotion/react @emotion/styled
```

```bash pnpm
pnpm add @mui/material @emotion/react @emotion/styled
```

```bash yarn
yarn add @mui/material @emotion/react @emotion/styled
```

</codeblock>

### ピア依存関係（Peer dependencies）

<!-- #react-peer-version -->

[react](https://www.npmjs.com/package/react)と[react-dom](https://www.npmjs.com/package/react-dom)はピア依存関係です。つまり、Material UIをインストールする前に、これらがインストールされていることを確かめる必要があります。

```json
"peerDependencies": {
  "react": "^17.0.0 || ^18.0.0 || ^19.0.0",
  "react-dom": "^17.0.0 || ^18.0.0 || ^19.0.0"
},
```

### React 18以下（React 18 and below）

React 18以下を使っている場合は、`react-is`パッケージのバージョンを、使っている`react`と同じバージョンに固定（resolution）する必要があります。

たとえば`react@18.3.1`を使っている場合は、次の手順を行います。

1. `react-is@18.3.1`をインストールします。

<codeblock storageKey="package-manager">

```bash npm
npm install react-is@18.3.1
```

```bash pnpm
pnpm add react-is@18.3.1
```

```bash yarn
yarn add react-is@18.3.1
```

</codeblock>

2. `package.json`にresolutionsかoverridesを設定します。

<codeblock storageKey="package-manager">

```json npm
{
  …
  "overrides": {
    "react-is": "^18.3.1"
  }
}
```

```json pnpm
{
  …
  "overrides": {
    "react-is": "^18.3.1"
  }
}
```

```json yarn
{
  …
  "resolutions": {
    "react-is": "^18.3.1"
  }
}
```

</codeblock>

#### なぜ必要か（Why is this needed?）

Material UIは`react-is@19`を使っています。このバージョンでは、Reactの要素を見分ける方法が変わりました。

React 18以下では、`react-is`のバージョンが合っていないと、propの型の検査で実行時のエラーが起こることがあります。`react-is`をReactのバージョンに合わせるよう強制すると、このエラーを防げます。

## styled-componentsを使う場合（With styled-components）

Material UIは、既定のスタイルのエンジンとして[Emotion](https://emotion.sh/docs/introduction)を使います。代わりに[styled-components](https://styled-components.com/)を使いたい場合は、次のコマンドのどれか1つを実行します。

<codeblock storageKey="package-manager">

```bash npm
npm install @mui/material @mui/styled-engine-sc styled-components
```

```bash pnpm
pnpm add @mui/material @mui/styled-engine-sc styled-components
```

```bash yarn
yarn add @mui/material @mui/styled-engine-sc styled-components
```

</codeblock>

次に、[styled-componentsの使い方のガイド](/material-ui/integrations/styled-components/)に従い、`@mui/styled-engine-sc`を使えるようにバンドラーを正しく設定します。

:::error
2021年の終わりの時点で、[styled-components](https://github.com/styled-components/styled-components)は、サーバーで描画するMaterial UIのプロジェクトと互換性がありません。これは、`babel-plugin-styled-components`が`@mui`のパッケージの中の`styled()`ユーティリティを扱えないためです。詳しくは[このGitHubのissue](https://github.com/mui/material-ui/issues/29742)を見てください。

SSRのプロジェクトでは、Emotionを使うことを強くおすすめします。
:::

## Robotoのフォント（Roboto font）

Material UIは、既定で[Roboto](https://fonts.google.com/specimen/Roboto)のフォントを使います。Fontsourceを使うか、Google FontsのCDNを使って、プロジェクトに加えてください。

<codeblock storageKey="package-manager">

```bash npm
npm install @fontsource/roboto
```

```bash pnpm
pnpm add @fontsource/roboto
```

```bash yarn
yarn add @fontsource/roboto
```

</codeblock>

そのあと、アプリの入り口のファイルで次のように読み込めます。

```tsx
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
```

:::info
Fontsourceでは、読み込むサブセット、ウェイト、スタイルを指定できます。Material UIの既定のタイポグラフィの設定が使うのは、300、400、500、700のウェイトだけです。
:::

### Google Web Fonts

Google Web FontsのCDNからRobotoを入れるには、プロジェクトの`<head />`タグの中に次のコードを加えます。

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap"
/>
```

## アイコン（Icons）

[フォントのIconコンポーネント](/material-ui/icons/#icon-font-icons)や、作り込まれたSVGのMaterial Icons（[アイコンのデモ](/material-ui/icons/)にあるものなど）を使うには、先に[Material Icons](https://fonts.google.com/icons?icon.set=Material+Icons)のフォントをインストールする必要があります。npmか、Google Web FontsのCDNでインストールできます。

<codeblock storageKey="package-manager">

```bash npm
npm install @mui/icons-material
```

```bash pnpm
pnpm add @mui/icons-material
```

```bash yarn
yarn add @mui/icons-material
```

</codeblock>

:::annot
補足：原文では、npmでもMaterial Iconsのフォントを入れられるように書かれていますが、上のコマンドで入るのは、SVGのアイコンをReactのコンポーネントにした`@mui/icons-material`です。フォントのIconコンポーネントを使う場合は、下のGoogle Web Fontsの手順でフォントを読み込みます（根拠：公式のIconsのページ）。
:::

### Google Web Fonts

Google Web FontsのCDNを使ってプロジェクトにMaterial Iconsのフォントを入れるには、プロジェクトの`<head />`タグの中に次のコードを加えます。

フォントの`Icon`コンポーネントを使うには、先に[Material Icons](https://fonts.google.com/icons?icon.set=Material+Icons)のフォントを加える必要があります。やり方は[こちらの説明](/material-ui/icons/#icon-font-icons)にあります。たとえば、Google Web Fontsを使う場合は次のとおりです。

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/icon?family=Material+Icons"
/>
```

## CDN

フロントエンドの仕組みをほとんど用意せずに、CDNからインストールしてすぐにMaterial UIを使い始められます。手早く試作するときに向いています。

<!-- #target-branch-reference -->

始めるには[このCDNのサンプル](https://github.com/mui/material-ui/tree/v9.x/examples/material-ui-via-cdn)に従ってください。

:::error
本番でこの方法を使うことはおすすめしません。実際に使うコンポーネントにかかわらず、利用者の側でライブラリ全体をダウンロードする必要があり、性能と通信量に悪い影響が出ます。
:::
