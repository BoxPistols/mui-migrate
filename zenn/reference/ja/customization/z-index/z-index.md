---
title: "z-index"
original: "z-index"
---

# z-index

<p class="description">z-indexは、内容を並べる3つめの軸を与えて、レイアウトを制御しやすくするCSSのプロパティです。</p>

Material UIのいくつかのコンポーネントは`z-index`を使っています。その値には、ドロワー、モーダル、スナックバー、ツールチップなどを正しく重ねるように設計された既定のz-indexの段階を使っています。

`z-index`の値は、衝突をなるべく避けられるように、十分に大きく固有の任意の数から始まります。

- mobile stepper：1000
- fab：1050
- speed dial：1050
- app bar：1100
- drawer：1200
- modal：1300
- snackbar：1400
- tooltip：1500

:::annot
このページの要点
- Material UIのコンポーネントは、重なりの順を既定のz-indexの段階で決めています
- 値は1000（mobile stepper）から1500（tooltip）まで、コンポーネントの種類ごとに決まっています
- 値はテーマの`zIndex`のキーで変えられますが、1つだけ変えることは勧められていません
:::

:::annot
補足：テーマの`zIndex`のキーの名前は、`mobileStepper`、`fab`、`speedDial`、`appBar`、`drawer`、`modal`、`snackbar`、`tooltip`です（根拠：MUI v9.6.0の型の`@mui/material/styles/zIndex.d.ts`）。
:::

これらの値はいつでもカスタマイズできます。値はテーマの[`zIndex`](/material-ui/customization/default-theme/?expand-path=$.zIndex)のキーにあります。個々の値だけを変えることは勧めません。1つを変える場合は、おそらくすべてを変える必要があります。
