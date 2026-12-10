---
title: "早わかり：画面を作る（2/2）タスクを消す前の確認と、消したあとの通知"
---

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

```html-embed
<div class="mui-demo"><div class="x1"><div><code class="MuiTypography-root x2">List</code><ul class="x3"><li class="x4"><div class="x5"><span class="MuiTypography-root MuiListItemText-primary x6">Write the release notes</span></div><div class="x7"><span class="x0" role="button" style="text-align: center;">Delete</span></div></li><li class="x4"><div class="x5"><span class="MuiTypography-root MuiListItemText-primary x6">Review the pull request</span></div><div class="x7"><span class="x0" role="button" style="text-align: center;">Delete</span></div></li></ul></div><div class="x8"><div><code class="MuiTypography-root x2">Dialog (open)</code><div class="x9" style="--Paper-shadow: var(--mui-shadows-24); --Paper-overlay: var(--mui-overlays-24);"><h2 class="MuiTypography-root MuiDialogTitle-root xa" id="delete-task-title">Delete this task?</h2><div class="xb"><p class="MuiTypography-root xc" id="delete-task-description">Review the pull request will be removed from Tasks.</p></div><div class="xd"><span class="x0" role="button" style="text-align: center;">Cancel</span><span class="x0" role="button" style="text-align: center;">Delete</span></div></div></div><div><code class="MuiTypography-root x2">Snackbar (open)</code><div class="xe" role="alert" style="--Paper-shadow: var(--mui-shadows-6); --Paper-overlay: var(--mui-overlays-6);"><div class="xf">Task deleted</div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-24:0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-SnackbarContent-bg:rgb(50,50,50);--mui-palette-SnackbarContent-color:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-SnackbarContent-bg:rgb(250,250,250);--mui-palette-SnackbarContent-color:rgba(0,0,0,0.87);--mui-overlays-6:linear-gradient(rgba(255 255 255 / 0.108),rgba(255 255 255 / 0.108));--mui-overlays-24:linear-gradient(rgba(255 255 255 / 0.165),rgba(255 255 255 / 0.165));color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{width:100%;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:calc(3 * var(--mui-spacing));padding:var(--mui-spacing)}.x6,.x2,.xc,.xa{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x6,.x2,.xc{font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x2{display:block;margin-bottom:var(--mui-spacing);font-family:monospace;font-size:12px;color:var(--mui-palette-text-secondary)}.xc{color:var(--mui-palette-text-secondary)}.xa{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;padding:16px 24px;flex:0 0 auto}.x3{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.x4,.x8,.xd{display:flex}.x4{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px;padding-right:48px;border-bottom:1px solid var(--mui-palette-divider);background-clip:padding-box}.x8{flex-direction:column}.xd{align-items:center;padding:8px;justify-content:flex-end;flex:0 0 auto}.x5,.xb{flex:1 1 auto}.x5{min-width:0;margin-top:4px;margin-bottom:4px}.xb{-webkit-overflow-scrolling:touch;overflow-y:auto;padding:20px 24px}.x7{position:absolute;right:16px;top:50%;transform:translateY(-50%)}.x9,.xe{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay)}.xe{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-SnackbarContent-color);background-color:var(--mui-palette-SnackbarContent-bg);display:flex;align-items:center;flex-wrap:wrap;padding:6px 16px;flex-grow:1}.xf{padding:8px 0}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiTypography-root:where(.x5 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x5 .MuiListItemText-secondary){display:block}.x8>:not(style):not(style){margin:0}.x8>:not(style)~:not(style){margin-top:calc(3 * var(--mui-spacing))}.MuiDialogTitle-root+.xb{padding-top:0}.xd>:not(style)~:not(style){margin-left:8px}@media (min-width:600px){.xe{flex-grow:initial;min-width:288px}}</style>
```

```tsx:ConfirmAndNotice.tsx
import Box from '@mui/material/Box';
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
import type { ReactNode } from 'react';

const tasks = [
  { id: '1', name: 'Write the release notes' },
  { id: '2', name: 'Review the pull request' },
];

function Label({ children }: { children: ReactNode }) {
  return (
    <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
      {children}
    </Typography>
  );
}

// DialogとSnackbarは別の場所へ描くので見本に出ない。開いたときの中身を、同じ影の段のPaperとSnackbarContentで描く
export default function ConfirmAndNotice() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 3, p: 1 }}>
      <Box>
        <Label>List</Label>
        <List>
          {tasks.map((task) => (
            <ListItem key={task.id} divider secondaryAction={<Button>Delete</Button>}>
              <ListItemText primary={task.name} />
            </ListItem>
          ))}
        </List>
      </Box>
      <Stack spacing={3}>
        <Box>
          <Label>Dialog (open)</Label>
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
        </Box>
        <Box>
          <Label>Snackbar (open)</Label>
          <SnackbarContent message="Task deleted" />
        </Box>
      </Stack>
    </Box>
  );
}
```

## つまずきやすい点

- `onClose`で`open`を`false`にしないと、EscapeやBackdropを押しても閉じません。逆に`reason`を見ずに閉じると、Snackbarは画面のどこを押しても消えます
- 無効のButtonに直接Tooltipを付けると、hoverしても出ません。`span`で包みます
- 題の要素に`id`を付け忘れると、`aria-labelledby`が何も指さず、読み上げでダイアログの名前が出ません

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

押せる行は、`ListItem`に`disablePadding`を付けて余白を外し、中に`ListItemButton`を置きます。`secondaryAction`に置いたボタンは、行とは別の押す対象になります。行そのものをチェックボックスとして使うときは、公式の例のように`ListItemButton`に`role="checkbox"`と`aria-checked`を付けます。次の例は行の区切りを`divider`で付けています。余白や背景などを行に足すときは、`.map()`の中にsxを書かず、`TaskRow`のような名前の付いたstyledの部品にします（「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「ループの中のsxは、名前の付いたstyledの部品にする」の章）。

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

```html-embed
<div class="mui-demo"><ul class="x0"><li class="x1"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Write the release notes</span><p class="MuiTypography-root MuiListItemText-secondary x5">40%</p></div></div></li><li class="x1"><div class="Mui-selected x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Review the pull request</span><p class="MuiTypography-root MuiListItemText-secondary x5">Done</p></div></div></li><li class="x1"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Fix the login bug</span><p class="MuiTypography-root MuiListItemText-secondary x5">10%</p></div></div></li></ul></div><style>:root,[data-theme="light"]{--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-selectedOpacity:0.08;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-selectedOpacity:0.16;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;width:100%;max-width:420px}.x1{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;border-bottom:1px solid var(--mui-palette-divider);background-clip:padding-box}.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.x3{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin-top:6px;margin-bottom:6px}.x4,.x5{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x4{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x5{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.MuiTypography-root:where(.x3 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x3 .MuiListItemText-secondary){display:block}</style>
```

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

公式は、仮想化（見えている行だけを描く）を性能の問題への対処として挙げています。Listにはreact-windowを使う例があり、合わないときはreact-virtuosoを検討するよう書かれています。Tableにはreact-virtuosoを使う例があります。どちらの例も200行を描き、それ以上も扱えると書かれています。また公式は、Tableが`<table>`の要素に近い作りなので機能の多いデータの表を作るのは難しいとし、大量の表形式のデータにはMUI XのData Gridを案内しています。構造の自由さは減りますが、機能が多くなります。

## 読み込み中の表示

| 部品 | 公式の説明 | 使う場面 |
| --- | --- | --- |
| Skeleton | データが届く前に、内容の形を仮に描く | 一覧や表のように、出てくる形が決まっているとき |
| CircularProgress、LinearProgress | 処理が進んでいることを示す。長さが分かるときは`variant="determinate"`と`value`、分からないときは既定の不定の表示 | 保存や書き出しのような処理を待つとき |

Skeletonは`variant="text"`（既定）のとき文字の大きさから高さを決め、`children`を渡すとその大きさに合わせます。Progressには`aria-label`か`aria-labelledby`で名前を付ける必要があります。公式は、1秒を超える待ちから読み込みの表示を出すとよいと書いています。

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><code class="x3">Skeleton</code><h6 class="x4"><span class="x5"></span></h6><span class="x5"></span><span class="x5"></span><span class="x5" style="width: 60%;"></span></div><div class="x6"><code class="x3">CircularProgress / LinearProgress</code><div class="x7"><span class="x8" role="progressbar" aria-label="Saving tasks" style="width: 40px; height: 40px;"><svg class="x9" viewBox="22 22 44 44"><circle class="xa" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span><span class="xb" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" aria-label="Export progress" style="width: 40px; height: 40px; transform: rotate(-90deg);"><svg class="x9" viewBox="22 22 44 44"><circle class="xc" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6" style="stroke-dasharray: 126.92; stroke-dashoffset: 50.768px;"></circle></svg></span></div><span class="xd" role="progressbar" aria-label="Saving tasks"><span class="xe"></span><span class="x0"></span></span><span class="xd" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" aria-label="Export progress"><span class="xf" style="transform: translateX(-40%);"></span></span></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-primaryChannel:0 0 0;--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167,202,237);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,0 0 0) / 0.11);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-primaryChannel:255 255 255;--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72,101,124);--mui-palette-Skeleton-bg:rgba(var(--mui-palette-text-primaryChannel,255 255 255) / 0.13);color-scheme:dark}.x0{--LinearProgressBar2-barColor:var(--mui-palette-primary-main);position:absolute;left:0px;bottom:0px;top:0px;transform-origin:left center;background-color:var(--LinearProgressBar2-barColor,currentColor);width:auto;animation:2.1s cubic-bezier(0.165,0.84,0.44,1) 1.15s infinite normal none running animation-19gglwu}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.xf,.xe{width:100%}.x1{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(3 * var(--mui-spacing))}.xf,.xe{position:absolute;left:0;bottom:0;top:0;transform-origin:left;background-color:var(--mui-palette-primary-main)}.xe{width:auto;animation:animation-ozg7p2 2.1s cubic-bezier(0.65,0.815,0.735,0.395) infinite}.x2,.x6,.x7{display:flex}.x2,.x6{flex-direction:column}.x7{flex-direction:row;align-items:center}.x3,.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x3{font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:12px;color:var(--mui-palette-text-secondary)}.x4{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.x9,.x5{display:block}.x5{background-color:var(--mui-palette-Skeleton-bg);height:1.2em;margin-top:0;margin-bottom:0;height:auto;transform-origin:0 55%;transform:scale(1,0.60);border-radius:4px/6.7px;animation:animation-c7515d 2s ease-in-out 0.5s infinite}.x8,.xb{display:inline-block}.x8{animation:animation-61bdi0 1.4s linear infinite;color:var(--mui-palette-primary-main)}.xb{color:var(--mui-palette-primary-main)}.xc,.xa{stroke:currentColor}.xa{stroke-dasharray:80px,200px;stroke-dashoffset:0;animation:animation-1o38n3e 1.4s ease-in-out infinite}.xd{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:var(--mui-spacing)}.x5:empty:before{content:"\00a0"}.x6>:not(style):not(style){margin:0}.x6>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}@keyframes animation-c7515d{0%{opacity:1}50%{opacity:0.4}100%{opacity:1}}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}@keyframes animation-ozg7p2{0%{left:-35%;right:100%}60%{left:100%;right:-90%}100%{left:100%;right:-90%}}@keyframes animation-19gglwu{0%{left:-200%;right:100%}60%{left:107%;right:-8%}100%{left:107%;right:-8%}}</style>
```

```tsx:Loading.tsx
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import LinearProgress from '@mui/material/LinearProgress';
import Skeleton from '@mui/material/Skeleton';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

// 見本は動かないので、不定の表示も止まった1コマで描かれる
export default function Loading() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 3 }}>
      <Stack spacing={1}>
        <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
          Skeleton
        </Typography>
        <Typography variant="h6">
          <Skeleton />
        </Typography>
        <Skeleton />
        <Skeleton />
        <Skeleton width="60%" />
      </Stack>
      <Stack spacing={2}>
        <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
          CircularProgress / LinearProgress
        </Typography>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <CircularProgress aria-label="Saving tasks" />
          <CircularProgress variant="determinate" value={60} aria-label="Export progress" />
        </Stack>
        <LinearProgress aria-label="Saving tasks" />
        <LinearProgress variant="determinate" value={60} aria-label="Export progress" />
      </Stack>
    </Box>
  );
}
```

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

```html-embed
<div class="mui-demo"><div style="width: 100%;"><div class="x2"><table class="x3"><thead class="x4"><tr class="x5"><th class="x6" scope="col"><span class="Mui-active x7" tabindex="0" role="button">Task<svg class="MuiTableSortLabel-icon x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"></path></svg></span></th><th class="x6" scope="col"><span class="x7" tabindex="0" role="button">Progress<svg class="MuiTableSortLabel-icon x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z"></path></svg></span></th><th class="x6" scope="col">Status</th></tr></thead><tbody class="x9"><tr class="x5"><th class="xa" scope="row">Fix the login bug</th><td class="xa">10%</td><td class="xa">In progress</td></tr><tr class="x5"><th class="xa" scope="row">Review the pull request</th><td class="xa">100%</td><td class="xa">Done</td></tr><tr class="x5"><th class="xa" scope="row">Update the onboarding guide</th><td class="xa">75%</td><td class="xa">In progress</td></tr><tr class="x5"><th class="xa" scope="row">Write the release notes</th><td class="xa">40%</td><td class="xa">In progress</td></tr></tbody></table></div><div class="xb"><div class="xc"><div class="xd"></div><p id="_r_2_" class="xe">Rows per page:</p><div class="MuiInputBase-root MuiTablePagination-select xf"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="_r_2_" id="_r_1_" class="MuiSelect-select MuiTablePagination-select x0">10</div><svg class="xg" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></div><p class="xe">1–4 of 4</p><div class="MuiTablePagination-actions"><span class="Mui-disabled Mui-disabled x1" aria-label="Go to previous page" data-mui-pagination-action="previous" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 16.09l-4.58-4.59 4.58-4.59L14 5.5l-6 6 6 6z"></path></svg></span><span class="Mui-disabled Mui-disabled x1" aria-label="Go to next page" data-mui-pagination-action="next" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xh" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.59 16.34l4.58-4.59-4.58-4.59L10 5.75l6 6-6 6z"></path></svg></span></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-TableCell-border:rgba(224,224,224,1);--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-TableCell-border:rgba(81,81,81,1);--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:24px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.x1,.x7{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent}.x1{border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:inherit}.x7{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:inline-flex;justify-content:flex-start;flex-direction:inherit;align-items:center}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:100%;overflow-x:auto;max-height:440px}.x3{display:table;width:100%;border-collapse:collapse;border-spacing:0;border-collapse:separate}.x4{display:table-header-group}.x5{color:inherit;display:table-row;vertical-align:middle}.x6,.xa,.xe,.xf{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x6,.xa,.xe{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x6,.xa{display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary)}.x6{line-height:1.5rem;font-weight:500;padding:6px 16px;position:sticky;top:0;z-index:2;background-color:var(--mui-palette-background-default)}.xa{padding:6px 16px}.xe{flex-shrink:0}.xf{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;color:inherit;font-size:inherit;flex-shrink:0;margin-right:32px;margin-left:8px}.xh,.x8,.xg{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x8{font-size:18px;margin-right:4px;margin-left:4px;opacity:0;transform:rotate(180deg)}.xg{position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active)}.x9{display:table-row-group}.xb{overflow:auto;color:var(--mui-palette-text-primary);font-size:0.875rem}.xc{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px;min-height:52px;padding-right:2px}.xd{flex:1 1 100%}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3 caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}.x7.Mui-active{color:var(--mui-palette-text-primary)}.x7.Mui-active .MuiTableSortLabel-icon{opacity:1;color:var(--mui-palette-text-secondary)}.xb:last-child{padding:0}@media (min-width:600px){.xc{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.xc{min-height:48px}}}@media (min-width:600px){.xc{min-height:64px}}@media (min-width:0px) and (orientation: landscape){.xc{min-height:52px}}@media (min-width:600px){.xc{min-height:52px;padding-right:2px}}.xc .MuiTablePagination-actions{flex-shrink:0;margin-left:20px}.xf.Mui-disabled{color:var(--mui-palette-text-disabled)}.xf .MuiTablePagination-select{padding-left:8px;padding-right:24px;text-align:right;text-align-last:right}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x0.x0.x0{padding-right:calc(var(--_caret,24px) + var(--_endAdornment,0px));min-width:16px}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}.x0.Mui-disabled{opacity:1;-webkit-text-fill-color:var(--mui-palette-text-disabled)}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xg.Mui-disabled{color:var(--mui-palette-action-disabled)}.x1.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}</style>
```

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
