---
title: "部品：Text Field・Textarea Autosize（2/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Text Field](https://mui.com/material-ui/react-text-field/)
- [Textarea Autosize](https://mui.com/material-ui/react-textarea-autosize/)
- [FilledInput API](https://mui.com/material-ui/api/filled-input/)
- [FormControl API](https://mui.com/material-ui/api/form-control/)
- [FormHelperText API](https://mui.com/material-ui/api/form-helper-text/)
- [Input API](https://mui.com/material-ui/api/input/)
- [InputAdornment API](https://mui.com/material-ui/api/input-adornment/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

### テーマのスタイルの上書きのAPIを使う（Using the theme style overrides API）

`styleOverrides`のキーを使うと、Material UIがDOMに入れるどのスタイルでも変えられます。詳しくは[テーマのスタイルの上書き](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)のドキュメントを見てください。

デモ「CustomizedInputsStyleOverrides」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#using-the-theme-style-overrides-api)）

![デモ「CustomizedInputsStyleOverrides」の画面](/images/mui-complete-manual/components/text-fields/CustomizedInputsStyleOverrides.png =700x)

```tsx
<ThemeProvider theme={customTheme(outerTheme)}>
  <TextField label="Outlined" />
  <TextField label="Filled" variant="filled" />
  <TextField label="Standard" variant="standard" />
</ThemeProvider>
```

:::details CustomizedInputsStyleOverrides.tsx（コードの全体、90行）
```tsx:CustomizedInputsStyleOverrides.tsx
import TextField from '@mui/material/TextField';
import { outlinedInputClasses } from '@mui/material/OutlinedInput';
import Box from '@mui/material/Box';
import type { Theme } from '@mui/material/styles';
import { ThemeProvider, useTheme } from '@mui/material/styles';

const customTheme = (outerTheme: Theme): Theme => ({
  ...outerTheme,
  components: {
    ...outerTheme.components,
    MuiTextField: {
      styleOverrides: {
        root: ({ theme }) => ({
          '--TextField-brandBorderColor': '#E0E3E7',
          '--TextField-brandBorderHoverColor': '#B2BAC2',
          '--TextField-brandBorderFocusedColor': '#6F7E8C',
          ...theme.applyStyles('dark', {
            '--TextField-brandBorderColor': '#6F7E8C',
            '--TextField-brandBorderHoverColor': '#B2BAC2',
            '--TextField-brandBorderFocusedColor': '#E0E3E7',
          }),
          '& label.Mui-focused': {
            color: 'var(--TextField-brandBorderFocusedColor)',
          },
        }),
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: {
          borderColor: 'var(--TextField-brandBorderColor)',
        },
        root: {
          [`&:hover .${outlinedInputClasses.notchedOutline}`]: {
            borderColor: 'var(--TextField-brandBorderHoverColor)',
          },
          [`&.Mui-focused .${outlinedInputClasses.notchedOutline}`]: {
            borderColor: 'var(--TextField-brandBorderFocusedColor)',
          },
        },
      },
    },
    MuiFilledInput: {
      styleOverrides: {
        root: {
          '&::before, &::after': {
            borderBottom: '2px solid var(--TextField-brandBorderColor)',
          },
          '&:hover:not(.Mui-disabled, .Mui-error):before': {
            borderBottom: '2px solid var(--TextField-brandBorderHoverColor)',
          },
          '&.Mui-focused:after': {
            borderBottom: '2px solid var(--TextField-brandBorderFocusedColor)',
          },
        },
      },
    },
    MuiInput: {
      styleOverrides: {
        root: {
          '&::before': {
            borderBottom: '2px solid var(--TextField-brandBorderColor)',
          },
          '&:hover:not(.Mui-disabled, .Mui-error):before': {
            borderBottom: '2px solid var(--TextField-brandBorderHoverColor)',
          },
          '&.Mui-focused:after': {
            borderBottom: '2px solid var(--TextField-brandBorderFocusedColor)',
          },
        },
      },
    },
  },
});

export default function CustomizedInputsStyleOverrides() {
  const outerTheme = useTheme();

  return (
    <Box
      sx={{ display: 'grid', gridTemplateColumns: { sm: '1fr 1fr 1fr' }, gap: 2 }}
    >
      <ThemeProvider theme={customTheme(outerTheme)}>
        <TextField label="Outlined" />
        <TextField label="Filled" variant="filled" />
        <TextField label="Standard" variant="standard" />
      </ThemeProvider>
    </Box>
  );
}
```
:::

カスタマイズはCSSだけにとどまりません。コンポーネントを組み合わせて独自のコンポーネントを作り、アプリに独自の印象を持たせられます。次の例は、Googleマップを参考にして[`InputBase`](https://mui.com/material-ui/api/input-base/)コンポーネントで作ったものです。

デモ「CustomizedInputBase」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#using-the-theme-style-overrides-api)）

![デモ「CustomizedInputBase」の画面](/images/mui-complete-manual/components/text-fields/CustomizedInputBase.png =700x)

```tsx:CustomizedInputBase.tsx
import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import SearchIcon from '@mui/icons-material/Search';
import DirectionsIcon from '@mui/icons-material/Directions';

export default function CustomizedInputBase() {
  return (
    <Paper
      component="form"
      sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', width: 400 }}
    >
      <IconButton sx={{ p: '10px' }} aria-label="menu">
        <MenuIcon />
      </IconButton>
      <InputBase
        sx={{ ml: 1, flex: 1 }}
        placeholder="Search Google Maps"
        inputProps={{ 'aria-label': 'search google maps' }}
      />
      <IconButton type="button" sx={{ p: '10px' }} aria-label="search">
        <SearchIcon />
      </IconButton>
      <Divider sx={{ height: 28, m: 0.5 }} orientation="vertical" />
      <IconButton color="primary" sx={{ p: '10px' }} aria-label="directions">
        <DirectionsIcon />
      </IconButton>
    </Paper>
  );
}
```

### 自動入力のスタイル（Autofill styles）

ブラウザーが入力欄を自動入力すると、ブラウザーは入力欄に独自の背景色を塗ります。outlinedとfilledのバリアントでは、内側の`box-shadow`でこの背景色を覆えます。この`box-shadow`は、配色ごとにテーマのトークン`palette.Input.autofillWebkitBoxShadow`で設定します。既定では、ライトの配色では`none`（ブラウザーの色がそのまま見える）、ダークの配色では`0 0 0 100px #266798 inset`です。

このトークンは、[CSSテーマ変数](https://mui.com/material-ui/customization/css-theme-variables/overview/)を有効にしたときだけ適用されます。

```js
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        Input: { autofillWebkitBoxShadow: '0 0 0 100px #e8f0fe inset' },
      },
    },
    dark: {
      palette: {
        Input: { autofillWebkitBoxShadow: '0 0 0 100px #1e3a5f inset' },
      },
    },
  },
});
```

このトークンは文字の色には影響しません。ダークの配色では、自動入力された文字とキャレットは白のままです。

着想を得たい場合は、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/text-field)を見てください。

## `useFormControl`

高度なカスタマイズのために、`useFormControl()`フックが公開されています。このフックは、親の`FormControl`コンポーネントのコンテキストの値を返します。

API

```jsx
import { useFormControl } from '@mui/material/FormControl';
```

戻り値

`value`（object）

- `value.adornedStart`（bool）：子の`Input`または`Select`コンポーネントに、先頭の装飾があるかどうかを示します。
- `value.setAdornedStart`（func）：状態の値`adornedStart`を設定する関数です。
- `value.color`（string）：使われているテーマの色です。`FormControl`の`color` propから引き継ぎます。
- `value.disabled`（bool）：コンポーネントが無効の状態で表示されているかどうかを示します。`FormControl`の`disabled` propから引き継ぎます。
- `value.error`（bool）：コンポーネントがエラーの状態で表示されているかどうかを示します。`FormControl`の`error` propから引き継ぎます。
- `value.filled`（bool）：入力欄に値が入っているかどうかを示します。
- `value.focused`（bool）：コンポーネントとその子がフォーカスされた状態で表示されているかどうかを示します。
- `value.fullWidth`（bool）：コンポーネントがコンテナの幅いっぱいに広がっているかどうかを示します。`FormControl`の`fullWidth` propから引き継ぎます。
- `value.hiddenLabel`（bool）：ラベルが隠されているかどうかを示します。`FormControl`の`hiddenLabel` propから引き継ぎます。
- `value.required`（bool）：ラベルが、入力が必須であることを示しているかどうかを示します。`FormControl`の`required` propから引き継ぎます。
- `value.size`（string）：コンポーネントの大きさです。`FormControl`の`size` propから引き継ぎます。
- `value.variant`（string）：`FormControl`コンポーネントとその子で使われているバリアントです。`FormControl`の`variant` propから引き継ぎます。
- `value.onBlur`（func）：入力欄からフォーカスが外れたときに呼びます。
- `value.onFocus`（func）：入力欄にフォーカスが当たったときに呼びます。
- `value.onEmpty`（func）：入力欄が空になったときに呼びます。
- `value.onFilled`（func）：入力欄に値が入ったときに呼びます。

例

デモ「UseFormControl」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#useformcontrol)）

![デモ「UseFormControl」の画面](/images/mui-complete-manual/components/text-fields/UseFormControl.png =700x)

```tsx
<form noValidate autoComplete="off">
  <FormControl sx={{ width: '25ch' }}>
    <OutlinedInput placeholder="Please enter text" />
    <MyFormHelperText />
  </FormControl>
</form>
```

:::details UseFormControl.tsx（コードの全体、29行）
```tsx:UseFormControl.tsx
import * as React from 'react';
import FormControl, { useFormControl } from '@mui/material/FormControl';
import OutlinedInput from '@mui/material/OutlinedInput';
import FormHelperText from '@mui/material/FormHelperText';

function MyFormHelperText() {
  const { focused } = useFormControl() || {};

  const helperText = React.useMemo(() => {
    if (focused) {
      return 'This field is being focused';
    }

    return 'Helper text';
  }, [focused]);

  return <FormHelperText>{helperText}</FormHelperText>;
}

export default function UseFormControl() {
  return (
    <form noValidate autoComplete="off">
      <FormControl sx={{ width: '25ch' }}>
        <OutlinedInput placeholder="Please enter text" />
        <MyFormHelperText />
      </FormControl>
    </form>
  );
}
```
:::

## 制限（Limitations）

### 縮小（Shrink）

入力欄のラベルの「縮小」の状態は、常に正しいとは限りません。入力欄のラベルは、入力欄に何かが表示されたらすぐに縮むはずです。しかし、状況によっては「縮小」の状態を判断できません（日時の入力欄、Stripeの入力欄）。ラベルと内容が重なることがあります。

![shrink](https://mui.com/static/images/text-fields/shrink.png)

この問題を回避するには、ラベルの「縮小」の状態を強制します。

```jsx
<TextField slotProps={{ inputLabel: { shrink: true } }} />
```

または

```jsx
<InputLabel shrink>Count</InputLabel>
```

### 浮かぶラベル（Floating label）

浮かぶラベルは絶対位置で配置されます。ページのレイアウトには影響しません。正しく表示されるよう、入力欄をラベルより大きくしてください。

### type="number"

:::message alert
使い勝手の問題が起こりうるため、テキストフィールドで`type="number"`を使うことはおすすめしません。

- 一部の数字ではない文字（'e'、'+'、'-'、'.'）を受け付け、それ以外の文字は知らせずに捨てます
- スクロールで数を増減させる機能のせいで、意図しない、気づきにくい変更が起こることがあります
- ほかにもあります。`<input type="number">`の制限について詳しくは、[Why the GOV.UK Design System team changed the input type for numbers](https://technology.blog.gov.uk/2020/02/24/why-the-gov-uk-design-system-team-changed-the-input-type-for-numbers/)を見てください

  :::

数の検証をするテキストフィールドが必要なときは、代わりに[Number Field](https://mui.com/material-ui/react-number-field/)を使えます。

### 補助テキスト（Helper text）

補助テキストのpropは、テキストフィールドの高さに影響します。補助テキストのあるテキストフィールドと無いテキストフィールドを横に並べると、高さがそろいません。例を示します。

デモ「HelperTextMisaligned」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#helper-text)）

![デモ「HelperTextMisaligned」の画面](/images/mui-complete-manual/components/text-fields/HelperTextMisaligned.png =700x)

```tsx
<TextField
  helperText="Please enter your name"
  id="demo-helper-text-misaligned"
  label="Name"
/>
<TextField id="demo-helper-text-misaligned-no-helper" label="Name" />
```

:::details HelperTextMisaligned.tsx（コードの全体、15行）
```tsx:HelperTextMisaligned.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function HelperTextMisaligned() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', '& > :not(style)': { m: 1 } }}>
      <TextField
        helperText="Please enter your name"
        id="demo-helper-text-misaligned"
        label="Name"
      />
      <TextField id="demo-helper-text-misaligned-no-helper" label="Name" />
    </Box>
  );
}
```
:::

これは、`helperText` propに空白の文字を1つ渡すと直せます。

デモ「HelperTextAligned」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#helper-text)）

![デモ「HelperTextAligned」の画面](/images/mui-complete-manual/components/text-fields/HelperTextAligned.png =700x)

```tsx
<TextField
  helperText="Please enter your name"
  id="demo-helper-text-aligned"
  label="Name"
/>
<TextField
  helperText=" "
  id="demo-helper-text-aligned-no-helper"
  label="Name"
/>
```

:::details HelperTextAligned.tsx（コードの全体、19行）
```tsx:HelperTextAligned.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function HelperTextAligned() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', '& > :not(style)': { m: 1 } }}>
      <TextField
        helperText="Please enter your name"
        id="demo-helper-text-aligned"
        label="Name"
      />
      <TextField
        helperText=" "
        id="demo-helper-text-aligned-no-helper"
        label="Name"
      />
    </Box>
  );
}
```
:::

## 他社の入力のライブラリーとの統合（Integration with 3rd party input libraries）

他社のライブラリーを使って、入力欄の書式を整えられます。`inputComponent`プロパティーで、`<input>`要素の独自の実装を渡す必要があります。

次のデモでは、[react-imask](https://github.com/uNmAnNeR/imaskjs)と[react-number-format](https://github.com/s-yadav/react-number-format)のライブラリーを使っています。同じ考え方は、たとえば[react-stripe-element](https://github.com/mui/material-ui/issues/16037)にも使えます。

デモ「FormattedInputs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#integration-with-3rd-party-input-libraries)）

![デモ「FormattedInputs」の画面](/images/mui-complete-manual/components/text-fields/FormattedInputs.png =700x)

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

![デモ「EmptyTextarea」の画面](/images/mui-complete-manual/components/textarea-autosize/EmptyTextarea.png =700x)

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

![デモ「MinHeightTextarea」の画面](/images/mui-complete-manual/components/textarea-autosize/MinHeightTextarea.png =700x)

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

![デモ「MaxHeightTextarea」の画面](/images/mui-complete-manual/components/textarea-autosize/MaxHeightTextarea.png =700x)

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
[InputBase](https://mui.com/material-ui/api/input-base/)コンポーネントのpropsも使えます。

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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| type | string | 'text' | input要素の種類です。[有効なHTML5のinputの種類](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#input%5Ftypes)にしてください。 |
| value | any | \- | input要素の値です。制御されたコンポーネントでは必須です。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、FilledInputでも[InputBase](https://mui.com/material-ui/api/input-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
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
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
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
[InputBase](https://mui.com/material-ui/api/input-base/)コンポーネントのpropsも使えます。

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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| type | string | 'text' | input要素の種類です。[有効なHTML5のinputの種類](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#input%5Ftypes)にしてください。 |
| value | any | \- | input要素の値です。制御されたコンポーネントでは必須です。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Inputでも[InputBase](https://mui.com/material-ui/api/input-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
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
