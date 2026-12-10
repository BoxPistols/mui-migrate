---
title: "MUIリセット：入力欄のラベルを枠の外に置く"
---

この章では、TextFieldのラベルが枠の中から浮き上がる形をやめ、ラベルを入力欄の外の上に置く方法を説明します。読み終えると、テーマの設定だけですべての入力欄のラベルを枠の外の上に出せるようになり、テーマを変えられない画面では同じ形を画面のコードで組めるようになります。値はMaterial UI v9.6.0のものです。

この本は、浮き上がるラベルを使いません。ラベルは入力欄の外の上に置き、入力欄から独立した、一般的なフォームのラベルにします。ほかの章の見本とコードの例も、この形で書いています。浮き上がるラベルが出てくるのは、MUIの既定の見た目を説明する箇所だけです。

この章のテーマの設定は、道具`mui-migrate modernize`の`label`のレシピと同じ値です。

## 既定のラベルの仕組み

`variant="outlined"`（TextFieldの既定）のTextFieldは、`FormControl`、`InputLabel`、`OutlinedInput`、`FormHelperText`を組み合わせた部品です。ラベルはInputLabelが描き、位置はInputLabelの`shrink`で決まります。

| 状態 | `shrink` | ラベルの位置（`transform`） | 枠の線 |
| --- | --- | --- | --- |
| 空で、フォーカスが無い | `false` | `translate(14px, 16px) scale(1)`。枠の中 | 切れ目なし |
| フォーカスしている | `true` | `translate(14px, -9px) scale(0.75)`。枠の線の上 | ラベルの幅の切れ目が開く |
| 値が入っている | `true` | 同上 | 同上 |

`shrink`を渡さないと、InputLabelはFormControlの状態から決めます。値が入っている、フォーカスしている、先頭に装飾がある、のどれかなら`true`です。枠の切れ目（OutlinedInputの`notched`）も、渡さなければ同じ条件で決まります。`shrink`が変わると、ラベルは`transitions.duration.shorter`（200ms）で動きます。

InputLabelは`position: absolute`で枠に重ねて置かれるので、ラベルは欄の高さを増やしません。その代わり、空でフォーカスが無いとき、入力欄の`placeholder`は見えません。ラベルと重ならないように、InputBaseが`placeholder`を透明にしているためです。

次の見本は、既定のテーマの3つの状態と、`placeholder`を書いたTextFieldです。フォーカスした状態は、`focused`のpropで最初から描いています。

{{demo reset-inputs/FloatingLabel}}

## なぜやめるか

入力欄の多い業務の画面では、浮き上がるラベルは次のように働きます。

- 空の欄と値の入った欄で、ラベルの場所と大きさが違う。並んだ欄を見比べにくい
- 欄にフォーカスするたびに、ラベルが200msかけて動く
- 値が入るとラベルは`scale(0.75)`で縮み、16pxの文字が12pxになる
- 空の欄では`placeholder`が見えないので、入力の例を見せられない
- 日付の入力欄や、ほかのライブラリーの入力欄では、MUIが値の有無を判断できず、ラベルと中身が重なることがある。公式の「Text Field」のページの「Limitations」の節（https://mui.com/material-ui/react-text-field/#limitations ）が、この問題を挙げている
- MUIの部品でない入力欄（自分で書いた`<input>`や、ほかのライブラリーの部品）には、浮き上がるラベルがそのままでは付かない。InputLabelは、FormControlの中のMUIの入力欄から状態を受け取って動くためです。同じ画面に並べると、ラベルの形が2つになる

ラベルを入力欄の外の上に置けば、ラベルは入力欄の状態と関係なく同じ場所にあり、どの種類の入力欄にも同じ形で付けられます。

## 得るものと失うもの

ラベルを枠の外の上に置くと、次のものを得て、次のものを失います。入れる前に、失うものが自分の画面で受け入れられるかを確かめてください。

### 得るもの

- ラベルの場所と大きさが、空の欄、フォーカスした欄、値の入った欄で同じになる。フォーカスしてもラベルは動かない
- ラベルの文字が、どの状態でも14pxで出る
- `placeholder`が空の欄でも見える
- MUIが値の有無を判断できない入力欄でも、ラベルと中身が重ならない
- 枠の切れ目が無くなり、ラベルの有無で枠の形が変わらない
- MUIの部品でない入力欄にも、`<label>`を上に置くだけで同じ形のラベルを付けられる

### 失うもの

- 1欄あたりの高さが25px増える。14pxの文字の1行（21px）と、ラベルの下の余白（4px）のぶんです。既定の56pxの欄は81pxに、`size="small"`の40pxの欄は65pxになります。「MUIリセット：大きさを詰める」の設定で`small`にしても、既定の56pxより9px高くなります
- ラベルが枠の中にあって場所を取らない、という既定の形の利点が無くなる。縦に欄を並べたフォームは、欄の数に25pxを掛けたぶんだけ長くなります
- Material Designの見た目から外れる。公式の「Text Field」のページは、もとの仕様としてMaterial Design 2のテキストフィールド（https://m2.material.io/components/text-fields ）を挙げています。その仕様に沿うことが求められる画面には向きません
- `variant="filled"`と`variant="standard"`が使えなくなる。この2つは、ラベルのぶんの余白を入力欄の側にも持っているためです（下の「variantをそろえる」）
- ラベルのある欄と、ラベルの無い欄やボタンを横に並べたとき、枠の上がそろわなくなる。既定の形では枠の上がそろうので、横に並べている画面は配置の直しが要ります
- テーマの設定が、InputLabelが自分のスタイルに書いている`position`、`transform`、`maxWidth`、`pointerEvents`を打ち消している。部品の中のスタイルに合わせた上書きなので、MUIのバージョンを上げてInputLabelのスタイルが変わったときは、見直しが要ることがあります
- 画面のコードに`shrink`を書いた欄と、`displayEmpty`を付けたSelectは、そのままでは枠に切れ目が開く。画面のコードの直しが要ります（下の「テーマで直す」と「SelectとAutocomplete」）

## テーマで直す（labelのレシピ）

### 設定

画面のコードを書き換えずに、すべての入力欄のラベルを枠の外の上に出すには、InputLabelのスタイルをテーマで上書きします。この本が主に勧めるのは、このやり方です。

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

画面のコードは`<TextField label="Title" />`のままで、ラベルが枠の外の上に出ます。次の見本は、既定のテーマと、この設定に「MUIリセット：大きさを詰める」の`size="small"`を合わせたテーマで、同じフォームを描いたものです。左右で画面のコードは同じです。必須の欄、Select、エラーとhelperTextのある欄、Autocomplete、無効の欄を並べています。

{{demo reset-inputs/LabelAboveForm}}

### それぞれの値の役目

| 設定 | 役目 |
| --- | --- |
| `shrink: true` | ラベルの状態を、値の有無に関係なく`shrink`にする。`placeholder`が空の欄でも見えるようになる |
| `position: 'relative'`、`transform: 'none'` | 枠に重ねて置かれているラベルを普通の流れに戻し、移動と縮小を消す。FormControlは縦に並べる箱なので、ラベルが入力欄の上に来る |
| `maxWidth: '100%'` | 縮小を見込んだ幅（`calc(133% - 32px)`）を戻す |
| `marginBottom: 4` | ラベルと枠の間を4px空ける |
| `pointerEvents: 'auto'` | `outlined`のラベルは、`shrink`でないとき`pointerEvents: none`。画面のコードで`shrink={false}`を渡した欄でも、ラベルを押して入力欄にフォーカスできるようにする |
| `fontSize`、`lineHeight` | 縮小を消すと16pxになるので、14pxにする |
| `notched: false` | 枠に切れ目を作らない |
| `contained`の余白 | helperTextの左右の余白（14px）を消して、ラベルと左をそろえる |

InputLabelのスタイルの上書き（`styleOverrides`）は、InputLabelが`variant`や`size`ごとに持つスタイルより後に入るので、`size="small"`のときの`transform`より優先されます。「MUIリセット：大きさを詰める」の`unstable_enhanceDensity`で包んだテーマでも、ラベルにはこの設定の値が当たります。

### 画面のコードからshrinkを消す

`MuiTextField`の`slotProps`ではなく`MuiInputLabel`の`defaultProps`に`shrink`を書くのは、TextFieldが`slotProps.inputLabel.shrink`の値をOutlinedInputの`notched`に渡すためです。TextFieldに`shrink: true`を渡すと、`notched`も`true`になり、枠に切れ目が開きます。

画面のコードで1つのTextFieldに`slotProps={{ inputLabel: { shrink: true } }}`を書いたところも、同じ理由で枠に切れ目が開きます。重なりを避けるために書いた`shrink`は、テーマを入れたら要らなくなるので、画面のコードから消してください。

## 画面のコードで組む形（テーマを入れられないとき）

共通のテーマを変えられないときや、1つの画面だけ先に直したいときは、同じ形を画面のコードで組みます。InputLabelの代わりに`FormLabel`を使い、`label`を渡さない`OutlinedInput`と並べます。FormLabelは枠に重ならない普通のラベルなので、テーマに関係なく、ラベルは入力欄の上に出て動きません。

```tsx
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select from '@mui/material/Select';
import { styled } from '@mui/material/styles';

// 入力欄の上に置くラベル。FormLabelの文字は既定で16pxなので14px（body2）にし、入力欄との間を4px空ける
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  ...theme.typography.body2,
  marginBottom: theme.spacing(0.5),
}));

// 入力欄の下の説明。outlinedのhelperTextの左右の余白（14px）を消して、ラベルと左をそろえる
const FieldHelp = styled(FormHelperText)({
  marginLeft: 0,
  marginRight: 0,
});

export function TitleField() {
  return (
    <FormControl required size="small">
      <FieldLabel htmlFor="task-title">Title</FieldLabel>
      <OutlinedInput id="task-title" placeholder="What needs doing" aria-describedby="task-title-help" />
      <FieldHelp id="task-title-help">Up to 80 characters</FieldHelp>
    </FormControl>
  );
}

export function StatusField() {
  return (
    <FormControl size="small">
      <FieldLabel id="task-status-label">Status</FieldLabel>
      <Select labelId="task-status-label" defaultValue="open">
        <MenuItem value="open">Open</MenuItem>
        <MenuItem value="done">Done</MenuItem>
      </Select>
    </FormControl>
  );
}
```

書くときに気を付けることは次のとおりです。

- ラベルと説明の見た目は、どの欄でも同じなので、`styled()`で役目の名前を付けた部品（`FieldLabel`、`FieldHelp`）にする。欄ごとに`sx`を書かない
- FormLabelと入力欄は、`htmlFor`と`id`で結ぶ。TextFieldが自動で付けていた結び付けを、自分で書く
- Selectには`label`を渡さず、FormLabelの`id`を`labelId`に渡す。`label`を渡さなければ、枠に切れ目は作られない
- FormLabelはFormControlの`required`、`error`、`disabled`、フォーカスの状態を読むので、必須の印（` *`）と色はTextFieldと同じように変わる
- `outlined`のhelperTextには左右に14pxの余白があるので、`FieldHelp`で消してラベルと左をそろえる
- 入力欄は`OutlinedInput`にする。`Input`（`standard`の入力欄）は、ラベルの後ろに置くと上に16pxの余白を取る

次の見本は、既定のテーマのまま、この形で組んだ3つの欄です。`placeholder`も空の欄で見えています。

{{demo reset-inputs/ComposedLabel}}

この形は、すべての入力欄の画面のコードを書き換える必要があります。テーマを変えられるなら、`label`のレシピのほうが手間がかかりません。

この本の見本は、とくに断りが無ければ、`label`のレシピを入れたテーマで描いています。見本が自分のテーマを作って入れ子にしているところには、その設定が届きません。そこでは、見本のテーマに同じ設定を入れるか、この形で書くか、ラベルを付けずに`aria-label`で名前を付けています。

公式の「Text Field」のページの「Customization」の節（https://mui.com/material-ui/react-text-field/#customization ）にも、`CustomizedInputsStyled`のデモに、ラベルを入力欄の上に置いた例があります。

## ほかの表示と部品での見え方

### helperText、必須の印、エラー

`label`のレシピを入れたとき、ほかの表示は次のようになります。どれも既定の部品の動きのままです。

- 必須（`required`）の欄では、ラベルの後ろに` *`が付く。エラーのときは`palette.error.main`の色になる
- エラー（`error`）の欄では、ラベル、枠、helperTextが`palette.error.main`の色になる
- フォーカスした欄では、ラベルが`palette.primary.main`の色になる。止めたいときは`MuiInputLabel`の`styleOverrides`に`'&.Mui-focused': { color: … }`を書く
- 無効（`disabled`）の欄では、ラベルが`palette.text.disabled`の色になる

### SelectとAutocomplete

- `<TextField select>`は、TextFieldと同じに見える
- `FormControl`と`InputLabel`と`Select`で組んだ欄も、InputLabelとOutlinedInputの既定値が効くので、同じに見える。`Select`に`label`を渡していても、`notched: false`で切れ目は開かない
- Autocompleteは、`renderInput`でTextFieldを描くので、同じに見える
- `Select`に`displayEmpty`を付けた欄と、`native`で`multiple`の欄は、Selectが`notched: true`を渡すので、枠に切れ目が開く。その欄には`notched={false}`を書く

```tsx
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';

export function AssigneeFilter() {
  return (
    <FormControl size="small">
      <InputLabel id="assignee-filter-label">Assignee</InputLabel>
      {/* displayEmptyを付けたSelectは切れ目を開くので、この欄だけnotchedを渡す */}
      <Select labelId="assignee-filter-label" label="Assignee" displayEmpty notched={false} defaultValue="">
        <MenuItem value="">Anyone</MenuItem>
        <MenuItem value="alex">Alex</MenuItem>
      </Select>
    </FormControl>
  );
}
```

### variantをそろえる

`label`のレシピは、`variant="outlined"`を前提にしています。`filled`のFilledInputは、ラベルのぶんの余白（上のpadding 25px）を入力欄の中に持ち、`standard`のInputはラベルの後ろで上に16pxの余白を取ります。ラベルを外に出すと、この余白が残ります。

{{demo reset-inputs/Variants}}

画面のコードで`variant="filled"`や`variant="standard"`を書いているところは、`outlined`に直します。`outlined`はTextFieldとSelectの`variant`の既定値なので、`variant`を書かないのがいちばん簡単です。テーマで`MuiTextField`の`defaultProps`に`variant: 'outlined'`を書いても、画面のコードに書いた`variant`は変わりません。

## 採らなかった形：ラベルを枠の線の上に固定する

浮き上がる動きだけを止める方法として、ラベルをいつも枠の線の上に固定する形があります。公式のページの「Limitations」の節が、重なりの回避として挙げている`shrink`の固定を、テーマですべての欄に当てるものです。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiInputLabel: { defaultProps: { shrink: true } },
    MuiOutlinedInput: { defaultProps: { notched: true } },
  },
});
```

この本はこの形を採りません。理由は次の3つです。

- ラベルが12pxのままになる。`shrink`の状態のラベルは`scale(0.75)`で縮むので、16pxの文字が12pxで出る
- FormControlで組んだ欄とそろえにくい。TextFieldの`slotProps.inputLabel`に`shrink`を渡す書き方は、`FormControl`と`InputLabel`と`Select`で組んだ欄に届かず、その欄だけラベルが枠の中に残る
- 枠の切れ目を合わせ続ける必要がある。InputLabelの`shrink`だけを既定にすると、空の欄では切れ目が開かず、線がラベルの文字を横切る。上のように`notched`も既定にしたうえで、FormControlで組んだSelectには、InputLabelと同じ文字を`label`に渡さないと切れ目が開かない

次の見本は、上がこの形、下が`label`のレシピです。画面のコードは上下で同じです。

{{demo reset-inputs/ShrinkOptions}}

## 確かめること

- 空の欄、値の入った欄、フォーカスした欄で、ラベルの場所が同じか
- FormControlとSelectで組んだ欄、Autocomplete、日付などのほかのライブラリーの入力欄で、ラベルが同じ場所に来るか
- ラベルのある欄と、ラベルの無い欄やボタンを横に並べたところで、枠の上がずれていないか
- 欄が25pxずつ高くなったぶん、ダイアログやパネルの中のフォームがはみ出していないか
- 欄の幅より長いラベルが、途中で切れていないか。InputLabelは文字を折り返さず、入りきらないぶんを「…」で省く。これは既定のままの動き
- 枠に切れ目が開いている欄が無いか。画面のコードの`shrink`と、`displayEmpty`を付けたSelectを探す
- 画面のコードに`variant="filled"`、`variant="standard"`が残っていないか
