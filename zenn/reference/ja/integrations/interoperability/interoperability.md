---
title: "スタイルのライブラリとの併用（Style library interoperability）"
original: "Style library interoperability"
---

# スタイルのライブラリとの併用（Style library interoperability）

<p class="description">Material UIが提供するEmotionをもとにしたスタイルの仕組みを使えますが、素のCSSからstyled-componentsまで、すでに使い慣れている方法を使うこともできます。</p>

このガイドでは、よく使われる代わりの方法を説明します。ここで使う考え方は、ほかのライブラリにも応用できます。次のスタイルの方法について例があります。

- [Plain CSS](#plain-css)
- [Global CSS](#global-css)
- [Styled Components](#styled-components)
- [CSS Modules](#css-modules)
- [Emotion](#emotion)
- [Tailwind CSS v3](#tailwind-css-v3)
- [~~JSS~~ TSS](#jss-tss)

:::annot
このページの要点
- 素のCSS、グローバルなCSS、CSS Modules、Tailwind CSS v3では、`StyledEngineProvider`の`injectFirst`でMaterial UIのスタイルを`<head>`の先頭に入れ、!importantなしで上書きできるようにします
- 子の要素（Sliderのthumbなど）は、`.MuiSlider-thumb`のようなクラス名を親のクラス名と組み合わせるか、`slotProps`で自分のクラス名を渡して指定します
- CSS Modulesでは、Material UIのクラス名（`.Mui-selected`など）を`:global`で指定します
- styled-componentsとEmotionでは、Material UIのテーマプロバイダーに渡したテーマを`styled()`の中で使えます
- JSSは使えなくなりました。`makeStyles`の形のAPIを使いたいときは`tss-react`を使います
:::

## プレーンなCSS（Plain CSS）

特別なことはせず、素のCSSだけを使います。

{{"demo": "StyledComponents.js", "hideToolbar": true, "anchorId": null}}

[![Edit Button](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/p/sandbox/plain-css-fdue7)

```css title="PlainCssSlider.css"
.slider {
  color: #20b2aa;
}

.slider:hover {
  color: #2e8b57;
}
```

```jsx title="PlainCssSlider.css"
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

:::annot
補足：原文では2つめのコードの題が`PlainCssSlider.css`になっていますが、中身はJavaScriptのコンポーネントです。ほかの節の書き方に合わせると`PlainCssSlider.js`のはずです（根拠：このページのGlobal CSSとCSS Modulesの節のコードの題）。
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

:::annot
補足：`StyledEngineProvider`には`injectFirst`のほかに`enableCssLayer`というpropもあります。これを使うと、Material UIのスタイルをCSSのカスケードレイヤーに入れ、差し込む順番ではなくレイヤーで優先順位を決められます（根拠：公式のCSS Layersのページ、v9.6.0の`StyledEngineProvider`の型）。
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

:::annot
補足：`.MuiSlider-thumb`のクラス名は、コンポーネントの名前（`Slider`）とスロットの名前（`thumb`）からできています。スタイルを当てるときは、生成されたクラス名（`css-`で始まるもの）ではなく、この固定のクラス名を指定します（根拠：公式のHow to customizeのページ）。
:::

次の例では、Slider自体に独自のスタイルを当てたうえで、Sliderの`thumb`のスタイルを上書きしています。

{{"demo": "StyledComponentsDeep.js", "hideToolbar": true, "anchorId": null}}

```css title="PlainCssSliderDeep1.css"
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

```jsx title="PlainCssSliderDeep1.js"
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

```css title="PlainCssSliderDeep2.css"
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

```jsx title="PlainCssSliderDeep2.js"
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

```css title="GlobalCssSlider.css"
.MuiSlider-root {
  color: #20b2aa;
}

.MuiSlider-root:hover {
  color: #2e8b57;
}
```

```jsx title="GlobalCssSlider.js"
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

{{"demo": "StyledComponentsDeep.js", "hideToolbar": true, "anchorId": null}}

```css title="GlobalCssSliderDeep.css"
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

```jsx title="GlobalCssSliderDeep.js"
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

Material UIのコンポーネントは、既定ではEmotionをスタイルエンジンとして使います。styled-componentsを使いたい場合は、[styled-componentsのガイド](/material-ui/integrations/styled-components/)に従ってアプリを設定してください。

この方法を取ると、バンドルの大きさが減り、CSSを差し込む順番を設定する必要もなくなります。

スタイルエンジンを正しく設定したあとは、`@mui/material/styles`の[`styled()`](/system/styled/)ユーティリティを使い、テーマを直接参照できます。

{{"demo": "StyledComponents.js", "hideToolbar": true}}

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

{{"demo": "StyledComponentsDeep.js", "defaultCodeOpen": true}}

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

:::warning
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

{{"demo": "StyledComponentsTheme.js"}}

### ポータル（Portals）

[Portal](/material-ui/react-portal/)コンポーネントは、親のコンポーネントのDOMの階層の外にあるDOMノードへ子をレンダーする方法を、標準の機能として提供します。styled-componentsがCSSの範囲を限定する仕組みのため、スタイルが当たらない問題が起きることがあります。

たとえば、[Tooltip](/material-ui/react-tooltip/)コンポーネントが生成する`tooltip`にスタイルを当てようとする場合は、DOMの階層の外にレンダーされる要素へ`className`のプロパティを渡す必要があります。回避する方法を次の例で示します。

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

{{"demo": "StyledComponentsPortal.js"}}

## CSS Modules

![stars](https://img.shields.io/github/stars/css-modules/css-modules.svg?style=social&label=Star)

[このスタイルの方法](https://github.com/css-modules/css-modules)がどのくらい使われているかを知るのは困難です。使われるかどうかが、利用者の使うバンドラーに左右されるためです。

{{"demo": "StyledComponents.js", "hideToolbar": true, "anchorId": null}}

[![Edit Button](https://codesandbox.io/static/img/play-codesandbox.svg)](https://codesandbox.io/p/sandbox/css-modules-nuyg8)

```css title="CssModulesSlider.module.css"
.slider {
  color: #20b2aa;
}

.slider:hover {
  color: #2e8b57;
}
```

```jsx title="CssModulesSlider.js"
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

```css title="CssModulesSliderDeep1.module.css"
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

```jsx title="CssModulesSliderDeep1.js"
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

```css title="CssModulesSliderDeep2.module.css"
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

```jsx title="CssModulesSliderDeep2.js"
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

### CSS ModulesでMaterial UIの状態のクラスを指定する（Targeting Material UI state classes with CSS Modules）

Material UIは、コンポーネントの状態を示すのにグローバルなクラス名を使います（たとえば`.Mui-selected`、`.Mui-disabled`）。CSS Modulesはスタイルの範囲をそのファイルの中に限定するので、こうしたグローバルな状態のクラスを指定するには`:global`が必要です。

Material UIの状態のクラスに応じて条件つきでスタイルを当てる方法を、次に示します。

```css title="MyList.module.css"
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

```jsx title="CssModulesSliderCustomPseudoClasses.js"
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

:::annot
補足：状態のクラスには、`.Mui-selected`と`.Mui-disabled`のほかに、`.Mui-active`、`.Mui-checked`、`.Mui-error`、`.Mui-expanded`、`.Mui-focused`などがあります。一覧は公式のHow to customizeのページの「State classes」の節にあります（根拠：公式のHow to customizeのページ）。
:::

## Emotion

![stars](https://img.shields.io/github/stars/emotion-js/emotion.svg?style=social&label=Star)
![npm](https://img.shields.io/npm/dm/@emotion/react.svg)

### `css` prop（The `css` prop）

Emotionの`css()`メソッドは、Material UIと問題なく組み合わせて使えます。

{{"demo": "EmotionCSS.js", "defaultCodeOpen": true}}

### テーマ（Theme）

styled componentsとまったく同じように動きます。[同じガイドを使えます](/material-ui/integrations/interoperability/#styled-components)。

### `styled()` API（The `styled()` API）

styled componentsとまったく同じように動きます。[同じガイドを使えます](/material-ui/integrations/interoperability/#styled-components)。

## Tailwind CSS v3

![stars](https://img.shields.io/github/stars/tailwindlabs/tailwindcss.svg?style=social&label=Star)
![npm](https://img.shields.io/npm/dm/tailwindcss)

:::info
Tailwind CSS v4については、[v4の統合のガイド](/material-ui/integrations/tailwindcss/tailwindcss-v4/)を参照してください。
:::

### 準備（Setup）

<!-- #target-branch-reference -->

Material UIのコンポーネントでTailwind CSSを使うには、ViteとTypeScriptで作った[例のプロジェクト](https://github.com/mui/material-ui/tree/v9.x/examples/material-ui-vite-tailwind-ts)を複製するところから始められます。ほかのフレームワークを使っている場合や、プロジェクトをすでに用意してある場合は、次の手順に従ってください。

1. https://v3.tailwindcss.com/docs/installation/framework-guides の手順に従って、プロジェクトにTailwind CSSを加えます。
2. [Tailwind CSSのpreflight](https://v3.tailwindcss.com/docs/preflight)のスタイルを外し、代わりにMaterial UIのpreflight（[CssBaseline](/material-ui/react-css-baseline/)）を使うようにします。

```diff title="tailwind.config.js"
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

```diff title="tailwind.config.js"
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

Material UIが使うCSSの大部分は詳細度が1なので、この`important`のプロパティは本来は要りません。ただし、いくつかの特殊な場合に、Material UIはTailwind CSSに勝つ入れ子のCSSセレクターを使います。この手順は、[内側の要素](#deeper-elements-5)をTailwindのユーティリティクラスでいつでもカスタマイズできるようにするためのものです。このオプションの詳細は https://v3.tailwindcss.com/docs/configuration#selector-strategy にあります。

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

{{"demo": "StyledComponents.js", "hideToolbar": true, "anchorId": null}}

[![Edit on StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/edit/github-ndkshy?file=pages%2Findex.tsx)

```jsx title="index.tsx"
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

{{"demo": "StyledComponentsDeep.js", "hideToolbar": true, "anchorId": null}}

```jsx title="SliderThumbOverrides.tsx"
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

```jsx title="SliderPseudoStateOverrides.tsx"
import * as React from 'react';
import Slider from '@mui/material/Slider';

export default function SliderThumbOverrides() {
  return <Slider defaultValue={30} classes={{ active: 'shadow-none' }} />;
}
```

## ~~JSS~~ TSS

[JSS](https://cssinjs.org/)自体はMaterial UIでサポートされなくなりました。ただし、[`react-jss`](https://codesandbox.io/p/sandbox/j3l06yyqpw)が提供していたフックを使うAPI（`makeStyles` → `useStyles`）が好みであれば、[`tss-react`](https://github.com/garronej/tss-react)を選べます。

[TSS](https://docs.tss-react.dev)はMaterial UIとよく組み合わさり、JSSより良いTypeScriptのサポートがあります。

:::info
`@material-ui/core`（v4）から`@mui/material`（v5）へ上げる場合は、移行ガイドの[tss-reactの節](/material-ui/migration/migrating-from-jss/#2-use-tss-react)を参照してください。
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

:::info
使われていないクラスを見つける[ESLintのプラグイン](https://docs.tss-react.dev/detecting-unused-classes)があります。
:::

:::warning
`@emotion/styled`はプロジェクトの依存パッケージに残してください。直接使うことがなくても、`@mui/material`のpeer dependencyです。
:::
