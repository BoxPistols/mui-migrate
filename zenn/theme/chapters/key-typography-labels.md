---
title: "テーマのキー：typographyのbutton・caption・overline・inherit"
---

`typography.button`、`caption`、`overline`は、ボタンの文字、補足の小さい文字、項目名のような大文字の文字のスタイルです。`typography.inherit`は、親の文字のスタイルをそのまま受け継ぐための値です。この章では、この4つの下のキーを1つずつ説明し、最後に独自のバリアントの足し方を説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

{{keys typography.button typography.caption typography.overline typography.inherit}}

{{type button caption overline}}

`typography`はライトとダークで同じ値です。

## 既定値の決まり方

`button`、`caption`、`overline`は、`createTypography()`（`@mui/material/styles/createTypography.js`）が次の値から作ります。大きさと字間はMaterial Designの仕様のpxの値です。

| バリアント | 太さ | 大きさ（px） | 行の高さ | 字間（px） | 大文字 |
| --- | --- | --- | --- | --- | --- |
| `button` | `fontWeightMedium` | 14 | 1.75 | 0.4 | あり |
| `caption` | `fontWeightRegular` | 12 | 1.66 | 0.4 | なし |
| `overline` | `fontWeightRegular` | 12 | 2.66 | 1 | あり |

- `fontFamily`は`typography.fontFamily`の値
- `fontSize`は`pxToRem(大きさ)`。既定では「大きさ ÷ 16」のremです
- `letterSpacing`は「字間 ÷ 大きさ」を小数5桁に丸めたem。`typography.fontFamily`が既定値のときだけ付きます
- 大文字の「あり」は、`textTransform: 'uppercase'`が付くことを表します。`caption`には`textTransform`のキーがありません

`inherit`だけは計算されず、5つのキーがすべて`'inherit'`の文字列です。

## Typographyでの要素

| `variant` | 既定の要素（`variantMapping`） |
| --- | --- |
| `button` | `<span>` |
| `caption` | `<span>` |
| `overline` | `<span>` |
| `inherit` | `<p>` |

`button`、`caption`、`overline`はTypographyの`variantMapping`の既定値に無いので、`<span>`になります。`<span>`は行の中の要素なので、`caption`を段落として置くときは`component="p"`を渡すか、`display: 'block'`を当てます。

## `typography.button`

ボタンの文字のバリアントです。v9.6.0では、Button、Fab、Tab、ToggleButtonが、このバリアントのスタイルをそのまま根の要素に当てます。

- Buttonは、`size="small"`のとき`pxToRem(13)`、`size="large"`のとき`pxToRem(15)`で大きさを上書きします。`button.fontSize`が効くのは`size="medium"`（既定）のときだけです
- ToggleButtonも、`small`で13px、`large`で15pxに上書きします
- Tabは、`lineHeight`を`1.25`に上書きします。`wrapped`のときは大きさを`pxToRem(12)`に上書きします

{{demo key-typography-labels/ButtonText}}

### `typography.button.fontFamily`

`button`の書体です。既定値は`typography.fontFamily`と同じです。

### `typography.button.fontWeight`

`button`の太さです。既定値は`500`（`fontWeightMedium`）です。

### `typography.button.fontSize`

`button`の大きさです。既定値は`0.875rem`（14px）です。上のとおり、Buttonの`small`と`large`、ToggleButtonの`small`と`large`には効きません。

### `typography.button.lineHeight`

`button`の行の高さです。既定値は`1.75`です。Buttonの高さは、この値と上下の余白（`6px`）で決まります。既定の大きさでは24.5pxの行と12pxの余白で、36.5pxになります。

### `typography.button.letterSpacing`

`button`の字間です。既定値は`0.02857em`（0.4px ÷ 14px）です。`caption`と同じ0.4pxで、`body2`（0.15px）より広い値です。

### `typography.button.textTransform`

`button`の大文字への変換です。既定値は`'uppercase'`で、「Add task」は「ADD TASK」と出ます。CSSの`text-transform`で変えているので、HTMLの中の文字は「Add task」のままです。

英字を大文字にしたくないときは、`'none'`にします。

```ts
const theme = createTheme({
  typography: {
    button: { textTransform: 'none' },
  },
});
```

部品ごとに変えるときは、`components.MuiButton.styleOverrides.root`に`textTransform: 'none'`を書きます。テーマの`button`を変えると、Fab、Tab、ToggleButtonも一緒に変わります。

## `typography.caption`

補足の小さい文字のバリアントです。v9.6.0では、次の部品が使います。

- FormHelperText（TextFieldの`helperText`）が、このバリアントのスタイルをそのまま当てます
- StepIconの丸の中の数字が、`caption.fontSize`だけを使います（書体は`typography.fontFamily`です）

### `typography.caption.fontFamily`

`caption`の書体です。既定値は`typography.fontFamily`と同じです。StepIconの数字は、この値ではなく`typography.fontFamily`を読みます。

### `typography.caption.fontWeight`

`caption`の太さです。既定値は`400`（`fontWeightRegular`）です。

### `typography.caption.fontSize`

`caption`の大きさです。既定値は`0.75rem`（12px）です。FormHelperTextの文字と、StepIconの数字の大きさになります。`typography.fontSize`を小さくすると、この値も同じ割合で小さくなります（`fontSize: 13`で約11.1px）。

### `typography.caption.lineHeight`

`caption`の行の高さです。既定値は`1.66`です。

### `typography.caption.letterSpacing`

`caption`の字間です。既定値は`0.03333em`（0.4px ÷ 12px）です。

## `typography.overline`

項目名やカテゴリーの名前のような、小さい大文字の文字のバリアントです。v9.6.0の部品の中で、`overline`を使うところはありません。Typographyと`sx`の`typography: 'overline'`から使います。

### `typography.overline.fontFamily`

`overline`の書体です。既定値は`typography.fontFamily`と同じです。

### `typography.overline.fontWeight`

`overline`の太さです。既定値は`400`（`fontWeightRegular`）です。

### `typography.overline.fontSize`

`overline`の大きさです。既定値は`0.75rem`（12px）です。

### `typography.overline.lineHeight`

`overline`の行の高さです。既定値は`2.66`です。13のバリアントの中でいちばん大きく、1行の高さは約32pxになります。

### `typography.overline.letterSpacing`

`overline`の字間です。既定値は`0.08333em`（1px ÷ 12px）です。

### `typography.overline.textTransform`

`overline`の大文字への変換です。既定値は`'uppercase'`です。

次の見本は、`caption`と`overline`を変えたテーマです。入力欄の補足の文字（FormHelperText）、Stepperの数字、パネルの上の`overline`のラベルが変わります。入力欄は、ラベルを付けないOutlinedInputとFormHelperTextを、FormControlの中に並べて描いています。

{{demo key-typography-labels/CaptionOverline}}

## `typography.inherit`

親の要素の文字のスタイルを受け継ぐための値です。5つのキーはすべて`'inherit'`です。

`createTypography.js`には、この値をテーマから取り除く予定のコメント（「Typographyの部品がすでに`inherit`を扱っているので、テーマの`inherit`は取り除く」という趣旨）があります。v9.6.0の時点で、この値を読む部品はありません。

- Typographyの`variant="inherit"`は、テーマの`typography.inherit`を読みません。Typographyは、テーマのバリアントからスタイルを作るときに`inherit`を除き、代わりに`font: inherit`、`lineHeight: inherit`、`letterSpacing: inherit`を自分で当てます
- `sx`の`typography: 'inherit'`も、テーマの値を読みません。`styleFunctionSx`が、この組み合わせだけ値をそのまま返します
- TypeScriptの型（`TypographyVariant`）に`inherit`は無いので、`theme.typography.inherit`は型のエラーになり、`createTheme()`に`typography.inherit`を渡すこともできません

そのため、この値を変えても画面は変わりません。親の文字を受け継ぐ文字には、`<Typography variant="inherit">`を使います。Linkの`variant`の既定値も`inherit`です。

### `typography.inherit.fontFamily`

既定値は`'inherit'`です。

### `typography.inherit.fontWeight`

既定値は`'inherit'`です。

### `typography.inherit.fontSize`

既定値は`'inherit'`です。

### `typography.inherit.lineHeight`

既定値は`'inherit'`です。

### `typography.inherit.letterSpacing`

既定値は`'inherit'`です。

:::message
`cssVariables: true`のテーマでは、`inherit`からも`--mui-font-inherit: inherit inherit/inherit inherit`という変数が作られます。CSSの`inherit`は、一括指定の中で値の一部としては書けないので、この変数を`font`に使っても効きません。
:::

## 独自のバリアントを足す

13のバリアントのほかに、自分のバリアントを足せます。手順は次の3つです。

1. `createTheme()`の`typography`に、新しい名前でスタイルを渡す
2. 必要なら、`components.MuiTypography.defaultProps.variantMapping`で、そのバリアントの要素を決める。決めなければ`<span>`になる
3. TypeScriptでは、テーマの型とTypographyの`variant`の型に、新しい名前を足す

型の宣言は3つです。

- `TypographyVariants`（`@mui/material/styles`）は、`theme.typography`の型です。ここに足すと`theme.typography.taskMeta`が読めます
- `TypographyVariantsOptions`（`@mui/material/styles`）は、`createTheme()`に渡す`typography`の型です。ここに足すと`createTheme()`に渡せます
- `TypographyPropsVariantOverrides`（`@mui/material/Typography`）は、Typographyの`variant`に使える名前を決めます。`taskMeta: true`で足し、`h3: false`のように書くと既定のバリアントを外せます

{{demo key-typography-labels/CustomVariant}}

足したバリアントには、`typography.fontFamily`や`allVariants`は混ぜられません。`createTypography()`は、渡されたオブジェクトをそのまま`theme.typography`に入れるだけです。書体を書かなければ、親の要素の書体を受け継ぎます。

Typographyは、`theme.typography`の中のオブジェクトの値をすべてバリアントとして扱うので、足した名前の`variant`でスタイルが当たります。`sx`の`typography: 'taskMeta'`でも当たります。

既定のバリアントを使わないようにするときは、テーマで`undefined`を渡し、型で`false`にします。

```ts
const theme = createTheme({
  typography: {
    h3: undefined,
  },
});

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    h3: false;
  }
}
```

`h3: false`を宣言すると、`<Typography variant="h3">`が型のエラーになります。この宣言はプロジェクト全体に効くので、`h3`を使っている場所がないことを確かめてから書きます。

## 型

3つのバリアントの型は`TypographyStyle`（`CSSProperties`）です。Typographyの`variant`の型は次のとおりです。

```ts
interface TypographyPropsVariantOverrides {}

// TypographyOwnPropsの中
variant?: OverridableStringUnion<TypographyVariant | 'inherit', TypographyPropsVariantOverrides> | undefined;
variantMapping?: Partial<
  Record<OverridableStringUnion<TypographyVariant | 'inherit', TypographyPropsVariantOverrides>, string>
> | undefined;
```

`TypographyVariant`は13のバリアントの名前で、`inherit`は`variant`のpropにだけ足されています。
