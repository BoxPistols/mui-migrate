---
title: "実践：バリアントを足して短く書く（1/2）"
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

```html-embed
<div class="mui-demo"><div class="xe"><div class="xf"><span></span><code class="xg">size="xs"</code><code class="xg">size="small"</code><code class="xg">size="medium"</code><code class="xg">variant="contained"</code><div><span class="x0" role="button" style="text-align: center;">Add task</span></div><div><span class="x1" role="button" style="text-align: center;">Add task</span></div><div><span class="x2" role="button" style="text-align: center;">Add task</span></div><code class="xg">variant="outlined"</code><div><span class="x3" role="button" style="text-align: center;">Add task</span></div><div><span class="x4" role="button" style="text-align: center;">Add task</span></div><div><span class="x5" role="button" style="text-align: center;">Add task</span></div><code class="xg">variant="dashed"</code><div><span class="x6" role="button" style="text-align: center;">Add task</span></div><div><span class="x7" role="button" style="text-align: center;">Add task</span></div><div><span class="x8" role="button" style="text-align: center;">Add task</span></div></div><div class="xh"><span class="x8" role="button" style="text-align: center;">primary</span><span class="x9" role="button" style="text-align: center;">secondary</span><span class="xa" role="button" style="text-align: center;">error</span><span class="xb" role="button" style="text-align: center;">warning</span><span class="xc" role="button" style="text-align: center;">info</span><span class="xd" role="button" style="text-align: center;">success</span><span class="Mui-disabled x8" role="button" style="text-align: center;">disabled</span></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x3,.x1,.x4,.x2,.x5,.x6,.x7,.x8{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box}.x0,.x3,.x1,.x4,.x2,.x5{margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x0,.x3{letter-spacing:0.02857em;text-transform:uppercase}.x0{border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;min-width:0px;padding:2px 8px;font-size:0.75rem;line-height:1.5}.x3{border-radius:4px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);min-width:0px;font-size:0.75rem;line-height:1.5;padding:1px 7px}.x1,.x4{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x1{border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;padding:4px 10px;font-size:0.8125rem}.x4{border-radius:4px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem}.x2,.x5{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x2{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x5{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x6,.x7,.x8{background-color:transparent;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x6{letter-spacing:0.02857em;text-transform:uppercase;border-radius:4px;border:1px dashed;color:rgb(25,118,210);min-width:0px;font-size:0.75rem;line-height:1.5;padding:1px 7px}.x7{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;border:1px dashed;color:rgb(25,118,210);padding:3px 9px;font-size:0.8125rem}.x8{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;padding:5px 15px;border:1px dashed;color:rgb(25,118,210)}.x9{--variant-outlinedColor:#9c27b0;--variant-outlinedBorder:rgba(156,39,176,0.5);--variant-containedColor:#fff;--variant-containedBg:#9c27b0;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;padding:5px 15px;border:1px dashed;color:rgb(156,39,176)}.xa{--variant-outlinedColor:#d32f2f;--variant-outlinedBorder:rgba(211,47,47,0.5);--variant-containedColor:#fff;--variant-containedBg:#d32f2f;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;padding:5px 15px;border:1px dashed;color:rgb(211,47,47)}.xb{--variant-outlinedColor:#ed6c02;--variant-outlinedBorder:rgba(237,108,2,0.5);--variant-containedColor:#fff;--variant-containedBg:#ed6c02;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;padding:5px 15px;border:1px dashed;color:rgb(237,108,2)}.xc{--variant-outlinedColor:#0288d1;--variant-outlinedBorder:rgba(2,136,209,0.5);--variant-containedColor:#fff;--variant-containedBg:#0288d1;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;padding:5px 15px;border:1px dashed;color:rgb(2,136,209)}.xd{--variant-outlinedColor:#2e7d32;--variant-outlinedBorder:rgba(46,125,50,0.5);--variant-containedColor:#fff;--variant-containedBg:#2e7d32;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:4px;padding:5px 15px;border:1px dashed;color:rgb(46,125,50)}.mui-demo{justify-content:center;padding:24px;display:flex}.xe,.xh{display:flex}.xe{flex-direction:column;width:100%;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.xh{flex-direction:row;gap:8px;flex-wrap:wrap}.xf{display:grid;grid-template-columns:auto repeat(3,max-content);column-gap:16px;row-gap:12px;align-items:center}.xg{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:rgba(0,0,0,0.6)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.xe>:not(style):not(style){margin:0}.xe>:not(style)~:not(style){margin-top:16px}.x0.Mui-disabled{color:rgba(0,0,0,0.26)}.x0.Mui-disabled{color:rgba(0,0,0,0.26);box-shadow:none;background-color:rgba(0,0,0,0.12)}.x1.Mui-disabled{color:rgba(0,0,0,0.26)}.x1.Mui-disabled{color:rgba(0,0,0,0.26);box-shadow:none;background-color:rgba(0,0,0,0.12)}.x2.Mui-disabled{color:rgba(0,0,0,0.26)}.x2.Mui-disabled{color:rgba(0,0,0,0.26);box-shadow:none;background-color:rgba(0,0,0,0.12)}.x3.Mui-disabled{color:rgba(0,0,0,0.26)}.x3.Mui-disabled{border:1px solid rgba(0,0,0,0.12)}.x4.Mui-disabled{color:rgba(0,0,0,0.26)}.x4.Mui-disabled{border:1px solid rgba(0,0,0,0.12)}.x5.Mui-disabled{color:rgba(0,0,0,0.26)}.x5.Mui-disabled{border:1px solid rgba(0,0,0,0.12)}.x6.Mui-disabled{color:rgba(0,0,0,0.26)}.x6.Mui-disabled{color:rgba(0,0,0,0.26);border-color:rgba(0,0,0,0.12)}.x7.Mui-disabled{color:rgba(0,0,0,0.26)}.x7.Mui-disabled{color:rgba(0,0,0,0.26);border-color:rgba(0,0,0,0.12)}.x8.Mui-disabled{color:rgba(0,0,0,0.26)}.x8.Mui-disabled{color:rgba(0,0,0,0.26);border-color:rgba(0,0,0,0.12)}.x9.Mui-disabled{color:rgba(0,0,0,0.26)}.x9.Mui-disabled{color:rgba(0,0,0,0.26);border-color:rgba(0,0,0,0.12)}.xa.Mui-disabled{color:rgba(0,0,0,0.26)}.xa.Mui-disabled{color:rgba(0,0,0,0.26);border-color:rgba(0,0,0,0.12)}.xb.Mui-disabled{color:rgba(0,0,0,0.26)}.xb.Mui-disabled{color:rgba(0,0,0,0.26);border-color:rgba(0,0,0,0.12)}.xc.Mui-disabled{color:rgba(0,0,0,0.26)}.xc.Mui-disabled{color:rgba(0,0,0,0.26);border-color:rgba(0,0,0,0.12)}.xd.Mui-disabled{color:rgba(0,0,0,0.26)}.xd.Mui-disabled{color:rgba(0,0,0,0.26);border-color:rgba(0,0,0,0.12)}</style>
```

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

```html-embed
<div class="mui-demo"><div class="x0"><code class="x1">variant="filled"</code><div class="x2"><span class="x3">primary</span></div><div class="x4"><span class="x3">secondary</span></div><div class="x5"><span class="x3">success</span></div><div class="x6"><span class="x3">error</span></div><div class="x7"><span class="x3">info</span></div><code class="x1">variant="outlined"</code><div class="x8"><span class="x9">primary</span></div><div class="xa"><span class="x9">secondary</span></div><div class="xb"><span class="x9">success</span></div><div class="xc"><span class="x9">error</span></div><div class="xd"><span class="x9">info</span></div><code class="x1">variant="soft"</code><div class="xe"><span class="x3">primary</span></div><div class="xf"><span class="x3">secondary</span></div><div class="xg"><span class="x3">success</span></div><div class="xh"><span class="x3">error</span></div><div class="xi"><span class="x3">info</span></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:auto repeat(5,max-content);column-gap:8px;row-gap:12px;align-items:center;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x1{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;padding-right:8px;color:rgba(0,0,0,0.6)}.x2,.x8,.xe,.x4,.xa,.xf,.x5,.xb,.xg,.x6,.xc,.xh,.x7,.xd,.xi{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px}.x2,.x8,.xe{background-color:#1976d2;color:#fff}.x8{background-color:transparent;border:1px solid #bdbdbd;color:#1976d2;border:1px solid rgba(25,118,210,0.7)}.xe{background-color:rgba(25,118,210,0.12);color:#1565c0}.x4,.xa,.xf{background-color:#9c27b0;color:#fff}.xa{background-color:transparent;border:1px solid #bdbdbd;color:#9c27b0;border:1px solid rgba(156,39,176,0.7)}.xf{background-color:rgba(156,39,176,0.12);color:#7b1fa2}.x5,.xb,.xg{background-color:#2e7d32;color:#fff}.xb{background-color:transparent;border:1px solid #bdbdbd;color:#2e7d32;border:1px solid rgba(46,125,50,0.7)}.xg{background-color:rgba(46,125,50,0.12);color:#1b5e20}.x6,.xc,.xh{background-color:#d32f2f;color:#fff}.xc{background-color:transparent;border:1px solid #bdbdbd;color:#d32f2f;border:1px solid rgba(211,47,47,0.7)}.xh{background-color:rgba(211,47,47,0.12);color:#c62828}.x7,.xd,.xi{background-color:#0288d1;color:#fff}.xd{background-color:transparent;border:1px solid #bdbdbd;color:#0288d1;border:1px solid rgba(2,136,209,0.7)}.xi{background-color:rgba(2,136,209,0.12);color:#01579b}.x3,.x9{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x3{padding-left:8px;padding-right:8px}.x9{padding-left:11px;padding-right:11px;padding-left:8px;padding-right:8px;padding-left:7px;padding-right:7px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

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

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><code class="x4">createTheme()</code><div class="x5" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><div class="x6"><p class="MuiTypography-root x7">Tasks</p><div class="x8"><span class="x9">3 open</span></div><span class="x0" role="button" style="text-align: center;">Add task</span></div><ul class="xa"><li class="xb"><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">Write tests</span><p class="MuiTypography-root MuiListItemText-secondary xe">Alex · Due Dec 14</p></div></li><li class="xb"><div class="xc"><span class="MuiTypography-root MuiListItemText-primary xd">Review the release notes</span><p class="MuiTypography-root MuiListItemText-secondary xe">Sam · Due Dec 18</p></div></li></ul></div></div><div class="x3"><code class="x4">defaultProps + styleOverrides</code><div class="xf"><div class="x6"><p class="MuiTypography-root x7">Tasks</p><div class="xg"><span class="xh">3 open</span></div><span class="x1" role="button" style="text-align: center;">Add task</span></div><ul class="xa"><li class="xi"><div class="xj"><span class="MuiTypography-root MuiListItemText-primary xk">Write tests</span><span class="MuiTypography-root MuiListItemText-secondary xl">Alex · Due Dec 14</span></div></li><li class="xi"><div class="xj"><span class="MuiTypography-root MuiListItemText-primary xk">Review the release notes</span><span class="MuiTypography-root MuiListItemText-secondary xl">Sam · Due Dec 18</span></div></li></ul></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x0{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{line-height:1.75;letter-spacing:0.02857em;min-width:64px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);padding:4px 10px;font-size:0.8125rem;box-shadow:none;text-transform:none}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x3{padding:12px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x4{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;display:block;margin-bottom:8px}.x5,.xf{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px}.x5{box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);padding:12px}.xf{border:1px solid rgba(0,0,0,0.12);padding:12px}.x6,.xb,.xi{display:flex}.x6{flex-direction:row;align-items:center;margin-bottom:8px}.xb,.xi{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px}.xi{padding-top:4px;padding-bottom:4px}.x7,.xd,.xk,.xe,.xl{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x7,.xd{font-size:1rem}.x7{line-height:1.75;letter-spacing:0.00938em;flex:1;font-weight:500}.xd{line-height:1.5;letter-spacing:0.00938em}.xk,.xe{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xe{color:rgba(0,0,0,0.6)}.xl{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:rgba(0,0,0,0.6)}.x8,.xg{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xg{height:24px;background-color:transparent;border:1px solid #bdbdbd}.x9,.xh{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xh{padding-left:11px;padding-right:11px;padding-left:8px;padding-right:8px;padding-left:7px;padding-right:7px}.xa{list-style:none;margin:0;padding:0;position:relative}.xc,.xj{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin-top:6px;margin-bottom:6px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x6>:not(style):not(style){margin:0}.x6>:not(style)~:not(style){margin-left:8px}.MuiTypography-root:where(.xc .MuiListItemText-primary){display:block}.MuiTypography-root:where(.xc .MuiListItemText-secondary){display:block}.MuiTypography-root:where(.xj .MuiListItemText-primary){display:block}.MuiTypography-root:where(.xj .MuiListItemText-secondary){display:block}.xj .MuiListItemText-primary{font-weight:500}</style>
```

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
