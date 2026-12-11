---
title: ダイアログ・メニュー・通知を出す
---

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
- `fullScreen`: 画面いっぱいに出します（既定は`false`）。公式は`useMediaQuery(theme.breakpoints.down('md'))`の結果を渡し、狭い画面だけ全画面にする例を載せています。幅の分け方は[画面の幅で見た目を変える](responsive.md)にあります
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

開閉の状態と消す対象のタスクを分けて持ち、閉じる動きの間も題の下の文が空にならないようにします。通知は一覧の側に置き、消した行と一緒にアンマウントされないようにします。一覧の部品の組み合わせは[一覧と表を作る](lists-tables.md)で扱います。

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

{{demo tour-overlays/ConfirmAndNotice}}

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
