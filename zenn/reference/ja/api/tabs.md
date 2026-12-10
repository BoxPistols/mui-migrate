---
title: "Tabs API"
original: "Tabs API"
---

# Tabs API

ReactのTabsコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](/material-ui/react-tabs/)

## インポート（Import）
```jsx
import Tabs from '@mui/material/Tabs';
// or
import { Tabs } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | ref | \- | コンポーネントがマウントされたときに呼ばれるコールバックです。プログラムから操作を起こしたいときに役立ちます。updateIndicator()とupdateScrollButtons()の2つの操作に対応しています。 |
| allowScrollButtonsMobile | bool | false | trueの場合、モバイルでスクロールボタンを強制的に隠しません。既定ではモバイルでスクロールボタンが隠れ、この動きがscrollButtonsより優先されます。 |
| aria-label | string | \- | Tabsのラベル（文字列）です。 |
| aria-labelledby | string | \- | Tabsのラベルとなる要素のid、またはスペースで区切ったidの並びです。 |
| centered | bool | false | trueの場合、タブを中央にそろえます。このpropは広い画面向けです。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| indicatorColor | 'primary'\| 'secondary'\| string | 'primary' | インジケーターの色を決めます。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent, value: any) => voidevent: コールバックの元になったイベントです。警告: これはchangeイベントではなく汎用のイベントです。value: 既定では子要素のインデックス（number）です。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向き（レイアウトの流れる方向）です。 |
| scrollButtons | 'auto'\| false\| true | 'auto' | タブがスクロールする設定のときの、スクロールボタンの表示を決めます。autoはすべての項目が見えていないときだけ表示します。trueは常に表示します。falseは表示しません。既定ではモバイルでスクロールボタンが隠れます。この動きはallowScrollButtonsMobileで無効にできます。 |
| selectionFollowsFocus | bool | \- | trueの場合、フォーカスが移ったときに選ばれたタブが切り替わります。そうでなければ、操作で確定したときにだけ切り替わります。 |
| slotProps | { endScrollButtonIcon?: func\| object, indicator?: func\| object, list?: func\| object, root?: func\| object, scrollbar?: func\| object, scrollButtons?: func\| object, scroller?: func\| object, startScrollButtonIcon?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { endScrollButtonIcon?: elementType, indicator?: elementType, list?: elementType, root?: elementType, scrollbar?: elementType, scrollButtons?: elementType, scroller?: elementType, startScrollButtonIcon?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| textColor | 'inherit'\| 'primary'\| 'secondary' | 'primary' | Tabの色を決めます。 |
| value | any | \- | 現在選択されているTabの値です。どのTabも選択したくない場合は、このpropをfalseにできます。 |
| variant | 'fullWidth'\| 'scrollable'\| 'standard' | 'standard' | タブの表示の仕方を決めます。scrollableはスクロールの機能を有効にし、タブのバーを横にスクロール（またはスワイプ）できるようにします。fullWidthはタブを広げて使える幅をすべて使います。モバイルのような狭い画面で使ってください。standardは既定の状態でレンダーします。 |
| visibleScrollbar | bool | false | trueの場合、スクロールバーを表示します。縦に長いタブの一覧を表示するときに役立ちます。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiTabs`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiTabs-root | div | popperに使うコンポーネントです。 |
| scroller | .MuiTabs-scroller | div | スクローラーに使うコンポーネントです。 |
| list | .MuiTabs-list | div | flexコンテナーに使うコンポーネントです。 |
| scrollbar |  | ScrollbarSize | スクローラーに使うコンポーネントです。 |
| indicator | .MuiTabs-indicator | span | タブのインジケーターに使うコンポーネントです。 |
| scrollButtons | .MuiTabs-scrollButtons | TabScrollButton | スクロールボタンに使うコンポーネントです。 |
| startScrollButtonIcon |  | KeyboardArrowLeft | 先頭側のスクロールボタンのアイコンに使うコンポーネントです。 |
| endScrollButtonIcon |  | KeyboardArrowRight | 末尾側のスクロールボタンのアイコンに使うコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTabs-centered | centered | centered={true}かつ!variant="scrollable"の場合に、flexコンテナの要素に適用されるスタイルです。 |
| .MuiTabs-fixed | fixed | !variant="scrollable"の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabs-hideScrollbar | hideScrollbar | variant="scrollable"かつvisibleScrollbar={false}の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabs-scrollableX | scrollableX | variant="scrollable"かつorientation="horizontal"の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabs-scrollableY | scrollableY | variant="scrollable"かつorientation="vertical"の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabs-scrollButtonsHideMobile | scrollButtonsHideMobile | allowScrollButtonsMobile={true}の場合に、ScrollButtonComponentコンポーネントに適用されるスタイルです。 |
| .MuiTabs-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Tabs/Tabs.js)を見ることを検討してください。
