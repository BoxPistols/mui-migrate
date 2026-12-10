---
title: "MUIリセット：入力欄のラベルを動かさない"
---

この章では、TextFieldのラベルが枠の中から浮き上がる動きを止め、ラベルをいつも同じ場所に置く方法を説明します。読み終えると、浮き上がるラベルの仕組み（InputLabelの`shrink`とOutlinedInputの`notched`）、ラベルを枠の線の上に固定する書き方とその制約、ラベルを枠の外（上）に置く書き方を、テーマの設定で書けるようになります。値はMaterial UI v9.6.0のものです。

この章の「ラベルを枠の外に置く」設定は、道具`mui-migrate modernize`の`label`のレシピと同じ値です。

## 浮き上がるラベルの仕組み

### 3つの状態

`variant="outlined"`（TextFieldの既定）のTextFieldは、`FormControl`、`InputLabel`、`OutlinedInput`、`FormHelperText`を組み合わせた部品です。ラベルの位置は、InputLabelの`shrink`で決まります。

| 状態 | `shrink` | ラベルの位置（`transform`） | 枠の線 |
| --- | --- | --- | --- |
| 空で、フォーカスが無い | `false` | `translate(14px, 16px) scale(1)`。枠の中 | 切れ目なし |
| フォーカスしている | `true` | `translate(14px, -9px) scale(0.75)`。枠の線の上 | ラベルの幅の切れ目が開く |
| 値が入っている | `true` | 同上 | 同上 |

`size="small"`のときは、`shrink`が`false`の位置が`translate(14px, 9px) scale(1)`になります。`shrink`が変わると、`transform`と色が`transitions.duration.shorter`（200ms）で動きます。

`shrink`を渡さないと、InputLabelはFormControlの状態から決めます。値が入っている（`filled`）、フォーカスしている（`focused`）、先頭に装飾がある（`adornedStart`）のどれかなら`true`です。枠の切れ目（OutlinedInputの`notched`）も、渡さなければ同じ条件で決まります。

空でフォーカスが無いとき、入力欄の`placeholder`は見えません。ラベルと重ならないように、InputBaseが`placeholder`を透明にしているためです。

次の見本は、既定のテーマの3つの状態と、`placeholder`を書いたTextFieldです。フォーカスした状態は、`focused`のpropで最初から描いています。

{{demo reset-inputs/FloatingLabel}}

### 業務の画面で困ること

- 空の欄と値の入った欄で、ラベルの場所と大きさが違う。並んだ欄を見比べにくい
- 空の欄では`placeholder`が見えないので、入力の例を見せられない
- ラベルの文字は`scale(0.75)`で縮むので、16pxの文字が12pxに見える
- 日付の入力欄や、ほかのライブラリーの入力欄では、MUIが値の有無を判断できず、ラベルと中身が重なることがある。公式の「Text Field」のページの「Limitations」の節（https://mui.com/material-ui/react-text-field/#limitations ）が、この問題と、`shrink`を固定する回避の方法を挙げている

## ラベルを枠の線の上に固定する

### TextFieldのslotPropsで渡す

公式のページの回避の方法は、TextFieldの`slotProps.inputLabel`に`shrink: true`を渡すものです。これを`defaultProps`に書くと、すべてのTextFieldのラベルが最初から枠の線の上に来ます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiTextField: {
      defaultProps: {
        slotProps: { inputLabel: { shrink: true } },
      },
    },
  },
});
```

TextFieldは、`slotProps.inputLabel.shrink`が渡されると、同じ値をOutlinedInputの`notched`に渡します。そのため、ラベルと枠の切れ目がそろいます。画面のコードで`slotProps={{ inputLabel: { htmlFor: … } }}`のように別の値を渡しても、`defaultProps`の`slotProps`とスロットごとに合わさるので、`shrink`は残ります。Autocompleteの`renderInput`で`<TextField {...params} />`と書いた入力欄にも効きます。

制約は、TextFieldを使わずに`FormControl`、`InputLabel`、`Select`で組んだ入力欄に届かないことです。そのような欄では、ラベルが枠の中に残ります。

### InputLabelとOutlinedInputに渡す

FormControlで組んだ入力欄にも届かせるときは、InputLabelの`shrink`とOutlinedInputの`notched`の両方を既定にします。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiInputLabel: { defaultProps: { shrink: true } },
    MuiOutlinedInput: { defaultProps: { notched: true } },
  },
});
```

InputLabelだけに渡すと、ラベルは枠の線の上に動きますが、空の欄では枠の切れ目が開かず、線がラベルの文字を横切ります。`notched`は、TextFieldが`shrink`を受け取っていないときだけOutlinedInputの既定値で決まるので、TextFieldの`slotProps`には`shrink`を書かないでください。ラベルの無い入力欄でも`notched`は`true`になりますが、切れ目の幅はラベルの幅なので、切れ目は開きません。

次の見本は、既定（A）、TextFieldの`slotProps`で渡したもの（B）、InputLabelだけに渡したもの（C）、ラベルを枠の外に置く`label`のレシピ（D）です。真ん中の列は、FormControlとSelectで組んだ入力欄です。BではSelectのラベルが枠の中に残り、Cでは線がラベルを横切ります。

{{demo reset-inputs/ShrinkOptions}}

## ラベルを入力欄の外（上）に置く

### 画面のコードで組む形

ラベルを枠の外に置く形は、MUIの部品を組み合わせて作れます。公式の「Text Field」のページの「Customization」の節（https://mui.com/material-ui/react-text-field/#customization ）の`CustomizedInputsStyled`のデモは、`FormControl`の中に`<InputLabel shrink>`と、`'label + &': { marginTop: theme.spacing(3) }`で上に余白を取った`InputBase`を並べています。

ラベルの文字の場所を自分で決めたいときは、`FormLabel`と、`label`を渡さない`OutlinedInput`を並べる形もあります。FormLabelはFormControlの中に置くと、`required`、`error`、`focused`、`disabled`の状態を読んで、必須の印（` *`）と色を変えます。

```tsx
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';

export function TitleField() {
  return (
    <FormControl required size="small">
      <FormLabel htmlFor="task-title">Title</FormLabel>
      <OutlinedInput id="task-title" aria-describedby="task-title-help" />
      <FormHelperText id="task-title-help">Up to 80 characters</FormHelperText>
    </FormControl>
  );
}
```

この形は、すべての入力欄の画面のコードを書き換える必要があります。

### テーマだけで組む形（labelのレシピ）

画面のコードを書き換えずに同じ見た目にするには、InputLabelのスタイルを上書きして、枠の外の上に置きます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: ({ theme }) => ({
          position: 'relative',
          transform: 'none',
          maxWidth: '100%',
          marginBottom: 4,
          pointerEvents: 'auto',
          fontSize: theme.typography.pxToRem(14),
          lineHeight: 1.5,
        }),
      },
    },
    MuiOutlinedInput: { defaultProps: { notched: false } },
    MuiFormHelperText: {
      styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } },
    },
  },
});
```

それぞれの値の役目は次のとおりです。

| 設定 | 役目 |
| --- | --- |
| `shrink: true` | ラベルの状態を、値の有無に関係なく`shrink`にする。`placeholder`が空の欄でも見えるようになる |
| `position: 'relative'`、`transform: 'none'` | InputLabelは、FormControlの中では`position: absolute`で枠に重なる。これを普通の流れに戻し、移動と縮小を消す。FormControlは縦に並べる箱なので、ラベルが入力欄の上に来る |
| `maxWidth: '100%'` | `outlined`のラベルの`maxWidth: calc(133% - 32px)`（縮小を見込んだ幅）を戻す |
| `marginBottom: 4` | ラベルと枠の間を4px空ける |
| `pointerEvents: 'auto'` | `outlined`のラベルは`pointerEvents: none`。ラベルを押して入力欄にフォーカスできるようにする |
| `fontSize`、`lineHeight` | 縮小を消すと16pxになるので、14pxにする |
| `notched: false` | 枠に切れ目を作らない |
| `contained`の`marginLeft`、`marginRight` | `outlined`のhelperTextの左右の余白（14px）を消して、ラベルと左をそろえる |

InputLabelのスタイルの上書き（`styleOverrides`）は、InputLabelの`variants`のスタイルより後に入るので、`variant`や`size`ごとの`transform`より優先されます。

`MuiTextField`の`slotProps`に`shrink`を書かないのは、TextFieldがその値を`notched`に渡して、枠の切れ目が開くためです。画面のコードで1つのTextFieldに`slotProps={{ inputLabel: { shrink: true } }}`を書いたところも、同じ理由で枠に切れ目が開きます。テーマを入れたら、画面のコードから`shrink`を消してください。

### helperText、必須の印、エラー

`label`のレシピを入れたとき、ほかの表示は次のようになります。どれも既定の部品の動きのままです。

- 必須（`required`）の欄では、ラベルの後ろに` *`が付く。FormLabelの`asterisk`のスロットで、色は`error`のとき`palette.error.main`
- エラー（`error`）の欄では、ラベル、枠、helperTextが`palette.error.main`の色になる
- フォーカスした欄では、ラベルが`palette.primary.main`の色になる。止めたいときは`MuiInputLabel`の`styleOverrides`に`'&.Mui-focused': { color: … }`を書く
- 無効（`disabled`）の欄では、ラベルが`palette.text.disabled`の色になる

### SelectとAutocomplete

- `<TextField select>`：TextFieldと同じに見える
- `FormControl`と`InputLabel`と`Select`で組んだ欄：InputLabelとOutlinedInputの既定値が効くので、同じに見える。`Select`に`label`を渡していても、`notched: false`で切れ目は開かない
- Autocomplete：`renderInput`でTextFieldを描くので、同じに見える
- `Select`に`displayEmpty`を付けた欄と、`native`で`multiple`の欄は、Selectが`notched: true`を渡すので、枠に切れ目が開く

次の見本は、既定のテーマと、`label`と`compact`のレシピを入れたテーマで、同じフォームを描いたものです。必須の欄、Select、エラーとhelperTextのある欄、Autocomplete、無効の欄を並べています。

{{demo reset-inputs/LabelAboveForm}}

### variantをそろえる

`label`のレシピは、`variant="outlined"`を前提にしています。`filled`のFilledInputは、ラベルのぶんの余白（上のpadding 25px）を入力欄の中に持ち、`standard`のInputは`label + &`で上に16pxの余白を取ります。ラベルを外に出すと、この余白が残ります。

{{demo reset-inputs/Variants}}

画面のコードで`variant="filled"`や`variant="standard"`を書いているところは、`outlined`に直します。`outlined`はTextFieldとSelectの`variant`の既定値なので、`variant`を書かないのがいちばん簡単です。テーマで`MuiTextField`の`defaultProps`に`variant: 'outlined'`を書いても、画面のコードに書いた`variant`は変わりません。

## どの形を選ぶか

| 形 | 書く場所 | 向いている画面 |
| --- | --- | --- |
| 既定（浮き上がる） | なし | 入力欄が少なく、Material Designの見た目に合わせる画面 |
| 枠の線の上に固定 | `MuiInputLabel`の`shrink`と`MuiOutlinedInput`の`notched` | 既定の見た目を大きく変えたくないが、ラベルの動きと重なりをなくしたい画面 |
| 枠の外（上）に置く | `label`のレシピ | 入力欄の多い業務の画面。ラベルが14pxのまま読め、`placeholder`も見える |

## 確かめること

- 空の欄、値の入った欄、フォーカスした欄で、ラベルの場所が同じか
- FormControlとSelectで組んだ欄、Autocomplete、日付などのほかのライブラリーの入力欄で、ラベルが同じ場所に来るか
- ラベルのある欄とラベルの無い欄を横に並べたところで、枠の上がずれていないか。枠の外にラベルを置くと、ラベルのぶん（約25px）だけ欄が高くなる
- helperTextのある欄と無い欄を横に並べたところで、高さの違いが気にならないか
- 画面のコードに`shrink`、`variant="filled"`、`variant="standard"`が残っていないか
