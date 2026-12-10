---
title: "密度の強化（Enhance density）"
original: "Enhance density"
---

# 密度の強化（Enhance density）

<p class="description">Material UIのコンポーネント全体に、一貫した、調整できるサイズを当てます。</p>

バージョン9.6から、Material UIは、ほとんどのコンポーネントを1つの共通のスペーシングの尺度に対応させる、オプトインのテーマのエンハンサーを提供します。同じサイズのコントロールは同じ大きさの箱に収まり、1つの尺度ですべてをまとめて調整できます。

:::annot
このページの要点
- `enhanceDensity`をテーマにかけると、コンポーネントの余白と高さが共通の7段階の尺度と`touchTarget`・`iconSize`に従います
- `theme.spacing('small')`のように、段階の名前でスペーシングを指定できます
- CSSテーマ変数のテーマでは、段階と2つのサイズがCSS変数としても出力され、ページの一部だけ密度を変えられます
- 尺度は`enhanceDensity`の2つめの引数で変えられますが、段階を足したり減らしたりはできません
- エンハンサーを使わないテーマの表示は変わりません
:::

:::warning
このAPIは不安定な段階にあり、今後変わる可能性があります。
:::

## 使い方（Usage）

テーマに`enhanceDensity`をかけ、その結果を`ThemeProvider`に渡すと、プロバイダーの下のコンポーネントが新しい尺度を使い始めます。

```js
import {
  createTheme,
  unstable_enhanceDensity as enhanceDensity,
  ThemeProvider,
} from '@mui/material/styles';

const theme = enhanceDensity(createTheme());

function App() {
  return <ThemeProvider theme={theme}>{/* ... */}</ThemeProvider>;
}
```

次のデモは、サイズごとのButtonに`enhanceDensity`がどう効くかを示します。

エンハンサーを使うと、ButtonのCSSの実装は、ピクセルの数値の直書きから、新しいスペーシングの尺度と`touchTarget`のサイズに切り替わります。

{{"demo": "EnhanceDensityDemo.js"}}

エンハンサーは、Buttonのように子要素の間隔をマージンで取るコンポーネントも、代わりに`gap`プロパティを使う形に新しくします。これにより、コンポーネントが崩れにくくなり、カスタマイズもしやすくなります。

ほかの点でも変わるコンポーネントがあります。

- FormControlLabelは、自分ではマージンを足さなくなります。FormGroupはラベルの間隔を`gap`で取るので、ラベルをFormGroupの外に置くときは、間隔を自分で足してください。
- ButtonとToggleButtonは、どのサイズでも`theme.typography.button`を使います。エンハンサーが無いと、smallとlargeのサイズは13pxと15pxの文字を使います。

:::info
`enhanceDensity`は完全にオプトインです。エンハンサーを使わないテーマは、これまでとまったく同じようにレンダーされます。
:::

## 利点（Benefits）

### 一貫したサイズ（Consistent sizing）

エンハンサーでは、サイズの変数を2つ設定できます。

- `touchTarget`（既定値は32px）：中くらいの操作できるコントロールの高さです。ライブラリ全体に当てられ、同じサイズのコントロールが同じ大きさの箱を持ちます。既定では、小さいコントロールは28px、大きいコントロールは44pxです。
- `iconSize`（既定値は16px）：中くらいのアイコンのサイズです。`SvgIcon`と、IconButton・Checkbox・Radio・Chip（削除のアイコンを除く）の中のアイコン、Selectのキャレットに当てられます。既定では、小さいアイコンは12px、大きいアイコンは24pxです。

:::info
エンハンサーが無いと、中くらいのアイコンは24pxです。既定の`iconSize`では、上に挙げたアイコンは16pxでレンダーされます。次のアイコンは自分のサイズを保ちます：Buttonの先頭と末尾のアイコン、Alertのアイコン、StepIcon、Paginationの矢印、Chipの削除のアイコン。
:::

```ts
const theme = enhanceDensity(createTheme(), {
  touchTarget: 40,
  iconSize: 20,
});
```

{{"demo": "TouchTargetDemo.js"}}

:::info
サイズが1つしかない操作できるコンポーネントと、`size="medium"`のものは、少なくとも`touchTarget`の大きさを占めます。

`small`のサイズのpropを持つ操作できるコンポーネントは、WCAG 2.2の最小のターゲットサイズである24×24px以上のタッチ領域を保ちます。

- Checkbox、Radio、Switch、グループにしたToggleButton、縦向きのButtonGroupの中のボタンは、24pxまで大きくなります。
- Button、IconButton、ToggleButton、PaginationItem、クリックできるChipは、サイズを保ちます。透明な`::before`がタッチ領域を広げ、マージンでその場所を確保して、近くのコントロールと重ならないようにします。横向きのButtonGroupでは、代わりにグループがその場所を確保します。

密なListItemButtonも24pxまで大きくなります。コンポーネントがすでに24px以上の高さなら、何も変わりません。
:::

### スペーシングの尺度（Spacing scale）

すべてのコンポーネントが、同じ決まった段階の組から余白とサイズを取ります。そのため、コンポーネントをまたいでそろうべき部分は同じ値を共有します。

| 段階 | 値 | 主な用途 |
| :-------- | :---- | :------------------------------------ |
| `xxSmall` | 4px   | アイコンとラベルの間隔、詰めた内側の余白 |
| `xSmall`  | 8px   | 詰めたパディング、小さいコントロールの内側の余白 |
| `small`   | 12px  | 既定の行内のパディング |
| `medium`  | 16px  | コンテナーのパディング |
| `large`   | 24px  | 大きい行内のパディング、ダイアログのマージン |
| `xLarge`  | 32px  | 広い内側の余白 |
| `xxLarge` | 48px  | 大きい面 |

中くらいのコントロールの高さは、上で説明した`touchTarget`です。ほかの高さは、そこに段階を1つ足すか引くかで決まります。小さいコントロールは`touchTarget`から`xxSmall`を引いたもの、大きいコントロールは`touchTarget`に`small`を足したもの、小さい表の行は`touchTarget`に`xxSmall`を足したもの、中くらいの表の行は`touchTarget`に`xxSmall`を2つ足したものです。

これらはテーマのスペーシングの単位の倍数ではなく絶対的な値なので、`spacing`を何に設定しても`small`は12pxです。値を変えるには、[カスタムの尺度](#customizing-the-scale)を渡します。

この尺度は、すでに使っているスペーシングのAPIの上に載っています。覚える新しい関数も、テーマの新しい項目もありません。[`theme.spacing()`](/material-ui/customization/spacing/)は、これまで受け付けていた数値やCSSの値に加えて段階の名前も解決し、先頭にダッシュを付けると段階の値を負にします。

```js
const theme = enhanceDensity(createTheme());

theme.spacing('small'); // '12px'
theme.spacing('-xSmall'); // '-8px'

<Box sx={{ p: 'small', gap: 'xSmall' }} />;
// .Box-hashed-class { padding: 12px; gap: 8px; }
```

:::warning
自分の`styleOverrides`は、`enhanceDensity`に渡すテーマのほうに足してください。エンハンサーはあなたの上書きを最後の層として残すので、密度の値より優先されます。あとから`createTheme(enhancedTheme, { components: ... })`で足すと、上書きしたスロットがまるごと置き換わり（配列の値はマージされません）、そのスロットの密度のスタイルが知らないうちに失われます。
:::

テーマでのコンポーネントの上書きでこの尺度を使うには、テーマを受け取って`theme.spacing(<scale>)`を呼ぶコールバックを書きます。

```js
const customTheme = enhanceDensity(
  createTheme({
    components: {
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({ padding: theme.spacing('medium') }),
        },
      },
    },
  }),
);
```

### CSS変数への対応（CSS variables support）

[CSSテーマ変数](/material-ui/customization/css-theme-variables/overview/)で作ったテーマでは、段階はグローバルなCSS変数としても出力され、`theme.spacing()`はその変数への参照を返します。代わりの値として段階のpxの値が付きます。

```js
const theme = enhanceDensity(createTheme({ cssVariables: true }));

theme.spacing('small'); // 'var(--mui-spacing-small, 12px)'

// A step given an explicit value falls back to that length:
const dense = enhanceDensity(createTheme({ cssVariables: true }), {
  spacing: { small: 8 },
});

dense.spacing('small'); // 'var(--mui-spacing-small, 8px)'
```

段階の変数は`--mui-spacing`の倍数ではなく、ただのpxの値で定義されます。そのため、CSSからスペーシングの単位を上書きすると`theme.spacing(2)`は変わりますが、名前の付いた段階は変わりません。

つまり、この尺度はふつうのCSSから読むことも上書きすることもでき、ページの一部の領域だけを対象にすることもできます。

```css
.dense-region {
  --mui-spacing-medium: 12px;
}
```

サイズの2つの定数も変数として出力されます。

```css
.compact-region {
  --mui-touchTarget: 28px;
  --mui-iconSize: 14px;
}
```

:::warning
入れ子の`ThemeProvider`は、そのテーマが外側のテーマと同じ`cssVarPrefix`でCSS変数を使っていると、自分の尺度を当てません。入れ子のプロバイダーは自分のスタイルシートを出力しないので、中のコンポーネントは外側のテーマの変数を読みます。ページの一部の密度を変えるには、上に示したようにラッパー要素で変数を上書きするか、内側のテーマに別の`cssVarPrefix`を付けてください。
:::

:::annot
補足：`cssVarPrefix`は、CSS変数の接頭辞（既定は`--mui`）を変える設定で、`createTheme({ cssVariables: { cssVarPrefix: 'any' } })`のように指定します（根拠：公式のCSS theme variablesのConfigurationのページ）。
:::

これらは箱の間隔ではなく箱の大きさを決めるものなので、スペーシングのキーではありません。代わりにテーマから読み取ります。

```js
const Control = styled('div')(({ theme }) => ({
  height: (theme.vars || theme).touchTarget,
}));
```

CSSテーマ変数のテーマでは、`theme.vars`が変数への参照を返すので、値はCSSでの上書きにも従います。そうでないテーマでは、テーマが長さの値そのものを持っています。

:::info
`theme.spacing()`は`touchTarget`と`iconSize`を解決しません。また、どちらも`enhanceDensity`をかけるまでは`undefined`です。
:::

### TypeScript

`enhanceDensity`が返すテーマには、`touchTarget`と`iconSize`の型が付いています。`styled`や`sx`のコールバックなど、どこでも`Theme`の型にこれらを持たせ、`theme.spacing()`の候補に段階の名前を出すには、アプリで密度の型を一度だけimportします。

```ts
import type {} from '@mui/material/themeDensityAugmentation';
```

これらの型がオプトインなのは、エンハンサーを使わないプロジェクトで、独自の`Theme`の拡張とスペーシングの型を変えずに保つためです。

## すべてのコンポーネント（All components）

コンポーネントを選ぶと、その寸法がスペーシングの尺度にどう対応するかが見られます。パディングの輪、子要素の間隔、コントロールが落ち着く高さを、それぞれレンダーされた要素から測り、それを生んだ段階の名前で示します。

{{"demo": "AllComponentsDemo.js"}}

## 尺度のカスタマイズ（Customizing the scale）

既定値を上書きするには、`enhanceDensity`に2つめの引数を渡します。

次の例は、とても密なアプリケーション向けに尺度をすべて上書きしたものです。

```js
const theme = enhanceDensity(
  createTheme({
    typography: {
      body1: { fontSize: '0.75rem', lineHeight: '16px' },
      body2: { fontSize: '0.6875rem', lineHeight: '14px' },
      caption: { fontSize: '0.6875rem', lineHeight: '14px' },
      button: { fontSize: '0.75rem', lineHeight: '16px' },
    },
  }),
  {
    spacing: {
      xxSmall: 2,
      xSmall: 4,
      small: 8,
      medium: 12,
      large: 16,
      xLarge: 24,
      xxLarge: 32,
    },
    touchTarget: 24,
    iconSize: 12,
  },
);
```

コントロールの高さには、その文字1行とパディングが収まる必要があります。既定の文字の大きさの段階では、body1の1行は24pxなので、24pxの`touchTarget`ではパディングの余地がありません。`touchTarget`を下げるときは、上の例のように、文字の大きさの段階も合わせて下げてください。

尺度は7つの段階と2つのサイズからなる閉じた組です。値は数値でなければならず、ピクセルとして解釈されます。省いたものは既定値のままです。

`large`の段階はDialogのマージンを決めます。`scroll="body"`のDialogは、狭い画面でも32pxのマージンの場所を取るので、`large`の段階を32pxより大きくすると、そのDialogは画面より広くなります。

尺度は最初の呼び出しで渡してください。すでに強化されたテーマに`enhanceDensity`を呼ぶと、開発時にはエラーを記録し、そのテーマを変えずに返します。

テーマが最終的に持つ数値は、`theme.unstable_densityScale`（`spacing`、`touchTarget`、`iconSize`）として読み取れます。CSSではなくJavaScriptでサイズを計算するコードのためのものです。

:::warning
エンハンサーは、新しい段階を足すことにも、既存の段階を取り除くことにも対応していません。7つの段階と2つのサイズは固定です。
:::

## 密度のレシピ（Density recipes）

このレシピは、さまざまな種類のアプリケーションに対応するため、複数の密度を必要とするデザインシステムを示します。密度は低・中・高の3つで定義され、それぞれが独自のスペーシングの値とターゲットのサイズを持ちます。低と高は、ターゲットのサイズに合うように文字の大きさの段階も変えます。中は既定のままです。

上にある密度の選択欄で、密度ごとの違いを見てください。それぞれの密度の実際の値を見るには、「Show code」を押して`./densityRecipes.ts`のファイルを探してください。

{{"demo": "DensityRecipesDemo.js"}}
