---
title: "早わかり：画面を作る（1/3）"
---

# 部品を組み合わせる

## 何を扱うか

MUIの部品は、どれも同じ決まりで作られています。渡したpropsがどこへ届くか、`ref`がどの要素に付くか、内側の要素をどう替えるかが分かると、ルーターのリンクや自分の部品と組み合わせるときに迷いません。この章では、部品に共通する決まり、`component`・`slots`・`slotProps`の使い分け、自分の部品でMUIの部品を包むときの決まり、ルーターのリンクとの組み合わせ方を説明します。

## 部品に共通する決まり

公式の「API design approach」には、すべての部品に当てはまる決まりが書かれています。

- 説明に載っていないpropsは、外側の要素（root）に渡ります。`className`もrootに付きます。`<MenuItem disableRipple />`の`disableRipple`は、MenuItemから、そのrootのButtonBaseへ渡ります（公式の説明は「MenuItem、ListItem、ButtonBaseの順」ですが、v9.6.0のMenuItemはButtonBaseを直接rootにしています）
- `className`のようなDOMがもともと持つ属性は、各部品の説明に載せていません
- すべての部品が`classes`を受け取ります。rootに付くクラスの名前はいつも`root`です。root以外の要素に付くクラスは要素の名前で始まり（Dialogの`paperWidthXs`など）、真偽値のpropsで付くクラスは前に何も付かず（`rounded`）、列挙のpropsで付くクラスはprops名で始まります（`color="primary"`なら`colorPrimary`）
- 内側の部品を操作したいときのために、`inputRef`のような`xxxRef`のprops、`xxxProps`のprops、`xxxComponent`のpropsを用意している部品があります
- `ref`はrootの要素に渡ります。`component`で別の部品に替えたときは、その部品に`ref`が付きます
- 値を親が持つ部品は、多くが`value`と`onChange`で制御します。開閉は`open`・`onClose`・`onOpen`の組み合わせで制御します

真偽値のpropsは既定値が`false`になるように名前を付けています（`enabled={false}`ではなく`disabled`）。値の候補が2つなら真偽値、3つ以上か将来増えそうなら列挙（`variant`など）にしています。

## componentで描く要素を替える

`component`は、rootに描く要素を替えるpropsです。Listは既定で`<ul>`を描きますが、`component="nav"`と書けば`<nav>`を描きます。Buttonを`<a>`にしたいときは`component="a"`と書き、`href`や`target`のように`<a>`が受け取る属性を一緒に渡します。

```tsx
import Button from '@mui/material/Button';

export function TaskHelpLink() {
  return (
    <Button component="a" href="https://example.com/help" target="_blank">
      Help
    </Button>
  );
}
```

TypeScriptで、自分の部品のpropsに`component`を含めたいときは、`TypographyProps<'a', { component: 'a' }>`のように、propsの型に型引数を渡します。型引数を渡さないと`component`がpropsに現れません。こう書くと、`<a>`の属性とTypographyのpropsの両方を受け取れます。テーマの型を広げる方法は「早わかり：テーマ」の章の「テーマの型を広げる」にあります。

`component`に渡せるのは、`ref`を受け取れる部品です。公式が挙げているのは、MUIの部品、クラスの部品、`div`や`button`のようなDOMの要素、`React.forwardRef`・`React.lazy`・`React.memo`で作った部品です。これ以外の関数の部品を渡すと、Reactが「Function components cannot be given refs」という警告を出します。

## slotsとslotPropsで内側の要素を替える

部品の作りは、slotと呼ぶ場所に何が入るかで決まります。どの部品にもrootのslotがあり、Autocompleteのように複雑な部品には、listbox、popper、clearIndicatorのような内側のslotもあります。どの部品にどのslotがあるかは、各部品のAPIのページの「Slots」に載っています。

- `component`はrootのslotを替えます
- `slots`は内側のslotとrootを替えます
- `slotProps`は各slotにpropsを渡します

```tsx
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

const taskNames = ['Write docs', 'Review PR', 'Fix bug'];

export function TaskSearch() {
  return (
    <Autocomplete
      options={taskNames}
      slotProps={{ popper: { placement: 'bottom-start' } }}
      renderInput={(params) => <TextField {...params} label="Tasks" />}
    />
  );
}
```

`renderInput`のTextFieldに渡した`label`は、「早わかり：画面を作る」の章の「フォームを作る」のテーマを入れたアプリでは、入力欄の上に出ます。

`slotProps`の各値は、部品の`ownerState`を受け取ってpropsを返す関数にもできます。部品のpropsや内部の状態でslotのpropsを変えたいときに使います。

部品に直接書いたpropsは、`slotProps.root`に書いたのと同じ扱いでrootに渡ります。同じキーに違う値を書いたときは`slotProps.root`が優先されます。ただし`classes`と`style`は上書きされず、合わせて使われます。

公式は、2つの使い分けを次のように書いています。slotの見た目を残したまま要素だけを替えたいときは`component`か`slotProps.{slot}.component`を使い、slotの見た目と働きを自分の部品に置き換えたいときは`slots`を使います。`slotProps`の型は`slots`に渡した部品に合わせて変わらないので、違う型の部品を入れたときは`satisfies`と型の変換を組み合わせます。

v6で、以前の`*Props`のpropsは`slots`と`slotProps`に置き換わり、非推奨になりました。

## 自分の部品でMUIの部品を包む

MUIの部品を自分の部品で包むときは、公式に次の決まりがあります。

- 受け取ったpropsは、包んだ部品へそのまま渡します。親の部品が、包まれた部品のpropsを制御することがあるためです
- MUIは、子の部品の種類を`muiName`という静的なプロパティで見分けることがあります。包む部品にも同じ`muiName`を付けます（例: `WrappedIcon.muiName = Icon.muiName`）
- `ref`が要る部品（`component`に渡す部品や、Tooltipの子）は、`React.forwardRef`で`ref`をDOMの要素へ渡します
- `slotProps`に自分の値を足すときは、`mergeSlotProps`で使う側の値と合わせます。`className`はつなげられ、`style`は浅く合わされ、`sx`は配列になり、`on`で始まるイベントの関数は両方が呼ばれます

```tsx
import Tooltip, { TooltipProps } from '@mui/material/Tooltip';
import { mergeSlotProps } from '@mui/material/utils';

export function TaskTooltip(props: TooltipProps) {
  return (
    <Tooltip
      {...props}
      slotProps={{
        ...props.slotProps,
        popper: mergeSlotProps(props.slotProps?.popper, {
          className: 'task-tooltip-popper',
          placement: 'top',
        }),
      }}
    />
  );
}
```

使う側が`<TaskTooltip slotProps={{ popper: { className: 'urgent' } }} />`と書くと、popperには`task-tooltip-popper`と`urgent`の両方が付きます。

## ルーターのリンクと組み合わせる

MUIのLinkは`<a>`を描き、`href`を属性として付けます。ButtonBaseを元にした部品（Button、ListItemButtonなど）は、`href`を渡すとリンクとして働きます。ページを読み込み直さずに移動したいときは、`component`にルーターのリンクを渡します。React Routerでは次のように書きます。

```tsx
import { BrowserRouter, Link as RouterLink } from 'react-router';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';

const tasks = [
  { id: 'write-docs', name: 'Write docs' },
  { id: 'review-pr', name: 'Review PR' },
];

export function TaskNav() {
  return (
    <BrowserRouter>
      <Button component={RouterLink} to="/tasks/new" variant="contained">
        Add task
      </Button>
      <Link component={RouterLink} to="/tasks">
        All tasks
      </Link>
      <List component="nav">
        {tasks.map((task) => (
          <ListItemButton key={task.id} component={RouterLink} to={`/tasks/${task.id}`}>
            <ListItemText primary={task.name} />
          </ListItemButton>
        ))}
      </List>
    </BrowserRouter>
  );
}
```

アプリ全体で同じリンクを使うなら、テーマで1回だけ決めることもできます。`href`をReact Routerの`to`に読み替える部品を`React.forwardRef`で作り、`MuiLink`の`defaultProps.component`と`MuiButtonBase`の`defaultProps.LinkComponent`に渡します。こうすると、使う側は`<Link href="/tasks">`や`<Button href="/tasks">`と書くだけで、ルーターのリンクになります。公式は、この書き方にはTypeScriptで`href`に文字列しか渡せないという制限があり、より複雑な値を渡したいときは`component`を使うと書いています。

## つまずきやすい点

- `component`に、`ref`を受け取れない関数の部品を渡すと、Reactが「Function components cannot be given refs」と警告します。部品が`ref`を使う場面（フォーカスや位置の計算）で動きません。`React.forwardRef`で包み、`ref`をDOMの要素へ渡します
- ButtonBaseは、`<button>`以外の要素でボタンを描くと判断すると`role="button"`を付けます。`href`、`to`、`component="a"`のどれも使わずにリンクを描く部品を渡したときは、その部品の中で、渡されたpropsを広げたあとに`role={undefined}`と書いて打ち消します
- 包んだ部品で`slotProps`をそのまま上書きすると、使う側が渡した`slotProps`が消えます。`mergeSlotProps`で合わせます
- `slots`で入れ替えた部品が既定と違う型を持つと、`slotProps`でTypeScriptのエラーが出ます。`satisfies`で中身を確かめてから、部品の`slotProps`の型に変換します
- 内側のslotを大きく替えると、ブロックの要素をインラインの要素に入れるなど、意味とアクセシビリティの面で正しくないHTMLになることがあります

## 確かめ方

- ブラウザの開発ツールで、描かれた要素の種類（`<a>`か`<button>`か）、`role`、`href`、付いたクラスを見ます
- コンソールに`ref`の警告が出ていないことを確かめます
- ルーターのリンクを押して、ページを読み込み直さずに移動することを、開発ツールのネットワークのパネルで確かめます

## MUI公式のページ

- [Composition](https://mui.com/material-ui/guides/composition/)
- [Overriding component structure](https://mui.com/material-ui/customization/overriding-component-structure/)
- [Routing libraries](https://mui.com/material-ui/integrations/routing/)
- [Links](https://mui.com/material-ui/react-link/)
- [API design approach](https://mui.com/material-ui/guides/api/)

# フォームを作る

## 何を扱うか

MUIには、文字、選択肢、オンとオフを入力する部品がそろっています。この章を読むと、入力の内容に合わせて部品を選び、ラベルを入力欄の上に置いたフォームを組めるようになります。

扱うのは、部品の使い分け、ラベルを入力欄の上に置くテーマの設定、TextFieldの作り、制御された入力と制御されない入力、Select・Autocomplete・Checkbox・Radio・Switchの書き方とラベルの結び付け方です。最後に、タスクを足すフォームを組み立てます。

## 入力の部品の使い分け

| 入力したいもの | 部品 | 公式に書かれている要点 |
| --- | --- | --- |
| 1行の文字 | TextField | ラベル、入力欄、補足の文をまとめた部品 |
| 複数行の文字 | TextField（`multiline`） | `rows`を指定しなければ、内容に合わせて高さが変わる |
| 数 | Number Field | Base UIのNumberFieldで組み立てた例をコピーして使う |
| 選択肢から1つ（場所を取らない） | Select、TextField（`select`） | ネイティブの`<select>`と置き換えられる |
| 選択肢を探して選ぶ、候補から自由に入力 | Autocomplete | 入力欄に候補のパネルを足した部品。`freeSolo`で任意の値を許す |
| 選択肢から1つ（すべて見せたい） | RadioGroupとRadio | 選択肢を畳めるならSelectのほうが場所を取らない |
| 1つの設定のオンとオフ | Switch | 選択肢が1つだけならCheckboxよりSwitchを使う |
| 一覧から複数を選ぶ | CheckboxとFormGroup | 関連する設定が複数あるならSwitchよりCheckboxを使う |

TextFieldの`type="number"`は、公式が勧めていません。`e`や`+`のような数字以外の文字を受け付けること、スクロールで値が気づかないうちに変わることが理由です。数を入力するときはNumber Fieldを使います。

## ラベルは入力欄の上に置く

MUIの既定のTextFieldは、ラベルが入力欄の枠の中にあり、フォーカスするか値が入ると、小さくなって枠の線の上へ動きます。この本では、この動くラベルを使いません。ラベルを入力欄から切り離し、枠の外の上に置きます。理由は次の4つです。

- 空の欄と値の入った欄で、ラベルの場所と大きさが変わらない
- `placeholder`が空の欄でも見える。既定では、ラベルと重ならないように、空でフォーカスの無い欄の`placeholder`は透明になる
- ラベルが14pxのまま読める。既定では、動いたあとのラベルは0.75倍に縮み、16pxの文字が12pxの大きさになる
- 日付の入力欄や、ほかのライブラリーの入力欄で、ラベルと中身が重ならない。既定では、MUIが値の有無を判断できない欄で重なることがあり、公式の「Text Field」のページの「Limitations」の節に書かれている

### テーマの設定

TextFieldは、ラベル（InputLabel）、入力欄（OutlinedInput）、補足の文（FormHelperText）をFormControlでまとめた部品です。ラベルを上に置く設定は、この3つの部品の既定値と見た目として、テーマに書きます。画面のコードは`<TextField label="Name" />`のままで変わりません。

```tsx
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  components: {
    MuiInputLabel: {
      // ラベルを、値の有無に関係なく同じ状態にする
      defaultProps: { shrink: true },
      styleOverrides: {
        // 枠に重ねる配置と縮小をやめ、入力欄の上に14pxで置く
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
    // 枠の線に、ラベルのための切れ目を作らない
    MuiOutlinedInput: { defaultProps: { notched: false } },
    // 補足の文の左右の余白を消し、ラベルと左をそろえる
    MuiFormHelperText: {
      styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } },
    },
  },
});
```

この章の見本は、このテーマを入れたアプリの中で描いています。本文のコードの例に`<TextField label="…" />`と書いてあるところは、ラベルが入力欄の上に出ます。次の見本は、空の欄、値の入った欄、必須でエラーの欄です。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><label class="x2" data-shrink="true" for="label-above-empty" id="label-above-empty-label">Name</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" aria-describedby="label-above-empty-helper-text" id="label-above-empty" class="x4" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">e.g. Write docs</span></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x5"><legend class="x6"><span>Name</span></legend></fieldset></div><p class="x7" id="label-above-empty-helper-text">Empty, with a placeholder</p></div><div class="x1"><label class="x2" data-shrink="true" for="label-above-value" id="label-above-value-label">Name</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" aria-describedby="label-above-value-helper-text" id="label-above-value" class="x4" style="overflow: hidden; white-space: nowrap;">Write docs</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x5"><legend class="x6"><span>Name</span></legend></fieldset></div><p class="x7" id="label-above-value-helper-text">With a value</p></div><div class="x1"><label class="Mui-error x2" data-shrink="true" for="label-above-error" id="label-above-error-label">Name<span aria-hidden="true" class="Mui-error x8"> *</span></label><div class="Mui-error MuiInputBase-formControl x3"><span aria-invalid="true" aria-describedby="label-above-error-helper-text" id="label-above-error" class="x4" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x5"><legend class="x6"><span>Name *</span></legend></fieldset></div><p class="Mui-error x7" id="label-above-error-helper-text">Enter a task name</p></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:calc(2 * var(--mui-spacing));align-items:start}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x2,.x7{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.x7{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px;margin-left:0;margin-right:0}.x3{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.x4{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x6{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2.Mui-error{color:var(--mui-palette-error-main)}.x3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x4:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x7.Mui-error{color:var(--mui-palette-error-main)}.x8.Mui-error{color:var(--mui-palette-error-main)}</style>
```

```tsx:LabelAbove.tsx
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

// 3つの入力欄を、同じ幅で左右に並べる
const Fields = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: theme.spacing(2),
  alignItems: 'start',
}));

// この本のテーマ（labelのレシピ）で描く。空の欄でも値の入った欄でも、ラベルは入力欄の上の同じ場所に出る
export default function LabelAbove() {
  return (
    <Fields>
      <TextField id="label-above-empty" label="Name" placeholder="e.g. Write docs" helperText="Empty, with a placeholder" />
      <TextField id="label-above-value" label="Name" defaultValue="Write docs" helperText="With a value" />
      <TextField id="label-above-error" label="Name" required error helperText="Enter a task name" />
    </Fields>
  );
}
```

`defaultProps`と`styleOverrides`の書き方は「早わかり：テーマ」の章の「部品の既定値と見た目をテーマで決める」にあります。それぞれの値の役目と、既定のラベルの仕組みは、「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「MUIリセット：入力欄のラベルを枠の外に置く」の章で詳しく説明しています。

### テーマを入れられないとき

1つの画面だけを直すときや、ほかの人が管理するテーマを変えられないときは、画面のコードで同じ形を組みます。FormControlの中に、FormLabelと、`label`を渡さないOutlinedInputを並べます。FormControlは子を縦に並べるので、FormLabelが入力欄の上に来ます。ラベルと補足の文は入力欄の数だけ並ぶので、見た目は`FieldLabel`と`FieldHelperText`という名前のstyledの部品に書きます。

```tsx
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

// 入力欄の上に置くラベル。文字はbody2（14px）にし、入力欄との間を4px空ける
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  ...theme.typography.body2,
  marginBottom: theme.spacing(0.5),
}));

// 補足の文。左右の余白を消して、ラベルと左をそろえる
const FieldHelperText = styled(FormHelperText)({ marginLeft: 0, marginRight: 0 });

export function TaskFields() {
  return (
    <Stack direction="row" spacing={2}>
      <FormControl required fullWidth>
        <FieldLabel htmlFor="task-name">Name</FieldLabel>
        <OutlinedInput id="task-name" placeholder="e.g. Write docs" aria-describedby="task-name-help" />
        <FieldHelperText id="task-name-help">Up to 50 characters</FieldHelperText>
      </FormControl>
      <FormControl fullWidth>
        <FieldLabel id="task-status-label">Status</FieldLabel>
        <Select labelId="task-status-label" id="task-status" defaultValue="open">
          <MenuItem value="open">Open</MenuItem>
          <MenuItem value="done">Done</MenuItem>
        </Select>
      </FormControl>
    </Stack>
  );
}
```

次の見本は、このコードを既定のテーマで描いたものです。

```html-embed
<div class="mui-demo"><div class="x1"><span class="x2">Default theme</span><div class="x3"><div class="x4"><label class="x5" for="task-name">Name<span aria-hidden="true"> *</span></label><div class="MuiInputBase-root MuiInputBase-formControl x6"><span aria-invalid="false" aria-describedby="task-name-help" id="task-name" class="x7" style="overflow: hidden; white-space: nowrap;"><span style="opacity: 0.42;">e.g. Write docs</span></span><fieldset aria-hidden="true" class="x8"><legend class="x9"><span aria-hidden="true">​</span></legend></fieldset></div><p class="xa" id="task-name-help">Up to 50 characters</p></div><div class="x4"><label class="x5" id="task-status-label">Status</label><div class="MuiInputBase-root MuiInputBase-formControl xb"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="task-status-label" id="task-status" class="MuiSelect-select x0">Open</div><svg class="xc" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="x8"><legend class="x9"><span aria-hidden="true">​</span></legend></fieldset></div></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:32px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{width:100%;padding:16px;background-color:#fff;color:rgba(0,0,0,0.87)}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;display:block;margin-bottom:12px;font-family:monospace;color:rgba(0,0,0,0.6)}.x3{display:flex;flex-direction:row}.x4{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.x5,.xa{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x5{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;margin-bottom:4px}.xa{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px;margin-left:0;margin-right:0}.x6,.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.x7{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x8{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.x9{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:4px;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.xc{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);color:rgba(0,0,0,0.54);right:7px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-left:16px}.x7::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x7:invalid{box-shadow:none}.x7::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x7::-webkit-input-placeholder{opacity:0!important}.x7:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x7:-webkit-autofill{border-radius:inherit}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:#fff}.x0.x0.x0{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x0::-webkit-input-placeholder{opacity:0!important}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0:-webkit-autofill{border-radius:inherit}</style>
```

:::details LabelByHand.tsx（コード、61行）
```tsx:LabelByHand.tsx
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// テーマの設定に頼らない形なので、既定のテーマで描いて確かめる
const theme = createTheme();

// 入力欄の上に置くラベル。文字はbody2（14px）にし、入力欄との間を4px空ける
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  ...theme.typography.body2,
  marginBottom: theme.spacing(0.5),
}));

// 補足の文。左右の余白を消して、ラベルと左をそろえる
const FieldHelperText = styled(FormHelperText)({ marginLeft: 0, marginRight: 0 });

// 入れ子のテーマの地の色と文字の色で描く面
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

export default function LabelByHand() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Caption variant="caption">Default theme</Caption>
        <Stack direction="row" spacing={2}>
          <FormControl required fullWidth>
            <FieldLabel htmlFor="task-name">Name</FieldLabel>
            <OutlinedInput id="task-name" placeholder="e.g. Write docs" aria-describedby="task-name-help" />
            <FieldHelperText id="task-name-help">Up to 50 characters</FieldHelperText>
          </FormControl>
          <FormControl fullWidth>
            <FieldLabel id="task-status-label">Status</FieldLabel>
            <Select labelId="task-status-label" id="task-status" defaultValue="open">
              <MenuItem value="open">Open</MenuItem>
              <MenuItem value="done">Done</MenuItem>
            </Select>
          </FormControl>
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
```
:::

- ラベルと入力欄は、FormLabelの`htmlFor`と入力欄の`id`を同じ値にして結び付けます。Selectは、FormLabelの`id`をSelectの`labelId`に渡します
- FormLabelは、FormControlの`required`・`error`・`disabled`と入力欄のフォーカスを読んで、必須の印（`*`）と色を変えます
- FormLabelの文字は既定で16pxです。`FieldLabel`で、テーマの`body2`（14px）にし、入力欄との間を4px空けています
- 補足の文はFormHelperTextで書き、その`id`を入力欄の`aria-describedby`に渡します。左右に14pxの余白が付くので、`FieldHelperText`で余白を消し、ラベルと左をそろえています

この形は、どのテーマでも同じに出ます。入力欄ごとに書く量が増えるので、アプリ全体でそろえるときはテーマの設定を使います。

## TextFieldの作り

TextFieldは、FormControl、InputLabel、入力欄（Input・FilledInput・OutlinedInputのどれか）、FormHelperTextを組み合わせた部品です。

- `label`はラベル、`helperText`は入力欄の下に出る補足の文です
- `error`を付けるとエラーの見た目になり、ラベル、枠、補足の文がエラーの色になります。何が誤っているかは`helperText`に書きます
- `required`を付けると、ラベルの後ろに`*`が付きます
- `disabled`、`type`のような標準のフォームの属性も受け取ります

入力欄の中の要素へ属性を渡すときは`slotProps`を使います。

- `slotProps.htmlInput`は、HTMLの`<input>`要素に渡ります
- `slotProps.input`は、`variant`に合わせて描かれるReactの入力欄の部品（OutlinedInputなど）に渡ります
- `slotProps.inputLabel`は、InputLabelに渡ります

```tsx
import TextField from '@mui/material/TextField';

export function TaskNameField() {
  return (
    <TextField
      id="task-name"
      label="Name"
      helperText="Up to 50 characters"
      slotProps={{ htmlInput: { maxLength: 50 } }}
    />
  );
}
```

FormControlの中で使える入力欄（InputBase）は1つだけです。入力欄を2つ置くと、フォーカスやエラーの状態が共有されて表示が合わなくなります。

### variantはoutlinedだけを使う

入力欄の種類は`variant`で選びます。既定は枠で囲む`outlined`で、ほかに、薄い地の色と下の線で描く`filled`と、下の線だけで描く`standard`があります。

この本では`outlined`だけを使います。`filled`と`standard`は、ラベルのための余白を入力欄の側に持っているためです。`filled`は入力欄の中の上に25pxの余白があり、`standard`はラベルと入力欄の間に16pxの余白を取ります。ラベルを入力欄の上に置いても、この余白は残ります。`outlined`は既定値なので、`variant`を書かないのがいちばん短い書き方です。

次の見本は、同じ3つのTextFieldを、上の段は既定のテーマ、下の段はこの章のテーマで描いたものです。上の段は、値が入ってラベルが動いたあとの、MUIの既定の見た目です。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><span class="x2">Default theme</span><div class="x3"><div class="x4"><label class="MuiInputLabel-root MuiInputLabel-root x5" data-shrink="true" for="variants-default-outlined" id="variants-default-outlined-label">Name</label><div class="MuiInputBase-formControl x6"><span aria-invalid="false" aria-describedby="variants-default-outlined-helper-text" id="variants-default-outlined" class="x7" style="overflow: hidden; white-space: nowrap;">Write docs</span><fieldset aria-hidden="true" class="x8"><legend class="x9"><span>Name</span></legend></fieldset></div><p class="xa" id="variants-default-outlined-helper-text">variant="outlined"</p></div><div class="x4"><label class="MuiInputLabel-root MuiInputLabel-root xb" data-shrink="true" for="variants-default-filled" id="variants-default-filled-label">Name</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" aria-describedby="variants-default-filled-helper-text" id="variants-default-filled" class="xd" style="overflow: hidden; white-space: nowrap;">Write docs</span></div><p class="xa" id="variants-default-filled-helper-text">variant="filled"</p></div><div class="x4"><label class="MuiInputLabel-root MuiInputLabel-root xe" data-shrink="true" for="variants-default-standard" id="variants-default-standard-label">Name</label><div class="MuiInputBase-formControl xf"><span aria-invalid="false" aria-describedby="variants-default-standard-helper-text" id="variants-default-standard" class="xg" style="overflow: hidden; white-space: nowrap;">Write docs</span></div><p class="xh" id="variants-default-standard-helper-text">variant="standard"</p></div></div></div><div class="xi"><span class="xj">Theme of this chapter (label above the field)</span><div class="xk"><div class="x4"><label class="MuiInputLabel-root MuiInputLabel-root xl" data-shrink="true" for="variants-label-above-outlined" id="variants-label-above-outlined-label">Name</label><div class="MuiInputBase-formControl xm"><span aria-invalid="false" aria-describedby="variants-label-above-outlined-helper-text" id="variants-label-above-outlined" class="xn" style="overflow: hidden; white-space: nowrap;">Write docs</span><fieldset aria-hidden="true" class="xo"><legend class="xp"><span>Name</span></legend></fieldset></div><p class="xq" id="variants-label-above-outlined-helper-text">variant="outlined"</p></div><div class="x4"><label class="MuiInputLabel-root MuiInputLabel-root xr" data-shrink="true" for="variants-label-above-filled" id="variants-label-above-filled-label">Name</label><div class="MuiInputBase-formControl xs"><span aria-invalid="false" aria-describedby="variants-label-above-filled-helper-text" id="variants-label-above-filled" class="xt" style="overflow: hidden; white-space: nowrap;">Write docs</span></div><p class="xq" id="variants-label-above-filled-helper-text">variant="filled"</p></div><div class="x4"><label class="MuiInputLabel-root MuiInputLabel-root xu" data-shrink="true" for="variants-label-above-standard" id="variants-label-above-standard-label">Name</label><div class="MuiInputBase-formControl xv"><span aria-invalid="false" aria-describedby="variants-label-above-standard-helper-text" id="variants-label-above-standard" class="xw" style="overflow: hidden; white-space: nowrap;">Write docs</span></div><p class="xx" id="variants-label-above-standard-helper-text">variant="standard"</p></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;width:100%}.x1{padding:16px;background-color:#fff;color:rgba(0,0,0,0.87)}.x2,.xj{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;display:block}.x2{margin-bottom:12px;font-family:monospace;color:rgba(0,0,0,0.6)}.xj{margin-bottom:calc(1.5 * var(--mui-spacing));font-family:monospace;color:var(--mui-palette-text-secondary)}.x3,.xk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}.x3{gap:16px;align-items:start}.xk{gap:calc(2 * var(--mui-spacing));align-items:start}.x4{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xe,.x5,.xb,.xh,.xa{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xe,.x5,.xb{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.x5{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xb{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px)}.xh,.xa{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0}.xa{margin-left:14px;margin-right:14px}.xf,.x6,.xc,.xv,.xm,.xs{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em}.xf,.x6,.xc{color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x6{border-radius:4px}.xc{background-color:rgba(0,0,0,0.06);border-top-left-radius:4px;border-top-right-radius:4px}.xv,.xm,.xs{color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.xm{border-radius:var(--mui-shape-borderRadius)}.xs{background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xg,.xw,.x7,.xn,.xd,.xt{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x7,.xn{padding:16.5px 14px}.xd,.xt{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.x8,.xo{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%}.x8{border-color:rgba(0,0,0,0.23)}.xo{border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xp,.x9{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.x9{max-width:100%}.xi{padding:calc(2 * var(--mui-spacing))}.xl,.xr,.xu,.xx,.xq{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xl,.xr,.xu{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.xl{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xr{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xu{position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xx,.xq{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0}.xq{margin-left:14px;margin-right:14px;margin-left:0;margin-right:0}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:var(--mui-spacing)}.x7::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x7:invalid{box-shadow:none}.x7::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x7::-webkit-input-placeholder{opacity:0!important}.x7:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x7:-webkit-autofill{border-radius:inherit}.x9>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xc::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xc::before{border-bottom:1px solid rgba(0,0,0,0.42);left:0;bottom:0;content:"";position:absolute;right:0}.xc::after{border-bottom:2px solid #1976d2}.xd::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xd:invalid{box-shadow:none}.xd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xd::-webkit-input-placeholder{opacity:0!important}.xd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xd:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit}label+.xf,.MuiInputLabel-root+.xf{margin-top:16px}.xf::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xf::before{border-bottom:1px solid rgba(0,0,0,0.42);left:0;bottom:0;content:"";position:absolute;right:0}.xf::after{border-bottom:2px solid #1976d2}.xg::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xg:invalid{box-shadow:none}.xg::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xg::-webkit-input-placeholder{opacity:0!important}.xg:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xn::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xn:invalid{box-shadow:none}.xn::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xn::-webkit-input-placeholder{opacity:0!important}.xn:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xn:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xn:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xp>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xs::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xs::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xs::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xt::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xt:invalid{box-shadow:none}.xt::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xt::-webkit-input-placeholder{opacity:0!important}.xt:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xt:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xt:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}label+.xv,.MuiInputLabel-root+.xv{margin-top:16px}.xv::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xv::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xv::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xw::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xw:invalid{box-shadow:none}.xw::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xw::-webkit-input-placeholder{opacity:0!important}.xw:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}</style>
```

:::details TextFieldVariants.tsx（コード、65行）
```tsx:TextFieldVariants.tsx
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

const defaultTheme = createTheme();

const VARIANTS = ['outlined', 'filled', 'standard'] as const;

// 1つのテーマで描く段
const Section = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で描く段
const Surface = styled(Section)(({ theme }) => ({
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 3つのvariantを、同じ幅で左右に並べる
const Fields = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: theme.spacing(2),
  alignItems: 'start',
}));

function VariantFields({ id, caption }: { id: string; caption: string }) {
  return (
    <>
      <Caption variant="caption">{caption}</Caption>
      <Fields>
        {VARIANTS.map((variant) => (
          <TextField key={variant} id={`${id}-${variant}`} variant={variant} label="Name" defaultValue="Write docs" helperText={`variant="${variant}"`} />
        ))}
      </Fields>
    </>
  );
}

// 上の段は既定のテーマ、下の段はこの本のテーマ（labelのレシピ）。画面のコードは同じ。
// filledとstandardは、ラベルのための余白を入力欄の側に持つので、ラベルを上に出すと余白が残る
export default function TextFieldVariants() {
  return (
    <Stack spacing={1} sx={{ width: '100%' }}>
      <ThemeProvider theme={defaultTheme}>
        <Surface>
          <VariantFields id="variants-default" caption="Default theme" />
        </Surface>
      </ThemeProvider>
      <Section>
        <VariantFields id="variants-label-above" caption="Theme of this chapter (label above the field)" />
      </Section>
    </Stack>
  );
}
```
:::

## 制御された入力と制御されない入力

公式は、親がpropsで管理する部品を「制御された」部品、部品が自分の状態で管理する部品を「制御されない」部品と呼んでいます。TextFieldでは、`value`と`onChange`を渡すと制御された入力になり、`defaultValue`だけを渡すと制御されない入力になります。

Autocompleteには、制御できる状態が2つあります。選んだ値（`value`と`onChange`）と、入力欄に見えている文字（`inputValue`と`onInputChange`）です。公式は、この2つを別々に制御するように書いています。`value`を制御するときは、値が変わらない限り同じ参照を渡します。描画のたびに`filter`で新しい配列を作って渡すのではなく、`React.useMemo`で作った配列を渡します。

## SelectとAutocomplete

`<TextField select>`と書くと、入力欄がSelectになり、ラベルとの結び付けをTextFieldが行います。Selectを単独で使うときは、FormControlの中にInputLabelとSelectを置き、InputLabelの`id`とSelectの`labelId`を同じ値にします。Selectには`placeholder`がありません。

公式のSelectのページは、outlinedのSelectでは、InputLabelとSelectの`label`の両方にラベルを書くとしています。Selectの`label`は、枠の線にラベルの幅の切れ目を開けるための値です。ラベルを入力欄の上に置くテーマでは切れ目を使わないので、Selectの`label`は書かなくてかまいません。

Autocompleteは、`options`と`renderInput`を渡して使います。`renderInput`が受け取る値は、TextFieldへすべて渡します。選択肢は文字列か、`label`を持つオブジェクトにします。別の形のオブジェクトを使うときは`getOptionLabel`を渡します。

例えば`<Autocomplete options={['docs', 'review']} renderInput={(params) => <TextField {...params} label="Tag" />} />`のように書きます。
