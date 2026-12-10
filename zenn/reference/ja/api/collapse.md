---
title: "Collapse API"
original: "Collapse API"
---

# Collapse API

ReactのCollapseコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Card](/material-ui/react-card/)
- [Lists](/material-ui/react-list/)
- [Transitions](/material-ui/transitions/)

## インポート（Import）
```jsx
import Collapse from '@mui/material/Collapse';
// or
import { Collapse } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


Collapseトランジションは、[縦のステッパー](/material-ui/react-stepper/#vertical-stepper)のStepContentコンポーネントで使われています。

## Props
[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| addEndListener | func | \- | トランジションの終了を判定する独自のトリガーを追加します。トランジションが終わったことの判定に独自のロジックが要るときに使います。注意：タイムアウトを指定している場合は、代わりの手段としてタイムアウトも引き続き使われます。シグネチャ:function(node: HTMLElement, done: Function) => void。node：トランジションしているDOMノードです。done：トランジションが終わったときにこれを呼び出します。 |
| children | node | \- | 折りたたむ内容のノードです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| collapsedSize | number\| string | '0px' | 折りたたんだときのコンテナーの幅（横の場合）または高さ（縦の場合）です。 |
| component | element type | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。このコンポーネントは[refを保持できる必要があります](/material-ui/guides/composition/#caveat-with-refs)。 |
| disablePrefersReducedMotion | bool | false | trueの場合、トランジションはtheme.motion.reducedMotionを無視し、通常のタイミングを保ちます。 |
| easing | { enter?: string, exit?: string }\| string | \- | トランジションのタイミング関数です。1つのイージングを指定することも、enterとexitの値を持つオブジェクトを指定することもできます。 |
| in | bool | \- | trueの場合、コンポーネントはトランジションしながら表示されます。 |
| orientation | 'horizontal'\| 'vertical' | 'vertical' | トランジションの向きです。 |
| slotProps | { root?: func\| object, wrapper?: func\| object, wrapperInner?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { root?: elementType, wrapper?: elementType, wrapperInner?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| timeout | 'auto'\| number\| { appear?: number, enter?: number, exit?: number } | duration.standard | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。'auto'にすると、高さからトランジションの時間を自動で計算します。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、Collapseでもreact-transition-groupの[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

### テーマの既定のprops（Theme default props）
`MuiCollapse`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiCollapse-root | 'div' | ルートをレンダーするコンポーネントです。 |
| wrapper | .MuiCollapse-wrapper | 'div' | ラッパーを描画するコンポーネントです。 |
| wrapperInner | .MuiCollapse-wrapperInner | 'div' | 内側のラッパーを描画するコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiCollapse-entered | entered | トランジションが入り終わったときに、ルート要素に適用されるスタイルです。 |
| .MuiCollapse-hidden | hidden | トランジションが出終わり、かつcollapsedSize \= 0pxのときに、ルート要素に適用されるスタイルです。 |
| .MuiCollapse-horizontal | horizontal | orientation="horizontal"の場合に、ルート要素に適用される状態のクラスです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Collapse/Collapse.js)を見ることを検討してください。
