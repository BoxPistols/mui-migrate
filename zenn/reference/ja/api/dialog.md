---
title: "Dialog API"
original: "Dialog API"
---

# Dialog API

ReactのDialogコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Dialog](/material-ui/react-dialog/)

## インポート（Import）
```jsx
import Dialog from '@mui/material/Dialog';
// or
import { Dialog } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


Dialogは、背景（backdrop）の上に重ねて表示する、Paperを元にしたモーダルのコンポーネントです。

## Props
[Modal](/material-ui/api/modal/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| open\* | bool | \- | trueの場合、コンポーネントが表示されます。 |
| aria-describedby | string | \- | ダイアログを説明する要素のidです（複数可）。 |
| aria-labelledby | string | \- | ダイアログのラベルになる要素のidです（複数可）。 |
| aria-modal | 'false'\| 'true'\| bool | true | 要素がモーダルであることを支援技術に伝えます。role="dialog"を持つ要素に付けます。 |
| children | node | \- | Dialogの子要素です。ふつうは付属のサブコンポーネントを入れます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| fullScreen | bool | false | trueの場合、ダイアログを全画面で表示します。 |
| fullWidth | bool | false | trueの場合、ダイアログをmaxWidthまで広げます。ダイアログの幅の広がりは、既定のmarginで制限される点に注意してください。 |
| maxWidth | 'xs'\| 'sm'\| 'md'\| 'lg'\| 'xl'\| false\| string | 'sm' | ダイアログのmax-widthを決めます。ダイアログの幅は画面の大きさに合わせて広がります。falseにするとmaxWidthが無効になります。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: object, reason: string) => voidevent: コールバックの元になったイベントです。reason: 値は"escapeKeyDown"、"backdropClick"のいずれかです。 |
| PaperComponent | elementType | Paper | ダイアログの本体を描画するのに使うコンポーネントです。 |
| role | 'alertdialog'\| 'dialog' | 'dialog' | ダイアログ要素のARIAのroleです。ダイアログの主なroleはdialogですが、ダイアログの内容がすぐに注意を向ける必要があるものならalertdialogを使えます。詳しくは<https://www.w3.org/TR/wai-aria-1.2/#dialog>と<https://www.w3.org/TR/wai-aria-1.2/#alertdialog>を参照してください。 |
| scroll | 'body'\| 'paper' | 'paper' | ダイアログをスクロールさせるコンテナを決めます。 |
| slotProps | { backdrop?: func\| object, container?: func\| object, paper?: func\| object, root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { backdrop?: elementType, container?: elementType, paper?: elementType, root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、Dialogでも[Modal](/material-ui/api/modal/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiDialog`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| transition |  | Collapse | トランジションをレンダーするコンポーネントです。[このガイドに沿って](/material-ui/transitions/#transition-slots)、このコンポーネントの要件を確かめてください。 |
| paper | .MuiDialog-paper | Paper | paperを描画するコンポーネントです。 |
| container | .MuiDialog-container |  | コンテナーを描画するコンポーネントです。 |
| backdrop | .MuiDialog-backdrop |  | 背景（backdrop）をレンダーするコンポーネントです。 |
| root | .MuiDialog-root |  | ルートをレンダーするコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiDialog-paperFullScreen | paperFullScreen | fullScreen={true}の場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-paperFullWidth | paperFullWidth | fullWidth={true}の場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-paperWidthFalse | paperWidthFalse | maxWidth=falseの場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-paperWidthLg | paperWidthLg | maxWidth="lg"の場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-paperWidthMd | paperWidthMd | maxWidth="md"の場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-paperWidthSm | paperWidthSm | maxWidth="sm"の場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-paperWidthXl | paperWidthXl | maxWidth="xl"の場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-paperWidthXs | paperWidthXs | maxWidth="xs"の場合に、Paperコンポーネントに適用されるスタイルです。 |
| .MuiDialog-scrollBody | scrollBody | scroll="body"の場合に、コンテナの要素に適用されるスタイルです。 |
| .MuiDialog-scrollPaper | scrollPaper | scroll="paper"の場合に、コンテナの要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Dialog/Dialog.js)を見ることを検討してください。
