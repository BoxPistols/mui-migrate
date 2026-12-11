---
title: "部品：Select・Number Field（2/2）数値の入力欄（Number Field）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Number Field](https://mui.com/material-ui/react-number-field/)
- [NativeSelect API](https://mui.com/material-ui/api/native-select/)
- [Select API](https://mui.com/material-ui/api/select/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# 数値の入力欄（Number Field）

利用者から数値の入力を受け取るためのReactコンポーネントです。

:::message
【この本の注釈】このページの要点
- Material UIには数値の入力欄のコンポーネントが含まれておらず、このページはBase UIの`NumberField`で組み立てた見本を示します
- 使う前にBase UI（`@base-ui/react`）を入れ、デモのコードをプロジェクトに写して使います
- 枠付きの入力欄と、ボタンを入力欄の横に置くスピナーの入力欄の2種類があります
- 単位や通貨の記号は、入力欄の装飾ではなく`format` propで表します
:::

数値の入力欄は、利用者から数値の入力を受け取るための、増やすボタンと減らすボタンを持つ入力欄です。

Material UIには、数値の入力欄のコンポーネントがはじめから含まれてはいません。このページでは、[Base UIの`NumberField`](https://base-ui.com/react/components/number-field)で組み立て、Material Design（MD2）の仕様に合わせてスタイルを当てたコンポーネントを示します。これらはMaterial UIと一緒に使えます。

そのため、先にBase UIを入れる必要があります。そのあと、以下の例をアプリにそのまま写して貼り付けられます。Base UIはツリーシェイキングできるので、最終的なバンドルにはプロジェクトで使ったコンポーネントだけが含まれることに注意してください。

## 導入（Installation）

```bash:npm
npm install @base-ui/react
```

```bash:pnpm
pnpm add @base-ui/react
```

```bash:yarn
yarn add @base-ui/react
```

## 使い方（Usage）

1. 以下のデモから、見た目の要件に合うものを1つ選びます。
2. ツールバーの「Expand code」を押します。
3. `./components/`で始まるファイルを選びます。
4. コードを写して、プロジェクトに貼り付けます。

## 枠付きの入力欄（Outlined field）

枠付きの入力欄は、Material UIの枠付きの`TextField`と同じ構成部品のコンポーネント（`FormControl`、`OutlinedInput`、`InputLabel`、`FormHelperText`）を使い、末尾の装飾に増やすボタンと減らすボタンを置きます。詳しくは[Text Field（コンポーネント）](https://mui.com/material-ui/react-text-field/#components)を見てください。

デモ「FieldDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-number-field/#outlined-field)）

![デモ「FieldDemo」の画面](/images/mui-complete-manual/components/number-field/FieldDemo.png =700x)

```tsx
<NumberField label="Number Field" min={10} max={40} />
<NumberField label="Number Field (Small)" size="small" />
<NumberField
  label="Number Field with Error"
  min={10}
  max={40}
  defaultValue={100}
  size="small"
  error
/>
```

:::details FieldDemo.tsx（コードの全体、20行）
```tsx:FieldDemo.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import NumberField from './components/NumberField';

export default function FieldDemo() {
  return (
    <Box sx={{ display: 'grid', gap: 4 }}>
      <NumberField label="Number Field" min={10} max={40} />
      <NumberField label="Number Field (Small)" size="small" />
      <NumberField
        label="Number Field with Error"
        min={10}
        max={40}
        defaultValue={100}
        size="small"
        error
      />
    </Box>
  );
}
```
:::

## スピナーの入力欄（Spinner field）

スピナーの入力欄のコンポーネントでは、増やすボタンと減らすボタンを枠付きの入力欄の横に置きます。タッチの端末や、値の範囲が狭い場合に向いています。

デモ「SpinnerDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-number-field/#spinner-field)）

![デモ「SpinnerDemo」の画面](/images/mui-complete-manual/components/number-field/SpinnerDemo.png =700x)

```tsx
<NumberSpinner label="Number Spinner" min={10} max={40} />
<NumberSpinner label="Number Spinner (Small)" size="small" />
<NumberSpinner
  label="Spinner with Error"
  min={10}
  max={40}
  defaultValue={100}
  size="small"
  error
/>
```

:::details SpinnerDemo.tsx（コードの全体、27行）
```tsx:SpinnerDemo.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import NumberSpinner from './components/NumberSpinner';

export default function SpinnerDemo() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
        justifyContent: 'center',
      }}
    >
      <NumberSpinner label="Number Spinner" min={10} max={40} />
      <NumberSpinner label="Number Spinner (Small)" size="small" />
      <NumberSpinner
        label="Spinner with Error"
        min={10}
        max={40}
        defaultValue={100}
        size="small"
        error
      />
    </Box>
  );
}
```
:::

## 単位と通貨（Units and currency）

上の2つの入力欄は、どちらも入力欄の末尾の装飾を増やすボタンと減らすボタンに使っているため、そのスロットを単位や通貨の記号には使えません。代わりに[`format`](https://base-ui.com/react/components/number-field#NumberFieldRoot-format) propを使ってください。このpropは[`Intl.NumberFormatOptions`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat#options)を受け取り、Base UIの`NumberField.Root`へ渡されます。

```jsx
<NumberField label="Price" format={{ style: 'currency', currency: 'USD' }} />
```

## Base UIのAPI（Base UI API）

すべてのpropsの完全なリファレンスは、次のドキュメントを見てください。

- [`NumberField`](https://base-ui.com/react/components/number-field#api-reference)

# APIリファレンス

## NativeSelect API

ReactのNativeSelectコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Select](https://mui.com/material-ui/react-select/)

### インポート（Import）
```jsx
import NativeSelect from '@mui/material/NativeSelect';
// or
import { NativeSelect } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

`<Select native />`の代わりになるもので、バンドルの大きさがずっと小さく済みます。

### Props
[Input](https://mui.com/material-ui/api/input/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | selectに入れる選択肢の要素です。<option>要素を渡せます。 |
| classes | object | {} | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| IconComponent | elementType | ArrowDropDownIcon | 矢印を表示するアイコンです。 |
| input | element | <Input /> | Input要素です。material-ui専用のInputである必要はありません。 |
| inputProps | object | \- | select要素に適用する[属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/select#attributes)です。 |
| onChange | func | \- | メニューの項目が選ばれたときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLSelectElement>) => voidevent: コールバックの元になったイベントです。新しい値はevent.target.value（string）で取り出せます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | 入力の値です。DOMのAPIはこれを文字列に変換します。 |
| variant | 'filled'\| 'outlined'\| 'standard' | \- | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、NativeSelectでも[Input](https://mui.com/material-ui/api/input/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiNativeSelect`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | selectコンポーネントのdisabledクラスに適用される状態のクラスです。 |
| .Mui-error |  | selectコンポーネントのerrorのクラスに適用される状態のクラスです。 |
| .MuiNativeSelect-filled | filled | variant="filled"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-icon | icon | アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-iconFilled | iconFilled | variant="filled"の場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-iconOutlined | iconOutlined | variant="outlined"の場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-iconStandard | iconStandard | variant="standard"の場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-multiple | multiple | multiple={true}の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-nativeInput | nativeInput | 下にあるネイティブのinputコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-outlined | outlined | variant="outlined"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiNativeSelect-root | root | ルート要素に適用されるスタイルです。 |
| .MuiNativeSelect-select | select | selectコンポーネントのselectクラスに適用されるスタイルです。 |
| .MuiNativeSelect-standard | standard | variant="standard"の場合に、selectコンポーネントに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/NativeSelect/NativeSelect.js)を見ることを検討してください。

## Select API

ReactのSelectコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Select](https://mui.com/material-ui/react-select/)

### インポート（Import）
```jsx
import Select from '@mui/material/Select';
// or
import { Select } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[OutlinedInput](https://mui.com/material-ui/api/outlined-input/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoWidth | bool | false | trueの場合、ポップオーバーの幅をメニューの中の項目に合わせて自動で決めます。そうでなければ、少なくともセレクトの入力欄の幅になります。 |
| children | node | \- | selectに入れる選択肢の要素です。nativeがfalseのときはMenuItemを、nativeがtrueのときはoptionを渡せます。⚠️nativeがfalseのとき、MenuItem要素は直接の子孫でなければなりません。 |
| classes | object | {} | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| defaultOpen | bool | false | trueの場合、コンポーネントを最初から開いた状態にします。コンポーネントの開閉の状態を制御しないとき（つまりopen propを指定しないとき）に使います。native propがfalse（既定）のときだけ使えます。 |
| defaultValue | any | \- | 既定値です。コンポーネントが制御されていないときに使います。 |
| displayEmpty | bool | false | trueの場合、何も選ばれていなくても値を表示します。意味のある値を表示するには、何も選ばれていないときに表示する値を返す関数をrenderValue propに渡せます。⚠️ このpropを使うときは、ラベルが空の表示値と重ならないようにしてください。ラベルは隠すか、縮んだ状態に固定してください。 |
| IconComponent | elementType | ArrowDropDownIcon | 矢印を表示するアイコンです。 |
| id | string | \- | ラッパー要素のid、またはnativeの場合はselect要素のidです。 |
| input | element | \- | Input要素です。material-ui専用のInputである必要はありません。 |
| inputProps | object | \- | input要素に適用する[属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes)です。nativeがtrueの場合は、select要素に適用されます。 |
| label | node | \- | [OutlinedInput#label](https://mui.com/material-ui/api/outlined-input/#props)を見てください。 |
| labelId | string | \- | 追加のラベルとして働く要素のIDです。Selectには、この追加のラベルと選択された値がラベルとして付きます。 |
| MenuProps | object | \- | [Menu](https://mui.com/material-ui/api/menu/)要素に適用されるpropsです。 |
| multiple | bool | false | trueの場合、valueは配列でなければならず、メニューで複数の項目を選べるようになります。 |
| native | bool | false | trueの場合、コンポーネントはネイティブのselect要素を使います。 |
| onChange | func | \- | メニューの項目が選ばれたときに呼ばれるコールバックです。シグネチャ:function(event: SelectChangeEvent<Value>, child?: object) => voidevent: コールバックの元になったイベントです。新しい値はevent.target.value（any）で取り出せます。警告: ブラウザの自動入力で起きた場合を除き、これはchangeイベントではなく汎用のイベントです。child nativeがfalse（既定）のときに選ばれたReact要素です。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。制御されたモード（open propを参照）と非制御のモード（Selectが閉じたことを検知するため）のどちらでも使えます。シグネチャ:function(event: object) => voidevent: コールバックの元になったイベントです。 |
| onOpen | func | \- | コンポーネントが開くよう求めたときに呼ばれるコールバックです。制御されたモード（open propを参照）と非制御のモード（Selectが開いたことを検知するため）のどちらでも使えます。シグネチャ:function(event: object) => voidevent: コールバックの元になったイベントです。 |
| open | bool | \- | trueの場合、コンポーネントを表示します。native propがfalse（既定）のときだけ使えます。 |
| renderValue | func | \- | 選ばれた値をレンダーします。native propがfalse（既定）のときだけ使えます。シグネチャ:function(value: any) => ReactNodevalue: コンポーネントに渡された値です。 |
| SelectDisplayProps | object | \- | クリックできるdiv要素に適用されるpropsです。 |
| size | 'medium'\| 'small'\| string | \- | コンポーネントのサイズです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | ''\| any | \- | 入力の値です。空の文字列を渡すと、どの選択肢も選択されません。使える選択肢をどれも選択したくない場合は、空の文字列''にしてください。値がオブジェクトの場合、選択されるには選択肢と参照として等しい必要があります。値がオブジェクトでない場合、選択されるには、その文字列表現が選択肢の文字列表現と一致する必要があります。 |
| variant | 'filled'\| 'outlined'\| 'standard' | 'outlined' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Selectでも[OutlinedInput](https://mui.com/material-ui/api/outlined-input/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiSelect`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | selectコンポーネントのdisabledクラスに適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | フォーカスがある場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-filled | filled | variant="filled"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-icon | icon | アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiSelect-iconOpen | iconOpen | ポップアップが開いている場合に、アイコンのコンポーネントに適用されるスタイルです。 |
| .MuiSelect-multiple | multiple | multiple={true}の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-nativeInput | nativeInput | 下にあるネイティブのinputコンポーネントに適用されるスタイルです。 |
| .MuiSelect-outlined | outlined | variant="outlined"の場合に、selectコンポーネントに適用されるスタイルです。 |
| .MuiSelect-root | root | ルート要素に適用されるスタイルです。 |
| .MuiSelect-select | select | selectコンポーネントのselectクラスに適用されるスタイルです。 |
| .MuiSelect-standard | standard | variant="standard"の場合に、selectコンポーネントに適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Select/Select.js)を見ることを検討してください。
