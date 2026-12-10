---
title: "Popper API"
original: "Popper API"
---

# Popper API

ReactのPopperコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Autocomplete](/material-ui/react-autocomplete/)
- [Menu](/material-ui/react-menu/)
- [Popper](/material-ui/react-popper/)

## インポート（Import）
```jsx
import Popper from '@mui/material/Popper';
// or
import { Popper } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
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
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| transition | bool | false | react-transition-groupのTransitionコンポーネントへの対応を助けます。 |

`ref`はルート要素に渡されます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiPopper-root | root | ルート要素に適用されるクラス名です。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Popper/Popper.tsx)を見ることを検討してください。
