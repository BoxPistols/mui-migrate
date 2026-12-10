---
title: "Checkbox（チェックボックス）"
original: "Checkbox"
---

# チェックボックス（Checkbox）

<p class="description">チェックボックスを使うと、利用者は組の中から1つ以上の項目を選べます。</p>

チェックボックスは、選択肢をオンにしたりオフにしたりするのに使えます。

複数の選択肢をリストで表示する場合は、オン・オフのスイッチの代わりにチェックボックスを使うと、場所を節約できます。選択肢が1つだけの場合は、チェックボックスを避け、オン・オフのスイッチを使ってください。

:::annot
このページの要点
- ラベルは`FormControlLabel`で付け、複数のチェックボックスは`FormGroup`でまとめます
- 制御された使い方では、`checked`と`onChange`を渡します
- 見た目だけの第3の状態として、未確定（indeterminate）を表示できます
- ラベルを使えないときは、`slotProps.input`で`aria-label`などをinput要素に付けます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 基本のチェックボックス（Basic checkboxes）

{{"demo": "Checkboxes.js"}}

## ラベル（Label）

`FormControlLabel`コンポーネントを使うと、`Checkbox`にラベルを付けられます。

{{"demo": "CheckboxLabels.js"}}

## 大きさ（Size）

チェックボックスの大きさを変えるには、`size` propを使うか、SVGのアイコンのフォントの大きさをカスタマイズします。

{{"demo": "SizeCheckboxes.js"}}

## 色（Color）

{{"demo": "ColorCheckboxes.js"}}

## アイコン（Icon）

{{"demo": "IconCheckboxes.js"}}

## 制御された使い方（Controlled）

`checked`と`onChange`のpropsで、チェックボックスを制御できます。

{{"demo": "ControlledCheckbox.js"}}

## 未確定（Indeterminate）

フォームの中で、チェックボックスのinputが持てる状態は、チェックありとチェックなしの2つだけです。値を送信するか、しないかのどちらかです。見た目の上では、チェックボックスは、チェックあり、チェックなし、未確定の3つの状態を取れます。

未確定のアイコンは、`indeterminateIcon` propで変えられます。

{{"demo": "IndeterminateCheckbox.js"}}

:::warning
未確定を設定したとき、`checked` propの値は、フォームで送信される値にしか影響しません。アクセシビリティやUXには影響しません。
:::

:::annot
補足：未確定の状態は`indeterminate` propで設定します。`true`にすると、ネイティブのinput要素も未確定の状態になり、input要素には`data-indeterminate`属性が付きます（根拠：MUI v9.6.0のCheckboxの型と実装）。
:::

## FormGroup

`FormGroup`は、選択のコントロールのコンポーネントをまとめるのに役立つラッパーです。

{{"demo": "CheckboxesGroup.js"}}

## ラベルの位置（Label placement）

ラベルの位置を変えられます。

{{"demo": "FormControlLabelPosition.js"}}

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)を見てください。

{{"demo": "CustomizedCheckbox.js"}}

着想を得たい場合は、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/checkbox)を見てください。

## 使いどころ（When to use）

- [チェックボックスとラジオボタンの比較](https://www.nngroup.com/articles/checkboxes-vs-radio-buttons/)
- [チェックボックスとスイッチの比較](https://uxplanet.org/checkbox-vs-toggle-switch-7fc6e83f10b8)

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/）

- すべてのフォームのコントロールにはラベルが必要です。ラジオボタン、チェックボックス、スイッチも同じです。ほとんどの場合、`<label>`要素（[FormControlLabel](/material-ui/api/form-control-label/)）を使ってラベルを付けます。
- ラベルを使えない場合は、inputのコンポーネントに直接属性を付ける必要があります。この場合は、追加の属性（たとえば`aria-label`、`aria-labelledby`、`title`）を`slotProps.input` propで設定できます。

```jsx
<Checkbox
  value="checkedA"
  slotProps={{
    input: { 'aria-label': 'Checkbox A' },
  }}
/>
```
