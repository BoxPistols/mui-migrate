---
title: "Snackbar（スナックバー）"
original: "Snackbar"
---

# スナックバー（Snackbar）

<p class="description">スナックバー（トーストとも呼ばれます）は、行われた処理やこれから行われる処理を短く知らせるのに使います。</p>

:::annot
このページの要点
- Snackbarは画面の上に一時的に浮かぶ通知で、位置は`anchorOrigin`で決めます
- `autoHideDuration`で、決まった時間のあとに`onClose`を呼ばせて閉じられます
- 深刻さを伝えたいときは、Snackbarの中にAlertを置きます
- 利用者がEscapeキーで閉じられるようにします
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## はじめに（Introduction）

Snackbarコンポーネントは、一時的に現れてUIの上に浮かび、アプリの処理についての（重大ではない）知らせを利用者に伝えます。次のデモはGoogle Keepを参考にしたもので、文の要素と2つのアクションを持つ基本のSnackbarを示します。

{{"demo": "SimpleSnackbar.js"}}

### 使い分け（Usage）

Snackbarは位置が固定され、z-indexが高いので、文書の流れから外れて表示されます。この点が[Alert](/material-ui/react-alert/)と違います。Alertは通常、文書の流れの一部です。ただし、[Snackbarの子として使う](#use-with-alerts)場合は除きます。

Snackbarは[Dialog](/material-ui/react-dialog/)とも違います。Snackbarは、重大な情報を伝えたり、利用者がアプリのほかの部分を操作するのを妨げたりするためのものではありません。一方、Dialogは、閉じるのに利用者の入力が要ります。

## 基本（Basics）

### インポート（Import）

```jsx
import Snackbar from '@mui/material/Snackbar';
```

### 位置（Position）

画面の中でのSnackbarの位置は、`anchorOrigin`のpropで決めます。

{{"demo": "PositionedSnackbar.js"}}

### 内容（Content）

```jsx
import SnackbarContent from '@mui/material/SnackbarContent';
```

Snackbarに文とアクションを足すには、Snackbar Contentコンポーネントを使います。

{{"demo": "LongTextSnackbar.js"}}

### 自動で閉じる（Automatic dismiss）

`autoHideDuration`のpropを使うと、決まった時間（ミリ秒）のあとに、Snackbarの`onClose`の関数が自動で呼ばれます。

表示された情報を利用者が読み取れるだけの[十分な時間を取って](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)ください。

{{"demo": "AutohideSnackbar.js"}}

### トランジション（Transitions）

`slots.transition`と`slotProps.transition`を使うと、Snackbarのトランジションを、[Grow](/material-ui/transitions/#grow)（既定）から[Slide](/material-ui/transitions/#slide)などのほかのものに変えられます。

{{"demo": "TransitionsSnackbar.js"}}

## カスタマイズ（Customization）

### 外側のクリックの既定の動きを止める（Preventing default click away event）

既定のonClickAwayの動きを止めたい場合は、イベントの`defaultMuiPrevented`のプロパティを`true`にします。

```jsx
<Snackbar
  slotProps={{
    clickAwayListener: {
      onClickAway: (event) => {
        // Prevent's default 'onClickAway' behavior.
        event.defaultMuiPrevented = true;
      },
    },
  }}
/>
```

### Alertと組み合わせる（Use with Alerts）

ある程度の深刻さを伝えるメッセージには、Snackbarの中でAlertを使います。

{{"demo": "CustomizedSnackbars.js"}}

### フローティングアクションボタンと組み合わせる（Use with Floating Action Buttons）

モバイルで[フローティングアクションボタン](/material-ui/react-floating-action-button/)を使っている場合、Material Designは、次のデモのように、スナックバーをそのすぐ上に置くことを勧めています。

{{"demo": "FabIntegrationSnackbar.js", "iframe": true, "maxWidth": 400}}

## よくある例（Common examples）

### Dialogと組み合わせる（Use with Dialogs）

[Dialog](/material-ui/react-dialog/)の中でSnackbarが開いているときは、Dialogの`onClose`のコールバックで`escapeKeyDown`の理由を扱い、先にSnackbarを閉じます。Snackbarが閉じたあと、次に<kbd class="key">Escape</kbd>を押すとDialogが閉じます。

{{"demo": "DialogSnackbar.js"}}

### 続けて出すSnackbar（Consecutive Snackbars）

このデモは、続けて出るアニメーションを使い、複数のSnackbarを積み重ねずに表示する方法を示します。

{{"demo": "ConsecutiveSnackbars.js"}}

## 補助のコンポーネント（Supplementary components）

### notistack

![stars](https://img.shields.io/github/stars/iamhosseindhv/notistack.svg?style=social&label=Star)
![npm downloads](https://img.shields.io/npm/dm/notistack.svg)

[notistack](https://github.com/iamhosseindhv/notistack)は命令的なAPIを持ち、開いた状態と閉じた状態を扱わなくても、複数のSnackbarを縦に積み重ねられます。Material Designのガイドラインでは勧められていませんが、よく使われる形です。

{{"demo": "IntegrationNotistack.js", "defaultCodeOpen": false}}

:::warning
notistackを使うと、Snackbarを[<kbd class="key">Escape</kbd>を押して閉じる](#accessibility)ことができなくなる点に注意してください。
:::

## アクセシビリティ（Accessibility）

利用者は、<kbd class="key">Escape</kbd>を押してSnackbarを閉じられるようにすべきです。同時に複数のSnackbarが表示されていて、<kbd class="key">Escape</kbd>でいま開いている中で最も古いものだけを閉じたい場合は、`onClose`のpropの中で`event.preventDefault`を呼びます。

```jsx
export default function MyComponent() {
  const [open, setOpen] = React.useState(true);

  return (
    <React.Fragment>
      <Snackbar
        open={open}
        onClose={(event, reason) => {
          // `reason === 'escapeKeyDown'` if `Escape` was pressed
          setOpen(false);
          // call `event.preventDefault` to only close one Snackbar at a time.
        }}
      />
      <Snackbar open={open} onClose={() => setOpen(false)} />
    </React.Fragment>
  );
}
```

## 構造（Anatomy）

Snackbarコンポーネントは、ルートの`<div>`でできていて、その中にSnackbar Contentや、ほかの任意の部品（ボタンや装飾など）の要素を入れます。

```html
<div role="presentation" class="MuiSnackbar-root">
  <div class="MuiPaper-root MuiSnackbarContent-root" role="alert">
    <div class="MuiSnackbarContent-message">
      <!-- Snackbar content goes here -->
    </div>
  </div>
</div>
```
