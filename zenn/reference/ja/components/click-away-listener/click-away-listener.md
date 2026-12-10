---
title: "ClickAwayListener（外側のクリックの検知）"
original: "Click-Away Listener"
---

# 外側のクリックの検知（Click-Away Listener）

<p class="description">Click-Away Listenerコンポーネントは、子要素の外側でクリックのイベントが起きたことを検知します。</p>

:::annot
このページの要点
- ClickAwayListenerは、子要素の外側のクリックを検知する補助のコンポーネントで、子要素は1つだけ受け取ります
- Portalで別のDOMの階層にレンダーした要素にも対応します
- 既定ではクリックやタッチの終わりに反応し、`mouseEvent`と`touchEvent`で始まりに反応させられます
- 子要素に`role="presentation"`を付けると、スクリーンリーダーが子要素をクリックできると読み上げるのを防げます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader", "design": false}}

## はじめに（Introduction）

Click-Away Listenerは、子要素の外側のクリックのイベントを待ち受ける補助のコンポーネントです（子要素は1つだけしか受け取らないことに注意してください）。利用者がドキュメントのほかの場所をクリックしたときに閉じる必要がある、[Popper](/material-ui/react-popper/)のようなコンポーネントに役立ちます。Click-Away Listenerは、[Portal](/material-ui/react-portal/)コンポーネントにも対応しています。

次のデモは、利用者がページのほかの場所をクリックしたときに、ドロップダウンのメニューを隠す方法を示します。

{{"demo": "ClickAway.js"}}

## 基本（Basics）

### インポート（Import）

```jsx
import ClickAwayListener from '@mui/material/ClickAwayListener';
```

## カスタマイズ（Customization）

### Portalと一緒に使う（Use with Portal）

次のデモは、[Portal](/material-ui/react-portal/)コンポーネントを使い、ドロップダウンをいまのDOMの階層の外にある新しい部分木にレンダーします。

{{"demo": "PortalClickAway.js"}}

### 始まりのイベントを待ち受ける（Listening for leading events）

既定では、Click-Away Listenerコンポーネントは「終わりのイベント」、つまりクリックやタッチの終わりに反応します。

次のデモのように、`mouseEvent`と`touchEvent`のpropsを使うと、「始まりのイベント」（クリックやタッチの始まり）を待ち受けるように設定できます。

:::warning
始まりのイベントを待ち受けるように設定すると、スクロールバーの操作は無視されます。
:::

{{"demo": "LeadingClickAway.js"}}

:::annot
補足：`mouseEvent`には`'onClick'`・`'onMouseDown'`・`'onMouseUp'`・`'onPointerDown'`・`'onPointerUp'`・`false`を、`touchEvent`には`'onTouchStart'`・`'onTouchEnd'`・`false`を渡せます。既定値はそれぞれ`'onClick'`と`'onTouchEnd'`です（根拠：MUI v9.6.0のClickAwayListenerの型）。
:::

## アクセシビリティ（Accessibility）

既定では、Click-Away Listenerは子要素に`onClick`ハンドラーを足します。このため、この`onClick`ハンドラーが子要素そのものには何の効果も持たないのに、スクリーンリーダーが子要素をクリックできると読み上げることがあります。

この動作を防ぐには、子要素に`role="presentation"`を足します。

```tsx
<ClickAwayListener>
  <div role="presentation">
    <h1>non-interactive heading</h1>
  </div>
</ClickAwayListener>
```

これは、FirefoxでNVDAを使うときに警告のメッセージが読み上げられないという既知の問題を直すのにも必要です。詳しくは[このGitHubのissue](https://github.com/mui/material-ui/issues/29080)を見てください。
