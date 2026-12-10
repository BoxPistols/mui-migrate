---
title: "カスタマイズ：CSSレイヤー・Shadow DOM・右から左への表示・フォーカスの表示（4/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Focus visible](https://mui.com/material-ui/customization/focus-visible/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

コードは448行あるので載せていません。[FullFocusVisibleDemo.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/customization/focus-visible/FullFocusVisibleDemo.tsx)

## 注意点（Caveats）

### CheckboxとRadioの独自のアイコンはSVGにする（Checkbox and Radio custom icons must be SVG）

CheckboxとRadioは、コンポーネントの中の最初の`<svg>`要素にフォーカスの表示を付けます。`icon`と`checkedIcon`のpropsでカスタマイズするときは、独自のアイコンが`<svg>`要素をレンダーしなければなりません。フォントアイコンや`<img>`のように、ほかの要素としてレンダーされるアイコンには、フォーカスの表示が付きません。

表示はsvgがレンダーされる箱にぴったり沿うので、置き換えるアイコンが小さければ、調整しなくても、それに合わせて輪も小さくなります。

:::message
スタイルをそろえるために、独自のsvgを[`SvgIcon`](https://mui.com/material-ui/icons/#svgicon)で包むことを勧めます。
:::

デモ「FocusVisibleCustomIcons」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#checkbox-and-radio-custom-icons-must-be-svg)）

```html-embed
<div class="mui-demo"><div class="x0"><p class="x1">Press <kbd>Tab</kbd> — the ring hugs the 16px svg icons.</p><div class="x2"><fieldset class="x3"><legend class="x4">Settings</legend><div class="x5"><label class="x6"><span class="Mui-checked x7"><input data-indeterminate="false" class="x8" type="checkbox" checked="" style=""><svg class="x9" aria-hidden="true" viewBox="0 0 16 16"><rect x="0" y="0" width="16" height="16" rx="4" fill="currentColor"></rect><path d="m4.5 8.5 2.5 2.5 4.5-5" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"></path></svg></span><span class="xa">Autosave</span></label><label class="x6"><span class="x7"><input data-indeterminate="false" class="x8" type="checkbox" style=""><svg class="x9" aria-hidden="true" viewBox="0 0 16 16"><rect x="0.75" y="0.75" width="14.5" height="14.5" rx="3.25" fill="none" stroke="currentColor" stroke-width="1.5"></rect></svg></span><span class="xa">Notifications</span></label><label class="x6"><span class="x7"><input data-indeterminate="false" class="x8" type="checkbox" style=""><svg class="x9" aria-hidden="true" viewBox="0 0 16 16"><rect x="0.75" y="0.75" width="14.5" height="14.5" rx="3.25" fill="none" stroke="currentColor" stroke-width="1.5"></rect></svg></span><span class="xa">Public profile</span></label></div></fieldset><div class="x3"><label class="x4" id="custom-icons-density-label">Density</label><div class="x5" role="radiogroup" aria-labelledby="custom-icons-density-label"><label class="x6"><span class="xb"><input class="x8" type="radio" style=""><svg class="x9" aria-hidden="true" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.25" fill="none" stroke="currentColor" stroke-width="1.5"></circle></svg></span><span class="xa">Compact</span></label><label class="x6"><span class="Mui-checked xb"><input class="x8" type="radio" checked="" style=""><svg class="x9" aria-hidden="true" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.25" fill="none" stroke="currentColor" stroke-width="1.5"></circle><circle cx="8" cy="8" r="3.75" fill="currentColor"></circle></svg></span><span class="xa">Medium</span></label><label class="x6"><span class="xb"><input class="x8" type="radio" style=""><svg class="x9" aria-hidden="true" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7.25" fill="none" stroke="currentColor" stroke-width="1.5"></circle></svg></span><span class="xa">Spacious</span></label></div></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x5,.x2{display:flex}.x0,.x5{flex-direction:column}.x5{flex-wrap:wrap}.x2{flex-direction:row}.x1,.xa{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x1{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xa{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x3,.x6,.x7,.xb{display:inline-flex}.x3{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x6,.x7,.xb{align-items:center}.x6{vertical-align:middle;margin-left:-11px;margin-right:16px}.x7,.xb{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:rgba(0,0,0,0.6)}.x4{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}.x8{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x9{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;font-size:16px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:16px}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-left:48px}.x7.Mui-checked{color:#1976d2}.xb.Mui-checked{color:#1976d2}.mui-demo{background-color:#fff;color:rgba(0,0,0,0.87);color-scheme:light}</style>
```

:::details FocusVisibleCustomIcons.tsx（コード、170行）
```tsx:FocusVisibleCustomIcons.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import SvgIcon from '@mui/material/SvgIcon';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';

const theme = createTheme({
  focusVisible: true,
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

function TightSquareIcon(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 16 16" {...props} sx={{ fontSize: 16 }}>
      <rect
        x="0.75"
        y="0.75"
        width="14.5"
        height="14.5"
        rx="3.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </SvgIcon>
  );
}

function TightSquareCheckedIcon(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 16 16" {...props} sx={{ fontSize: 16 }}>
      <rect x="0" y="0" width="16" height="16" rx="4" fill="currentColor" />
      <path
        d="m4.5 8.5 2.5 2.5 4.5-5"
        fill="none"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}

function TightCircleIcon(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 16 16" {...props} sx={{ fontSize: 16 }}>
      <circle
        cx="8"
        cy="8"
        r="7.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </SvgIcon>
  );
}

function TightCircleCheckedIcon(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 16 16" {...props} sx={{ fontSize: 16 }}>
      <circle
        cx="8"
        cy="8"
        r="7.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="8" cy="8" r="3.75" fill="currentColor" />
    </SvgIcon>
  );
}

export default function FocusVisibleCustomIcons() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2}>
        <Typography variant="body2" color="text.secondary">
          Press <kbd>Tab</kbd> — the ring hugs the 16px svg icons.
        </Typography>
        <Stack direction="row" spacing={6}>
          <FormControl component="fieldset">
            <FormLabel component="legend">Settings</FormLabel>
            <FormGroup>
              <FormControlLabel
                control={
                  <Checkbox
                    icon={<TightSquareIcon />}
                    checkedIcon={<TightSquareCheckedIcon />}
                    defaultChecked
                  />
                }
                label="Autosave"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    icon={<TightSquareIcon />}
                    checkedIcon={<TightSquareCheckedIcon />}
                  />
                }
                label="Notifications"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    icon={<TightSquareIcon />}
                    checkedIcon={<TightSquareCheckedIcon />}
                  />
                }
                label="Public profile"
              />
            </FormGroup>
          </FormControl>
          <FormControl>
            <FormLabel id="custom-icons-density-label">Density</FormLabel>
            <RadioGroup
              aria-labelledby="custom-icons-density-label"
              defaultValue="medium"
              name="density"
            >
              <FormControlLabel
                value="compact"
                control={
                  <Radio
                    icon={<TightCircleIcon />}
                    checkedIcon={<TightCircleCheckedIcon />}
                  />
                }
                label="Compact"
              />
              <FormControlLabel
                value="medium"
                control={
                  <Radio
                    icon={<TightCircleIcon />}
                    checkedIcon={<TightCircleCheckedIcon />}
                  />
                }
                label="Medium"
              />
              <FormControlLabel
                value="spacious"
                control={
                  <Radio
                    icon={<TightCircleIcon />}
                    checkedIcon={<TightCircleCheckedIcon />}
                  />
                }
                label="Spacious"
              />
            </RadioGroup>
          </FormControl>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

### コンポーネントのフォーカスのスタイルはテーマのものに置き換わる（Component focus-visible styles are replaced by the theme）

いくつかのコンポーネントは、既定で、半透明の背景や重ねた層でキーボードでのフォーカスを示します。`Chip`、`MenuItem`、`ListItemButton`、`AccordionSummary`、`PaginationItem`、`CardActionArea`、`Autocomplete`の選択肢、`Slider`のつまみがそれです。`focusVisible`を有効にすると、テーマの表示だけが残り、すべてのコンポーネントでそろうように、これらのコンポーネントのフォーカスのスタイルは取り除かれます。ホバー、選択、アクティブのスタイルは変わりません。

### パレットを変えてテーマを組み立て直す（Recomposing a theme with a palette change）

作ったテーマを`createTheme()`に展開して渡し、パレットを変えると、表示の色は元のパレットから決めたものが残ります。新しいパレットから色を決め直すには、同じ呼び出しで`focusVisible`をもう一度渡します。

```js
const base = createTheme({ focusVisible: true });

// ✅ re-pass focusVisible to re-derive the color from the new palette
createTheme({
  ...base,
  palette: { primary: { main: '#2e7d32' } },
  focusVisible: true,
});
```
