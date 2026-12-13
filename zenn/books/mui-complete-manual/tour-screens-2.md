---
title: "早わかり：画面を作る（2/2）つまずきやすい点"
---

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

## タスクの表の例

並べ替え、ページ送り、見出しの固定、読み込み中のSkeletonを1つにまとめた例です。`TableContainer`の`maxHeight`は、見出しを固定するためにスクロールの範囲を決める1か所だけの指定なので、sxのままにしています（「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「1か所だけの調整はsxのまま残す」の章）。

```tsx
import { useState, type ChangeEvent } from 'react';
import Skeleton from '@mui/material/Skeleton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';

type Task = { id: string; name: string; progress: number; done: boolean };
type SortKey = 'name' | 'progress';
const COLUMNS: { key: SortKey; label: string }[] = [{ key: 'name', label: 'Task' }, { key: 'progress', label: 'Progress' }];

export function TaskTable({ tasks, loading }: { tasks: Task[]; loading: boolean }) {
  const [orderBy, setOrderBy] = useState<SortKey>('name');
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const sortBy = (key: SortKey) => {
    setOrder(orderBy === key && order === 'asc' ? 'desc' : 'asc');
    setOrderBy(key);
  };
  const changeRowsPerPage = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };
  const sign = order === 'asc' ? 1 : -1;
  const visible = [...tasks]
    .sort((a, b) => sign * (orderBy === 'name' ? a.name.localeCompare(b.name) : a.progress - b.progress))
    .slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  return (
    <>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              {COLUMNS.map((column) => (
                <TableCell key={column.key}>
                  <TableSortLabel active={orderBy === column.key} direction={orderBy === column.key ? order : 'asc'} onClick={() => sortBy(column.key)}>
                    {column.label}
                  </TableSortLabel>
                </TableCell>
              ))}
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading
              ? [0, 1, 2].map((i) => <TableRow key={i}><TableCell colSpan={3}><Skeleton /></TableCell></TableRow>)
              : visible.map((task) => (
                  <TableRow key={task.id}>
                    <TableCell component="th" scope="row">{task.name}</TableCell>
                    <TableCell>{task.progress}%</TableCell>
                    <TableCell>{task.done ? 'Done' : 'In progress'}</TableCell>
                  </TableRow>
                ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination component="div" count={tasks.length} page={page} rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[10, 25]} onPageChange={(_event, next) => setPage(next)} onRowsPerPageChange={changeRowsPerPage} />
    </>
  );
}
```

![見本「TaskTable」の画面](/images/mui-complete-manual/book/tour-lists-tables/TaskTable.png =700x)

:::details TaskTable.tsx（コード、72行）
```tsx:TaskTable.tsx
import { useState, type ChangeEvent } from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TablePagination from '@mui/material/TablePagination';
import TableRow from '@mui/material/TableRow';
import TableSortLabel from '@mui/material/TableSortLabel';

type Task = { id: string; name: string; progress: number; done: boolean };
type SortKey = 'name' | 'progress';
const COLUMNS: { key: SortKey; label: string }[] = [{ key: 'name', label: 'Task' }, { key: 'progress', label: 'Progress' }];

const tasks: Task[] = [
  { id: '1', name: 'Write the release notes', progress: 40, done: false },
  { id: '2', name: 'Review the pull request', progress: 100, done: true },
  { id: '3', name: 'Fix the login bug', progress: 10, done: false },
  { id: '4', name: 'Update the onboarding guide', progress: 75, done: false },
];

// 章のTaskTableを、読み込みが済んだ状態（loading=false）で描いたもの
export default function TaskTable() {
  const [orderBy, setOrderBy] = useState<SortKey>('name');
  const [order, setOrder] = useState<'asc' | 'desc'>('asc');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const sortBy = (key: SortKey) => {
    setOrder(orderBy === key && order === 'asc' ? 'desc' : 'asc');
    setOrderBy(key);
  };
  const changeRowsPerPage = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setRowsPerPage(Number(event.target.value));
    setPage(0);
  };
  const sign = order === 'asc' ? 1 : -1;
  const visible = [...tasks]
    .sort((a, b) => sign * (orderBy === 'name' ? a.name.localeCompare(b.name) : a.progress - b.progress))
    .slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  return (
    <div style={{ width: '100%' }}>
      <TableContainer sx={{ maxHeight: 440 }}>
        <Table stickyHeader size="small">
          <TableHead>
            <TableRow>
              {COLUMNS.map((column) => (
                <TableCell key={column.key}>
                  <TableSortLabel active={orderBy === column.key} direction={orderBy === column.key ? order : 'asc'} onClick={() => sortBy(column.key)}>
                    {column.label}
                  </TableSortLabel>
                </TableCell>
              ))}
              <TableCell>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {visible.map((task) => (
              <TableRow key={task.id}>
                <TableCell component="th" scope="row">{task.name}</TableCell>
                <TableCell>{task.progress}%</TableCell>
                <TableCell>{task.done ? 'Done' : 'In progress'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination component="div" count={tasks.length} page={page} rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[10, 25]} onPageChange={(_event, next) => setPage(next)} onRowsPerPageChange={changeRowsPerPage} />
    </div>
  );
}
```
:::

## つまずきやすい点

- `Pagination`と同じつもりで`TablePagination`の`page`を1から数えると、表示が1ページずれます。`TablePagination`は0から数えます
- `TableSortLabel`を置いただけでは行の順は変わりません。`active`と`direction`に合わせて、データを自分で並べ替えます
- 押せる行を作るときは、`ListItem`の中に`ListItemButton`を置きます。`selected`や`href`は`ListItemButton`のpropsです
- 行の見た目を`.map()`の中のsxで書くと、件数ぶん同じ指定が並びます。名前の付いたstyledの部品にします

## 確かめ方

- キーボードだけで、行を選ぶ、列の見出しで並べ替える、ページを送ることを確かめます。スクリーンリーダーで、行の見出しのセルと列の見出しが読まれることを確かめます

## MUI公式のページ

- [Lists](https://mui.com/material-ui/react-list/)
- [Table](https://mui.com/material-ui/react-table/)
- [Pagination](https://mui.com/material-ui/react-pagination/)
- [Skeleton](https://mui.com/material-ui/react-skeleton/)
- [Progress](https://mui.com/material-ui/react-progress/)
- [ListItem API](https://mui.com/material-ui/api/list-item/)
- [ListItemButton API](https://mui.com/material-ui/api/list-item-button/)
- [ListItemText API](https://mui.com/material-ui/api/list-item-text/)
- [Table API](https://mui.com/material-ui/api/table/)
- [TableSortLabel API](https://mui.com/material-ui/api/table-sort-label/)
- [TablePagination API](https://mui.com/material-ui/api/table-pagination/)
