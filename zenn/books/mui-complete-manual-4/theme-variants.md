---
title: "何度も出てくる見た目は、テーマのvariantsにまとめる"
---

同じsxやstyledが画面をまたいで何度も出てくるなら、部品を増やすより、テーマのcomponentsにまとめます。

## 何が問題か

`<Chip sx={{ borderRadius: 1, fontWeight: 600 }} />`が10の画面にあると、見た目を変えるときに10か所を探して直すことになります。直し漏れがあると、同じ部品なのに画面ごとに見た目が違う、という状態が残ります。

これをstyledの部品（`MyChip`）にしても、使う側が`Chip`と`MyChip`のどちらを使うべきかを覚える必要が出てきます。

## どう直すか

- すべてのChipに当てたい見た目は、テーマの`components.MuiChip.styleOverrides`に書きます。使う側は普通に`<Chip>`と書くだけになります
- 一部のChipだけに当てたい見た目は、テーマの`components.MuiChip.variants`に名前を付けて登録し、`<Chip variant="status">`のように選びます

`styleOverrides`は、sxを書いていなかったChipも含め、プロジェクトのすべてのChipの見た目を変えます。直したい箇所以外のChipも変わることを前提に、影響する画面を確かめてください。

この直しはプロジェクト全体の見た目に関わるので、mui-migrateは自動では行いません。auditの結果で、同じ値の組み合わせが何度も出てくる箇所を見つけ、人が判断してください。目安は、2つ以上の画面で同じ組み合わせが出てくることです。1つの画面の中だけで繰り返しているならstyledの部品にします。

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、「sx・styled・テーマの使い分け」の章の「使い分けの表」にあります。

## アンチパターン

```tsx
// 画面Aと画面Bで同じ指定をくり返している
<Chip label="完了" sx={{ borderRadius: 1, fontWeight: 600 }} />
<Chip label="保留" sx={{ borderRadius: 1, fontWeight: 600 }} />
```

## 正解例

```tsx
// theme.ts
const theme = createTheme({
  components: {
    MuiChip: {
      // sxのborderRadius: 1はtheme.shape.borderRadius（既定は4px）の1倍。テーマではpxの数値で書くので4になる
      styleOverrides: { root: { borderRadius: 4, fontWeight: 600 } },
    },
  },
});

// 使う側は既定の Chip のまま
<Chip label="完了" />
```

一部のChipだけに当てるときは、`variants`に名前を付けて登録します。TypeScriptでは、新しい名前を`variant`に渡せるよう、型の宣言も足します。

```tsx
// theme.ts
declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    status: true;
  }
}

const theme = createTheme({
  components: {
    MuiChip: {
      variants: [{ props: { variant: 'status' }, style: { borderRadius: 4, fontWeight: 600 } }],
    },
  },
});

// 使う側はvariantで選ぶ
<Chip variant="status" label="完了" />
```

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="x2">sx on each Chip</code><div class="x3"><div class="x4"><span class="x5">Done</span></div><div class="x4"><span class="x5">On hold</span></div></div></div><div class="x6"><code class="x7">styleOverrides</code><div class="x8"><div class="x9"><span class="x5">Done</span></div><div class="x9"><span class="x5">On hold</span></div></div></div><div class="x6"><code class="x7">variants: "status"</code><div class="x8"><div class="xa"><span class="x5">Done</span></div><div class="xb"><span class="x5">Default</span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:calc(2 * var(--mui-spacing))}.x1{padding:calc(2 * var(--mui-spacing));border-radius:var(--mui-shape-borderRadius);border:1px solid;border-color:var(--mui-palette-divider);background-color:var(--mui-palette-background-default);color:var(--mui-palette-text-primary)}.x2,.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block}.x2{margin-bottom:calc(1.5 * var(--mui-spacing));font-family:monospace;font-size:12px;color:var(--mui-palette-text-secondary)}.x7{margin-bottom:12px;font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.x3,.x8{display:flex;flex-direction:row}.x4,.xb,.x9,.xa{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5}.x4{color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;border-radius:var(--mui-shape-borderRadius);font-weight:600}.xb,.x9,.xa{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.x9,.xa{border-radius:4px;font-weight:600}.x5{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x6{padding:16px;border-radius:4px;border:1px solid;border-color:rgba(0,0,0,0.12);background-color:#fff;color:rgba(0,0,0,0.87)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-left:var(--mui-spacing)}.x8>:not(style):not(style){margin:0}.x8>:not(style)~:not(style){margin-left:8px}</style>
```

```tsx:ChipTheme.tsx
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';

declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    status: true;
  }
}

// すべてのChipに当てる
const overridesTheme = createTheme({
  components: {
    MuiChip: {
      // sxのborderRadius: 1はtheme.shape.borderRadius（既定は4px）の1倍。テーマではpxの数値で書くので4になる
      styleOverrides: { root: { borderRadius: 4, fontWeight: 600 } },
    },
  },
});

// variant="status"のChipだけに当てる
const variantsTheme = createTheme({
  components: {
    MuiChip: {
      variants: [{ props: { variant: 'status' }, style: { borderRadius: 4, fontWeight: 600 } }],
    },
  },
});

function Column({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box sx={{ p: 2, borderRadius: 1, border: 1, borderColor: 'divider', bgcolor: 'background.default', color: 'text.primary' }}>
      <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
        {label}
      </Typography>
      <Stack direction="row" spacing={1}>
        {children}
      </Stack>
    </Box>
  );
}

export default function ChipTheme() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 2 }}>
      <Column label="sx on each Chip">
        <Chip label="Done" sx={{ borderRadius: 1, fontWeight: 600 }} />
        <Chip label="On hold" sx={{ borderRadius: 1, fontWeight: 600 }} />
      </Column>
      <ThemeProvider theme={overridesTheme}>
        <Column label="styleOverrides">
          <Chip label="Done" />
          <Chip label="On hold" />
        </Column>
      </ThemeProvider>
      <ThemeProvider theme={variantsTheme}>
        <Column label='variants: "status"'>
          <Chip variant="status" label="Done" />
          <Chip label="Default" />
        </Column>
      </ThemeProvider>
    </Box>
  );
}
```

## 確かめ方

テーマを変えたあと、そのコンポーネントを使っているすべての画面を見ます。範囲が広いので、Storybookや画面の比較のテストがあると確かめやすくなります。

## MUI公式のページ

- [How to customize: Global theme overrides](https://mui.com/material-ui/customization/how-to-customize/#3-global-theme-overrides)
- [Themed components: Theme style overrides](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)
- [Themed components: Variants](https://mui.com/material-ui/customization/theme-components/#variants)
