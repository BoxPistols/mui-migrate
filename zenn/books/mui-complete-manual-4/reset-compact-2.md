---
title: "MUIリセット：大きさを詰める（2/2）"
---

次の見本は、既定、`defaultProps`で`small`にしたもの、`enhanceDensity`で包んだものです。入力欄は3つとも、`FormControl`の中で`FormLabel`を入力欄の上に置く形で組んでいます。まん中のテーマで入力欄が小さくなるのは、`MuiFormControl`の`size`を`small`にしているためです。

```html-embed
<div class="mui-demo"><div class="x6"><div class="x7"><code class="x8">Default</code><div class="x9"><label class="xa" for="three-ways-title-default">Title</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="three-ways-title-default" class="xc" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span aria-hidden="true">​</span></legend></fieldset></div></div><div class="xf"><span class="x0" role="button" style="text-align: center;">Save</span><div class="xg"><span class="xh">Open</span></div></div><label class="MuiFormControlLabel-labelPlacementEnd xi"><span class="Mui-checked xj"><input data-indeterminate="false" class="xk" type="checkbox" checked="" style=""><svg class="xl" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="xm">Done</span></label><div class="xn"><div class="xo" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filter" role="tablist" class="xp"><span class="Mui-selected xq" role="tab" aria-selected="true">All</span><span class="xq" role="tab" aria-selected="false">Mine</span></div><span class="xr" style="left: 0px; width: 90px;"></span></div></div></div><div class="x7"><code class="x8">size="small" by defaultProps</code><div class="x9"><label class="xa" for="three-ways-title-small">Title</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="three-ways-title-small" class="xs" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span aria-hidden="true">​</span></legend></fieldset></div></div><div class="xf"><span class="x1" role="button" style="text-align: center;">Save</span><div class="xt"><span class="xu">Open</span></div></div><label class="MuiFormControlLabel-labelPlacementEnd xi"><span class="Mui-checked xj"><input data-indeterminate="false" class="xk" type="checkbox" checked="" style=""><svg class="xv" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="xm">Done</span></label><div class="xn"><div class="xo" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filter" role="tablist" class="xp"><span class="Mui-selected xq" role="tab" aria-selected="true">All</span><span class="xq" role="tab" aria-selected="false">Mine</span></div><span class="xr" style="left: 0px; width: 90px;"></span></div></div></div><div class="x7"><code class="x8">unstable_enhanceDensity</code><div class="x9"><label class="xw" for="three-ways-title-enhance">Title</label><div class="MuiInputBase-formControl x2"><span aria-invalid="false" id="three-ways-title-enhance" class="xx" style="overflow: hidden; white-space: nowrap;">Write report</span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span aria-hidden="true">​</span></legend></fieldset></div></div><div class="xf"><span class="x3" role="button" style="text-align: center;">Save</span><div class="x4"><span class="xy">Open</span></div></div><label class="MuiFormControlLabel-labelPlacementEnd xz"><span class="Mui-checked x5"><input data-indeterminate="false" class="xk" type="checkbox" checked="" style=""><svg class="x10" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span><span class="xm">Done</span></label><div class="x11"><div class="x12" style="overflow: hidden; margin-bottom: 0px;"><div aria-label="Task filter" role="tablist" class="x13"><span class="Mui-selected x14" role="tab" aria-selected="true">All</span><span class="x14" role="tab" aria-selected="false">Mine</span></div><span class="xr" style="left: 0px; width: 90px;"></span></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1,.x3{--variant-containedColor:#fff;--variant-containedBg:#1976d2}.x0,.x1{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x0{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;padding:4px 10px;font-size:0.8125rem}.x3{--_padInline:16px;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;padding-block:0px;gap:8px;padding-inline:var(--_padInline);min-height:32px}.x2{--_outlinedInputPadBlock:calc((32px - 1lh) / 2);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;display:inline-flex;align-items:center;line-height:1.5;gap:8px;position:relative;border-radius:4px}.x4{--_height:32px;--_paddingInline:12px;max-width:100%;display:inline-flex;align-items:center;justify-content:center;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);white-space:nowrap;text-decoration:none;border:0px;padding:0px;vertical-align:middle;box-sizing:border-box;height:var(--_height);padding-inline:var(--_paddingInline);border-radius:var(--_height);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;gap:8px}.mui-demo{justify-content:center;padding:24px;display:flex}.xp,.x13,.x6,.xf,.x7{display:flex}.x6,.xf{flex-direction:row}.x6{gap:var(--mui-spacing);width:100%}.xf{align-items:center}.x7{flex-direction:column;flex:1;min-width:0;align-items:flex-start;padding:12px;color:rgba(0,0,0,0.87);background-color:#fff}.x8{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:rgba(0,0,0,0.6)}.x9,.xi,.xz,.xj,.x5,.xq,.x14{display:inline-flex}.x9{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.xi,.xz,.xj,.x5,.xq,.x14{align-items:center}.xi,.xz{vertical-align:middle;margin-left:-11px;margin-right:16px}.xz{margin-left:var(--_labelMarginLeft,0px);margin-right:var(--_labelMarginRight,0px)}.xj,.x5,.xq,.x14{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.xj,.x5{padding:9px;border-radius:50%;color:rgba(0,0,0,0.6)}.x5{padding:0;width:32px;height:32px}.xq,.x14{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:rgba(0,0,0,0.6)}.x14{min-height:32px;line-height:1.75;padding-block:0;padding-inline:12px;gap:4px}.xa,.xw{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;margin-bottom:4px}.xw{line-height:1.5;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;margin-bottom:4px}.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xc,.xs,.xx{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xc{padding:16.5px 14px}.xs{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xx{padding-block:calc((32px - 1lh) / 2);padding:16.5px 14px;padding-block:var(--_outlinedInputPadBlock);padding-left:12px}.xd{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xe{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0}.xg,.xt{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xt{height:24px}.xh,.xu,.xy,.xn,.x11{overflow:hidden}.xh,.xu,.xy{text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xu{padding-left:8px;padding-right:8px}.xy{padding-inline:0}.xn,.x11{min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x11{min-height:32px}.xk,.xr{position:absolute}.xk{opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xr{height:2px;bottom:0;width:100%;background-color:#1976d2}.xl,.x10,.xv{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.xl,.x10{font-size:1.5rem}.x10{font-size:16px}.xv{font-size:1.25rem}.xm{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xo,.x12{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.MuiFormControlLabel-labelPlacementEnd:has(.x5){--_labelMarginLeft:calc((32px - 16px) / -2)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-top:12px}.xc::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xc:invalid{box-shadow:none}.xc::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xc::-webkit-input-placeholder{opacity:0!important}.xc:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xc:-webkit-autofill{border-radius:inherit}.xf>:not(style):not(style){margin:0}.xf>:not(style)~:not(style){margin-left:8px}.xj.Mui-checked{color:#1976d2}.xq.Mui-selected{color:#1976d2}.xs::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xs:invalid{box-shadow:none}.xs::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xs::-webkit-input-placeholder{opacity:0!important}.xs:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xs:-webkit-autofill{border-radius:inherit}.xx::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xx:invalid{box-shadow:none}.xx::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xx::-webkit-input-placeholder{opacity:0!important}.xx:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xx:where(:not(.MuiSelect-select,.MuiNativeSelect-multiple)){height:1lh}.xx:-webkit-autofill{border-radius:inherit}.xx:where(:not(.MuiSelect-select,.MuiNativeSelect-select)){padding-right:12px}.x5.Mui-checked{color:#1976d2}.x14.Mui-selected{color:#1976d2}</style>
```

:::details ThreeWays.tsx（コード、87行）
```tsx:ThreeWays.tsx
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { ThemeProvider, createTheme, styled, unstable_enhanceDensity as enhanceDensity } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const SMALL = { defaultProps: { size: 'small' } } as const;

const THEMES: { id: string; label: string; theme: Theme }[] = [
  { id: 'default', label: 'Default', theme: createTheme() },
  {
    // compact レシピ（--density props）の一部
    id: 'small',
    label: 'size="small" by defaultProps',
    theme: createTheme({
      components: { MuiButton: SMALL, MuiTextField: SMALL, MuiFormControl: SMALL, MuiCheckbox: SMALL, MuiChip: SMALL },
    }),
  },
  {
    // compact レシピ（--density enhance）と同じ。touchTarget の既定は32px
    id: 'enhance',
    label: 'unstable_enhanceDensity',
    theme: enhanceDensity(createTheme(), { touchTarget: 32 }),
  },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  alignItems: 'flex-start',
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

// 入力欄の上に置くラベル。3つとも同じ形にして、入力欄の高さの違いだけが見えるようにする
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  ...theme.typography.body2,
  marginBottom: theme.spacing(0.5),
}));

// ボタンとChipを、上下の中央をそろえて並べる
const Actions = styled(Stack)({
  alignItems: 'center',
});

export default function ThreeWays() {
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ id, label, theme }) => (
        <ThemeProvider key={id} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
            <FormControl fullWidth>
              <FieldLabel htmlFor={`three-ways-title-${id}`}>Title</FieldLabel>
              <OutlinedInput id={`three-ways-title-${id}`} defaultValue="Write report" />
            </FormControl>
            <Actions direction="row" spacing={1}>
              <Button variant="contained">Save</Button>
              <Chip label="Open" />
            </Actions>
            <FormControlLabel control={<Checkbox defaultChecked />} label="Done" />
            <Tabs value={0} aria-label="Task filter">
              <Tab label="All" />
              <Tab label="Mine" />
            </Tabs>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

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
