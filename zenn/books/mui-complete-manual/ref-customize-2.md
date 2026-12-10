---
title: "カスタマイズ：カスタマイズの方法とコンポーネントの構造の上書き（2/2）内側のスロット（Interior slots）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Overriding component structure](https://mui.com/material-ui/customization/overriding-component-structure/)
- [GlobalStyles API](https://mui.com/material-ui/api/global-styles/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 内側のスロット（Interior slots）

複雑なコンポーネントは、ルートのほかに1つ以上の内側のスロットで構成されます。これらのスロットは、ルートの中に入れ子になっていることが多いですが、必ずそうとは限りません。

たとえば、[Autocomplete](https://mui.com/material-ui/react-autocomplete/)は、ルートの`<div>`と、その中のいくつもの内側のスロットで構成されます。内側のスロットには、input、startDecorator、endDecorator、clearIndicator、popupIndicatorなど、それぞれが表す要素にちなんだ名前が付いています。

:::message
【この本の注釈】補足：v9.6.0のAutocompleteのスロットは、型では`root`・`chip`・`clearIndicator`・`popupIndicator`・`listbox`・`status`・`paper`・`popper`の8つで、`input`・`startDecorator`・`endDecorator`はありません（根拠：MUI v9.6.0の型の`AutocompleteSlots`）。
:::

### slotsのprop（The slots prop）

コンポーネントの内側のスロットを置き換えるには、`slots`のpropを使います。次の例は、[Autocomplete](https://mui.com/material-ui/react-autocomplete/)コンポーネントのpopperのスロットを置き換え、ポップアップの機能を取り除くものです。

デモ「OverridingInternalSlot」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/overriding-component-structure/#the-slots-prop)）

```html-embed
<div class="mui-demo"><div class="x2"><div class="MuiAutocomplete-hasPopupIcon x3"><div class="x4"><div class="MuiOutlinedInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x0"><span aria-invalid="false" id="_r_1_" class="MuiAutocomplete-input x5" aria-autocomplete="list" aria-controls="_r_1_-listbox" aria-expanded="true" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment x6"><span class="x1" aria-label="Close" title="Close" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="x8"><legend class="x9"><span aria-hidden="true">​</span></legend></fieldset></div></div></div><div role="presentation" class="xa" style="width: 320px;"><div class="xb" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div role="status" aria-live="polite" aria-atomic="true"></div><ul role="listbox" id="_r_1_-listbox" aria-labelledby="_r_1_-label" class="xc"><li tabindex="-1" role="option" id="_r_1_-option-0" data-option-index="0" aria-disabled="false" aria-selected="false" class="MuiAutocomplete-option">🆘 Need help</li><li tabindex="-1" role="option" id="_r_1_-option-1" data-option-index="1" aria-disabled="false" aria-selected="false" class="MuiAutocomplete-option">✨ Improvement</li><li tabindex="-1" role="option" id="_r_1_-option-2" data-option-index="2" aria-disabled="false" aria-selected="false" class="MuiAutocomplete-option">🚀 New feature</li><li tabindex="-1" role="option" id="_r_1_-option-3" data-option-index="3" aria-disabled="false" aria-selected="false" class="MuiAutocomplete-option">🐛 Bug fix</li></ul></div></div></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-zIndex-modal:1300}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-selectedOpacity:0.08;--mui-palette-action-disabledOpacity:0.38;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-selectedOpacity:0.16;--mui-palette-action-disabledOpacity:0.38;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));color-scheme:dark}.x0{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.x1,.x4{display:inline-flex}.x1{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px -2px 0px 0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);padding:2px;transform:rotate(180deg)}.x4{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{display:flex;flex-direction:column;width:320px;min-height:220px}.x5{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.x6{position:absolute;right:0;top:50%;transform:translate(0,-50%)}.x7{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x8{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x9{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0}.xa{z-index:var(--mui-zIndex-modal)}.xb{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;overflow:auto}.xc{list-style:none;margin:0;padding:8px 0;max-height:40vh;overflow:auto;isolation:isolate;position:relative}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiAutocomplete-hasPopupIcon.x3 .MuiAutocomplete-inputRoot{padding-right:30px}.x3 .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.x3 .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.x3 .MuiOutlinedInput-root{padding-right:39px}.x3 .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.x3 .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.x3 .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.x3 .MuiAutocomplete-input{opacity:1}.x5::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x5:invalid{box-shadow:none}.x5::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x5::-webkit-input-placeholder{opacity:0!important}.x5:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x5:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x5:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xc .MuiAutocomplete-option{min-height:48px;display:flex;overflow:hidden;justify-content:flex-start;align-items:center;padding-top:6px;box-sizing:border-box;padding-bottom:6px;padding-left:16px;padding-right:16px}@media (min-width:600px){.xc .MuiAutocomplete-option{min-height:auto}}.xc .MuiAutocomplete-option[aria-disabled="true"]{opacity:var(--mui-palette-action-disabledOpacity)}.xc .MuiAutocomplete-option[aria-selected="true"]{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}</style>
```

```tsx
<Autocomplete
  open
  options={['🆘 Need help', '✨ Improvement', '🚀 New feature', '🐛 Bug fix']}
  renderInput={(params) => <TextField {...params} />}
  slots={{
    popper: PopperComponent,
  }}
/>
```

:::details OverridingInternalSlot.tsx（コードの全体、31行）
```tsx:OverridingInternalSlot.tsx
import Box from '@mui/material/Box';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

interface PopperComponentProps {
  anchorEl?: any;
  disablePortal?: boolean;
  open: boolean;
}

function PopperComponent(props: PopperComponentProps) {
  const { disablePortal, anchorEl, open, ...other } = props;
  return <div {...other} />;
}

export default function OverridingInternalSlot() {
  return (
    <Box
      sx={{ display: 'flex', flexDirection: 'column', width: 320, minHeight: 220 }}
    >
      <Autocomplete
        open
        options={['🆘 Need help', '✨ Improvement', '🚀 New feature', '🐛 Bug fix']}
        renderInput={(params) => <TextField {...params} />}
        slots={{
          popper: PopperComponent,
        }}
      />
    </Box>
  );
}
```
:::

### slotPropsのprop（The slotProps prop）

`slotProps`のpropは、コンポーネントの中のすべてのスロットのpropsを持つオブジェクトです。これを使うと、コンポーネントの内側のスロットへ渡す独自のpropsを決められます。

たとえば、次のコードは、[Autocomplete](https://mui.com/material-ui/react-autocomplete/)コンポーネントのpopperのスロットに独自の`data-testid`を足す例です。

```jsx
<Autocomplete slotProps={{ popper: { 'data-testid': 'my-popper' } }} />
```

スロットごとのpropsには、コンポーネントの`ownerState`を受け取ってそのスロットのpropsを返すコールバックも渡せます。スロットのpropsをコンポーネントのpropsや内部の状態に合わせて変えたいときに使います。

```jsx
<Popover
  open={open}
  slotProps={{
    paper: (ownerState) => ({
      elevation: ownerState.open ? 8 : 0,
    }),
  }}
/>
```

主のコンポーネントに付けたそのほかのpropsも、すべてルートのスロットへ渡されます（`slotProps.root`に付けた場合と同じです）。次の2つの例は同じ結果になります。

```jsx
<Badge id="badge1">
```

```jsx
<Badge slotProps={{ root: { id: 'badge1' } }}>
```

:::message alert
`slotProps.root`とそのほかのpropsに同じキーがあり、値が違うときは、`slotProps.root`のpropsが優先されます。classesと`style`のpropはこの限りではなく、両方が合わせられます。
:::

### 型の安全性（Type safety）

`slotProps`のpropの型は、独自に渡した`slots`のpropに合わせて動的に変わりません。そのため、独自のスロットの型が既定のスロットと違うときは、TypeScriptのエラーを避けるために型を変換し、独自のスロットの型が正しいことを`satisfies`（TypeScript 4.9から使えます）で確かめる必要があります。

次の例は、[Avatar](https://mui.com/material-ui/react-avatar/)コンポーネントの`img`のスロットを、[Next.jsのImage](https://nextjs.org/docs/app/api-reference/components/image)コンポーネントに替える例です。

```tsx
import Image, { ImageProps } from 'next/image';
import Avatar, { AvatarProps } from '@mui/material/Avatar';

<Avatar
  slots={{
    img: Image,
  }}
  slotProps={
    {
      img: {
        src: 'https://example.com/image.jpg',
        alt: 'Image',
        width: 40,
        height: 40,
        blurDataURL: 'data:image/png;base64',
      } satisfies ImageProps,
    } as AvatarProps['slotProps']
  }
/>;
```

## 推奨される使い方（Best practices）

スロットのスタイルを保ったまま要素だけを替えたいときは、`component`または`slotProps.{slot}.component`のpropを使います。

スロットのスタイルと機能を独自のコンポーネントに置き換えたいときは、`slots`のpropを使います。

`component`で上書きすると、その要素の属性をルートに直接付けられます。たとえば、Buttonのルートを`<li>`タグに替えた場合、`<li>`の属性である`value`をコンポーネントに直接付けられます。同じことを`slots.root`で行った場合は、TypeScriptのエラーを避けるために、この属性を`slotProps.root`のオブジェクトに書く必要があります。

複雑なコンポーネントのスロットを上書きするときは、レンダーされるDOM構造に気を付けてください。既定の構造から大きく離れると、意味のあるアクセシブルなHTMLの決まりを簡単に破ってしまいます。たとえば、インライン要素の中にブロックレベルの要素をうっかり入れ子にしてしまう場合です。

# APIリファレンス

## GlobalStyles API

ReactのGlobalStylesコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [カスタマイズの方法](https://mui.com/material-ui/customization/how-to-customize/)

### インポート（Import）
```jsx
import GlobalStyles from '@mui/material/GlobalStyles';
// or
import { GlobalStyles } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| styles | array\| func\| number\| object\| string\| bool | グローバルに適用したいスタイルです。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/GlobalStyles/GlobalStyles.js)を見ることを検討してください。
