---
title: "MUIリセット：1つのテーマにまとめて、段階的に入れる（2/2）直せないものが残ったとき"
---

## 直せないものが残ったとき

テーマで直せないもの（画面のコードに書いた値、MUIの部品でない要素、固定の寸法）は、次の見本のように残ります。左はテーマだけに任せたもの、右は画面のコードに値を書いたものです。Paperの`elevation={3}`は新しい`shadows`の3段を読むので輪郭の影になりますが、`sx`に文字で書いた影は変わりません。

```html-embed
<div class="mui-demo"><div class="x2"><p class="x3">Theme only</p><p class="x3">Value written in JSX</p><div class="x4"><div class="x5"><code class="x6">&lt;Button variant="contained"&gt;</code><span class="x0" role="button" style="text-align: center;">Save</span></div><div class="x5"><code class="x6">size="medium" disableElevation={false}</code><span class="x1" role="button" style="text-align: center;">Save</span></div></div><div class="x4"><div class="x5"><code class="x6">&lt;TextField&gt;</code><div class="x7"><label class="x8" data-shrink="true" for="_r_4_" id="_r_4_-label">Title</label><div class="MuiInputBase-formControl x9"><span aria-invalid="false" id="_r_4_" class="xa" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Write report</span><fieldset aria-hidden="true" class="xb"><legend class="xc"><span>Title</span></legend></fieldset></div></div></div><div class="x5"><code class="x6">variant="filled" size="medium"</code><div class="x7"><label class="xd" data-shrink="true" for="_r_5_" id="_r_5_-label">Title</label><div class="MuiInputBase-formControl xe"><span aria-invalid="false" id="_r_5_" class="xf" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Write report</span></div></div></div></div><div class="x4"><div class="x5"><code class="x6">&lt;Paper elevation={3}&gt;</code><div class="xg" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 3px 7px rgba(0, 0, 0, 0.052);">shadows[3] of the theme</div></div><div class="x5"><code class="x6">sx={{ boxShadow: '0 4px 12px …' }}</code><div class="xh" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 3px 7px rgba(0, 0, 0, 0.052);">Raw boxShadow in sx</div></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-transform:none;letter-spacing:0px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x0{line-height:1.75;min-width:64px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);padding:4px 10px;font-size:0.8125rem;box-shadow:none}.x1{font-size:0.875rem;line-height:1.75;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(128,128,128,0.2) 0px 0px 0px 1px,rgba(0,0,0,0.047) 0px 2px 5px}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:24px;row-gap:8px;padding:16px;background-color:#fff;color:rgba(0,0,0,0.87);align-items:start}.x3,.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x3{font-size:13px;font-weight:500}.x6{display:block;margin-bottom:8px;font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.x4{display:contents}.x5{min-width:0;padding-top:8px}.x7{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x8,.xd{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.x8{transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xd{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px)}.x9,.xe{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x9{border-radius:4px}.xe{background-color:rgba(0,0,0,0.06);border-top-left-radius:4px;border-top-right-radius:4px}.xa,.xf{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xa{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xf{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.xb{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xc{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}.xg,.xh{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);padding:12px;font-size:14px}.xh{box-shadow:0 4px 12px rgba(0,0,0,0.3)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.xa::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xa:invalid{box-shadow:none}.xa::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xa::-webkit-input-placeholder{opacity:0!important}.xa:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xa:-webkit-autofill{border-radius:inherit}.xc>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xe::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xe::before{border-bottom:1px solid rgba(0,0,0,0.42);left:0;bottom:0;content:"";position:absolute;right:0}.xe::after{border-bottom:2px solid #1976d2}.xf::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xf:invalid{box-shadow:none}.xf::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xf::-webkit-input-placeholder{opacity:0!important}.xf:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xf:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit}</style>
```

```tsx:PropsWin.tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Shadows } from '@mui/material/styles';

// flat レシピと同じ式の影
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

// リセットの一部を当てたテーマ。左の列は画面のコードに何も書かないもの、右の列は画面のコードに値を書いたもの
const theme = createTheme({
  shadows: softShadows(),
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: {
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' } },
    MuiTextField: { defaultProps: { size: 'small' } },
  },
});

const ROWS = [
  {
    code: '<Button variant="contained">',
    left: <Button variant="contained">Save</Button>,
    right: (
      <Button variant="contained" size="medium" disableElevation={false}>
        Save
      </Button>
    ),
    rightCode: 'size="medium" disableElevation={false}',
  },
  {
    code: '<TextField>',
    left: <TextField label="Title" defaultValue="Write report" />,
    right: <TextField label="Title" defaultValue="Write report" variant="filled" size="medium" />,
    rightCode: 'variant="filled" size="medium"',
  },
  {
    code: '<Paper elevation={3}>',
    left: <Paper elevation={3} sx={{ p: 1.5, fontSize: 14 }}>shadows[3] of the theme</Paper>,
    right: (
      <Paper elevation={3} sx={{ p: 1.5, fontSize: 14, boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)' }}>
        Raw boxShadow in sx
      </Paper>
    ),
    rightCode: "sx={{ boxShadow: '0 4px 12px …' }}",
  },
];

export default function PropsWin() {
  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          columnGap: 3,
          rowGap: 1,
          p: 2,
          bgcolor: 'background.default',
          color: 'text.primary',
          alignItems: 'start',
        }}
      >
        <Typography sx={{ fontSize: 13, fontWeight: 500 }}>Theme only</Typography>
        <Typography sx={{ fontSize: 13, fontWeight: 500 }}>Value written in JSX</Typography>
        {ROWS.map((row) => (
          <Box key={row.code} sx={{ display: 'contents' }}>
            <Box sx={{ minWidth: 0, pt: 1 }}>
              <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
                {row.code}
              </Typography>
              {row.left}
            </Box>
            <Box sx={{ minWidth: 0, pt: 1 }}>
              <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
                {row.rightCode}
              </Typography>
              {row.right}
            </Box>
          </Box>
        ))}
      </Box>
    </ThemeProvider>
  );
}
```
