---
title: "部品：Text Field・Textarea Autosize（3/3）InputBase API"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [InputBase API](https://mui.com/material-ui/api/input-base/)
- [InputLabel API](https://mui.com/material-ui/api/input-label/)
- [OutlinedInput API](https://mui.com/material-ui/api/outlined-input/)
- [TextField API](https://mui.com/material-ui/api/text-field/)
- [TextareaAutosize API](https://mui.com/material-ui/api/textarea-autosize/)
:::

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
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| type | string | 'text' | input要素の種類です。[有効なHTML5のinputの種類](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#input%5Ftypes)にしてください。 |
| value | any | \- | input要素の値です。制御されたコンポーネントでは必須です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiInputBase`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用されるスタイルです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | コンポーネントがフォーカスされている場合に、ルート要素に適用されるスタイルです。 |
| .Mui-readOnly |  | readOnly={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiInputBase-adornedEnd | adornedEnd | endAdornmentを指定した場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputBase-adornedStart | adornedStart | startAdornmentを指定した場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputBase-colorSecondary | colorSecondary | colorがsecondaryの場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputBase-formControl | formControl | コンポーネントがFormControlの子孫の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputBase-fullWidth | fullWidth | fullWidth={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputBase-hiddenLabel | hiddenLabel | hiddenLabel={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputBase-input | input | input要素に適用されるスタイルです。 |
| .MuiInputBase-inputTypeSearch | inputTypeSearch | type="search"の場合に、input要素に適用されるスタイルです。 |
| .MuiInputBase-multiline | multiline | multiline={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputBase-root | root | ルート要素に適用されるスタイルです。 |
| .MuiInputBase-sizeSmall | sizeSmall | size="small"の場合に、input要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/InputBase/InputBase.js)を見ることを検討してください。

## InputLabel API

ReactのInputLabelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Number Field](https://mui.com/material-ui/react-number-field/)
- [Text Field](https://mui.com/material-ui/react-text-field/)

### インポート（Import）
```jsx
import InputLabel from '@mui/material/InputLabel';
// or
import { InputLabel } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[FormLabel](https://mui.com/material-ui/api/form-label/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| color | 'error'\| 'info'\| 'primary'\| 'secondary'\| 'success'\| 'warning'\| string | \- | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| disableAnimation | bool | false | trueの場合、トランジションのアニメーションを無効にします。 |
| disabled | bool | \- | trueの場合、コンポーネントは無効になります。 |
| error | bool | \- | trueの場合、ラベルをエラーの状態で表示します。 |
| focused | bool | \- | trueの場合、このラベルの入力欄がフォーカスされています。 |
| margin | 'dense' | \- | denseの場合、縦のスペーシングを調整します。通常はFormControlからコンテキストで受け取ります。 |
| required | bool | \- | trueの場合、ラベルは入力が必須であることを示します。 |
| shrink | bool | \- | trueの場合、ラベルを縮んだ状態にします。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| 'standard' | \- | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、InputLabelでも[FormLabel](https://mui.com/material-ui/api/form-label/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiInputLabel`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | focused={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-required |  | required={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiInputLabel-animated | animated | disableAnimation={true}でない場合に、input要素に適用されるスタイルです。 |
| .MuiInputLabel-asterisk | asterisk | アスタリスクの要素に適用される状態のクラスです。 |
| .MuiInputLabel-filled | filled | variant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputLabel-formControl | formControl | コンポーネントがFormControlの子孫の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputLabel-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputLabel-root | root | ルート要素に適用されるスタイルです。 |
| .MuiInputLabel-shrink | shrink | shrink={true}の場合に、input要素に適用されるスタイルです。 |
| .MuiInputLabel-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiInputLabel-standard | standard | variant="standard"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/InputLabel/InputLabel.js)を見ることを検討してください。

## OutlinedInput API

ReactのOutlinedInputコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Number Field](https://mui.com/material-ui/react-number-field/)
- [Text Field](https://mui.com/material-ui/react-text-field/)

### インポート（Import）
```jsx
import OutlinedInput from '@mui/material/OutlinedInput';
// or
import { OutlinedInput } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[InputBase](#inputbase-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoComplete | string | \- | このpropは、特にモバイル端末で、利用者がフォームを速く入力できるようにします。名前は紛らわしいかもしれませんが、実際は自動入力（autofill）に近いものです。詳しくは[仕様](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill)を参照してください。 |
| autoFocus | bool | \- | trueの場合、最初のマウントのときにinput要素にフォーカスします。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| color | 'primary'\| 'secondary'\| string | \- | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（'primary'）です。 |
| defaultValue | any | \- | 既定値です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | \- | trueの場合、コンポーネントは無効になります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| endAdornment | node | \- | このコンポーネントの末尾に置くInputAdornmentです。 |
| error | bool | \- | trueの場合、inputはエラーを示します。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| fullWidth | bool | false | trueの場合、inputはコンテナの幅いっぱいに広がります。 |
| id | string | \- | input要素のidです。 |
| inputComponent | elementType | 'input' | input要素に使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| inputProps | object | {} | input要素に適用される[属性](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes)です。 |
| inputRef | ref | \- | input要素にrefを渡します。 |
| label | node | \- | 入力欄のラベルです。レイアウトにだけ使われます。実際のラベル付けはInputLabelが行います。 |
| margin | 'dense'\| 'none' | \- | denseの場合、縦のスペーシングを調整します。通常はFormControlからコンテキストで受け取ります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（'none'）です。 |
| maxRows | number\| string | \- | multilineオプションがtrueのときに表示する最大の行数です。 |
| minRows | number\| string | \- | multilineオプションがtrueのときに表示する最小の行数です。 |
| multiline | bool | false | trueの場合、[TextareaAutosize](https://mui.com/material-ui/react-textarea-autosize/)要素をレンダーします。 |
| name | string | \- | input要素のname属性です。 |
| notched | bool | \- | trueの場合、ラベルが入るように枠線に切れ込みを入れます。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.ChangeEvent<HTMLTextAreaElement \| HTMLInputElement>) => void。event：コールバックのイベントの発生元です。event.target.value（string）にアクセスすると、新しい値を取り出せます。 |
| placeholder | string | \- | 利用者が値を入力する前に、inputの中に表示される短いヒントです。 |
| readOnly | bool | \- | 利用者がフィールドの値を変えられないようにします（フィールドの操作自体は妨げません）。 |
| required | bool | \- | trueの場合、input要素は必須になります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| rows | number\| string | \- | multilineオプションがtrueのときに表示する行数です。 |
| slotProps | { input?: object, notchedOutline?: func\| object, root?: object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { input?: elementType, notchedOutline?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| startAdornment | node | \- | このコンポーネントの先頭に置くInputAdornmentです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| type | string | 'text' | input要素の種類です。[有効なHTML5のinputの種類](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#input%5Ftypes)にしてください。 |
| value | any | \- | input要素の値です。制御されたコンポーネントでは必須です。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、OutlinedInputでも[InputBase](#inputbase-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiOutlinedInput`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用されるスタイルです。 |
| .Mui-error |  | error={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | コンポーネントがフォーカスされている場合に、ルート要素に適用されるスタイルです。 |
| .MuiOutlinedInput-adornedEnd | adornedEnd | endAdornmentを指定した場合に、ルート要素に適用されるスタイルです。 |
| .MuiOutlinedInput-adornedStart | adornedStart | startAdornmentを指定した場合に、ルート要素に適用されるスタイルです。 |
| .MuiOutlinedInput-colorSecondary | colorSecondary | colorがsecondaryの場合に、ルート要素に適用されるスタイルです。 |
| .MuiOutlinedInput-input | input | input要素に適用されるスタイルです。 |
| .MuiOutlinedInput-inputTypeSearch | inputTypeSearch | type="search"の場合に、input要素に適用されるスタイルです。 |
| .MuiOutlinedInput-multiline | multiline | multiline={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiOutlinedInput-notchedOutline | notchedOutline | NotchedOutline要素に適用されるスタイルです。 |
| .MuiOutlinedInput-root | root | ルート要素に適用されるスタイルです。 |
| .MuiOutlinedInput-sizeSmall | sizeSmall | size="small"の場合に、input要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/OutlinedInput/OutlinedInput.js)を見ることを検討してください。

## TextField API

ReactのTextFieldコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)
- [Text Field](https://mui.com/material-ui/react-text-field/)

### インポート（Import）
```jsx
import TextField from '@mui/material/TextField';
// or
import { TextField } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

`TextField`は、最もよくある使い方（80%）のための便利なラッパーです。すべての人のすべての用途には対応できません。そうしようとするとAPIが際限なく大きくなるためです。

### 高度な設定（Advanced Configuration）
テキストフィールドは、次のコンポーネントの上に作られた単純な抽象であることを理解しておくことが大切です。

- [FormControl](https://mui.com/material-ui/api/form-control/)
- [InputLabel](#inputlabel-api)
- [FilledInput](https://mui.com/material-ui/api/filled-input/)
- [OutlinedInput](#outlinedinput-api)
- [Input](https://mui.com/material-ui/api/input/)
- [FormHelperText](https://mui.com/material-ui/api/form-helper-text/)

`input`要素に適用されるpropsを変えたいときは、次のようにします。

```jsx
const slotProps = {
  htmlInput: {
     step: 300
  }
};

return <TextField id="time" type="time" slotProps={slotProps} />;

```

コピーコピーしました（またはC）

より高度な使い方は、上の「Edit this page」ボタンをクリックしてTextFieldのソースを見てください。次のどちらかを検討してください。

- `slotProps`propを使って、値をコンポーネントに直接渡す
- デモに示すように、下にあるコンポーネントを直接使う

### Props
[FormControl](https://mui.com/material-ui/api/form-control/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoComplete | string | \- | このpropは、特にモバイル端末で、利用者がフォームを速く入力できるようにします。名前は紛らわしいかもしれませんが、実際は自動入力（autofill）に近いものです。詳しくは[仕様](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill)を参照してください。 |
| autoFocus | bool | false | trueの場合、最初のマウントのときにinput要素にフォーカスします。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#textfield-api)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'primary' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| defaultValue | any | \- | 既定値です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| error | bool | false | trueの場合、ラベルをエラーの状態で表示します。 |
| fullWidth | bool | false | trueの場合、inputはコンテナの幅いっぱいに広がります。 |
| helperText | node | \- | ヘルパーテキストの内容です。 |
| id | string | \- | input要素のidです。このpropを使うと、labelとhelperTextがスクリーンリーダーで読み上げられるようになります。 |
| inputRef | ref | \- | input要素にrefを渡します。 |
| label | node | \- | ラベルの内容です。 |
| margin | 'dense'\| 'none'\| 'normal' | 'none' | denseまたはnormalの場合、このコンポーネントと中に含まれるコンポーネントの縦のスペーシングを調整します。 |
| maxRows | number\| string | \- | multilineオプションがtrueのときに表示する最大の行数です。 |
| minRows | number\| string | \- | multilineオプションがtrueのときに表示する最小の行数です。 |
| multiline | bool | false | trueの場合、input要素ではなくtextarea要素をレンダーします。 |
| name | string | \- | input要素のname属性です。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: object) => voidevent: コールバックの元になったイベントです。新しい値はevent.target.value（string）で取り出せます。 |
| placeholder | string | \- | 利用者が値を入力する前に、inputの中に表示される短いヒントです。 |
| required | bool | false | trueの場合、ラベルを必須として表示し、input要素も必須にします。 |
| rows | number\| string | \- | multilineオプションがtrueのときに表示する行数です。 |
| select | bool | false | Input要素をinputの引数としてSelectに渡しながら、[Select](https://mui.com/material-ui/api/select/)要素をレンダーします。このオプションを指定する場合は、セレクトの選択肢を子要素として渡す必要があります。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。 |
| slotProps | { formHelperText?: func\| object, htmlInput?: func\| object, input?: func\| object, inputLabel?: func\| object, select?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { formHelperText?: elementType, htmlInput?: elementType, input?: elementType, inputLabel?: elementType, root?: elementType, select?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| type | string | \- | input要素の種類です。[有効なHTML5のinputの種類](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#input%5Ftypes)にしてください。 |
| value | any | \- | input要素の値です。制御されたコンポーネントでは必須です。 |
| variant | 'filled'\| 'outlined'\| 'standard' | 'outlined' | 使用するバリアントです。 |

このコンポーネントはrefを保持できません。

#### 継承（Inheritance）
上には明記していませんが、TextFieldでも[FormControl](https://mui.com/material-ui/api/form-control/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiTextField`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiTextField-root | FormControl | ルートをレンダーするコンポーネントです。 |
| input |  | OutlinedInput | inputをレンダーするコンポーネントです。 |
| inputLabel |  | InputLabel | 入力欄のラベルを描画するコンポーネントです。 |
| htmlInput |  | 'input' | HTMLのinput要素です。 |
| formHelperText |  | FormHelperText | ヘルパーテキストを描画するコンポーネントです。 |
| select |  | Select | selectを描画するコンポーネントです。 |

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TextField/TextField.js)を見ることを検討してください。

## TextareaAutosize API

ReactのTextareaAutosizeコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Textarea Autosize](https://mui.com/material-ui/react-textarea-autosize/)

### インポート（Import）
```jsx
import TextareaAutosize from '@mui/material/TextareaAutosize';
// or
import { TextareaAutosize } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| maxRows | number\| string | \- | 表示する行の最大数です。 |
| minRows | number\| string | 1 | 表示する行の最小数です。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TextareaAutosize/TextareaAutosize.tsx)を見ることを検討してください。
