---
title: "実践：Tailwindの書き方との対応（2/2）"
---

次の見本は、左が`spacing: 4`だけのテーマ、右が上の`components`を足したテーマです。右は、既定のテーマ（前の見本の左）と同じ余白に戻っています。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="x2">spacing: 4</code><div class="x3"><div class="x4"><p class="MuiTypography-root x5">Tasks</p></div><ul class="x6"><li class="x7"><div class="x8"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.89-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.11-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19z"></path></svg></div><div class="xa"><span class="MuiTypography-root MuiListItemText-primary xb">Inbox</span></div></li><li class="x7"><div class="x8"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 16H5V8h14zM7 10h5v5H7z"></path></svg></div><div class="xa"><span class="MuiTypography-root MuiListItemText-primary xb">Due today</span></div></li></ul><hr class="xc"><div class="Mui-expanded xd" style="--Paper-shadow: none;"><h3 class="xe"><span class="Mui-expanded xf" aria-expanded="true" role="button" style="letter-spacing: normal; text-align: center;"><span class="Mui-expanded xg">Write tests</span><span class="Mui-expanded xh"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="xi" style="min-height: 0px;"><div class="xj"><div class="xk"><div role="region"><div class="xl"><p class="MuiTypography-root xb">Assignee: Alex. Due 12/14.</p></div></div></div></div></div></div></div></div><div class="x1"><code class="x2">spacing: 4 + styleOverrides</code><div class="x3"><div class="xm"><p class="MuiTypography-root x5">Tasks</p></div><ul class="x6"><li class="x7"><div class="xn"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.89-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.11-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19z"></path></svg></div><div class="xa"><span class="MuiTypography-root MuiListItemText-primary xb">Inbox</span></div></li><li class="x7"><div class="xn"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 16H5V8h14zM7 10h5v5H7z"></path></svg></div><div class="xa"><span class="MuiTypography-root MuiListItemText-primary xb">Due today</span></div></li></ul><hr class="xo"><div class="Mui-expanded xd" style="--Paper-shadow: none;"><h3 class="xe"><span class="Mui-expanded xp" aria-expanded="true" role="button" style="letter-spacing: normal; text-align: center;"><span class="Mui-expanded xg">Write tests</span><span class="Mui-expanded xh"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M16.59 8.59 12 13.17 7.41 8.59 6 10l6 6 6-6z"></path></svg></span></span></h3><div class="xi" style="min-height: 0px;"><div class="xj"><div class="xk"><div role="region"><div class="xq"><p class="MuiTypography-root xb">Assignee: Alex. Due 12/14.</p></div></div></div></div></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.xk,.x0{width:100%}.x0{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x1{padding:12px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x2{font-family:monospace;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block;margin-bottom:8px}.x3,.xd{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px}.x3{border:1px solid rgba(0,0,0,0.12);overflow:hidden}.xd{box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);position:relative;overflow-anchor:none;border-radius:0}.x4,.xm{position:relative;display:flex;align-items:center;padding-left:8px;padding-right:8px;min-height:48px}.x4{background-color:rgba(0,0,0,0.04)}.xm{padding-left:16px;padding-right:16px;background-color:rgba(0,0,0,0.04)}.x5,.xb,.xc,.xo{margin:0}.x5,.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x5{font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-weight:500}.xb{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xc,.xo{flex-shrink:0;border-width:0;border-style:solid;border-color:rgba(0,0,0,0.12);border-bottom-width:thin;margin-left:8px;margin-right:8px}.xo{margin-left:16px;margin-right:16px}.x6{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.x7,.xg,.xh,.xj{display:flex}.x7{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-top:4px;padding-bottom:4px;padding-left:16px;padding-right:16px}.xg{text-align:start;flex-grow:1;margin:12px 0}.xh{color:rgba(0,0,0,0.54);transform:rotate(0deg)}.xj{width:100%}.x8,.xn{min-width:18px;color:rgba(0,0,0,0.54);flex-shrink:0;display:inline-flex}.xn{min-width:36px}.x9{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xa{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.xe{all:unset}.xf,.xp{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;width:100%;min-height:48px;padding:0px 8px;font:inherit}.xp{padding:0px 16px}.xi{height:0;overflow:hidden;height:auto;overflow:visible}.xl,.xq{padding:4px 8px 8px}.xq{padding:8px 16px 16px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:600px){.x4{padding-left:12px;padding-right:12px}}.MuiTypography-root:where(.xa .MuiListItemText-primary){display:block}.MuiTypography-root:where(.xa .MuiListItemText-secondary){display:block}.xd::before{position:absolute;left:0;top:-1px;right:0;height:1px;content:"";opacity:1;background-color:rgba(0,0,0,0.12)}.xd:first-of-type::before{display:none}.xd.Mui-expanded::before{opacity:0}.xd.Mui-expanded:first-of-type{margin-top:0}.xd.Mui-expanded:last-of-type{margin-bottom:0}.xd.Mui-expanded+.xd.Mui-expanded::before{display:none}.xd:first-of-type{border-top-left-radius:4px;border-top-right-radius:4px}.xd:last-of-type{border-bottom-left-radius:4px;border-bottom-right-radius:4px}@supports (-ms-ime-align: auto){.xd:last-of-type{border-bottom-left-radius:0;border-bottom-right-radius:0}}.xh.Mui-expanded{transform:rotate(180deg)}@media (min-width:600px){.xm{padding-left:12px;padding-right:12px}}@media (min-width:600px){.xm{padding-left:24px;padding-right:24px}}</style>
```

:::details Spacing4Restored.tsx（コード、144行）
```tsx:Spacing4Restored.tsx
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InboxIcon from '@mui/icons-material/Inbox';
import TodayIcon from '@mui/icons-material/Today';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

// spacing: 4にしたうえで、theme.spacing()を使う部品の余白を、数を倍にして元の大きさへ戻す
const restored = createTheme({
  spacing: 4,
  components: {
    MuiToolbar: {
      styleOverrides: {
        gutters: ({ theme }) => ({
          paddingLeft: theme.spacing(4),
          paddingRight: theme.spacing(4),
          [theme.breakpoints.up('sm')]: {
            paddingLeft: theme.spacing(6),
            paddingRight: theme.spacing(6),
          },
        }),
      },
    },
    MuiListItemIcon: {
      styleOverrides: {
        root: ({ theme }) => ({ minWidth: theme.spacing(9) }),
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [
            {
              props: { variant: 'middle', orientation: 'horizontal' },
              style: { marginLeft: theme.spacing(4), marginRight: theme.spacing(4) },
            },
            {
              props: { variant: 'middle', orientation: 'vertical' },
              style: { marginTop: theme.spacing(2), marginBottom: theme.spacing(2) },
            },
          ],
        }),
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: ({ theme }) => ({ padding: theme.spacing(0, 4) }),
      },
    },
    MuiAccordionDetails: {
      styleOverrides: {
        root: ({ theme }) => ({ padding: theme.spacing(2, 4, 4) }),
      },
    },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'spacing: 4', theme: createTheme({ spacing: 4 }) },
  { label: 'spacing: 4 + styleOverrides', theme: restored },
];

// 左右の列で枠の寸法をそろえる。列ごとにテーマのspacingが違うので、theme.spacing()を通さずpxで決める
const FRAME_PADDING = 12;
const FRAME_RADIUS = 4;
const LABEL_GAP = 8;

const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地と文字の色で描く枠。入れ子のテーマにはtheme.varsが無い
const Surface = styled('div')(({ theme }) => ({
  padding: FRAME_PADDING,
  borderRadius: FRAME_RADIUS,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 列のテーマの設定を見せるラベル
const ThemeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.body2,
  display: 'block',
  marginBottom: LABEL_GAP,
  fontFamily: 'monospace',
}));

function Sample() {
  return (
    <Paper variant="outlined" sx={{ overflow: 'hidden' }}>
      <Toolbar variant="dense" sx={{ bgcolor: 'action.hover' }}>
        <Typography sx={{ fontWeight: 'medium' }}>Tasks</Typography>
      </Toolbar>
      <List dense>
        <ListItem>
          <ListItemIcon>
            <InboxIcon />
          </ListItemIcon>
          <ListItemText primary="Inbox" />
        </ListItem>
        <ListItem>
          <ListItemIcon>
            <TodayIcon />
          </ListItemIcon>
          <ListItemText primary="Due today" />
        </ListItem>
      </List>
      <Divider variant="middle" />
      <Accordion defaultExpanded disableGutters elevation={0}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>Write tests</AccordionSummary>
        <AccordionDetails>
          <Typography variant="body2">Assignee: Alex. Due 12/14.</Typography>
        </AccordionDetails>
      </Accordion>
    </Paper>
  );
}

export default function Spacing4Restored() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <ThemeLabel>{label}</ThemeLabel>
            <Sample />
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

上のコードは、表のうち画面でよく使う部品だけを戻しています。MenuItemの後ろのDivider、Tabのアイコンの間、Tableの`caption`、Dividerの文字の左右、Breadcrumbsの省略の印も戻すときは、同じように`styleOverrides`を足します。

### Tailwind CSSの数をMUIの数に直す

1の方法（既定の`spacing: 8`のまま）で書くときの決まりは、次の2つだけです。

- 余白のクラス（`p-*`、`m-*`、`gap-*`、`space-*`）の数は、半分にして`theme.spacing()`に渡す。`p-4`は`theme.spacing(2)`、`p-3`は`theme.spacing(1.5)`、`p-1`は`theme.spacing(0.5)`。Stackの`spacing`と`sx`の余白に書く数も同じ（`p-4`は`p: 2`）
- 幅と高さのクラス（`w-*`、`h-*`、`size-*`）の数は、4倍してpxの数で書く。`w-64`は`width: 256`。`width`は`theme.spacing()`を通らないので、半分にはしない

## 型

`styled()`の中の関数は、`theme`を引数で受け取ります。型は`@mui/material/styles`の`Theme`で、ふつうは書く必要がありません。

自分の部品で、使う側から1か所だけの調整を受け取るときは、`sx`のpropを用意します。型は`SxProps<Theme>`です。

```tsx
import type { ReactNode } from 'react';
import Paper from '@mui/material/Paper';
import { styled, type SxProps, type Theme } from '@mui/material/styles';

const PanelRoot = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
}));

interface PanelProps {
  children: ReactNode;
  // 使う側が、1か所だけの調整を足すためのprop
  sx?: SxProps<Theme>;
}

export function Panel({ children, sx }: PanelProps) {
  return (
    <PanelRoot variant="outlined" sx={sx}>
      {children}
    </PanelRoot>
  );
}
```

`createTheme()`に渡す`spacing`の型は`@mui/system`の`SpacingOptions`で、数、文字、数の配列、関数のどれかを受け取ります。ブレークポイントの名前を足すときは、上の「ブレークポイント」の節のように`BreakpointOverrides`を広げます。
