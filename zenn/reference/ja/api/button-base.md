---
title: "ButtonBase API"
original: "ButtonBase API"
---

# ButtonBase API

ReactのButtonBaseコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Button](/material-ui/react-button/)

## インポート（Import）
```jsx
import ButtonBase from '@mui/material/ButtonBase';
// or
import { ButtonBase } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


`ButtonBase`に含まれるスタイルはできるだけ少なくしてあります。ボタンを作るための単純な部品として使うことを目的にしています。多くのスタイルのリセットと、フォーカスとリップルの処理を含みます。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | ref | \- | 命令的な操作のためのrefです。今はfocusVisible()の操作にだけ対応しています。 |
| centerRipple | bool | false | trueの場合、リップルを中央から広げます。カーソルで操作した位置からは始まりません。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| component | element type | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。このコンポーネントは[refを保持できる必要があります](/material-ui/guides/composition/#caveat-with-refs)。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disableRipple | bool | false | trueの場合、リップルの効果が無効になります。注意：リップルが無いと、既定では:focus-visibleのスタイルがありません。.Mui-focusVisibleクラスで別のスタイルを当てて、要素を必ず強調してください。 |
| disableTouchRipple | bool | false | trueの場合、タッチのリップルの効果を無効にします。 |
| focusRipple | bool | false | trueの場合、土台のボタンにキーボードでフォーカスしたときのリップルを付けます。 |
| focusVisibleClassName | string | \- | このpropは、キーボードのフォーカスがどの要素にあるかを見分けやすくします。要素がキーボードの操作でフォーカスを得たときに、このクラス名が適用されます。[CSSの:focus-visibleセレクター](https://drafts.csswg.org/selectors-4/#the-focus-visible-pseudo)のポリフィルです。この機能を使う理由は[こちらで説明しています](https://github.com/WICG/focus-visible/blob/HEAD/explainer.md)。必要なら、[ポリフィルを使って](https://github.com/WICG/focus-visible)ほかのコンポーネントにfocus-visibleクラスを適用できます。 |
| href | any | \- | ボタンを押したときのリンク先のURLです。指定すると、ルートのノードにa要素を使います。 |
| LinkComponent | elementType | 'a' | href propが渡されたときに、リンクを描画するのに使うコンポーネントです。 |
| nativeButton | bool | \- | componentまたはslots propにReactコンポーネントを渡すときに、その独自のコンポーネントがネイティブの<button>要素を描画することが想定されるかどうかです。 |
| onFocusVisible | func | \- | コンポーネントがキーボードでフォーカスされたときに呼ばれるコールバックです。onFocusのコールバックも呼ばれます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |
| tabIndex | number | 0 | ルート要素のtabIndexです。 |
| TouchRippleProps | object | \- | TouchRipple要素に適用されるpropsです。 |
| touchRippleRef | func\| { current?: { pulsate: func, start: func, stop: func } } | \- | TouchRipple要素を指すrefです。 |
| type | string | 'button' | button要素とa要素に適用するHTMLの[type](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#type)属性です。ネイティブでないボタンを描画するときは無視されます。 |

`ref`はルート要素に渡されます。

### テーマの既定のprops（Theme default props）
`MuiButtonBase`を使うと、このコンポーネントの既定のpropsを[テーマで](/material-ui/customization/theme-components/#theme-default-props)変更できます。

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされたときに、ルート要素に適用される状態のクラスです。 |
| .MuiButtonBase-root | root | ルート要素に適用されるスタイルです。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/ButtonBase/ButtonBase.js)を見ることを検討してください。
