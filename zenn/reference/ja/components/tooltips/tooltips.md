---
title: "Tooltip（ツールチップ）"
original: "Tooltip"
---

# ツールチップ（Tooltip）

<p class="description">ツールチップは、利用者が要素にホバーしたとき、フォーカスしたとき、またはタップしたときに、情報を伝える文字を表示します。</p>

ツールチップは、表示されると、要素が何であるかを示す文字のラベル（その要素の働きの説明など）を表示します。

:::annot
このページの要点
- Tooltipは、表示する文字を`title`に渡し、対象の要素を子として包んで使います
- 既定では子のラベルになります。子にすでに見えるラベルか`aria-label`があるときは、`describeChild`を付けて説明として使います
- 位置は`placement`の12通りから選び、矢印は`arrow`で付けます
- 無効な要素にはホバーのイベントが届かないので、`span`などのラッパーで包みます
- 表示と非表示の遅れは`enterDelay`と`leaveDelay`で、制御された使い方は`open`・`onOpen`・`onClose`で行います
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 基本のツールチップ（Basic tooltip）

{{"demo": "BasicTooltip.js"}}

## ラベルと説明（Labels and descriptions）

既定では、ツールチップは子の要素のラベルになるだけです。この点は`title`属性と大きく異なります。`title`属性は、子にすでにラベルがあるかどうかによって、子のラベルにも説明にもなります。たとえば次の要素では、`title`はアクセシブルな説明として働きます。

```html
<button title="some more information">A button</button>
```

ツールチップをアクセシブルな説明として働かせたいときは、`describeChild` propを渡します。ツールチップが目に見える唯一のラベルである場合は、`describeChild`を使わないでください。その場合、子にはアクセシブルな名前が無くなり、ツールチップは[WCAG 2.2の達成基準2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)に違反します。ツールチップを表示するきっかけの要素に、見える文字か`aria-label`のどちらかがすでにあるときは、ツールチップを説明として使い、`describeChild` propを渡します。そうでないときは、既定の動きのまま、ツールチップをきっかけの要素のラベルにできます。

{{"demo": "AccessibilityTooltips.js"}}

## 位置を決めたツールチップ（Positioned tooltips）

`Tooltip`には、「placement」（位置）の選択肢が12通りあります。方向を示す矢印は付きません。代わりに、もとの要素から広がる動きで方向を伝えます。

{{"demo": "PositionedTooltips.js"}}

## カスタマイズ（Customization）

このコンポーネントをカスタマイズする例をいくつか示します。カスタマイズについては、[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)で詳しく説明しています。

{{"demo": "CustomizedTooltips.js"}}

## 矢印の付いたツールチップ（Arrow tooltips）

`arrow` propを使うと、ツールチップに、どの要素を指しているかを示す矢印を付けられます。

{{"demo": "ArrowTooltips.js"}}

## 基準の要素からの距離（Distance from anchor）

ツールチップと基準の要素の間の距離を調整するには、`slotProps` propでポッパーの[offset](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/modifiers/offset.md)を変えます。

{{"demo": "TooltipOffset.js"}}

代わりに、`slotProps` propでポッパーのmarginを変えることもできます。

{{"demo": "TooltipMargin.js"}}

## 独自の子の要素（Custom child element）

ツールチップは、子の要素にDOMのイベントリスナーを付ける必要があります。子が独自のReact要素の場合は、その要素がpropsを中のDOM要素に展開して渡すようにしてください。

```jsx
const MyComponent = React.forwardRef(function MyComponent(props, ref) {
  //  Spread the props to the underlying DOM element.
  return (
    <div {...props} ref={ref}>
      Bin
    </div>
  );
});

// ...

<Tooltip title="Delete">
  <MyComponent />
</Tooltip>;
```

子にクラスコンポーネントを使う場合は、refが中のDOM要素に転送されるようにする必要もあります（クラスコンポーネント自体へのrefでは動きません）。

```jsx
class MyComponent extends React.Component {
  render() {
    const { innerRef, ...props } = this.props;
    //  Spread the props to the underlying DOM element.
    return (
      <div {...props} ref={innerRef}>
        Bin
      </div>
    );
  }
}

// Wrap MyComponent to forward the ref as expected by Tooltip
const WrappedMyComponent = React.forwardRef(function WrappedMyComponent(props, ref) {
  return <MyComponent {...props} innerRef={ref} />;
});

// ...

<Tooltip title="Delete">
  <WrappedMyComponent />
</Tooltip>;
```

## 表示のきっかけ（Triggers）

ツールチップを表示させるイベントの種類を決められます。

`enterTouchDelay` propの既定値が`700`msなので、タッチで表示するには長押しが必要です。

{{"demo": "TriggersTooltips.js"}}

## 制御されたツールチップ（Controlled tooltips）

`open`、`onOpen`、`onClose`のpropsを使うと、ツールチップの動きを制御できます。

{{"demo": "ControlledTooltips.js"}}

## 幅を変える（Variable width）

`Tooltip`は既定で、読みやすいように長い文字を折り返します。

{{"demo": "VariableWidth.js"}}

## 操作できるツールチップ（Interactive）

ツールチップは既定で操作できます（[WCAG 2.2の達成基準1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html)を満たすためです）。`leaveDelay`の時間が過ぎる前に利用者がツールチップにホバーすると、ツールチップは閉じません。`disableInteractive`を渡すと、この動きを無効にできます（その場合、レベルAAに必要なこの達成基準を満たさなくなります）。

{{"demo": "NonInteractiveTooltips.js"}}

## 無効な要素（Disabled elements）

既定では、`<button>`のような無効な要素は利用者の操作に反応しないので、ホバーのような通常のイベントでは`Tooltip`が表示されません。無効な要素に対応するには、`span`のような簡単なラッパー要素を足します。

:::warning
Safariで動かすには、ツールチップのラッパーの下に、displayがblockの要素かflexのアイテムが少なくとも1つ必要です。
:::

{{"demo": "DisabledTooltips.js"}}

:::warning
`ButtonBase`を継承したMaterial UIのコンポーネントではないもの（たとえばネイティブの`<button>`要素）を包む場合は、無効のときに、その要素にCSSのプロパティー「pointer-events: none;」も足してください。
:::

```jsx
<Tooltip describeChild title="You don't have permission to do this">
  <span>
    <button disabled={disabled} style={disabled ? { pointerEvents: 'none' } : {}}>
      A disabled button
    </button>
  </span>
</Tooltip>
```

## トランジション（Transitions）

別のトランジションを使うには、`slots.transition`と`slotProps.transition`を使います。

{{"demo": "TransitionsTooltips.js"}}

## カーソルを追う（Follow cursor）

`followCursor={true}`を設定すると、ツールチップがカーソルを追うようにできます。

{{"demo": "FollowCursorTooltips.js"}}

## 仮想の要素（Virtual element）

独自の配置を実装する必要があるときは、`anchorEl` propを使えます。`anchorEl` propの値には、偽のDOM要素への参照を渡せます。[`VirtualElement`](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/virtual-elements.md)の形をしたオブジェクトを作る必要があります。

{{"demo": "AnchorElTooltips.js"}}

## 表示と非表示（Showing and hiding）

ツールチップは通常、利用者のマウスが要素にホバーするとすぐに表示され、マウスが離れるとすぐに隠れます。`enterDelay`と`leaveDelay`のpropsで、表示や非表示に遅れを付けられます。

モバイルでは、利用者が要素を長押しするとツールチップが表示され、1500ms後に隠れます。この機能は`disableTouchListener` propで無効にできます。

{{"demo": "DelayTooltips.js"}}

## アクセシビリティ（Accessibility）

（WAI-ARIA：https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/）

ツールチップは、すべての利用者が表示させられるように、フォーカスでき、ホバーできる、表示のきっかけの要素（ボタンなど）を包むようにします。ツールチップは表示されると、自動できっかけの要素に結び付きます。きっかけの要素には、ツールチップの内容がラベルか説明として付きます。ただし、ツールチップの内容を、途中で切れた内容の全文の代わりとして使わないでください。
