---
title: "Dialog（ダイアログ）"
original: "Dialog"
---

# ダイアログ（Dialog）

<p class="description">ダイアログは、利用者にタスクについて知らせます。重要な情報を含んだり、判断を求めたり、複数のタスクを伴ったりすることがあります。</p>

Dialogは、アプリの内容の手前に表示される[モーダル](/material-ui/react-modal/)ウィンドウの一種で、重要な情報を示したり、判断を求めたりします。ダイアログは、表示されている間はアプリのすべての機能を使えなくし、確定されるか、閉じられるか、必要な操作が行われるまで画面に残ります。

ダイアログは意図して利用者の作業を中断させるものなので、使う回数は控えめにしてください。

:::annot
このページの要点
- ダイアログは`Dialog`・`DialogTitle`・`DialogContent`・`DialogContentText`・`DialogActions`を組み合わせて作ります
- 警告のダイアログには`role="alertdialog"`を付けます
- 大きさは`maxWidth`と`fullWidth`、全画面は`fullScreen`、スクロールの仕方は`scroll`で決めます
- トランジションは`slots.transition`と`slotProps.transition`で差し替えます
- 性能、制約、アクセシビリティは、Modalのページの説明に従います
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## はじめに（Introduction）

ダイアログは、関連するコンポーネントの集まりで作られています。

- Dialog：モーダルをレンダーする親のコンポーネント。
- Dialog Title：Dialogの題に使うラッパー。
- Dialog Actions：DialogのButtonを置くための、任意で使うコンテナー。
- Dialog Content：Dialogの内容を表示するための、任意で使うコンテナー。
- Dialog Content Text：`<DialogContent />`の中の文章のためのラッパー。
- Slide：Dialogを画面の端から滑り込ませるのに使う、任意で使う[トランジション](/material-ui/transitions/#slide)。

{{"demo": "SimpleDialogDemo.js"}}

## 基本（Basics）

```jsx
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
```

## 警告（Alerts）

警告は、利用者にある状況を知らせ、確認を求める、緊急の中断です。

警告のダイアログを作るには、`role="alertdialog"`を使います。これにより、支援技術にDialogの正しい目的が伝わります。

ほとんどの警告には題は要りません。警告は、判断の内容を1〜2文でまとめます。まとめ方は次のどちらかです。

- 質問をする（たとえば「この会話を削除しますか？」）
- 操作のボタンに関係する文を示す

題のある警告は、接続が失われるおそれがある場合のような、危険の大きい状況だけに使ってください。利用者は、題とボタンの文字だけで選択肢を理解できる必要があります。

題が必要な場合は、次のようにします。

- 「USBストレージを消去しますか？」のような、はっきりした質問か文を使い、内容の範囲で説明を添えます。
- 「警告！」や「よろしいですか？」のような、謝罪、あいまいな表現、質問は避けます。

{{"demo": "AlertDialog.js"}}

## トランジション（Transitions）

`slots.transition`と`slotProps.transition`のpropsで、既定のトランジションを差し替えられます。次の例では`Slide`を使います。

{{"demo": "AlertDialogSlide.js"}}

## フォームのダイアログ（Form dialogs）

フォームのダイアログを使うと、利用者はダイアログの中でフォームの欄に入力できます。たとえば、サイトが購読してくれそうな人にメールアドレスの入力を求める場合、その人はメールアドレスの欄に入力して「Submit」をタッチできます。

{{"demo": "FormDialog.js"}}

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)を見てください。

このダイアログには、使いやすくするために閉じるボタンを足しています。

{{"demo": "CustomizedDialogs.js"}}

## 全画面のダイアログ（Full-screen dialogs）

{{"demo": "FullScreenDialog.js"}}

## 大きさの指定（Optional sizes）

`maxWidth`の列挙値と`fullWidth`の真偽値を組み合わせると、ダイアログの最大幅を設定できます。`fullWidth` propがtrueのとき、ダイアログは`maxWidth`の値に合わせた幅になります。

{{"demo": "MaxWidthDialog.js"}}

:::annot
補足：`maxWidth`の既定値は`'sm'`で、`false`を渡すと最大幅を設定しません（根拠：MUI v9.6.0のDialogの型）。
:::

## 画面の幅に応じた全画面（Responsive full-screen）

[`useMediaQuery`](/material-ui/react-use-media-query/)を使うと、画面の幅に応じてダイアログを全画面にできます。

```jsx
import useMediaQuery from '@mui/material/useMediaQuery';

function MyComponent() {
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));

  return <Dialog fullScreen={fullScreen} />;
}
```

{{"demo": "ResponsiveDialog.js"}}

## 確認のダイアログ（Confirmation dialogs）

確認のダイアログでは、選択肢を確定する前に、利用者が選択をはっきり確認する必要があります。たとえば、利用者は複数の着信音を聞けますが、最終的な選択は「OK」をタッチしたときに決まります。

確認のダイアログで「Cancel」をタッチすると、操作を取りやめ、変更を破棄し、ダイアログを閉じます。

{{"demo": "ConfirmationDialog.js"}}

## モーダルでないダイアログ（Non-modal dialog）

ダイアログはモーダルでなくてもかまいません。つまり、背後の画面の操作を妨げないダイアログにもできます。モーダルとモーダルでないダイアログの使い分けについて、より詳しい指針は[Nielsen Norman Groupの記事](https://www.nngroup.com/articles/modal-nonmodal-dialog/)を見てください。

次のデモは、表示されたままになるCookieのバナーを示します。これはモーダルでないダイアログのよくある使い方です。

{{"demo": "CookiesBanner.js", "iframe": true}}

## ドラッグできるダイアログ（Draggable dialog）

[react-draggable](https://github.com/react-grid-layout/react-draggable)を使うと、ドラッグできるダイアログを作れます。そのためには、インポートした`Draggable`コンポーネントを、`Dialog`コンポーネントの`PaperComponent`として渡します。これにより、ダイアログ全体をドラッグできるようになります。

{{"demo": "DraggableDialog.js"}}

## 長い内容のスクロール（Scrolling long content）

ダイアログが利用者の画面や機器に対して長くなりすぎると、スクロールします。

- `scroll=paper`：ダイアログの内容は、paper要素の中でスクロールします。
- `scroll=body`：ダイアログの内容は、body要素の中でスクロールします。

次のデモで違いを確かめてください。

{{"demo": "ScrollDialog.js"}}

## 性能（Performance）

[Modalの性能の節](/material-ui/react-modal/#performance)に従ってください。

## 制約（Limitations）

[Modalの制約の節](/material-ui/react-modal/#limitations)に従ってください。

## 補助のプロジェクト（Supplementary projects）

より高度な使い方には、次のものが役立つかもしれません。

### material-ui-confirm

![stars](https://img.shields.io/github/stars/jonatanklosko/material-ui-confirm?style=social&label=Star)
![npm downloads](https://img.shields.io/npm/dm/material-ui-confirm.svg)

[`material-ui-confirm`](https://github.com/jonatanklosko/material-ui-confirm/)パッケージは、定型のコードを書かずに、利用者の操作を確認するダイアログを用意します。

## アクセシビリティ（Accessibility）

[Modalのアクセシビリティの節](/material-ui/react-modal/#accessibility)に従ってください。
