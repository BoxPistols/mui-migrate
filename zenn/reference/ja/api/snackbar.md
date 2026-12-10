---
title: "Snackbar API"
original: "Snackbar API"
---

# Snackbar API

ReactのSnackbarコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Snackbar](/material-ui/react-snackbar/)

## インポート（Import）
```jsx
import Snackbar from '@mui/material/Snackbar';
// or
import { Snackbar } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | node | \- | 表示するアクションです。メッセージの後、スナックバーの末尾に描画されます。 |
| anchorOrigin | { horizontal: 'center'\| 'left'\| 'right', vertical: 'bottom'\| 'top' } | { vertical: 'bottom', horizontal: 'left' } | Snackbarの基準の位置です。小さい画面では、コンポーネントは使える幅いっぱいに広がり、横方向の配置は無視されます。 |
| autoHideDuration | number | null | onClose関数を自動で呼ぶまでに待つミリ秒数です。onCloseでは、open propの状態を変えてSnackbarを隠してください。この動作は、既定値のnullでは無効です。 |
| children | element | \- | SnackbarContentコンポーネントを置き換えます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| disableWindowBlurListener | bool | false | trueの場合、ウィンドウにフォーカスが無くても、autoHideDurationのタイマーが切れます。 |
| key | any | \- | 親でレンダーする1つの<Snackbar/>で複数のスナックバーを続けて表示する場合は、key propを付けて、各メッセージが別々に扱われるようにしてください。たとえば<Snackbar key={message} />のように使います。そうしないと、メッセージがその場で更新され、autoHideDurationなどの機能に影響することがあります。 |
| message | node | \- | 表示するメッセージです。 |
| onClose | func\| \- | Callback fired when the component requests to be closed. Typically onClose is used to set state in the parent component, which is used to control the Snackbar open prop. The reason parameter can optionally be used to control the response to onClose, for example ignoring clickaway.Signature:function(event: React.SyntheticEvent<any> \| Event | null, reason: string) => void。eventはコールバックのイベントの発生元で、autoHideDurationが過ぎた場合はnullです。reasonは"timeout"（autoHideDurationが過ぎた）、"clickaway"、"escapeKeyDown"のいずれかです。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| resumeHideDuration | number | \- | 利用者の操作のあと、閉じるまでに待つミリ秒数です。autoHideDuration propを指定していない場合は何もしません。autoHideDuration propを指定していてresumeHideDurationを指定していない場合は、autoHideDuration / 2ミリ秒を既定値にします。 |
| slotProps | { clickAwayListener?: func\| object, content?: func\| object, root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { clickAwayListener?: elementType, content?: elementType, root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiSnackbar`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiSnackbar-root | 'div' | ルートのスロットをレンダーするコンポーネントです。 |
| content |  | SnackbarContent | contentスロットをレンダーするコンポーネントです。 |
| clickAwayListener |  | ClickAwayListener | clickAwayListenerスロットを描画するコンポーネントです。 |
| transition |  | Grow | トランジションをレンダーするコンポーネントです。[このガイドに沿って](/material-ui/transitions/#transition-slots)、このコンポーネントの要件を確かめてください。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSnackbar-anchorOriginBottomCenter | anchorOriginBottomCenter | anchorOrigin={{ 'bottom', 'center' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginBottomLeft | anchorOriginBottomLeft | anchorOrigin={{ 'bottom', 'left' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginBottomRight | anchorOriginBottomRight | anchorOrigin={{ 'bottom', 'right' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginTopCenter | anchorOriginTopCenter | anchorOrigin={{ 'top', 'center' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginTopLeft | anchorOriginTopLeft | anchorOrigin={{ 'top', 'left' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginTopRight | anchorOriginTopRight | anchorOrigin={{ 'top', 'right' }}の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Snackbar/Snackbar.js)を見ることを検討してください。
