---
title: "Radio Group（ラジオグループ）"
original: "Radio Group"
---

# ラジオグループ（Radio Group）

<p class="description">Radio Groupを使うと、利用者は選択肢の集まりから1つを選べます。</p>

利用者がすべての選択肢を見る必要があるときは、ラジオボタンを使います。選択肢をたたんでおけるなら、場所を取らない[Selectコンポーネント](/material-ui/react-select/)を使うことを検討してください。

ラジオボタンでは、最もよく使われる選択肢を既定で選んでおくべきです。

:::annot
このページの要点
- `RadioGroup`は`Radio`をまとめるラッパーで、扱いやすいAPIとグループのキーボード操作を備えます
- 横に並べるには`row`、制御するには`value`と`onChange`を使います
- ラベルの位置は`FormControlLabel`の`labelPlacement`で変えます
- `useRadioGroup()`フックで、親のラジオグループのコンテキストの値を読めます
- ラベルを置けないときは、`slotProps.input`で`aria-label`などを入力要素に付けます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## ラジオグループ（Radio group）

`RadioGroup`は、`Radio`コンポーネントをまとめるのに役立つラッパーです。扱いやすいAPIと、グループの適切なキーボードのアクセシビリティを備えます。

{{"demo": "RadioButtonsGroup.js"}}

### 向き（Direction）

ボタンを横に並べるには、`row` propを設定します。

{{"demo": "RowRadioButtonsGroup.js"}}

### 制御する（Controlled）

`value`と`onChange`のpropsで、ラジオを制御できます。

{{"demo": "ControlledRadioButtonsGroup.js"}}

## 単独のラジオボタン（Standalone radio buttons）

`Radio`は、RadioGroupのラッパーを使わずに単独でも使えます。

{{"demo": "RadioButtons.js"}}

## 大きさ（Size）

ラジオの大きさを変えるには、`size` propを使うか、SVGのアイコンのフォントの大きさをカスタマイズします。

{{"demo": "SizeRadioButtons.js"}}

## 色（Color）

{{"demo": "ColorRadioButtons.js"}}

## ラベルの位置（Label placement）

ラベルの位置は、`FormControlLabel`コンポーネントの`labelPlacement` propで変えられます。

{{"demo": "FormControlLabelPlacement.js"}}

## エラーを表示する（Show error）

一般に、ラジオボタンでは既定で値を選んでおくべきです。そうでない場合は、フォームを送信したときに値が選ばれていなければ、エラーを表示できます。

{{"demo": "ErrorRadios.js"}}

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは、[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)を見てください。

{{"demo": "CustomizedRadios.js"}}

## `useRadioGroup`

高度なカスタマイズのために、`useRadioGroup()`フックが公開されています。このフックは、親のラジオグループのコンテキストの値を返します。Radioコンポーネントは、内部でこのフックを使っています。

### API

```jsx
import { useRadioGroup } from '@mui/material/RadioGroup';
```

#### 返り値（Returns）

`value`（_object_）：

- `value.name`（_string_ [省略可]）：コントロールの値を参照するのに使う名前です。
- `value.onChange`（_func_ [省略可]）：ラジオボタンが選ばれたときに呼ばれるコールバックです。
- `value.value`（_any_ [省略可]）：選ばれたラジオボタンの値です。

#### 例（Example）

{{"demo": "UseRadioGroup.js"}}

## 使う場面（When to use）

- [チェックボックスとラジオボタンの違い（Checkboxes vs. Radio Buttons）](https://www.nngroup.com/articles/checkboxes-vs-radio-buttons/)

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/radio/）

- ラジオボタン、チェックボックス、スイッチを含め、フォームのコントロールにはすべてラベルを付けるべきです。ほとんどの場合、これは`<label>`要素（[FormControlLabel](/material-ui/api/form-control-label/)）を使って行います。

- ラベルを使えないときは、入力のコンポーネントに直接属性を足す必要があります。この場合、追加の属性（たとえば`aria-label`、`aria-labelledby`、`title`）を`slotProps.input`のプロパティで当てられます。

```jsx
<Radio
  value="radioA"
  slotProps={{
    input: { 'aria-label': 'Radio A' },
  }}
/>
```
