---
title: "InputBase API"
original: "InputBase API"
---

# InputBase API

ReactのInputBaseコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Text Field](/material-ui/react-text-field/)

## インポート（Import）
```jsx
import InputBase from '@mui/material/InputBase';
// or
import { InputBase } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


`InputBase`に含まれるスタイルはできるだけ少なくしてあります。入力欄を作るための単純な部品として使うことを目的にしています。多くのスタイルのリセットと、状態の処理を含みます。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoComplete | string | \- | このpropは、特にモバイル端末で、利用者がフォームを速く入力できるようにします。名前は紛らわしいかもしれませんが、実際は自動入力（autofill）に近いものです。詳しくは[仕様](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill)を参照してください。 |
| autoFocus | bool | \- | trueの場合、最初のマウントのときにinput要素にフォーカスします。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | \- | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（'primary'）です。 |
| defaultValue | any | \- | 既定値です。コンポーネントが制御されていないときに使います。 |
| disabled | bool | \- | trueの場合、コンポーネントは無効になります。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| disableInjectingGlobalStyles | bool | false | trueの場合、自動入力用のキーフレームを入力欄のスタイルと一緒に挿入しません。アプリの最上位で挿入するようにしてください。非推奨: キーフレームは入力欄のスタイルと一緒に挿入されるので、入力欄ごとのスタイルシートを避ける必要はもうありません。このpropは今後のメジャーリリースで取り除かれます。詳しくは[非推奨のAPIからの移行](/material-ui/migration/migrating-from-deprecated-apis/)を見てください。 |
| endAdornment | node | \- | このコンポーネントの末尾に置くInputAdornmentです。 |
| error | bool | \- | trueの場合、inputはエラーを示します。このpropの既定値は、親のFormControlコンポーネントから受け継いだ値（false）です。 |
| fullWidth | bool | false | trueの場合、inputはコンテナの幅いっぱいに広がります。 |
| id | string | \- | input要素のidです。 |
| inputComponent | element type | 'input' | input要素に使うコンポーネントです。HTML要素を使う場合は文字列を、そうでなければコンポーネントを渡します。このコンポーネントは[refを保持できる必要があります](/material-ui/guides/composition/#caveat-with-refs)。 |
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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| type | string | 'text' | input要素の種類です。[有効なHTML5のinputの種類](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#input%5Ftypes)にしてください。 |
| value | any | \- | input要素の値です。制御されたコンポーネントでは必須です。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiInputBase`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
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

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/InputBase/InputBase.js)を見ることを検討してください。
