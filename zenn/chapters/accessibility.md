---
title: アクセシビリティ
---

## 何を扱うか

MUIの部品は、キーボードの操作やARIAのロールの多くを部品の側で用意しています。一方で、ラベルの結び付けや、アイコンだけのボタンの名前のように、使う側が指定しないと足りないものもあります。この章は、公式のページに書かれている範囲で、部品ごとに「MUIが用意していること」と「使う側が指定すること」を分けて示し、フォーカスの見た目と色のコントラストの決め方、確かめ方を説明します。

## 公式の適合の報告で分かること

公式のAccessibilityのページは、WCAG 2.2のレベルAとAAに対して、部品がどこまで満たしているかをVPATの形式でまとめた報告です。v9.6.0の時点で評価されているのは13の部品（Accordion、AccordionSummary、Avatar、Button、Checkbox、CircularProgress、LinearProgress、Radio、RadioGroup、Switch、TextField、ToggleButton、ToggleButtonGroup）です。報告には次の制限が書かれています。

- Select、Autocomplete、Dialog、Menu、Table、Tabs、Slider、Tooltip、Snackbar、Drawerはまだ評価されておらず、報告はこれらについて何も述べていません
- 読み上げの道具（支援技術）を使った試験はまだ行われていません
- 部品は既定のpropsと既定のテーマで、1つずつ評価されています。カスタマイズや組み合わせ方、周りのページで結果は変わります
- 外部の監査を受けていない自己評価です

報告は、基準ごとに誰が満たす責任を持つかを、部品、使い方どおりに使ったときの共同、使う側の3つで記録しています。公式は、MUIで作ったアプリが自動的にアクセシブルになるわけではなく、製品としてWCAGを満たす責任は作るチームにあると書いています。ブロックを飛ばす手段（2.4.1）やページの言語（3.1.1）のような、ページやアプリの単位の基準も使う側の責任です。

## 部品ごとの分担

次の表は、各部品のページのAccessibilityの節と、Dialogが参照するModalのページから作りました。

| 部品 | MUIが用意していること | 使う側が指定すること |
| --- | --- | --- |
| Dialog（Modal） | フォーカスを中身へ移し、閉じるまで中に留める。適切なARIAのロールを自動で付ける。背面の操作を止める | 題を指す`aria-labelledby`。説明があれば`aria-describedby`。確認を求める警告には`role="alertdialog"` |
| TextField | `id`を渡すと、ラベルと補足の文を入力欄に結び付ける | 一意の`id`。FormControlで組み立てるときは、ラベル（`FormLabel`か`InputLabel`）の`htmlFor`と、入力の`aria-describedby` |
| Tabs | タブの間のフォーカスとキーボードの操作。既定は矢印キーで移ってから選ぶ手動の方式 | Tabsの`aria-label`か`aria-labelledby`。各Tabと`role="tabpanel"`のパネルを`id`、`aria-controls`、`aria-labelledby`で結ぶ |
| Tooltip | 表示中は中身を子の要素に自動で結び付ける。既定では子のラベルになる。ポインタを中身へ動かしても閉じない | 子がすでに見える文字か`aria-label`を持つなら`describeChild`で説明として結ぶ。子はフォーカスでき、ポインタを当てられる要素にする |
| IconButton | `focusVisible`を有効にしたときのフォーカスの輪郭 | `aria-label`で名前を付ける（公式の例はすべて付けている） |
| Button | `focusVisible`を有効にしたときのフォーカスの輪郭。読み込み中の`loading`の状態 | `component`で`<div>`のような要素を描くときは`nativeButton={false}`を渡し、キーボードで操作できるようにする |

Tabsは、パネルに中身へのフォーカスできる要素が無いときに、パネルへ`tabIndex={0}`を付けるよう公式が勧めています。`@mui/lab`の`TabContext`、`TabList`、`TabPanel`を使うと、タブとパネルを結ぶ指定を自分で書かずに済みます。選んだタブを矢印キーの移動に合わせて切り替えたいときは、Tabsに`selectionFollowsFocus`を渡します。

Tooltipの中身は、省略された文字の代わりの全文として使わないよう公式が書いています。`disableInteractive`を渡すと、ポインタを中身へ動かしたときに閉じるようになり、WCAG 2.2の1.4.13（レベルAA）を満たさなくなります。無効のボタンにTooltipを付けるときは、`<span>`で包みます。

## 使う側の指定を入れた例

タスクを消す前に確かめるダイアログと、アイコンだけの削除のボタンです。

```tsx
import { useId, useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';

export function DeleteTaskButton({ taskName, onDelete }: { taskName: string; onDelete: () => void }) {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const descriptionId = useId();

  return (
    <>
      {/* アイコンだけのボタンは、aria-labelで名前を付ける。Tooltipは説明として結ぶ */}
      <Tooltip describeChild title="Delete this task">
        <IconButton aria-label={`Delete ${taskName}`} onClick={() => setOpen(true)}>
          <DeleteIcon />
        </IconButton>
      </Tooltip>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        role="alertdialog"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
      >
        <DialogTitle id={titleId}>Delete task?</DialogTitle>
        <DialogContent>
          <DialogContentText id={descriptionId}>{taskName} will be removed from Tasks.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button onClick={onDelete}>Delete</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
```

IconButtonに`aria-label`があるので、Tooltipは`describeChild`で説明として結びます。`aria-label`を付けずにTooltipだけで名前を与える書き方も公式は認めていますが、その場合は`describeChild`を付けません。付けると子の名前が無くなります。

## フォーカスの見た目を決める

v9.4から、テーマの`focusVisible`でキーボードのフォーカスの印をCSSで描けます。`focusVisible: true`にすると、ButtonBaseから派生するすべての部品が、キーボードでフォーカスされたときに`palette.primary.main`の色で、太さ2px、2px離れた実線の輪郭を描きます。公式の報告は、既定の状態のフォーカスの印がリップルや背景の淡い色で、コントラストが確かめられていないことを既知の課題に挙げ、この設定を回避策として示しています。この輪郭はリップルに頼らないので、`disableRipple`でも見えます。

```tsx
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  focusVisible: true,
  palette: {
    // 文字色を決めるしきい値を、WCAGの1.4.3が求める4.5:1に合わせる
    contrastThreshold: 4.5,
  },
});
```

{{demo tour-accessibility/FocusVisible}}

公式のページに書かれている調整は次のとおりです。

- `focusVisible`にCSSのオブジェクトを渡すと、既定の輪郭に混ぜて使います。`outlineColor`だけを渡せば、太さと離れ方は2pxのまま色だけが変わります
- `boxShadow`を足すと、輪郭の外側に2つめの層が付き、どの背景の上でも見える2色の輪郭になります。`boxShadow`は1層だけにします。カンマで区切った複数の層は使えません
- 輪郭をbox-shadowに置き換えるときは、`outline: 'none'`ではなく`outlineColor: 'transparent'`にします。強制カラーモードではbox-shadowが消えて輪郭がシステムの色で描かれるので、`outline: 'none'`にすると印が何も残りません
- Tab、MenuItem、ListItemButton、Select、Autocompleteなどは、はみ出しが切られないよう内側に印を描きます。v9.6から、これらの印は`insetOverrides`で変えられます
- 部品ごとに外側と内側を選び直すときは、スタイルの上書きで`theme.applyFocusVisible('outset')`か`theme.applyFocusVisible('inset')`を使います。分割代入した関数では動きません

`focusVisible`を有効にすると、Chip、MenuItem、ListItemButtonなどが持っていた半透明の背景によるフォーカスの見た目は外れ、テーマの印だけになります。テーマの値をどこに書くかは[テーマを作る](theme-basics.md)で扱っています。

## 色のコントラスト

パレットの`contrastText`は、`contrastThreshold`の値を使って、背景との差が大きくなるよう計算されます。既定値は3で、3:1の最小のコントラスト比を表します。公式は、WCAG 2.2の1.4.3が求める4.5:1を満たすには、上の例のように`contrastThreshold`を4.5にするよう書いています。ただし、この値は逆の効果を生むことがあるので、APCAの方式でコントラストが良くなったかを確かめるよう添えています。

公式の報告は、既定のパレットの一部の色が最小のコントラストに届かないことも既知の課題に挙げ、当たる色をパレットで上書きするよう書いています。Windowsのハイコントラストモード（強制カラー）では、v9.1.0からの`enhanceHighContrast`に作ったテーマを渡すと、`@media (forced-colors: active)`の上書きが当たる部品に加わります。パレットの組み方は[直書きの色はテーマの色にする](raw-color-token.md)にあります。

## つまずきやすい点

- `<IconButton><DeleteIcon /></IconButton>`と書くと、ボタンに名前がありません。`aria-label`を付けるか、`describeChild`の無いTooltipで包みます
- Tooltipは既定で子のラベルになります。公式は、子がすでに見える文字か`aria-label`を持つときは、`describeChild`を付けて説明として結ぶよう書いています
- `id`を渡さないTextFieldは、画面がハイドレートされるまでラベルが入力欄に結び付きません。サーバーで描く画面では`id`を渡します
- Dialogの中にDialogTitleを置くと、Dialogが作ったidで題とダイアログが結び付きます。Modalを直接使うときと、DialogTitle以外の要素を題にするときは結び付かないので、題に`id`を付け、それを指す`aria-labelledby`を自分で付けます
- 色の付いたToggleButtonは、選ばれた状態をほぼ色の違いだけで示します。公式はアイコンのような色以外の手がかりを足すよう書いています
- 読み込み中のButtonや、エラーになったTextFieldの状態の変化は読み上げられません。公式は自前の`aria-live`の領域を隣に置くよう書いています
- テーマを広げて`createTheme({ ...base, palette })`のように色だけを変えると、フォーカスの色は元のパレットのままです。同じ呼び出しで`focusVisible`も渡し直します

## 確かめ方

- マウスを使わず、Tabキーと矢印キーだけで画面を操作します。フォーカスの輪郭がどの部品でも見えるか、ダイアログを開くとフォーカスが中へ移り、閉じるまで外へ出ないかを見ます
- Tabsは、既定では矢印キーで移っただけでは選ばれず、`selectionFollowsFocus`を付けたときは移ると選ばれます。意図した動きになっているかを見ます
- ブラウザの開発者ツールでアクセシビリティのツリーを開き、IconButton、Dialog、Tabs、TextFieldに名前が付いているかを確かめます。公式の報告も、読み上げの道具の試験の代わりに、このツリーから評価しています
- 強制カラーモードで、フォーカスの印が消えていないかを見ます
- 部品のテストで役割と名前から要素を探すと、名前の付け忘れはテストが落ちて分かります。書き方は[日本語の表示とテスト](localization-and-testing.md)にあります

## MUI公式のページ

- [Accessibility conformance report](https://mui.com/material-ui/getting-started/accessibility/)
- [Focus visible](https://mui.com/material-ui/customization/focus-visible/)
- [Palette](https://mui.com/material-ui/customization/palette/)
- [Dialog](https://mui.com/material-ui/react-dialog/)
- [Modal](https://mui.com/material-ui/react-modal/)
- [Text Field](https://mui.com/material-ui/react-text-field/)
- [Tabs](https://mui.com/material-ui/react-tabs/)
- [Tooltip](https://mui.com/material-ui/react-tooltip/)
- [Button](https://mui.com/material-ui/react-button/)
