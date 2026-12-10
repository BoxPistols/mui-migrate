---
title: "フォーカスの表示（Focus visible）"
original: "Focus visible"
---

# フォーカスの表示（Focus visible）

<p class="description">Material UIのコンポーネント全体に、キーボードでのフォーカスを示す外側の線または内側の線を当てます。</p>

バージョン9.4から、Material UIは、キーボードでのフォーカスを目に見える形で示す表示に、CSSで組み込みの対応をしています。このページのデモは、フォーカスの表示だけを見せるために、リップルを無効にしています。

:::annot
このページの要点
- テーマに`focusVisible: true`を指定すると、ButtonBaseから派生するコンポーネントに、キーボードでフォーカスしたときの表示が付きます
- 既定の表示は、`palette.primary.main`の色で2pxの実線を、2px離して描くoutlineです
- `focusVisible`にCSSのオブジェクトを渡すと、色を変えたり、box-shadowを重ねたり、outlineをbox-shadowに置き換えたりできます
- Tabのように内側に表示を描くコンポーネントは、`insetOverrides`で表示を変えます
- 有効にすると、Chipなどの半透明の背景によるフォーカスのスタイルは取り除かれ、テーマの表示に統一されます
:::

## 使い方（Usage）

テーマに`focusVisible: true`を設定すると、[ButtonBase](/material-ui/api/button-base/)から派生するすべてのコンポーネントに、キーボードでフォーカスを受けたとき（マウスなどではなく）に既定のフォーカスの表示が描かれます。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({ focusVisible: true });
```

既定のフォーカスの表示は、`palette.primary.main`の色で2ピクセルの実線のoutlineを、2ピクセル離して描くものです。

{{"demo": "FocusVisibleDefault.js"}}

:::info

outlineを使う理由

CSSの`outline`は、Webの標準にある最も一般的な表示で、ハイコントラストの配色モードを含むほとんどの環境で動きます。
:::

### 内側のフォーカスの表示（Inner focus indicator）

`Tab`などの一部のコンポーネントは、`overflow`で切り取るコンテナーに切られたり、ほかの要素と重なったりしないように、フォーカスの表示を内側に描きます。

{{"demo": "FocusVisibleInner.js"}}

内側にフォーカスの表示を描くコンポーネントの一覧は、下の[すべてのデモ](#full-focus-visible-demo)を見てください。

### 色の付いた面のコンテナー（Colored surface container）

キーボードでのフォーカスの表示に対応するコンポーネントは、`AppBar`、`Alert`、`SnackbarContent`の中でレンダーされると、box-shadowによる表示をもう1層加えて描きます。これは、独自のbox-shadowを指定しない限り、フォーカスの表示の機能を有効にすると既定で付きます。

{{"demo": "FocusVisibleColoredSurface.js"}}

## カスタマイズ（Customization）

`focusVisible`は、既定のスタイルとマージするCSSのオブジェクトを渡してカスタマイズできます。

### outlineの色を変える（Changing the outline color）

色を変えるなどしてoutlineをカスタマイズするには、outlineの色を指定したオブジェクトを`focusVisible`のノードに渡し、既定のoutlineのスタイルとマージします。

```js
// Recolor only; width and offset stay at the curated 2px.
createTheme({ focusVisible: { outlineColor: '#9c27b0' } });
```

{{"demo": "FocusVisibleRecolor.js"}}

### box-shadowを2層めに使う（Use box-shadow as a second layer）

`boxShadow`は、outlineに置き換わるのではなく、outlineの上に加わります。これは、どの背景の上でも見える2色の輪（WCAGの達成方法[C40](https://www.w3.org/WAI/WCAG21/Techniques/css/C40)）を作るのに役立ちます。Material UIは、内側にフォーカスの表示を描くコンポーネントではbox-shadowを自動で内側に向けるので、1層だけの単純な値がどこでも使えます。

```js
createTheme({
  focusVisible: {
    /* inner indicator */
    outlineColor: '#F9F9F9',
    outlineOffset: 0,
    /* outer indicator */
    boxShadow: '0 0 0 4px #193146',
  },
});
```

:::info
自分でフォーカスのbox-shadowを持つコンポーネントは、両方の層を組み合わせます。たとえば、ButtonとFabは、フォーカスのときのエレベーションを保ったまま、その上に上のbox-shadowを一緒に描きます。
:::

:::warning
box-shadowは1層だけにしてください。コンマで区切った値には対応していません。内側にフォーカスの表示を描くコンポーネントでは最初の層だけが内側に向けられ、それより後の層は外側に向いたまま切り取られて見えなくなります。これらのコンポーネントで複数の層を使うには、[`insetOverrides`](#customizing-the-inner-focus-indicator)で設定します。

2色の輪を作るには、2つのbox-shadowの層を重ねるのではなく、上のように`outlineColor`と`boxShadow`を重ねます。
:::

{{"demo": "FocusVisibleBoxShadow.js"}}

内側にフォーカスの表示を描くコンポーネントで別のbox-shadowを描くには、[内側のフォーカスの表示をカスタマイズする](#customizing-the-inner-focus-indicator)を見てください。

### outlineをbox-shadowに置き換える（Replace outline with box-shadow）

outlineをすべてbox-shadowによる表示に置き換えるには、`outlineColor: 'transparent'`でoutlineを隠します。

```js
createTheme({
  focusVisible: {
    outlineColor: 'transparent',
    boxShadow: '0 0 0 3px #1976d2',
  },
});
```

:::success
outlineは`outline: 'none'`ではなく`outlineColor: 'transparent'`で隠してください。[強制カラーモード](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/forced-colors)では、ブラウザがbox-shadowを取り除き、outlineをシステムの色に強制するので、透明にしたoutlineが表示としてふたたび現れます。`outline: 'none'`はoutlineを取り除くので、キーボードでのフォーカスの表示がまったく無くなります。
:::

### 内側のフォーカスの表示をカスタマイズする（Customizing the inner focus indicator）

バージョン9.6から、[内側にフォーカスの表示を描く](#inner-focus-indicator)コンポーネントの表示を変えるには`insetOverrides`を使います。CSSのプロパティを受け取り、それらのコンポーネントは、`focusVisible`の残りの指定の上にそれをマージします。

```js
createTheme({
  focusVisible: {
    outlineWidth: 2,
    outlineOffset: 1,
    boxShadow: '0 0 0 1px #fff',
    insetOverrides: {
      boxShadow: 'inset 0 0 0 3px #fff',
    },
  },
});
```

{{"demo": "FocusVisibleInsetOverrides.js"}}

`insetOverrides`が無い場合、内側にフォーカスの表示を描くコンポーネントは`outlineOffset: -outlineWidth`を使うので、outlineは縁のすぐ内側に描かれます。また、`boxShadow`を内側に向けて描きます。`outlineWidth`がキーワード（`thin`、`medium`、`thick`）の場合は、代わりに`outlineOffset`を負の値にしたものを使います。

これらのコンポーネントは、自分のフォーカスのセレクターで表示全体を設定するので、ほかのコンポーネントのスタイルの上書きでは変わりません。たとえば、`MuiButtonBase`の上書きは`MenuItem`に届かず、`MuiIconButton`の上書きは`TablePagination`の操作ボタンに届きません。これらの表示を変えるには、`insetOverrides`か、それぞれのコンポーネントのスタイルの上書きを使います。

:::info
`Tab`は、縁から少なくとも6px内側にoutlineを描くので、幅4pxまでのoutlineは選択中のタブのインジケーターと重なりません。動くのはoutlineだけです。`insetOverrides`で指定した内側のbox-shadowは縁にとどまるので、`Tab`ではoutlineの外側に来ます。`Tab`に別の表示を描くには、[コンポーネントの表示を選ぶ](#choosing-the-indicator-of-a-component)で説明するように、`MuiTab`のスタイルの上書きで`theme.applyFocusVisible()`を使います。
:::

### コンポーネントの表示を選ぶ（Choosing the indicator of a component）

各コンポーネントは、ふつう置かれる場所に合わせて、表示を縁の外側か内側にすでに描いています。コンポーネントをそれとは違う場所に置くときは、そのフォーカスのセレクターで`theme.applyFocusVisible('outset')`か`theme.applyFocusVisible('inset')`を使い、もう一方の表示を描きます。`'outset'`は`theme.focusVisible`を返し、`'inset'`はそれに`insetOverrides`をマージしたものを返します。`theme.applyFocusVisible()`のように、テーマのメソッドとして呼び出してください。分割代入で取り出したメソッドは動きません。

たとえば、パディングのあるメニューには、`MenuItem`の表示を外側に描く余地があります。

{{"demo": "FocusVisibleOffset.js"}}

同じメソッドで、切り取るコンテナーの中にある独自のコンポーネントに、内側の表示を描けます。

```js
const Item = styled('div')(({ theme }) => ({
  '&:focus-visible': theme.applyFocusVisible('inset'),
}));
```

`'outset'`が置き換えるのは、`theme.focusVisible`が設定するプロパティだけです。`insetOverrides`が`borderRadius`のような別のプロパティを設定している場合は、同じ上書きの中でその外側用の値を設定してください。

:::warning
表示を外側に動かすのは、コンテナーにその余地がある場合だけにしてください。余地が無いと、コンテナーが表示を切り取るか、表示が隣の要素と重なります。
:::

## フォーカスの表示のすべてのデモ（Full focus visible demo）

`focusVisible`を有効にしたときにフォーカスの表示を描くコンポーネントのすべてです。キーボード（<kbd>Tab</kbd>と矢印キー）でフォーカスを動かすと、輪が現れます。

{{"demo": "FullFocusVisibleDemo.js"}}

## 注意点（Caveats）

### CheckboxとRadioの独自のアイコンはSVGにする（Checkbox and Radio custom icons must be SVG）

CheckboxとRadioは、コンポーネントの中の最初の`<svg>`要素にフォーカスの表示を付けます。`icon`と`checkedIcon`のpropsでカスタマイズするときは、独自のアイコンが`<svg>`要素をレンダーしなければなりません。フォントアイコンや`<img>`のように、ほかの要素としてレンダーされるアイコンには、フォーカスの表示が付きません。

表示はsvgがレンダーされる箱にぴったり沿うので、置き換えるアイコンが小さければ、調整しなくても、それに合わせて輪も小さくなります。

:::success
スタイルをそろえるために、独自のsvgを[`SvgIcon`](/material-ui/icons/#svgicon)で包むことを勧めます。
:::

{{"demo": "FocusVisibleCustomIcons.js"}}

### コンポーネントのフォーカスのスタイルはテーマのものに置き換わる（Component focus-visible styles are replaced by the theme）

いくつかのコンポーネントは、既定で、半透明の背景や重ねた層でキーボードでのフォーカスを示します。`Chip`、`MenuItem`、`ListItemButton`、`AccordionSummary`、`PaginationItem`、`CardActionArea`、`Autocomplete`の選択肢、`Slider`のつまみがそれです。`focusVisible`を有効にすると、テーマの表示だけが残り、すべてのコンポーネントでそろうように、これらのコンポーネントのフォーカスのスタイルは取り除かれます。ホバー、選択、アクティブのスタイルは変わりません。

### パレットを変えてテーマを組み立て直す（Recomposing a theme with a palette change）

作ったテーマを`createTheme()`に展開して渡し、パレットを変えると、表示の色は元のパレットから決めたものが残ります。新しいパレットから色を決め直すには、同じ呼び出しで`focusVisible`をもう一度渡します。

```js
const base = createTheme({ focusVisible: true });

// ✅ re-pass focusVisible to re-derive the color from the new palette
createTheme({
  ...base,
  palette: { primary: { main: '#2e7d32' } },
  focusVisible: true,
});
```
