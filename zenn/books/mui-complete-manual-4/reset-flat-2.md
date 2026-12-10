---
title: "MUIリセット：影を輪郭に替え、角をそろえる（2/2）"
---

次の見本は、既定、`corners`のレシピ、PaginationとIconButtonも足したものです。左のIconButtonには、ポインターを乗せたときの地を最初から描いています。

```html-embed
<div class="mui-demo"><div class="x6"><div class="x7"><code class="x8">Default</code><div class="x9"><span class="x0" role="button" style="text-align: center;">Save</span><span class="x1" role="button" style="text-align: center;">Cancel</span></div><div class="xa"><span aria-label="Title" class="xb" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xc"><legend class="xd"><span aria-hidden="true">​</span></legend></fieldset></div><div class="xe"><div class="xf"><span class="xg">Open</span></div><div class="xh"><span class="xi">Done</span></div><div class="xj"><span class="xk">Mine</span></div></div><div class="x9"><span class="x2" aria-label="Edit task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xl" aria-hidden="true" viewBox="0 0 24 24"><path d="m14.06 9.02.92.92L5.92 19H5v-.92zM17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z"></path></svg></span><span class="x3" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xl" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 9v10H8V9zm-1.5-6h-5l-1 1H5v2h14V4h-3.5zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2z"></path></svg></span></div><nav aria-label="pagination navigation"><ul class="xm"><li><span class="Mui-disabled Mui-disabled xn" aria-label="Go to previous page" role="button"><svg class="xo" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected xn" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="xn" aria-label="Go to page 2" role="button">2</span></li><li><span class="xn" aria-label="Go to page 3" role="button">3</span></li><li><span class="xn" aria-label="Go to next page" role="button"><svg class="xo" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><div class="xp">Paper: 3 tasks</div></div><div class="x7"><code class="x8">corners recipe</code><div class="x9"><span class="x0" role="button" style="text-align: center;">Save</span><span class="x1" role="button" style="text-align: center;">Cancel</span></div><div class="xa"><span aria-label="Title" class="xb" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xc"><legend class="xd"><span aria-hidden="true">​</span></legend></fieldset></div><div class="xe"><div class="xq"><span class="xg">Open</span></div><div class="xr"><span class="xi">Done</span></div><div class="xs"><span class="xk">Mine</span></div></div><div class="x9"><span class="x2" aria-label="Edit task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xl" aria-hidden="true" viewBox="0 0 24 24"><path d="m14.06 9.02.92.92L5.92 19H5v-.92zM17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z"></path></svg></span><span class="x3" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xl" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 9v10H8V9zm-1.5-6h-5l-1 1H5v2h14V4h-3.5zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2z"></path></svg></span></div><nav aria-label="pagination navigation"><ul class="xm"><li><span class="Mui-disabled Mui-disabled xn" aria-label="Go to previous page" role="button"><svg class="xo" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected xn" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="xn" aria-label="Go to page 2" role="button">2</span></li><li><span class="xn" aria-label="Go to page 3" role="button">3</span></li><li><span class="xn" aria-label="Go to next page" role="button"><svg class="xo" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><div class="xp">Paper: 3 tasks</div></div><div class="x7"><code class="x8">+ Pagination, IconButton</code><div class="x9"><span class="x0" role="button" style="text-align: center;">Save</span><span class="x1" role="button" style="text-align: center;">Cancel</span></div><div class="xa"><span aria-label="Title" class="xb" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xc"><legend class="xd"><span aria-hidden="true">​</span></legend></fieldset></div><div class="xe"><div class="xq"><span class="xg">Open</span></div><div class="xr"><span class="xi">Done</span></div><div class="xs"><span class="xk">Mine</span></div></div><div class="x9"><span class="x4" aria-label="Edit task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xl" aria-hidden="true" viewBox="0 0 24 24"><path d="m14.06 9.02.92.92L5.92 19H5v-.92zM17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z"></path></svg></span><span class="x5" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xl" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 9v10H8V9zm-1.5-6h-5l-1 1H5v2h14V4h-3.5zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2z"></path></svg></span></div><nav aria-label="pagination navigation"><ul class="xm"><li><span class="Mui-disabled Mui-disabled xt" aria-label="Go to previous page" role="button"><svg class="xo" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected xt" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="xt" aria-label="Go to page 2" role="button">2</span></li><li><span class="xt" aria-label="Go to page 3" role="button">3</span></li><li><span class="xt" aria-label="Go to next page" role="button"><svg class="xo" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><div class="xp">Paper: 3 tasks</div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;padding:4px 10px;font-size:0.8125rem}.x1{border-radius:4px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem}.x2,.x4,.x3,.x5,.xn,.xt{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box}.x2,.x4{border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px}.x2{border-radius:50%;color:rgba(0,0,0,0.54);background-color:rgba(0,0,0,0.04)}.x4{color:rgba(0,0,0,0.54);border-radius:4px;background-color:rgba(0,0,0,0.04)}.x3,.x5,.xn,.xt{background-color:transparent}.x3,.x5{border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px}.x3{border-radius:50%;color:rgba(0,0,0,0.54)}.x5{color:rgba(0,0,0,0.54);border-radius:4px}.xn,.xt{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:rgba(0,0,0,0.87);min-width:26px;height:26px;border-radius:13px;margin:0 1px;padding:0 4px}.xt{border-radius:4px}.mui-demo{justify-content:center;padding:24px;display:flex}.x9,.x6,.xe,.x7,.xm{display:flex}.x9,.x6,.xe{flex-direction:row}.x6{gap:var(--mui-spacing);width:100%}.xe{gap:8px;flex-wrap:wrap}.x7{flex-direction:column;flex:1;min-width:0;padding:12px;color:rgba(0,0,0,0.87);background-color:#fff}.xm{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.x8{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:rgba(0,0,0,0.6)}.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xb{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xc{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xd{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0}.xf,.xh,.xr,.xj,.xs,.xq{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xh,.xr,.xj,.xs{height:24px}.xh,.xr{background-color:#2e7d32;color:#fff}.xr{border-radius:4px}.xj,.xs{background-color:transparent;border:1px solid #bdbdbd}.xs{border-radius:4px}.xq{border-radius:4px}.xg,.xi,.xk{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xi{padding-left:8px;padding-right:8px}.xk{padding-left:11px;padding-right:11px;padding-left:8px;padding-right:8px;padding-left:7px;padding-right:7px}.xl,.xo{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xo{font-size:1.25rem;margin:0 -8px;font-size:1.125rem}.xp{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;border:1px solid rgba(0,0,0,0.12);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:12px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-top:16px}.x9>:not(style):not(style){margin:0}.x9>:not(style)~:not(style){margin-left:8px}.x0.Mui-disabled{color:rgba(0,0,0,0.26)}.x0.Mui-disabled{color:rgba(0,0,0,0.26);box-shadow:none;background-color:rgba(0,0,0,0.12)}.x1.Mui-disabled{color:rgba(0,0,0,0.26)}.x1.Mui-disabled{border:1px solid rgba(0,0,0,0.12)}.xa.Mui-disabled{color:rgba(0,0,0,0.38)}.xa.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0,0,0,0.26)}.xb::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xb:invalid{box-shadow:none}.xb::-webkit-search-decoration{-webkit-appearance:none}.xb.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.xb:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xb:-webkit-autofill{border-radius:inherit}.xf.Mui-disabled{opacity:0.38}.xh.Mui-disabled{opacity:0.38}.xj.Mui-disabled{opacity:0.38}.x2.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.x3.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.xn.Mui-disabled{opacity:0.38}.xn.Mui-selected{background-color:rgba(0,0,0,0.08)}.xn.Mui-selected.Mui-disabled{opacity:1;color:rgba(0,0,0,0.26);background-color:rgba(0,0,0,0.08)}.xn.Mui-selected.Mui-disabled{color:rgba(0,0,0,0.26)}.xq.Mui-disabled{opacity:0.38}.xr.Mui-disabled{opacity:0.38}.xs.Mui-disabled{opacity:0.38}.x4.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.x5.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.xt.Mui-disabled{opacity:0.38}.xt.Mui-selected{background-color:rgba(0,0,0,0.08)}.xt.Mui-selected.Mui-disabled{opacity:1;color:rgba(0,0,0,0.26);background-color:rgba(0,0,0,0.08)}.xt.Mui-selected.Mui-disabled{color:rgba(0,0,0,0.26)}</style>
```

:::details Corners.tsx（コード、104行）
```tsx:Corners.tsx
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import OutlinedInput from '@mui/material/OutlinedInput';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// corners レシピ: Chip の角を shape.borderRadius にそろえる
const corners = createTheme({
  components: {
    MuiChip: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
  },
});

// corners に足して、Pagination と IconButton の丸もそろえる
const cornersPlus = createTheme({
  components: {
    MuiChip: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
    MuiPagination: { defaultProps: { shape: 'rounded' } },
    MuiIconButton: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
  },
});

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default', theme: createTheme() },
  { label: 'corners recipe', theme: corners },
  { label: '+ Pagination, IconButton', theme: cornersPlus },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  padding: theme.spacing(1.5),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 幅が足りないときに折り返すChipの並び
const ChipRow = styled(Stack)({
  flexWrap: 'wrap',
});

// ポインターを乗せたときの地を、最初から描いたIconButton
const HoveredIconButton = styled(IconButton)(({ theme }) => ({
  backgroundColor: (theme.vars ?? theme).palette.action.hover,
}));

// 角を見せるPaper
const Sheet = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1.5),
}));

export default function Corners() {
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            <Stack direction="row" spacing={1}>
              <Button variant="contained" size="small">
                Save
              </Button>
              <Button variant="outlined" size="small">
                Cancel
              </Button>
            </Stack>
            {/* 角だけを比べるので、ラベルは付けない（読み上げ用の名前はaria-labelで付ける） */}
            <OutlinedInput size="small" defaultValue="Write report" inputProps={{ 'aria-label': 'Title' }} />
            <ChipRow direction="row" spacing={1} useFlexGap>
              <Chip label="Open" />
              <Chip label="Done" size="small" color="success" />
              <Chip label="Mine" size="small" variant="outlined" />
            </ChipRow>
            <Stack direction="row" spacing={1}>
              <HoveredIconButton aria-label="Edit task">
                <EditOutlinedIcon />
              </HoveredIconButton>
              <IconButton aria-label="Delete task">
                <DeleteOutlinedIcon />
              </IconButton>
            </Stack>
            <Pagination count={3} page={1} size="small" />
            <Sheet variant="outlined">Paper: 3 tasks</Sheet>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

### 角の値を変える

`shape.borderRadius`を変えると、上の表のChip（`corners`のレシピを入れたとき）も含めて、四角い部品の角がまとめて変わります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  shape: { borderRadius: 6 },
});
```

`sx`の`borderRadius`に数を書いたところ（`sx={{ borderRadius: 2 }}`）は、`shape.borderRadius`を掛けた値になるので、同じ割合で大きくなります。道具の`mui-migrate modernize`では`--radius 6`のように指定すると、この値が設定に入ります。指定しなければ、テーマの値のままにします。

## 確かめること

- ライトとダークの両方で、Card、Menu、Dialogの面と地の境目が見えるか
- `background.paper`を指定しているテーマでは、ダークでその色のとおりに描かれるか
- 画面のコードに`elevation={…}`や`sx={{ boxShadow: '…' }}`を書いたところが残っていないか。`elevation`の数は新しい`shadows`の段を読むので輪郭の影になるが、`sx`に文字で書いた影は変わらない
- Chipと、同じ行のButtonやTextFieldの角がそろっているか
