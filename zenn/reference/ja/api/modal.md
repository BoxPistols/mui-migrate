---
title: "Modal API"
original: "Modal API"
---

# Modal API

ReactのModalコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Modal](/material-ui/react-modal/)

## インポート（Import）
```jsx
import Modal from '@mui/material/Modal';
// or
import { Modal } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


Modalは、次のコンポーネントが使っている低いレベルの仕組みです。

- [Dialog](/material-ui/api/dialog/)
- [Drawer](/material-ui/api/drawer/)
- [Menu](/material-ui/api/menu/)
- [Popover](/material-ui/api/popover/)

モーダルのダイアログを作るなら、Modalを直接使うより[Dialog](/material-ui/api/dialog/)コンポーネントを使うほうがよいでしょう。

このコンポーネントは、多くの考え方を[react-overlays](https://react-bootstrap.github.io/react-overlays/#modals)と共有しています。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 子の中身となる単一の要素です。この要素は[refを保持できる必要があります](/material-ui/guides/composition/#caveat-with-refs)。 |
| open\* | bool | \- | trueの場合、コンポーネントが表示されます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#classes)を参照してください。 |
| closeAfterTransition | bool | false | trueにすると、Modalは入れ子のTransitionが終わるのを待ってから閉じます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| container | HTML element\| func | \- | HTML要素、またはHTML要素を返す関数です。ポータルの子は、このコンテナに追加されます。コールバックを渡すこともでき、その場合はReactのレイアウトエフェクトの中で呼ばれます。これにより、refからコンテナを設定でき、サーバーサイドレンダリングも可能になります。既定ではトップレベルのdocumentオブジェクトのbodyを使うので、ほとんどの場合はdocument.bodyです。 |
| disableAutoFocus | bool | false | trueの場合、モーダルは開いたときに自動で自身にフォーカスを移さず、閉じたときに最後にフォーカスされていた要素へフォーカスを戻しません。disableAutoFocus propを持つモーダルの子とも正しく動きます。スクリーンリーダーなどの支援技術にとってモーダルが使いにくくなるため、通常はtrueにするべきではありません。 |
| disableEnforceFocus | bool | false | trueの場合、モーダルが開いている間も、フォーカスがモーダルの外へ出るのを防ぎません。スクリーンリーダーのような支援技術からモーダルを使いにくくするので、ふつうはtrueにしないでください。 |
| disablePortal | bool | false | 子は、親のコンポーネントのDOMの階層の下に置かれます。 |
| disableRestoreFocus | bool | false | trueの場合、モーダルが隠れたりアンマウントされたりしたときに、前にフォーカスしていた要素へフォーカスを戻しません。 |
| disableScrollLock | bool | false | スクロールのロックの動作を無効にします。 |
| hideBackdrop | bool | false | trueの場合、背景（backdrop）をレンダーしません。 |
| keepMounted | bool | false | 子要素を常にDOMに残します。このpropは、SEOが求められる場面や、Modalの応答性を最大にしたいときに役立ちます。 |
| onClose | func | \- | コンポーネントが閉じることを要求したときに呼ばれるコールバックです。reason引数を使って、onCloseへの対応を制御できます。シグネチャ:function(event: object, reason: string) => void。event：コールバックのイベントの発生元です。reason："escapeKeyDown"、"backdropClick"のいずれかです。 |
| onTransitionEnter | func | \- | トランジションのenterのときに呼ばれる関数です。 |
| onTransitionExited | func | \- | トランジションのexitが終わったときに呼ばれる関数です。 |
| slotProps | { backdrop?: func\| object, root?: func\| object } | {} | Modalの中の各スロットに使うpropsです。 |
| slots | { backdrop?: elementType, root?: elementType } | {} | Modalの中の各スロットに使うコンポーネントです。HTML要素を使う場合は文字列を、そうでなければコンポーネントを渡します。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

## スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiModal-root | 'div' | ルートをレンダーするコンポーネントです。 |
| backdrop | .MuiModal-backdrop |  | 背景（backdrop）をレンダーするコンポーネントです。 |

## CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiModal-hidden | hidden | Modalが閉じ終わったときに、ルート要素に適用されるクラス名です。 |


コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Modal/Modal.js)を見ることを検討してください。
