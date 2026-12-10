---
title: "Switch（スイッチ）"
original: "Switch"
---

# スイッチ（Switch）

<p class="description">スイッチは、1つの設定の状態をオンとオフで切り替えます。</p>

モバイルで設定を変えるときは、スイッチを使うのが望ましい方法です。スイッチが何を切り替えるのかと、いまどの状態なのかは、横に並べたラベルで明確に示してください。

:::annot
このページの要点
- ラベルは`FormControlLabel`で付け、位置も変えられます
- 大きさは`size`、制御するには`checked`と`onChange`を使います
- 関連する複数の選択肢には、スイッチよりCheckboxが勧められています
- ラベルを使えないときは、`slotProps.input`で`aria-label`などを渡します
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## 基本のスイッチ（Basic switches）

{{"demo": "BasicSwitches.js"}}

## ラベル（Label）

`FormControlLabel`コンポーネントを使うと、`Switch`にラベルを付けられます。

{{"demo": "SwitchLabels.js"}}

## 大きさ（Size）

スイッチの大きさを変えるには、`size`のpropを使います。

{{"demo": "SwitchesSize.js"}}

## 色（Color）

{{"demo": "ColorSwitches.js"}}

## 制御（Controlled）

`checked`と`onChange`のpropsで、スイッチを制御できます。

{{"demo": "ControlledSwitches.js"}}

## FormGroupと組み合わせる（Switches with FormGroup）

`FormGroup`は、選択の操作のコンポーネントをまとめるのに使う便利なラッパーで、より簡単なAPIを提供します。ただし、関連する操作が複数要る場合は、代わりに[Checkbox](/material-ui/react-checkbox/)を使うことを勧めます。（[使いどころ](#when-to-use)を参照してください。）

{{"demo": "SwitchesGroup.js"}}

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](/material-ui/customization/how-to-customize/)を参照してください。

{{"demo": "CustomizedSwitches.js"}}

参考になる例を探しているなら、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/switch)を見られます。

## ラベルの配置（Label placement）

ラベルの配置を変えられます。

{{"demo": "FormControlLabelPosition.js"}}

## 使いどころ（When to use）

- [CheckboxとSwitchの使い分け](https://uxplanet.org/checkbox-vs-toggle-switch-7fc6e83f10b8)

## アクセシビリティ（Accessibility）

- フォームのすべての操作には、ラベルが要ります。ラジオボタン、チェックボックス、スイッチも含みます。多くの場合、ラベルは`<label>`の要素（[FormControlLabel](/material-ui/api/form-control-label/)）で付けます。
- ラベルを使えない場合は、入力のコンポーネントに直接属性を足す必要があります。その場合は、`slotProps.input`のpropを通して、追加の属性（たとえば`aria-label`、`aria-labelledby`、`title`）を渡せます。

```jsx
<Switch value="checkedA" slotProps={{ input: { 'aria-label': 'Switch A' } }} />
```
