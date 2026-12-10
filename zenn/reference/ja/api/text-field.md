---
title: "TextField API"
original: "TextField API"
---

# TextField API

ReactのTextFieldコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Autocomplete](/material-ui/react-autocomplete/)
- [Text Field](/material-ui/react-text-field/)

## インポート（Import）
```jsx
import TextField from '@mui/material/TextField';
// or
import { TextField } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


`TextField`は、最もよくある使い方（80%）のための便利なラッパーです。すべての人のすべての用途には対応できません。そうしようとするとAPIが際限なく大きくなるためです。

## 高度な設定（Advanced Configuration）
テキストフィールドは、次のコンポーネントの上に作られた単純な抽象であることを理解しておくことが大切です。

- [FormControl](/material-ui/api/form-control/)
- [InputLabel](/material-ui/api/input-label/)
- [FilledInput](/material-ui/api/filled-input/)
- [OutlinedInput](/material-ui/api/outlined-input/)
- [Input](/material-ui/api/input/)
- [FormHelperText](/material-ui/api/form-helper-text/)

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

## Props
[FormControl](/material-ui/api/form-control/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| autoComplete | string | \- | このpropは、特にモバイル端末で、利用者がフォームを速く入力できるようにします。名前は紛らわしいかもしれませんが、実際は自動入力（autofill）に近いものです。詳しくは[仕様](https://html.spec.whatwg.org/multipage/form-control-infrastructure.html#autofill)を参照してください。 |
| autoFocus | bool | false | trueの場合、最初のマウントのときにinput要素にフォーカスします。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| type | string | \- | input要素の種類です。[有効なHTML5のinputの種類](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#input%5Ftypes)にしてください。 |
| value | any | \- | input要素の値です。制御されたコンポーネントでは必須です。 |
| variant | 'filled'\| 'outlined'\| 'standard' | 'outlined' | 使用するバリアントです。 |

このコンポーネントはrefを保持できません。

### 継承（Inheritance）
上には明記していませんが、TextFieldでも[FormControl](/material-ui/api/form-control/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiTextField`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiTextField-root | FormControl | ルートをレンダーするコンポーネントです。 |
| input |  | OutlinedInput | inputをレンダーするコンポーネントです。 |
| inputLabel |  | InputLabel | 入力欄のラベルを描画するコンポーネントです。 |
| htmlInput |  | 'input' | HTMLのinput要素です。 |
| formHelperText |  | FormHelperText | ヘルパーテキストを描画するコンポーネントです。 |
| select |  | Select | selectを描画するコンポーネントです。 |

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TextField/TextField.js)を見ることを検討してください。
