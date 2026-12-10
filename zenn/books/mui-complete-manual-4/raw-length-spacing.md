---
title: "余白は'16px'でなく、テーマの間隔の倍数で書く"
---

sxの余白は数値で書くとtheme.spacingの倍数（既定は8px）になり、画面全体の間隔がそろいます。

## 何が問題か

`p: '13px'`や`mt: '20px'`のように余白を文字列で書くと、画面ごとに少しずつ違う間隔が増えていきます。MUIは余白の単位を8pxに決めていて（"Material UI uses a recommended 8px scaling factor by default."）、数値で書けばその倍数になります。

## どう直すか

sxの余白（`p`、`m`、`gap`など）は数値で書きます。数値は8倍されるので、`p: 2`は16px、`mt: 1.5`は12pxです（16pxのつもりで`p: 16`と書くと128pxになります）。4px刻みに当たらない値（13pxなど）は、前後の4px刻みの値（`1.5`＝12pxか`2`＝16px）のどちらにするかを人が決めます。迷ったら、同じ画面の周りの余白とそろうほうを選びます。見た目がわずかに変わるので、mui-migrateは自動では直しません。

styledでは`theme.spacing(2)`と書きます。

4px刻みに当たる値（`'16px'`など）は、プロジェクトの設定（`.claude/mui-migrate/config.json`の`tokens.spacingUnit`）に`theme.spacing(1)`のpx（MUIの既定は8）を書いておくと、CLIの`convert`とESLintの`--fix`が数値に置き換えます（`'16px'`は`2`）。mui-migrateはテーマを読まないので、書かれていなければ置き換えません。

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、「sx・styled・テーマの使い分け」の章の「使い分けの表」にあります。

## アンチパターン

```tsx
<Box sx={{ p: '16px', mt: '13px' }} />
```

## 正解例

```tsx
<Box sx={{ p: 2, mt: 1.5 }} />
```

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="x2">Anti-pattern: p: '16px', mt: '13px'</code><div class="x3"><div class="x4"><div class="x5"><p class="x6">Review the pull request</p></div></div></div></div><div class="x1"><code class="x2">Correct: p: 2, mt: 1.5</code><div class="x3"><div class="x7"><div class="x5"><p class="x6">Review the pull request</p></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-light:#42a5f5;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-light:#e3f2fd;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x1{display:flex;flex-direction:column}.x2,.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2{font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:12px;color:var(--mui-palette-text-secondary)}.x6{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x3{border:1px solid;border-color:var(--mui-palette-divider);border-radius:var(--mui-shape-borderRadius);overflow:hidden}.x4,.x7{background-color:var(--mui-palette-primary-light)}.x4{padding:16px;margin-top:13px}.x7{padding:calc(2 * var(--mui-spacing));margin-top:calc(1.5 * var(--mui-spacing))}.x5{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);padding-left:var(--mui-spacing);padding-right:var(--mui-spacing)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx:SpacingMultiples.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { SxProps, Theme } from '@mui/material/styles';

const COLUMNS: { label: string; sx: SxProps<Theme> }[] = [
  { label: "Anti-pattern: p: '16px', mt: '13px'", sx: { p: '16px', mt: '13px' } },
  { label: 'Correct: p: 2, mt: 1.5', sx: { p: 2, mt: 1.5 } },
];

// 色の付いた部分がp、枠の上端との隙間がmt。p: '16px'とp: 2は同じ16px、mt: '13px'は丸めてmt: 1.5（12px）にしたので1px狭い
export default function SpacingMultiples() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map((column) => (
        <Stack key={column.label}>
          <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
            {column.label}
          </Typography>
          {/* 上の余白（mt）が見えるよう、外側に枠を付ける */}
          <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 1, overflow: 'hidden' }}>
            <Box sx={[{ bgcolor: 'primary.light' }, column.sx] as SxProps<Theme>}>
              <Box sx={{ bgcolor: 'background.paper', color: 'text.primary', px: 1 }}>
                <Typography variant="body2">Review the pull request</Typography>
              </Box>
            </Box>
          </Box>
        </Stack>
      ))}
    </Box>
  );
}
```

## 確かめ方

8の倍数に当たる値（16px → 2）は見た目が変わりません。当たらない値を丸めたときは、画面で間隔を見て確かめます。

## MUI公式のページ

- [Spacing](https://mui.com/material-ui/customization/spacing/)
- [The sx prop: Spacing](https://mui.com/system/getting-started/the-sx-prop/#spacing)
