---
title: "部品：Autocomplete（1/8）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので8章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# オートコンプリート（Autocomplete）

オートコンプリートは、普通の文字の入力欄に、候補の選択肢のパネルを足したものです。

このウィジェットは、1行のテキストボックスの値を決める次の2種類の場面で役に立ちます。

1. テキストボックスの値を、あらかじめ決めた許される値の中から選ばなければならない場面。たとえば、場所の欄には正しい場所の名前が入っていなければなりません。[コンボボックス](#%E3%82%B3%E3%83%B3%E3%83%9C%E3%83%9C%E3%83%83%E3%82%AF%E3%82%B9%EF%BC%88combo-box%EF%BC%89)を使います。
2. テキストボックスにはどんな値を入れてもよいが、入りそうな値を利用者に提案すると役に立つ場面。たとえば、検索の欄では、似た検索や以前の検索を提案して利用者の手間を省けます。[フリーソロ](https://mui.com/material-ui/react-autocomplete/#free-solo)を使います。

「react-select」と「downshift」のパッケージを改良したものを目指しています。

:::message
【この本の注釈】このページの要点
- 決まった選択肢から選ぶならコンボボックス、自由に入力させるなら`freeSolo`を使います
- 選択肢の形は`getOptionLabel`で、比べ方は`isOptionEqualToValue`で、値の取り出し方は`getOptionValue`で変えられます
- 選んだ値（`value`）と入力欄の文字（`inputValue`）は別々の状態で、別々に制御します
- 描画を伴わない`useAutocomplete()`フックがあり、Autocompleteもこのフックで作られています
- 絞り込みは`createFilterOptions`で変えられ、`filterOptions`に渡します
:::

:::message
【この本の注釈】補足：この本でのラベルの扱い
- このページの見本は、公式のデモを既定のテーマで描いたものです。ラベルは枠の中から浮き上がります
- この本が勧めるのは、ラベルを入力欄の外の上に置く形です。空の欄と値の入った欄でラベルの場所と大きさが変わらず、`placeholder`が空の欄でも見えます
- 理由、得るものと失うもの、テーマの設定は、「MUIリセット：入力欄のラベルを枠の外に置く」の章（4冊め）にあります
:::

## コンボボックス（Combo box）

値は、あらかじめ決めた許される値の中から選ばなければなりません。

デモ「ComboBox」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#combo-box)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="x4" data-shrink="false" for="_r_1_" id="_r_1_-label">Movie</label><div class="MuiOutlinedInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x0"><span aria-invalid="false" id="_r_1_" class="MuiAutocomplete-input x5" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment x6"><span class="x1" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="x8"><legend class="x9"><span>Movie</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.x0{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.x1,.x3{display:inline-flex}.x1{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px -2px 0px 0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);padding:2px}.x3{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:300px}.x4{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x5{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.x6{position:absolute;right:0;top:50%;transform:translate(0,-50%)}.x7{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x8{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x9{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiAutocomplete-hasPopupIcon.x2 .MuiAutocomplete-inputRoot{padding-right:30px}.x2 .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.x2 .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.x2 .MuiOutlinedInput-root{padding-right:39px}.x2 .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.x2 .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.x2 .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.x2 .MuiAutocomplete-input{opacity:1}.x5::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x5:invalid{box-shadow:none}.x5::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x5::-webkit-input-placeholder{opacity:0!important}.x5:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x5:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x5:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x9>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx
<Autocomplete
  disablePortal
  options={top100Films}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="Movie" />}
/>
```

:::details ComboBox.tsx（コードの全体、14行）
```tsx:ComboBox.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import top100Films from './top100Films';

export default function ComboBox() {
  return (
    <Autocomplete
      disablePortal
      options={top100Films}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Movie" />}
    />
  );
}
```
:::

### 選択肢の形（Options structure）

既定では、コンポーネントは次の形の選択肢を受け取ります。

```ts
interface AutocompleteOption {
  label: string;
}
// or
type AutocompleteOption = string;
```

たとえば次のとおりです。

```js
const options = [
  { label: 'The Godfather', id: 1 },
  { label: 'Pulp Fiction', id: 2 },
];
// or
const options = ['The Godfather', 'Pulp Fiction'];
```

ただし、`getOptionLabel` propを渡すと、ほかの形も使えます。

`getOptionValue`が無いとき、コンポーネントは選択肢といまの値を厳密等価で比べます。選択肢がオブジェクトで、値が選択肢のインスタンスと同じものではないときは、`isOptionEqualToValue` propを渡して比べ方をカスタマイズします。`getOptionValue`を渡したときは、代わりにその戻り値を既定の比較に使います。

:::message alert
選択肢のラベルが重なるときは、`getOptionKey` propで一意のキーを取り出す必要があります。

```tsx
const options = [
  { label: 'The Godfather', id: 1 },
  { label: 'The Godfather', id: 2 },
];

return <Autocomplete options={options} getOptionKey={(option) => option.id} />;
```

:::

### プリミティブの値を持つオブジェクトの選択肢（Object options with primitive values）

既定では、`value`、`defaultValue`、`onChange`に渡される値には、選んだ選択肢のオブジェクトが入ります。代わりにIDのようなプリミティブの値を入れたいときは、`getOptionValue` propを使います。このpropは、どの選択肢にも、一意でnullではない文字列、数値、真偽値のどれかを返さなければなりません。`freeSolo`を有効にしているときは、文字列はフリーソロの値のために取っておかれるので、数値か真偽値を返さなければなりません。

この条件は、`filterOptions`が作る選択肢にも当てはまります。作るどの選択肢にも、`getOptionValue`が読む項目を含めてください。

`getOptionLabel`や`renderOption`のような、選択肢を扱うコールバックは、引き続き元の選択肢のオブジェクトを受け取ります。`onChange`に渡される`details.option`にも、元の選択肢が入ります。

選択肢を探した結果のキャッシュを使い回せるように、`getOptionValue`と、独自の`isOptionEqualToValue`のコールバックは、レンダーのたびに変わらないようにしてください。次のデモのようにコンポーネントの外で定義するか、すべての依存を指定した`React.useCallback`を使います。一致を決めるコールバックを変えると、探すための表を作り直すので、結果は新しい動作を反映します。

デモ「OptionValueMapping」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#object-options-with-primitive-values)）

```html-embed
<div class="mui-demo"><div><div>value: 2</div><br><div class="MuiAutocomplete-hasClearIcon MuiAutocomplete-hasPopupIcon x3"><div class="x4"><label class="x5" data-shrink="true" for="_r_1_" id="_r_1_-label">Film</label><div class="MuiOutlinedInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x0"><span aria-invalid="false" id="_r_1_" class="MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">The Godfather</span><div class="MuiAutocomplete-endAdornment x7"><span class="x1" aria-label="Clear" title="Clear" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span><span class="x2" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="xa"><legend class="xb"><span>Film</span></legend></fieldset></div></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.x0{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.x1,.x2,.x4{display:inline-flex}.x1,.x2{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px -2px 0px 0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active)}.x1{padding:4px;visibility:hidden}.x2{padding:2px}.x4{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.mui-demo{justify-content:center;padding:24px;display:flex}.x3{width:300px}.x5{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.x6{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.x7{position:absolute;right:0;top:50%;transform:translate(0,-50%)}.x8,.x9{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.x8{font-size:1.25rem}.x9{font-size:1.5rem}.xa{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xb{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiAutocomplete-hasPopupIcon.x3 .MuiAutocomplete-inputRoot,.MuiAutocomplete-hasClearIcon.x3 .MuiAutocomplete-inputRoot{padding-right:30px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.x3 .MuiAutocomplete-inputRoot{padding-right:56px}.x3 .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.x3 .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.x3 .MuiOutlinedInput-root,.MuiAutocomplete-hasClearIcon.x3 .MuiOutlinedInput-root{padding-right:39px}.MuiAutocomplete-hasPopupIcon.MuiAutocomplete-hasClearIcon.x3 .MuiOutlinedInput-root{padding-right:65px}.x3 .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.x3 .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.x3 .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.x3 .MuiAutocomplete-input{opacity:1}.x6::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x6:invalid{box-shadow:none}.x6::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x6::-webkit-input-placeholder{opacity:0!important}.x6:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x6:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x6:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xb>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx
<div>{`value: ${value ?? 'null'}`}</div>
<br />
<Autocomplete
  options={films}
  getOptionLabel={(option) => option.label}
  getOptionValue={getFilmValue}
  value={value}
  onChange={(_event, newValue) => {
    setValue(newValue);
  }}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="Film" />}
/>
```

:::details OptionValueMapping.tsx（コードの全体、40行）
```tsx:OptionValueMapping.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

interface Film {
  id: number;
  label: string;
}

const films: Film[] = [
  { id: 1, label: 'The Shawshank Redemption' },
  { id: 2, label: 'The Godfather' },
  { id: 3, label: 'The Dark Knight' },
];

function getFilmValue(film: Film) {
  return film.id;
}

export default function OptionValueMapping() {
  const [value, setValue] = React.useState<number | null>(2);

  return (
    <div>
      <div>{`value: ${value ?? 'null'}`}</div>
      <br />
      <Autocomplete
        options={films}
        getOptionLabel={(option) => option.label}
        getOptionValue={getFilmValue}
        value={value}
        onChange={(_event, newValue) => {
          setValue(newValue);
        }}
        sx={{ width: 300 }}
        renderInput={(params) => <TextField {...params} label="Film" />}
      />
    </div>
  );
}
```
:::

#### 型付きのラッパー（Typed wrappers）

型付きのラッパーでは、変換したあとの値の型を、`AutocompleteProps`か`UseAutocompleteProps`の最後のジェネリック引数に渡します。`Value`は元の選択肢の型で、`MappedValue`は`getOptionValue`が返す型です。次のラッパーは映画の選択肢を受け取り、選んだ値には`number | null`を使います。呼び出す側が必ず変換を渡すように、`getOptionValue`を必須にしています。

```tsx
import Autocomplete, { AutocompleteProps } from '@mui/material/Autocomplete';
import { ChipTypeMap } from '@mui/material/Chip';

interface Film {
  id: number;
  label: string;
}

interface FilmAutocompleteProps extends AutocompleteProps<
  Film, // Value: the original option type
  false, // Multiple
  false, // DisableClearable
  false, // FreeSolo
  ChipTypeMap['defaultComponent'], // ChipComponent
  number // MappedValue: the type returned by getOptionValue
> {
  getOptionValue: (option: Film) => number;
}

function FilmAutocomplete(props: FilmAutocompleteProps) {
  return <Autocomplete {...props} />;
}
```

`useAutocomplete`を包むラッパーでは、`UseAutocompleteProps<Film, false, false, false, number>`を使い、同じように`getOptionValue`を必須にします。最後のジェネリック引数を省くと、元の選択肢の値をそのまま使います。

### 試せる例（Playground）

次の例は、それぞれAutocompleteコンポーネントの機能を1つずつ示しています。

デモ「Playground」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#playground)）

```html-embed
<div class="mui-demo"><div class="x1"><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" for="disable-close-on-select" id="disable-close-on-select-label">disableCloseOnSelect</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="disable-close-on-select" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" for="clear-on-escape" id="clear-on-escape-label">clearOnEscape</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="clear-on-escape" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" for="disable-clearable" id="disable-clearable-label">disableClearable</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="disable-clearable" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" for="include-input-in-list" id="include-input-in-list-label">includeInputInList</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="include-input-in-list" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" for="flat-demo" id="flat-demo-label">flat</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="flat-demo" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" for="controlled-demo" id="controlled-demo-label">controlled</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="controlled-demo" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" for="auto-complete" id="auto-complete-label">autoComplete</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="auto-complete" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="both" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" for="disable-list-wrap" id="disable-list-wrap-label">disableListWrap</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="disable-list-wrap" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" for="open-on-focus" id="open-on-focus-label">openOnFocus</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="open-on-focus" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" for="auto-highlight" id="auto-highlight-label">autoHighlight</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="auto-highlight" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" for="auto-select" id="auto-select-label">autoSelect</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="auto-select" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root Mui-disabled MuiInputLabel-root x4" data-shrink="false" for="disabled" id="disabled-label">disabled</label><div class="MuiInput-root Mui-disabled MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="disabled" class="MuiInput-input Mui-disabled MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="Mui-disabled Mui-disabled x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" for="disable-portal" id="disable-portal-label">disablePortal</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="disable-portal" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" for="blur-on-select" id="blur-on-select-label">blurOnSelect</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="blur-on-select" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" for="clear-on-blur" id="clear-on-blur-label">clearOnBlur</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="clear-on-blur" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x4" data-shrink="false" for="select-on-focus" id="select-on-focus-label">selectOnFocus</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="select-on-focus" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="MuiInputLabel-root MuiInputLabel-root x9" data-shrink="true" for="readOnly" id="readOnly-label">readOnly</label><div class="MuiInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x5"><span aria-invalid="false" id="readOnly" class="MuiInput-input MuiAutocomplete-input x6" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;">Inception</span><div class="x7"><span class="x0" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.x0,.x3{display:inline-flex}.x0{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px -2px 0px 0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);padding:2px}.x3{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:flex;flex-direction:column;width:300px}.x4,.x9{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.x9{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.x5{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;width:100%;position:relative}.x6{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x7{position:absolute;right:0;top:50%;transform:translate(0,-50%)}.x8{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:var(--mui-spacing)}.MuiAutocomplete-hasPopupIcon.x2 .MuiAutocomplete-inputRoot{padding-right:30px}.x2 .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.x2 .MuiInput-root{padding-bottom:1px}.x2 .MuiInput-root .MuiInput-input{padding:4px 4px 4px 0px}.x2 .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.x2 .MuiAutocomplete-input{opacity:1}.x4.Mui-disabled{color:var(--mui-palette-text-disabled)}.x5.Mui-disabled{color:var(--mui-palette-text-disabled)}label+.x5,.MuiInputLabel-root+.x5{margin-top:16px}.x5::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x5::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x5.Mui-disabled:before{border-bottom-style:dotted}.x5::after{border-bottom:2px solid var(--mui-palette-primary-main)}.x6::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x6:invalid{box-shadow:none}.x6::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x6::-webkit-input-placeholder{opacity:0!important}.x6.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.x6:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.x9.Mui-disabled{color:var(--mui-palette-text-disabled)}</style>
```

:::details Playground.tsx（コード、173行）
```tsx:Playground.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Stack from '@mui/material/Stack';

export default function Playground() {
  const defaultProps = {
    options: top100Films,
    getOptionLabel: (option: FilmOptionType) => option.title,
  };
  const flatProps = {
    options: top100Films.map((option) => option.title),
  };
  const [value, setValue] = React.useState<FilmOptionType | null>(null);

  return (
    <Stack spacing={1} sx={{ width: 300 }}>
      <Autocomplete
        {...defaultProps}
        id="disable-close-on-select"
        disableCloseOnSelect
        renderInput={(params) => (
          <TextField {...params} label="disableCloseOnSelect" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="clear-on-escape"
        clearOnEscape
        renderInput={(params) => (
          <TextField {...params} label="clearOnEscape" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="disable-clearable"
        disableClearable
        renderInput={(params) => (
          <TextField {...params} label="disableClearable" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="include-input-in-list"
        includeInputInList
        renderInput={(params) => (
          <TextField {...params} label="includeInputInList" variant="standard" />
        )}
      />
      <Autocomplete
        {...flatProps}
        id="flat-demo"
        renderInput={(params) => (
          <TextField {...params} label="flat" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="controlled-demo"
        value={value}
        onChange={(event: any, newValue: FilmOptionType | null) => {
          setValue(newValue);
        }}
        renderInput={(params) => (
          <TextField {...params} label="controlled" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="auto-complete"
        autoComplete
        includeInputInList
        renderInput={(params) => (
          <TextField {...params} label="autoComplete" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="disable-list-wrap"
        disableListWrap
        renderInput={(params) => (
          <TextField {...params} label="disableListWrap" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="open-on-focus"
        openOnFocus
        renderInput={(params) => (
          <TextField {...params} label="openOnFocus" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="auto-highlight"
        autoHighlight
        renderInput={(params) => (
          <TextField {...params} label="autoHighlight" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="auto-select"
        autoSelect
        renderInput={(params) => (
          <TextField {...params} label="autoSelect" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="disabled"
        disabled
        renderInput={(params) => (
          <TextField {...params} label="disabled" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="disable-portal"
        disablePortal
        renderInput={(params) => (
          <TextField {...params} label="disablePortal" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="blur-on-select"
        blurOnSelect
        renderInput={(params) => (
          <TextField {...params} label="blurOnSelect" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="clear-on-blur"
        clearOnBlur
        renderInput={(params) => (
          <TextField {...params} label="clearOnBlur" variant="standard" />
        )}
      />
      <Autocomplete
        {...defaultProps}
        id="select-on-focus"
        selectOnFocus
        renderInput={(params) => (
          <TextField {...params} label="selectOnFocus" variant="standard" />
        )}
      />
      <Autocomplete
        {...flatProps}
        id="readOnly"
        readOnly
        defaultValue={flatProps.options[13]}
        renderInput={(params) => (
          <TextField {...params} label="readOnly" variant="standard" />
        )}
      />
    </Stack>
  );
}

interface FilmOptionType {
  title: string;
  year: number;
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::
