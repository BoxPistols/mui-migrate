---
title: "実践：独自の色と値をテーマに足す（2/2）無彩色を足す"
---

## 無彩色を足す

ボタンやラベルを、色を付けずに灰色で描きたいことがあります。既定のテーマでは、Buttonは`color="inherit"`、Chipは`color="default"`で灰色になりますが、`inherit`のButtonの文字は親の文字の色を、`contained`の地は`palette.grey`の値を使います（ライトは`grey[300]`、ダークは`grey[800]`）。ほかの色と同じ形で使える灰色が欲しいときは、`neutral`のような名前で色を足します。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Palette {
    neutral: Palette['primary'];
  }
  interface PaletteOptions {
    neutral?: PaletteOptions['primary'];
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    neutral: true;
  }
}

declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    neutral: true;
  }
}

const { augmentColor } = createTheme().palette;

export const theme = createTheme({
  palette: {
    neutral: augmentColor({ color: { main: '#475569' }, name: 'neutral' }),
  },
});
```

次の見本は、左が既定の灰色（Buttonは`color="inherit"`、Chipは`color="default"`）、右が`color="neutral"`です。

```html-embed
<div class="mui-demo"><div class="x4"><div class="x5"><code class="x6">color="inherit" / default</code><div class="x7"><span class="x0" role="button" style="text-align: center;">Archive</span><span class="x1" role="button" style="text-align: center;">Snooze</span></div><div class="x8"><div class="x9"><span class="xa">Backlog</span></div><div class="xb"><span class="xc">Someday</span></div></div></div><div class="x5"><code class="x6">color="neutral"</code><div class="x7"><span class="x2" role="button" style="text-align: center;">Archive</span><span class="x3" role="button" style="text-align: center;">Snooze</span></div><div class="x8"><div class="xd"><span class="xa">Backlog</span></div><div class="xe"><span class="xc">Someday</span></div></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-containedBg:#e0e0e0;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:4px;background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;color:inherit}.x1{border-radius:4px;padding:5px 15px;border:1px solid;background-color:var(--variant-outlinedBg);color:inherit}.x2,.x3{--variant-outlinedColor:#475569;--variant-outlinedBorder:rgba(71,85,105,0.5);--variant-containedColor:#fff;--variant-containedBg:#475569;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x2{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x3{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x4{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x5,.x8,.x7{display:flex}.x5{flex-direction:column}.x8,.x7{flex-direction:row;gap:8px;flex-wrap:wrap}.x7{align-items:center}.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:13px}.x9,.xb,.xd,.xe{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xb{background-color:transparent;border:1px solid #bdbdbd}.xd,.xe{background-color:#475569;color:#fff}.xe{background-color:transparent;border:1px solid #bdbdbd;color:#475569;border:1px solid rgba(71,85,105,0.7)}.xa,.xc{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xc{padding-left:11px;padding-right:11px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5>:not(style):not(style){margin:0}.x5>:not(style)~:not(style){margin-top:12px}</style>
```

```tsx:NeutralColor.tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';

// テーマの型にneutralを足し、ButtonとChipのcolorでも選べるようにする
declare module '@mui/material/styles' {
  interface Palette {
    neutral: Palette['primary'];
  }
  interface PaletteOptions {
    neutral?: PaletteOptions['primary'];
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    neutral: true;
  }
}
declare module '@mui/material/Chip' {
  interface ChipPropsColorOverrides {
    neutral: true;
  }
}

// 無彩色に近い灰色をmainにする。light・dark・contrastTextはaugmentColorが作る
const { augmentColor } = createTheme().palette;
const theme = createTheme({
  palette: {
    neutral: augmentColor({ color: { main: '#475569' }, name: 'neutral' }),
  },
});

const ROWS = [
  { label: 'color="inherit" / default', color: undefined },
  { label: 'color="neutral"', color: 'neutral' as const },
];

export default function NeutralColor() {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: 2,
          p: 2,
          borderRadius: 1,
          bgcolor: 'background.default',
          color: 'text.primary',
        }}
      >
        {ROWS.map(({ label, color }) => (
          <Stack key={label} spacing={1.5}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 13 }}>
              {label}
            </Typography>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
              <Button variant="contained" color={color ?? 'inherit'}>
                Archive
              </Button>
              <Button variant="outlined" color={color ?? 'inherit'}>
                Snooze
              </Button>
            </Stack>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              <Chip label="Backlog" color={color ?? 'default'} />
              <Chip label="Someday" color={color ?? 'default'} variant="outlined" />
            </Stack>
          </Stack>
        ))}
      </Box>
    </ThemeProvider>
  );
}
```

## 色のほかの値を足す

色のほかにも、テーマに独自の値を足せます。どれも、値を`createTheme()`に書く手続きと、型を広げる手続きの2つです。

### 角の丸み

`shape`には、`borderRadius`のほかのキーを足せます。型は`Shape`と`ShapeOptions`の両方を広げます（「テーマのキー：shape」）。

```tsx
import Box from '@mui/material/Box';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Shape {
    borderRadiusLg: number;
  }
  interface ShapeOptions {
    borderRadiusLg?: number;
  }
}

export const theme = createTheme({
  shape: { borderRadiusLg: 12 },
});

export function Card() {
  // sxのborderRadiusに'borderRadiusLg'と書いても読み替えられない。関数でテーマから読む
  return <Box sx={(theme) => ({ borderRadius: `${theme.shape.borderRadiusLg}px` })} />;
}
```

`sx`の`borderRadius`は、数を`shape.borderRadius`の倍にするだけで、名前を`shape`の中から探しません。v9.6.0で`borderRadius: 'borderRadiusLg'`を出力すると、そのまま`borderRadius: 'borderRadiusLg'`という無効なCSSになります。CSSテーマ変数を有効にしたテーマでは、`--mui-shape-borderRadiusLg`（値は`12px`）が作られ、`theme.vars.shape.borderRadiusLg`は`'var(--mui-shape-borderRadiusLg, 12px)'`です。

### 重なりの順

`zIndex`にキーを足すと、`sx`の`zIndex`に名前で書けます。`sx`の`zIndex`は`themeKey: 'zIndex'`を持つので、名前が`zIndex`の中から探されます。

```tsx
import Box from '@mui/material/Box';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface ZIndex {
    taskPanel: number;
  }
}

export const theme = createTheme({
  // drawer（1200）より上、modal（1300）より下に置く
  zIndex: { taskPanel: 1250 },
});

export function TaskPanel() {
  return <Box sx={{ position: 'fixed', zIndex: 'taskPanel' }} />;
}
```

`createTheme()`に渡す型の`ZIndexOptions`は`Partial<ZIndex>`なので、`ZIndex`だけを広げれば両方に効きます。既定の値の並びは「テーマのキー：zIndex」にあります。

### 文字のバリアント

`typography`に独自のバリアントを足す手続き（`TypographyVariants`・`TypographyVariantsOptions`・`TypographyPropsVariantOverrides`の3つの型を広げる）は、「テーマのキー：typographyのbutton・caption・overline・inherit」で説明しています。足したバリアントは、`sx`の`typography: 'バリアントの名前'`でも使えます。

### 余白の単位

`spacing`は関数で、名前の付いたキーを足す形ではありません。余白の段を名前で使いたいときは、数の配列を渡して添字で選ぶか、「実践：Tailwindの書き方との対応」の方法で単位を決めます（「テーマのキー：spacing」）。

### 独自のキー

`palette`や`shape`の外に、`status`のような独自のキーを足すこともできます。型は`Theme`と`ThemeOptions`の両方を広げます。公式のドキュメント（https://mui.com/material-ui/customization/theming/#custom-variables ）の例と同じ形です。

```tsx
import { createTheme, styled } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface Theme {
    status: {
      overdue: string;
    };
  }
  interface ThemeOptions {
    status?: {
      overdue?: string;
    };
  }
}

export const theme = createTheme({
  status: { overdue: '#c62828' },
});

export const DueDate = styled('span')(({ theme }) => ({
  color: theme.status.overdue,
}));
```

CSSテーマ変数を有効にしたテーマでは、独自のキーにもCSS変数が作られます。v9.6.0で`status: { overdue: '#c62828' }`を渡すと、`--mui-status-overdue`が`:root`に書かれ、`theme.vars.status.overdue`は`'var(--mui-status-overdue, #c62828)'`になります。ただし`theme.vars`の型（`ThemeVars`）には`status`が無いので、TypeScriptでは`theme.status.overdue`を使います。

独自のキーは`sx`の名前では読めません。`sx`で使うときは、`sx={(theme) => ({ color: theme.status.overdue })}`のように関数で書きます。色であれば、`palette`に足すほうが`sx`の名前と部品の`color`の両方で使えます。
