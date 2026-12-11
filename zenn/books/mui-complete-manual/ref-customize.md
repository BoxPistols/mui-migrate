---
title: "カスタマイズ：カスタマイズの方法とコンポーネントの構造の上書き（1/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [How to customize](https://mui.com/material-ui/customization/how-to-customize/)
- [Overriding component structure](https://mui.com/material-ui/customization/overriding-component-structure/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# カスタマイズの方法（How to customize）

用途に合わせたいくつかの方法を使い分けて、Material UIのコンポーネントをカスタマイズする方法を説明します。

Material UIには、コンポーネントのスタイルをカスタマイズする方法がいくつかあります。どれが最適かは、それぞれの状況によって決まります。対象の狭いものから広いものの順に、次の選択肢があります。

1. [一度だけのカスタマイズ](#1.-%E4%B8%80%E5%BA%A6%E3%81%A0%E3%81%91%E3%81%AE%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%EF%BC%881.-one-off-customization%EF%BC%89)
1. [再利用できるコンポーネント](#2.-%E5%86%8D%E5%88%A9%E7%94%A8%E3%81%A7%E3%81%8D%E3%82%8B%E3%82%B3%E3%83%B3%E3%83%9D%E3%83%BC%E3%83%8D%E3%83%B3%E3%83%88%EF%BC%882.-reusable-component%EF%BC%89)
1. [テーマでの全体の上書き](#3.-%E3%83%86%E3%83%BC%E3%83%9E%E3%81%A7%E3%81%AE%E5%85%A8%E4%BD%93%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%883.-global-theme-overrides%EF%BC%89)
1. [CSSでの全体の上書き](#4.-css%E3%81%A7%E3%81%AE%E5%85%A8%E4%BD%93%E3%81%AE%E4%B8%8A%E6%9B%B8%E3%81%8D%EF%BC%884.-global-css-override%EF%BC%89)

:::message
【この本の注釈】このページの要点
- 1つのインスタンスだけを変えるなら`sx` prop、何か所でも同じ上書きを使うなら`styled()`で作ったコンポーネントを使います
- コンポーネントの一部分は`.MuiSlider-thumb`のような`Mui[コンポーネント名]-[スロット名]`のクラス名で指定します
- `.Mui-selected`などの状態のクラスは、必ずコンポーネントのクラスと組み合わせて指定します
- アプリ全体のそろえ方はテーマの上書き、HTMLの要素への全体のスタイルは`GlobalStyles`か`MuiCssBaseline`の上書きで当てます
:::

:::message
[Material UIのスタイルのエージェントスキル](https://github.com/mui/material-ui/tree/master/skills/material-ui-styling)を使うと、`sx`、`styled()`、テーマの上書き、グローバルなCSSのどれを選ぶかについての手引きを、AIのコーディングアシスタントに渡せます。
:::

## 1. 一度だけのカスタマイズ（1. One-off customization）

コンポーネントの1つのインスタンスだけのスタイルを変えるには、次の方法のどれかを使えます。

### `sx` prop（The `sx` prop）

ほとんどの場合、コンポーネントの1つのインスタンスにスタイルの上書きを加えるには、[`sx` prop](https://mui.com/system/getting-started/the-sx-prop/)が最適です。Material UIのすべてのコンポーネントで使えます。

デモ「SxProp」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#the-sx-prop)）

```html-embed
<div class="mui-demo"><span class="x0"><span class="x1"></span><span class="x2" style="left: 0%; width: 30%;"></span><span data-index="0" class="x3" style="left: 30%;"></span></span></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-success-main:#2e7d32;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-success-main:#66bb6a;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;width:300px;color:var(--mui-palette-success-main)}.x1,.x2{display:block;position:absolute;border-radius:inherit}.x1{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x2{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x3{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x0{padding:20px 0}}@media (forced-colors: active){.x1{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.x3{border:1px solid ButtonBorder}}.x3::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x3::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<Slider defaultValue={30} sx={{ width: 300, color: 'success.main' }} />
```

:::details SxProp.tsx（コードの全体、5行）
```tsx:SxProp.tsx
import Slider from '@mui/material/Slider';

export default function SxProp() {
  return <Slider defaultValue={30} sx={{ width: 300, color: 'success.main' }} />;
}
```
:::

### 入れ子のコンポーネントのスタイルを上書きする（Overriding nested component styles）

コンポーネントの特定の部分をカスタマイズするには、`sx` propの中で、Material UIが付けるクラス名を使えます。例として、`Slider`コンポーネントのつまみを円から四角に変えたいとします。

まず、ブラウザの開発者ツールで、上書きしたいコンポーネントのスロットのクラスを調べます。

Material UIがDOMに挿入するスタイルは、すべて[決まった形に従う](https://v6.mui.com/system/styles/advanced/#class-names)クラス名に基づいています。その形は`[hash]-Mui[Component name]-[name of the slot]`です。

この例では、スタイルは`.css-ae2u5c-MuiSlider-thumb`で当てられていますが、実際に対象にする必要があるのは`.MuiSlider-thumb`だけです。ここで`Slider`はコンポーネント、`thumb`はスロットです。このクラス名を使って`sx` propの中にCSSのセレクター（`& .MuiSlider-thumb`）を書き、上書きを加えます。

![dev-tools](https://mui.com/static/images/customization/dev-tools.png)

デモ「DevTools」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#overriding-nested-component-styles)）

```html-embed
<div class="mui-demo"><span class="x0"><span class="x1"></span><span class="x2" style="left: 0%; width: 30%;"></span><span data-index="0" class="MuiSlider-thumb MuiSlider-thumb x3" style="left: 30%;"></span></span></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-success-main:#2e7d32;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-success-main:#66bb6a;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;width:300px;color:var(--mui-palette-success-main)}.x1,.x2{display:block;position:absolute;border-radius:inherit}.x1{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x2{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x3{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x0{padding:20px 0}}.x0 .MuiSlider-thumb{border-radius:1px}@media (forced-colors: active){.x1{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.x3{border:1px solid ButtonBorder}}.x3::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x3::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<Slider
  defaultValue={30}
  sx={{
    width: 300,
    color: 'success.main',
    '& .MuiSlider-thumb': {
      borderRadius: '1px',
    },
  }}
/>
```

:::details DevTools.tsx（コードの全体、16行）
```tsx:DevTools.tsx
import Slider from '@mui/material/Slider';

export default function DevTools() {
  return (
    <Slider
      defaultValue={30}
      sx={{
        width: 300,
        color: 'success.main',
        '& .MuiSlider-thumb': {
          borderRadius: '1px',
        },
      }}
    />
  );
}
```
:::

:::message alert
これらのクラス名は安定していないので、CSSのセレクターとしては使えません。
:::

:::message
【この本の注釈】補足：上の注意書きが指しているのは、`css-ae2u5c`のようなハッシュを含むクラス名です。前の段落のとおり、対象にするのはハッシュを除いた`.MuiSlider-thumb`のほうです。各コンポーネントは、これらのクラス名を`sliderClasses`のようなオブジェクトとしても公開していて、`sliderClasses.thumb`のように参照できます（根拠：MUI v9.6.0の型`@mui/material/Slider`の`sliderClasses`）。
:::

### クラス名でスタイルを上書きする（Overriding styles with class names）

独自のクラスでコンポーネントのスタイルを上書きしたい場合は、どのコンポーネントにもある`className` propを使えます。コンポーネントの特定の部分のスタイルを上書きするには、[`sx` propの節](#sx-prop%EF%BC%88the-sx-prop%EF%BC%89)の中の前の節「入れ子のコンポーネントのスタイルを上書きする」で説明したように、Material UIが付けるグローバルなクラスを使います。

いろいろなスタイルのライブラリでこの方法を使う例は、[スタイルのライブラリとの相互運用](https://mui.com/material-ui/integrations/interoperability/)のガイドを見てください。

### 状態のクラス（State classes）

ホバー、フォーカス、無効、選択などの状態は、高いCSSの詳細度でスタイルが当てられています。これらをカスタマイズするには、詳細度を上げる必要があります。

次は、無効の状態と`Button`コンポーネントで、疑似クラス（`:disabled`）を使う例です。

```css
.Button {
  color: black;
}

/* Increase the specificity */
.Button:disabled {
  color: white;
}
```

```jsx
<Button disabled className="Button">
```

状態がWebの仕様に存在しないため、CSSの疑似クラスをいつも使えるとは限りません。`MenuItem`コンポーネントとその選択の状態を例にとります。この場合は、CSSの疑似クラスと同じように働く、Material UIの「状態のクラス」を使えます。`MenuItem`コンポーネントの特別な状態をカスタマイズするには、グローバルなクラス名`.Mui-selected`を対象にします。

```css
.MenuItem {
  color: black;
}

/* Increase the specificity */
.MenuItem.Mui-selected {
  color: blue;
}
```

```jsx
<MenuItem selected className="MenuItem">
```

この話題について詳しく知りたい場合は、[CSSの詳細度についてのMDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Cascade/Specificity)を見ることを勧めます。

#### コンポーネントの1つの状態を上書きするのに、なぜ詳細度を上げる必要があるのか（Why do I need to increase specificity to override one component state?）

CSSの疑似クラスは詳細度が高くなっています。ネイティブの要素とそろえるために、Material UIの状態のクラスはCSSの疑似クラスと同じ詳細度を持ち、個々のコンポーネントの状態を対象にできるようにしています。

#### Material UIで使える独自の状態のクラスは何か（What custom state classes are available in Material UI?）

Material UIが生成する、次の[グローバルなクラス名](https://v6.mui.com/system/styles/advanced/#class-names)を使えます。

| 状態 | グローバルなクラス名 |
| :------------ | :------------------ |
| active | `.Mui-active` |
| checked | `.Mui-checked` |
| completed | `.Mui-completed` |
| disabled | `.Mui-disabled` |
| error | `.Mui-error` |
| expanded | `.Mui-expanded` |
| focus visible | `.Mui-focusVisible` |
| focused | `.Mui-focused` |
| readOnly | `.Mui-readOnly` |
| required | `.Mui-required` |
| selected | `.Mui-selected` |

:::message alert
状態のクラス名に直接スタイルを当てないでください。すべてのコンポーネントに影響し、どんな副作用が出るか分かりません。状態のクラスは、必ずコンポーネントと組み合わせて対象にしてください。
:::

```css
/* ❌ NOT OK */
.Mui-error {
  color: red;
}

/* ✅ OK */
.MuiOutlinedInput-root.Mui-error {
  color: red;
}
```

## 2. 再利用できるコンポーネント（2. Reusable component）

アプリケーションのいろいろな場所で同じ上書きを使い回すには、[`styled()`](https://mui.com/system/styled/)ユーティリティーで再利用できるコンポーネントを作ります。

デモ「StyledCustomization」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#2-reusable-component)）

```html-embed
<div class="mui-demo"><span class="x0"><span class="x1"></span><span class="x2" style="left: 0%; width: 30%;"></span><span data-index="0" class="x3" style="left: 30%;"></span></span></div><style>:root{--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;width:300px;color:#2e7d32}.x1,.x2{display:block;position:absolute;border-radius:inherit}.x1{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x2{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.x3{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (pointer: coarse){.x0{padding:20px 0}}@media (forced-colors: active){.x1{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.x3{border:1px solid ButtonBorder}}.x3::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.x3::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<SuccessSlider defaultValue={30} />
```

:::details StyledCustomization.tsx（コードの全体、20行）
```tsx:StyledCustomization.tsx
import type { SliderProps } from '@mui/material/Slider';
import Slider from '@mui/material/Slider';
import { alpha, styled } from '@mui/material/styles';

const SuccessSlider = styled(Slider)<SliderProps>(({ theme }) => ({
  width: 300,
  color: theme.palette.success.main,
  '& .MuiSlider-thumb': {
    '&:hover, &.Mui-focusVisible': {
      boxShadow: `0px 0px 0px 8px ${alpha(theme.palette.success.main, 0.16)}`,
    },
    '&.Mui-active': {
      boxShadow: `0px 0px 0px 14px ${alpha(theme.palette.success.main, 0.16)}`,
    },
  },
}));

export default function StyledCustomization() {
  return <SuccessSlider defaultValue={30} />;
}
```
:::

### 動的な上書き（Dynamic overrides）

`styled()`ユーティリティーを使うと、コンポーネントのpropsに基づく動的なスタイルを加えられます。これは「動的なCSS」か「CSS変数」で行えます。

#### 動的なCSS（Dynamic CSS）

:::message alert
TypeScriptを使っている場合は、新しいコンポーネントのpropの型を更新する必要があります。
:::

デモ「DynamicCSS」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#dynamic-overrides)）

```html-embed
<div class="mui-demo"><label class="x0"><span class="x1"><span class="x2"><input role="switch" class="MuiSwitch-input x3" type="checkbox" style=""><span class="x4"></span></span><span class="x5"></span></span><span class="x6">Success</span></label><span class="x7"><span class="x8"></span><span class="x9" style="left: 0%; width: 30%;"></span><span data-index="0" class="xa" style="left: 30%;"></span></span></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x2,.x1{display:inline-flex}.x0,.x2{align-items:center}.x0{vertical-align:middle;margin-left:-11px;margin-right:16px}.x2{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x1{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x3,.xa{position:absolute}.x3{opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xa{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.x4{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.x5{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x7{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;margin-top:var(--mui-spacing);width:300px;margin-top:var(--mui-spacing)}.x8,.x9{display:block;position:absolute;border-radius:inherit}.x8{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x9{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2 .MuiSwitch-input{left:-100%;width:300%}@media (forced-colors: active){.x5{box-sizing:border-box;border:1px solid ButtonBorder}}@media (pointer: coarse){.x7{padding:20px 0}}@media (forced-colors: active){.x8{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.xa{border:1px solid ButtonBorder}}.xa::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.xa::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<React.Fragment>
  <FormControlLabel
    control={
      <Switch
        checked={success}
        onChange={handleChange}
        color="primary"
        value="dynamic-class-name"
      />
    }
    label="Success"
  />
  <StyledSlider success={success} defaultValue={30} sx={{ mt: 1 }} />
</React.Fragment>
```

:::details DynamicCSS.tsx（コードの全体、57行）
```tsx:DynamicCSS.tsx
import * as React from 'react';
import { alpha, styled } from '@mui/material/styles';
import type { SliderProps } from '@mui/material/Slider';
import Slider from '@mui/material/Slider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

interface StyledSliderProps extends SliderProps {
  success?: boolean;
}

const StyledSlider = styled(Slider, {
  shouldForwardProp: (prop) => prop !== 'success',
})<StyledSliderProps>(({ theme }) => ({
  width: 300,
  variants: [
    {
      props: ({ success }) => success,
      style: {
        color: theme.palette.success.main,
        '& .MuiSlider-thumb': {
          [`&:hover, &.Mui-focusVisible`]: {
            boxShadow: `0px 0px 0px 8px ${alpha(theme.palette.success.main, 0.16)}`,
          },
          [`&.Mui-active`]: {
            boxShadow: `0px 0px 0px 14px ${alpha(theme.palette.success.main, 0.16)}`,
          },
        },
      },
    },
  ],
}));

export default function DynamicCSS() {
  const [success, setSuccess] = React.useState(false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSuccess(event.target.checked);
  };

  return (
    <React.Fragment>
      <FormControlLabel
        control={
          <Switch
            checked={success}
            onChange={handleChange}
            color="primary"
            value="dynamic-class-name"
          />
        }
        label="Success"
      />
      <StyledSlider success={success} defaultValue={30} sx={{ mt: 1 }} />
    </React.Fragment>
  );
}
```
:::

```tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Slider, { SliderProps } from '@mui/material/Slider';

interface StyledSliderProps extends SliderProps {
  success?: boolean;
}

const StyledSlider = styled(Slider, {
  shouldForwardProp: (prop) => prop !== 'success',
})<StyledSliderProps>(({ success, theme }) => ({
  ...(success &&
    {
      // the overrides added when the new prop is used
    }),
}));
```

#### CSS変数（CSS variables）

デモ「DynamicCSSVariables」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#dynamic-overrides)）

```html-embed
<div class="mui-demo"><label class="x0"><span class="x1"><span class="x2"><input role="switch" class="MuiSwitch-input x3" type="checkbox" style=""><span class="x4"></span></span><span class="x5"></span></span><span class="x6">Success</span></label><span class="x7" style="--color: #1976d2; --box-shadow: rgb(25, 118, 210, .16);"><span class="x8"></span><span class="x9" style="left: 0%; width: 30%;"></span><span data-index="0" class="xa" style="left: 30%;"></span></span></div><style>:root{--mui-spacing:8px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x2,.x1{display:inline-flex}.x0,.x2{align-items:center}.x0{vertical-align:middle;margin-left:-11px;margin-right:16px}.x2{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x1{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x3,.xa{position:absolute}.x3{opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xa{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.x4{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.x5{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x7{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;width:300px;color:var(--color);margin-top:var(--mui-spacing)}.x8,.x9{display:block;position:absolute;border-radius:inherit}.x8{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.x9{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2 .MuiSwitch-input{left:-100%;width:300%}@media (forced-colors: active){.x5{box-sizing:border-box;border:1px solid ButtonBorder}}@media (pointer: coarse){.x7{padding:20px 0}}@media (forced-colors: active){.x8{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.xa{border:1px solid ButtonBorder}}.xa::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.xa::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}</style>
```

```tsx
<React.Fragment>
  <FormControlLabel
    control={
      <Switch
        checked={vars === successVars}
        onChange={handleChange}
        color="primary"
        value="dynamic-class-name"
      />
    }
    label="Success"
  />
  <CustomSlider style={vars} defaultValue={30} sx={{ mt: 1 }} />
</React.Fragment>
```

:::details DynamicCSSVariables.tsx（コードの全体、53行）
```tsx:DynamicCSSVariables.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Slider from '@mui/material/Slider';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

const CustomSlider = styled(Slider)({
  width: 300,
  color: 'var(--color)',
  '& .MuiSlider-thumb': {
    [`&:hover, &.Mui-focusVisible`]: {
      boxShadow: '0px 0px 0px 8px var(--box-shadow)',
    },
    [`&.Mui-active`]: {
      boxShadow: '0px 0px 0px 14px var(--box-shadow)',
    },
  },
});

const successVars = {
  '--color': '#4caf50',
  '--box-shadow': 'rgb(76, 175, 80, .16)',
} as React.CSSProperties;

const defaultVars = {
  '--color': '#1976d2',
  '--box-shadow': 'rgb(25, 118, 210, .16)',
} as React.CSSProperties;

export default function DynamicCSSVariables() {
  const [vars, setVars] = React.useState<React.CSSProperties>(defaultVars);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setVars(event.target.checked ? successVars : defaultVars);
  };

  return (
    <React.Fragment>
      <FormControlLabel
        control={
          <Switch
            checked={vars === successVars}
            onChange={handleChange}
            color="primary"
            value="dynamic-class-name"
          />
        }
        label="Success"
      />
      <CustomSlider style={vars} defaultValue={30} sx={{ mt: 1 }} />
    </React.Fragment>
  );
}
```
:::

## 3. テーマでの全体の上書き（3. Global theme overrides）

Material UIには、ユーザーインターフェースのすべてのコンポーネントの間でスタイルの一貫性を保つためのテーマの道具があります。詳しくは、[コンポーネントのテーマのカスタマイズ](https://mui.com/material-ui/customization/theme-components/)のページを見てください。

## 4. CSSでの全体の上書き（4. Global CSS override）

一部のHTMLの要素に全体の基本のスタイルを加えるには、`GlobalStyles`コンポーネントを使います。次は、`h1`要素のスタイルを上書きする例です。

デモ「GlobalCssOverride」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#4-global-css-override)）

```html-embed
<div class="mui-demo"><h1>Grey h1 element</h1></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}h1{color:grey}</style>
```

```tsx
<React.Fragment>
  <GlobalStyles styles={{ h1: { color: 'grey' } }} />
  <h1>Grey h1 element</h1>
</React.Fragment>
```

:::details GlobalCssOverride.tsx（コードの全体、11行）
```tsx:GlobalCssOverride.tsx
import * as React from 'react';
import GlobalStyles from '@mui/material/GlobalStyles';

export default function GlobalCssOverride() {
  return (
    <React.Fragment>
      <GlobalStyles styles={{ h1: { color: 'grey' } }} />
      <h1>Grey h1 element</h1>
    </React.Fragment>
  );
}
```
:::

`GlobalStyles`コンポーネントの`styles` propは、テーマを参照する必要がある場合のために、コールバックにも対応しています。

デモ「GlobalCssOverrideTheme」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#4-global-css-override)）

```html-embed
<div class="mui-demo"><h1>Grey h1 element</h1></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}h1{color:#1976d2}</style>
```

```tsx
<React.Fragment>
  <GlobalStyles
    styles={(theme) => ({
      h1: { color: theme.palette.primary.main },
    })}
  />
  <h1>Grey h1 element</h1>
</React.Fragment>
```

:::details GlobalCssOverrideTheme.tsx（コードの全体、15行）
```tsx:GlobalCssOverrideTheme.tsx
import * as React from 'react';
import GlobalStyles from '@mui/material/GlobalStyles';

export default function GlobalCssOverrideTheme() {
  return (
    <React.Fragment>
      <GlobalStyles
        styles={(theme) => ({
          h1: { color: theme.palette.primary.main },
        })}
      />
      <h1>Grey h1 element</h1>
    </React.Fragment>
  );
}
```
:::

:::message alert
`GlobalStyles`の値は、そのままスタイルシートに書き込まれます。値が利用者の入力から来る場合は、先に検証してください。[`sx`の動的な値](https://mui.com/system/getting-started/the-sx-prop/#dynamic-values)を見てください。
:::

基本のスタイルを設定するのにすでに[CssBaseline](https://mui.com/material-ui/react-css-baseline/)コンポーネントを使っている場合は、これらのグローバルなスタイルを、このコンポーネントへの上書きとして加えることもできます。この方法で同じことをするには、次のようにします。

デモ「OverrideCssBaseline」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#4-global-css-override)）

```html-embed
<div class="mui-demo"><h1>Grey h1 element</h1></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:rgba(0,0,0,0.87);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:#fff}body::backdrop{background-color:#fff}h1{color:grey}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <CssBaseline />
  <h1>Grey h1 element</h1>
</ThemeProvider>
```

:::details OverrideCssBaseline.tsx（コードの全体、23行）
```tsx:OverrideCssBaseline.tsx
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        h1 {
          color: grey;
        }
      `,
    },
  },
});

export default function OverrideCssBaseline() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <h1>Grey h1 element</h1>
    </ThemeProvider>
  );
}
```
:::

`MuiCssBaseline`コンポーネントのスロットの`styleOverrides`のキーも、テーマを参照できるコールバックに対応しています。この方法で同じことをするには、次のようにします。

デモ「OverrideCallbackCssBaseline」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/how-to-customize/#4-global-css-override)）

```html-embed
<div class="mui-demo"><h1>h1 element</h1></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:rgba(0,0,0,0.87);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:#fff}body::backdrop{background-color:#fff}h1{color:#ff0000}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <CssBaseline />
  <h1>h1 element</h1>
</ThemeProvider>
```

:::details OverrideCallbackCssBaseline.tsx（コードの全体、28行）
```tsx:OverrideCallbackCssBaseline.tsx
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    success: {
      main: '#ff0000',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (themeParam) => `
        h1 {
          color: ${themeParam.palette.success.main};
        }
      `,
    },
  },
});

export default function OverrideCallbackCssBaseline() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <h1>h1 element</h1>
    </ThemeProvider>
  );
}
```
:::

:::message
再レンダーを避けるために、`<GlobalStyles />`を静的な定数に引き上げておくのがよい方法です。こうすると、生成される`<style>`タグがレンダーのたびに計算し直されなくなります。
:::

```diff
 import * as React from 'react';
 import GlobalStyles from '@mui/material/GlobalStyles';

+const inputGlobalStyles = <GlobalStyles styles={...} />;

 function Input(props) {
   return (
     <React.Fragment>
-      <GlobalStyles styles={...} />
+      {inputGlobalStyles}
       <input {...props} />
     </React.Fragment>
   )
 }
```

# コンポーネントの構造の上書き（Overriding component structure）

Material UIのコンポーネントの既定のDOM構造を上書きする方法を説明します。

Material UIのコンポーネントはできるだけ多くの用途に合うように作られていますが、コンポーネントの構造がDOMにどうレンダーされるかを変えたい場面がときどきあります。

その方法を理解するには、APIの設計がこれまでどう移り変わってきたかを少し知り、コンポーネントそのものについて正確なメンタルモデルを持っておくと役に立ちます。

:::message
【この本の注釈】このページの要点
- コンポーネントの構造は、スロットを埋める要素で決まります。どのコンポーネントにもルートのスロットがあります
- ルートの要素だけを替えるときは`component`、内側のスロットまで替えるときは`slots`を使います
- 内側のスロットへpropsを渡すときは`slotProps`を使い、`ownerState`を受け取るコールバックも渡せます
- 独自のスロットに替えたとき、`slotProps`の型は自動では変わらないので、型の変換と`satisfies`を使います
:::

## 経緯（Context）

Material UI v6より前は、ライブラリのほとんどのコンポーネントで構造を上書きできませんでした。一部のコンポーネントには、特定のスロットへpropsを渡すための`*Props`というpropsがありましたが、この形は一貫して使われてはいませんでした。

v6では、これらのpropsは非推奨になり、`slots`と`slotProps`のpropsに置き換わりました。この2つのpropsで、コンポーネントの構造をより細かく制御でき、ライブラリ全体でAPIの一貫性も高まります。

## メンタルモデル（The mental model）

コンポーネントの構造は、そのコンポーネントの「スロット」を埋める要素で決まります。スロットを埋めるのはHTMLのタグであることが最も多いですが、Reactのコンポーネントで埋めることもできます。

どのコンポーネントにも、DOMツリーでの主なノードを決めるルートのスロットがあります。より複雑なコンポーネントには、そのほかに内側のスロットがあり、それぞれが表す要素にちなんだ名前が付いています。

:::message
コンポーネントで使えるスロットは、各コンポーネントのAPIドキュメントのスロットの節で確かめてください。
:::

ユーティリティを除くすべてのMaterial UIのコンポーネントは、レンダーされるHTMLの構造を上書きするための2つのpropsを受け取ります。

- `component`：ルートのスロットを上書きします
- `slots`：内側のスロット（ある場合）とルートを置き換えます

さらに、`slotProps`を使うと、内側のスロットへ独自のpropsを渡せます。

## ルートのスロット（The root slot）

ルートのスロットは、コンポーネントのいちばん外側の要素を表します。ここには、適切なHTML要素を持つスタイル付きのコンポーネントが入ります。

たとえば、[Button](https://mui.com/material-ui/react-button/)のルートのスロットは`<button>`要素です。このコンポーネントにはルートのスロットしかありません。より複雑なコンポーネントには、ほかに[内側のスロット](https://mui.com/material-ui/customization/overriding-component-structure/#interior-slots)があることもあります。

### componentのprop（The component prop）

コンポーネントのルートのスロットを上書きするには、`component`のpropを使います。次のデモは、Buttonの`<button>`タグを`<a>`に置き換え、リンクのボタンを作る例です。

デモ「OverridingRootSlot」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/overriding-component-structure/#the-component-prop)）

```html-embed
<div class="mui-demo"><a class="x0" tabindex="0" target="_blank">About us</a></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Button component="a" href="https://mui.com/about/" target="_blank">
  About us
</Button>
```

:::details OverridingRootSlot.tsx（コードの全体、9行）
```tsx:OverridingRootSlot.tsx
import Button from '@mui/material/Button';

export default function OverridingRootSlot() {
  return (
    <Button component="a" href="https://mui.com/about/" target="_blank">
      About us
    </Button>
  );
}
```
:::

:::message
`href`・`target`・`rel`のpropsは、`<a>`タグに固有のものです。`component`のpropを使うときは、差し込む要素に合った属性を必ず足してください。
:::
