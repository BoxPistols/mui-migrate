---
title: "部品：一覧とLab"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Material UI components](https://mui.com/material-ui/all-components/)
- [About the lab](https://mui.com/material-ui/about-the-lab/)
:::

# Material UIのコンポーネント（Material UI components）

現時点で使えるMaterial UIのすべてのコンポーネントです。

Material UIは、Material Designのガイドラインを手本にして、開発者が優れたユーザーインターフェースを作るための部品を提供することを目指しています。ガイドラインには、実用的な範囲で従うように努めています。このライブラリは、すべてのコンポーネントや機能の仕様を厳密に実装しているとは限りません。公式のガイドラインが不完全だったり矛盾したりしている箇所では、メンテナーが良識とWeb開発の最新の標準に基づいて判断しています。

:::message
【この本の注釈】このページの要点
- Material UIのコンポーネントを、入力・データの表示・フィードバック・サーフェス・ナビゲーション・レイアウト・Lab・ユーティリティの8つの区分で一覧にしたページです
- Material Designのガイドラインを手本にしていますが、すべての仕様を厳密に実装しているわけではありません
- ガイドラインが不完全な箇所や矛盾する箇所は、メンテナーがWeb開発の標準に基づいて判断しています
:::

## 入力（Inputs）

## データの表示（Data display）

## フィードバック（Feedback）

## サーフェス（Surface）

## ナビゲーション（Navigation）

## レイアウト（Layout）

## Lab

## ユーティリティ（Utils）

# labについて（About the lab）

このパッケージには、まだcoreへ移す準備ができていない、育成中のコンポーネントを置いています。

:::message
【この本の注釈】このページの要点
- labとcoreの主な違いはバージョンの付け方で、labは必要なときに破壊的変更をリリースできます
- coreへ移すかは、使われているか、コードの品質（型定義とテスト）、メジャーリリースへの更新を促せるか、破壊的変更の見込みが小さいかで判断します
- labは`@mui/lab`と`@mui/material`を一緒にインストールして使います
- TypeScriptでテーマからlabのコンポーネントを上書きするには、`@mui/lab/themeAugmentation`の型を読み込みます
:::

labとcoreの主な違いは、コンポーネントのバージョンの付け方です。labを別のパッケージにしておくと、必要なときに破壊的変更をリリースできます。一方、coreのパッケージは[変化のゆるやかな方針](https://mui.com/material-ui/getting-started/versions/#release-frequency)に従います。

開発者がコンポーネントを使って試し、問題を報告するにつれて、メンテナーはコンポーネントの足りない点を知ります。足りない機能、アクセシビリティの問題、バグ、APIの設計などです。コンポーネントが古く、多く使われているほど、新しい問題が見つかり、そのために破壊的変更を入れる必要が出る見込みは小さくなります。

コンポーネントをcoreへ移す準備ができているかは、次の基準で判断します。

- 「使われている」必要があります。各コンポーネントの使われ方を評価するために、ドキュメントでGoogle Analyticsを（ほかの指標とともに）使っています。使われることの少ないlabのコンポーネントは、まだ十分に動いていないか、求められることが少ないかのどちらかです。
- coreのコンポーネントと同じ「コードの品質」を満たす必要があります。coreに入るのに完璧である必要はありませんが、開発者が頼れるほど信頼できるコンポーネントであるべきです。
  - 各コンポーネントには「型定義」が必要です。いまのところ、labのコンポーネントに型は必須ではありませんが、coreへ移すには型が必要です。
  - 十分な「テストのカバレッジ」が必要です。labのコンポーネントの中には、いまは網羅的なテストが無いものがあります。
- 利用者に最新のメジャーリリースへの更新を促す「動機」として使えるか。コミュニティが分かれていないほどよいからです。
- 短期から中期のうちに「破壊的変更」が入る見込みが小さい必要があります。たとえば、破壊的変更が要りそうな新しい機能が必要なら、coreへ上げるのを遅らせたほうがよい場合があります。

## インストール（Installation）

インストールして`package.json`の依存に保存するには、次のどれかのコマンドを実行します。

```bash:npm
npm install @mui/lab @mui/material
```

```bash:pnpm
pnpm add @mui/lab @mui/material
```

```bash:yarn
yarn add @mui/lab @mui/material
```

labは、Material UIのコンポーネントをpeer dependencyとして必要とする点に注意してください。

## TypeScript

テーマで[CSSの上書き](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)と[propsの既定値のカスタマイズ](https://mui.com/material-ui/customization/theme-components/#theme-default-props)を使うには、TypeScriptの利用者は次の型を読み込む必要があります。内部では、[モジュール拡張](https://mui.com/material-ui/guides/typescript/#customization-of-theme)を使って、labにある拡張のコンポーネントを既定のテーマの構造に足しています。

```tsx
import type {} from '@mui/lab/themeAugmentation';

const theme = createTheme({
  components: {
    MuiTimeline: {
      styleOverrides: {
        root: {
          backgroundColor: 'red',
        },
      },
    },
  },
});
```
