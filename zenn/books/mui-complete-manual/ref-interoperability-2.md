---
title: "連携：ほかのスタイルの書き方との併用（2/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Style library interoperability](https://mui.com/material-ui/integrations/interoperability/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

### CSS ModulesでMaterial UIの状態のクラスを指定する（Targeting Material UI state classes with CSS Modules）

Material UIは、コンポーネントの状態を示すのにグローバルなクラス名を使います（たとえば`.Mui-selected`、`.Mui-disabled`）。CSS Modulesはスタイルの範囲をそのファイルの中に限定するので、こうしたグローバルな状態のクラスを指定するには`:global`が必要です。

Material UIの状態のクラスに応じて条件つきでスタイルを当てる方法を、次に示します。

```css:MyList.module.css
.myListItem {
  padding: 10px;
  border-bottom: 1px solid #ccc;
}

/* Combine global state class with a locally scoped class */
:global(.Mui-selected).myListItem {
  background-color: #1976d2;
  color: white;
}
```

```jsx:CssModulesSliderCustomPseudoClasses.js
import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import styles from './MyList.module.css';

export default function MyList() {
  return (
    <List>
      <ListItem className={styles.myListItem} selected>
        <ListItemText primary="Selected item" />
      </ListItem>
      <ListItem className={styles.myListItem}>
        <ListItemText primary="Regular item" />
      </ListItem>
    </List>
  );
}
```

この方法を使うと、スタイルをモジュールに分けたまま、Material UIがグローバルなクラス名で示す、変化する状態に合わせてスタイルを変えられます。

:::message
【この本の注釈】補足：状態のクラスには、`.Mui-selected`と`.Mui-disabled`のほかに、`.Mui-active`、`.Mui-checked`、`.Mui-error`、`.Mui-expanded`、`.Mui-focused`などがあります。一覧は公式のHow to customizeのページの「State classes」の節にあります（根拠：公式のHow to customizeのページ）。
:::

## Emotion

![stars](https://img.shields.io/github/stars/emotion-js/emotion.svg?style=social&label=Star)
![npm](https://img.shields.io/npm/dm/@emotion/react.svg)

### `css` prop（The `css` prop）

Emotionの`css()`メソッドは、Material UIと問題なく組み合わせて使えます。

デモ「EmotionCSS」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#the-css-prop)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span class="x3" style="left: 0%; width: 30%;"></span><span data-index="0" class="x4" style="left: 30%;"></span></span><span class="x5"><span class="x2"></span><span class="x3" style="left: 0%; width: 30%;"></span><span data-index="0" class="x4" style="left: 30%;"></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:300px}.x1,.x5{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x5{color:#20b2aa}.x2,.x3{display:block;position:absolute;border-radius:inherit}.x2{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x3{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x1{padding:20px 0}}@media (forced-colors: active){.x2{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.x4{border:1px solid ButtonBorder}}.x4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}@media (pointer: coarse){.x5{padding:20px 0}}</style>
```

```tsx
<Slider defaultValue={30} />
<Slider
  defaultValue={30}
  css={css`
    color: #20b2aa;

    :hover {
      color: #2e8b57;
    }
  `}
/>
```

:::details EmotionCSS.tsx（コードの全体、22行）
```tsx:EmotionCSS.tsx
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';

export default function EmotionCSS() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider defaultValue={30} />
      <Slider
        defaultValue={30}
        css={css`
          color: #20b2aa;

          :hover {
            color: #2e8b57;
          }
        `}
      />
    </Box>
  );
}
```
:::

### テーマ（Theme）

styled componentsとまったく同じように動きます。[同じガイドを使えます](https://mui.com/material-ui/integrations/interoperability/#styled-components)。

### `styled()` API（The `styled()` API）

styled componentsとまったく同じように動きます。[同じガイドを使えます](https://mui.com/material-ui/integrations/interoperability/#styled-components)。

## Tailwind CSS v3

![stars](https://img.shields.io/github/stars/tailwindlabs/tailwindcss.svg?style=social&label=Star)
![npm](https://img.shields.io/npm/dm/tailwindcss)

:::message
Tailwind CSS v4については、[v4の統合のガイド](https://mui.com/material-ui/integrations/tailwindcss/tailwindcss-v4/)を参照してください。
:::

### 準備（Setup）

Material UIのコンポーネントでTailwind CSSを使うには、ViteとTypeScriptで作った[例のプロジェクト](https://github.com/mui/material-ui/tree/v9.x/examples/material-ui-vite-tailwind-ts)を複製するところから始められます。ほかのフレームワークを使っている場合や、プロジェクトをすでに用意してある場合は、次の手順に従ってください。

1. https://v3.tailwindcss.com/docs/installation/framework-guides の手順に従って、プロジェクトにTailwind CSSを加えます。
2. [Tailwind CSSのpreflight](https://v3.tailwindcss.com/docs/preflight)のスタイルを外し、代わりにMaterial UIのpreflight（[CssBaseline](https://mui.com/material-ui/react-css-baseline/)）を使うようにします。

```diff:tailwind.config.js
 module.exports = {
+  corePlugins: {
+    preflight: false,
+  },
 };
```

3. アプリのラッパーのidを使って、`important`のオプションを足します。
   - Next.jsのプロジェクトでは`#__next`を使います。Next.js 13以降（App Router）を使う場合の注意として、Next.jsが`id="__next"`を自動で付けなくなったため、ルート要素（ふつうは`<body>`）に手で付ける必要があります。

   ```tsx
   <body id="__next">{/* Your app content */}</body>
   ```

   - Vite/SPAのプロジェクトでは`#root`を使います（多くのテンプレートの既定）。

```diff:tailwind.config.js
 module.exports = {
   content: [
     "./src/**/*.{js,jsx,ts,tsx}",
   ],
+  important: '#__next', // or '#root'
   theme: {
     extend: {},
   },
   plugins: [],
 }

```

Material UIが使うCSSの大部分は詳細度が1なので、この`important`のプロパティは本来は要りません。ただし、いくつかの特殊な場合に、Material UIはTailwind CSSに勝つ入れ子のCSSセレクターを使います。この手順は、[内側の要素](#%E5%86%85%E5%81%B4%E3%81%AE%E8%A6%81%E7%B4%A0%EF%BC%88deeper-elements%EF%BC%89)をTailwindのユーティリティクラスでいつでもカスタマイズできるようにするためのものです。このオプションの詳細は https://v3.tailwindcss.com/docs/configuration#selector-strategy にあります。

4. CSSを差し込む順番を直します。多くのCSS-in-JSの方法は、スタイルをHTMLの`<head>`の末尾に差し込みます。そのため、Tailwind CSSよりMaterial UIのスタイルが優先されます。`important`のプロパティを使う場面を減らすには、CSSを差し込む順番を変える必要があります。Material UIでの変え方を次の例で示します。

```jsx
import * as React from 'react';
import { StyledEngineProvider } from '@mui/material/styles';

export default function GlobalCssPriority() {
  return (
    <StyledEngineProvider injectFirst>
      {/* Your component tree. Now you can override Material UI's styles. */}
    </StyledEngineProvider>
  );
}
```

注：Emotionを使っていて、アプリに独自のキャッシュを置いている場合は、そのキャッシュがMaterial UIのキャッシュより優先されます。差し込む順番を正しく保つには、prependのオプションを足す必要があります。例を次に示します。

```jsx
import * as React from 'react';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';

const cache = createCache({
  key: 'css',
  prepend: true,
});

export default function PlainCssPriority() {
  return (
    <CacheProvider value={cache}>
      {/* Your component tree. Now you can override Material UI's styles. */}
    </CacheProvider>
  );
}
```

注：styled-componentsを使っていて、`StyleSheetManager`に独自の`target`を指定している場合は、そのtargetがHTMLの`<head>`の最初の要素になるようにしてください。どう実装するかを知りたい場合は、`@mui/styled-engine-sc`パッケージにある[`StyledEngineProvider`](https://github.com/mui/material-ui/blob/-/packages/mui-styled-engine-sc/src/StyledEngineProvider/StyledEngineProvider.js)の実装を参照してください。

5. `Portal`に関わる要素の差し込み先のコンテナーを変え、手順3でTailwindの設定の`important`のオプションに使った、アプリのメインのラッパーの下に差し込まれるようにします。

```jsx
// For Next.js:
const rootElement = document.getElementById("__next");
// For Vite/SPA:
// const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

const theme = createTheme({
  components: {
    MuiPopover: {
      defaultProps: {
        container: rootElement,
      },
    },
    MuiPopper: {
      defaultProps: {
        container: rootElement,
      },
    },
    MuiDialog: {
      defaultProps: {
        container: rootElement,
      },
    },
    MuiModal: {
      defaultProps: {
        container: rootElement,
      },
    },
  },
});

root.render(
  <StyledEngineProvider injectFirst>
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
  </StyledEngineProvider>;
);
```

### 問題が起きたとき（Troubleshooting）

スタイルが正しく当たらない場合は、次を確かめてください。

1. ルート要素のIDが、Tailwindの設定の`important`のセレクターと一致しているか

| フレームワーク | ルート要素のID | `important`のセレクター |
| :-------: | :-------------: | :------------------: |
|  Next.js  |  `id="__next"`  |      `#__next`       |
| Vite/SPA  |   `id="root"`   |       `#root`        |

2. `preflight: false`が設定されているか
3. `StyledEngineProvider`と`injectFirst`が正しく設定されているか

### 使い方（Usage）

これで準備ができたので、Material UIのコンポーネントにTailwind CSSを使い始められます。

デモ「StyledComponents」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#usage)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span class="x3" style="left: 0%; width: 30%;"></span><span data-index="0" class="x4" style="left: 30%;"></span></span><span class="x5"><span class="x2"></span><span class="x3" style="left: 0%; width: 30%;"></span><span data-index="0" class="x4" style="left: 30%;"></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:300px}.x1,.x5{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x5{color:#20b2aa}.x2,.x3{display:block;position:absolute;border-radius:inherit}.x2{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x3{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x1{padding:20px 0}}@media (forced-colors: active){.x2{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.x4{border:1px solid ButtonBorder}}.x4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}@media (pointer: coarse){.x5{padding:20px 0}}</style>
```

```tsx
<Slider defaultValue={30} />
<SliderCustomized defaultValue={30} />
```

:::details StyledComponents.tsx（コードの全体、20行）
```tsx:StyledComponents.tsx
import { styled } from '@mui/material/styles';
import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';

const SliderCustomized = styled(Slider)`
  color: #20b2aa;

  :hover {
    color: #2e8b57;
  }
`;

export default function StyledComponents() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider defaultValue={30} />
      <SliderCustomized defaultValue={30} />
    </Box>
  );
}
```
:::

[![Edit on StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/edit/github-ndkshy?file=pages%2Findex.tsx)

```jsx:index.tsx
import * as React from 'react';
import Slider from '@mui/material/Slider';

export default function App() {
  return (
    <div>
      <Slider defaultValue={30} />
      <Slider defaultValue={30} className="text-teal-600" />
    </div>
  );
}
```

### 内側の要素（Deeper elements）

たとえばSliderにスタイルを当てようとすると、その子の要素もカスタマイズしたくなるはずです。

次の例は、Sliderの`thumb`のスタイルを上書きする方法を示します。

デモ「StyledComponentsDeep」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#deeper-elements-5)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span class="x3" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb x4" style="left: 30%;"></span></span><span class="x5"><span class="x2"></span><span class="x3" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb x4" style="left: 30%;"></span></span></div></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:300px}.x1,.x5{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x5{color:#20b2aa}.x2,.x3{display:block;position:absolute;border-radius:inherit}.x2{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x3{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x1{padding:20px 0}}@media (forced-colors: active){.x2{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.x4{border:1px solid ButtonBorder}}.x4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}@media (pointer: coarse){.x5{padding:20px 0}}.x5 .MuiSlider-thumb{border-radius:1px}</style>
```

```tsx
<Slider defaultValue={30} />
<CustomizedSlider defaultValue={30} />
```

:::details StyledComponentsDeep.tsx（コードの全体、24行）
```tsx:StyledComponentsDeep.tsx
import { styled } from '@mui/material/styles';
import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';

const CustomizedSlider = styled(Slider)`
  color: #20b2aa;

  &:hover {
    color: #2e8b57;
  }

  & .MuiSlider-thumb {
    border-radius: 1px;
  }
`;

export default function StyledComponentsDeep() {
  return (
    <Box sx={{ width: 300 }}>
      <Slider defaultValue={30} />
      <CustomizedSlider defaultValue={30} />
    </Box>
  );
}
```
:::

```jsx:SliderThumbOverrides.tsx
import * as React from 'react';
import Slider from '@mui/material/Slider';

export default function SliderThumbOverrides() {
  return (
    <div>
      <Slider defaultValue={30} />
      <Slider
        defaultValue={30}
        className="text-teal-600"
        slotProps={{ thumb: { className: 'rounded-sm' } }}
      />
    </div>
  );
}
```

### 疑似的な状態にスタイルを当てる（Styling pseudo states）

コンポーネントの疑似的な状態にスタイルを当てたい場合は、`classes` propの対応するキーを使えます。Sliderのアクティブな状態にスタイルを当てる例を次に示します。

```jsx:SliderPseudoStateOverrides.tsx
import * as React from 'react';
import Slider from '@mui/material/Slider';

export default function SliderThumbOverrides() {
  return <Slider defaultValue={30} classes={{ active: 'shadow-none' }} />;
}
```

## ~~JSS~~ TSS

[JSS](https://cssinjs.org/)自体はMaterial UIでサポートされなくなりました。ただし、[`react-jss`](https://codesandbox.io/p/sandbox/j3l06yyqpw)が提供していたフックを使うAPI（`makeStyles` → `useStyles`）が好みであれば、[`tss-react`](https://github.com/garronej/tss-react)を選べます。

[TSS](https://docs.tss-react.dev)はMaterial UIとよく組み合わさり、JSSより良いTypeScriptのサポートがあります。

:::message
`@material-ui/core`（v4）から`@mui/material`（v5）へ上げる場合は、移行ガイドの[tss-reactの節](https://mui.com/material-ui/migration/migrating-from-jss/#2-use-tss-react)を参照してください。
:::

```tsx
import { render } from 'react-dom';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { ThemeProvider } from '@mui/material/styles';

export const muiCache = createCache({
  key: 'mui',
  prepend: true,
});

//NOTE: Don't use <StyledEngineProvider injectFirst/>
render(
  <CacheProvider value={muiCache}>
    <ThemeProvider theme={myTheme}>
      <Root />
    </ThemeProvider>
  </CacheProvider>,
  document.getElementById('root'),
);
```

これで、`import { makeStyles, withStyles } from 'tss-react/mui'`と書くだけで使えます。コールバック関数に渡されるテーマのオブジェクトは、`import { useTheme } from '@mui/material/styles'`で得られるものと同じです。

`theme`のオブジェクトを自分で決めたい場合は、たとえば`makesStyles.ts`という名前のファイルから、`makeStyles`と`withStyles`を書き出し直せます。

```ts
import { useTheme } from '@mui/material/styles';
//WARNING: tss-react require TypeScript v4.4 or newer. If you can't update use:
//import { createMakeAndWithStyles } from "tss-react/compat";
import { createMakeAndWithStyles } from 'tss-react';

export const { makeStyles, withStyles } = createMakeAndWithStyles({
  useTheme,
  /*
    OR, if you have extended the default mui theme adding your own custom properties:
    Let's assume the myTheme object that you provide to the <ThemeProvider /> is of
    type MyTheme then you'll write:
    */
  //"useTheme": useTheme as (()=> MyTheme)
});
```

ライブラリは、次のように使います。

```tsx
import { makeStyles } from 'tss-react/mui';

export function MyComponent(props: Props) {
  const { className } = props;

  const [color, setColor] = useState<'red' | 'blue'>('red');

  const { classes, cx } = useStyles({ color });

  //Thanks to cx, className will take priority over classes.root
  return <span className={cx(classes.root, className)}>hello world</span>;
}

const useStyles = makeStyles<{ color: 'red' | 'blue' }>()((theme, { color }) => ({
  root: {
    color,
    '&:hover': {
      backgroundColor: theme.palette.primary.main,
    },
  },
}));
```

SSRの設定やそのほかのことについては、[TSSのドキュメント](https://github.com/garronej/tss-react)を参照してください。

:::message
使われていないクラスを見つける[ESLintのプラグイン](https://docs.tss-react.dev/detecting-unused-classes)があります。
:::

:::message alert
`@emotion/styled`はプロジェクトの依存パッケージに残してください。直接使うことがなくても、`@mui/material`のpeer dependencyです。
:::
