---
title: "部品：Click-Away Listener・No SSR・Popover・Popper・Portal・Transitions（3/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Transitions](https://mui.com/material-ui/transitions/)
- [ClickAwayListener API](https://mui.com/material-ui/api/click-away-listener/)
- [Collapse API](https://mui.com/material-ui/api/collapse/)
- [Fade API](https://mui.com/material-ui/api/fade/)
- [Grow API](https://mui.com/material-ui/api/grow/)
- [NoSsr API](https://mui.com/material-ui/api/no-ssr/)
- [Popover API](https://mui.com/material-ui/api/popover/)
- [Popper API](https://mui.com/material-ui/api/popper/)
- [Portal API](https://mui.com/material-ui/api/portal/)
- [Slide API](https://mui.com/material-ui/api/slide/)
- [Zoom API](https://mui.com/material-ui/api/zoom/)
:::

## トランジションのスロット（Transition slots）

Material UIの多くのコンポーネントは、内部でこれらのトランジションを使っています。既定のトランジションをカスタマイズするには、`slots.transition`と`slotProps.transition`を使います。上のどのコンポーネントでも、独自に実装したトランジションでも使えます。トランジションは次の条件を満たす必要があります。

- `in` propを受け取ること。これは開いているか閉じているかの状態に対応します。
- 現れるトランジションが始まるときに、コールバックの`onEnter` propを呼ぶこと。
- 消えるトランジションが終わったときに、コールバックの`onExited` propを呼ぶこと。この2つのコールバックにより、閉じた状態でトランジションが終わったときに、子をアンマウントできます。

独自のトランジションの作り方について詳しくは、react-transition-groupの[`Transition`のドキュメント](https://reactcommunity.org/react-transition-group/transition/)を見てください。いくつかのコンポーネントのページにある、トランジションの節も見てください。

- [Modal](https://mui.com/material-ui/react-modal/#transitions)
- [Dialog](https://mui.com/material-ui/react-dialog/#transitions)
- [Popper](https://mui.com/material-ui/react-popper/#transitions)
- [Snackbar](https://mui.com/material-ui/react-snackbar/#transitions)
- [Tooltip](https://mui.com/material-ui/react-tooltip/#transitions)

## 性能とSEO（Performance & SEO）

トランジションのコンポーネントの内容は、既定では`in={false}`でもマウントされます。この既定の動きは、サーバーサイドレンダリングとSEOを考えたものです。トランジションの中で重いコンポーネントのツリーをレンダーする場合は、`unmountOnExit` propを有効にして、この既定の動きを変えるとよいかもしれません。

```jsx
<Fade in={false} unmountOnExit />
```

性能の最適化はどれもそうですが、これで何でも解決するわけではありません。まずボトルネックを特定し、それからこれらの最適化の方法を試してください。

# APIリファレンス

## ClickAwayListener API

ReactのClickAwayListenerコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Click-Away Listener](https://mui.com/material-ui/react-click-away-listener/)
- [Menu](https://mui.com/material-ui/react-menu/)

### インポート（Import）
```jsx
import ClickAwayListener from '@mui/material/ClickAwayListener';
// or
import { ClickAwayListener } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

ドキュメントのどこかで、その要素の外側で起きたクリックのイベントを待ち受けます。たとえば、ページのほかの場所がクリックされたらメニューを隠したいときに使います。

### Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 包まれる要素です。この要素は[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| onClickAway\* | func | \- | 「要素の外側のクリック」のイベントを検出したときに呼ばれるコールバックです。 |
| disableReactTree | bool | false | trueの場合、Reactのツリーを無視して、DOMのツリーだけを見ます。このpropは、ポータルで描画された要素の扱いを変えます。 |
| mouseEvent | 'onClick'\| 'onMouseDown'\| 'onMouseUp'\| 'onPointerDown'\| 'onPointerUp'\| false | 'onClick' | 待ち受けるマウスのイベントです。falseを渡すと待ち受けを無効にできます。 |
| touchEvent | 'onTouchEnd'\| 'onTouchStart'\| false | 'onTouchEnd' | 待ち受けるタッチのイベントです。falseを渡すと待ち受けを無効にできます。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ClickAwayListener/ClickAwayListener.tsx)を見ることを検討してください。

## Collapse API

ReactのCollapseコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](https://mui.com/material-ui/react-card/)
- [Lists](https://mui.com/material-ui/react-list/)
- [Transitions](https://mui.com/material-ui/transitions/)

### インポート（Import）
```jsx
import Collapse from '@mui/material/Collapse';
// or
import { Collapse } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

Collapseトランジションは、[縦のステッパー](https://mui.com/material-ui/react-stepper/#vertical-stepper)のStepContentコンポーネントで使われています。

### Props
[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| addEndListener | func | \- | トランジションの終了を判定する独自のトリガーを追加します。トランジションが終わったことの判定に独自のロジックが要るときに使います。注意：タイムアウトを指定している場合は、代わりの手段としてタイムアウトも引き続き使われます。シグネチャ:function(node: HTMLElement, done: Function) => void。node：トランジションしているDOMノードです。done：トランジションが終わったときにこれを呼び出します。 |
| children | node | \- | 折りたたむ内容のノードです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| collapsedSize | number\| string | '0px' | 折りたたんだときのコンテナーの幅（横の場合）または高さ（縦の場合）です。 |
| component | element type | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。このコンポーネントは[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| disablePrefersReducedMotion | bool | false | trueの場合、トランジションはtheme.motion.reducedMotionを無視し、通常のタイミングを保ちます。 |
| easing | { enter?: string, exit?: string }\| string | \- | トランジションのタイミング関数です。1つのイージングを指定することも、enterとexitの値を持つオブジェクトを指定することもできます。 |
| in | bool | \- | trueの場合、コンポーネントはトランジションしながら表示されます。 |
| orientation | 'horizontal'\| 'vertical' | 'vertical' | トランジションの向きです。 |
| slotProps | { root?: func\| object, wrapper?: func\| object, wrapperInner?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { root?: elementType, wrapper?: elementType, wrapperInner?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| timeout | 'auto'\| number\| { appear?: number, enter?: number, exit?: number } | duration.standard | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。'auto'にすると、高さからトランジションの時間を自動で計算します。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Collapseでもreact-transition-groupの[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiCollapse`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiCollapse-root | 'div' | ルートをレンダーするコンポーネントです。 |
| wrapper | .MuiCollapse-wrapper | 'div' | ラッパーを描画するコンポーネントです。 |
| wrapperInner | .MuiCollapse-wrapperInner | 'div' | 内側のラッパーを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiCollapse-entered | entered | トランジションが入り終わったときに、ルート要素に適用されるスタイルです。 |
| .MuiCollapse-hidden | hidden | トランジションが出終わり、かつcollapsedSize \= 0pxのときに、ルート要素に適用されるスタイルです。 |
| .MuiCollapse-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用される状態のクラスです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Collapse/Collapse.js)を見ることを検討してください。

## Fade API

ReactのFadeコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Transitions](https://mui.com/material-ui/transitions/)

### インポート（Import）
```jsx
import Fade from '@mui/material/Fade';
// or
import { Fade } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

Fadeトランジションは、[Modal](https://mui.com/material-ui/react-modal/)コンポーネントで使われています。

### Props
[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 子の中身となる単一の要素です。この要素は[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| addEndListener | func | \- | トランジションの終了を判定する独自のトリガーを追加します。トランジションが終わったことの判定に独自のロジックが要るときに使います。注意：タイムアウトを指定している場合は、代わりの手段としてタイムアウトも引き続き使われます。シグネチャ:function(node: HTMLElement, done: Function) => void。node：トランジションしているDOMノードです。done：トランジションが終わったときにこれを呼び出します。 |
| appear | bool | true | inもtrueの場合に、最初のマウントのときにenterのトランジションを行います。この動作を無効にするにはfalseにします。 |
| disablePrefersReducedMotion | bool | false | trueの場合、トランジションはtheme.motion.reducedMotionを無視し、通常のタイミングを保ちます。 |
| easing | { enter?: string, exit?: string }\| string | \- | トランジションのタイミング関数です。1つのイージングを指定することも、enterとexitの値を持つオブジェクトを指定することもできます。 |
| in | bool | \- | trueの場合、コンポーネントはトランジションしながら表示されます。 |
| timeout | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Fadeでもreact-transition-groupの[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Fade/Fade.js)を見ることを検討してください。

## Grow API

ReactのGrowコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Popover](https://mui.com/material-ui/react-popover/)
- [Transitions](https://mui.com/material-ui/transitions/)

### インポート（Import）
```jsx
import Grow from '@mui/material/Grow';
// or
import { Grow } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

Growトランジションは、[Tooltip](https://mui.com/material-ui/react-tooltip/)と[Popover](https://mui.com/material-ui/react-popover/)のコンポーネントで使われています。

### Props
[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 子の中身となる単一の要素です。この要素は[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| addEndListener | func | \- | トランジションの終了を判定する独自のトリガーを追加します。トランジションが終わったことの判定に独自のロジックが要るときに使います。注意：タイムアウトを指定している場合は、代わりの手段としてタイムアウトも引き続き使われます。シグネチャ:function(node: HTMLElement, done: Function) => void。node：トランジションしているDOMノードです。done：トランジションが終わったときにこれを呼び出します。 |
| appear | bool | true | inもtrueの場合に、最初のマウントのときにenterのトランジションを行います。この動作を無効にするにはfalseにします。 |
| disablePrefersReducedMotion | bool | false | trueの場合、トランジションはtheme.motion.reducedMotionを無視し、通常のタイミングを保ちます。 |
| easing | { enter?: string, exit?: string }\| string | \- | トランジションのタイミング関数です。1つのイージングを指定することも、enterとexitの値を持つオブジェクトを指定することもできます。 |
| in | bool | \- | trueの場合、コンポーネントはトランジションしながら表示されます。 |
| timeout | 'auto'\| number\| { appear?: number, enter?: number, exit?: number } | 'auto' | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。'auto'にすると、高さからトランジションの時間を自動で計算します。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Growでもreact-transition-groupの[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Grow/Grow.js)を見ることを検討してください。

## NoSsr API

ReactのNoSsrコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [No SSR](https://mui.com/material-ui/react-no-ssr/)

### インポート（Import）
```jsx
import NoSsr from '@mui/material/NoSsr';
// or
import { NoSsr } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

NoSsrは、コンポーネントを意図してサーバーサイドレンダリング（SSR）の対象から外します。

このコンポーネントは、いろいろな場面で役に立ちます。

- SSRに対応していない壊れた依存関係を回避する手段として。
- 画面の最初に見える部分（above the fold）だけをレンダーして、クライアントでの最初の描画までの時間（time-to-first paint）を短くする。
- サーバーでのレンダーの時間を減らす。
- サーバーの負荷が高すぎるときに、サービスの機能を落として運用する（service degradation）。

### Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | ノードを囲むことができます。 |
| defer | bool | false | trueの場合、コンポーネントはサーバーサイドレンダリングを防ぐだけでなく、子要素のレンダーを別の画面のフレームまで遅らせます。 |
| fallback | node | null | 表示する代わりの内容です。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/NoSsr/NoSsr.tsx)を見ることを検討してください。

## Popover API

ReactのPopoverコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Menu](https://mui.com/material-ui/react-menu/)
- [Popover](https://mui.com/material-ui/react-popover/)

### インポート（Import）
```jsx
import Popover from '@mui/material/Popover';
// or
import { Popover } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Modal](https://mui.com/material-ui/api/modal/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| open\* | bool | \- | trueの場合、コンポーネントが表示されます。 |
| action | ref | \- | 命令的な操作のためのrefです。今はupdatePosition()の操作にだけ対応しています。 |
| anchorEl | HTML element\| func | \- | HTML要素、[PopoverVirtualElement](https://mui.com/material-ui/react-popover/#virtual-element)、またはそのどちらかを返す関数です。ポップオーバーの位置を決めるのに使います。 |
| anchorOrigin | { horizontal: 'center'\| 'left'\| 'right'\| number, vertical: 'bottom'\| 'center'\| 'top'\| number } | { vertical: 'top', horizontal: 'left', } | アンカー上の、ポップオーバーのanchorElが付く点です。anchorReferenceが'anchorPosition'のときは使われません。選べる値: vertical: \[top, center, bottom\]; horizontal: \[left, center, right\]。 |
| anchorPosition | { left: number, top: number } | \- | ポップオーバーの位置を設定するのに使える位置です。座標はアプリケーションのクライアント領域を基準にします。 |
| anchorReference | 'anchorEl'\| 'anchorPosition'\| 'none' | 'anchorEl' | ポップオーバーの位置を決めるときに、どのアンカーのpropを参照するかを決めます。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#popover-api)を参照してください。 |
| container | HTML element\| func | \- | HTML要素、コンポーネントのインスタンス、またはそのどちらかを返す関数です。containerはModalコンポーネントに渡されます。既定ではanchorElの最上位のdocumentオブジェクトのbodyを使うので、ほとんどの場合はdocument.bodyになります。 |
| disableAutoFocus | bool | false | trueの場合、モーダルは開いたときに自動で自身にフォーカスを移さず、閉じたときに最後にフォーカスされていた要素へフォーカスを戻しません。disableAutoFocus propを持つモーダルの子とも正しく動きます。スクリーンリーダーなどの支援技術にとってモーダルが使いにくくなるため、通常はtrueにするべきではありません。 |
| disableScrollLock | bool | false | スクロールのロックの動作を無効にします。 |
| elevation | integer | 8 | ポップオーバーのエレベーションです。 |
| marginThreshold | number | 16 | ポップオーバーがウィンドウの端にどこまで近づいて表示されてよいかを指定します。nullの場合、ポップオーバーの位置はウィンドウで制限されません。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。reason引数を使って、onCloseへの対応を変えることもできます。 |
| slotProps | { backdrop?: func\| object, paper?: func\| object, root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { backdrop?: elementType, paper?: elementType, root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transformOrigin | { horizontal: 'center'\| 'left'\| 'right'\| number, vertical: 'bottom'\| 'center'\| 'top'\| number } | { vertical: 'top', horizontal: 'left', } | ポップオーバー上の、アンカーの基準点に付く点です。選べる値: vertical: \[top, center, bottom, x(px)\]; horizontal: \[left, center, right, x(px)\]。 |
| transitionDuration | 'auto'\| number\| { appear?: number, enter?: number, exit?: number } | 'auto' | 'auto'にすると、高さに応じてトランジションの時間を自動で計算します。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Popoverでも[Modal](https://mui.com/material-ui/api/modal/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiPopover-root | Modal | rootスロットに使うコンポーネントです。 |
| paper | .MuiPopover-paper | Paper | paperスロットに使うコンポーネントです。 |
| transition |  | Grow | transitionスロットに使うコンポーネントです。 |
| backdrop |  | Backdrop | backdropスロットに使うコンポーネントです。 |

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Popover/Popover.js)を見ることを検討してください。

## Popper API

ReactのPopperコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)
- [Menu](https://mui.com/material-ui/react-menu/)
- [Popper](https://mui.com/material-ui/react-popper/)

### インポート（Import）
```jsx
import Popper from '@mui/material/Popper';
// or
import { Popper } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| open\* | bool | \- | trueの場合、コンポーネントが表示されます。 |
| anchorEl | HTML element\| object\| func | \- | HTML要素、[virtualElement](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/virtual-elements.md)、またはそのどちらかを返す関数です。ポッパーの位置を決めるのに使います。戻り値はPopperのインスタンスの参照オブジェクトとして渡されます。 |
| children | node\| func | \- | Popperのレンダー関数、またはノードです。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| container | HTML element\| func | \- | HTML要素、またはHTML要素を返す関数です。ポータルの子は、このコンテナに追加されます。コールバックを渡すこともでき、その場合はReactのレイアウトエフェクトの中で呼ばれます。これにより、refからコンテナを設定でき、サーバーサイドレンダリングも可能になります。既定ではトップレベルのdocumentオブジェクトのbodyを使うので、ほとんどの場合はdocument.bodyです。 |
| disablePortal | bool | false | 子は、親のコンポーネントのDOMの階層の下に置かれます。 |
| keepMounted | bool | false | 子要素を常にDOMに残します。このpropは、SEOが求められる場面や、Popperの応答性を最大にしたいときに役立ちます。 |
| modifiers | Array<{ data?: object, effect?: func, enabled?: bool, fn?: func, name?: any, options?: object, phase?: 'afterMain'\| 'afterRead'\| 'afterWrite'\| 'beforeMain'\| 'beforeRead'\| 'beforeWrite'\| 'main'\| 'read'\| 'write', requires?: Array<string>, requiresIfExists?: Array<string> }> | \- | Popper.jsは「プラグインに似た」構成になっていて、機能のほとんどは完全に閉じた「modifier」になっています。modifierは、Popper.jsがポッパーの位置を計算するたびに呼ばれる関数です。そのため、処理が詰まらないよう、modifierはとても速く動く必要があります。modifierの作り方は、[modifierのドキュメントを読んでください](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/modifiers/index.md)。 |
| placement | 'auto-end'\| 'auto-start'\| 'auto'\| 'bottom-end'\| 'bottom-start'\| 'bottom'\| 'left-end'\| 'left-start'\| 'left'\| 'right-end'\| 'right-start'\| 'right'\| 'top-end'\| 'top-start'\| 'top' | 'bottom' | Popperの配置です。 |
| popperOptions | { modifiers?: array, onFirstUpdate?: func, placement?: 'auto-end'\| 'auto-start'\| 'auto'\| 'bottom-end'\| 'bottom-start'\| 'bottom'\| 'left-end'\| 'left-start'\| 'left'\| 'right-end'\| 'right-start'\| 'right'\| 'top-end'\| 'top-start'\| 'top', strategy?: 'absolute'\| 'fixed' } | {} | [Popper.js](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/constructors.md#options)のインスタンスに渡すオプションです。 |
| popperRef | ref | \- | 使われているpopperのインスタンスを指すrefです。 |
| slotProps | { root?: func\| object } | {} | Popperの中の各スロットに使うpropsです。 |
| slots | { root?: elementType } | {} | Popperの中の各スロットに使うコンポーネントです。HTML要素を使う場合は文字列を、そうでなければコンポーネントを渡します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transition | bool | false | react-transition-groupのTransitionコンポーネントへの対応を助けます。 |

`ref`はルート要素に渡されます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiPopper-root | root | ルート要素に適用されるクラス名です。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Popper/Popper.tsx)を見ることを検討してください。

## Portal API

ReactのPortalコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Portal](https://mui.com/material-ui/react-portal/)

### インポート（Import）
```jsx
import Portal from '@mui/material/Portal';
// or
import { Portal } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

ポータルを使うと、親のコンポーネントのDOMの階層の外にあるDOMのノードに、正式な方法で子要素をレンダーできます。

### Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | コンテナーの中に描画するchildrenです。 |
| container | HTML element\| func | \- | HTML要素、またはHTML要素を返す関数です。ポータルの子は、このコンテナに追加されます。コールバックを渡すこともでき、その場合はReactのレイアウトエフェクトの中で呼ばれます。これにより、refからコンテナを設定でき、サーバーサイドレンダリングも可能になります。既定ではトップレベルのdocumentオブジェクトのbodyを使うので、ほとんどの場合はdocument.bodyです。 |
| disablePortal | bool | false | 子は、親のコンポーネントのDOMの階層の下に置かれます。 |

このコンポーネントはrefを保持できません。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Portal/Portal.tsx)を見ることを検討してください。

## Slide API

ReactのSlideコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Dialog](https://mui.com/material-ui/react-dialog/)
- [Transitions](https://mui.com/material-ui/transitions/)

### インポート（Import）
```jsx
import Slide from '@mui/material/Slide';
// or
import { Slide } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

Slideトランジションは、[Drawer](https://mui.com/material-ui/react-drawer/)コンポーネントで使われています。

### Props
[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 子の中身となる単一の要素です。この要素は[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| addEndListener | func | \- | トランジションの終了を判定する独自のトリガーを追加します。トランジションが終わったことの判定に独自のロジックが要るときに使います。注意：タイムアウトを指定している場合は、代わりの手段としてタイムアウトも引き続き使われます。シグネチャ:function(node: HTMLElement, done: Function) => void。node：トランジションしているDOMノードです。done：トランジションが終わったときにこれを呼び出します。 |
| appear | bool | true | inもtrueの場合に、最初のマウントのときにenterのトランジションを行います。この動作を無効にするにはfalseにします。 |
| container | HTML element\| func | \- | HTML要素、またはそれを返す関数です。Slideがどこから移動してくるかの基準となるコンテナを決めるのに使います。 |
| direction | 'down'\| 'left'\| 'right'\| 'up' | 'down' | 子ノードが入ってくる方向です。 |
| disablePrefersReducedMotion | bool | false | trueの場合、トランジションはtheme.motion.reducedMotionを無視し、通常のタイミングを保ちます。 |
| easing | { enter?: string, exit?: string }\| string | { enter: theme.transitions.easing.easeOut, exit: theme.transitions.easing.sharp, } | トランジションのタイミング関数です。1つのイージングを指定することも、enterとexitの値を持つオブジェクトを指定することもできます。 |
| in | bool | \- | trueの場合、コンポーネントはトランジションしながら表示されます。 |
| timeout | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Slideでもreact-transition-groupの[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Slide/Slide.js)を見ることを検討してください。

## Zoom API

ReactのZoomコンポーネントのAPIリファレンスです。このモジュールが公開するprops、CSS、そのほかのAPIを説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Transitions](https://mui.com/material-ui/transitions/)

### インポート（Import）
```jsx
import Zoom from '@mui/material/Zoom';
// or
import { Zoom } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

Zoomトランジションは、[Button](https://mui.com/material-ui/react-floating-action-button/#animation)コンポーネントの浮かぶバリアントに使えます。

### Props
[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 子の中身となる単一の要素です。この要素は[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| addEndListener | func | \- | トランジションの終了を判定する独自のトリガーを追加します。トランジションが終わったことの判定に独自のロジックが要るときに使います。注意：タイムアウトを指定している場合は、代わりの手段としてタイムアウトも引き続き使われます。シグネチャ:function(node: HTMLElement, done: Function) => void。node：トランジションしているDOMノードです。done：トランジションが終わったときにこれを呼び出します。 |
| appear | bool | true | inもtrueの場合に、最初のマウントのときにenterのトランジションを行います。この動作を無効にするにはfalseにします。 |
| disablePrefersReducedMotion | bool | false | trueの場合、トランジションはtheme.motion.reducedMotionを無視し、通常のタイミングを保ちます。 |
| easing | { enter?: string, exit?: string }\| string | \- | トランジションのタイミング関数です。1つのイージングを指定することも、enterとexitの値を持つオブジェクトを指定することもできます。 |
| in | bool | \- | trueの場合、コンポーネントはトランジションしながら表示されます。 |
| timeout | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Zoomでもreact-transition-groupの[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Zoom/Zoom.js)を見ることを検討してください。
