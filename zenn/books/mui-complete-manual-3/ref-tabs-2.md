---
title: "部品：Tabs（2/2）APIリファレンス"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Tab API](https://mui.com/material-ui/api/tab/)
- [TabContext API](https://mui.com/material-ui/api/tab-context/)
- [TabList API](https://mui.com/material-ui/api/tab-list/)
- [TabPanel API](https://mui.com/material-ui/api/tab-panel/)
- [TabScrollButton API](https://mui.com/material-ui/api/tab-scroll-button/)
- [Tabs API](https://mui.com/material-ui/api/tabs/)
:::

# APIリファレンス

## Tab API

ReactのTabコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](https://mui.com/material-ui/react-tabs/)

### インポート（Import）
```jsx
import Tab from '@mui/material/Tab';
// or
import { Tab } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | unsupportedProp | \- | このpropには対応していません。子の構造を変える必要がある場合は、component propを使ってください。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableFocusRipple | bool | false | trueの場合、キーボードのフォーカスのリップルが無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。注意：リップルが無いと、既定では:focus-visibleのスタイルがありません。.Mui-focusVisibleクラスで別のスタイルを当てて、要素を必ず強調してください。 |
| icon | element\| string | \- | 表示するアイコンです。 |
| iconPosition | 'bottom'\| 'end'\| 'start'\| 'top' | 'top' | ラベルを基準にしたアイコンの位置です。 |
| label | node | \- | ラベルの要素です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | 独自の値を指定できます。指定しない場合は、子の位置のインデックスを使います。 |
| wrapped | bool | false | タブのラベルを1行に並べます。必要なら2行目を使えます。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Tabでも[ButtonBase](https://mui.com/material-ui/api/button-base/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiTab`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合（Tabsコンポーネントが制御します）に、ルート要素に適用される状態のクラスです。 |
| .Mui-selected |  | selected={true}の場合（Tabsコンポーネントが制御します）に、ルート要素に適用される状態のクラスです。 |
| .MuiTab-fullWidth | fullWidth | fullWidth={true}の場合（Tabsコンポーネントが制御します）に、ルート要素に適用されるスタイルです。 |
| .MuiTab-icon | icon | アイコンとラベルの両方が渡された場合に、アイコンのHTML要素に適用されるスタイルです。 |
| .MuiTab-labelIcon | labelIcon | アイコンとラベルの両方が渡された場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTab-textColorInherit | textColorInherit | 親の[Tabs](#tabs-api)がtextColor="inherit"を持つ場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-textColorPrimary | textColorPrimary | 親の[Tabs](#tabs-api)がtextColor="primary"を持つ場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-textColorSecondary | textColorSecondary | 親の[Tabs](#tabs-api)がtextColor="secondary"を持つ場合に、ルート要素に適用されるスタイルです。 |
| .MuiTab-wrapped | wrapped | wrapped={true}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Tab/Tab.js)を見ることを検討してください。

## TabContext API

ReactのTabContextコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](https://mui.com/material-ui/react-tabs/)

### インポート（Import）
```jsx
import TabContext from '@mui/lab/TabContext';
// or
import { TabContext } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| value\* | number\| string | 現在選択されているTabの値です。 |
| children | node | コンポーネントの中身です。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TabContext/TabContext.tsx)を見ることを検討してください。

## TabList API

ReactのTabListコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](https://mui.com/material-ui/react-tabs/)

### インポート（Import）
```jsx
import TabList from '@mui/lab/TabList';
// or
import { TabList } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Tabs](#tabs-api)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | <Tab />要素のリストです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、TabListでも[Tabs](#tabs-api)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTabList-centered | centered | centered={true}かつ!variant="scrollable"の場合に、flexコンテナの要素に適用されるスタイルです。 |
| .MuiTabList-fixed | fixed | !variant="scrollable"の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabList-hideScrollbar | hideScrollbar | variant="scrollable"かつvisibleScrollbar={false}の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabList-indicator | indicator | TabIndicatorコンポーネントに適用されるスタイルです。 |
| .MuiTabList-list | list | リストの要素に適用されるスタイルです。 |
| .MuiTabList-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTabList-scrollableX | scrollableX | variant="scrollable"かつorientation="horizontal"の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabList-scrollableY | scrollableY | variant="scrollable"かつorientation="vertical"の場合に、tablist要素に適用されるスタイルです。 |
| .MuiTabList-scrollButtons | scrollButtons | ScrollButtonComponentコンポーネントに適用されるスタイルです。 |
| .MuiTabList-scrollButtonsHideMobile | scrollButtonsHideMobile | allowScrollButtonsMobile={true}の場合に、ScrollButtonComponentコンポーネントに適用されるスタイルです。 |
| .MuiTabList-scroller | scroller | tablist要素に適用されるスタイルです。 |
| .MuiTabList-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TabList/TabList.tsx)を見ることを検討してください。

## TabPanel API

ReactのTabPanelコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](https://mui.com/material-ui/react-tabs/)

### インポート（Import）
```jsx
import TabPanel from '@mui/lab/TabPanel';
// or
import { TabPanel } from '@mui/lab';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| value\* | number\| string | \- | 対応するTabの値です。Tabに値を渡していない場合は、Tabのインデックスを使う必要があります。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| keepMounted | bool | false | 子要素を常にDOMに残します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTabPanel-hidden | hidden | hidden={true}の場合に、ルートのdiv要素に適用される状態のクラスです。 |
| .MuiTabPanel-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-lab/src/TabPanel/TabPanel.tsx)を見ることを検討してください。

## TabScrollButton API

ReactのTabScrollButtonコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](https://mui.com/material-ui/react-tabs/)

### インポート（Import）
```jsx
import TabScrollButton from '@mui/material/TabScrollButton';
// or
import { TabScrollButton } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| direction\* | 'left'\| 'right' | \- | ボタンが示す向きです。 |
| orientation\* | 'horizontal'\| 'vertical' | \- | コンポーネントの向き（レイアウトの流れる方向）です。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| slotProps | { endScrollButtonIcon?: func\| object, startScrollButtonIcon?: func\| object } | {} | スロットのコンポーネントに渡す追加のpropsです。既存のpropsを上書きすることも、新しいpropsを足すこともできます。 |
| slots | { EndScrollButtonIcon?: elementType, StartScrollButtonIcon?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTabScrollButton`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .MuiTabScrollButton-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTabScrollButton-vertical | vertical | orientation="vertical"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/TabScrollButton/TabScrollButton.js)を見ることを検討してください。

## Tabs API

ReactのTabsコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tabs](https://mui.com/material-ui/react-tabs/)

### インポート（Import）
```jsx
import Tabs from '@mui/material/Tabs';
// or
import { Tabs } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | ref | \- | コンポーネントがマウントされたときに呼ばれるコールバックです。プログラムから操作を起こしたいときに役立ちます。updateIndicator()とupdateScrollButtons()の2つの操作に対応しています。 |
| allowScrollButtonsMobile | bool | false | trueの場合、モバイルでスクロールボタンを強制的に隠しません。既定ではモバイルでスクロールボタンが隠れ、この動きがscrollButtonsより優先されます。 |
| aria-label | string | \- | Tabsのラベル（文字列）です。 |
| aria-labelledby | string | \- | Tabsのラベルとなる要素のid、またはスペースで区切ったidの並びです。 |
| centered | bool | false | trueの場合、タブを中央にそろえます。このpropは広い画面向けです。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-4)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| indicatorColor | 'primary'\| 'secondary'\| string | 'primary' | インジケーターの色を決めます。 |
| onChange | func | \- | 値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent, value: any) => voidevent: コールバックの元になったイベントです。警告: これはchangeイベントではなく汎用のイベントです。value: 既定では子要素のインデックス（number）です。 |
| orientation | 'horizontal'\| 'vertical' | 'horizontal' | コンポーネントの向き（レイアウトの流れる方向）です。 |
| scrollButtons | 'auto'\| false\| true | 'auto' | タブがスクロールする設定のときの、スクロールボタンの表示を決めます。autoはすべての項目が見えていないときだけ表示します。trueは常に表示します。falseは表示しません。既定ではモバイルでスクロールボタンが隠れます。この動きはallowScrollButtonsMobileで無効にできます。 |
| selectionFollowsFocus | bool | \- | trueの場合、フォーカスが移ったときに選ばれたタブが切り替わります。そうでなければ、操作で確定したときにだけ切り替わります。 |
| slotProps | { endScrollButtonIcon?: func\| object, indicator?: func\| object, list?: func\| object, root?: func\| object, scrollbar?: func\| object, scrollButtons?: func\| object, scroller?: func\| object, startScrollButtonIcon?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { endScrollButtonIcon?: elementType, indicator?: elementType, list?: elementType, root?: elementType, scrollbar?: elementType, scrollButtons?: elementType, scroller?: elementType, startScrollButtonIcon?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| textColor | 'inherit'\| 'primary'\| 'secondary' | 'primary' | Tabの色を決めます。 |
| value | any | \- | 現在選択されているTabの値です。どのTabも選択したくない場合は、このpropをfalseにできます。 |
| variant | 'fullWidth'\| 'scrollable'\| 'standard' | 'standard' | タブの表示の仕方を決めます。scrollableはスクロールの機能を有効にし、タブのバーを横にスクロール（またはスワイプ）できるようにします。fullWidthはタブを広げて使える幅をすべて使います。モバイルのような狭い画面で使ってください。standardは既定の状態でレンダーします。 |
| visibleScrollbar | bool | false | trueの場合、スクロールバーを表示します。縦に長いタブの一覧を表示するときに役立ちます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTabs`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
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

### CSSクラス（CSS classes）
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

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Tabs/Tabs.js)を見ることを検討してください。
