---
title: "連携：ほかのスタイルの書き方との併用（1/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Style library interoperability](https://mui.com/material-ui/integrations/interoperability/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# スタイルのライブラリとの併用（Style library interoperability）

Material UIが提供するEmotionをもとにしたスタイルの仕組みを使えますが、素のCSSからstyled-componentsまで、すでに使い慣れている方法を使うこともできます。

このガイドでは、よく使われる代わりの方法を説明します。ここで使う考え方は、ほかのライブラリにも応用できます。次のスタイルの方法について例があります。

- [Plain CSS](#%E3%83%97%E3%83%AC%E3%83%BC%E3%83%B3%E3%81%AAcss%EF%BC%88plain-css%EF%BC%89)
- [Global CSS](#%E3%82%B0%E3%83%AD%E3%83%BC%E3%83%90%E3%83%AB%E3%81%AAcss%EF%BC%88global-css%EF%BC%89)
- [Styled Components](#styled-components)
- [CSS Modules](#css-modules)
- [Emotion](https://mui.com/material-ui/integrations/interoperability/#emotion)
- [Tailwind CSS v3](https://mui.com/material-ui/integrations/interoperability/#tailwind-css-v3)
- [~~JSS~~ TSS](https://mui.com/material-ui/integrations/interoperability/#jss-tss)

:::message
【この本の注釈】このページの要点
- 素のCSS、グローバルなCSS、CSS Modules、Tailwind CSS v3では、`StyledEngineProvider`の`injectFirst`でMaterial UIのスタイルを`<head>`の先頭に入れ、!importantなしで上書きできるようにします
- 子の要素（Sliderのthumbなど）は、`.MuiSlider-thumb`のようなクラス名を親のクラス名と組み合わせるか、`slotProps`で自分のクラス名を渡して指定します
- CSS Modulesでは、Material UIのクラス名（`.Mui-selected`など）を`:global`で指定します
- styled-componentsとEmotionでは、Material UIのテーマプロバイダーに渡したテーマを`styled()`の中で使えます
- JSSは使えなくなりました。`makeStyles`の形のAPIを使いたいときは`tss-react`を使います
:::

## プレーンなCSS（Plain CSS）

特別なことはせず、素のCSSだけを使います。

デモ「StyledComponents」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#plain-css)）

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

[![Edit Button](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/p/sandbox/plain-css-fdue7)

```css:PlainCssSlider.css
.slider {
  color: #20b2aa;
}

.slider:hover {
  color: #2e8b57;
}
```

```jsx:PlainCssSlider.css
import * as React from 'react';
import Slider from '@mui/material/Slider';
import './PlainCssSlider.css';

export default function PlainCssSlider() {
  return (
    <div>
      <Slider defaultValue={30} />
      <Slider defaultValue={30} className="slider" />
    </div>
  );
}
```

:::message
【この本の注釈】補足：原文では2つめのコードの題が`PlainCssSlider.css`になっていますが、中身はJavaScriptのコンポーネントです。ほかの節の書き方に合わせると`PlainCssSlider.js`のはずです（根拠：このページのGlobal CSSとCSS Modulesの節のコードの題）。
:::

### CSSを差し込む順番（CSS injection order）

注：多くのCSS-in-JSの方法は、スタイルをHTMLの`<head>`の末尾に差し込みます。そのため、自分で書いたスタイルよりMaterial UIのスタイルが優先されます。!importantを使わずに済ませるには、CSSを差し込む順番を変える必要があります。Material UIでの変え方を次の例で示します。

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

:::message
【この本の注釈】補足：`StyledEngineProvider`には`injectFirst`のほかに`enableCssLayer`というpropもあります。これを使うと、Material UIのスタイルをCSSのカスケードレイヤーに入れ、差し込む順番ではなくレイヤーで優先順位を決められます（根拠：公式のCSS Layersのページ、v9.6.0の`StyledEngineProvider`の型）。
:::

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

### 内側の要素（Deeper elements）

Sliderにスタイルを当てようとすると、thumbのような、Sliderの子の要素にも手を入れる必要が出てくるはずです。Material UIでは、子の要素はすべて詳細度が2に上がっています（`.parent .child {}`）。上書きを書くときも同じ形にする必要があります。

:::message
【この本の注釈】補足：`.MuiSlider-thumb`のクラス名は、コンポーネントの名前（`Slider`）とスロットの名前（`thumb`）からできています。スタイルを当てるときは、生成されたクラス名（`css-`で始まるもの）ではなく、この固定のクラス名を指定します（根拠：公式のHow to customizeのページ）。
:::

次の例では、Slider自体に独自のスタイルを当てたうえで、Sliderの`thumb`のスタイルを上書きしています。

デモ「StyledComponentsDeep」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#deeper-elements)）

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

```css:PlainCssSliderDeep1.css
.slider {
  color: #20b2aa;
}

.slider:hover {
  color: #2e8b57;
}

.slider .MuiSlider-thumb {
  border-radius: 1px;
}
```

```jsx:PlainCssSliderDeep1.js
import * as React from 'react';
import Slider from '@mui/material/Slider';
import './PlainCssSliderDeep1.css';

export default function PlainCssSliderDeep1() {
  return (
    <div>
      <Slider defaultValue={30} />
      <Slider defaultValue={30} className="slider" />
    </div>
  );
}
```

上の例は[既定の`className`の値](https://v6.mui.com/system/styles/advanced/)に頼っていますが、`slotProps`のAPIで自分のクラス名を渡すこともできます。

```css:PlainCssSliderDeep2.css
.slider {
  color: #20b2aa;
}

.slider:hover {
  color: #2e8b57;
}

.slider .thumb {
  border-radius: 1px;
}
```

```jsx:PlainCssSliderDeep2.js
import * as React from 'react';
import Slider from '@mui/material/Slider';
import './PlainCssSliderDeep2.css';

export default function PlainCssSliderDeep2() {
  return (
    <div>
      <Slider defaultValue={30} />
      <Slider
        defaultValue={30}
        className="slider"
        slotProps={{ thumb: { className: 'thumb' } }}
      />
    </div>
  );
}
```

## グローバルなCSS（Global CSS）

コンポーネントにクラス名をいちいち渡すのは手間がかかりすぎる場合は、[Material UIが生成するクラス名を指定できます](https://v6.mui.com/system/styles/advanced/)。

[![Edit Button](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/p/sandbox/global-classnames-dho8k)

```css:GlobalCssSlider.css
.MuiSlider-root {
  color: #20b2aa;
}

.MuiSlider-root:hover {
  color: #2e8b57;
}
```

```jsx:GlobalCssSlider.js
import * as React from 'react';
import Slider from '@mui/material/Slider';
import './GlobalCssSlider.css';

export default function GlobalCssSlider() {
  return <Slider defaultValue={30} />;
}
```

### CSSを差し込む順番（CSS injection order）

注：多くのCSS-in-JSの方法は、スタイルをHTMLの`<head>`の末尾に差し込みます。そのため、自分で書いたスタイルよりMaterial UIのスタイルが優先されます。!importantを使わずに済ませるには、CSSを差し込む順番を変える必要があります。Material UIでの変え方を次の例で示します。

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

export default function GlobalCssPriority() {
  return (
    <CacheProvider value={cache}>
      {/* Your component tree. Now you can override Material UI's styles. */}
    </CacheProvider>
  );
}
```

注：styled-componentsを使っていて、`StyleSheetManager`に独自の`target`を指定している場合は、そのtargetがHTMLの`<head>`の最初の要素になるようにしてください。どう実装するかを知りたい場合は、`@mui/styled-engine-sc`パッケージにある[`StyledEngineProvider`](https://github.com/mui/material-ui/blob/-/packages/mui-styled-engine-sc/src/StyledEngineProvider/StyledEngineProvider.js)の実装を参照してください。

### 内側の要素（Deeper elements）

Sliderにスタイルを当てようとすると、thumbのような、Sliderの子の要素にも手を入れる必要が出てくるはずです。Material UIでは、子の要素はすべて詳細度が2に上がっています（`.parent .child {}`）。上書きを書くときも同じ形にする必要があります。

次の例では、Slider自体に独自のスタイルを当てたうえで、Sliderの`thumb`のスタイルを上書きしています。

デモ「StyledComponentsDeep」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#deeper-elements-2)）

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

```css:GlobalCssSliderDeep.css
.MuiSlider-root {
  color: #20b2aa;
}

.MuiSlider-root:hover {
  color: #2e8b57;
}

.MuiSlider-root .MuiSlider-thumb {
  border-radius: 1px;
}
```

```jsx:GlobalCssSliderDeep.js
import * as React from 'react';
import Slider from '@mui/material/Slider';
import './GlobalCssSliderDeep.css';

export default function GlobalCssSliderDeep() {
  return <Slider defaultValue={30} />;
}
```

## Styled Components

![stars](https://img.shields.io/github/stars/styled-components/styled-components.svg?style=social&label=Star)
![npm](https://img.shields.io/npm/dm/styled-components.svg)

### 既定のスタイルエンジンを変える（Change the default styled engine）

Material UIのコンポーネントは、既定ではEmotionをスタイルエンジンとして使います。styled-componentsを使いたい場合は、[styled-componentsのガイド](https://mui.com/material-ui/integrations/styled-components/)に従ってアプリを設定してください。

この方法を取ると、バンドルの大きさが減り、CSSを差し込む順番を設定する必要もなくなります。

スタイルエンジンを正しく設定したあとは、`@mui/material/styles`の[`styled()`](https://mui.com/system/styled/)ユーティリティを使い、テーマを直接参照できます。

デモ「StyledComponents」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#change-the-default-styled-engine)）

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

[![Edit Button](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/p/sandbox/styled-components-interoperability-w9z9d)

```jsx
import * as React from 'react';
import Slider from '@mui/material/Slider';
import { styled } from '@mui/material/styles';

const CustomizedSlider = styled(Slider)`
  color: #20b2aa;

  :hover {
    color: #2e8b57;
  }
`;

export default function StyledComponents() {
  return <CustomizedSlider defaultValue={30} />;
}
```

### 内側の要素（Deeper elements）

Sliderにスタイルを当てようとすると、thumbのような、Sliderの子の要素にも手を入れる必要が出てくるはずです。Material UIでは、子の要素はすべて詳細度が2に上がっています（`.parent .child {}`）。上書きを書くときも同じ形にする必要があります。

次の例では、Slider自体に独自のスタイルを当てたうえで、Sliderの`thumb`のスタイルを上書きしています。

デモ「StyledComponentsDeep」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#deeper-elements-3)）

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

上の例は[既定の`className`の値](https://v6.mui.com/system/styles/advanced/)に頼っていますが、`slotProps`のAPIで自分のクラス名を渡すこともできます。

```jsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Slider from '@mui/material/Slider';

const CustomizedSlider = styled((props) => (
  <Slider slotProps={{ thumb: { className: 'thumb' } }} {...props} />
))`
  color: #20b2aa;

  :hover {
    color: #2e8b57;
  }

  & .thumb {
    border-radius: 1px;
  }
`;

export default function StyledComponentsDeep2() {
  return (
    <div>
      <Slider defaultValue={30} />
      <CustomizedSlider defaultValue={30} />
    </div>
  );
}
```

### テーマ（Theme）

Material UIのテーマプロバイダーを使うと、スタイルエンジン（設定によってEmotionかstyled-components）のテーマのコンテキストからも、そのテーマを使えるようになります。

:::message alert
styled-componentsやEmotionで独自のテーマをすでに使っている場合、そのテーマはMaterial UIのテーマの仕様と合わないことがあります。合わない場合は、Material UIのThemeProviderを先にレンダーする必要があります。こうすると、2つのテーマの構造が互いに分かれたままになります。コードベースにMaterial UIのコンポーネントを少しずつ取り入れていく場合に向いた方法です。
:::

Material UIとプロジェクトのほかの部分とで、同じテーマのオブジェクトを共有することをおすすめします。

```jsx
const CustomizedSlider = styled(Slider)(
  ({ theme }) => `
  color: ${theme.palette.primary.main};

  :hover {
    color: ${darken(theme.palette.primary.main, 0.2)};
  }
`,
);
```

デモ「StyledComponentsTheme」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#theme)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1"><span class="x2"></span><span class="x3" style="left: 0%; width: 30%;"></span><span data-index="0" class="x4" style="left: 30%;"></span></span></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:300px}.x1{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:#20b2aa;height:4px;width:100%;padding:13px 0;color:#20b2aa}.x2,.x3{display:block;position:absolute;border-radius:inherit}.x2{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x3{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x4{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x1{padding:20px 0}}@media (forced-colors: active){.x2{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.x4{border:1px solid ButtonBorder}}.x4::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}.x4::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<ThemeProvider theme={customTheme}>
  <CustomizedSlider defaultValue={30} />
</ThemeProvider>
```

:::details StyledComponentsTheme.tsx（コードの全体、31行）
```tsx:StyledComponentsTheme.tsx
import { createTheme, styled, ThemeProvider, darken } from '@mui/material/styles';
import Slider from '@mui/material/Slider';
import Box from '@mui/material/Box';

const customTheme = createTheme({
  palette: {
    primary: {
      main: '#20b2aa',
    },
  },
});

const CustomizedSlider = styled(Slider)(
  ({ theme }) => `
  color: ${theme.palette.primary.main};

  :hover {
    color: ${darken(theme.palette.primary.main, 0.2)};
  }
`,
);

export default function StyledComponentsTheme() {
  return (
    <Box sx={{ width: 300 }}>
      <ThemeProvider theme={customTheme}>
        <CustomizedSlider defaultValue={30} />
      </ThemeProvider>
    </Box>
  );
}
```
:::

### ポータル（Portals）

[Portal](https://mui.com/material-ui/react-portal/)コンポーネントは、親のコンポーネントのDOMの階層の外にあるDOMノードへ子をレンダーする方法を、標準の機能として提供します。styled-componentsがCSSの範囲を限定する仕組みのため、スタイルが当たらない問題が起きることがあります。

たとえば、[Tooltip](https://mui.com/material-ui/react-tooltip/)コンポーネントが生成する`tooltip`にスタイルを当てようとする場合は、DOMの階層の外にレンダーされる要素へ`className`のプロパティを渡す必要があります。回避する方法を次の例で示します。

```jsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';

const StyledTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))`
  & .MuiTooltip-tooltip {
    background: navy;
  }
`;
```

デモ「StyledComponentsPortal」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#portals)）

```html-embed
<div class="mui-demo"><span class="x0" aria-label="I am navy" role="button" style="text-align: center;">Styled tooltip</span></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<StyledTooltip title="I am navy">
  <Button variant="contained" color="primary">
    Styled tooltip
  </Button>
</StyledTooltip>
```

:::details StyledComponentsPortal.tsx（コードの全体、22行）
```tsx:StyledComponentsPortal.tsx
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import type { TooltipProps } from '@mui/material/Tooltip';
import Tooltip from '@mui/material/Tooltip';

const StyledTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} classes={{ popper: className }} />
))`
  & .MuiTooltip-tooltip {
    background: navy;
  }
`;

export default function StyledComponentsPortal() {
  return (
    <StyledTooltip title="I am navy">
      <Button variant="contained" color="primary">
        Styled tooltip
      </Button>
    </StyledTooltip>
  );
}
```
:::

## CSS Modules

![stars](https://img.shields.io/github/stars/css-modules/css-modules.svg?style=social&label=Star)

[このスタイルの方法](https://github.com/css-modules/css-modules)がどのくらい使われているかを知るのは困難です。使われるかどうかが、利用者の使うバンドラーに左右されるためです。

デモ「StyledComponents」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/interoperability/#css-modules)）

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

[![Edit Button](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/p/sandbox/css-modules-nuyg8)

```css:CssModulesSlider.module.css
.slider {
  color: #20b2aa;
}

.slider:hover {
  color: #2e8b57;
}
```

```jsx:CssModulesSlider.js
import * as React from 'react';
import Slider from '@mui/material/Slider';
// webpack, Parcel or else will inject the CSS into the page
import styles from './CssModulesSlider.module.css';

export default function CssModulesSlider() {
  return (
    <div>
      <Slider defaultValue={30} />
      <Slider defaultValue={30} className={styles.slider} />
    </div>
  );
}
```

### CSSを差し込む順番（CSS injection order）

注：多くのCSS-in-JSの方法は、スタイルをHTMLの`<head>`の末尾に差し込みます。そのため、自分で書いたスタイルよりMaterial UIのスタイルが優先されます。!importantを使わずに済ませるには、CSSを差し込む順番を変える必要があります。Material UIでの変え方を次の例で示します。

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

注：Emotionを使っていて、アプリに独自のキャッシュを置いている場合は、そのキャッシュがMaterial UIのキャッシュより優先されます。差し込む順番を正しく保つには、`prepend`のオプションを使います。

```jsx
import * as React from 'react';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';

const cache = createCache({
  key: 'css',
  prepend: true,
});

export default function CssModulesPriority() {
  return (
    <CacheProvider value={cache}>
      {/* Your component tree. Now you can override Material UI's styles. */}
    </CacheProvider>
  );
}
```

注：styled-componentsで`StyleSheetManager`と独自の`target`を使っている場合は、そのtargetがHTMLの`<head>`の最初の要素になるようにしてください。例として、`@mui/styled-engine-sc`パッケージにある[`StyledEngineProvider`](https://github.com/mui/material-ui/blob/-/packages/mui-styled-engine-sc/src/StyledEngineProvider/StyledEngineProvider.js)の実装を参照してください。

### 内側の要素（Deeper elements）

Sliderにスタイルを当てるときは、thumbのような子の要素を指定する必要が出てくることがあります。Material UIのコンポーネントは、子の要素に高い詳細度を使うことがよくあります（たとえば`.parent .child`）。CSS Modulesはクラス名の範囲を限定するので、生成されるクラス名はMaterial UIのクラス名と一致しません。

CSS ModulesからMaterial UIのクラスにスタイルを当てるには、`:global`セレクターを使います。

#### `:global`を使う（Using `:global`）

```css:CssModulesSliderDeep1.module.css
.slider {
  color: #20b2aa;
}

.slider:hover {
  color: #2e8b57;
}

.slider :global(.MuiSlider-thumb) {
  border-radius: 1px;
}
```

```jsx:CssModulesSliderDeep1.js
import * as React from 'react';
import Slider from '@mui/material/Slider';
// webpack, Parcel or else will inject the CSS into the page
import styles from './CssModulesSliderDeep1.module.css';

export default function CssModulesSliderDeep1() {
  return (
    <div>
      <Slider defaultValue={30} />
      <Slider defaultValue={30} className={styles.slider} />
    </div>
  );
}
```

#### `slotProps`を使う（Using `slotProps`）

```css:CssModulesSliderDeep2.module.css
.slider {
  color: #20b2aa;
}

.slider:hover {
  color: #2e8b57;
}

.slider .thumb {
  border-radius: 1px;
}
```

```jsx:CssModulesSliderDeep2.js
import * as React from 'react';
import Slider from '@mui/material/Slider';
// webpack, Parcel or else will inject the CSS into the page
import styles from './CssModulesSliderDeep2.module.css';

export default function CssModulesSliderDeep2() {
  return (
    <div>
      <Slider defaultValue={30} />
      <Slider
        defaultValue={30}
        className={styles.slider}
        slotProps={{ thumb: { className: styles.thumb } }}
      />
    </div>
  );
}
```
