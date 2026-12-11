---
title: "部品：Text Field・Textarea Autosize（1/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Text Field](https://mui.com/material-ui/react-text-field/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# テキストフィールド（Text Field）

テキストフィールドを使うと、利用者は文字を入力し、編集できます。

テキストフィールドは、利用者がUIに文字を入力するためのものです。通常はフォームやダイアログの中に置かれます。

:::message
【この本の注釈】このページの要点
- `TextField`は、ラベル・入力欄・補助テキストをまとめたフォームの部品で、`outlined`（既定）・`filled`・`standard`の3つのバリアントがあります
- 中の`<input>`要素に属性を渡すときは`slotProps.htmlInput`を使い、`slotProps.input`（Inputコンポーネント）と区別します
- `multiline`で複数行、`select`で選択式になり、`InputAdornment`で前後に文字やアイコンを置けます
- 細かく組み立てたいときは、`FormControl`・`InputLabel`・`Input`・`FormHelperText`などの小さなコンポーネントを直接使います
:::

:::message
【この本の注釈】補足：この本でのラベルの扱い
- このページの見本は、公式のデモを既定のテーマで描いたものです。ラベルは枠の中から浮き上がります
- この本が勧めるのは、ラベルを入力欄の外の上に置く形です。空の欄と値の入った欄でラベルの場所と大きさが変わらず、`placeholder`が空の欄でも見えます
- 理由、得るものと失うもの、テーマの設定は、「MUIリセット：入力欄のラベルを枠の外に置く」の章（4冊め）にあります
:::

## 基本のTextField（Basic TextField）

ラッパーである`TextField`コンポーネントは、ラベル、入力欄、補助テキストを含む、完結したフォームの部品です。outlined（既定）、filled、standardの3つのバリアントがあります。

デモ「BasicTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#basic-textfield)）

![デモ「BasicTextFields」の画面](/images/mui-complete-manual/components/text-fields/BasicTextFields.png =700x)

```tsx
<TextField id="outlined-basic" label="Outlined" variant="outlined" />
<TextField id="filled-basic" label="Filled" variant="filled" />
<TextField id="standard-basic" label="Standard" variant="standard" />
```

:::details BasicTextFields.tsx（コードの全体、17行）
```tsx:BasicTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function BasicTextFields() {
  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField id="outlined-basic" label="Outlined" variant="outlined" />
      <TextField id="filled-basic" label="Filled" variant="filled" />
      <TextField id="standard-basic" label="Standard" variant="standard" />
    </Box>
  );
}
```
:::

:::message
テキストフィールドのstandardバリアントは、[Material Designのガイドライン](https://m2.material.io/)には載らなくなりました（[理由はこの記事で説明されています](https://medium.com/google-design/the-evolution-of-material-designs-text-fields-603688b3fe03)）。ただし、Material UIは今後もこのバリアントに対応します。
:::

## フォームのprops（Form props）

`required`、`disabled`、`type`など、フォームの標準の属性に対応しています。また、入力欄の文脈（入力した内容がどう使われるかなど）を伝えるための`helperText`にも対応しています。

デモ「FormPropsTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#form-props)）

![デモ「FormPropsTextFields」の画面](/images/mui-complete-manual/components/text-fields/FormPropsTextFields.png =700x)

:::details FormPropsTextFields.tsx（コード、145行）
```tsx:FormPropsTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function FormPropsTextFields() {
  return (
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          required
          id="outlined-required"
          label="Required"
          defaultValue="Hello World"
        />
        <TextField
          disabled
          id="outlined-disabled"
          label="Disabled"
          defaultValue="Hello World"
        />
        <TextField
          id="outlined-password-input"
          label="Password"
          type="password"
          autoComplete="current-password"
        />
        <TextField
          id="outlined-read-only-input"
          label="Read Only"
          defaultValue="Hello World"
          slotProps={{
            input: {
              readOnly: true,
            },
          }}
        />
        <TextField id="outlined-search" label="Search field" type="search" />
        <TextField
          id="outlined-helperText"
          label="Helper text"
          defaultValue="Default Value"
          helperText="Some important text"
        />
      </div>
      <div>
        <TextField
          required
          id="filled-required"
          label="Required"
          defaultValue="Hello World"
          variant="filled"
        />
        <TextField
          disabled
          id="filled-disabled"
          label="Disabled"
          defaultValue="Hello World"
          variant="filled"
        />
        <TextField
          id="filled-password-input"
          label="Password"
          type="password"
          autoComplete="current-password"
          variant="filled"
        />
        <TextField
          id="filled-read-only-input"
          label="Read Only"
          defaultValue="Hello World"
          variant="filled"
          slotProps={{
            input: {
              readOnly: true,
            },
          }}
        />
        <TextField
          id="filled-search"
          label="Search field"
          type="search"
          variant="filled"
        />
        <TextField
          id="filled-helperText"
          label="Helper text"
          defaultValue="Default Value"
          helperText="Some important text"
          variant="filled"
        />
      </div>
      <div>
        <TextField
          required
          id="standard-required"
          label="Required"
          defaultValue="Hello World"
          variant="standard"
        />
        <TextField
          disabled
          id="standard-disabled"
          label="Disabled"
          defaultValue="Hello World"
          variant="standard"
        />
        <TextField
          id="standard-password-input"
          label="Password"
          type="password"
          autoComplete="current-password"
          variant="standard"
        />
        <TextField
          id="standard-read-only-input"
          label="Read Only"
          defaultValue="Hello World"
          variant="standard"
          slotProps={{
            input: {
              readOnly: true,
            },
          }}
        />
        <TextField
          id="standard-search"
          label="Search field"
          type="search"
          variant="standard"
        />
        <TextField
          id="standard-helperText"
          label="Helper text"
          defaultValue="Default Value"
          helperText="Some important text"
          variant="standard"
        />
      </div>
    </Box>
  );
}
```
:::

## HTMLのinput要素を制御する（Controlling the HTML input）

中にある`<input>`要素に属性を渡すには、`slotProps.htmlInput`を使います。

```jsx
<TextField slotProps={{ htmlInput: { 'data-testid': '…' } }} />
```

レンダーされるHTMLのinput要素は次のようになります。

```html
<input
  aria-invalid="false"
  class="MuiInputBase-input MuiOutlinedInput-input"
  type="text"
  data-testid="…"
/>
```

:::message alert
`slotProps.htmlInput`と`slotProps.input`は別のものです。`slotProps.input`は、指定した`variant` propに応じてレンダーされるReactの`<Input />`コンポーネントを指します。`slotProps.htmlInput`は、バリアントにかかわらず、そのInputコンポーネントの中にレンダーされるHTMLの`<input>`要素を指します。
:::

## 入力値の検証（Validation）

`error` propで見た目のエラーの状態を切り替え、エラーの内容を説明する`helperText`のメッセージと組み合わせます。

デモ「ValidationTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#validation)）

![デモ「ValidationTextFields」の画面](/images/mui-complete-manual/components/text-fields/ValidationTextFields.png =700x)

:::details ValidationTextFields.tsx（コード、63行）
```tsx:ValidationTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function ValidationTextFields() {
  return (
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          error
          id="outlined-error"
          label="Error"
          defaultValue="Hello World"
        />
        <TextField
          error
          id="outlined-error-helper-text"
          label="Error"
          defaultValue="Hello World"
          helperText="Incorrect entry."
        />
      </div>
      <div>
        <TextField
          error
          id="filled-error"
          label="Error"
          defaultValue="Hello World"
          variant="filled"
        />
        <TextField
          error
          id="filled-error-helper-text"
          label="Error"
          defaultValue="Hello World"
          helperText="Incorrect entry."
          variant="filled"
        />
      </div>
      <div>
        <TextField
          error
          id="standard-error"
          label="Error"
          defaultValue="Hello World"
          variant="standard"
        />
        <TextField
          error
          id="standard-error-helper-text"
          label="Error"
          defaultValue="Hello World"
          helperText="Incorrect entry."
          variant="standard"
        />
      </div>
    </Box>
  );
}
```
:::

## 複数行（Multiline）

`multiline` propを付けると、テキストフィールドは[Textarea Autosize](https://mui.com/material-ui/react-textarea-autosize/)の要素に変わります。`rows` propを設定しない限り、テキストフィールドの高さは内容に合わせて動的に変わります。`minRows`と`maxRows`のpropsで、高さの範囲を決められます。

デモ「MultilineTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#multiline)）

![デモ「MultilineTextFields」の画面](/images/mui-complete-manual/components/text-fields/MultilineTextFields.png =700x)

:::details MultilineTextFields.tsx（コード、83行）
```tsx:MultilineTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function MultilineTextFields() {
  return (
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          id="outlined-multiline-flexible"
          label="Multiline"
          multiline
          maxRows={4}
        />
        <TextField
          id="outlined-textarea"
          label="Multiline Placeholder"
          placeholder="Placeholder"
          multiline
        />
        <TextField
          id="outlined-multiline-static"
          label="Multiline"
          multiline
          rows={4}
          defaultValue="Default Value"
        />
      </div>
      <div>
        <TextField
          id="filled-multiline-flexible"
          label="Multiline"
          multiline
          maxRows={4}
          variant="filled"
        />
        <TextField
          id="filled-textarea"
          label="Multiline Placeholder"
          placeholder="Placeholder"
          multiline
          variant="filled"
        />
        <TextField
          id="filled-multiline-static"
          label="Multiline"
          multiline
          rows={4}
          defaultValue="Default Value"
          variant="filled"
        />
      </div>
      <div>
        <TextField
          id="standard-multiline-flexible"
          label="Multiline"
          multiline
          maxRows={4}
          variant="standard"
        />
        <TextField
          id="standard-textarea"
          label="Multiline Placeholder"
          placeholder="Placeholder"
          multiline
          variant="standard"
        />
        <TextField
          id="standard-multiline-static"
          label="Multiline"
          multiline
          rows={4}
          defaultValue="Default Value"
          variant="standard"
        />
      </div>
    </Box>
  );
}
```
:::

## 選択式（Select）

`select` propを付けると、テキストフィールドは内部で[Select](https://mui.com/material-ui/react-select/)コンポーネントを使います。

デモ「SelectTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#select)）

![デモ「SelectTextFields」の画面](/images/mui-complete-manual/components/text-fields/SelectTextFields.png =700x)

:::details SelectTextFields.tsx（コード、137行）
```tsx:SelectTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';

const currencies = [
  {
    value: 'USD',
    label: '$',
  },
  {
    value: 'EUR',
    label: '€',
  },
  {
    value: 'BTC',
    label: '฿',
  },
  {
    value: 'JPY',
    label: '¥',
  },
];

export default function SelectTextFields() {
  return (
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          id="outlined-select-currency"
          select
          label="Select"
          defaultValue="EUR"
          helperText="Please select your currency"
        >
          {currencies.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          id="outlined-select-currency-native"
          select
          label="Native select"
          defaultValue="EUR"
          slotProps={{
            select: {
              native: true,
            },
          }}
          helperText="Please select your currency"
        >
          {currencies.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </TextField>
      </div>
      <div>
        <TextField
          id="filled-select-currency"
          select
          label="Select"
          defaultValue="EUR"
          helperText="Please select your currency"
          variant="filled"
        >
          {currencies.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          id="filled-select-currency-native"
          select
          label="Native select"
          defaultValue="EUR"
          slotProps={{
            select: {
              native: true,
            },
          }}
          helperText="Please select your currency"
          variant="filled"
        >
          {currencies.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </TextField>
      </div>
      <div>
        <TextField
          id="standard-select-currency"
          select
          label="Select"
          defaultValue="EUR"
          helperText="Please select your currency"
          variant="standard"
        >
          {currencies.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          id="standard-select-currency-native"
          select
          label="Native select"
          defaultValue="EUR"
          slotProps={{
            select: {
              native: true,
            },
          }}
          helperText="Please select your currency"
          variant="standard"
        >
          {currencies.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </TextField>
      </div>
    </Box>
  );
}
```
:::

## アイコン（Icons）

テキストフィールドにアイコンを表示する方法はいくつかあります。

デモ「InputWithIcon」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#icons)）

![デモ「InputWithIcon」の画面](/images/mui-complete-manual/components/text-fields/InputWithIcon.png =700x)

```tsx:InputWithIcon.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import InputAdornment from '@mui/material/InputAdornment';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import AccountCircle from '@mui/icons-material/AccountCircle';

export default function InputWithIcon() {
  const adornmentId = React.useId();
  const textFieldId = React.useId();
  const sxId = React.useId();
  return (
    <Box sx={{ '& > :not(style)': { m: 1 } }}>
      <FormControl variant="standard">
        <InputLabel htmlFor={`${adornmentId}-input`}>
          With a start adornment
        </InputLabel>
        <Input
          id={`${adornmentId}-input`}
          startAdornment={
            <InputAdornment position="start">
              <AccountCircle />
            </InputAdornment>
          }
        />
      </FormControl>
      <TextField
        id={`${textFieldId}-input`}
        label="TextField"
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <AccountCircle />
              </InputAdornment>
            ),
          },
        }}
        variant="standard"
      />
      <Box sx={{ display: 'flex', alignItems: 'flex-end' }}>
        <AccountCircle sx={{ color: 'action.active', mr: 1, my: 0.5 }} />
        <TextField id={`${sxId}-input`} label="With sx" variant="standard" />
      </Box>
    </Box>
  );
}
```

### 入力欄の装飾（Input Adornments）

主な方法は`InputAdornment`を使うことです。入力欄に、前に付ける文字、後ろに付ける文字、操作を加えられます。たとえば、アイコンボタンでパスワードを隠したり表示したりできます。

デモ「InputAdornments」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#input-adornments)）

![デモ「InputAdornments」の画面](/images/mui-complete-manual/components/text-fields/InputAdornments.png =700x)

コードは305行あるので載せていません。[InputAdornments.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/text-fields/InputAdornments.tsx)

#### 装飾をカスタマイズする（Customizing adornments）

装飾には独自のスタイルを当てられます。また、ある要素の属性をもとに、別の装飾を変えることもできます。たとえば次のデモでは、ラベルが縮んだ状態のときに付く`[data-shrink=true]`属性を使い、後ろに付ける文字を（不透明度で）見えるようにしています。

デモ「InputSuffixShrink」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#input-adornments)）

![デモ「InputSuffixShrink」の画面](/images/mui-complete-manual/components/text-fields/InputSuffixShrink.png =700x)

:::details InputSuffixShrink.tsx（コード、96行）
```tsx:InputSuffixShrink.tsx
import Box from '@mui/material/Box';
import { filledInputClasses } from '@mui/material/FilledInput';
import { inputBaseClasses } from '@mui/material/InputBase';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';

export default function InputSuffixShrink() {
  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField
        id="outlined-suffix-shrink"
        label="Outlined"
        variant="outlined"
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment
                position="end"
                sx={{
                  opacity: 0,
                  pointerEvents: 'none',
                  [`[data-shrink=true] ~ .${inputBaseClasses.root} > &`]: {
                    opacity: 1,
                  },
                }}
              >
                lbs
              </InputAdornment>
            ),
          },
        }}
      />
      <TextField
        id="filled-suffix-shrink"
        label="Filled"
        variant="filled"
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment
                position="end"
                sx={{
                  alignSelf: 'flex-end',
                  opacity: 0,
                  pointerEvents: 'none',
                  [`.${filledInputClasses.root} &`]: {
                    marginBottom: '7.5px',
                  },
                  [`[data-shrink=true] ~ .${inputBaseClasses.root} > &`]: {
                    opacity: 1,
                  },
                }}
              >
                days
              </InputAdornment>
            ),
          },
        }}
      />
      <TextField
        id="standard-suffix-shrink"
        label="Standard"
        variant="standard"
        slotProps={{
          htmlInput: {
            sx: { textAlign: 'right' },
          },
          input: {
            endAdornment: (
              <InputAdornment
                position="end"
                sx={{
                  alignSelf: 'flex-end',
                  margin: 0,
                  marginBottom: '5px',
                  opacity: 0,
                  pointerEvents: 'none',
                  [`[data-shrink=true] ~ .${inputBaseClasses.root} > &`]: {
                    opacity: 1,
                  },
                }}
              >
                @gmail.com
              </InputAdornment>
            ),
          },
        }}
      />
    </Box>
  );
}
```
:::

## 大きさ（Sizes）

小さめの入力欄にしたいときは、`size` propを使います。

デモ「TextFieldSizes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#sizes)）

![デモ「TextFieldSizes」の画面](/images/mui-complete-manual/components/text-fields/TextFieldSizes.png =700x)

:::details TextFieldSizes.tsx（コード、53行）
```tsx:TextFieldSizes.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function TextFieldSizes() {
  return (
    <Box
      component="form"
      sx={{ '& .MuiTextField-root': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          label="Size"
          id="outlined-size-small"
          defaultValue="Small"
          size="small"
        />
        <TextField label="Size" id="outlined-size-normal" defaultValue="Normal" />
      </div>
      <div>
        <TextField
          label="Size"
          id="filled-size-small"
          defaultValue="Small"
          variant="filled"
          size="small"
        />
        <TextField
          label="Size"
          id="filled-size-normal"
          defaultValue="Normal"
          variant="filled"
        />
      </div>
      <div>
        <TextField
          label="Size"
          id="standard-size-small"
          defaultValue="Small"
          size="small"
          variant="standard"
        />
        <TextField
          label="Size"
          id="standard-size-normal"
          defaultValue="Normal"
          variant="standard"
        />
      </div>
    </Box>
  );
}
```
:::

`filled`バリアントの入力欄は、ラベルを入力欄の外にレンダーすると、高さをさらに小さくできます。

デモ「TextFieldHiddenLabel」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#sizes)）

![デモ「TextFieldHiddenLabel」の画面](/images/mui-complete-manual/components/text-fields/TextFieldHiddenLabel.png =700x)

```tsx
<TextField
  hiddenLabel
  id="filled-hidden-label-small"
  defaultValue="Small"
  variant="filled"
  size="small"
/>
<TextField
  hiddenLabel
  id="filled-hidden-label-normal"
  defaultValue="Normal"
  variant="filled"
/>
```

:::details TextFieldHiddenLabel.tsx（コードの全体、28行）
```tsx:TextFieldHiddenLabel.tsx
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

export default function TextFieldHiddenLabel() {
  return (
    <Stack
      component="form"
      sx={{ width: '25ch' }}
      spacing={2}
      noValidate
      autoComplete="off"
    >
      <TextField
        hiddenLabel
        id="filled-hidden-label-small"
        defaultValue="Small"
        variant="filled"
        size="small"
      />
      <TextField
        hiddenLabel
        id="filled-hidden-label-normal"
        defaultValue="Normal"
        variant="filled"
      />
    </Stack>
  );
}
```
:::

## 余白（Margin）

`margin` propで、テキストフィールドの上下の余白を変えられます。`none`（既定）では`FormControl`に余白を付けず、`dense`と`normal`では付けます。

デモ「LayoutTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#margin)）

![デモ「LayoutTextFields」の画面](/images/mui-complete-manual/components/text-fields/LayoutTextFields.png =700x)

```tsx
<RedBar />
<TextField label={'margin="none"'} id="margin-none" />
<RedBar />
<TextField label={'margin="dense"'} id="margin-dense" margin="dense" />
<RedBar />
<TextField label={'margin="normal"'} id="margin-normal" margin="normal" />
<RedBar />
```

:::details LayoutTextFields.tsx（コードの全体、36行）
```tsx:LayoutTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

function RedBar() {
  return (
    <Box
      sx={(theme) => ({
        height: 20,
        backgroundColor: 'rgba(255, 0, 0, 0.1)',
        ...theme.applyStyles('dark', {
          backgroundColor: 'rgb(255 132 132 / 25%)',
        }),
      })}
    />
  );
}

export default function LayoutTextFields() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        '& .MuiTextField-root': { width: '25ch' },
      }}
    >
      <RedBar />
      <TextField label={'margin="none"'} id="margin-none" />
      <RedBar />
      <TextField label={'margin="dense"'} id="margin-dense" margin="dense" />
      <RedBar />
      <TextField label={'margin="normal"'} id="margin-normal" margin="normal" />
      <RedBar />
    </Box>
  );
}
```
:::

## 幅いっぱい（Full width）

`fullWidth`を使うと、入力欄をコンテナの幅いっぱいに広げられます。

デモ「FullWidthTextField」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#full-width)）

![デモ「FullWidthTextField」の画面](/images/mui-complete-manual/components/text-fields/FullWidthTextField.png =700x)

```tsx
<TextField fullWidth label="fullWidth" id="fullWidth" />
```

:::details FullWidthTextField.tsx（コードの全体、10行）
```tsx:FullWidthTextField.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function FullWidthTextField() {
  return (
    <Box sx={{ width: 500, maxWidth: '100%' }}>
      <TextField fullWidth label="fullWidth" id="fullWidth" />
    </Box>
  );
}
```
:::

## 非制御と制御（Uncontrolled vs. Controlled）

このコンポーネントは、制御された使い方も、非制御の使い方もできます。

:::message

- 親がpropsで管理するコンポーネントは「制御された」コンポーネントです。
- 自身のローカルな状態で管理するコンポーネントは「非制御の」コンポーネントです。

制御されたコンポーネントと非制御のコンポーネントについては、[Reactのドキュメント](https://react.dev/learn/sharing-state-between-components#controlled-and-uncontrolled-components)で詳しく説明されています。
:::

デモ「StateTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#uncontrolled-vs-controlled)）

![デモ「StateTextFields」の画面](/images/mui-complete-manual/components/text-fields/StateTextFields.png =700x)

```tsx
<TextField
  id="outlined-controlled"
  label="Controlled"
  value={name}
  onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  }}
/>
<TextField
  id="outlined-uncontrolled"
  label="Uncontrolled"
  defaultValue="foo"
/>
```

:::details StateTextFields.tsx（コードの全体、30行）
```tsx:StateTextFields.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function StateTextFields() {
  const [name, setName] = React.useState('Cat in the Hat');

  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField
        id="outlined-controlled"
        label="Controlled"
        value={name}
        onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
          setName(event.target.value);
        }}
      />
      <TextField
        id="outlined-uncontrolled"
        label="Uncontrolled"
        defaultValue="foo"
      />
    </Box>
  );
}
```
:::

## コンポーネント（Components）

`TextField`は、より小さなコンポーネント（[`FormControl`](https://mui.com/material-ui/api/form-control/)、[`Input`](https://mui.com/material-ui/api/input/)、[`FilledInput`](https://mui.com/material-ui/api/filled-input/)、[`InputLabel`](https://mui.com/material-ui/api/input-label/)、[`OutlinedInput`](https://mui.com/material-ui/api/outlined-input/)、[`FormHelperText`](https://mui.com/material-ui/api/form-helper-text/)）から組み立てられています。これらを直接使うと、フォームの入力欄を大きくカスタマイズできます。

`TextField`コンポーネントに、HTMLのinput要素のいくつかのネイティブの属性が無いことに気づいたかもしれません。これは意図したものです。このコンポーネントは、よく使われる属性を扱います。それ以外は、次のデモのように、中にあるコンポーネントを利用者が使います。それでも、決まりきった記述を避けたいときは、`slotProps.htmlInput`（と`slotProps.input`、`slotProps.inputLabel`）を使えます。

デモ「ComposedTextField」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#components)）

![デモ「ComposedTextField」の画面](/images/mui-complete-manual/components/text-fields/ComposedTextField.png =700x)

:::details ComposedTextField.tsx（コード、67行）
```tsx:ComposedTextField.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import FilledInput from '@mui/material/FilledInput';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import Input from '@mui/material/Input';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';

export default function ComposedTextField() {
  const simpleId = React.useId();
  const helperId = React.useId();
  const disabledId = React.useId();
  const errorId = React.useId();
  const outlinedId = React.useId();
  const filledId = React.useId();
  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1 } }}
      noValidate
      autoComplete="off"
    >
      <FormControl variant="standard">
        <InputLabel htmlFor={`${simpleId}-input`}>Name</InputLabel>
        <Input id={`${simpleId}-input`} defaultValue="Composed TextField" />
      </FormControl>
      <FormControl variant="standard">
        <InputLabel htmlFor={`${helperId}-input`}>Name</InputLabel>
        <Input
          id={`${helperId}-input`}
          defaultValue="Composed TextField"
          aria-describedby={`${helperId}-helper-text`}
        />
        <FormHelperText id={`${helperId}-helper-text`}>
          Some important helper text
        </FormHelperText>
      </FormControl>
      <FormControl disabled variant="standard">
        <InputLabel htmlFor={`${disabledId}-input`}>Name</InputLabel>
        <Input id={`${disabledId}-input`} defaultValue="Composed TextField" />
        <FormHelperText>Disabled</FormHelperText>
      </FormControl>
      <FormControl error variant="standard">
        <InputLabel htmlFor={`${errorId}-input`}>Name</InputLabel>
        <Input
          id={`${errorId}-input`}
          defaultValue="Composed TextField"
          aria-describedby={`${errorId}-error-text`}
        />
        <FormHelperText id={`${errorId}-error-text`}>Error</FormHelperText>
      </FormControl>
      <FormControl>
        <InputLabel htmlFor={`${outlinedId}-input`}>Name</InputLabel>
        <OutlinedInput
          id={`${outlinedId}-input`}
          defaultValue="Composed TextField"
          label="Name"
        />
      </FormControl>
      <FormControl variant="filled">
        <InputLabel htmlFor={`${filledId}-input`}>Name</InputLabel>
        <FilledInput id={`${filledId}-input`} defaultValue="Composed TextField" />
      </FormControl>
    </Box>
  );
}
```
:::

## 入力欄（Inputs）

デモ「Inputs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#inputs)）

![デモ「Inputs」の画面](/images/mui-complete-manual/components/text-fields/Inputs.png =700x)

```tsx
<Input defaultValue="Hello world" inputProps={ariaLabel} />
<Input placeholder="Placeholder" inputProps={ariaLabel} />
<Input disabled defaultValue="Disabled" inputProps={ariaLabel} />
<Input defaultValue="Error" error inputProps={ariaLabel} />
```

:::details Inputs.tsx（コードの全体、20行）
```tsx:Inputs.tsx
import Box from '@mui/material/Box';
import Input from '@mui/material/Input';

const ariaLabel = { 'aria-label': 'description' };

export default function Inputs() {
  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1 } }}
      noValidate
      autoComplete="off"
    >
      <Input defaultValue="Hello world" inputProps={ariaLabel} />
      <Input placeholder="Placeholder" inputProps={ariaLabel} />
      <Input disabled defaultValue="Disabled" inputProps={ariaLabel} />
      <Input defaultValue="Error" error inputProps={ariaLabel} />
    </Box>
  );
}
```
:::

## 色（Color）

`color` propは、フォーカスしたときのテキストフィールドの強調色を変えます。

デモ「ColorTextFields」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#color)）

![デモ「ColorTextFields」の画面](/images/mui-complete-manual/components/text-fields/ColorTextFields.png =700x)

```tsx
<TextField label="Outlined secondary" color="secondary" focused />
<TextField label="Filled success" variant="filled" color="success" focused />
<TextField
  label="Standard warning"
  variant="standard"
  color="warning"
  focused
/>
```

:::details ColorTextFields.tsx（コードの全体、22行）
```tsx:ColorTextFields.tsx
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

export default function ColorTextFields() {
  return (
    <Box
      component="form"
      sx={{ '& > :not(style)': { m: 1, width: '25ch' } }}
      noValidate
      autoComplete="off"
    >
      <TextField label="Outlined secondary" color="secondary" focused />
      <TextField label="Filled success" variant="filled" color="success" focused />
      <TextField
        label="Standard warning"
        variant="standard"
        color="warning"
        focused
      />
    </Box>
  );
}
```
:::

## カスタマイズ（Customization）

このコンポーネントをカスタマイズする例をいくつか示します。カスタマイズについては、[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)で詳しく説明しています。

### styled APIを使う（Using the styled API）

デモ「CustomizedInputsStyled」（[公式サイトで動きを見る](https://mui.com/material-ui/react-text-field/#using-the-styled-api)）

![デモ「CustomizedInputsStyled」の画面](/images/mui-complete-manual/components/text-fields/CustomizedInputsStyled.png =700x)

:::details CustomizedInputsStyled.tsx（コード、169行）
```tsx:CustomizedInputsStyled.tsx
import * as React from 'react';
import { alpha, styled } from '@mui/material/styles';
import InputBase from '@mui/material/InputBase';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import type { TextFieldProps } from '@mui/material/TextField';
import TextField from '@mui/material/TextField';
import FormControl from '@mui/material/FormControl';
import type { OutlinedInputProps } from '@mui/material/OutlinedInput';

const CssTextField = styled(TextField)(({ theme }) => ({
  '& label.Mui-focused': {
    color: '#A0AAB4',
  },
  '& .MuiInput-underline:after': {
    borderBottomColor: '#B2BAC2',
  },
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderColor: '#E0E3E7',
    },
    '&:hover fieldset': {
      borderColor: '#B2BAC2',
    },
    '&.Mui-focused fieldset': {
      borderColor: '#6F7E8C',
    },
  },
  ...theme.applyStyles('dark', {
    '& label.Mui-focused': {
      color: '#E0E3E7',
    },
    '& .MuiOutlinedInput-root': {
      '& fieldset': {
        borderColor: '#6F7E8C',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#E0E3E7',
      },
    },
  }),
}));

const BootstrapInput = styled(InputBase)(({ theme }) => ({
  'label + &': {
    marginTop: theme.spacing(3),
  },
  '& .MuiInputBase-input': {
    borderRadius: 4,
    position: 'relative',
    backgroundColor: '#F3F6F9',
    border: '1px solid',
    borderColor: '#E0E3E7',
    fontSize: 16,
    width: 'auto',
    padding: '10px 12px',
    transition: theme.transitions.create([
      'border-color',
      'background-color',
      'box-shadow',
    ]),
    // Use the system font instead of the default Roboto font.
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"',
    ].join(','),
    '&:focus': {
      boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
      borderColor: theme.palette.primary.main,
    },
    ...theme.applyStyles('dark', {
      backgroundColor: '#1A2027',
      borderColor: '#2D3843',
    }),
  },
}));

const RedditTextField = styled((props: TextFieldProps) => (
  <TextField
    slotProps={{
      input: { disableUnderline: true } as Partial<OutlinedInputProps>,
    }}
    {...props}
  />
))(({ theme }) => ({
  '& .MuiFilledInput-root': {
    overflow: 'hidden',
    borderRadius: 4,
    border: '1px solid',
    backgroundColor: '#F3F6F9',
    borderColor: '#E0E3E7',
    transition: theme.transitions.create([
      'border-color',
      'background-color',
      'box-shadow',
    ]),
    '&:hover': {
      backgroundColor: 'transparent',
    },
    '&.Mui-focused': {
      backgroundColor: 'transparent',
      boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 2px`,
      borderColor: theme.palette.primary.main,
    },
    ...theme.applyStyles('dark', {
      backgroundColor: '#1A2027',
      borderColor: '#2D3843',
    }),
  },
}));

const ValidationTextField = styled(TextField)(({ theme }) => ({
  '& input:valid + fieldset': {
    borderColor: (theme.vars ?? theme).palette.divider,
    borderWidth: 1,
  },
  '& input:invalid + fieldset': {
    borderColor: (theme.vars ?? theme).palette.error.main,
    borderWidth: 1,
  },
  '& input:valid:focus + fieldset': {
    borderLeftWidth: 4,
    padding: '4px !important', // override inline-style
  },
}));

export default function CustomizedInputsStyled() {
  const bootstrapId = React.useId();
  const redditId = React.useId();
  const cssId = React.useId();
  const validationId = React.useId();
  return (
    <Box
      component="form"
      noValidate
      sx={{ display: 'grid', gridTemplateColumns: { sm: '1fr 1fr' }, gap: 2 }}
    >
      <FormControl variant="standard">
        <InputLabel shrink htmlFor={`${bootstrapId}-input`}>
          Bootstrap
        </InputLabel>
        <BootstrapInput defaultValue="react-bootstrap" id={`${bootstrapId}-input`} />
      </FormControl>
      <RedditTextField
        label="Reddit"
        defaultValue="react-reddit"
        id={`${redditId}-input`}
        variant="filled"
        style={{ marginTop: 11 }}
      />
      <CssTextField label="Custom CSS" id={`${cssId}-input`} />
      <ValidationTextField
        label="CSS validation style"
        required
        variant="outlined"
        defaultValue="Success"
        id={`${validationId}-input`}
      />
    </Box>
  );
}
```
:::
