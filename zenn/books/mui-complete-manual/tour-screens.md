---
title: "早わかり：画面を作る（1/2）"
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

![見本「LabelAbove」の画面](/images/mui-complete-manual/book/tour-forms/LabelAbove.png =700x)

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

![見本「LabelByHand」の画面](/images/mui-complete-manual/book/tour-forms/LabelByHand.png =700x)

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

![見本「TextFieldVariants」の画面](/images/mui-complete-manual/book/tour-forms/TextFieldVariants.png =700x)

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

## Checkbox・Radio・Switchにラベルを結び付ける

Checkbox、Radio、Switchには、FormControlLabelでラベルを付けます。公式のアクセシビリティの説明では、ラジオボタン、チェックボックス、スイッチを含むすべてのフォームの部品にラベルが要り、多くの場合は`<label>`要素（FormControlLabel）で付けるとしています。ラベルを置けないときは、`slotProps.input`で`aria-label`などを入力欄に渡します。

- FormGroupは、Checkbox・Switchのまとまりを包みます
- RadioGroupは、Radioのまとまりを包み、グループのキーボード操作を受け持ちます。FormControlを`component="fieldset"`、FormLabelを`component="legend"`にし、FormLabelの`id`をRadioGroupの`aria-labelledby`に渡します

まとまりの見出しになるFormLabelの文字は、既定で16pxです。ラベルを入力欄の上に置くテーマが変えるのはInputLabelだけなので、入力欄のラベルと大きさをそろえるときは、FormLabelに`sx={{ typography: 'body2' }}`を書き、文字をテーマの`body2`（14px）にします。FormLabelにはTypographyの`variant`に当たるpropsが無いので、sxの`typography`で段階を選びます。下の例は1か所だけの指定なのでsxで書いています。同じ見出しをいくつも並べるときは、上の`FieldLabel`のようにstyledの部品にします。

```tsx
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';

export function TaskPriorityField() {
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id="task-priority-label" sx={{ typography: 'body2' }}>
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

![見本「TaskPriorityField」の画面](/images/mui-complete-manual/book/tour-forms/TaskPriorityField.png =700x)

```tsx:TaskPriorityField.tsx
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';

export default function TaskPriorityField() {
  return (
    <FormControl component="fieldset">
      {/* 入力欄のラベルと大きさをそろえて、文字をbody2（14px）にする。1か所だけの指定なのでsxで書く */}
      <FormLabel component="legend" id="task-priority-label" sx={{ typography: 'body2' }}>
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

Number Fieldは、v9.6の公式ドキュメントの目次で「New」と付いているページです。Material UIには数の入力の部品は入っていません。ページには、Base UIのNumberFieldで組み立て、Material Designに合わせて見た目を整えた部品の例が載っています。`npm install @base-ui/react`でBase UIを入れてから、例のコードをプロジェクトにコピーして使います。outlinedの例の中身は、outlinedのTextFieldと同じFormControl、OutlinedInput、InputLabel、FormHelperTextです。そのため、ラベルを入力欄の上に置くテーマの設定は、この例にも効きます。増減のボタンが入力欄の末尾を使うので、単位や通貨の記号は`format`で指定します。

## タスクを足すフォーム

名前、担当、完了を入力するフォームです。名前と担当のラベルはTextFieldの`label`で、完了のラベルはFormControlLabelで付けています。完了は1つの設定のオンとオフなので、Switchにしています。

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

![見本「AddTaskForm」の画面](/images/mui-complete-manual/book/tour-forms/AddTaskForm.png =700x)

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
- ラベルを入力欄の上に置くテーマを入れたら、画面のコードに`slotProps={{ inputLabel: { shrink: true } }}`を残さないようにします。既定のテーマでラベルと中身が重なるときに公式が挙げている回避の書き方ですが、TextFieldがこの値を枠の切れ目の指定（`notched`）にも渡すので、枠の線に切れ目が開きます
- `displayEmpty`を付けたSelectは、切れ目を開く指定を自分で渡します。`<TextField select>`で`displayEmpty`を使うと、ラベルを入力欄の上に置くテーマでも、枠の線にラベルの幅の切れ目が開きます。FormControlの中にInputLabelと、`label`を渡さないSelectを置くと開きません
- `variant="filled"`と`variant="standard"`は、ラベルを入力欄の上に置くテーマと合いません。ラベルのための余白が入力欄の側に残ります
- Autocompleteで、選択肢がオブジェクトで、`value`が選択肢と同じオブジェクトでないときは、一致を判定できません。`isOptionEqualToValue`を渡すか、`getOptionValue`でIDのような値を返します
- Checkbox・Radio・Switchを単独で置き、ラベルも`aria-label`も付けないと、読み上げで何の設定かが伝わりません

## 確かめ方

- 空の欄、値の入った欄、フォーカスした欄を見比べ、ラベルの場所と大きさが変わらないことを見ます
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

## タスクを消す前の確認と、消したあとの通知

開閉の状態と消す対象のタスクを分けて持ち、閉じる動きの間も題の下の文が空にならないようにします。通知は一覧の側に置き、消した行と一緒にアンマウントされないようにします。一覧の部品の組み合わせは「早わかり：画面を作る」の章の「一覧と表を作る」で扱います。

```tsx
import { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Snackbar from '@mui/material/Snackbar';

type Task = { id: string; name: string };

export function TaskList({ initialTasks }: { initialTasks: Task[] }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [target, setTarget] = useState<Task | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);

  const askDelete = (task: Task) => {
    setTarget(task);
    setConfirmOpen(true);
  };
  const confirmDelete = () => {
    if (target) setTasks((prev) => prev.filter((task) => task.id !== target.id));
    setConfirmOpen(false);
    setNoticeOpen(true);
  };
  const handleNoticeClose = (_event: unknown, reason?: string) => {
    if (reason === 'clickaway') return; // ほかの場所を押しただけでは消さない
    setNoticeOpen(false);
  };

  return (
    <>
      <List>
        {tasks.map((task) => (
          <ListItem key={task.id} divider secondaryAction={<Button onClick={() => askDelete(task)}>Delete</Button>}>
            <ListItemText primary={task.name} />
          </ListItem>
        ))}
      </List>
      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}
        aria-labelledby="delete-task-title" aria-describedby="delete-task-description">
        <DialogTitle id="delete-task-title">Delete this task?</DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-task-description">
            {target?.name} will be removed from Tasks.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button onClick={confirmDelete}>Delete</Button>
        </DialogActions>
      </Dialog>
      <Snackbar open={noticeOpen} autoHideDuration={6000} onClose={handleNoticeClose} message="Task deleted" />
    </>
  );
}
```

![見本「ConfirmAndNotice」の画面](/images/mui-complete-manual/book/tour-overlays/ConfirmAndNotice.png =700x)

:::details ConfirmAndNotice.tsx（コード、79行）
```tsx:ConfirmAndNotice.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Button from '@mui/material/Button';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import SnackbarContent from '@mui/material/SnackbarContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const tasks = [
  { id: '1', name: 'Write the release notes' },
  { id: '2', name: 'Review the pull request' },
];

// 列がこの幅を下回ると、次の列は下の段に回る
const COLUMN_MIN_WIDTH = 260;

// 一覧と、開いたときの中身を並べる。まわりの余白は、Paperの影が切れないようにするため
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(${COLUMN_MIN_WIDTH}px, 1fr))`,
  gap: theme.spacing(3),
  padding: theme.spacing(1),
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

// DialogとSnackbarは別の場所へ描くので見本に出ない。開いたときの中身を、同じ影の段のPaperとSnackbarContentで描く
export default function ConfirmAndNotice() {
  return (
    <Columns>
      <div>
        <Caption variant="caption">List</Caption>
        <List>
          {tasks.map((task) => (
            <ListItem key={task.id} divider secondaryAction={<Button>Delete</Button>}>
              <ListItemText primary={task.name} />
            </ListItem>
          ))}
        </List>
      </div>
      <Stack spacing={3}>
        <div>
          <Caption variant="caption">Dialog (open)</Caption>
          <Paper elevation={24}>
            <DialogTitle id="delete-task-title">Delete this task?</DialogTitle>
            <DialogContent>
              <DialogContentText id="delete-task-description">
                Review the pull request will be removed from Tasks.
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button>Cancel</Button>
              <Button>Delete</Button>
            </DialogActions>
          </Paper>
        </div>
        <div>
          <Caption variant="caption">Snackbar (open)</Caption>
          <SnackbarContent message="Task deleted" />
        </div>
      </Stack>
    </Columns>
  );
}
```
:::

## つまずきやすい点

- `onClose`で`open`を`false`にしないと、EscapeやBackdropを押しても閉じません。逆に`reason`を見ずに閉じると、Snackbarは画面のどこを押しても消えます
- 無効のButtonに直接Tooltipを付けると、hoverしても出ません。`span`で包みます
- 題にDialogTitle以外の要素を使うときは、その要素に`id`を付けます。付け忘れると、`aria-labelledby`が何も指さず、読み上げでダイアログの名前が出ません。DialogTitleは、Dialogの`aria-labelledby`の値を自分の`id`に使うので、`id`を書かなくても結び付きます

## 確かめ方

- キーボードだけで、開く、Escapeで閉じる、Tabでダイアログの外に出ないことを確かめます。Modalはフォーカスを中にとどめます。スクリーンリーダーでは、開いたときに題が読まれることを確かめます
- 通知が`autoHideDuration`の時間で消えること、画面のほかの場所を押しても消えないことを確かめます

## MUI公式のページ

- [Dialog](https://mui.com/material-ui/react-dialog/)
- [Drawer](https://mui.com/material-ui/react-drawer/)
- [Menu](https://mui.com/material-ui/react-menu/)
- [Popover](https://mui.com/material-ui/react-popover/)
- [Snackbar](https://mui.com/material-ui/react-snackbar/)
- [Alert](https://mui.com/material-ui/react-alert/)
- [Tooltip](https://mui.com/material-ui/react-tooltip/)
- [Modal](https://mui.com/material-ui/react-modal/)
- [z-index](https://mui.com/material-ui/customization/z-index/)
- [Dialog API](https://mui.com/material-ui/api/dialog/)
- [Menu API](https://mui.com/material-ui/api/menu/)
- [Snackbar API](https://mui.com/material-ui/api/snackbar/)

# 一覧と表を作る

## 何を扱うか

タスクのような項目を縦に並べる部品として、MUIにはListとTableがあります。この章では2つの使い分け、それぞれの部品の組み合わせ、並べ替えとページ送り、行が多いときの対処、読み込み中の表示を説明します。

## ListとTableの使い分け

| 部品 | 公式の説明 | 向いている場面 |
| --- | --- | --- |
| List | 文字や画像を縦に続けて並べる。項目は主な操作と補助の操作を持つ | 1件ずつ押して開く、選ぶ、横に操作のボタンを置く一覧 |
| Table | データの集まりを、見比べやすく並べる。ネイティブの`<table>`の要素にほぼそのまま対応する | 同じ項目（列）を行ごとに見比べ、列で並べ替える一覧 |

## Listの部品

- `List`: 項目を包む。既定で`<ul>`になる
- `ListItem`: 項目。既定で`<li>`になる。`secondaryAction`で行の末尾に操作を置ける
- `ListItemButton`: 項目の中に置く、押せる要素。`selected`で選んだ状態の見た目になり、`href`を渡すと`<a>`になる
- `ListItemIcon`、`ListItemAvatar`、`ListItemText`: 先頭のアイコン、アバター、文字。`ListItemText`は`primary`と`secondary`の2行を持てる。ほかに区切りの`Divider`と、入れ子の一覧の見出しの`ListSubheader`がある

押せる行は、`ListItem`に`disablePadding`を付けて余白を外し、中に`ListItemButton`を置きます。`secondaryAction`に置いたボタンは、行とは別の押す対象になります。行そのものをチェックボックスとして使うときは、公式の例のように`ListItemButton`に`role="checkbox"`と`aria-checked`を付けます。

次の例は行の区切りを`divider`で付けています。余白や背景などを行に足すときは、`.map()`の中にsxを書かず、`TaskRow`のような名前の付いたstyledの部品にします（「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「ループの中のsxは、名前の付いたstyledの部品にする」の章）。

```tsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';

type Task = { id: string; name: string; progress: number; done: boolean };
type Props = { tasks: Task[]; selectedId: string | null; onSelect: (id: string) => void };

export function TaskList({ tasks, selectedId, onSelect }: Props) {
  return (
    <List>
      {tasks.map((task) => (
        <ListItem key={task.id} disablePadding divider>
          <ListItemButton selected={task.id === selectedId} onClick={() => onSelect(task.id)}>
            <ListItemText primary={task.name} secondary={task.done ? 'Done' : `${task.progress}%`} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
}
```

![見本「SelectableList」の画面](/images/mui-complete-manual/book/tour-lists-tables/SelectableList.png =700x)

```tsx:SelectableList.tsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';

type Task = { id: string; name: string; progress: number; done: boolean };

const tasks: Task[] = [
  { id: '1', name: 'Write the release notes', progress: 40, done: false },
  { id: '2', name: 'Review the pull request', progress: 100, done: true },
  { id: '3', name: 'Fix the login bug', progress: 10, done: false },
];

// 章のTaskListに、2件めを選んだ状態（selectedId="2"）を渡して描いたもの
export default function SelectableList() {
  const selectedId = '2';
  return (
    <List sx={{ width: '100%', maxWidth: 420 }}>
      {tasks.map((task) => (
        <ListItem key={task.id} disablePadding divider>
          <ListItemButton selected={task.id === selectedId}>
            <ListItemText primary={task.name} secondary={task.done ? 'Done' : `${task.progress}%`} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
}
```

## Tableの部品

`TableContainer`（横にスクロールさせる外枠）、`Table`（`<table>`）、`TableHead`、`TableBody`、`TableFooter`、`TableRow`、`TableCell`を組み合わせます。`TableCell`は`TableHead`の中では`<th>`、`TableBody`の中では`<td>`になります。

- 並べ替え: 列の見出しの`TableCell`に`TableSortLabel`を置きます。`active`は並べ替えに使っている列で`true`にし、`direction`は`'asc'`か`'desc'`です（既定は`'asc'`）。`TableSortLabel`は見出しの見た目と押す操作を受け持つ部品で、データの並べ替えは自分で書きます
- ページ送り: `TablePagination`に`count`、`page`、`rowsPerPage`、`onPageChange`を渡します（どれも必須）。`rowsPerPageOptions`の既定は`[10, 25, 50, 100]`で、`{ value: -1, label: 'All' }`のように`-1`の値にラベルを付けて入れると、全件を出す選択肢になります。件数が分からないサーバー側のページ送りでは`count`に`-1`を渡します。公式の「Sorting & selecting」の例は、`TablePagination`を`Table`の外に置き、表を横にスクロールしてもページ送りが動かないようにしています
- 見出しを固定する: `Table`に`stickyHeader`を付けると、行をスクロールしても列の見出しが残ります
- 詰めて表示する: `Table`の`size`を`'small'`にします（既定は`'medium'`）
- 行の見出し: 行を見分ける名前のセルは`component="th"`と`scope="row"`にします。スクリーンリーダーが行と見出しを結び付けて読みます
- `Pagination`との違い: 公式は、無限読み込みを使わない一般の項目のページ送り（SEOが大事なブログなど）には`Pagination`、大量の表のデータには`TablePagination`を使うよう書いています。`Pagination`の`page`は1から、`TablePagination`の`page`は0から数えます

## 行が多いとき

公式は、仮想化（見えている行だけを描く）を性能の問題への対処として挙げています。Listにはreact-windowを使う例があり、合わないときはreact-virtuosoを検討するよう書かれています。Tableにはreact-virtuosoを使う例があります。どちらの例も200行を描き、それ以上も扱えると書かれています。

また公式は、Tableが`<table>`の要素に近い作りなので機能の多いデータの表を作るのは難しいとし、大量の表形式のデータにはMUI XのData Gridを案内しています。構造の自由さは減りますが、機能が多くなります。

## 読み込み中の表示

| 部品 | 公式の説明 | 使う場面 |
| --- | --- | --- |
| Skeleton | データが届く前に、内容の形を仮に描く | 一覧や表のように、出てくる形が決まっているとき |
| CircularProgress、LinearProgress | 処理が進んでいることを示す。長さが分かるときは`variant="determinate"`と`value`、分からないときは既定の不定の表示 | 保存や書き出しのような処理を待つとき |

Skeletonは`variant="text"`（既定）のとき文字の大きさから高さを決め、`children`を渡すとその大きさに合わせます。Progressには`aria-label`か`aria-labelledby`で名前を付ける必要があります。公式は、1秒を超える待ちから読み込みの表示を出すとよいと書いています。

![見本「Loading」の画面](/images/mui-complete-manual/book/tour-lists-tables/Loading.png =700x)

:::details Loading.tsx（コード、48行）
```tsx:Loading.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import CircularProgress from '@mui/material/CircularProgress';
import LinearProgress from '@mui/material/LinearProgress';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 2種類の表示を左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(3),
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

// 見本は動かないので、不定の表示も止まった1コマで描かれる
export default function Loading() {
  return (
    <Columns>
      <Stack spacing={1}>
        <Caption variant="caption">Skeleton</Caption>
        <Typography variant="h6">
          <Skeleton />
        </Typography>
        <Skeleton />
        <Skeleton />
        <Skeleton width="60%" />
      </Stack>
      <Stack spacing={2}>
        <Caption variant="caption">CircularProgress / LinearProgress</Caption>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <CircularProgress aria-label="Saving tasks" />
          <CircularProgress variant="determinate" value={60} aria-label="Export progress" />
        </Stack>
        <LinearProgress aria-label="Saving tasks" />
        <LinearProgress variant="determinate" value={60} aria-label="Export progress" />
      </Stack>
    </Columns>
  );
}
```
:::
