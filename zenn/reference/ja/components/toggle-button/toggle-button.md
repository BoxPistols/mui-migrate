---
title: "Toggle Button（トグルボタン）"
original: "Toggle Button"
---

# トグルボタン（Toggle Button）

<p class="description">トグルボタンを使うと、関係のある選択肢をまとめられます。</p>

関係のあるトグルボタンのまとまりを目立たせるには、まとまりで1つのコンテナを共有します。`ToggleButtonGroup`は、自身に`value` propを渡されると、子のボタンの選択の状態を制御します。

:::annot
このページの要点
- `ToggleButtonGroup`に`exclusive`を付けると1つだけを選ぶ形、付けないと複数を選べる形になります
- 選択の状態はグループの`value`で決まり、変更は`onChange`で受け取ります
- 少なくとも1つを選んだままにしたいときは、`onChange`の中で`null`や空の配列を無視します
- 向きは`orientation`、大きさは`size`で変えます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 1つだけを選ぶ（Exclusive selection）

1つだけを選ぶ形では、ある選択肢を選ぶと、ほかの選択肢の選択は外れます。

この例では、文字の揃え方のトグルボタンが、左揃え、中央揃え、右揃え、両端揃え（無効）の選択肢を示し、一度に選べるのは1つだけです。

注：1つだけを選ぶ形でも、どれかのボタンが必ず選ばれているとは限りません。そうしたいときは、[値が必ずある状態にする](#enforce-value-set)を見てください。

{{"demo": "ToggleButtons.js"}}

## 複数を選ぶ（Multiple selection）

複数を選ぶ形では、太字、斜体、下線のように論理的にまとまった選択肢から、複数を選べます。

{{"demo": "ToggleButtonsMultiple.js"}}

## 大きさ（Size）

ボタンを大きく、または小さくするには、`size` propを使います。

{{"demo": "ToggleButtonSizes.js"}}

## 色（Color）

{{"demo": "ColorToggleButton.js"}}

## 縦に並べたボタン（Vertical buttons）

`orientation` propを"vertical"にすると、ボタンを縦に積み重ねられます。

{{"demo": "VerticalToggleButtons.js"}}

## 値が必ずある状態にする（Enforce value set）

少なくとも1つのボタンが必ず選ばれているようにしたいときは、handleChange関数を書き換えます。

```jsx
const handleAlignment = (event, newAlignment) => {
  if (newAlignment !== null) {
    setAlignment(newAlignment);
  }
};

const handleDevices = (event, newDevices) => {
  if (newDevices.length) {
    setDevices(newDevices);
  }
};
```

{{"demo": "ToggleButtonNotEmpty.js"}}

## 単独のトグルボタン（Standalone toggle button）

{{"demo": "StandaloneToggleButton.js"}}

## カスタマイズ（Customization）

このコンポーネントをカスタマイズする例を示します。カスタマイズについては、[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)で詳しく説明しています。

{{"demo": "CustomizedDividers.js", "bg": true}}

### 間隔（Spacing）

次のデモでは、横向きと縦向きのそれぞれで、トグルボタンの間の間隔を調整する方法を示します。

#### 横の間隔（Horizontal Spacing）

{{"demo": "HorizontalSpacingToggleButton.js"}}

#### 縦の間隔（Vertical Spacing）

{{"demo": "VerticalSpacingToggleButton.js"}}

## アクセシビリティ（Accessibility）

### ARIA

- ToggleButtonGroupには`role="group"`が付きます。`aria-label="label"`、`aria-labelledby="id"`、または`<label>`で、アクセシブルなラベルを付けてください。
- ToggleButtonは、ボタンの状態に応じて`aria-pressed="<bool>"`を設定します。各ボタンには`aria-label`でラベルを付けてください。

### キーボード（Keyboard）

グループのタブの停止位置は1つです。横向きのグループでは左右の矢印キーで、縦向きのグループでは上下の矢印キーで、フォーカスを動かします。<kbd>Home</kbd>キーと<kbd>End</kbd>キーは、有効なボタンの最初と最後にフォーカスを動かします。フォーカスは端まで行くと反対の端に戻り、無効なボタンを飛ばし、選択されている値は変えません。<kbd>Space</kbd>キーか<kbd>Enter</kbd>キーを押すと、フォーカスのあるボタンの選択を切り替えます。
