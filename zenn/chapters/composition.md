---
title: 部品を組み合わせる
---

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

TypeScriptで、自分の部品のpropsに`component`を含めたいときは、`TypographyProps<'a', { component: 'a' }>`のように、propsの型に型引数を渡します。型引数を渡さないと`component`がpropsに現れません。こう書くと、`<a>`の属性とTypographyのpropsの両方を受け取れます。テーマの型を広げる方法は[テーマの型を広げる](theme-typescript.md)にあります。

`component`に渡せるのは、`ref`を受け取れる部品です。公式が挙げているのは、MUIの部品、クラスの部品、`div`や`button`のようなDOMの要素、`React.forwardRef`・`React.lazy`・`React.memo`で作った部品です。これ以外の関数の部品を渡すと、Reactが「Function components cannot be given refs」という警告を出します。

## slotsとslotPropsで内側の要素を替える

部品の作りは、slotと呼ぶ場所に何が入るかで決まります。どの部品にもrootのslotがあり、Autocompleteのように複雑な部品には、listbox、popper、clearIndicatorのような内側のslotもあります。どの部品にどのslotがあるかは、各部品のAPIのページの「Slots」に載っています。

- `component`はrootのslotを替えます
- `slots`は内側のslotとrootを替えます
- `slotProps`は各slotにpropsを渡します

{{demo tour-composition/SlotMap}}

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

`renderInput`のTextFieldに渡した`label`は、[フォームを作る](forms.md)のテーマを入れたアプリでは、入力欄の上に出ます。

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
