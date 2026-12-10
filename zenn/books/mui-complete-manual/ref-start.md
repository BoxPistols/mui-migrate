---
title: "入門：概要・インストール・使い方"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Material UI - Overview](https://mui.com/material-ui/getting-started/)
- [Installation](https://mui.com/material-ui/getting-started/installation/)
- [Usage](https://mui.com/material-ui/getting-started/usage/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# Material UIの概要（Material UI - Overview）

Material UIは、GoogleのMaterial Designを実装した、オープンソースのReactのコンポーネントライブラリです。必要なものがそろっていて、そのまま本番で使えます。

:::message
【この本の注釈】このページの要点
- Material UIは、GoogleのMaterial Designを実装したオープンソースのReactのコンポーネントライブラリです
- 対応しているのはMaterial Design 2です
- 作り込まれたコンポーネントに加えて、独自のデザインシステムを作るためのカスタマイズの機能があります
:::

## はじめに（Introduction）

Material UIは、Googleの[Material Design](https://m2.material.io/)を実装した、オープンソースのReactのコンポーネントライブラリです。

そのまま本番で使える作り込まれたコンポーネントを幅広くそろえています。また、カスタマイズの機能も一式そろっていて、このライブラリのコンポーネントの上に独自のデザインシステムを簡単に実装できます。

:::message
Material UIはMaterial Design 2に対応しています。デザインに関わる今後の更新は、[このGitHubのissue](https://github.com/mui/material-ui/issues/29345)で追えます。
:::

## Material UIの利点（Advantages of Material UI）

- 早く出荷できる：2,500人を超えるオープンソースの[コントリビューター](https://github.com/mui/material-ui/graphs/contributors)が、これらのコンポーネントに長い時間を注いできました。同じものを一から作り直すのではなく、中心となる業務のロジックに集中してください。UIはこのライブラリが引き受けます。
- 最初から見た目が整っている：MUIは[Material Design](https://m2.material.io/)を細部まで丁寧に実装し、Material UIのすべてのコンポーネントが形と機能の両面で高い水準を満たすようにしています。ただし、よい選択肢を複数用意するために、必要な所では公式の仕様から離れています。
- カスタマイズしやすい：このライブラリには、わかりやすいカスタマイズの機能がたくさんあります。ストアの[テンプレート](https://mui.com/store/)を見ると、カスタマイズでどこまでできるかがわかります。
- チームをまたいで協力しやすい：Material UIは開発者にとってわかりやすく、バックエンドの開発者や、技術にあまり詳しくないデザイナーでも使い始めやすいので、チームがより効率よく協力できます。[デザインキット](https://mui.com/design-kits/)を使うと作業の流れが整い、デザイナーと開発者の間で一貫性が高まります。
- 何千もの組織が使っている：Material UIは、Reactのエコシステムで最も大きなUIのコミュニティを持っています。React自体とほぼ同じくらい古く、その歴史は2014年までさかのぼります。MUIはこれからも長く続けていきます。この先何年も、コミュニティの支えを当てにできます（たとえば[Stack Overflow](https://trends.stackoverflow.co/?tags=material-ui)）。

## 今すぐ始める（Start now）

次の資料から、今日からMaterial UIを使い始めましょう。

# インストール（Installation）

世界で最も広く使われているReactのUIフレームワーク、Material UIをインストールします。

:::message
【この本の注釈】このページの要点
- 既定の組み合わせでは、`@mui/material`と、スタイルのエンジンのEmotion（`@emotion/react`と`@emotion/styled`）をインストールします
- `react`と`react-dom`はピア依存関係で、React 18以下では`react-is`のバージョンを使っているReactに合わせます
- styled-componentsも使えますが、サーバーで描画するプロジェクトではEmotionが強く推奨されています
- Robotoのフォントと、アイコン（`@mui/icons-material`）は別にインストールします
:::

## 既定のインストール（Default installation）

プロジェクトにMaterial UIを加えるには、次のコマンドのどれか1つを実行します。

```bash:npm
npm install @mui/material @emotion/react @emotion/styled
```

```bash:pnpm
pnpm add @mui/material @emotion/react @emotion/styled
```

```bash:yarn
yarn add @mui/material @emotion/react @emotion/styled
```

### ピア依存関係（Peer dependencies）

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

```bash:npm
npm install react-is@18.3.1
```

```bash:pnpm
pnpm add react-is@18.3.1
```

```bash:yarn
yarn add react-is@18.3.1
```

2. `package.json`にresolutionsかoverridesを設定します。

```json:npm
{
  …
  "overrides": {
    "react-is": "^18.3.1"
  }
}
```

```json:pnpm
{
  …
  "overrides": {
    "react-is": "^18.3.1"
  }
}
```

```json:yarn
{
  …
  "resolutions": {
    "react-is": "^18.3.1"
  }
}
```

#### なぜ必要か（Why is this needed?）

Material UIは`react-is@19`を使っています。このバージョンでは、Reactの要素を見分ける方法が変わりました。

React 18以下では、`react-is`のバージョンが合っていないと、propの型の検査で実行時のエラーが起こることがあります。`react-is`をReactのバージョンに合わせるよう強制すると、このエラーを防げます。

## styled-componentsを使う場合（With styled-components）

Material UIは、既定のスタイルのエンジンとして[Emotion](https://emotion.sh/docs/introduction)を使います。代わりに[styled-components](https://styled-components.com/)を使いたい場合は、次のコマンドのどれか1つを実行します。

```bash:npm
npm install @mui/material @mui/styled-engine-sc styled-components
```

```bash:pnpm
pnpm add @mui/material @mui/styled-engine-sc styled-components
```

```bash:yarn
yarn add @mui/material @mui/styled-engine-sc styled-components
```

次に、[styled-componentsの使い方のガイド](https://mui.com/material-ui/integrations/styled-components/)に従い、`@mui/styled-engine-sc`を使えるようにバンドラーを正しく設定します。

:::message alert
2021年の終わりの時点で、[styled-components](https://github.com/styled-components/styled-components)は、サーバーで描画するMaterial UIのプロジェクトと互換性がありません。これは、`babel-plugin-styled-components`が`@mui`のパッケージの中の`styled()`ユーティリティを扱えないためです。詳しくは[このGitHubのissue](https://github.com/mui/material-ui/issues/29742)を見てください。

SSRのプロジェクトでは、Emotionを使うことを強くおすすめします。
:::

## Robotoのフォント（Roboto font）

Material UIは、既定で[Roboto](https://fonts.google.com/specimen/Roboto)のフォントを使います。Fontsourceを使うか、Google FontsのCDNを使って、プロジェクトに加えてください。

```bash:npm
npm install @fontsource/roboto
```

```bash:pnpm
pnpm add @fontsource/roboto
```

```bash:yarn
yarn add @fontsource/roboto
```

そのあと、アプリの入り口のファイルで次のように読み込めます。

```tsx
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
```

:::message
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

[フォントのIconコンポーネント](https://mui.com/material-ui/icons/#icon-font-icons)や、作り込まれたSVGのMaterial Icons（[アイコンのデモ](https://mui.com/material-ui/icons/)にあるものなど）を使うには、先に[Material Icons](https://fonts.google.com/icons?icon.set=Material+Icons)のフォントをインストールする必要があります。npmか、Google Web FontsのCDNでインストールできます。

```bash:npm
npm install @mui/icons-material
```

```bash:pnpm
pnpm add @mui/icons-material
```

```bash:yarn
yarn add @mui/icons-material
```

:::message
【この本の注釈】補足：原文では、npmでもMaterial Iconsのフォントを入れられるように書かれていますが、上のコマンドで入るのは、SVGのアイコンをReactのコンポーネントにした`@mui/icons-material`です。フォントのIconコンポーネントを使う場合は、下のGoogle Web Fontsの手順でフォントを読み込みます（根拠：公式のIconsのページ）。
:::

### Google Web Fonts

Google Web FontsのCDNを使ってプロジェクトにMaterial Iconsのフォントを入れるには、プロジェクトの`<head />`タグの中に次のコードを加えます。

フォントの`Icon`コンポーネントを使うには、先に[Material Icons](https://fonts.google.com/icons?icon.set=Material+Icons)のフォントを加える必要があります。やり方は[こちらの説明](https://mui.com/material-ui/icons/#icon-font-icons)にあります。たとえば、Google Web Fontsを使う場合は次のとおりです。

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/icon?family=Material+Icons"
/>
```

## CDN

フロントエンドの仕組みをほとんど用意せずに、CDNからインストールしてすぐにMaterial UIを使い始められます。手早く試作するときに向いています。

始めるには[このCDNのサンプル](https://github.com/mui/material-ui/tree/v9.x/examples/material-ui-via-cdn)に従ってください。

:::message alert
本番でこの方法を使うことはおすすめしません。実際に使うコンポーネントにかかわらず、利用者の側でライブラリ全体をダウンロードする必要があり、性能と通信量に悪い影響が出ます。
:::

# 使い方（Usage）

Material UIのコンポーネントを使う基本を説明します。

:::message
【この本の注釈】このページの要点
- インストールしたあとは、どのコンポーネントも読み込んですぐに使えます
- コンポーネントは単独で動くので、グローバルなスタイルは必須ではありません
- 使いやすさのために、レスポンシブのviewportのメタタグと`CssBaseline`を入れることを勧めています
- 既定のフォントはRobotoです
:::

## すぐに始める（Quickstart）

[インストール](#%E3%82%A4%E3%83%B3%E3%82%B9%E3%83%88%E3%83%BC%E3%83%AB%EF%BC%88installation%EF%BC%89)したあとは、Material UIのどのコンポーネントでも読み込んで試せます。たとえば、[Button](https://mui.com/material-ui/react-button/)の`variant`を`outlined`に変えて、スタイルがどう変わるかを確かめてみてください。

デモ「ButtonUsage」（[公式サイトで動きを見る](https://mui.com/material-ui/getting-started/usage/#quickstart)）

```html-embed
<div class="mui-demo"><span class="x0" role="button" style="text-align: center;">Hello world</span></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Button variant="contained">Hello world</Button>
```

:::details ButtonUsage.tsx（コードの全体、5行）
```tsx:ButtonUsage.tsx
import Button from '@mui/material/Button';

export default function ButtonUsage() {
  return <Button variant="contained">Hello world</Button>;
}
```
:::

## グローバルな設定（Globals）

Material UIのコンポーネントは単独で動くように作られているので、グローバルなスコープのスタイルは必要ありません。利用者と開発者の使いやすさのために、次のグローバルな設定をアプリに足すことを勧めます。

### レスポンシブのメタタグ（Responsive meta tag）

Material UIは「モバイルファースト」のコンポーネントのライブラリです。まずモバイル端末向けにコードを書き、必要に応じてCSSのメディアクエリでコンポーネントを大きな画面に合わせます。

すべての端末で正しくレンダーされ、タッチで拡大できるように、レスポンシブのviewportのメタタグを`<head>`要素に足してください。

```html
<meta name="viewport" content="initial-scale=1, width=device-width" />
```

### CssBaseline

Material UIには、任意で使える[CssBaseline](https://mui.com/material-ui/react-css-baseline/)コンポーネントがあります。これは、ブラウザや端末の間のいくつかの違いを直し、[normalize.css](https://github.com/necolas/normalize.css/)のようなほかのグローバルなスタイルシートよりもMaterial UIに合ったリセットを行います。

### 既定のフォント（Default font）

Material UIは、既定でRobotoのフォントを使います。詳しくは[インストールのRobotoのフォントの節](#roboto%E3%81%AE%E3%83%95%E3%82%A9%E3%83%B3%E3%83%88%EF%BC%88roboto-font%EF%BC%89)を見てください。
