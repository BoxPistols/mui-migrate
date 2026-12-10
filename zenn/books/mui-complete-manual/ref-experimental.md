---
title: "実験的なAPI：クラス名のジェネレーターと密度の強化（1/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [ClassName generator](https://mui.com/material-ui/experimental-api/classname-generator/)
- [Enhance density](https://mui.com/material-ui/experimental-api/enhance-density/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# クラス名のジェネレーター（ClassName generator）

クラス名の生成をビルド時に設定します。

このAPIは、非推奨になった[`createGenerateClassName`](https://v6.mui.com/system/styles/api/#creategenerateclassname-options-class-name-generator)の代わりとして、`@mui/material`（バージョン5.0.5）で導入されました。

:::message
【この本の注釈】このページの要点
- `ClassNameGenerator.configure`で、Material UIのコンポーネントが生成するグローバルなクラス名をまとめて変えられます
- 接頭辞を足す、`Mui`を外すといった設定ができますが、状態クラスは変えられません
- 設定は、どの`@mui/*`のimportよりも前に読み込む別のファイルに書きます
- テーマで上書きするときは、`[component]Classes`を使って生成されたクラス名を参照します
:::

:::message alert
このAPIは不安定な段階にあり、今後変わる可能性があります。
:::

## 準備（Setup）

既定では、Material UIはコンポーネントのスロットごとにグローバルなクラス名を生成します。たとえば、`<Button>Text</Button>`は次のHTMLを生成します。

```html
<button
  class="MuiButton-root MuiButton-text MuiButton-textPrimary MuiButton-sizeMedium MuiButton-textSizeMedium MuiButtonBase-root css-1ujsas3"
>
  Text
</button>
```

Material UIのコンポーネントが生成するクラス名をすべてカスタマイズするには、別のJavaScriptのファイルを作り、`ClassNameGenerator`のAPIを使います。

```js
// create a new file called `MuiClassNameSetup.js` at the root or src folder.
import { unstable_ClassNameGenerator as ClassNameGenerator } from '@mui/material/className';

ClassNameGenerator.configure(
  // Do something with the componentName
  (componentName) => componentName,
);
```

そして、そのファイルを、エントリーのファイルの先頭で、どの`@mui/*`のimportよりも前に読み込みます。

```js
import './MuiClassNameSetup';
import Button from '@mui/material/Button';
// ...other component imports

function App() {
  return <Button>Text</Button>;
}
```

設定の例をいくつか示します。

### クラス名の接頭辞を変える（Change class name prefix）

```js
// MuiClassNameSetup.js
import { unstable_ClassNameGenerator as ClassNameGenerator } from '@mui/material/className';

ClassNameGenerator.configure((componentName) => `foo-bar-${componentName}`);
```

その結果、HTMLは次のように変わります。

```html
<button
  class="foo-bar-MuiButton-root foo-bar-MuiButton-text foo-bar-MuiButton-textPrimary foo-bar-MuiButton-sizeMedium foo-bar-MuiButton-textSizeMedium foo-bar-MuiButtonBase-root css-1ujsas3"
>
  Button
</button>
```

### コンポーネントのクラス名を変える（Rename component class name）

Material UIのコンポーネントのクラス名は、どれも`${componentName}-${slot}`の形です。たとえば、[`Chip`](https://mui.com/material-ui/react-chip/)のコンポーネント名は`MuiChip`で、すべての`<Chip />`要素のグローバルなクラス名に使われます。`Mui`の接頭辞は、次のようにして取り除いたり変えたりできます。

```js
// MuiClassNameSetup.js
import { unstable_ClassNameGenerator as ClassNameGenerator } from '@mui/material/className';

ClassNameGenerator.configure((componentName) => componentName.replace('Mui', ''));
```

これで`Mui`のクラスが無くなります。

```html
<div
  class="Chip-root Chip-filled Chip-sizeMedium Chip-colorDefault Chip-filledDefault css-mttbc0"
>
  Chip
</div>
```

:::message alert
[状態クラス](https://mui.com/material-ui/customization/how-to-customize/#state-classes)はコンポーネント名ではないため、変えることも取り除くこともできません。
:::

:::message
【この本の注釈】補足：状態クラスは、`Mui-selected`のように、ホバー・フォーカス・無効・選択などの状態を表すグローバルなクラス名です。CSSの疑似クラスと同じ詳細度で当たり、ウェブの仕様に無い状態にスタイルを当てるのに使います（根拠：公式のHow to customizeのページ）。
:::

## 注意点（Caveat）

- `ClassNameGenerator.configure`は、Material UIのコンポーネントをどれか1つでもimportするより前に呼び出す必要があります。
- テーマでのスタイル指定やカスタマイズでは、生成された正しいクラス名を得るために、常に`[component]Classes`を使ってください。

  ```diff
  +import { outlinedInputClasses } from '@mui/material/OutlinedInput';

   const theme = createTheme({
     components: {
       MuiOutlinedInput: {
         styleOverrides: {
           root: {
  -          '& .MuiOutlinedInput-notchedOutline': {
  +          // the result will contain the prefix.
  +          [`& .${outlinedInputClasses.notchedOutline}`]: {
               borderWidth: 1,
             }
           }
         }
       }
     }
   });
  ```

- このAPIはビルド時にだけ使ってください。
- 設定はアプリケーション全体のすべてのコンポーネントに当たります。アプリケーションの特定の部分だけを対象にすることはできません。

## フレームワークごとの例（Framework examples）

`ClassNameGenerator`の呼び出しを先頭に引き上げるため、初期化用のファイルを必ず作ります。

```js
// create a new file called `MuiClassNameSetup.js` at the root or src folder.
'use client'; // remove this line if you are not using React Server Components
import { unstable_ClassNameGenerator as ClassNameGenerator } from '@mui/material/className';

ClassNameGenerator.configure(
  // Do something with the componentName
  (componentName) => componentName,
);

export default null;
```

次に、フレームワークに応じて、メインのJavaScriptのソースでそのファイルを読み込みます。

### Next.js App Router

`/app/page.js`に`'use client'`ディレクティブを足し、初期化用のファイルを読み込みます。

```diff
+'use client';
+import './MuiClassNameSetup';
 import * as React from 'react';
 import Button from '@mui/material/Button';

 export default function Page() {
   return (
     <Button>Text</Button>
   );
 }
```

### Next.js Pages Router

`/pages/_app.js`で初期化用のファイルを読み込みます。

```diff
+import './MuiClassNameSetup';
 import * as React from 'react';
 import PropTypes from 'prop-types';
 import Head from 'next/head';

 export default function MyApp(props) {
   const { Component, pageProps } = props;

   return (
     <Component {...pageProps} />
   );
 }
```

### Create React App

`/src/index.js`で初期化用のファイルを読み込みます。

```diff
+import './MuiClassNameSetup';
 import * as React from 'react';
 import * as ReactDOM from 'react-dom';
 import App from './App';

 ReactDOM.render(<App />);
```

# 密度の強化（Enhance density）

Material UIのコンポーネント全体に、一貫した、調整できるサイズを当てます。

バージョン9.6から、Material UIは、ほとんどのコンポーネントを1つの共通のスペーシングの尺度に対応させる、オプトインのテーマのエンハンサーを提供します。同じサイズのコントロールは同じ大きさの箱に収まり、1つの尺度ですべてをまとめて調整できます。

:::message
【この本の注釈】このページの要点
- `enhanceDensity`をテーマにかけると、コンポーネントの余白と高さが共通の7段階の尺度と`touchTarget`・`iconSize`に従います
- `theme.spacing('small')`のように、段階の名前でスペーシングを指定できます
- CSSテーマ変数のテーマでは、段階と2つのサイズがCSS変数としても出力され、ページの一部だけ密度を変えられます
- 尺度は`enhanceDensity`の2つめの引数で変えられますが、段階を足したり減らしたりはできません
- エンハンサーを使わないテーマの表示は変わりません
:::

:::message alert
このAPIは不安定な段階にあり、今後変わる可能性があります。
:::

## 使い方（Usage）

テーマに`enhanceDensity`をかけ、その結果を`ThemeProvider`に渡すと、プロバイダーの下のコンポーネントが新しい尺度を使い始めます。

```js
import {
  createTheme,
  unstable_enhanceDensity as enhanceDensity,
  ThemeProvider,
} from '@mui/material/styles';

const theme = enhanceDensity(createTheme());

function App() {
  return <ThemeProvider theme={theme}>{/* ... */}</ThemeProvider>;
}
```

次のデモは、サイズごとのButtonに`enhanceDensity`がどう効くかを示します。

エンハンサーを使うと、ButtonのCSSの実装は、ピクセルの数値の直書きから、新しいスペーシングの尺度と`touchTarget`のサイズに切り替わります。

デモ「EnhanceDensityDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/experimental-api/enhance-density/#usage)）

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><div class="x4"><div class="x5"><div class="x6"><span class="x0" role="button" style="text-align: center;"><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span><span>Button</span></span></div></div><svg class="xo" aria-hidden="true" data-annotations="true"><defs><pattern id="_r_6_" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="hatch" x1="0" y1="0" x2="0" y2="6" stroke-width="3"></line></pattern></defs><g class="pass-lines"><g class="tone-padding"><rect class="padding-box" x="249.34375" y="105" width="16" height="30"></rect><rect class="padding-box" x="352.65625" y="105" width="16" height="30"></rect><line class="leader" x1="257.34375" y1="135" x2="257.34375" y2="158"></line><line class="leader" x1="360.65625" y1="135" x2="360.65625" y2="158"></line><line class="leader" x1="257.34375" y1="158" x2="360.65625" y2="158"></line><line class="leader" x1="309" y1="158" x2="309" y2="168"></line><text x="309" y="184" text-anchor="middle">medium (16px)</text></g><g class="tone-gap"><rect class="gap-box" fill="url(#_r_6_)" x="284.9375" y="105" width="8" height="30"></rect><line class="leader" x1="288.9375" y1="105" x2="288.9375" y2="82"></line><line class="leader" x1="288.9375" y1="82" x2="288.9375" y2="72"></line><text x="288.9375" y="66" text-anchor="middle">xSmall (8px)</text></g><g><rect class="slot-outline" x="266.34375" y="111.203125" width="17.59375" height="17.59375"></rect><line class="leader" x1="265.34375" y1="120" x2="226.34375" y2="120"></line><line class="leader" x1="226.34375" y1="120" x2="216.34375" y2="120"></line><text x="212.34375" y="120" text-anchor="end" dominant-baseline="middle">0.8lh (19.6px)</text></g><g><line class="dim" x1="379.65625" y1="104" x2="379.65625" y2="136"></line><line class="dim" x1="375.65625" y1="104" x2="383.65625" y2="104"></line><line class="dim" x1="375.65625" y1="136" x2="383.65625" y2="136"></line><text x="389.65625" y="120" text-anchor="start" dominant-baseline="middle">touchTarget (32px)</text></g></g><g class="pass-labels"><g class="tone-padding"><rect class="padding-box" x="249.34375" y="105" width="16" height="30"></rect><rect class="padding-box" x="352.65625" y="105" width="16" height="30"></rect><line class="leader" x1="257.34375" y1="135" x2="257.34375" y2="158"></line><line class="leader" x1="360.65625" y1="135" x2="360.65625" y2="158"></line><line class="leader" x1="257.34375" y1="158" x2="360.65625" y2="158"></line><line class="leader" x1="309" y1="158" x2="309" y2="168"></line><text x="309" y="184" text-anchor="middle">medium (16px)</text></g><g class="tone-gap"><rect class="gap-box" fill="url(#_r_6_)" x="284.9375" y="105" width="8" height="30"></rect><line class="leader" x1="288.9375" y1="105" x2="288.9375" y2="82"></line><line class="leader" x1="288.9375" y1="82" x2="288.9375" y2="72"></line><text x="288.9375" y="66" text-anchor="middle">xSmall (8px)</text></g><g><rect class="slot-outline" x="266.34375" y="111.203125" width="17.59375" height="17.59375"></rect><line class="leader" x1="265.34375" y1="120" x2="226.34375" y2="120"></line><line class="leader" x1="226.34375" y1="120" x2="216.34375" y2="120"></line><text x="212.34375" y="120" text-anchor="end" dominant-baseline="middle">0.8lh (19.6px)</text></g><g><line class="dim" x1="379.65625" y1="104" x2="379.65625" y2="136"></line><line class="dim" x1="375.65625" y1="104" x2="383.65625" y2="104"></line><line class="dim" x1="375.65625" y1="136" x2="383.65625" y2="136"></line><text x="389.65625" y="120" text-anchor="start" dominant-baseline="middle">touchTarget (32px)</text></g></g></svg></div></div><hr class="x9"><div class="xa"><label class="xb"><span class="xc"><span class="Mui-checked Mui-checked Mui-checked xd"><input role="switch" class="MuiSwitch-input xe" type="checkbox" checked="" style=""><span class="xf"></span></span><span class="MuiSwitch-track xg"></span></span><span class="xh">Enhance density</span></label><div class="xi"><div class="xj" data-shrink="true" id="_r_3_-label">Button size</div><div class="MuiInputBase-root MuiInputBase-formControl xk"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_3_-label" id="_r_3_" class="MuiSelect-select x1">medium</div><svg class="xl" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="xm"><legend class="xn"><span>Button size</span></legend></fieldset></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-inputPlaceholder:0.5;--mui-opacity-switchTrack:0.3;color-scheme:dark}.x0{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--_padInline:16px;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;min-width:64px;border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;padding-block:0px;gap:8px;padding-inline:var(--_padInline);min-height:32px}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);border:1px solid var(--mui-palette-divider);width:100%}.x3{overflow-x:auto;padding:calc(2 * var(--mui-spacing))}.x4{position:relative;width:100%;min-width:520px;height:240px;margin-left:auto;margin-right:auto}.x5,.xo,.xe{position:absolute}.x5{inset:0;display:grid;place-items:center}.xo{inset:0;width:100%;height:100%;overflow:visible;z-index:1200;color:var(--mui-palette-text-secondary);font-size:13px}.xe{opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x6{display:contents}.x7{display:inherit;align-items:center;margin-right:8px;margin-left:-4px;margin:0}.x8,.xl{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x8{font-size:16px}.xl{position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active);right:7px}.x9{margin:0;flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.xh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xa{padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));padding-top:var(--mui-spacing);padding-bottom:var(--mui-spacing);display:flex;align-items:center;justify-content:center;gap:calc(3 * var(--mui-spacing));flex-wrap:wrap}.xb,.xd,.xc,.xi{display:inline-flex}.xb,.xd{align-items:center}.xb{vertical-align:middle;margin-left:-11px;margin-right:16px}.xd{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.xc{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.xi{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;min-width:120px}.xf{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xg{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.xj{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xk{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.x1{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xm{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xn{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}.MuiInputBase-root:has(> .x1){--_endAdornment:0px}.MuiInputBase-root:has(> .x1){--_caret:32px}.MuiInputBase-root:has(> .x1 ~ .MuiInputAdornment-root){--_endAdornment:28px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x7::before{content:"\200b";width:0;overflow:hidden}.x7>*:nth-of-type(1){font-size:20px}.x7>*:nth-of-type(1){font-size:0.8lh}.xd.Mui-checked{transform:translateX(20px)}.xd.Mui-checked+.MuiSwitch-track{opacity:0.5}.xd .MuiSwitch-input{left:-100%;width:300%}.xd.Mui-checked{color:var(--mui-palette-primary-main)}.xd.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}@media (forced-colors: active){.xg{box-sizing:border-box;border:1px solid ButtonBorder}}.x1[multiple]{height:auto}.x1:not([multiple]) option,.x1:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x1.x1.x1{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x1.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x1::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x1:invalid{box-shadow:none}.x1::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x1::-webkit-input-placeholder{opacity:0!important}.x1:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x1:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x1:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xn>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xo text{fill:currentColor;stroke:var(--mui-palette-background-paper);stroke-width:4;stroke-linejoin:round;paint-order:stroke}.xo .pass-lines text{display:none}.xo .pass-labels line,.xo .pass-labels rect,.xo .pass-labels path{display:none}.xo .dim{stroke:currentColor;fill:none}.xo .leader{stroke:currentColor;fill:none;stroke-dasharray:3 3;opacity:0.6}.xo .padding-box{fill:#c3e5a5;fill-opacity:0.7;stroke:#7ba85a}.xo .slot-outline{fill:none;stroke:currentColor;stroke-dasharray:2 2;opacity:0.6}.xo .gap-box{stroke:#9b6cd9;stroke-dasharray:2 2}.xo .hatch{stroke:#9b6cd9;opacity:0.55}.xo .tone-padding{color:#4f7a35}.xo .tone-gap{color:#6c3fb0}*:where([data-theme="dark"]) .xo .tone-padding{color:#a9d18a}*:where([data-theme="dark"]) .xo .tone-gap{color:#c9adf0}</style>
```

:::details EnhanceDensityDemo.tsx（コード、160行）
```tsx:EnhanceDensityDemo.tsx
import * as React from 'react';
import {
  createTheme,
  unstable_enhanceDensity as enhanceDensity,
  ThemeProvider,
} from '@mui/material/styles';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import AddIcon from '@mui/icons-material/Add';
import type { Claim } from './densityAnnotations';
import { Annotate, useClaims } from './densityAnnotations';

const colorSchemes = { light: true, dark: true };

const defaultTheme = createTheme({ colorSchemes });
const densityTheme = enhanceDensity(createTheme({ colorSchemes }));

const STAGE_WIDTH = 520;
const STAGE_HEIGHT = 240;

const tokens = {
  gap: 'xSmall',
  icon: '0.8lh',
  bySize: {
    small: {
      height: 'touchTarget - xxSmall',
      padding: 'small',
    },
    medium: { height: 'touchTarget', padding: 'medium' },
    large: {
      height: 'touchTarget + small',
      padding: 'large',
    },
  },
};

type Size = keyof typeof tokens.bySize;

const SIZES = Object.keys(tokens.bySize) as Size[];

function claimsFor(enhanced: boolean, size: Size): Claim[] {
  const named = (token: string) => (enhanced ? token : undefined);
  const claims: Claim[] = [
    {
      on: '.MuiButton-root',
      aspect: 'padding',
      axis: 'inline',
      token: named(tokens.bySize[size].padding),
      route: { gutter: 'bottom' },
    },
    {
      on: '.MuiButton-root',
      aspect: 'gap',
      token: named(tokens.gap),
      route: { gutter: 'top' },
    },
    {
      on: '.MuiButton-startIcon svg',
      aspect: 'icon',
      token: named(tokens.icon),
      route: { gutter: 'left' },
    },
  ];
  if (enhanced) {
    claims.push({
      on: '.MuiButton-root',
      aspect: 'touch-target',
      token: tokens.bySize[size].height,
      route: { gutter: 'right' },
    });
  }
  return claims;
}

export default function EnhanceDensityDemo() {
  // @focus-start @padding 1
  const [enhanced, setEnhanced] = React.useState(true);
  const [size, setSize] = React.useState<Size>('medium');
  const stageRef = React.useRef<HTMLDivElement>(null);
  const demoRef = React.useRef<HTMLDivElement>(null);
  const state = useClaims(stageRef, demoRef, claimsFor(enhanced, size));

  return (
    <Paper variant="outlined" sx={{ width: '100%' }}>
      <Box sx={{ overflowX: 'auto', p: 2 }}>
        <Box
          ref={stageRef}
          sx={{
            position: 'relative',
            width: '100%',
            minWidth: STAGE_WIDTH,
            height: STAGE_HEIGHT,
            mx: 'auto',
          }}
        >
          <ThemeProvider theme={enhanced ? densityTheme : defaultTheme}>
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Box ref={demoRef} sx={{ display: 'contents' }}>
                <Button variant="outlined" size={size} startIcon={<AddIcon />}>
                  <span>Button</span>
                </Button>
              </Box>
            </Box>
          </ThemeProvider>
          {state ? <Annotate items={state.items} bounds={state.bounds} /> : null}
        </Box>
      </Box>
      <Divider />
      <Box
        sx={{
          px: 2,
          py: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 3,
          flexWrap: 'wrap',
        }}
      >
        <FormControlLabel
          control={
            <Switch
              checked={enhanced}
              onChange={(event) => setEnhanced(event.target.checked)}
            />
          }
          label="Enhance density"
        />
        <TextField
          select
          size="small"
          label="Button size"
          value={size}
          onChange={(event) => setSize(event.target.value as Size)}
          sx={{ minWidth: 120 }}
        >
          {SIZES.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      </Box>
    </Paper>
  );
  // @focus-end
}
```
:::

エンハンサーは、Buttonのように子要素の間隔をマージンで取るコンポーネントも、代わりに`gap`プロパティを使う形に新しくします。これにより、コンポーネントが崩れにくくなり、カスタマイズもしやすくなります。

ほかの点でも変わるコンポーネントがあります。

- FormControlLabelは、自分ではマージンを足さなくなります。FormGroupはラベルの間隔を`gap`で取るので、ラベルをFormGroupの外に置くときは、間隔を自分で足してください。
- ButtonとToggleButtonは、どのサイズでも`theme.typography.button`を使います。エンハンサーが無いと、smallとlargeのサイズは13pxと15pxの文字を使います。

:::message
`enhanceDensity`は完全にオプトインです。エンハンサーを使わないテーマは、これまでとまったく同じようにレンダーされます。
:::

## 利点（Benefits）

### 一貫したサイズ（Consistent sizing）

エンハンサーでは、サイズの変数を2つ設定できます。

- `touchTarget`（既定値は32px）：中くらいの操作できるコントロールの高さです。ライブラリ全体に当てられ、同じサイズのコントロールが同じ大きさの箱を持ちます。既定では、小さいコントロールは28px、大きいコントロールは44pxです。
- `iconSize`（既定値は16px）：中くらいのアイコンのサイズです。`SvgIcon`と、IconButton・Checkbox・Radio・Chip（削除のアイコンを除く）の中のアイコン、Selectのキャレットに当てられます。既定では、小さいアイコンは12px、大きいアイコンは24pxです。

:::message
エンハンサーが無いと、中くらいのアイコンは24pxです。既定の`iconSize`では、上に挙げたアイコンは16pxでレンダーされます。次のアイコンは自分のサイズを保ちます：Buttonの先頭と末尾のアイコン、Alertのアイコン、StepIcon、Paginationの矢印、Chipの削除のアイコン。
:::

```ts
const theme = enhanceDensity(createTheme(), {
  touchTarget: 40,
  iconSize: 20,
});
```
