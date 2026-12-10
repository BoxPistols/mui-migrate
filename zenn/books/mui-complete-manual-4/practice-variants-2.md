---
title: "実践：バリアントを足して短く書く（2/2）styled()のvariantsで自分の部品にバリアントを持たせる"
---

## `styled()`の`variants`で自分の部品にバリアントを持たせる

自分で作る部品にも、同じ`variants`の書き方が使えます。`styled()`に渡すスタイルのオブジェクトに`variants`を書くと、部品に渡したpropsと照らし合わされます。

次の見本の`StatusLabel`は、タスクの状態（`status`）と大きさ（`size`）のpropで見た目が変わるラベルです。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><p class="x2">Plan the sprint</p><span class="x3">done</span></div><div class="x1"><p class="x2">Write tests</p><span class="x4">doing</span></div><div class="x1"><p class="x2">Review the release notes</p><span class="x5">todo</span></div><div class="x1"><p class="x2">Update the CI image</p><span class="x6">blocked</span></div><div class="x7"><p class="x8">size="sm"</p><span class="x9">doing</span><span class="xa">done</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-error-dark:#c62828;--mui-palette-error-mainChannel:211 47 47;--mui-palette-info-dark:#01579b;--mui-palette-info-mainChannel:2 136 209;--mui-palette-success-dark:#1b5e20;--mui-palette-success-mainChannel:46 125 50;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-error-dark:#d32f2f;--mui-palette-error-mainChannel:244 67 54;--mui-palette-info-dark:#0288d1;--mui-palette-info-mainChannel:41 182 246;--mui-palette-success-dark:#388e3c;--mui-palette-success-mainChannel:102 187 106;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1,.x7{display:flex}.x0{flex-direction:column;width:100%;max-width:420px}.x1{align-items:center;gap:calc(1.5 * var(--mui-spacing));padding-left:calc(1.5 * var(--mui-spacing));padding-right:calc(1.5 * var(--mui-spacing));padding-top:var(--mui-spacing);padding-bottom:var(--mui-spacing);border:1px solid;border-color:var(--mui-palette-divider);border-radius:var(--mui-shape-borderRadius)}.x7{flex-direction:row;align-items:center}.x2,.x8{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2{font-size:1rem;line-height:1.5;letter-spacing:0.00938em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0}.x8{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}.x3,.x4,.x5,.x6,.x9,.xa{display:inline-flex;align-items:center;border-radius:999px;font-weight:500;line-height:1.5;border:1px solid transparent}.x3,.x4,.x5,.x6{padding:2px 10px;font-size:0.8125rem}.x3{color:var(--mui-palette-success-dark);background-color:rgba(var(--mui-palette-success-mainChannel) / 0.12)}.x4{color:var(--mui-palette-info-dark);background-color:rgba(var(--mui-palette-info-mainChannel) / 0.12)}.x5{color:var(--mui-palette-text-secondary);border-color:var(--mui-palette-divider)}.x6{color:var(--mui-palette-error-dark);background-color:rgba(var(--mui-palette-error-mainChannel) / 0.12)}.x9,.xa{padding:0 8px;font-size:0.75rem}.x9{color:var(--mui-palette-info-dark);background-color:rgba(var(--mui-palette-info-mainChannel) / 0.12)}.xa{color:var(--mui-palette-success-dark);background-color:rgba(var(--mui-palette-success-mainChannel) / 0.12)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:var(--mui-spacing)}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-left:var(--mui-spacing)}</style>
```

```tsx:StyledVariants.tsx
import Box from '@mui/material/Box';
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
        <Box
          key={task.title}
          sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 1.5, py: 1, border: 1, borderColor: 'divider', borderRadius: 1 }}
        >
          <Typography sx={{ flex: 1, minWidth: 0 }} noWrap>
            {task.title}
          </Typography>
          <StatusLabel status={task.status}>{task.status}</StatusLabel>
        </Box>
      ))}
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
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

見本のコードの要点は3つです。

- `status`と`size`は、`shouldForwardProp`でDOMに渡さないようにしています。`styled()`にHTMLの要素を渡したときの既定の判定では、`size`は`input`や`select`の属性の名前として正しいので、`span`の属性として書き出されます（「実践：RowやCenterのような部品を切り出す」）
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
