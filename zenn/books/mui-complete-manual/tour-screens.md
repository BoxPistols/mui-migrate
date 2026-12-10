---
title: "早わかり：画面を作る（1/2）"
---

# 部品を組み合わせる

## 何を扱うか

MUIの部品は、どれも同じ決まりで作られています。渡したpropsがどこへ届くか、`ref`がどの要素に付くか、内側の要素をどう替えるかが分かると、ルーターのリンクや自分の部品と組み合わせるときに迷いません。この章では、部品に共通する決まり、`component`・`slots`・`slotProps`の使い分け、自分の部品でMUIの部品を包むときの決まり、ルーターのリンクとの組み合わせ方を説明します。

## 部品に共通する決まり

公式の「API design approach」には、すべての部品に当てはまる決まりが書かれています。

- 説明に載っていないpropsは、外側の要素（root）に渡ります。`className`もrootに付きます。`<MenuItem disableRipple />`の`disableRipple`は、MenuItemからListItem、ButtonBaseへと順に渡ります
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

部品の作りは、slotと呼ぶ場所に何が入るかで決まります。どの部品にもrootのslotがあり、Autocompleteのように複雑な部品には、input、popper、clearIndicatorのような内側のslotもあります。どの部品にどのslotがあるかは、各部品のAPIのページの「Slots」に載っています。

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

MUIには、文字、選択肢、オンとオフを入力する部品がそろっています。この章では、入力の内容に合わせた部品の選び方、TextFieldの作り、制御された入力と制御されない入力、Select・Autocomplete・Checkbox・Radio・Switchの基本の書き方、ラベルの結び付け方を説明します。最後に、タスクを足すフォームを組み立てます。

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

## TextFieldの作り

TextFieldは、FormControl、InputLabel、入力欄（Input・FilledInput・OutlinedInputのどれか）、FormHelperTextを組み合わせた部品です。`variant`で入力欄の種類を選び、既定は`outlined`で、ほかに`filled`と`standard`があります。

- `label`はラベル、`helperText`は入力欄の下に出る補足の文です
- `error`を付けるとエラーの見た目になります。何が誤っているかは`helperText`に書きます
- `required`、`disabled`、`type`のような標準のフォームの属性も受け取ります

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

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><label class="MuiInputLabel-root MuiInputLabel-root x2" data-shrink="true" for="task-name-outlined" id="task-name-outlined-label">Name</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" aria-describedby="task-name-outlined-helper-text" id="task-name-outlined" class="x4" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Write docs</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x5"><legend class="x6"><span>Name</span></legend></fieldset></div><p class="x7" id="task-name-outlined-helper-text">variant="outlined"</p></div><div class="x1"><label class="MuiInputLabel-root MuiInputLabel-root x8" data-shrink="true" for="task-name-filled" id="task-name-filled-label">Name</label><div class="MuiInputBase-formControl x9"><span aria-invalid="false" aria-describedby="task-name-filled-helper-text" id="task-name-filled" class="xa" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Write docs</span></div><p class="x7" id="task-name-filled-helper-text">variant="filled"</p></div><div class="x1"><label class="MuiInputLabel-root MuiInputLabel-root xb" data-shrink="true" for="task-name-standard" id="task-name-standard-label">Name</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" aria-describedby="task-name-standard-helper-text" id="task-name-standard" class="xd" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Write docs</span></div><p class="xe" id="task-name-standard-helper-text">variant="standard"</p></div><div class="x1"><label class="MuiInputLabel-root Mui-error MuiInputLabel-root xf" data-shrink="false" for="task-name-error" id="task-name-error-label">Name</label><div class="Mui-error MuiInputBase-formControl x3"><span aria-invalid="true" aria-describedby="task-name-error-helper-text" id="task-name-error" class="x4" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x5"><legend class="xg"><span>Name</span></legend></fieldset></div><p class="Mui-error x7" id="task-name-error-helper-text">Enter a task name</p></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-error-main:#d32f2f;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-FilledInput-bg:rgba(0,0,0,0.06);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;--mui-opacity-inputUnderline:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-error-main:#f44336;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-FilledInput-bg:rgba(255,255,255,0.09);--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;--mui-opacity-inputUnderline:0.7;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:row;gap:calc(2 * var(--mui-spacing));flex-wrap:wrap;width:100%}.x1{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xb,.x2,.x8,.xf,.xe,.x7{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xb,.x2,.x8,.xf{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.xb,.x2,.x8{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%}.x2{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.x8{z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px)}.xf{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.xe,.x7{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0}.x7{margin-left:14px;margin-right:14px}.xc,.x3,.x9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x3{border-radius:var(--mui-shape-borderRadius)}.x9{background-color:var(--mui-palette-FilledInput-bg);border-top-left-radius:var(--mui-shape-borderRadius);border-top-right-radius:var(--mui-shape-borderRadius)}.xd,.x4,.xa{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x4{padding:16.5px 14px}.xa{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.x5{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.xg,.x6{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.x6{max-width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2.Mui-error{color:var(--mui-palette-error-main)}.x3.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.x4::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x4:invalid{box-shadow:none}.x4::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x4::-webkit-input-placeholder{opacity:0!important}.x4:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x4:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x4:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x6>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.x7.Mui-error{color:var(--mui-palette-error-main)}.x8.Mui-error{color:var(--mui-palette-error-main)}.x9::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.x9.Mui-error::before,.x9.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.x9::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.x9::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xa::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xa:invalid{box-shadow:none}.xa::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xa::-webkit-input-placeholder{opacity:0!important}.xa:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xa:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .xa:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xb.Mui-error{color:var(--mui-palette-error-main)}label+.xc,.MuiInputLabel-root+.xc{margin-top:16px}.xc::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xc.Mui-error::before,.xc.Mui-error::after{border-bottom-color:var(--mui-palette-error-main)}.xc::before{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / calc(var(--mui-opacity-inputUnderline)));left:0;bottom:0;content:"";position:absolute;right:0}.xc::after{border-bottom:2px solid var(--mui-palette-primary-main)}.xd::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.xd:invalid{box-shadow:none}.xd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xd::-webkit-input-placeholder{opacity:0!important}.xd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xe.Mui-error{color:var(--mui-palette-error-main)}.xf.Mui-error{color:var(--mui-palette-error-main)}.xg>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

```tsx:TextFieldVariants.tsx
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';

// variantの3つの種類と、errorを付けたとき。ラベル・入力欄・補足の文をまとめて描く
export default function TextFieldVariants() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap', width: '100%' }}>
      <TextField id="task-name-outlined" label="Name" helperText='variant="outlined"' defaultValue="Write docs" />
      <TextField id="task-name-filled" variant="filled" label="Name" helperText='variant="filled"' defaultValue="Write docs" />
      <TextField id="task-name-standard" variant="standard" label="Name" helperText='variant="standard"' defaultValue="Write docs" />
      <TextField id="task-name-error" label="Name" error helperText="Enter a task name" />
    </Stack>
  );
}
```

FormControlの中で使える入力欄（InputBase）は1つだけです。入力欄を2つ置くと、フォーカスやエラーの状態が共有されて表示が合わなくなります。

## 制御された入力と制御されない入力

公式は、親がpropsで管理する部品を「制御された」部品、部品が自分の状態で管理する部品を「制御されない」部品と呼んでいます。TextFieldでは、`value`と`onChange`を渡すと制御された入力になり、`defaultValue`だけを渡すと制御されない入力になります。

Autocompleteには、制御できる状態が2つあります。選んだ値（`value`と`onChange`）と、入力欄に見えている文字（`inputValue`と`onInputChange`）です。公式は、この2つを別々に制御するように書いています。`value`を制御するときは、値が変わらない限り同じ参照を渡します。描画のたびに`filter`で新しい配列を作って渡すのではなく、`React.useMemo`で作った配列を渡します。

## SelectとAutocomplete

Selectを単独で使うときは、FormControlの中にInputLabelとSelectを置き、InputLabelの`id`とSelectの`labelId`を同じ値にします。outlinedのSelectでは、ラベルの動きを正しくするため、InputLabelとSelectの`label`の両方にラベルを書きます。Selectには`placeholder`がありません。`<TextField select>`と書くと、ラベルと`id`の結び付けをTextFieldが行います。

Autocompleteは、`options`と`renderInput`を渡して使います。`renderInput`が受け取る値は、TextFieldへすべて渡します。選択肢は文字列か、`label`を持つオブジェクトにします。別の形のオブジェクトを使うときは`getOptionLabel`を渡します。

例えば`<Autocomplete options={['docs', 'review']} renderInput={(params) => <TextField {...params} label="Tag" />} />`のように書きます。

## Checkbox・Radio・Switchにラベルを結び付ける

Checkbox、Radio、Switchには、FormControlLabelでラベルを付けます。公式のアクセシビリティの説明では、ラジオボタン、チェックボックス、スイッチを含むすべてのフォームの部品にラベルが要り、多くの場合は`<label>`要素（FormControlLabel）で付けるとしています。ラベルを置けないときは、`slotProps.input`で`aria-label`などを入力欄に渡します。

- FormGroupは、Checkbox・Switchのまとまりを包みます
- RadioGroupは、Radioのまとまりを包み、グループのキーボード操作を受け持ちます。FormControlを`component="fieldset"`、FormLabelを`component="legend"`にし、FormLabelの`id`をRadioGroupの`aria-labelledby`に渡します

```tsx
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';

export function TaskPriorityField() {
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id="task-priority-label">
        Priority
      </FormLabel>
      <RadioGroup row aria-labelledby="task-priority-label" name="priority" defaultValue="normal">
        <FormControlLabel value="high" control={<Radio />} label="High" />
        <FormControlLabel value="normal" control={<Radio />} label="Normal" />
      </RadioGroup>
    </FormControl>
  );
}
```

```html-embed
<div class="mui-demo"><fieldset class="x0"><legend class="x1" id="task-priority-label">Priority</legend><div class="x2" role="radiogroup" aria-labelledby="task-priority-label"><label class="x3"><span class="x4"><input class="x5" type="radio" style=""><span class="x6"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="x9">High</span></label><label class="x3"><span class="Mui-checked x4"><input class="x5" type="radio" checked="" style=""><span class="x6"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="x9">Normal</span></label></div></fieldset></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x3,.x4{display:inline-flex}.x0{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x3,.x4{align-items:center}.x3{vertical-align:middle;margin-left:-11px;margin-right:16px}.x4{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.x1{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}.x2{display:flex;flex-direction:column;flex-wrap:wrap;flex-direction:row}.x5{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x6{position:relative;display:flex}.x7,.x8,.xa{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x7{transform:scale(1)}.x8,.xa{left:0;position:absolute;transform:scale(0)}.xa{transform:scale(1)}.x9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4.Mui-checked{color:var(--mui-palette-primary-main)}</style>
```

```tsx:TaskPriorityField.tsx
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';

export default function TaskPriorityField() {
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id="task-priority-label">
        Priority
      </FormLabel>
      <RadioGroup row aria-labelledby="task-priority-label" name="priority" defaultValue="normal">
        <FormControlLabel value="high" control={<Radio />} label="High" />
        <FormControlLabel value="normal" control={<Radio />} label="Normal" />
      </RadioGroup>
    </FormControl>
  );
}
```

## Number Field

Number Fieldは、v9.6の公式ドキュメントの目次で「New」と付いているページです。Material UIには数の入力の部品は入っていません。ページには、Base UIのNumberFieldで組み立て、Material Designに合わせて見た目を整えた部品の例が載っています。`npm install @base-ui/react`でBase UIを入れてから、例のコードをプロジェクトにコピーして使います。outlinedの例の中身は、outlinedのTextFieldと同じFormControl、OutlinedInput、InputLabel、FormHelperTextです。増減のボタンが入力欄の末尾を使うので、単位や通貨の記号は`format`で指定します。

## タスクを足すフォーム

名前、担当、完了を入力するフォームです。完了は1つの設定のオンとオフなので、Switchにしています。

```tsx
import { useState } from 'react';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';

const assignees = ['Alex', 'Sam', 'Kim'];

export function AddTaskForm({ onAdd }: { onAdd: (task: { name: string; assignee: string; done: boolean }) => void }) {
  const [name, setName] = useState('');
  const [assignee, setAssignee] = useState(assignees[0]);
  const [done, setDone] = useState(false);
  const nameError = name.trim() === '';

  return (
    <Stack component="form" spacing={2} onSubmit={(event) => {
      event.preventDefault();
      if (!nameError) onAdd({ name, assignee, done });
    }}>
      <TextField id="task-name" label="Name" required value={name} onChange={(event) => setName(event.target.value)} error={nameError} helperText={nameError ? 'Enter a task name' : ' '} />
      <TextField id="task-assignee" label="Assignee" select value={assignee} onChange={(event) => setAssignee(event.target.value)}>
        {assignees.map((person) => (
          <MenuItem key={person} value={person}>{person}</MenuItem>
        ))}
      </TextField>
      <FormControlLabel control={<Switch checked={done} onChange={(event) => setDone(event.target.checked)} />} label="Done" />
      <Button type="submit" variant="contained">Add task</Button>
    </Stack>
  );
}
```

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><label class="Mui-error x4" data-shrink="false" for="task-name" id="task-name-label">Name<span aria-hidden="true" class="Mui-error x5"> *</span></label><div class="MuiInputBase-root Mui-error MuiInputBase-formControl x6"><span aria-invalid="true" aria-describedby="task-name-helper-text" id="task-name" class="x7" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x8"><legend class="x9"><span>Name *</span></legend></fieldset></div><p class="Mui-error xa" id="task-name-helper-text">Enter a task name</p></div><div class="x3"><div class="xb" data-shrink="true" id="task-assignee-label">Assignee</div><div class="MuiInputBase-root MuiInputBase-formControl x6"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="task-assignee-label" id="task-assignee" class="MuiSelect-select x0">Alex</div><svg class="xc" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x8"><legend class="xd"><span>Assignee</span></legend></fieldset></div></div><label class="xe"><span class="xf"><span class="xg"><input role="switch" class="MuiSwitch-input xh" type="checkbox" style=""><span class="xi"></span></span><span class="xj"></span></span><span class="xk">Done</span></label><span class="x1" role="button" style="text-align: center;">Add task</span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-error-main:#d32f2f;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-error-main:#f44336;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-inputPlaceholder:0.5;--mui-opacity-switchTrack:0.3;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:32px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.x1{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{display:flex;flex-direction:column;width:100%;max-width:360px}.x3,.xe,.xg,.xf{display:inline-flex}.x3{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xe,.xg{align-items:center}.xe{vertical-align:middle;margin-left:-11px;margin-right:16px}.xg{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.xf{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x4,.xb,.xa{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x4,.xb{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.x4{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.xb{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xa{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px}.x6{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.x7{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x8{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x9,.xd{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xd{max-width:100%}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.xc{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active);right:7px}.xh{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xi{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xj{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.xk{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x4.Mui-error{color:var(--mui-palette-error-main)}.x5.Mui-error{color:var(--mui-palette-error-main)}.x6.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.x7::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x7:invalid{box-shadow:none}.x7::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x7::-webkit-input-placeholder{opacity:0!important}.x7:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x7:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x7:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x9>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xa.Mui-error{color:var(--mui-palette-error-main)}.xb.Mui-error{color:var(--mui-palette-error-main)}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x0.x0.x0{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x0::-webkit-input-placeholder{opacity:0!important}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x0:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xd>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xg .MuiSwitch-input{left:-100%;width:300%}@media (forced-colors: active){.xj{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx:AddTaskForm.tsx
import { useState } from 'react';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';

const assignees = ['Alex', 'Sam', 'Kim'];

// 章のAddTaskFormを、名前が空の最初の状態で描いたもの。名前の欄はエラーの見た目になる
export default function AddTaskForm() {
  const [name, setName] = useState('');
  const [assignee, setAssignee] = useState(assignees[0]);
  const [done, setDone] = useState(false);
  const nameError = name.trim() === '';

  return (
    <Stack component="form" spacing={2} sx={{ width: '100%', maxWidth: 360 }} onSubmit={(event) => event.preventDefault()}>
      <TextField id="task-name" label="Name" required value={name} onChange={(event) => setName(event.target.value)} error={nameError} helperText={nameError ? 'Enter a task name' : ' '} />
      <TextField id="task-assignee" label="Assignee" select value={assignee} onChange={(event) => setAssignee(event.target.value)}>
        {assignees.map((person) => (
          <MenuItem key={person} value={person}>{person}</MenuItem>
        ))}
      </TextField>
      <FormControlLabel control={<Switch checked={done} onChange={(event) => setDone(event.target.checked)} />} label="Done" />
      <Button type="submit" variant="contained">Add task</Button>
    </Stack>
  );
}
```

`helperText`に空白を1文字渡しているのは、補足の文があるときとないときで欄の高さが変わらないようにするためです。公式の「Helper text」の制限の説明にある方法です。

期限のような日付の入力は、MUI Xの`@mui/x-date-pickers`の部品が受け持ちます。

## つまずきやすい点

- TextFieldに`id`を渡さないと、画面がハイドレーションされるまでラベルと入力欄が結び付きません。サーバーで描く画面では、一意の`id`を渡します
- `slotProps.input`と`slotProps.htmlInput`を取り違えると、`maxLength`のような`<input>`の属性が届きません。HTMLの属性は`slotProps.htmlInput`に書きます
- 補足の文がある欄とない欄を横に並べると、高さがそろいません。ない欄には`helperText=" "`を渡します
- ラベルが入力欄に重なるときは、`slotProps={{ inputLabel: { shrink: true } }}`でラベルを小さい状態に固定します
- Autocompleteで、選択肢がオブジェクトで、`value`が選択肢と同じオブジェクトでないときは、一致を判定できません。`isOptionEqualToValue`を渡すか、`getOptionValue`でIDのような値を返します
- Checkbox・Radio・Switchを単独で置き、ラベルも`aria-label`も付けないと、読み上げで何の設定かが伝わりません

## 確かめ方

- 開発ツールで、`<label>`の`for`と`<input>`の`id`、補足の文と`aria-describedby`が対応していることを見ます
- キーボードだけで、Tabで欄を移り、Radioの選択肢を選べることを確かめます

## MUI公式のページ

- [Text Field](https://mui.com/material-ui/react-text-field/)
- [Select](https://mui.com/material-ui/react-select/)
- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)
- [Checkbox](https://mui.com/material-ui/react-checkbox/)
- [Radio Group](https://mui.com/material-ui/react-radio-button/)
- [Switch](https://mui.com/material-ui/react-switch/)
- [Number Field](https://mui.com/material-ui/react-number-field/)
- [FormControl API](https://mui.com/material-ui/api/form-control/)
- [Migration from @material-ui/pickers](https://mui.com/material-ui/migration/pickers-migration/)

# ダイアログ・メニュー・通知を出す

## 何を扱うか

画面の上に重ねて出す部品（Dialog、Drawer、Menu、Popover、Snackbar、Tooltip）の使い分けと、開閉の状態の持ち方を説明します。どの部品も`open`を親の状態で決め、`onClose`で閉じる求めを受け取る形は共通です。最後に、タスクを消す前の確認ダイアログと、消したあとの通知の例を示します。

## 部品の使い分け

| したいこと | 部品 | 公式の説明の要点 |
| --- | --- | --- |
| 確認や入力を求める | Dialog | 判断を求めて操作を止める。止めるので、使う場面を絞る |
| 横から出す | Drawer | `anchor`で出す辺を選ぶ（既定は`left`）。重ねて出す`temporary`、内容と並べる`persistent`・`permanent`がある |
| 項目の一覧から選ばせる | Menu | 選んだらすぐ確定して閉じる形にする。位置はPopoverと同じpropsで決める |
| 要素のそばに出す | Popover | `anchorEl`の要素のそばに出す。既定でスクロールを止め、外を押すと閉じる（Popperはどちらもしない） |
| 短く知らせる | Snackbar | 一時的に出て、操作を止めない。重要な情報を伝える用途ではない |
| 補足を出す | Tooltip | hover、フォーカス、長押しで、要素の名前や説明を出す |

Alertは重ねて出す部品ではなく、ふつうは文書の流れの中に置きます。Snackbarの中に入れると、重要度の色とアイコンが付いた通知になります。Dialog、Drawer、Menu、PopoverはどれもModalを土台にしていて、ダイアログを作るときはModalを直接使わずDialogを使うよう公式は案内しています。

## 開閉の状態とonCloseのreason

`onClose`は「閉じてほしい」という求めを知らせるだけで、閉じるのは親が`open`を`false`にしたときです。2つめの引数`reason`で、何が閉じる求めを起こしたかが分かります。公式のAPIのページにある値は次のとおりです。

| 部品 | reasonの値 |
| --- | --- |
| Dialog | `"escapeKeyDown"`、`"backdropClick"` |
| Menu | `"escapeKeyDown"`、`"backdropClick"`、`"tabKeyDown"` |
| Snackbar | `"timeout"`（`autoHideDuration`が過ぎた）、`"clickaway"`、`"escapeKeyDown"` |

Snackbarについて公式は、`reason`を見て`"clickaway"`を無視する使い方を挙げています。画面のほかの場所を押しただけで通知が消えないようにするときに使います。

Modalは閉じると中身をアンマウントします。中身を残したいときは`keepMounted`を付けます。Modalを入れ子にするのは2つまでにし、内側には`hideBackdrop`を付けて背景の重なりを避けるよう公式は書いています。

## Dialog

- 部品: `Dialog`、`DialogTitle`、`DialogContent`、`DialogContentText`、`DialogActions`を組み合わせます
- アクセシビリティ: 題の要素を`aria-labelledby`で、説明の要素を`aria-describedby`で指します。すぐに注意を向けてほしい内容なら`role="alertdialog"`にします（既定は`"dialog"`）
- `fullScreen`: 画面いっぱいに出します（既定は`false`）。公式は`useMediaQuery(theme.breakpoints.down('md'))`の結果を渡し、狭い画面だけ全画面にする例を載せています。幅の分け方は「早わかり：レイアウトとレスポンシブ」の章の「画面の幅で見た目を変える」にあります
- `maxWidth`: 幅の上限です。既定は`'sm'`で、`'xs'`から`'xl'`か`false`を選びます。`fullWidth`を付けると、その上限まで広がります
- `scroll`: 内容が画面に収まらないときにスクロールさせる場所です。既定の`'paper'`はダイアログの中、`'body'`はページ全体です

確認のダイアログの題について、公式は、題が要るときは「Warning!」や「Are you sure?」のようなあいまいな文や問いを避け、「Erase USB storage?」のように何をするかが分かる問いか文にし、説明は内容の欄に書くよう書いています。

## Menu

Menuは`anchorEl`の要素を基準に出ます。押されたボタンの要素（`event.currentTarget`）を状態に入れ、`open`はその有無で決め、`onClose`と項目を選んだときに`null`へ戻します。今の値を`MenuItem`の`selected`で示すと、開いたときにその項目へフォーカスが移ります。上に出したいときなどは、Popoverの`anchorOrigin`と`transformOrigin`で位置を変えます。

## Snackbar

- `autoHideDuration`: 指定したミリ秒が過ぎると`onClose`が`"timeout"`で呼ばれます。既定は`null`で、自動では閉じません。公式は、読むのに足りる時間を取るよう書いています
- `anchorOrigin`: 出す位置です。既定は左下です。狭い画面では幅いっぱいに広がり、横の位置は無視されます
- 複数の通知: 公式の例は、重ねずに1つずつ順に出す形です。1つのSnackbarで続けて出すときは`key={message}`のように`key`を渡し、通知ごとに別のものとして扱わせます。縦に積むnotistackも紹介されていますが、Material Designの指針では勧められていない形で、Escapeで閉じられなくなると書かれています
- Dialogの中で開いたSnackbarは、Dialogの`onClose`で`"escapeKeyDown"`を受けたときに先に閉じます。次のEscapeでDialogが閉じます
- Alertの公式のページは、欠かせない知らせは自動で消さないよう書いています。消えると困る内容は、画面の中のAlertかDialogで出します

## Tooltip

無効にした`<button>`は操作のイベントを受けないので、Tooltipを付けてもhoverで出ません。公式の対処は、`<Tooltip title="..."><span><Button disabled>...</Button></span></Tooltip>`のように`span`で包むことです。ButtonBaseをもとにしたMUIの部品でなく素の`<button>`のときは、無効の間に`pointer-events: none`も指定します。Tooltipは既定で子の要素の名前（ラベル）になります。ボタンに見える文字がすでにあるときは`describeChild`を付け、説明として結び付けます。

## 重なりの順

テーマの`zIndex`に、次の既定の値があります。大きいほど手前に出ます。

| キー | 値 |
| --- | --- |
| mobileStepper | 1000 |
| fab | 1050 |
| speedDial | 1050 |
| appBar | 1100 |
| drawer | 1200 |
| modal | 1300 |
| snackbar | 1400 |
| tooltip | 1500 |

値は変えられますが、公式は1つだけ変えることを勧めていません。1つを変えるなら、ほかもそろえて変える必要が出ると書いています。
