---
title: "ガイド：レスポンシブUI・多言語対応・テスト"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Responsive UI](https://mui.com/material-ui/guides/responsive-ui/)
- [Localization](https://mui.com/material-ui/guides/localization/)
- [Testing](https://mui.com/material-ui/guides/testing/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# レスポンシブなUI（Responsive UI）

Material Designのレイアウトは、統一された要素とスペーシングを使うことで、プラットフォーム、環境、画面の大きさをまたいだ一貫性を促します。

:::message
【この本の注釈】このページの要点
- レスポンシブなUIのための道具として、Grid、Container、ブレークポイント、useMediaQueryの4つがあります
- Gridは画面の大きさと向きに合わせて変わるレイアウトのグリッドです
- Containerは内容を横方向の中央に置く、最も基本のレイアウトの要素です
- ブレークポイントのAPIと`useMediaQuery`フックで、画面の幅に応じた切り替えができます
:::

Material Designの[レスポンシブなレイアウト](https://m2.material.io/design/layout/responsive-layout-grid.html)は、あらゆる画面の大きさに合わせて変わります。UIをレスポンシブにするために、次の道具を用意しています。

- [Grid](https://mui.com/material-ui/react-grid/)：Material Designのレスポンシブなレイアウトのグリッドは、画面の大きさと向きに合わせて変わり、レイアウトの一貫性を保ちます。
- [Container](https://mui.com/material-ui/react-container/)：Containerは、内容を横方向の中央に置きます。最も基本のレイアウトの要素です。
- [Breakpoints](https://mui.com/material-ui/customization/breakpoints/)：さまざまな場面でブレークポイントを使えるようにするAPIです。
- [useMediaQuery](https://mui.com/material-ui/react-use-media-query/)：React用の、CSSのメディアクエリのフックです。CSSのメディアクエリに一致するかを監視します。

# ローカライズ（Localization）

ローカライズ（「l10n」とも呼ばれます）は、製品やコンテンツを特定のロケールや市場に合わせる作業です。

Material UIの既定のロケールは英語（米国）です。ほかのロケールを使いたい場合は、次の手順に従ってください。

:::message
【この本の注釈】このページの要点
- `@mui/material/locale`からロケールをimportし、`createTheme`の2つめの引数に渡すと、アプリ全体の文言が切り替わります
- 日本語は`jaJP`です
- 対応していない言語や英語の文言の変更は、ロケールのファイルを写して手元で直します
- Data GridなどのMUI Xのコンポーネントには、別のローカライズの仕組みがあります
:::

## ロケールの文言（Locale text）

テーマを使って、ロケールの文言をアプリ全体に設定します。

```jsx
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { zhCN } from '@mui/material/locale';

const theme = createTheme(
  {
    palette: {
      primary: { main: '#1976d2' },
    },
  },
  zhCN,
);

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>;
```

### 例（Example）

デモ「Locales」（[公式サイトで動きを見る](https://mui.com/material-ui/guides/localization/#example)）

![デモ「Locales」の画面](/images/mui-complete-manual/guides/localization/Locales.png =700x)

```tsx:Locales.tsx
import * as React from 'react';
import TablePagination from '@mui/material/TablePagination';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import { createTheme, ThemeProvider, useTheme } from '@mui/material/styles';
import * as locales from '@mui/material/locale';

type SupportedLocales = keyof typeof locales;

export default function Locales() {
  const [locale, setLocale] = React.useState<SupportedLocales>('zhCN');

  const theme = useTheme();

  const themeWithLocale = React.useMemo(
    () => createTheme(theme, locales[locale]),
    [locale, theme],
  );

  return (
    <Box sx={{ width: '100%' }}>
      <ThemeProvider theme={themeWithLocale}>
        <Autocomplete
          options={Object.keys(locales)}
          getOptionLabel={(key) => `${key.substring(0, 2)}-${key.substring(2, 4)}`}
          style={{ width: 300 }}
          value={locale}
          disableClearable
          onChange={(event: any, newValue: string | null) => {
            setLocale(newValue as SupportedLocales);
          }}
          renderInput={(params) => (
            <TextField {...params} label="Locale" fullWidth />
          )}
        />
        <TablePagination
          count={2000}
          rowsPerPage={10}
          page={1}
          component="div"
          onPageChange={() => {}}
        />
      </ThemeProvider>
    </Box>
  );
}
```

:::message alert
[Data GridとData Grid Pro](https://mui.com/x/react-data-grid/)のコンポーネントには、独自の[ローカライズ](https://mui.com/x/react-data-grid/localization/)の仕組みがあります。
:::

### 対応しているロケール（Supported locales）

| ロケール | BCP 47の言語タグ | importする名前 |
| :---------------------- | :------------------ | :---------- |
| アムハラ語 | am-ET | `amET` |
| アラビア語（エジプト） | ar-EG | `arEG` |
| アラビア語（サウジアラビア） | ar-SA | `arSA` |
| アラビア語（スーダン） | ar-SD | `arSD` |
| アルメニア語 | hy-AM | `hyAM` |
| アゼルバイジャン語 | az-AZ | `azAZ` |
| ベンガル語 | bn-BD | `bnBD` |
| ブルガリア語 | bg-BG | `bgBG` |
| カタルーニャ語 | ca-ES | `caES` |
| 中国語（香港） | zh-HK | `zhHK` |
| 中国語（簡体字） | zh-CN | `zhCN` |
| 中国語（台湾） | zh-TW | `zhTW` |
| クロアチア語 | hr-HR | `hrHR` |
| チェコ語 | cs-CZ | `csCZ` |
| デンマーク語 | da-DK | `daDK` |
| オランダ語 | nl-NL | `nlNL` |
| 英語（米国） | en-US | `enUS` |
| エストニア語 | et-EE | `etEE` |
| フィンランド語 | fi-FI | `fiFI` |
| フランス語 | fr-FR | `frFR` |
| ドイツ語 | de-DE | `deDE` |
| ギリシャ語 | el-GR | `elGR` |
| ヘブライ語 | he-IL | `heIL` |
| ヒンディー語 | hi-IN | `hiIN` |
| ハンガリー語 | hu-HU | `huHU` |
| アイスランド語 | is-IS | `isIS` |
| インドネシア語 | id-ID | `idID` |
| イタリア語 | it-IT | `itIT` |
| 日本語 | ja-JP | `jaJP` |
| クメール語 | kh-KH | `khKH` |
| カザフ語 | kk-KZ | `kkKZ` |
| 韓国語 | ko-KR | `koKR` |
| クルド語（中央） | ku-CKB | `kuCKB` |
| マケドニア語 | mk-MK | `mkMK` |
| ミャンマー語 | my-MY | `myMY` |
| マレー語 | ms-MS | `msMS` |
| ネパール語 | ne-NP | `neNP` |
| ノルウェー語（ブークモール） | nb-NO | `nbNO` |
| ノルウェー語（ニーノシュク） | nn-NO | `nnNO` |
| パシュトー語（アフガニスタン） | ps-AF | `psAF` |
| ペルシア語 | fa-IR | `faIR` |
| ポーランド語 | pl-PL | `plPL` |
| ポルトガル語 | pt-PT | `ptPT` |
| ポルトガル語（ブラジル） | pt-BR | `ptBR` |
| ルーマニア語 | ro-RO | `roRO` |
| ロシア語 | ru-RU | `ruRU` |
| セルビア語 | sr-RS | `srRS` |
| シンハラ語 | si-LK | `siLK` |
| スロバキア語 | sk-SK | `skSK` |
| スペイン語 | es-ES | `esES` |
| スウェーデン語 | sv-SE | `svSE` |
| タイ語 | th-TH | `thTH` |
| トルコ語 | tr-TR | `trTR` |
| タガログ語 | tl-TL | `tlTL` |
| ウクライナ語 | uk-UA | `ukUA` |
| ウルドゥー語（パキスタン） | ur-PK | `urPK` |
| ウズベク語 | uz-UZ | `uzUZ` |
| ベトナム語 | vi-VN | `viVN` |

ソースは、GitHubのリポジトリで[見られます](https://github.com/mui/material-ui/blob/v9.x/packages/mui-material/src/locale/index.ts)。

独自の訳を作ったり、英語の文言をカスタマイズしたりするには、このファイルをプロジェクトに写し、必要な変更をして、そこからロケールをimportします。

新しい訳は、ぜひプルリクエストを作ってMaterial UIに寄せることを検討してください。ただし、Material UIは[話者の多い上位100の](https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers)[ロケール](https://www.ethnologue.com/insights/ethnologue200/)への対応を目指しているので、あまり使われないロケールの寄稿は受け入れないことがあります。たとえば、母語話者が「わずか」250万人の`gl-ES`です。

## 右から左に書く言語への対応（RTL Support）

アラビア語、ペルシア語、ヘブライ語、クルド語など、右から左に書く言語に対応しています。使うには[このガイド](https://mui.com/material-ui/customization/right-to-left/)に従ってください。

# テスト（Testing）

テストを書いて、リグレッションを防ぎ、よりよいコードを書きます。

:::message
【この本の注釈】このページの要点
- アプリのテストは、Material UIの内部の構造に強く結び付けずに書くことが勧められています
- `@testing-library/react`を使い、`TextField`そのものではなく`input`や`[role="textbox"]`を探します
- スナップショットのテストは勧められていません
- Material UI自身は、Argosによる見た目のリグレッションのテストなど、幅広いテストを持っています
:::

## 利用者のコードでのテスト（Userspace）

一般に、アプリのテストは、Material UIに強く結び付けずに書くことを勧めます。Material UIのコンポーネントも、内部ではこの方法でテストしています。この方法のための第一級のAPIを持つライブラリが、[`@testing-library/react`](https://testing-library.com/docs/react-testing-library/intro/)です。

たとえば、`TextField`をレンダーするとき、テストでは`TextField`のMaterial UIのインスタンスそのものを探す必要はなく、`input`や`[role="textbox"]`を探せば足ります。

Reactのコンポーネントのツリーに頼らないことで、Material UIの内部の変更に対してテストが壊れにくくなります。スナップショットのテストが必要な場合は、コンテキストのプロバイダーのようなラッパーのコンポーネントを足すことに対しても壊れにくくなります。ただし、私たちはスナップショットのテストを勧めません。Kent C. Doddsの[「Effective snapshot testing」](https://kentcdodds.com/blog/effective-snapshot-testing)で、Reactのコンポーネントのテストではスナップショットのテストがなぜ誤解を招きうるかが詳しく説明されています。

## 内部（Internal）

Material UIには幅広いテストがあるので、コンポーネントに安心して手を入れ続けられます。たとえば、[Argos](https://argos-ci.com)による見た目のリグレッションのテストは、とても役に立っています。内部のテストについて詳しくは、[README](https://github.com/mui/material-ui/blob/HEAD/test/README.md)を見てください。
