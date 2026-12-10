---
title: "テーマのキー：zIndex"
---

`zIndex`は画面の上に重なって出る部品の重なり順を決めるキーです。AppBar、Drawer、Dialog、Snackbar、Tooltipのように、ページの上に浮かぶ部品の`z-index`の値を、ここでまとめて持ちます。値が大きい部品ほど上に描かれます。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

{{keys zIndex}}

既定値はライトとダークで同じです。値が小さい順に並べると、次のようになります。

{{demo key-z-index/Layers}}

見本の箱は、DOMの順を値の大きい順（`tooltip`が先）にしてあります。それでも下に並んだ箱ほど上に描かれるのは、`z-index`の値で重なり順が決まるためです。`fab`と`speedDial`は同じ`1050`なので、この2つだけはDOMで後ろにある`fab`が上になります。

## `zIndex.mobileStepper`

既定値は`1000`です。`position="top"`または`position="bottom"`のMobileStepperが、画面の上か下に固定されるときの`z-index`です。`position="static"`のときは使われません。

## `zIndex.fab`

既定値は`1050`です。Fabの`z-index`です。Fabはいつもこの値を持ちます。ページの右下に固定して置いたFabが、MobileStepperより上、AppBarより下に描かれます。

## `zIndex.speedDial`

既定値は`1050`です。SpeedDialの外側の要素の`z-index`です。Fabと同じ値なので、SpeedDialとFabが重なったときは、DOMで後ろにあるほうが上になります。

## `zIndex.appBar`

既定値は`1100`です。`position`が`fixed`、`absolute`、`sticky`のAppBarの`z-index`です。`position="static"`と`position="relative"`のときは使われません。

固定したAppBarの下に`variant="permanent"`のDrawerを置くと、Drawer（`1200`）がAppBarの上に重なります。AppBarをDrawerの上に出したいときは、AppBarの`z-index`をDrawerより大きくします。

```tsx
import AppBar from '@mui/material/AppBar';

<AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
  {/* タスクの一覧のツールバー */}
</AppBar>
```

## `zIndex.drawer`

既定値は`1200`です。Drawerの外側の要素と、Drawerの面（Paper）の`z-index`です。`variant="temporary"`のDrawerはModalの上に作られますが、外側の要素の`z-index`はこの値で上書きされます。SwipeableDrawerの、端からなぞって開くための見えない領域は`drawer - 1`（`1199`）です。

## `zIndex.modal`

既定値は`1300`です。Modalの外側の要素の`z-index`です。Modalの上に作られたDialog、Popover、Menu、Selectの一覧は、この値で描かれます。Autocompleteの候補の一覧（Popper）も、この値を使います。

## `zIndex.snackbar`

既定値は`1400`です。Snackbarの`z-index`です。Dialogを開いている間に出したSnackbarも、Dialogより上に描かれます。

## `zIndex.tooltip`

既定値は`1500`です。Tooltipの吹き出し（Popper）の`z-index`です。既定の値の中でいちばん大きいので、Dialogの中の部品に付けたTooltipも、Dialogより上に描かれます。

## `sx`での書き方

`sx`の`zIndex`には、`zIndex`の下のキーの名前を文字で書けます。数を書くと、そのままの値になります。

```tsx
import Box from '@mui/material/Box';

<Box sx={{ position: 'fixed', zIndex: 'appBar' }} />
// z-index: 1100
```

## 変え方

`createTheme()`の`zIndex`に、変えたいキーだけを渡します。渡さなかったキーは既定値のままです。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  zIndex: {
    appBar: 1250,
  },
});

theme.zIndex.appBar; // 1250
theme.zIndex.drawer; // 1200
```

この例では、固定したAppBarがDrawerより上に描かれるようになります。値の大小を入れ替えると、部品の重なり順が既定と変わります。ほかのライブラリの`z-index`と重なり順を合わせるときも、ここで値を変えます。

## CSSテーマ変数を有効にしたとき

`cssVariables: true`にすると、キーごとに`--mui-zIndex-appBar`のようなCSS変数が作られます。部品のスタイルは`theme.vars.zIndex`を読むので、`z-index: var(--mui-zIndex-appBar, 1100)`の形になります。`sx`の`zIndex: 'appBar'`も、同じ変数を使う値になります。

## 型

`zIndex`の型は`ZIndex`、`createTheme()`に渡すときの型は`ZIndexOptions`（`Partial<ZIndex>`）です。

```ts
interface ZIndex {
  mobileStepper: number;
  speedDial: number;
  appBar: number;
  drawer: number;
  modal: number;
  snackbar: number;
  tooltip: number;
  fab: number;
}

type ZIndexOptions = Partial<ZIndex>;
```
