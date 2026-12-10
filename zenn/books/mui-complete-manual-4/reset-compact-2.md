---
title: "MUIリセット：大きさを詰める（2/2）"
---

次の見本は、既定、`defaultProps`で`small`にしたもの、`enhanceDensity`で包んだものです。

```html-embed
<div class="mui-demo"><div class="x7"><div class="x8"><code class="x9">Default</code><div class="xa"><label class="xb" data-shrink="true" for="_r_2_" id="_r_2_-label">Title</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" id="_r_2_" class="xd" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="xe"><legend class="xf"><span>Title</span></legend></fieldset></div></div><div class="xg"><span class="x0" role="button" style="text-align: center;">Save</span><div class="xh"><span class="xi">Open</span></div></div><label class="MuiFormControlLabel-labelPlacementEnd xj"><span class="Mui-checked xk"><input data-indeterminate="false" class="xl" type="checkbox" checked="" style=""><svg class="xm" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="xn">Done</span></label><div class="xo"><div class="xp" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filter" role="tablist" class="xq"><span class="Mui-selected xr" role="tab" aria-selected="true">All</span><span class="xr" role="tab" aria-selected="false">Mine</span></div><span class="xs" style="left: 0px; width: 90px;"></span></div></div></div><div class="x8"><code class="x9">size="small" by defaultProps</code><div class="xa"><label class="xt" data-shrink="true" for="_r_5_" id="_r_5_-label">Title</label><div class="MuiInputBase-formControl xc"><span aria-invalid="false" id="_r_5_" class="xu" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="xe"><legend class="xf"><span>Title</span></legend></fieldset></div></div><div class="xg"><span class="x1" role="button" style="text-align: center;">Save</span><div class="xv"><span class="xw">Open</span></div></div><label class="MuiFormControlLabel-labelPlacementEnd xj"><span class="Mui-checked xk"><input data-indeterminate="false" class="xl" type="checkbox" checked="" style=""><svg class="xx" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="xn">Done</span></label><div class="xo"><div class="xp" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filter" role="tablist" class="xq"><span class="Mui-selected xr" role="tab" aria-selected="true">All</span><span class="xr" role="tab" aria-selected="false">Mine</span></div><span class="xs" style="left: 0px; width: 90px;"></span></div></div></div><div class="x8"><code class="x9">unstable_enhanceDensity</code><div class="xa"><label class="x2" data-shrink="true" for="_r_8_" id="_r_8_-label">Title</label><div class="MuiInputBase-formControl x3"><span aria-invalid="false" id="_r_8_" class="xy" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="xe"><legend class="xf"><span>Title</span></legend></fieldset></div></div><div class="xg"><span class="x4" role="button" style="text-align: center;">Save</span><div class="x5"><span class="xz">Open</span></div></div><label class="MuiFormControlLabel-labelPlacementEnd x10"><span class="Mui-checked x6"><input data-indeterminate="false" class="xl" type="checkbox" checked="" style=""><svg class="x11" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="xn">Done</span></label><div class="x12"><div class="x13" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filter" role="tablist" class="x14"><span class="Mui-selected x15" role="tab" aria-selected="true">All</span><span class="x15" role="tab" aria-selected="false">Mine</span></div><span class="xs" style="left: 0px; width: 90px;"></span></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1,.x4{--variant-containedColor:#fff;--variant-containedBg:#1976d2}.x0,.x1{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x0{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;padding:4px 10px;font-size:0.8125rem}.x4{--_padInline:16px;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;padding-block:0px;gap:8px;padding-inline:var(--_padInline);min-height:32px}.x2,.xb,.xt{color:rgba(0,0,0,0.6)}.x2{font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;letter-spacing:0.00938em;padding:0px;line-height:1.5;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;position:absolute;left:0px;top:0px;transform-origin:left top;z-index:1;max-width:calc(133% - 32px);transform:translate(14px,clamp(-0.475lh,(var(--_labelContentTop,calc((32px - 1lh) / 2)) - 0.28lh) * 999,-0.375lh)) scale(0.75)}.xb,.xt{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.xb{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xt{transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.x3{--_outlinedInputPadBlock:calc((32px - 1lh) / 2);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;display:inline-flex;align-items:center;line-height:1.5;gap:8px;position:relative;border-radius:4px}.x5{--_height:32px;--_paddingInline:12px;max-width:100%;display:inline-flex;align-items:center;justify-content:center;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);white-space:nowrap;text-decoration:none;border:0px;padding:0px;vertical-align:middle;box-sizing:border-box;height:var(--_height);padding-inline:var(--_paddingInline);border-radius:var(--_height);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;gap:8px}.mui-demo{justify-content:center;padding:24px;display:flex}.x7{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--mui-spacing)}.xq,.x14,.x8,.xg{display:flex}.x8{flex-direction:column;padding:12px;background-color:#fff;color:rgba(0,0,0,0.87);min-width:0;align-items:flex-start}.xg{flex-direction:row;align-items:center}.xn,.x9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x9{font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.xa,.xj,.x10,.xk,.x6,.xr,.x15{display:inline-flex}.xa{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.xj,.x10,.xk,.x6,.xr,.x15{align-items:center}.xj,.x10{vertical-align:middle;margin-left:-11px;margin-right:16px}.x10{margin-left:var(--_labelMarginLeft,0px);margin-right:var(--_labelMarginRight,0px)}.xk,.x6,.xr,.x15{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.xk,.x6{padding:9px;border-radius:50%;color:rgba(0,0,0,0.6)}.x6{padding:0;width:32px;height:32px}.xr,.x15{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:rgba(0,0,0,0.6)}.x15{min-height:32px;line-height:1.75;padding-block:0;padding-inline:12px;gap:4px}.xc{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xd,.xu,.xy{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xd{padding:16.5px 14px}.xu{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xy{padding-block:calc((32px - 1lh) / 2);padding:16.5px 14px;padding-block:var(--_outlinedInputPadBlock);padding-left:12px}.xe{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xf{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap;max-width:100%}.xh,.xv{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xv{height:24px}.xi,.xw,.xz,.xo,.x12{overflow:hidden}.xi,.xw,.xz{text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xw{padding-left:8px;padding-right:8px}.xz{padding-inline:0}.xo,.x12{min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x12{min-height:32px}.xl,.xs{position:absolute}.xl{opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xs{height:2px;bottom:0;width:100%;background-color:#1976d2}.xm,.x11,.xx{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.xm,.x11{font-size:1.5rem}.x11{font-size:16px}.xx{font-size:1.25rem}.xp,.x13{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.MuiFormControlLabel-labelPlacementEnd:has(.x6){--_labelMarginLeft:calc((32px - 16px) / -2)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x8>:not(style):not(style){margin:0}.x8>:not(style)~:not(style){margin-top:12px}.xd::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xd:invalid{box-shadow:none}.xd::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xd::-webkit-input-placeholder{opacity:0!important}.xd:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xd:-webkit-autofill{border-radius:inherit}.xf>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xg>:not(style):not(style){margin:0}.xg>:not(style)~:not(style){margin-left:8px}.xk.Mui-checked{color:#1976d2}.xr.Mui-selected{color:#1976d2}.xu::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xu:invalid{box-shadow:none}.xu::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xu::-webkit-input-placeholder{opacity:0!important}.xu:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xu:-webkit-autofill{border-radius:inherit}.xy::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xy:invalid{box-shadow:none}.xy::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xy::-webkit-input-placeholder{opacity:0!important}.xy:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xy:where(:not(.MuiSelect-select,.MuiNativeSelect-multiple)){height:1lh}.xy:-webkit-autofill{border-radius:inherit}.xy:where(:not(.MuiSelect-select,.MuiNativeSelect-select)){padding-right:12px}.x6.Mui-checked{color:#1976d2}.x15.Mui-selected{color:#1976d2}</style>
```

```tsx:ThreeWays.tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, unstable_enhanceDensity as enhanceDensity } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const SMALL = { defaultProps: { size: 'small' } } as const;

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default', theme: createTheme() },
  {
    // compact レシピ（--density props）の一部
    label: 'size="small" by defaultProps',
    theme: createTheme({
      components: { MuiButton: SMALL, MuiTextField: SMALL, MuiCheckbox: SMALL, MuiChip: SMALL },
    }),
  },
  {
    // compact レシピ（--density enhance）と同じ。touchTarget の既定は32px
    label: 'unstable_enhanceDensity',
    theme: enhanceDensity(createTheme(), { touchTarget: 32 }),
  },
];

export default function ThreeWays() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 1 }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 1.5, bgcolor: 'background.default', color: 'text.primary', minWidth: 0, alignItems: 'flex-start' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <TextField label="Title" defaultValue="Write report" sx={{ width: '100%' }} />
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Button variant="contained">Save</Button>
              <Chip label="Open" />
            </Stack>
            <FormControlLabel control={<Checkbox defaultChecked />} label="Done" />
            <Tabs value={0} aria-label="Task filter">
              <Tab label="All" />
              <Tab label="Mine" />
            </Tabs>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}
```

### 書き方

`enhanceDensity`は、`createTheme()`で作ったテーマを受け取ります。自分の`styleOverrides`は、包む前のテーマに入れます。公式のドキュメントは、包んだ後に`createTheme(enhancedTheme, { components: … })`で足すと、上書きしたスロットの密度のスタイルが失われると注意しています。

```ts
import { createTheme, unstable_enhanceDensity as enhanceDensity } from '@mui/material/styles';

const theme = enhanceDensity(
  createTheme({
    components: {
      MuiAppBar: { defaultProps: { elevation: 0 } },
    },
  }),
  { touchTarget: 32 },
);
```

`theme.touchTarget`や`theme.spacing('small')`を型で使うときは、アプリで1回だけ次の型を読み込みます。

```ts
import type {} from '@mui/material/themeDensityAugmentation';
```

### どちらを使うか

| | `defaultProps`で`small` | `enhanceDensity` |
| --- | --- | --- |
| 使えるバージョン | どのバージョンでも | v9.6以降。APIが変わる可能性がある |
| 高さのそろい方 | 部品ごとの`small`の寸法。Buttonは30.75px、TextFieldは40px、Chipは24px | 同じ大きさの部品は同じ高さ（既定は32px） |
| 変える範囲 | 書いた部品だけ | ほとんどの部品 |
| 高さの調整 | 段（small、medium、large）を選ぶだけ | `touchTarget`の数で決める。CSS変数でページの一部だけ変えられる |
| 既存の画面への影響 | 画面のコードに`size`を書いたところは変わらない | 画面のコードの`size`も、新しい尺度の寸法になる |

既存のプロジェクトに入れるときは、`defaultProps`のやり方を先に勧めます。部品ごとの`small`の寸法は、v9の間は変わらない公開のAPIで、画面のコードに書いた`size`もそのまま効くので、何が変わるかを部品ごとに追えます。ボタンと入力欄の高さをそろえたいときや、新しく作る画面では、`enhanceDensity`が向いています。

## 指で操作する画面への配慮

小さくすると、指やペンで押す的が小さくなります。公式の「Density」のページ（https://mui.com/material-ui/customization/density/ ）は、密度を高くしたテーマを見せたうえで、利用者の使い心地を損なうおそれがあるので、そのテーマをアプリ全体に当てるべきではないとしています。

`small`の寸法は、どれも24px以上です（Switchは高さ24px、Chipは24px）。24×24pxは、公式の`enhanceDensity`のページがWCAG 2.2の最小のターゲットサイズとして挙げている大きさです。それでも、タブレットで操作する画面や、現場で手袋をして操作する画面では、押し間違いが増えます。

次のようにします。

- 指で操作する端末が主な画面では、`compact`のレシピを入れない
- 同じ画面を机と端末の両方で使うときは、`enhanceDensity`とCSSテーマ変数を使い、`touchTarget`の変数を`(pointer: coarse)`のメディアクエリーで大きくする

```ts
import { createTheme, unstable_enhanceDensity as enhanceDensity } from '@mui/material/styles';

const theme = enhanceDensity(
  createTheme({
    cssVariables: true,
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          // 指で操作する端末では、操作の部品の高さを44pxにする
          '@media (pointer: coarse)': {
            ':root': { '--mui-touchTarget': '44px' },
          },
        },
      },
    },
  }),
);
```

`--mui-touchTarget`を44pxにすると、mediumのButton、TextField、Checkboxの高さが44pxになることを、Chromiumで確かめました。この書き方は`CssBaseline`を描いている画面で効きます。

## 確かめること

- 表と一覧で、1画面に入る行の数が増えたか。行の中の部品（Chip、Checkbox、IconButton）が行からはみ出していないか
- `FormControl`と`Select`で組んだ入力欄と、TextFieldの高さがそろっているか（`MuiFormControl`の`size`を忘れると、56pxのまま残る）
- 画面のコードに`size="medium"`や`size="large"`を書いたところが、意図したとおり大きいまま残っているか
- AppBarの下の余白が、denseのToolbarの高さと合っているか
- 指で操作する端末で、押し間違いが起きないか
