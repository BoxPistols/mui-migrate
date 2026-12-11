---
title: "部品：Alert・Snackbar（2/2）APIリファレンス"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Alert API](https://mui.com/material-ui/api/alert/)
- [AlertTitle API](https://mui.com/material-ui/api/alert-title/)
- [Snackbar API](https://mui.com/material-ui/api/snackbar/)
- [SnackbarContent API](https://mui.com/material-ui/api/snackbar-content/)
:::

# APIリファレンス

## Alert API

ReactのAlertコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Alert](https://mui.com/material-ui/react-alert/)

### インポート（Import）
```jsx
import Alert from '@mui/material/Alert';
// or
import { Alert } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Paper](https://mui.com/material-ui/api/paper/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | node | \- | 表示するアクションです。メッセージの後、アラートの末尾に描画されます。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| closeText | string | 'Close' | 「ポップアップを閉じる」アイコンのボタンの既定のラベルを上書きします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| color | 'error'\| 'info'\| 'success'\| 'warning'\| string | \- | コンポーネントの色です。渡されない場合は、severity propから値を取ります。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。 |
| icon | node | \- | 子要素の前に表示するアイコンを上書きします。指定しなければ、アイコンはseverity propの値に応じて決まります。falseにするとアイコンを取り除きます。 |
| iconMapping | { error?: node, info?: node, success?: node, warning?: node } | \- | このコンポーネントは、severity propの値をそれぞれのアイコンに対応させます。たとえばsuccessは<SuccessOutlined>です。この対応を変えたい場合は、独自の対応を渡せます。または、icon propで表示するアイコンを上書きできます。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。これを渡し、action propを指定していない場合は、閉じるアイコンのボタンが表示され、クリックするとこのコールバックが呼ばれます。シグネチャ:function(event: React.SyntheticEvent) => voidevent: コールバックの元になったイベントです。 |
| role | string | 'alert' | 要素のARIAのrole属性です。 |
| severity | 'error'\| 'info'\| 'success'\| 'warning'\| string | 'success' | アラートの重要度です。使う色とアイコンが決まります。 |
| slotProps | { action?: func\| object, closeButton?: func\| object, closeIcon?: func\| object, icon?: func\| object, message?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { action?: elementType, closeButton?: elementType, closeIcon?: elementType, icon?: elementType, message?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| 'standard'\| string | 'standard' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Alertでも[Paper](https://mui.com/material-ui/api/paper/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiAlert`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiAlert-root | Paper | ルートのスロットをレンダーするコンポーネントです。 |
| icon | .MuiAlert-icon | div | iconスロットをレンダーするコンポーネントです。 |
| message | .MuiAlert-message | div | messageスロットを描画するコンポーネントです。 |
| action | .MuiAlert-action | div | actionスロットをレンダーするコンポーネントです。 |
| closeButton |  | IconButton | 閉じるボタンを描画するコンポーネントです。 |
| closeIcon |  | svg | 閉じるアイコンを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiAlert-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-colorInfo | colorInfo | color="info"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-colorSuccess | colorSuccess | color="success"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-colorWarning | colorWarning | color="warning"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-filled | filled | variant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-standard | standard | variant="standard"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Alert/Alert.js)を見ることを検討してください。

## AlertTitle API

ReactのAlertTitleコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Alert](https://mui.com/material-ui/react-alert/)

### インポート（Import）
```jsx
import AlertTitle from '@mui/material/AlertTitle';
// or
import { AlertTitle } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Typography](https://mui.com/material-ui/api/typography/)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、AlertTitleでも[Typography](https://mui.com/material-ui/api/typography/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiAlertTitle-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/AlertTitle/AlertTitle.js)を見ることを検討してください。

## Snackbar API

ReactのSnackbarコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Snackbar](https://mui.com/material-ui/react-snackbar/)

### インポート（Import）
```jsx
import Snackbar from '@mui/material/Snackbar';
// or
import { Snackbar } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | node | \- | 表示するアクションです。メッセージの後、スナックバーの末尾に描画されます。 |
| anchorOrigin | { horizontal: 'center'\| 'left'\| 'right', vertical: 'bottom'\| 'top' } | { vertical: 'bottom', horizontal: 'left' } | Snackbarの基準の位置です。小さい画面では、コンポーネントは使える幅いっぱいに広がり、横方向の配置は無視されます。 |
| autoHideDuration | number | null | onClose関数を自動で呼ぶまでに待つミリ秒数です。onCloseでは、open propの状態を変えてSnackbarを隠してください。この動作は、既定値のnullでは無効です。 |
| children | element | \- | SnackbarContentコンポーネントを置き換えます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| disableWindowBlurListener | bool | false | trueの場合、ウィンドウにフォーカスが無くても、autoHideDurationのタイマーが切れます。 |
| key | any | \- | 親でレンダーする1つの<Snackbar/>で複数のスナックバーを続けて表示する場合は、key propを付けて、各メッセージが別々に扱われるようにしてください。たとえば<Snackbar key={message} />のように使います。そうしないと、メッセージがその場で更新され、autoHideDurationなどの機能に影響することがあります。 |
| message | node | \- | 表示するメッセージです。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。通常、onCloseは親コンポーネントのstateを設定するために使い、そのstateでSnackbarのopen propを制御します。reasonパラメーターを使うと、onCloseへの応答を制御できます（たとえばclickawayを無視する）。シグネチャ:function(event: React.SyntheticEvent<any> \| Event \| null, reason: string) => void。event：コールバックのイベントの発生元です。autoHideDurationが過ぎた場合はnullです。reason："timeout"（autoHideDurationが過ぎた）、"clickaway"、"escapeKeyDown"のいずれかです。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| resumeHideDuration | number | \- | 利用者の操作のあと、閉じるまでに待つミリ秒数です。autoHideDuration propを指定していない場合は何もしません。autoHideDuration propを指定していてresumeHideDurationを指定していない場合は、autoHideDuration / 2ミリ秒を既定値にします。 |
| slotProps | { clickAwayListener?: func\| object, content?: func\| object, root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { clickAwayListener?: elementType, content?: elementType, root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSnackbar`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiSnackbar-root | 'div' | ルートのスロットをレンダーするコンポーネントです。 |
| content |  | SnackbarContent | contentスロットをレンダーするコンポーネントです。 |
| clickAwayListener |  | ClickAwayListener | clickAwayListenerスロットを描画するコンポーネントです。 |
| transition |  | Grow | トランジションをレンダーするコンポーネントです。[このガイドに沿って](https://mui.com/material-ui/transitions/#transition-slots)、このコンポーネントの要件を確かめてください。 |

### CSSクラス（CSS classes）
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

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Snackbar/Snackbar.js)を見ることを検討してください。

## SnackbarContent API

ReactのSnackbarContentコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Snackbar](https://mui.com/material-ui/react-snackbar/)

### インポート（Import）
```jsx
import SnackbarContent from '@mui/material/SnackbarContent';
// or
import { SnackbarContent } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Paper](https://mui.com/material-ui/api/paper/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | node | \- | 表示するアクションです。メッセージの後、スナックバーの末尾に描画されます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| message | node | \- | 表示するメッセージです。 |
| role | string | 'alert' | 要素のARIAのrole属性です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、SnackbarContentでも[Paper](https://mui.com/material-ui/api/paper/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiSnackbarContent`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSnackbarContent-action | action | actionが渡された場合に、actionのラッパー要素に適用されるスタイルです。 |
| .MuiSnackbarContent-message | message | メッセージのラッパー要素に適用されるスタイルです。 |
| .MuiSnackbarContent-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SnackbarContent/SnackbarContent.js)を見ることを検討してください。
