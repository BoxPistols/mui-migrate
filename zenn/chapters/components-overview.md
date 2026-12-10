---
title: 部品の全体像と選び方
---

## 何を扱うか

Material UIにどんな部品があるかを、公式の分類に沿って一覧にします。そのうえで、役目の近い部品（DialogとDrawerとPopoverとMenu、SnackbarとAlert、SelectとAutocomplete）をどう選ぶかを、公式のページに書かれている用途をもとに表にします。labの位置づけ、v9.6で新しく載った部品、Material UIには無くMUI Xにある部品も扱います。各部品の使い方の詳細は、それぞれの章に任せます。

## 公式の分類と部品

公式の「Components」のページは、部品を次の8つに分けています。

| 分類 | 部品 |
| --- | --- |
| Inputs | Autocomplete、Button、Button Group、Checkbox、Floating Action Button、Radio Group、Rating、Select、Slider、Switch、Text Field、Transfer List、Toggle Button |
| Data display | Avatar、Badge、Chip、Divider、Icons、Material Icons、List、Table、Tooltip、Typography |
| Feedback | Alert、Backdrop、Dialog、Progress、Skeleton、Snackbar |
| Surface | Accordion、App Bar、Card、Paper |
| Navigation | Bottom Navigation、Breadcrumbs、Drawer、Link、Menu、Pagination、Speed Dial、Stepper、Tabs |
| Layout | Box、Container、Grid、Stack、Image List |
| Lab | Masonry、Timeline |
| Utils | Click-Away Listener、CSS Baseline、Modal、No SSR、Popover、Popper、Portal、Textarea Autosize、Transitions、useMediaQuery |

PopoverとModalは、画面に重ねて出す部品ですが、公式の分類ではUtilsに入っています。Menuは同じく重ねて出しますが、Navigationに入っています。

各部品には、Material Designのガイドラインとの関係が付いています。MD2はMaterial Design 2に沿うもの、MD1はMaterial Design 1（AccordionとStepper）に沿うもの、No guidelinesはガイドラインに定めが無く、Material UIが独自に用意しているものです。公式は、ガイドラインに足りない点や食い違う点があるところでは、Webの開発の最新の標準に合わせて判断するとしています。

部品の使い方は、それぞれ次の章にあります。

- 入力の部品: [フォームを作る](forms.md)
- Dialog、Menu、Snackbarなど重ねて出す部品: [ダイアログ・メニュー・通知を出す](overlays.md)
- ListとTable: [一覧と表を作る](lists-tables.md)
- Box、Stack、Grid、Container: [Box・Stack・Grid・Containerで並べる](layout.md)

## 重ねて出す部品の選び方

画面の上に何かを重ねる部品は数が多く、取り違えやすいところです。公式の各ページに書かれている用途と動きは次のとおりです。

| 部品 | 公式に書かれている用途と動き |
| --- | --- |
| Dialog | 重要な情報を伝える、または判断を求める。開いている間はアプリのほかの操作を止め、確定、閉じる操作、必要な操作のどれかがあるまで残る。作業を止める部品なので、使う場面は絞る |
| Drawer | サイトの行き先や、アカウントの切り替えのような機能への入口を並べる。`temporary`は開いている間ほかの内容の上に重なり、項目を選ぶと閉じる。`persistent`は内容と同じ高さに置かれ、閉じるまで開いたまま残る。`permanent`は常に見えていて閉じられず、デスクトップでの既定として勧められている |
| Menu | 選択肢の一覧を、一時的な面に出す。ボタンなどの操作をきっかけに開く。位置の決め方は内部のPopoverに任せている |
| Popover | ある要素の上に内容を重ねる。Modalの上に作られていて、既定でスクロールを止め、外側をクリックすると閉じる |
| Popper | ある要素の上に内容を重ねる。スクロールは止めず、外側をクリックしても閉じない。閉じたいときはClick-Away Listenerと組み合わせる |
| Tooltip | 要素にポインタを重ねたとき、フォーカスしたとき、タップしたときに、その要素が何をするかを短い文で示す |

選ぶときは、利用者の操作を止めてよいかで分けます。止めて答えを求めるならDialog、行き先を並べるならDrawer、押したボタンの近くに選択肢を出すならMenuです。選択肢ではない内容を近くに出すときは、スクロールを止めて外側のクリックで閉じたいならPopover、止めずに出しておきたいならPopperを使います。

## 知らせる部品の選び方

SnackbarとAlertは、どちらも短い知らせを出す部品です。公式の両方のページに、違いが書かれています。

| 部品 | 公式に書かれている用途と動き |
| --- | --- |
| Snackbar | 処理の結果や進み具合を短く知らせる（toastとも呼ばれる）。位置が固定され、z-indexが高く、文書の流れから外れて浮く。重要な情報を伝えたり、ほかの操作を止めたりするためのものではない |
| Alert | 利用者の操作を止めずに、短く、時間に関わることのある知らせを出す。通常は文書の流れの中に置く |
| Dialog | 利用者の入力を受けるまで閉じない。操作を止めて答えを求める知らせ（alert dialog）はDialogで作る |

ある程度の重さ（success、errorなど）を伝えたい一時的な知らせは、Snackbarの中にAlertを入れる使い方が公式に載っています。

```tsx
import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';

export default function AddTaskButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Add task</Button>
      <Snackbar open={open} autoHideDuration={6000} onClose={() => setOpen(false)}>
        <Alert onClose={() => setOpen(false)} severity="success" variant="filled">
          Task added
        </Alert>
      </Snackbar>
    </>
  );
}
```

{{demo tour-components-overview/AlertInSnackbar}}

## 選択肢から選ぶ部品の選び方

| 部品 | 公式に書かれている用途と動き |
| --- | --- |
| Select | 用意した選択肢から値を選ぶ。ネイティブの`<select>`要素と置き換えられるように作られている |
| NativeSelect | モバイルの端末で、プラットフォームのネイティブの選択の画面を使う |
| Autocomplete | 入力欄に候補のパネルを付ける。決まった値から選ばせる場合（combo box）と、自由な値を入れさせつつ候補を出す場合（free solo）の両方に使う |

Selectのページは、combo box、複数の選択、入力による絞り込み、非同期の読み込み、新しい値の作成が要るときはAutocompleteを使うよう案内しています。タスクの状態のように選択肢が少なく決まっているならSelect、担当者のように候補が多く入力で絞りたいならAutocompleteです。

## labの位置づけ

`@mui/lab`は、まだ`@mui/material`に移す準備ができていない部品を置くパッケージです。v9.6の一覧では、MasonryとTimelineがLabの分類にあります。

coreとの違いはバージョンの上げ方です。labは必要なときに互換性のない変更を出せる一方、coreは公式のリリースの方針に沿ってゆっくり変わります。coreに移す判断には、使われている量、coreと同じ品質（型の定義とテスト）、近いうちに互換性のない変更が要らないことなどが使われます。

入れるときは`@mui/material`もいっしょに入れます（labは`@mui/material`をpeer dependencyにしています）。

```bash
npm install @mui/lab @mui/material
```

TypeScriptでlabの部品をテーマの`components`に書くときは、型を広げるために次の1行を読み込みます。

```tsx
import type {} from '@mui/lab/themeAugmentation';
```

## v9.6で新しく載った部品

v9.6.0の公式のドキュメントでは、Menubar（デスクトップのアプリにあるような、常に見えているメニューのバー）とNumber Field（数を入れる欄に、増やすボタンと減らすボタンが付いたもの）に「New」が付いています。

この2つは`@mui/material`には入っていません。公式のページは、Base UIの部品を組み合わせてMaterial Design（MD2）に合う見た目にした例を載せていて、使う側はBase UIを入れたうえで、例のコードを自分のプロジェクトに写して使います。

```bash
npm install @base-ui/react
```

## Material UIに無く、MUI Xにある部品

公式の「Supported components」の表では、次の部品は「Support in MUI X」とされていて、Material UIのパッケージには入っていません。

- Data Grid
- Date Pickers
- Tree View

同じ表で、Bannerは部品を組み合わせて作るもの（Composable）、Navigation Railは対応していないもの（No support）とされています。

## つまずきやすい点

- Popperは外側をクリックしても閉じません。PopoverやMenuと同じつもりで使うと、開いたまま残ります。閉じたいときはClick-Away Listenerと組み合わせます
- PopoverとMenuは、開いている間ページのスクロールを止めます。スクロールを止めたくない場面では、MenuListとPopperを組み合わせる例が公式のMenuのページにあります
- AlertとSnackbarは利用者の操作を止めないので、答えが要る知らせには向きません。公式のAlertのページは、その場合にDialogのalert dialogの例を案内しています
- 枠線だけのAlert（`variant="outlined"`）をSnackbarに入れると、後ろの内容が透けて見えます。公式は、Alertの背景に`background.paper`を指定する方法を示しています
- `permanent`のDrawerは閉じられません。狭い画面では`temporary`、広い画面では`permanent`に切り替える例が公式にあります
- Number FieldとMenubarは`@mui/material`から読み込めません。Base UIを入れ、公式のページの例を写して使います

## 確かめ方

- 使いたい部品が、公式の「Components」の一覧と「Supported components」の表のどちらにあるかを見ます。「Support in MUI X」とあれば、MUI Xのパッケージを調べます
- 重ねて出す部品は、実際に開いて、外側をクリックしたとき閉じるか、ページがスクロールできるか、キーボードのTabでどこにフォーカスが移るかを確かめます
- labの部品を使っているときは、`@mui/lab`を上げたときに互換性のない変更が入っていないかを変更履歴で確かめます

## MUI公式のページ

- [Material UI components](https://mui.com/material-ui/all-components/)
- [Supported components](https://mui.com/material-ui/getting-started/supported-components/)
- [About the lab](https://mui.com/material-ui/about-the-lab/)
- [Dialog](https://mui.com/material-ui/react-dialog/)
- [Drawer](https://mui.com/material-ui/react-drawer/)
- [Menu](https://mui.com/material-ui/react-menu/)
- [Popover](https://mui.com/material-ui/react-popover/)
- [Popper](https://mui.com/material-ui/react-popper/)
- [Tooltip](https://mui.com/material-ui/react-tooltip/)
- [Snackbar](https://mui.com/material-ui/react-snackbar/)
- [Alert](https://mui.com/material-ui/react-alert/)
- [Select](https://mui.com/material-ui/react-select/)
- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)
- [Number Field](https://mui.com/material-ui/react-number-field/)
- [Menubar](https://mui.com/material-ui/react-menubar/)
