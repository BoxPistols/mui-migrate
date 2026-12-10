---
title: "部品：Text Field・Textarea Autosize（7/8）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので8章に分けています（これは7章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Text Field](https://mui.com/material-ui/react-text-field/)
- [Textarea Autosize](https://mui.com/material-ui/react-textarea-autosize/)
- [FilledInput API](https://mui.com/material-ui/api/filled-input/)
- [FormControl API](https://mui.com/material-ui/api/form-control/)
- [FormHelperText API](https://mui.com/material-ui/api/form-helper-text/)
- [Input API](https://mui.com/material-ui/api/input/)
- [InputAdornment API](https://mui.com/material-ui/api/input-adornment/)
- [InputBase API](https://mui.com/material-ui/api/input-base/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「FormattedInputs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#integration-with-3rd-party-input-libraries)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><label class="MuiInputLabel-root MuiInputLabel-root x2" data-shrink="true" for="_r_1_-input">react-imask</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="_r_1_-input" class="x4" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">(100) 000-0000</span></div></div><div class="x5" inputmode="numeric"><label class="MuiInputLabel-root MuiInputLabel-root x2" data-shrink="true" for="_r_2_" id="_r_2_-label">react-number-format</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="_r_2_" class="x4" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">$1,320</span></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row}.x1,.x5{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x2{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.x3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x4{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}label+.x3,.MuiInputLabel-root+.x3{margin-top:16px}.x3::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x3::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x3::after{border-bottom:2px solid var(--mui-palette-primary-main)}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}</style>
```

:::details FormattedInputs.tsx（コード、71行）
```tsx:FormattedInputs.tsx
import * as React from 'react';
import { IMaskInput } from 'react-imask';
import { NumericFormat } from 'react-number-format';
import Stack from '@mui/material/Stack';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';

interface CustomProps {
  onChange: (event: { target: { name: string; value: string } }) => void;
  name: string;
}

const TextMaskCustom = React.forwardRef<HTMLInputElement, CustomProps>(
  function TextMaskCustom(props, ref) {
    const { onChange, ...other } = props;
    return (
      <IMaskInput
        {...other}
        mask="(#00) 000-0000"
        definitions={{
          '#': /[1-9]/,
        }}
        inputRef={ref}
        onAccept={(value: any) => onChange({ target: { name: props.name, value } })}
        overwrite
      />
    );
  },
);

export default function FormattedInputs() {
  const id = React.useId();
  const [values, setValues] = React.useState({
    textmask: '(100) 000-0000',
    numberformat: '1320',
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValues({
      ...values,
      [event.target.name]: event.target.value,
    });
  };

  return (
    <Stack direction="row" spacing={2}>
      <FormControl variant="standard">
        <InputLabel htmlFor={`${id}-input`}>react-imask</InputLabel>
        <Input
          value={values.textmask}
          onChange={handleChange}
          name="textmask"
          id={`${id}-input`}
          inputComponent={TextMaskCustom as any}
        />
      </FormControl>
      <NumericFormat
        value={values.numberformat}
        onChange={handleChange}
        customInput={TextField}
        thousandSeparator
        valueIsNumericString
        prefix="$"
        variant="standard"
        label="react-number-format"
      />
    </Stack>
  );
}
```
:::

渡す入力のコンポーネントは、次のインターフェースを実装した値を持つrefを公開する必要があります。

```ts
interface InputElement {
  focus(): void;
  value?: string;
}
```

```jsx
const MyInputComponent = React.forwardRef((props, ref) => {
  const { component: Component, ...other } = props;

  // implement `InputElement` interface
  React.useImperativeHandle(ref, () => ({
    focus: () => {
      // logic to focus the rendered component from 3rd party belongs here
    },
    // hiding the value e.g. react-stripe-elements
  }));

  // `Component` will be your `SomeThirdPartyComponent` from below
  return <Component {...other} />;
});

// usage
<TextField
  slotProps={{
    input: {
      inputComponent: MyInputComponent,
      inputProps: {
        component: SomeThirdPartyComponent,
      },
    },
  }}
/>;
```

## アクセシビリティ（Accessibility）

テキストフィールドをアクセシブルにするには、入力欄をラベルと補助テキストに結び付ける必要があります。中にあるDOMのノードは、次の構造にします。

```jsx
<div class="form-control">
  <label for="my-input">Email address</label>
  <input id="my-input" aria-describedby="my-helper-text" />
  <span id="my-helper-text">We'll never share your email.</span>
</div>
```

- `TextField`コンポーネントを使っている場合は、一意の`id`を渡すだけで済みます。ただし、`TextField`をクライアント側だけで使う場合は不要です。UIがハイドレーションされるまで、`id`を明示していない`TextField`には、ラベルが結び付きません。
- コンポーネントを組み立てて使う場合は、次のようにします。

```jsx
<FormControl>
  <InputLabel htmlFor="my-input">Email address</InputLabel>
  <Input id="my-input" aria-describedby="my-helper-text" />
  <FormHelperText id="my-helper-text">We'll never share your email.</FormHelperText>
</FormControl>
```

## 補完するプロジェクト（Supplementary projects）

より高度な使い方では、次のものが役に立つかもしれません。

- [react-hook-form-mui](https://github.com/dohomi/react-hook-form-mui)：Material UIと[react-hook-form](https://react-hook-form.com/)を組み合わせたものです。
- [formik-material-ui](https://github.com/stackworx/formik-mui)：Material UIを[formik](https://formik.org/)と一緒に使うためのバインディングです。
- [mui-rff](https://github.com/lookfirst/mui-rff)：Material UIを[React Final Form](https://final-form.org/react)と一緒に使うためのバインディングです。
- [@ui-schema/ds-material](https://www.npmjs.com/package/@ui-schema/ds-material)：Material UIを[UI Schema](https://github.com/ui-schema/ui-schema)と一緒に使うためのバインディングです。JSON Schemaに対応しています。

# 高さが自動で変わるテキストエリア（Textarea Autosize）

Textarea Autosizeコンポーネントは、中の内容の長さに合わせて高さを自動で調整します。

:::message
【この本の注釈】このページの要点
- `TextareaAutosize`は、ネイティブの`<textarea>`の代わりに使うユーティリティーのコンポーネントです
- キーボードからの入力やウィンドウの大きさの変更に合わせて、高さが自動で変わります
- 空のときは1行で表示されます
- 最小の高さは`minRows`、最大の高さは`maxRows`で、行数で指定します
:::

## はじめに（Introduction）

Textarea Autosizeは、HTMLのネイティブの`<textarea>`の代わりになるユーティリティーのコンポーネントです。キーボードからの入力や、ウィンドウの大きさが変わったときのイベントに応じて、高さが自動で調整されます。

既定では、空のTextarea Autosizeコンポーネントは、次のデモのように1行でレンダーされます。

デモ「EmptyTextarea」（[公式サイトで動きを見る](https://mui.com/material-ui/react-textarea-autosize/#introduction)）

```html-embed
<div class="mui-demo"><div aria-label="empty textarea" style="width: 200px; height: 20px; overflow: hidden; font-family: monospace; font-size: 13.3333px; line-height: normal; letter-spacing: normal; white-space: pre-wrap; color: rgb(0, 0, 0); background-color: rgb(255, 255, 255); cursor: text; padding: 2px; border-width: 1px; border-style: solid; border-color: rgb(118, 118, 118); overflow-wrap: break-word;"><span style="opacity: 1;">Empty</span></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<TextareaAutosize
  aria-label="empty textarea"
  placeholder="Empty"
  style={{ width: 200 }}
/>
```

:::details EmptyTextarea.tsx（コードの全体、11行）
```tsx:EmptyTextarea.tsx
import TextareaAutosize from '@mui/material/TextareaAutosize';

export default function EmptyTextarea() {
  return (
    <TextareaAutosize
      aria-label="empty textarea"
      placeholder="Empty"
      style={{ width: 200 }}
    />
  );
}
```
:::

## 基本（Basics）

### インポート（Import）

```jsx
import TextareaAutosize from '@mui/material/TextareaAutosize';
```

### 最小の高さ（Minimum height）

`minRows` propで、コンポーネントの最小の高さを決めます。

デモ「MinHeightTextarea」（[公式サイトで動きを見る](https://mui.com/material-ui/react-textarea-autosize/#minimum-height)）

```html-embed
<div class="mui-demo"><div aria-label="minimum height" style="width: 200px; height: 48px; font-family: monospace; font-size: 13.3333px; line-height: normal; letter-spacing: normal; white-space: pre-wrap; color: rgb(0, 0, 0); background-color: rgb(255, 255, 255); cursor: text; padding: 2px; border-width: 1px; border-style: solid; border-color: rgb(118, 118, 118); overflow: auto; overflow-wrap: break-word;"><span style="opacity: 1;">Minimum 3 rows</span></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<TextareaAutosize
  aria-label="minimum height"
  minRows={3}
  placeholder="Minimum 3 rows"
  style={{ width: 200 }}
/>
```

:::details MinHeightTextarea.tsx（コードの全体、12行）
```tsx:MinHeightTextarea.tsx
import TextareaAutosize from '@mui/material/TextareaAutosize';

export default function MinHeightTextarea() {
  return (
    <TextareaAutosize
      aria-label="minimum height"
      minRows={3}
      placeholder="Minimum 3 rows"
      style={{ width: 200 }}
    />
  );
}
```
:::

### 最大の高さ（Maximum height）

`maxRows` propで、コンポーネントの最大の高さを決めます。

デモ「MaxHeightTextarea」（[公式サイトで動きを見る](https://mui.com/material-ui/react-textarea-autosize/#maximum-height)）

```html-embed
<div class="mui-demo"><div aria-label="maximum height" style="width: 200px; height: 62px; font-family: monospace; font-size: 13.3333px; line-height: normal; letter-spacing: normal; white-space: pre-wrap; color: rgb(0, 0, 0); background-color: rgb(255, 255, 255); cursor: text; padding: 2px; border-width: 1px; border-style: solid; border-color: rgb(118, 118, 118); overflow: auto; overflow-wrap: break-word;">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua.</div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<TextareaAutosize
  maxRows={4}
  aria-label="maximum height"
  placeholder="Maximum 4 rows"
  defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
      ut labore et dolore magna aliqua."
  style={{ width: 200 }}
/>
```

:::details MaxHeightTextarea.tsx（コードの全体、14行）
```tsx:MaxHeightTextarea.tsx
import TextareaAutosize from '@mui/material/TextareaAutosize';

export default function MaxHeightTextarea() {
  return (
    <TextareaAutosize
      maxRows={4}
      aria-label="maximum height"
      placeholder="Maximum 4 rows"
      defaultValue="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt
          ut labore et dolore magna aliqua."
      style={{ width: 200 }}
    />
  );
}
```
:::

# APIリファレンス

## FilledInput API

ReactのFilledInputコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Text Field](https://mui.com/material-ui/react-text-field/)

### インポート（Import）
```jsx
import FilledInput from '@mui/material/FilledInput';
// or
import { FilledInput } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[InputBase](#inputbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoComplete | string | \- | このpropは、特にモバイル端末で、利用者がフォームを速く入力できるようにします。名前は紛らわしいかもしれませんが、実際は自動入力（autofill）に近いものです。詳しくは[仕様](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill)を参照してください。 |
| autoFocus | bool | \- | trueの場合、最初のマウントのときにinput要素にフォーカスします。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| color | 'primary'\| 'secondary'\| string | \- | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（'primary'）です。 |
| defaultValue | any | \- | 既定値です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | \- | trueの場合、コンポーネントは無効になります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| disableUnderline | bool | false | trueの場合、inputに下線が付きません。 |
| endAdornment | node | \- | このコンポーネントの末尾に置くInputAdornmentです。 |
| error | bool | \- | trueの場合、inputはエラーを示します。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| fullWidth | bool | false | trueの場合、inputはコンテナの幅いっぱいに広がります。 |
| hiddenLabel | bool | false | trueの場合、ラベルを隠します。FilledInputの密度を上げるために使います。input要素には必ずaria-labelを付けてください。 |
| id | string | \- | input要素のidです。 |
| inputComponent | elementType | 'input' | input要素に使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| inputProps | object | {} | input要素に適用される[属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes)です。 |
| inputRef | ref | \- | input要素にrefを渡します。 |
| margin | 'dense'\| 'none' | \- | denseの場合、縦のスペーシングを調整します。通常はFormControlからコンテキストで受け取ります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（'none'）です。 |
| maxRows | number\| string | \- | multilineオプションがtrueのときに表示する最大の行数です。 |
| minRows | number\| string | \- | multilineオプションがtrueのときに表示する最小の行数です。 |
| multiline | bool | false | trueの場合、[TextareaAutosize](https://mui.com/material-ui/react-textarea-autosize/)要素をレンダーします。 |
| name | string | \- | input要素のname属性です。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLTextAreaElement \| HTMLInputElement>) => void。event：コールバックのイベントの発生元です。event.target.value（string）にアクセスすると、新しい値を取り出せます。 |
| placeholder | string | \- | 利用者が値を入力する前に、inputの中に表示される短いヒントです。 |
| readOnly | bool | \- | 利用者がフィールドの値を変えられないようにします（フィールドの操作自体は妨げません）。 |
| required | bool | \- | trueの場合、input要素は必須になります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| rows | number\| string | \- | multilineオプションがtrueのときに表示する行数です。 |
| slotProps | { input?: object, root?: object } | {} | スロットのコンポーネントに渡す追加のpropsです。既存のpropsを上書きすることも、新しいpropsを足すこともできます。 |
| slots | { input?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| startAdornment | node | \- | このコンポーネントの先頭に置くInputAdornmentです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| type | string | 'text' | input要素の種類です。[有効なHTML5のinputの種類](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#input%5Ftypes)にしてください。 |
| value | any | \- | input要素の値です。制御されたコンポーネントでは必須です。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、FilledInputでも[InputBase](#inputbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiFilledInput`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | コンポーネントがフォーカスされているときに、ルート要素に適用される状態のクラスです。 |
| .MuiFilledInput-adornedEnd | adornedEnd | endAdornmentを指定した場合に、ルート要素に適用されるスタイルです。 |
| .MuiFilledInput-adornedStart | adornedStart | startAdornmentを指定した場合に、ルート要素に適用されるスタイルです。 |
| .MuiFilledInput-colorSecondary | colorSecondary | colorがsecondaryの場合に、ルート要素に適用されるスタイルです。 |
| .MuiFilledInput-hiddenLabel | hiddenLabel | hiddenLabel={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFilledInput-input | input | input要素に適用されるスタイルです。 |
| .MuiFilledInput-multiline | multiline | multiline={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFilledInput-root | root | ルート要素に適用されるスタイルです。 |
| .MuiFilledInput-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFilledInput-underline | underline | disableUnderline={true}でない場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FilledInput/FilledInput.js)を見ることを検討してください。

## FormControl API

ReactのFormControlコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Checkbox](https://mui.com/material-ui/react-checkbox/)
- [Number Field](https://mui.com/material-ui/react-number-field/)
- [Radio Group](https://mui.com/material-ui/react-radio-button/)
- [Switch](https://mui.com/material-ui/react-switch/)
- [Text Field](https://mui.com/material-ui/react-text-field/)

### インポート（Import）
```jsx
import FormControl from '@mui/material/FormControl';
// or
import { FormControl } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

フォームの入力欄に、filled、focused、error、requiredのようなコンテキストを渡します。コンテキストに頼ることで柔軟に扱え、`FormControl`の子要素の間で状態が常にそろうことを保証できます。このコンテキストは次のコンポーネントが使います。

- FormLabel
- FormHelperText
- Input
- InputLabel

下に組み合わせの例を1つ載せています。ほかの例は[デモ](https://mui.com/material-ui/react-text-field/#components)にあります。

```jsx
<FormControl>
  <InputLabel htmlFor="my-input">Email address</InputLabel>
  <Input id="my-input" aria-describedby="my-helper-text" />
  <FormHelperText id="my-helper-text">We'll never share your email.</FormHelperText>
</FormControl>

```

コピーコピーしました（またはC）

⚠️FormControlの中で使える`InputBase`は1つだけです。複数あると見た目が食い違うためです。たとえば、同時にフォーカスできる入力欄は1つだけなので、状態を共有すべきではありません。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | false | trueの場合、ラベル、入力欄、補助テキストを無効の状態で表示します。 |
| error | bool | false | trueの場合、ラベルをエラーの状態で表示します。 |
| focused | bool | \- | trueの場合、コンポーネントをフォーカスされた状態で表示します。 |
| fullWidth | bool | false | trueの場合、コンポーネントがコンテナの幅いっぱいに広がります。 |
| hiddenLabel | bool | false | trueの場合、ラベルを隠します。FilledInputの密度を上げるために使います。input要素には必ずaria-labelを付けてください。 |
| margin | 'dense'\| 'none'\| 'normal' | 'none' | denseまたはnormalの場合、このコンポーネントと中に含まれるコンポーネントの縦のスペーシングを調整します。 |
| required | bool | false | trueの場合、ラベルはinputが必須であることを示します。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| 'standard' | 'outlined' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiFormControl`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiFormControl-fullWidth | fullWidth | fullWidth={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControl-marginDense | marginDense | margin="dense"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControl-marginNormal | marginNormal | margin="normal"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormControl-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FormControl/FormControl.js)を見ることを検討してください。

## FormHelperText API

ReactのFormHelperTextコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Number Field](https://mui.com/material-ui/react-number-field/)
- [Text Field](https://mui.com/material-ui/react-text-field/)

### インポート（Import）
```jsx
import FormHelperText from '@mui/material/FormHelperText';
// or
import { FormHelperText } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの内容です。' 'を渡すと、このコンポーネントは後で表示するメッセージのために1行の高さを確保します。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| component | elementType | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disabled | bool | trueの場合、補助テキストを無効の状態で表示します。 |
| error | bool | trueの場合、補助テキストをエラーの状態で表示します。 |
| filled | bool | trueの場合、補助テキストにfilledのclassesのキーを使います。 |
| focused | bool | trueの場合、補助テキストにfocusedのclassesのキーを使います。 |
| margin | 'dense' | denseの場合、縦のスペーシングを調整します。通常はFormControlからコンテキストで受け取ります。 |
| required | bool | trueの場合、補助テキストにrequiredのclassesのキーを使います。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| 'standard'\| string | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiFormHelperText`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | focused={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-required |  | required={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormHelperText-contained | contained | variant="filled"またはvariant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiFormHelperText-filled | filled | filled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiFormHelperText-root | root | ルート要素に適用されるスタイルです。 |
| .MuiFormHelperText-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/FormHelperText/FormHelperText.js)を見ることを検討してください。

## Input API

ReactのInputコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Text Field](https://mui.com/material-ui/react-text-field/)

### インポート（Import）
```jsx
import Input from '@mui/material/Input';
// or
import { Input } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[InputBase](#inputbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoComplete | string | \- | このpropは、特にモバイル端末で、利用者がフォームを速く入力できるようにします。名前は紛らわしいかもしれませんが、実際は自動入力（autofill）に近いものです。詳しくは[仕様](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill)を参照してください。 |
| autoFocus | bool | \- | trueの場合、最初のマウントのときにinput要素にフォーカスします。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| color | 'primary'\| 'secondary'\| string | \- | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（'primary'）です。 |
| defaultValue | any | \- | 既定値です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | \- | trueの場合、コンポーネントは無効になります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| disableUnderline | bool | false | trueの場合、inputに下線が付きません。 |
| endAdornment | node | \- | このコンポーネントの末尾に置くInputAdornmentです。 |
| error | bool | \- | trueの場合、inputはエラーを示します。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| fullWidth | bool | false | trueの場合、inputはコンテナの幅いっぱいに広がります。 |
| id | string | \- | input要素のidです。 |
| inputComponent | elementType | 'input' | input要素に使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| inputProps | object | {} | input要素に適用される[属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes)です。 |
| inputRef | ref | \- | input要素にrefを渡します。 |
| margin | 'dense'\| 'none' | \- | denseの場合、縦のスペーシングを調整します。通常はFormControlからコンテキストで受け取ります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（'none'）です。 |
| maxRows | number\| string | \- | multilineオプションがtrueのときに表示する最大の行数です。 |
| minRows | number\| string | \- | multilineオプションがtrueのときに表示する最小の行数です。 |
| multiline | bool | false | trueの場合、[TextareaAutosize](https://mui.com/material-ui/react-textarea-autosize/)要素をレンダーします。 |
| name | string | \- | input要素のname属性です。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLTextAreaElement \| HTMLInputElement>) => void。event：コールバックのイベントの発生元です。event.target.value（string）にアクセスすると、新しい値を取り出せます。 |
| placeholder | string | \- | 利用者が値を入力する前に、inputの中に表示される短いヒントです。 |
| readOnly | bool | \- | 利用者がフィールドの値を変えられないようにします（フィールドの操作自体は妨げません）。 |
| required | bool | \- | trueの場合、input要素は必須になります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| rows | number\| string | \- | multilineオプションがtrueのときに表示する行数です。 |
| slotProps | { input?: object, root?: object } | {} | スロットのコンポーネントに渡す追加のpropsです。既存のpropsを上書きすることも、新しいpropsを足すこともできます。 |
| slots | { input?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| startAdornment | node | \- | このコンポーネントの先頭に置くInputAdornmentです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| type | string | 'text' | input要素の種類です。[有効なHTML5のinputの種類](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#input%5Ftypes)にしてください。 |
| value | any | \- | input要素の値です。制御されたコンポーネントでは必須です。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Inputでも[InputBase](#inputbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiInput`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用されるスタイルです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | コンポーネントがフォーカスされている場合に、ルート要素に適用されるスタイルです。 |
| .MuiInput-colorSecondary | colorSecondary | colorがsecondaryの場合に、ルート要素に適用されるスタイルです。 |
| .MuiInput-formControl | formControl | コンポーネントがFormControlの子孫の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInput-fullWidth | fullWidth | fullWidth={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInput-input | input | input要素に適用されるスタイルです。 |
| .MuiInput-inputTypeSearch | inputTypeSearch | type="search"の場合に、input要素に適用されるスタイルです。 |
| .MuiInput-multiline | multiline | multiline={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInput-root | root | ルート要素に適用されるスタイルです。 |
| .MuiInput-sizeSmall | sizeSmall | size="small"の場合に、input要素に適用されるスタイルです。 |
| .MuiInput-underline | underline | disableUnderline={true}でない場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Input/Input.js)を見ることを検討してください。

## InputAdornment API

ReactのInputAdornmentコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Text Field](https://mui.com/material-ui/react-text-field/)

### インポート（Import）
```jsx
import InputAdornment from '@mui/material/InputAdornment';
// or
import { InputAdornment } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| position\* | 'end'\| 'start' | \- | Inputを基準にして、この装飾が表示される位置です。 |
| children | node | \- | コンポーネントの内容です。ふつうはIconButtonか文字列です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| disablePointerEvents | bool | false | ルートでポインターイベントを無効にします。これにより、装飾部分の内容をクリックすると入力欄にフォーカスが移ります。 |
| disableTypography | bool | false | childrenが文字列のとき、Typographyコンポーネントで包まないようにします。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| 'standard' | \- | 使うバリアントです。注: TextFieldコンポーネントやFormControlコンポーネントを使っている場合は、これを手で設定する必要はありません。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiInputAdornment`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiInputAdornment-disablePointerEvents | disablePointerEvents | disablePointerEvents={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputAdornment-filled | filled | variant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputAdornment-hiddenLabel | hiddenLabel | 装飾が<FormControl hiddenLabel />の中で使われている場合に適用されるスタイルです。 |
| .MuiInputAdornment-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputAdornment-positionEnd | positionEnd | position="end"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputAdornment-positionStart | positionStart | position="start"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputAdornment-root | root | ルート要素に適用されるスタイルです。 |
| .MuiInputAdornment-sizeSmall | sizeSmall | 装飾が<FormControl size="small" />の中で使われている場合に適用されるスタイルです。 |
| .MuiInputAdornment-standard | standard | variant="standard"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/InputAdornment/InputAdornment.js)を見ることを検討してください。

## InputBase API

ReactのInputBaseコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Text Field](https://mui.com/material-ui/react-text-field/)

### インポート（Import）
```jsx
import InputBase from '@mui/material/InputBase';
// or
import { InputBase } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

`InputBase`に含まれるスタイルはできるだけ少なくしてあります。入力欄を作るための単純な部品として使うことを目的にしています。多くのスタイルのリセットと、状態の処理を含みます。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoComplete | string | \- | このpropは、特にモバイル端末で、利用者がフォームを速く入力できるようにします。名前は紛らわしいかもしれませんが、実際は自動入力（autofill）に近いものです。詳しくは[仕様](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill)を参照してください。 |
| autoFocus | bool | \- | trueの場合、最初のマウントのときにinput要素にフォーカスします。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](https://mui.com/material-ui/api/input-base/#classes)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | \- | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（'primary'）です。 |
| defaultValue | any | \- | 既定値です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | \- | trueの場合、コンポーネントは無効になります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| disableInjectingGlobalStyles | bool | false | trueの場合、自動入力用のキーフレームを入力欄のスタイルと一緒に挿入しません。アプリの最上位で挿入するようにしてください。非推奨: キーフレームは入力欄のスタイルと一緒に挿入されるので、入力欄ごとのスタイルシートを避ける必要はもうありません。このpropは今後のメジャーリリースで取り除かれます。詳しくは[非推奨のAPIからの移行](https://mui.com/material-ui/migration/migrating-from-deprecated-apis/)を見てください。 |
| endAdornment | node | \- | このコンポーネントの末尾に置くInputAdornmentです。 |
| error | bool | \- | trueの場合、inputはエラーを示します。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| fullWidth | bool | false | trueの場合、inputはコンテナの幅いっぱいに広がります。 |
| id | string | \- | input要素のidです。 |
| inputComponent | element type | 'input' | input要素に使うコンポーネントです。HTML要素を使う場合は文字列を、そうでなければコンポーネントを渡します。このコンポーネントは[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| inputProps | object | {} | input要素に適用される[属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes)です。 |
| inputRef | ref | \- | input要素にrefを渡します。 |
| margin | 'dense'\| 'none' | \- | denseの場合、縦のスペーシングを調整します。通常はFormControlからコンテキストで受け取ります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（'none'）です。 |
| maxRows | number\| string | \- | multilineオプションがtrueのときに表示する最大の行数です。 |
| minRows | number\| string | \- | multilineオプションがtrueのときに表示する最小の行数です。 |
| multiline | bool | false | trueの場合、[TextareaAutosize](https://mui.com/material-ui/react-textarea-autosize/)要素をレンダーします。 |
| name | string | \- | input要素のname属性です。 |
| onBlur | func | \- | 入力欄からフォーカスが外れたときに呼ばれるコールバックです。最初の引数（event）がundefinedのことがある点に注意してください。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLTextAreaElement \| HTMLInputElement>) => void。event：コールバックのイベントの発生元です。event.target.value（string）にアクセスすると、新しい値を取り出せます。 |
| onInvalid | func | \- | 入力が制約を満たさないときに呼ばれるコールバックです。 |
| placeholder | string | \- | 利用者が値を入力する前に、inputの中に表示される短いヒントです。 |
| readOnly | bool | \- | 利用者がフィールドの値を変えられないようにします（フィールドの操作自体は妨げません）。 |
| required | bool | \- | trueの場合、input要素は必須になります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| rows | number\| string | \- | multilineオプションがtrueのときに表示する行数です。 |
| size | 'medium'\| 'small'\| string | \- | コンポーネントのサイズです。 |
| slotProps | { input?: object, root?: object } | {} | スロットのコンポーネントに渡す追加のpropsです。既存のpropsを上書きすることも、新しいpropsを足すこともできます。 |
| slots | { input?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| startAdornment | node | \- | このコンポーネントの先頭に置くInputAdornmentです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| type | string | 'text' | input要素の種類です。[有効なHTML5のinputの種類](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#input%5Ftypes)にしてください。 |
| value | any | \- | input要素の値です。制御されたコンポーネントでは必須です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiInputBase`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。
