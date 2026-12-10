---
title: "ガイド：レスポンシブUI・多言語対応・テスト"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Responsive UI](https://mui.com/material-ui/guides/responsive-ui/)
- [Localization](https://mui.com/material-ui/guides/localization/)
- [Testing](https://mui.com/material-ui/guides/testing/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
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

```html-embed
<div class="mui-demo"><div class="x4"><div class="MuiAutocomplete-hasPopupIcon x5" style="width: 300px;"><div class="x6"><label class="x7" data-shrink="true" for="_r_2_" id="_r_2_-label">Locale</label><div class="MuiInputBase-root MuiOutlinedInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x0"><span aria-invalid="false" id="_r_2_" class="MuiAutocomplete-input x8" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">zh-CN</span><div class="MuiAutocomplete-endAdornment x9"><span class="x1" aria-label="打开" title="打开" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="xb"><legend class="xc"><span>Locale</span></legend></fieldset></div></div></div><div class="xd"><div class="xe"><div class="xf"></div><p id="_r_6_" class="xg">每页行数:</p><div class="MuiInputBase-root MuiTablePagination-select MuiSelect-root xh"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_6_" id="_r_5_" class="MuiSelect-select MuiTablePagination-select x2">10</div><svg class="xi" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="xg">第 11 条到第 20 条，共 2,000 条</p><div class="MuiTablePagination-actions"><span class="x3" aria-label="上一页" data-mui-pagination-action="previous" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></span><span class="x3" aria-label="下一页" data-mui-pagination-action="next" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.x0{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.x1,.x3,.x6{display:inline-flex}.x1,.x3{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px}.x1{margin:0px -2px 0px 0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);padding:2px}.x3{margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:inherit}.x6{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.mui-demo{justify-content:center;padding:24px;display:flex}.x4{width:100%}.x7{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.x8{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.x9{position:absolute;right:0;top:50%;transform:translate(0,-50%)}.xa,.xi{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xi{position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active)}.xb{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xc{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}.xd{overflow:auto;color:var(--mui-palette-text-primary);font-size:0.875rem}.xe{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px;min-height:52px;padding-right:2px}.xf{flex:1 1 100%}.xg,.xh{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xg{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;flex-shrink:0}.xh{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;color:inherit;font-size:inherit;flex-shrink:0;margin-right:32px;margin-left:8px}.x2{-moz-appearance:none;-webkit-appearance:none;border-radius:0;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x0.MuiSelect-root{--_trailingPad:0px}.MuiInputBase-root:has(> .x2){--_endAdornment:0px}.MuiInputBase-root:has(> .x2){--_caret:24px}.MuiInputBase-root:has(> .x2 ~ .MuiInputAdornment-root){--_endAdornment:28px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiAutocomplete-hasPopupIcon.x5 .MuiAutocomplete-inputRoot{padding-right:30px}.x5 .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.x5 .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.x5 .MuiOutlinedInput-root{padding-right:39px}.x5 .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.x5 .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.x5 .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.x5 .MuiAutocomplete-input{opacity:1}.x8::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x8:invalid{box-shadow:none}.x8::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x8::-webkit-input-placeholder{opacity:0!important}.x8:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x8:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x8:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xc>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xd:last-child{padding:0}@media (min-width:600px){.xe{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.xe{min-height:48px}}}@media (min-width:600px){.xe{min-height:64px}}@media (min-width:0px) and (orientation: landscape){.xe{min-height:52px}}@media (min-width:600px){.xe{min-height:52px;padding-right:2px}}.xe .MuiTablePagination-actions{flex-shrink:0;margin-left:20px}.xh .MuiTablePagination-select{padding-left:8px;padding-right:24px;text-align:right;text-align-last:right}.x2[multiple]{height:auto}.x2:not([multiple]) option,.x2:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x2.x2.x2{padding-right:calc(var(--_caret,24px) + var(--_endAdornment,0px));min-width:16px}.x2.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x2::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x2:invalid{box-shadow:none}.x2::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x2::-webkit-input-placeholder{opacity:0!important}.x2:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}</style>
```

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
