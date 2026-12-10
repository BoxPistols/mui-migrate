---
title: "ループの変数で変わる見た目は、propsかCSS変数で渡す"
---

sxがループの変数（行のデータ）を参照しているときは、自動では変換せず、props・variants・CSS変数のどれで渡すかを人が決めます。

## 何が問題か

`sx={{ bgcolor: t.progress < 20 ? 'error.light' : 'success.light' }}`のように、sxの中で行のデータ（ループの変数`t`）を参照していると、styledの部品の外にある値に頼ることになります。styledの部品は、ファイルの一番外側で1回だけ定義するので、ループの変数は見えません。

このため、mui-migrateはこの書き方を自動では変換せず、「変換しないで残す箇所」として知らせます。

## どう直すか

値の種類で、渡し方を選びます。

- 状態が数種類に決まるもの（進み具合が「遅れ」「順調」など）は、propsで状態を渡し、styledの`variants`で見た目を切り替えます。状態に名前が付くので、条件がJSXから消えます
- 幅や割合のように連続した値は、CSS変数で渡します。MUIの公式ドキュメントは、値ごとにスタイルを作らないこの方法を勧めています（"This approach avoids inserting unnecessary style tags into the DOM"、和訳：この方法は、不要なstyleタグをDOMに足さずに済む）
- 1か所だけで、行数も少ないなら、sxのまま残しても構いません。速さの差は小さく（Q&Aの「styledにすると速くなりますか」を参照）、無理に部品にすると読みにくくなります。行数の目安は、画面に一度に出る行が100行程度までです。mui-migrateの測定では、100行の再描画でsxとstyledの差は1ms未満でした

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、「sx・styled・テーマの使い分け」の章の「使い分けの表」にあります。

## アンチパターン

```tsx
{tasks.map((t) => (
  <Chip label={`${t.progress}%`} sx={{ bgcolor: t.progress < 20 ? 'error.light' : 'success.light' }} />
))}
```

## 正解例

正解例に出てくる書き方は次のとおりです。

- `theme.vars.palette.…`：CSS変数のテーマで色を参照する書き方です。ライトとダークの切り替えに追従します（Q&Aの「theme.varsとtheme.paletteは、どちらを使いますか」を参照）
- `shouldForwardProp`：`late`のように見た目のためだけに足したpropsを、元の部品（Chip）やHTMLに渡さないための指定です。渡すと、知らない属性としてブラウザの警告が出ます
- `variants`：propsの値ごとに見た目を切り替える設定です。条件に合ったときだけ`style`が重なります
- `as React.CSSProperties`：TypeScriptの`style`の型は`--progress`のような自分で決めたCSS変数の名前を知らないので、型を合わせるために付けます

```tsx
// 状態に名前を付け、見た目は variants で切り替える
const ProgressChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'late' })<{ late: boolean }>(({ theme }) => ({
  backgroundColor: theme.vars.palette.success.light,
  variants: [{ props: { late: true }, style: { backgroundColor: theme.vars.palette.error.light } }],
}));

{tasks.map((t) => (
  <ProgressChip key={t.id} label={`${t.progress}%`} late={t.progress < 20} />
))}
```

連続した値はCSS変数で渡します。

```tsx
const Bar = styled('div')({ width: 'var(--progress)' });

<Bar style={{ '--progress': `${t.progress}%` } as React.CSSProperties} />
```

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="x2">props + variants</code><div class="x3"><div class="x4"><div class="x5"><span class="x6">10%</span></div><p class="x7">Fix the login bug</p></div><div class="x4"><div class="x5"><span class="x6">19%</span></div><p class="x7">Write the release notes</p></div><div class="x4"><div class="x8"><span class="x6">20%</span></div><p class="x7">Update the guide</p></div><div class="x4"><div class="x8"><span class="x6">80%</span></div><p class="x7">Review the pull request</p></div></div></div><div class="x1"><code class="x2">CSS variable --progress</code><div class="x3"><div><p class="x7">Fix the login bug</p><div class="x9" style="--progress: 10%;"></div></div><div><p class="x7">Write the release notes</p><div class="x9" style="--progress: 19%;"></div></div><div><p class="x7">Update the guide</p><div class="x9" style="--progress: 20%;"></div></div><div><p class="x7">Review the pull request</p><div class="x9" style="--progress: 80%;"></div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-error-light:#ef5350;--mui-palette-success-light:#4caf50;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-error-light:#e57373;--mui-palette-success-light:#81c784;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x4,.x3{display:flex}.x0,.x4{flex-direction:row}.x0{gap:calc(2 * var(--mui-spacing));width:100%;flex-wrap:wrap}.x4{align-items:center}.x3{flex-direction:column}.x1{padding:calc(2 * var(--mui-spacing));border:1px solid;border-color:var(--mui-palette-divider);border-radius:var(--mui-shape-borderRadius)}.x2,.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2{font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:calc(1.5 * var(--mui-spacing));font-family:monospace;font-size:12px;color:var(--mui-palette-text-secondary)}.x7{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x8,.x5{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;background-color:var(--mui-palette-success-light)}.x5{background-color:var(--mui-palette-error-light)}.x6{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x9{width:var(--progress);height:8px;border-radius:4px;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>*{flex:1 1 260px}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-top:calc(1.5 * var(--mui-spacing))}.x4>:not(style):not(style){margin:0}.x4>:not(style)~:not(style){margin-left:var(--mui-spacing)}</style>
```

```tsx:ProgressChips.tsx
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { CSSProperties, ReactNode } from 'react';

// 境目の19と20を含むデータ
const tasks = [
  { id: '1', name: 'Fix the login bug', progress: 10 },
  { id: '2', name: 'Write the release notes', progress: 19 },
  { id: '3', name: 'Update the guide', progress: 20 },
  { id: '4', name: 'Review the pull request', progress: 80 },
];

// 状態に名前を付け、見た目は variants で切り替える
const ProgressChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'late' })<{ late: boolean }>(({ theme }) => ({
  backgroundColor: (theme.vars ?? theme).palette.success.light,
  variants: [{ props: { late: true }, style: { backgroundColor: (theme.vars ?? theme).palette.error.light } }],
}));

// 連続した値はCSS変数で渡す
const Bar = styled('div')(({ theme }) => ({
  width: 'var(--progress)',
  height: 8,
  borderRadius: 4,
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
}));

function Column({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Box sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 1 }}>
      <Typography component="code" sx={{ display: 'block', mb: 1.5, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
        {label}
      </Typography>
      <Stack spacing={1.5}>{children}</Stack>
    </Box>
  );
}

export default function ProgressChips() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%', flexWrap: 'wrap', '& > *': { flex: '1 1 260px' } }}>
      <Column label="props + variants">
        {tasks.map((t) => (
          <Stack key={t.id} direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <ProgressChip label={`${t.progress}%`} late={t.progress < 20} />
            <Typography variant="body2">{t.name}</Typography>
          </Stack>
        ))}
      </Column>
      <Column label="CSS variable --progress">
        {tasks.map((t) => (
          <Box key={t.id}>
            <Typography variant="body2">{t.name}</Typography>
            <Bar style={{ '--progress': `${t.progress}%` } as CSSProperties} />
          </Box>
        ))}
      </Column>
    </Stack>
  );
}
```

## 確かめ方

状態ごとの見た目が変わっていないことを、`npm run compare`（手順は「sx・styled・テーマの使い分け」の章の「見た目が変わっていないか確かめる」）か画面で確かめます。境目の値（この例では19と20）を含むデータで見るのが確実です。

## MUI公式のページ

- [The sx prop: Dynamic values](https://mui.com/system/getting-started/the-sx-prop/#dynamic-values)
- [How to customize: Dynamic overrides](https://mui.com/material-ui/customization/how-to-customize/#dynamic-overrides)
- [Themed components: Variants](https://mui.com/material-ui/customization/theme-components/#variants)
