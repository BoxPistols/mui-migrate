---
title: "ローカライズ（Localization）"
original: "Localization"
---

# ローカライズ（Localization）

<p class="description">ローカライズ（「l10n」とも呼ばれます）は、製品やコンテンツを特定のロケールや市場に合わせる作業です。</p>

Material UIの既定のロケールは英語（米国）です。ほかのロケールを使いたい場合は、次の手順に従ってください。

:::annot
このページの要点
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

{{"demo": "Locales.js"}}

:::warning
[Data GridとData Grid Pro](/x/react-data-grid/)のコンポーネントには、独自の[ローカライズ](/x/react-data-grid/localization/)の仕組みがあります。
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

<!-- #target-branch-reference -->

ソースは、GitHubのリポジトリで[見られます](https://github.com/mui/material-ui/blob/v9.x/packages/mui-material/src/locale/index.ts)。

独自の訳を作ったり、英語の文言をカスタマイズしたりするには、このファイルをプロジェクトに写し、必要な変更をして、そこからロケールをimportします。

新しい訳は、ぜひプルリクエストを作ってMaterial UIに寄せることを検討してください。ただし、Material UIは[話者の多い上位100の](https://en.wikipedia.org/wiki/List_of_languages_by_number_of_native_speakers)[ロケール](https://www.ethnologue.com/insights/ethnologue200/)への対応を目指しているので、あまり使われないロケールの寄稿は受け入れないことがあります。たとえば、母語話者が「わずか」250万人の`gl-ES`です。

## 右から左に書く言語への対応（RTL Support）

アラビア語、ペルシア語、ヘブライ語、クルド語など、右から左に書く言語に対応しています。使うには[このガイド](/material-ui/customization/right-to-left/)に従ってください。
