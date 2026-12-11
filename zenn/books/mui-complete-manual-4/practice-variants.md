---
title: "実践：バリアントを足して短く書く"
---

Tailwind CSSでは、`cva`のような道具で「`intent`が`primary`ならこのクラス、`size`が`small`ならこのクラス」という組み合わせを作り、部品を`<Button intent="primary" size="small">`のように短く使います。MUIでは、同じことをテーマの`variants`と`defaultProps`で行います。この章を読むと、`<Button variant="dashed">`・`<Button size="xs">`・`<Chip variant="soft">`のような独自のバリアントを型が通る形で足し、部品の既定のpropsとスロットの既定を変え、自分の部品にもバリアントを持たせられるようになります。

## Tailwind CSSのバリアントの道具との対応

### `cva`の書き方

`cva`（パッケージ名は`class-variance-authority`、https://cva.style/docs ）は、部品の土台のクラスと、propの値ごとのクラスを1つのオブジェクトに書く道具です。公式のドキュメントの「Variants」のページ（https://cva.style/docs/getting-started/variants ）の例を短くすると、次の形です。

```ts
import { cva, type VariantProps } from 'class-variance-authority';

export const button = cva(['font-semibold', 'border', 'rounded'], {
  variants: {
    intent: {
      primary: ['bg-blue-500', 'text-white', 'border-transparent'],
      secondary: ['bg-white', 'text-gray-800', 'border-gray-400'],
    },
    size: {
      small: ['text-sm', 'py-1', 'px-2'],
      medium: ['text-base', 'py-2', 'px-4'],
    },
  },
  compoundVariants: [{ intent: 'primary', size: 'medium', class: 'uppercase' }],
  defaultVariants: { intent: 'primary', size: 'medium' },
});

export type ButtonProps = VariantProps<typeof button>;
```

`tailwind-variants`（https://www.tailwind-variants.org/ ）の`tv()`も、`base`・`variants`・`defaultVariants`を持つ同じ形のオブジェクトを受け取ります。

### MUIで同じことをする場所

| `cva` | MUI |
| --- | --- |
| 1つめの引数（土台のクラス） | 部品の既定のスタイル。変えるときはテーマの`styleOverrides.root` |
| `variants.size.small` | テーマの`variants`の`{ props: { size: 'small' }, style: … }` |
| `compoundVariants` | `props`に2つ以上のキーを書いた`variants`（`{ props: { variant: 'dashed', color: 'error' } }`） |
| `defaultVariants` | テーマの`defaultProps` |
| `VariantProps<typeof button>` | `ButtonPropsVariantOverrides`・`ButtonPropsSizeOverrides`などの型を広げる |
| 使う場所ごとに`className={button({ size: 'small' })}` | `<Button size="small">`。テーマに書けば、すべてのButtonに効く |

違いは、MUIの部品は`variant`・`size`・`color`のpropと、そのスタイルを最初から持っていることです。MUIでは、既定の組み合わせに名前を足す形で、バリアントを増やします。

## テーマに`variant`を足す

### 手続き

`<Button variant="dashed">`を使えるようにするまでの手続きは2つです。

1. TypeScriptの`ButtonPropsVariantOverrides`に`dashed`を足す
2. テーマの`components.MuiButton.styleOverrides.root.variants`に、`props: { variant: 'dashed' }`のスタイルを書く

```tsx
import Button from '@mui/material/Button';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    dashed: true;
  }
}

export const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [
            {
              props: { variant: 'dashed' },
              style: {
                padding: '5px 15px',
                border: '1px dashed currentColor',
                color: (theme.vars ?? theme).palette.primary.main,
              },
            },
          ],
        }),
      },
    },
  },
});

export function AddButton() {
  return <Button variant="dashed">Add task</Button>;
}
```

v9.6.0のButtonの既定のスタイルは、`variant`が`text`・`outlined`・`contained`のときだけ、文字の色・枠・地の色を決めています。それ以外の`variant`では、どれも当たりません。`dashed`の色や枠は、すべて自分で書きます。上の`padding: '5px 15px'`は、`outlined`と同じ値です（既定の`6px 16px`から枠の1pxを引いた値）。

### `color`と組み合わせる

`color`ごとに色を変えるときは、`props`に`variant`と`color`の両方を書きます。`cva`の`compoundVariants`にあたります。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    dashed: true;
  }
}

const COLORS = ['primary', 'secondary', 'error', 'warning', 'info', 'success'] as const;

export const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [
            {
              props: { variant: 'dashed' },
              style: {
                padding: '5px 15px',
                border: '1px dashed currentColor',
                '&.Mui-disabled': {
                  color: (theme.vars ?? theme).palette.action.disabled,
                  borderColor: (theme.vars ?? theme).palette.action.disabledBackground,
                },
              },
            },
            ...COLORS.map((color) => ({
              props: { variant: 'dashed' as const, color },
              style: {
                color: (theme.vars ?? theme).palette[color].main,
                '@media (hover: hover)': {
                  '&:hover': {
                    backgroundColor: theme.alpha(
                      (theme.vars ?? theme).palette[color].main,
                      (theme.vars ?? theme).palette.action.hoverOpacity,
                    ),
                  },
                },
              },
            })),
          ],
        }),
      },
    },
  },
});
```

`color`を渡していないButtonにも、`{ variant: 'dashed', color: 'primary' }`のスタイルが当たります。`variants`の`props`は、部品に渡したpropsのほかに、既定値を埋めた`ownerState`とも照らし合わされるためです（v9.6.0の`@mui/system`の`createStyled.js`の`processStyleVariants`は、`props[key]`か`props.ownerState[key]`のどちらかが一致すれば当てます）。Buttonの`ownerState.color`の既定値は`'primary'`です。

`palette`に独自の色（「実践：独自の色と値をテーマに足す」の`brand`など）を足したときは、`COLORS`にも足します。

### `size`を足す

`<Button size="xs">`も同じ手続きです。型は`ButtonPropsSizeOverrides`を広げます。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/Button' {
  interface ButtonPropsSizeOverrides {
    xs: true;
  }
}

export const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [
            {
              props: { size: 'xs' },
              style: {
                minWidth: 0,
                padding: '2px 8px',
                fontSize: theme.typography.pxToRem(12),
                lineHeight: 1.5,
              },
            },
            {
              // 枠のあるvariantは、枠の1pxぶん内側の余白を減らす
              props: (props) => props.size === 'xs' && props.variant === 'outlined',
              style: { padding: '1px 7px' },
            },
          ],
        }),
      },
    },
  },
});
```

既定の`size`の内側の余白は、`variant`ごとに決まっています。v9.6.0のButtonのソースの値は次のとおりです。

| `variant` | `small` | `medium` | `large` |
| --- | --- | --- | --- |
| `text` | `4px 5px`、13px | `6px 8px`、14px | `8px 11px`、15px |
| `outlined` | `3px 9px`、13px | `5px 15px`、14px | `7px 21px`、15px |
| `contained` | `4px 10px`、13px | `6px 16px`、14px | `8px 22px`、15px |

`medium`の文字の大きさは`typography.button`の`0.875rem`（14px）です。`dashed`のような独自の`variant`には、`small`と`large`の余白が当たりません（既定のスタイルの`props`が`{ size: 'small', variant: 'text' }`のように`variant`の名前まで指定しているため）。独自の`variant`を`small`や`large`で使うなら、その組み合わせも書きます。

次の見本は、上の`dashed`と`xs`に、`dashed`の`small`と`large`を足したテーマで描いたButtonです。

![見本「ButtonVariants」の画面](/images/mui-complete-manual/book/practice-variants/ButtonVariants.png =700x)

:::details ButtonVariants.tsx（コード、145行）
```tsx:ButtonVariants.tsx
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import { Fragment } from 'react';

// Buttonのvariantにdashed、sizeにxsを足す
declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    dashed: true;
  }
  interface ButtonPropsSizeOverrides {
    xs: true;
  }
}

const COLORS = ['primary', 'secondary', 'error', 'warning', 'info', 'success'] as const;

const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [
            {
              // 枠を破線にする。色は下のcolorごとの指定で決める
              props: { variant: 'dashed' },
              style: {
                padding: '5px 15px',
                border: '1px dashed currentColor',
                '&.Mui-disabled': {
                  color: (theme.vars ?? theme).palette.action.disabled,
                  borderColor: (theme.vars ?? theme).palette.action.disabledBackground,
                },
              },
            },
            ...COLORS.map((color) => ({
              props: { variant: 'dashed' as const, color },
              style: {
                color: (theme.vars ?? theme).palette[color].main,
                '@media (hover: hover)': {
                  '&:hover': {
                    backgroundColor: theme.alpha(
                      (theme.vars ?? theme).palette[color].main,
                      (theme.vars ?? theme).palette.action.hoverOpacity,
                    ),
                  },
                },
              },
            })),
            {
              // 既定のsmallとlargeは、variantごとに余白を決めている。dashedにはoutlinedと同じ値を書く
              props: { variant: 'dashed', size: 'small' },
              style: { padding: '3px 9px', fontSize: theme.typography.pxToRem(13) },
            },
            {
              props: { variant: 'dashed', size: 'large' },
              style: { padding: '7px 21px', fontSize: theme.typography.pxToRem(15) },
            },
            {
              // small（containedの内側の余白4px 10px、文字13px）より、さらに小さい大きさ
              props: { size: 'xs' },
              style: {
                minWidth: 0,
                padding: '2px 8px',
                fontSize: theme.typography.pxToRem(12),
                lineHeight: 1.5,
              },
            },
            {
              // 枠のあるvariantは、枠の1pxぶん内側の余白を減らす
              props: (props) => props.size === 'xs' && (props.variant === 'outlined' || props.variant === 'dashed'),
              style: { padding: '1px 7px' },
            },
          ],
        }),
      },
    },
  },
});

const SIZES = ['xs', 'small', 'medium'] as const;
const VARIANTS = ['contained', 'outlined', 'dashed'] as const;

// 入れ子のテーマの地と文字の色で囲む箱。入れ子のテーマにはtheme.varsが無いので、(theme.vars ?? theme)で読む
const Surface = styled(Stack)(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// variantを行、sizeを列にして並べる。列の幅はButtonの幅に合わせる
const VariantGrid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'auto repeat(3, max-content)',
  columnGap: theme.spacing(2),
  rowGap: theme.spacing(1.5),
  alignItems: 'center',
}));

// 等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

export default function ButtonVariants() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2}>
        <VariantGrid>
          <span />
          {SIZES.map((size) => (
            <CodeLabel key={size}>size=&quot;{size}&quot;</CodeLabel>
          ))}
          {VARIANTS.map((variant) => (
            <Fragment key={variant}>
              <CodeLabel>variant=&quot;{variant}&quot;</CodeLabel>
              {SIZES.map((size) => (
                // divで包み、Buttonが列の幅いっぱいに伸びないようにする
                <div key={size}>
                  <Button variant={variant} size={size}>
                    Add task
                  </Button>
                </div>
              ))}
            </Fragment>
          ))}
        </VariantGrid>
        <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {COLORS.map((color) => (
            <Button key={color} variant="dashed" color={color}>
              {color}
            </Button>
          ))}
          <Button variant="dashed" disabled>
            disabled
          </Button>
        </Stack>
      </Surface>
    </ThemeProvider>
  );
}
```
:::

### `props`の書き方

`props`には、オブジェクトと関数のどちらかを書きます。

| 書き方 | 当たる条件 |
| --- | --- |
| `props: { variant: 'dashed' }` | 書いたキーがすべて一致する（部品のpropsか`ownerState`のどちらかで） |
| `props: { variant: 'dashed', color: 'error' }` | 両方が一致する |
| `props: (props) => props.variant === 'dashed' && props.color !== 'secondary'` | 関数が`true`を返す |

関数の`props`は、「一致しない」「渡されていない」のような、オブジェクトでは書けない条件に使います。関数が受け取るのは、部品のpropsに`ownerState`を混ぜたオブジェクトです（`{ ...props, ...props.ownerState, ownerState }`）。

`style`にも関数を書けますが、v9.6.0の型では、`style`の関数の引数は`{ theme }`だけです。`ownerState`は実行時には届きますが、型にはありません。`ownerState`の値でスタイルを変えたいときは、値ごとに`variants`の項目を分けます。

### Chipに`variant="soft"`を足す

Chipの`variant`は`filled`と`outlined`です。地を薄い色にした`soft`を足します。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    soft: true;
  }
}

const COLORS = ['primary', 'secondary', 'success', 'error', 'info'] as const;

export const theme = createTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: COLORS.map((color) => ({
            props: { variant: 'soft' as const, color },
            style: {
              backgroundColor: theme.alpha((theme.vars ?? theme).palette[color].main, 0.12),
              color: (theme.vars ?? theme).palette[color].dark,
              ...theme.applyStyles('dark', {
                backgroundColor: theme.alpha((theme.vars ?? theme).palette[color].main, 0.16),
                color: (theme.vars ?? theme).palette[color].light,
              }),
            },
          })),
        }),
      },
    },
  },
});
```

v9.6.0のChipは、`color`の地の色（`main`）と文字の色（`contrastText`）を、`variant`に関係なく`{ props: { color } }`で当てています。`soft`ではこの2つを上書きします。テーマの`styleOverrides`は部品の既定のスタイルより後に並ぶので、同じプロパティなら`styleOverrides`の値が効きます。

![見本「ChipSoft」の画面](/images/mui-complete-manual/book/practice-variants/ChipSoft.png =700x)

:::details ChipSoft.tsx（コード、78行）
```tsx:ChipSoft.tsx
import Chip from '@mui/material/Chip';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import { Fragment } from 'react';

// Chipのvariantにsoftを足す
declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    soft: true;
  }
}

// warningはdarkの色（#e65100）を薄い地に置くとコントラスト比が4.5に届かないので、ここでは並べない
const COLORS = ['primary', 'secondary', 'success', 'error', 'info'] as const;

const theme = createTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: COLORS.map((color) => ({
            // 地はmainを12%の濃さにした色、文字はdark。ダークの配色では文字をlightにする
            props: { variant: 'soft' as const, color },
            style: {
              backgroundColor: theme.alpha((theme.vars ?? theme).palette[color].main, 0.12),
              color: (theme.vars ?? theme).palette[color].dark,
              ...theme.applyStyles('dark', {
                backgroundColor: theme.alpha((theme.vars ?? theme).palette[color].main, 0.16),
                color: (theme.vars ?? theme).palette[color].light,
              }),
            },
          })),
        }),
      },
    },
  },
});

const VARIANTS = ['filled', 'outlined', 'soft'] as const;

// 入れ子のテーマの地と文字の色で囲み、variantを行、colorを列にして並べる箱。
// 入れ子のテーマにはtheme.varsが無いので、(theme.vars ?? theme)で読む
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'auto repeat(5, max-content)',
  columnGap: theme.spacing(1),
  rowGap: theme.spacing(1.5),
  alignItems: 'center',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 等幅のコードのラベル。右の余白で、Chipの列との間を空ける
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  paddingRight: theme.spacing(1),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

export default function ChipSoft() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        {VARIANTS.map((variant) => (
          <Fragment key={variant}>
            <CodeLabel>variant=&quot;{variant}&quot;</CodeLabel>
            {COLORS.map((color) => (
              <Chip key={color} label={color} color={color} variant={variant} size="small" />
            ))}
          </Fragment>
        ))}
      </Surface>
    </ThemeProvider>
  );
}
```
:::

上の`COLORS`に`warning`を入れていないのは、`warning.dark`（ライトでは`#e65100`）を`warning.main`の12%の地に置くと、コントラスト比が約3.3で、通常の大きさの文字の基準の4.5に届かないためです（v9.6.0の既定の色で計算しました）。ほかの5つの色の`dark`は4.7〜6.8です。`warning`の`soft`を使うときは、文字の色に`warning.dark`より暗い色を書きます。

### 2つの書き方：`components.MuiChip.variants`と`styleOverrides.root.variants`

テーマの`variants`は、2つの場所に書けます。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    soft: true;
  }
}

// 部品の直下に書く形
export const themeA = createTheme({
  components: {
    MuiChip: {
      variants: [{ props: { variant: 'soft' }, style: { fontWeight: 500 } }],
    },
  },
});

// styleOverridesのスロットの中に書く形（公式のドキュメントの例はこちら）
export const themeB = createTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        root: {
          variants: [{ props: { variant: 'soft' }, style: { fontWeight: 500 } }],
        },
      },
    },
  },
});
```

v9.6.0の型と実行のしかたで確かめた違いは次のとおりです。

| | `components.MuiChip.variants` | `styleOverrides.root.variants` |
| --- | --- | --- |
| 型 | `Components`の`variants`（型は`ComponentsVariants`）。`@deprecated`の印は無い | `styleOverrides`のスロットのスタイルの中の`variants`。`@deprecated`の印は無い |
| 当たるスロット | `root`だけ（`root`以外のスロットでは、v9.6.0の`styled()`が`variants`を読まない） | どのスロットにも書ける（`label`・`icon`など） |
| 当たる順番 | `styleOverrides`の後 | `styleOverrides`の中 |
| `props`の関数の引数の型 | `Partial<ChipProps> & { ownerState: Partial<ChipProps> }` | Chipのpropsに`ownerState`を足した型（`ownerState`も読める） |
| `style`の関数の引数の型 | `{ theme }` | `{ theme }` |

どちらも動き、どちらも型に残っています。公式のドキュメントの「テーマでのコンポーネントの設定」のページ（https://mui.com/material-ui/customization/theme-components/#variants ）の例は`styleOverrides.root.variants`の形で、スロットごとに書ける点でもこちらが広く使えます。この本の例は`styleOverrides`の形で書いています。

同じページには、`styleOverrides`のスロットに`({ ownerState, theme }) => ({ … })`の関数を書いて`ownerState`で分ける書き方は非推奨で、代わりに`variants`を使うように書かれています。

### 型の宣言

`variant`・`size`・`color`に名前を足せる型は、v9.6.0では次のとおりです。どれも`declare module '@mui/material/<部品の名前>'`の中で広げます。

| 部品 | `variant` | `size` | `color` |
| --- | --- | --- | --- |
| Alert | `AlertPropsVariantOverrides` | | `AlertPropsColorOverrides` |
| Avatar | `AvatarPropsVariantOverrides` | | |
| Badge | `BadgePropsVariantOverrides` | | `BadgePropsColorOverrides` |
| Button | `ButtonPropsVariantOverrides` | `ButtonPropsSizeOverrides` | `ButtonPropsColorOverrides` |
| ButtonGroup | `ButtonGroupPropsVariantOverrides` | `ButtonGroupPropsSizeOverrides` | `ButtonGroupPropsColorOverrides` |
| Checkbox | | `CheckboxPropsSizeOverrides` | `CheckboxPropsColorOverrides` |
| Chip | `ChipPropsVariantOverrides` | `ChipPropsSizeOverrides` | `ChipPropsColorOverrides` |
| CircularProgress | `CircularProgressPropsVariantOverrides` | | `CircularProgressPropsColorOverrides` |
| Divider | `DividerPropsVariantOverrides` | | |
| Fab | `FabPropsVariantOverrides` | `FabPropsSizeOverrides` | `FabPropsColorOverrides` |
| IconButton | | `IconButtonPropsSizeOverrides` | `IconButtonPropsColorOverrides` |
| LinearProgress | `LinearProgressPropsVariantOverrides` | | `LinearProgressPropsColorOverrides` |
| Pagination | `PaginationPropsVariantOverrides` | `PaginationPropsSizeOverrides` | `PaginationPropsColorOverrides` |
| Paper | `PaperPropsVariantOverrides` | | |
| Radio | | `RadioPropsSizeOverrides` | `RadioPropsColorOverrides` |
| Skeleton | `SkeletonPropsVariantOverrides` | | |
| Slider | | `SliderPropsSizeOverrides` | `SliderPropsColorOverrides` |
| Switch | | `SwitchPropsSizeOverrides` | `SwitchPropsColorOverrides` |
| Tabs | `TabsPropsVariantOverrides` | | |
| TextField | | `TextFieldPropsSizeOverrides` | `TextFieldPropsColorOverrides` |
| ToggleButton | | `ToggleButtonPropsSizeOverrides` | `ToggleButtonPropsColorOverrides` |
| Toolbar | `ToolbarPropsVariantOverrides` | | |
| Typography | `TypographyPropsVariantOverrides` | | `TypographyPropsColorOverrides` |

このほかに、AutocompleteとRatingとTableとTableCellとInputLabelとFormControlとInputBaseとIconとSvgIconとToggleButtonGroupとPaginationItemとAvatarGroupとImageListとFormHelperTextにも、同じ名前の形の型があります（`AutocompletePropsSizeOverrides`など）。`color`の型の全体は「実践：独自の色と値をテーマに足す」に表があります。

`variant`の名前を足しても、既定の名前（`text`・`outlined`・`contained`）は消えません。既定の名前を使えなくするには、`ButtonPropsVariantOverrides`に`text: false`のように書きます。

## `defaultProps`で既定を変える

`cva`の`defaultVariants`にあたるのが、テーマの`defaultProps`です。propを書かなかったときの値を、部品ごとに変えます。

```ts
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  components: {
    MuiButton: {
      defaultProps: { size: 'small', disableElevation: true },
      styleOverrides: { root: { textTransform: 'none' } },
    },
    MuiChip: {
      defaultProps: { size: 'small', variant: 'outlined' },
    },
    MuiPaper: {
      defaultProps: { variant: 'outlined' },
    },
    MuiList: {
      defaultProps: { dense: true },
    },
    MuiListItemText: {
      defaultProps: {
        slotProps: {
          secondary: { variant: 'caption' },
        },
      },
      // どの画面でも同じにする見た目は、defaultPropsのsxでなくstyleOverridesに書く
      styleOverrides: {
        primary: ({ theme }) => ({ fontWeight: theme.typography.fontWeightMedium }),
      },
    },
  },
});
```

次の見本は、同じJSXを、左は既定のテーマ、右は上のテーマで描いたものです。右では、Buttonが小さくなって影と大文字への変換が消え、Chipが小さい枠だけの形に、Paperが枠の形に、一覧の行が詰まった形になっています。一覧の行は、1つめの文字が太く、2つめの文字が小さくなっています。

![見本「DefaultProps」の画面](/images/mui-complete-manual/book/practice-variants/DefaultProps.png =700x)

:::details DefaultProps.tsx（コード、106行）
```tsx:DefaultProps.tsx
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

// 同じJSXを、既定のテーマと、defaultProps・styleOverridesを書いたテーマで描く
const compact = createTheme({
  components: {
    MuiButton: {
      defaultProps: { size: 'small', disableElevation: true },
      styleOverrides: { root: { textTransform: 'none' } },
    },
    MuiChip: {
      defaultProps: { size: 'small', variant: 'outlined' },
    },
    MuiPaper: {
      defaultProps: { variant: 'outlined' },
    },
    MuiList: {
      defaultProps: { dense: true },
    },
    MuiListItemText: {
      // slotPropsは、使う側で書いたslotPropsとスロットごとに混ぜられる
      defaultProps: {
        slotProps: {
          secondary: { variant: 'caption' },
        },
      },
      // どの画面でも同じにする見た目は、defaultPropsのsxでなくstyleOverridesに書く
      styleOverrides: {
        primary: ({ theme }) => ({ fontWeight: theme.typography.fontWeightMedium }),
      },
    },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'createTheme()', theme: createTheme() },
  { label: 'defaultProps + styleOverrides', theme: compact },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地と文字の色で囲む箱。入れ子のテーマにはtheme.varsが無いので、(theme.vars ?? theme)で読む
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(1.5),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 等幅のコードのラベル。箱の1行めに置く
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
}));

function Sample() {
  return (
    <Paper sx={{ p: 1.5 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 1 }}>
        <Typography variant="subtitle1" component="p" sx={{ flex: 1, fontWeight: 'medium' }}>
          Tasks
        </Typography>
        <Chip label="3 open" />
        <Button variant="contained">Add task</Button>
      </Stack>
      <List disablePadding>
        <ListItem disableGutters>
          <ListItemText primary="Write tests" secondary="Alex · Due Dec 14" />
        </ListItem>
        <ListItem disableGutters>
          <ListItemText primary="Review the release notes" secondary="Sam · Due Dec 18" />
        </ListItem>
      </List>
    </Paper>
  );
}

export default function DefaultProps() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <CodeLabel>{label}</CodeLabel>
            <Sample />
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

### 渡したpropsとの混ぜ方

部品に渡したpropsと`defaultProps`は、v9.6.0の`@mui/utils`の`resolveProps`で混ぜられます。

| prop | 混ぜ方 |
| --- | --- |
| ふつうのprop（`size`、`variant`、`sx`など） | 部品に渡さなかった（`undefined`の）ときだけ、`defaultProps`の値になる |
| `slots` | キーごとに混ぜる。部品に渡した値が優先される |
| `slotProps` | スロットごとに、さらにその中のpropごとに混ぜる。部品に渡した値が優先される |
| `className`、`style` | 部品に渡すと`defaultProps`の値は使われない。テーマの`components.mergeClassNameAndStyle: true`のときだけ、両方が混ぜられる |

`sx`は混ぜられません。`defaultProps`に`sx`を書き、部品にも`sx`を渡すと、部品の`sx`だけが当たります。すべての部品に当てたいスタイルは、`defaultProps.sx`でなく`styleOverrides`に書きます。

### `slotProps`の既定

部品の中の要素（スロット）に渡すpropsも、`defaultProps.slotProps`で既定を決められます。上の例では、ListItemTextの`secondary`のスロットに`variant: 'caption'`を渡しています。部品に`slotProps={{ secondary: { noWrap: true } }}`を渡しても、`secondary`のスロットの`variant`は残ります（スロットの中のpropごとに混ぜられるため）。

スロットの`sx`は、部品の`sx`と同じく混ぜられません。`defaultProps.slotProps.primary.sx`に書いたスタイルは、使う側が`slotProps={{ primary: { sx: … } }}`を渡すと使われなくなります。上の例で、`primary`の文字の太さを`slotProps`でなく`styleOverrides.primary`に書いているのはこのためです。`slotProps`の既定には、`variant`のような見た目を選ぶpropを書きます。

## `styleOverrides`のスロットの名前の調べ方

`styleOverrides`のキーには、部品の中の要素（スロット）の名前と、状態の名前を書きます。名前は次の3つの場所で調べられます。

1. 型の宣言：`@mui/material/<部品>/<部品のclassesの名前>.d.ts`。Buttonなら`Button/buttonClasses.d.ts`の`ButtonClasses`のキー（`root`・`startIcon`・`endIcon`・`sizeSmall`・`colorPrimary`など）が、`styleOverrides`に書ける名前です。`ComponentNameToClassKey`の`MuiButton`も同じ名前の並びです
2. 公式のAPIのページ：各部品のAPIのページ（ButtonならButton APIのページ）の「CSS classes」の表
3. ブラウザーの開発者ツール：描かれた要素のクラスの名前。`MuiButton-root`・`MuiButton-startIcon`のように、`Mui<部品の名前>-<スロットの名前>`の形です

```ts
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  components: {
    MuiButton: {
      styleOverrides: {
        // アイコンの右の余白（既定値は8px）
        startIcon: { marginRight: 4 },
      },
    },
    MuiChip: {
      styleOverrides: {
        // 文字の左右の余白（既定値は12px、size="small"では8px。variant="outlined"ではそれぞれ1px少ない）
        label: { paddingLeft: 10, paddingRight: 10 },
      },
    },
  },
});
```

独自の`variant`や`size`を渡すと、v9.6.0のButtonは`MuiButton-dashed`・`MuiButton-sizeXs`のようなクラスの名前も要素に付けます。`styleOverrides`にも`dashed`や`sizeXs`のキーで書けば実行時には当たりますが、`ButtonClasses`の型にこれらの名前は無いので、TypeScriptでは型の誤りになります。独自の名前のスタイルは、`variants`に書きます。

## `styled()`の`variants`で自分の部品にバリアントを持たせる

自分で作る部品にも、同じ`variants`の書き方が使えます。`styled()`に渡すスタイルのオブジェクトに`variants`を書くと、部品に渡したpropsと照らし合わされます。どの画面でも同じにするMUIの部品の見た目はテーマに、1つの画面で繰り返す自分の部品の見た目は`styled()`に書きます。

次の見本の`StatusLabel`は、タスクの状態（`status`）と大きさ（`size`）のpropで見た目が変わるラベルです。`.map()`で並べる行（`TaskRow`）と題（`TaskTitle`）も、`sx`でなく`styled()`の部品にしています。

![見本「StyledVariants」の画面](/images/mui-complete-manual/book/practice-variants/StyledVariants.png =700x)

:::details StyledVariants.tsx（コード、100行）
```tsx:StyledVariants.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

type Status = 'todo' | 'doing' | 'done' | 'blocked';
type Size = 'sm' | 'md';

interface StatusLabelProps {
  status: Status;
  size?: Size;
}

// 自分の部品にバリアントを持たせる。propsの値ごとのスタイルをvariantsに並べる。
// statusとsizeはDOMに渡さない（spanの属性にならないようにする）
const StatusLabel = styled('span', {
  shouldForwardProp: (prop) => prop !== 'status' && prop !== 'size',
})<StatusLabelProps>(({ theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  borderRadius: 999,
  fontWeight: theme.typography.fontWeightMedium,
  lineHeight: 1.5,
  border: '1px solid transparent',
  variants: [
    { props: { size: 'sm' }, style: { padding: '0 8px', fontSize: theme.typography.pxToRem(12) } },
    // sizeを渡さないときもmdにする（propsの関数で、undefinedも当てはまるようにする）
    { props: ({ size }) => size === undefined || size === 'md', style: { padding: '2px 10px', fontSize: theme.typography.pxToRem(13) } },
    {
      props: { status: 'todo' },
      style: { color: (theme.vars ?? theme).palette.text.secondary, borderColor: (theme.vars ?? theme).palette.divider },
    },
    {
      props: { status: 'doing' },
      style: {
        color: (theme.vars ?? theme).palette.info.dark,
        backgroundColor: theme.alpha((theme.vars ?? theme).palette.info.main, 0.12),
      },
    },
    {
      props: { status: 'done' },
      style: {
        color: (theme.vars ?? theme).palette.success.dark,
        backgroundColor: theme.alpha((theme.vars ?? theme).palette.success.main, 0.12),
      },
    },
    {
      props: { status: 'blocked' },
      style: {
        color: (theme.vars ?? theme).palette.error.dark,
        backgroundColor: theme.alpha((theme.vars ?? theme).palette.error.main, 0.12),
      },
    },
  ],
}));

// タスクの行。並べ方はStackのprops（direction、spacing）で書き、枠と余白をここに書く
const TaskRow = styled(Stack)(({ theme }) => ({
  alignItems: 'center',
  padding: theme.spacing(1, 1.5),
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  borderRadius: (theme.vars ?? theme).shape.borderRadius,
}));

// 題は残りの幅を取る。minWidth: 0が無いと、長い題が省略されずに行からはみ出す
const TaskTitle = styled(Typography)({
  flex: 1,
  minWidth: 0,
});

const TASKS: { title: string; status: Status }[] = [
  { title: 'Plan the sprint', status: 'done' },
  { title: 'Write tests', status: 'doing' },
  { title: 'Review the release notes', status: 'todo' },
  { title: 'Update the CI image', status: 'blocked' },
];

export default function StyledVariants() {
  return (
    <Stack spacing={1} sx={{ width: '100%', maxWidth: 420 }}>
      {TASKS.map((task) => (
        <TaskRow key={task.title} direction="row" spacing={1.5} useFlexGap>
          <TaskTitle noWrap>{task.title}</TaskTitle>
          <StatusLabel status={task.status}>{task.status}</StatusLabel>
        </TaskRow>
      ))}
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Typography variant="body2" color="textSecondary">
          size=&quot;sm&quot;
        </Typography>
        <StatusLabel status="doing" size="sm">
          doing
        </StatusLabel>
        <StatusLabel status="done" size="sm">
          done
        </StatusLabel>
      </Stack>
    </Stack>
  );
}
```
:::

見本のコードの要点は3つです。

- `status`と`size`は、`shouldForwardProp`でDOMに渡さないようにしています。`styled()`にHTMLの要素を渡したときの既定の判定では、`size`は`input`や`select`の属性の名前として正しいと判定され、DOMに渡されます（「実践：RowやCenterのような部品を切り出す」）。Reactが`span`に書き出すのは`size`が1以上の数のときだけで、`'sm'`や`'md'`では属性は出ませんが、見た目のためのpropはDOMに渡さない形にそろえています
- `size`を渡さないときも`md`の見た目にするため、`md`の`props`は関数で`size === undefined || size === 'md'`と書いています。オブジェクトの`{ size: 'md' }`は、`size`を渡さないときは一致しません。`styled()`だけで作った部品には、既定値を埋めた`ownerState`が無いためです
- 色は`(theme.vars ?? theme).palette`から読んでいます。CSSテーマ変数を有効にしたテーマでは、ダークの配色で色が切り替わります

`cva`の`defaultVariants`のように既定値を持たせたいときは、関数の部品で包んで既定値を決めてから`styled()`の部品に渡す形にもできます。

```tsx
import type { ComponentProps } from 'react';
import { styled } from '@mui/material/styles';

interface StatusLabelOwnProps {
  status: 'todo' | 'doing' | 'done';
  size?: 'sm' | 'md';
}

const StatusLabelRoot = styled('span', {
  shouldForwardProp: (prop) => prop !== 'status' && prop !== 'size',
})<StatusLabelOwnProps>(({ theme }) => ({
  borderRadius: 999,
  variants: [
    { props: { size: 'sm' }, style: { padding: '0 8px', fontSize: theme.typography.pxToRem(12) } },
    { props: { size: 'md' }, style: { padding: '2px 10px', fontSize: theme.typography.pxToRem(13) } },
    { props: { status: 'done' }, style: { color: (theme.vars ?? theme).palette.success.dark } },
  ],
}));

type StatusLabelProps = ComponentProps<typeof StatusLabelRoot>;

export function StatusLabel({ size = 'md', ...other }: StatusLabelProps) {
  return <StatusLabelRoot size={size} {...other} />;
}
```
