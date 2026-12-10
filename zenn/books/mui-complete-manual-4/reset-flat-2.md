---
title: "MUIリセット：影を輪郭に替え、角をそろえる（2/2）"
---

次の見本は、既定、`corners`のレシピ、PaginationとIconButtonも足したものです。左のIconButtonには、ポインターを乗せたときの地を最初から描いています。

```html-embed
<div class="mui-demo"><div class="x6"><div class="x7"><code class="x8">Default</code><div class="x9"><span class="x0" role="button" style="text-align: center;">Save</span><span class="x1" role="button" style="text-align: center;">Cancel</span></div><div class="xa"><label class="xb" data-shrink="true" for="_r_4_" id="_r_4_-label">Title</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" id="_r_4_" class="xd" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Title</span></legend></fieldset></div></div><div class="xg"><div class="xh"><span class="xi">Open</span></div><div class="xj"><span class="xk">Done</span></div><div class="xl"><span class="xm">Mine</span></div></div><div class="x9"><span class="x2" aria-label="Edit task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xn" aria-hidden="true" viewBox="0 0 24 24"><path d="m14.06 9.02.92.92L5.92 19H5v-.92zM17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z"></path></svg></span><span class="x3" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xn" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 9v10H8V9zm-1.5-6h-5l-1 1H5v2h14V4h-3.5zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2z"></path></svg></span></div><nav aria-label="pagination navigation"><ul class="xo"><li><span class="Mui-disabled Mui-disabled xp" aria-label="Go to previous page" role="button"><svg class="xq" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected xp" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="xp" aria-label="Go to page 2" role="button">2</span></li><li><span class="xp" aria-label="Go to page 3" role="button">3</span></li><li><span class="xp" aria-label="Go to next page" role="button"><svg class="xq" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><div class="xr">Paper: 3 tasks</div></div><div class="x7"><code class="x8">corners recipe</code><div class="x9"><span class="x0" role="button" style="text-align: center;">Save</span><span class="x1" role="button" style="text-align: center;">Cancel</span></div><div class="xa"><label class="xb" data-shrink="true" for="_r_a_" id="_r_a_-label">Title</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" id="_r_a_" class="xd" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Title</span></legend></fieldset></div></div><div class="xg"><div class="xs"><span class="xi">Open</span></div><div class="xt"><span class="xk">Done</span></div><div class="xu"><span class="xm">Mine</span></div></div><div class="x9"><span class="x2" aria-label="Edit task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xn" aria-hidden="true" viewBox="0 0 24 24"><path d="m14.06 9.02.92.92L5.92 19H5v-.92zM17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z"></path></svg></span><span class="x3" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xn" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 9v10H8V9zm-1.5-6h-5l-1 1H5v2h14V4h-3.5zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2z"></path></svg></span></div><nav aria-label="pagination navigation"><ul class="xo"><li><span class="Mui-disabled Mui-disabled xp" aria-label="Go to previous page" role="button"><svg class="xq" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected xp" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="xp" aria-label="Go to page 2" role="button">2</span></li><li><span class="xp" aria-label="Go to page 3" role="button">3</span></li><li><span class="xp" aria-label="Go to next page" role="button"><svg class="xq" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><div class="xr">Paper: 3 tasks</div></div><div class="x7"><code class="x8">+ Pagination, IconButton</code><div class="x9"><span class="x0" role="button" style="text-align: center;">Save</span><span class="x1" role="button" style="text-align: center;">Cancel</span></div><div class="xa"><label class="xb" data-shrink="true" for="_r_g_" id="_r_g_-label">Title</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" id="_r_g_" class="xd" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline xe"><legend class="xf"><span>Title</span></legend></fieldset></div></div><div class="xg"><div class="xs"><span class="xi">Open</span></div><div class="xt"><span class="xk">Done</span></div><div class="xu"><span class="xm">Mine</span></div></div><div class="x9"><span class="x4" aria-label="Edit task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xn" aria-hidden="true" viewBox="0 0 24 24"><path d="m14.06 9.02.92.92L5.92 19H5v-.92zM17.66 3c-.25 0-.51.1-.7.29l-1.83 1.83 3.75 3.75 1.83-1.83c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.2-.2-.45-.29-.71-.29m-3.6 3.19L3 17.25V21h3.75L17.81 9.94z"></path></svg></span><span class="x5" aria-label="Delete task" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="xn" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 9v10H8V9zm-1.5-6h-5l-1 1H5v2h14V4h-3.5zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2z"></path></svg></span></div><nav aria-label="pagination navigation"><ul class="xo"><li><span class="Mui-disabled Mui-disabled xv" aria-label="Go to previous page" role="button"><svg class="xq" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected xv" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="xv" aria-label="Go to page 2" role="button">2</span></li><li><span class="xv" aria-label="Go to page 3" role="button">3</span></li><li><span class="xv" aria-label="Go to next page" role="button"><svg class="xq" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><div class="xr">Paper: 3 tasks</div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;padding:4px 10px;font-size:0.8125rem}.x1{border-radius:4px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem}.x2,.x4,.x3,.x5,.xp,.xv,.xa{display:inline-flex}.x2,.x4,.x3,.x5,.xp,.xv{align-items:center;justify-content:center;position:relative;box-sizing:border-box}.x2,.x4{border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px}.x2{border-radius:50%;color:rgba(0,0,0,0.54);background-color:rgba(0,0,0,0.04)}.x4{color:rgba(0,0,0,0.54);border-radius:4px;background-color:rgba(0,0,0,0.04)}.x3,.x5,.xp,.xv{background-color:transparent}.x3,.x5{border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px}.x3{border-radius:50%;color:rgba(0,0,0,0.54)}.x5{color:rgba(0,0,0,0.54);border-radius:4px}.xp,.xv{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:rgba(0,0,0,0.87);min-width:26px;height:26px;border-radius:13px;margin:0 1px;padding:0 4px}.xv{border-radius:4px}.xa{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.mui-demo{justify-content:center;padding:24px;display:flex}.x6{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--mui-spacing)}.x7,.x9,.xg,.xo{display:flex}.x7{flex-direction:column;padding:12px;background-color:#fff;color:rgba(0,0,0,0.87);min-width:0}.x9,.xg{flex-direction:row}.xg{gap:8px;flex-wrap:wrap}.xo{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.x8{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.xb{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xc{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xd{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xe{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xf{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}.xh,.xj,.xt,.xl,.xu,.xs{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xj,.xt,.xl,.xu{height:24px}.xj,.xt{background-color:#2e7d32;color:#fff}.xt{border-radius:4px}.xl,.xu{background-color:transparent;border:1px solid #bdbdbd}.xu{border-radius:4px}.xs{border-radius:4px}.xi,.xk,.xm{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xk{padding-left:8px;padding-right:8px}.xm{padding-left:11px;padding-right:11px;padding-left:8px;padding-right:8px;padding-left:7px;padding-right:7px}.xn,.xq{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xq{font-size:1.25rem;margin:0 -8px;font-size:1.125rem}.xr{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;border:1px solid rgba(0,0,0,0.12);padding:12px;font-size:14px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-top:16px}.x9>:not(style):not(style){margin:0}.x9>:not(style)~:not(style){margin-left:8px}.x0.Mui-disabled{color:rgba(0,0,0,0.26)}.x0.Mui-disabled{color:rgba(0,0,0,0.26);box-shadow:none;background-color:rgba(0,0,0,0.12)}.x1.Mui-disabled{color:rgba(0,0,0,0.26)}.x1.Mui-disabled{border:1px solid rgba(0,0,0,0.12)}.xb.Mui-disabled{color:rgba(0,0,0,0.38)}.xc.Mui-disabled{color:rgba(0,0,0,0.38)}.xc.Mui-disabled .MuiOutlinedInput-notchedOutline{border-color:rgba(0,0,0,0.26)}.xd::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xd:invalid{box-shadow:none}.xd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xd::-webkit-input-placeholder{opacity:0!important}.xd.Mui-disabled{opacity:1;-webkit-text-fill-color:rgba(0,0,0,0.38)}.xd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xd:-webkit-autofill{border-radius:inherit}.xf>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xh.Mui-disabled{opacity:0.38}.xj.Mui-disabled{opacity:0.38}.xl.Mui-disabled{opacity:0.38}.x2.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.x3.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.xp.Mui-disabled{opacity:0.38}.xp.Mui-selected{background-color:rgba(0,0,0,0.08)}.xp.Mui-selected.Mui-disabled{opacity:1;color:rgba(0,0,0,0.26);background-color:rgba(0,0,0,0.08)}.xp.Mui-selected.Mui-disabled{color:rgba(0,0,0,0.26)}.xs.Mui-disabled{opacity:0.38}.xt.Mui-disabled{opacity:0.38}.xu.Mui-disabled{opacity:0.38}.x4.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.x5.Mui-disabled{background-color:transparent;color:rgba(0,0,0,0.26)}.xv.Mui-disabled{opacity:0.38}.xv.Mui-selected{background-color:rgba(0,0,0,0.08)}.xv.Mui-selected.Mui-disabled{opacity:1;color:rgba(0,0,0,0.26);background-color:rgba(0,0,0,0.08)}.xv.Mui-selected.Mui-disabled{color:rgba(0,0,0,0.26)}</style>
```

```tsx:Corners.tsx
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Pagination from '@mui/material/Pagination';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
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

export default function Corners() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 1 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={2} sx={{ p: 1.5, bgcolor: 'background.default', color: 'text.primary', minWidth: 0 }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <Stack direction="row" spacing={1}>
              <Button variant="contained" size="small">
                Save
              </Button>
              <Button variant="outlined" size="small">
                Cancel
              </Button>
            </Stack>
            <TextField size="small" label="Title" defaultValue="Write report" />
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              <Chip label="Open" />
              <Chip label="Done" size="small" color="success" />
              <Chip label="Mine" size="small" variant="outlined" />
            </Stack>
            {/* ポインターを乗せたときの地を、最初から描いておく */}
            <Stack direction="row" spacing={1}>
              <IconButton aria-label="Edit task" sx={{ bgcolor: 'action.hover' }}>
                <EditOutlinedIcon />
              </IconButton>
              <IconButton aria-label="Delete task">
                <DeleteOutlinedIcon />
              </IconButton>
            </Stack>
            <Pagination count={3} page={1} size="small" />
            <Paper variant="outlined" sx={{ p: 1.5, fontSize: 14 }}>
              Paper: 3 tasks
            </Paper>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}
```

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
