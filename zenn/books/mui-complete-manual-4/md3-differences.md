---
title: "Material Design 3とMUI：違いと、寄せるときに起きること（1/3）"
---

Material UI v9.6.0の部品はMaterial Design 2（MD2）をもとにしています。この章では、Material Design 3（MD3）との違いを、MUIのテーマのどのキーにあたるかで整理し、テーマだけでMD3に寄せたときにどこまでできて、どこで見た目が崩れるかを、見本とソースで示します。読み終えると、寄せる範囲を決めて、あとでMUIがMD3に対応したときに外しやすい形でテーマを書けるようになります。

MUIのMD3への対応の経緯と見通しは「Material Design 3とMUI：いまの対応と見通し」にまとめました。

## 値の出どころ

この章のMD3の値は、次の2つで確かめました（2026年12月10日）。

- MD3の仕様のサイト（https://m3.material.io/ ）。ページごとにURLを書きます
- Googleが作るMD3のWeb向けの実装Material Webのトークンのファイル（https://github.com/material-components/material-web/tree/main/tokens/versions/v0_192 ）。仕様のサイトの表に値が出ていないもの（色の値、部品の寸法）は、ここから取りました。Material Webは保守のみの状態で、Material 3 Expressiveは実装されていません（https://m3.material.io/develop/web ）。この章の部品の寸法は、Expressiveより前のMD3の基準の値です

色は、MD3の基準の配色（baseline。紫の`#6750a4`を主な色にした配色）を使います。自分のブランドの色からMD3の配色を作るときは、Googleの`@material/material-color-utilities`（https://github.com/material-foundation/material-color-utilities ）で計算できます。

## MD2とMD3の違いを、テーマのキーで整理する

### 色の役割とトーンのパレット

MD3は、1つの元の色から5つの鍵の色（primary、secondary、tertiary、neutral、neutral variant）を作り、それぞれを0（黒）から100（白）までのトーンのパレットにして、トーンを色の役割に割り当てます。たとえば、ライトでは`primary`の役割にトーン40、`on primary`にトーン100を当てます（https://m3.material.io/styles/color/system/how-the-system-works ）。色の役割は26個あり、primary、secondary、tertiary、error、surface、outlineの6つの組に分かれます（https://m3.material.io/styles/color/roles ）。

MUIの`palette`は、色ごとに`main`、`light`、`dark`、`contrastText`の4つを持つ形です。MD3の役割と1対1には対応しません。

| MD3の色の役割 | 基準の値（ライト） | 近いMUIのキー | 合わないところ |
| --- | --- | --- | --- |
| primary | `#6750a4` | `palette.primary.main` | |
| on primary | `#ffffff` | `palette.primary.contrastText` | |
| primary container | `#eaddff` | 無い | `light`は`main`から計算された明るい色で、役割が違う |
| on primary container | `#21005d` | 無い | |
| secondary | `#625b71` | `palette.secondary.main` | |
| secondary container | `#e8def8` | 無い | tonalのButtonやNavigation barの選択中の印に使う色 |
| tertiary | `#7d5260` | 無い | 独自の色として足す |
| error | `#b3261e` | `palette.error.main` | |
| error container | `#f9dedc` | 無い | |
| surface | `#fef7ff` | `palette.background.default` | |
| surface container（5段） | `#ffffff`〜`#e6e0e9` | `palette.background.paper`の1つだけ | 段の数が足りない |
| on surface | `#1d1b20` | `palette.text.primary` | |
| on surface variant | `#49454f` | `palette.text.secondary` | |
| outline | `#79747e` | 無い | OutlinedInputの枠の色は`palette`のキーでなく、ソースに書かれた`rgba(0, 0, 0, 0.23)` |
| outline variant | `#cac4d0` | `palette.divider` | |
| inverse surface | `#322f35` | 無い | Snackbarの地は`background.default`から`emphasize()`で計算される |

MUIには、MD2の役割にあってMD3に無い`warning`、`info`、`success`もあります。MD3の色の役割にこの3つは無いので、MD3に寄せるときも残しておきます。

次の見本は、左が既定のテーマ、右がMD3の基準の配色の色を、対応するキーに入れただけのテーマです。色は変わりますが、角、影、文字の大文字、Switchの形はMD2のままです。入力欄は、ラベルを入力欄の上に置く形（FormLabelとOutlinedInput）で描いています。ラベルの色は`palette.text.secondary`（on surface variantを入れたキー）です。

```html-embed
<div class="mui-demo"><div class="x6"><div class="x7"><code class="x8">Default theme</code><div class="x9"><span class="x0" role="button" style="text-align: center;">Save</span><span class="x1" role="button" style="text-align: center;">Cancel</span><span class="x2" role="button" style="text-align: center;">Delete</span></div><div class="x9"><div class="xa"><span class="xb">Open</span></div><div class="xc"><span class="xd">Review</span></div><span class="xe"><span class="Mui-checked xf"><input role="switch" aria-label="Notify" class="MuiSwitch-input xg" type="checkbox" checked="" style=""><span class="xh"></span></span><span class="MuiSwitch-track xi"></span></span><span class="Mui-checked xj"><input data-indeterminate="false" aria-label="Done" class="xg" type="checkbox" checked="" style=""><svg class="xk" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div><div class="xl"><label class="xm" for="color-mapping-assignee-0">Assignee</label><div class="MuiInputBase-formControl xn"><span aria-invalid="false" id="color-mapping-assignee-0" class="xo" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="xp"><legend class="xq"><span aria-hidden="true">​</span></legend></fieldset></div></div><div class="xr" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><div class="xs"><h6 class="xt">Write release notes</h6><p class="xu">Due Friday</p></div></div></div><div class="xv"><code class="xw">MD3 baseline colors in palette</code><div class="x9"><span class="x3" role="button" style="text-align: center;">Save</span><span class="x4" role="button" style="text-align: center;">Cancel</span><span class="x5" role="button" style="text-align: center;">Delete</span></div><div class="x9"><div class="xx"><span class="xb">Open</span></div><div class="xy"><span class="xd">Review</span></div><span class="xe"><span class="Mui-checked xz"><input role="switch" aria-label="Notify" class="MuiSwitch-input xg" type="checkbox" checked="" style=""><span class="xh"></span></span><span class="MuiSwitch-track xi"></span></span><span class="Mui-checked x10"><input data-indeterminate="false" aria-label="Done" class="xg" type="checkbox" checked="" style=""><svg class="xk" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div><div class="xl"><label class="x11" for="color-mapping-assignee-1">Assignee</label><div class="MuiInputBase-formControl x12"><span aria-invalid="false" id="color-mapping-assignee-1" class="xo" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="xp"><legend class="xq"><span aria-hidden="true">​</span></legend></fieldset></div></div><div class="x13" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><div class="xs"><h6 class="xt">Write release notes</h6><p class="x14">Due Friday</p></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-textColor:#1976d2;--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x2{--variant-textColor:#d32f2f;--variant-outlinedColor:#d32f2f;--variant-outlinedBorder:rgba(211,47,47,0.5);--variant-containedColor:#fff;--variant-containedBg:#d32f2f;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.x3,.x4{--variant-textColor:#6750a4;--variant-outlinedColor:#6750a4;--variant-outlinedBorder:rgba(103,80,164,0.5);--variant-containedColor:#ffffff;--variant-containedBg:#6750a4;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x3{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x4{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x5{--variant-textColor:#b3261e;--variant-outlinedColor:#b3261e;--variant-outlinedBorder:rgba(179,38,30,0.5);--variant-containedColor:#ffffff;--variant-containedBg:#b3261e;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}.x6{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x7,.xv,.x9{display:flex}.x7,.xv{flex-direction:column;padding:16px}.x7{background-color:#fff;color:rgba(0,0,0,0.87)}.xv{background-color:#fef7ff;color:#1d1b20}.x9{flex-direction:row;gap:8px;flex-wrap:wrap;align-items:center}.x8,.xw{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.x8{color:rgba(0,0,0,0.6)}.xw{color:#49454f}.xa,.xc,.xx,.xy{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5}.xa,.xc{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xa{background-color:#1976d2;color:#fff}.xc{background-color:transparent;border:1px solid #bdbdbd}.xx,.xy{color:#1d1b20;background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xx{background-color:#6750a4;color:#ffffff}.xy{background-color:transparent;border:1px solid #bdbdbd}.xb,.xd{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xd{padding-left:11px;padding-right:11px}.xe,.xf,.xz,.xj,.x10,.xl{display:inline-flex}.xe{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.xf,.xz,.xj,.x10{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%}.xf,.xz{position:absolute;top:0;left:0;z-index:1;color:#fff}.xj{color:rgba(0,0,0,0.6)}.x10{color:#49454f}.xl{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xg{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xh{box-shadow:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xi{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:#000;opacity:0.38}.xk{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xm{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;margin-bottom:4px;font-size:0.875rem}.xn,.x12{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em}.xn{color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.x12{color:#1d1b20;box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:4px}.xo{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xp{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xq{float:unset;width:auto;overflow:hidden;padding:0;line-height:11px;max-width:0}.xr{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow:hidden}.xs{padding:16px}.xt,.xu,.x14{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.xt{font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em}.xu,.x14{font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xu{color:rgba(0,0,0,0.6)}.x14{color:#49454f}.x11{color:#49454f;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;margin-bottom:4px;font-size:0.875rem}.x13{background-color:#f7f2fa;color:#1d1b20;border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow:hidden}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-top:12px}.xf.Mui-checked{transform:translateX(20px)}.xf.Mui-checked+.MuiSwitch-track{opacity:0.5}.xf .MuiSwitch-input{left:-100%;width:300%}.xf.Mui-checked{color:#1976d2}.xf.Mui-checked+.MuiSwitch-track{background-color:#1976d2}@media (forced-colors: active){.xi{box-sizing:border-box;border:1px solid ButtonBorder}}.xj.Mui-checked{color:#1976d2}.xo::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xo:invalid{box-shadow:none}.xo::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xo::-webkit-input-placeholder{opacity:0!important}.xo:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xo:-webkit-autofill{border-radius:inherit}.xs:last-child{padding-bottom:24px}.xs:last-child{padding-bottom:16px}.xv>:not(style):not(style){margin:0}.xv>:not(style)~:not(style){margin-top:12px}.xz.Mui-checked{transform:translateX(20px)}.xz.Mui-checked+.MuiSwitch-track{opacity:0.5}.xz .MuiSwitch-input{left:-100%;width:300%}.xz.Mui-checked{color:#6750a4}.xz.Mui-checked+.MuiSwitch-track{background-color:#6750a4}.x10.Mui-checked{color:#6750a4}</style>
```

:::details ColorMapping.tsx（コード、109行）
```tsx:ColorMapping.tsx
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 右は、MD3の基準の配色（ライト）の色を、対応するpaletteのキーに入れただけのテーマ。
// 角・影・文字の形は変えていない
const md3Colors = createTheme({
  palette: {
    primary: { main: '#6750a4', contrastText: '#ffffff' },
    secondary: { main: '#625b71', contrastText: '#ffffff' },
    error: { main: '#b3261e', contrastText: '#ffffff' },
    background: { default: '#fef7ff', paper: '#f7f2fa' },
    text: { primary: '#1d1b20', secondary: '#49454f' },
    divider: '#cac4d0',
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'Default theme', theme: createTheme() },
  { label: 'MD3 baseline colors in palette', theme: md3Colors },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で塗る箱。読んでいる画面がダークでも、中はそのテーマの色になる。
// 入れ子のテーマにはtheme.varsが無いので、無いときはthemeから読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 列の見出しにする等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 幅が足りないときは折り返す横並び。向きと間隔は、使う側でStackのpropsに書く
const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

// 入力欄の上に置くラベル。入力欄との間を4px空け、文字はlabelのレシピと同じ14pxにする
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  marginBottom: theme.spacing(0.5),
  fontSize: theme.typography.pxToRem(14),
}));

// CardContentは最後の子の下の余白だけ24pxなので、ほかの辺と同じ16pxにそろえる
const TaskCardContent = styled(CardContent)(({ theme }) => ({
  '&:last-child': { paddingBottom: theme.spacing(2) },
}));

export default function ColorMapping() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme }, index) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <CodeLabel>{label}</CodeLabel>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained">Save</Button>
              <Button variant="outlined">Cancel</Button>
              <Button color="error">Delete</Button>
            </ControlRow>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Chip label="Open" color="primary" />
              <Chip label="Review" variant="outlined" />
              <Switch defaultChecked slotProps={{ input: { 'aria-label': 'Notify' } }} />
              <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
            </ControlRow>
            {/* 入れ子のテーマには描く側のラベルの設定が届かないので、ラベルを入力欄の上に置く形を画面のコードで組む */}
            <FormControl size="small">
              <FieldLabel htmlFor={`color-mapping-assignee-${index}`}>Assignee</FieldLabel>
              <OutlinedInput id={`color-mapping-assignee-${index}`} defaultValue="Alex" />
            </FormControl>
            <Card>
              <TaskCardContent>
                <Typography variant="subtitle2">Write release notes</Typography>
                <Typography variant="body2" color="textSecondary">
                  Due Friday
                </Typography>
              </TaskCardContent>
            </Card>
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

MD3の役割をテーマに持たせるには、型を足して独自のキーを作ります。v9.6.0の`createPalette`は、`primary`、`secondary`、`error`、`warning`、`info`、`success`の6つだけを`augmentColor()`にかけて`light`、`dark`、`contrastText`を計算します。独自の色（下の`tertiary`）は計算されないので、4つを自分で渡します。

```ts
import { createTheme } from '@mui/material/styles';

// MD3 の色の役割のうち、MUI に入れ物が無いものを型に足す
declare module '@mui/material/styles' {
  interface PaletteColor {
    container?: string;
    onContainer?: string;
  }
  interface SimplePaletteColorOptions {
    container?: string;
    onContainer?: string;
  }
  interface Palette {
    tertiary: PaletteColor;
    surfaceContainer: {
      lowest: string;
      low: string;
      default: string;
      high: string;
      highest: string;
    };
    outline: {
      default: string;
      variant: string;
    };
  }
  interface PaletteOptions {
    tertiary?: SimplePaletteColorOptions;
    surfaceContainer?: Partial<Palette['surfaceContainer']>;
    outline?: Partial<Palette['outline']>;
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    tertiary: true;
  }
}

export const theme = createTheme({
  palette: {
    primary: { main: '#6750a4', contrastText: '#ffffff', container: '#eaddff', onContainer: '#21005d' },
    secondary: { main: '#625b71', contrastText: '#ffffff', container: '#e8def8', onContainer: '#1d192b' },
    // 独自の色は light・dark・contrastText が計算されないので、すべて渡す
    tertiary: { main: '#7d5260', light: '#ffd8e4', dark: '#633b48', contrastText: '#ffffff', container: '#ffd8e4', onContainer: '#31111d' },
    error: { main: '#b3261e', contrastText: '#ffffff', container: '#f9dedc', onContainer: '#410e0b' },
    background: { default: '#fef7ff', paper: '#f3edf7' },
    text: { primary: '#1d1b20', secondary: '#49454f' },
    divider: '#cac4d0',
    surfaceContainer: {
      lowest: '#ffffff',
      low: '#f7f2fa',
      default: '#f3edf7',
      high: '#ece6f0',
      highest: '#e6e0e9',
    },
    outline: { default: '#79747e', variant: '#cac4d0' },
  },
});
```

:::message
`palette`に足すオブジェクトに、文字の値の`main`を持たせると、`color`のpropを持つ部品（Button、Chipなど）がそれを色の1つとして読み、色ごとのスタイルを作ります（`utils/createSimplePaletteValueFilter.js`）。面の色の段のように、部品の`color`に使わない値の入れ物には、`main`という名前のキーを使わないでください。上の例で`surfaceContainer`と`outline`のキーを`default`にしているのはこのためです。
:::

### 面の色と高さ

MD2は、面の高さを影で表し、ダークでは高い面ほど白を重ねて明るくします。MD3は、既定では面の色のトーンの違いで面の区切りを表します。

> By default, Material 3's surfaces use tonal difference to indicate separation.
>
> 既定では、Material 3の面は、トーンの違いで区切りを表します。

出どころ: https://m3.material.io/styles/elevation/applying-elevation （2026年12月10日に確認）

MD3の高さは0から5の6段（0、1、3、6、8、12dp）だけで、面の色の役割（surface container）は高さとは結び付いていないと書かれています。高さを面の色で表す`surface tint`の色は非推奨になりました（https://m3.material.io/styles/elevation/tokens ）。

MUIでは、高さはPaperの`elevation`（0から24）で、影（`shadows`）とダークの重ね色（`overlays`）が同時に決まります。v9.6.0のPaperは、`elevation`に応じて`--Paper-shadow`と`--Paper-overlay`のCSS変数を要素に書き、`box-shadow`と`background-image`で使います（`Paper/Paper.js`）。CSSテーマ変数を使わないダークのテーマでは、重ね色の濃さを`getOverlayAlpha(elevation)`で計算します。

| | MD3 | Material UI v9.6.0 |
| --- | --- | --- |
| 段の数 | 6（0〜5） | 25（`shadows`の0〜24） |
| 面の区切り | 面の色のトーンの違い（surface containerの5段） | 影。ダークでは白の重ね色も |
| ダークで面を明るくする仕組み | surface containerの色そのものが明るい | `background.paper`に白の半透明を重ねる |
| Menu | surface container、高さ2（3dp） | Popoverの`elevation`の既定値8 |
| Dialog | surface container high、高さ3（6dp） | Paperの`elevation`を24にしている |

次の見本は、ダークで、左が既定のテーマ、右がPaperの影と重ね色を消し、`elevation`ごとにMD3のダークのsurface containerの色を当てたテーマです。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="x2">Default dark</code><div class="x3" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12); --Paper-overlay: linear-gradient(rgba(255, 255, 255, 0.051), rgba(255, 255, 255, 0.051));"><p class="x4">elevation=1</p><span class="x5">3 tasks due this week</span></div><div class="x3" style="--Paper-shadow: 0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12); --Paper-overlay: linear-gradient(rgba(255, 255, 255, 0.069), rgba(255, 255, 255, 0.069));"><p class="x4">elevation=2</p><span class="x5">3 tasks due this week</span></div><div class="x3" style="--Paper-shadow: 0px 3px 3px -2px rgba(0,0,0,0.2),0px 3px 4px 0px rgba(0,0,0,0.14),0px 1px 8px 0px rgba(0,0,0,0.12); --Paper-overlay: linear-gradient(rgba(255, 255, 255, 0.082), rgba(255, 255, 255, 0.082));"><p class="x4">elevation=3</p><span class="x5">3 tasks due this week</span></div><div class="x3" style="--Paper-shadow: 0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12); --Paper-overlay: linear-gradient(rgba(255, 255, 255, 0.119), rgba(255, 255, 255, 0.119));"><p class="x4">elevation=8</p><span class="x5">3 tasks due this week</span></div></div><div class="x6"><code class="x7">MD3 surface containers</code><div class="x8" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12); --Paper-overlay: linear-gradient(rgba(255, 255, 255, 0.051), rgba(255, 255, 255, 0.051));"><p class="x4">elevation=1</p><span class="x9">3 tasks due this week</span></div><div class="xa" style="--Paper-shadow: 0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12); --Paper-overlay: linear-gradient(rgba(255, 255, 255, 0.069), rgba(255, 255, 255, 0.069));"><p class="x4">elevation=2</p><span class="x9">3 tasks due this week</span></div><div class="xb" style="--Paper-shadow: 0px 3px 3px -2px rgba(0,0,0,0.2),0px 3px 4px 0px rgba(0,0,0,0.14),0px 1px 8px 0px rgba(0,0,0,0.12); --Paper-overlay: linear-gradient(rgba(255, 255, 255, 0.082), rgba(255, 255, 255, 0.082));"><p class="x4">elevation=3</p><span class="x9">3 tasks due this week</span></div><div class="xc" style="--Paper-shadow: 0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12); --Paper-overlay: linear-gradient(rgba(255, 255, 255, 0.119), rgba(255, 255, 255, 0.119));"><p class="x4">elevation=8</p><span class="x9">3 tasks due this week</span></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x1,.x6{display:flex;flex-direction:column;padding:16px}.x1{background-color:#121212;color:#fff}.x6{background-color:#141218;color:#e6e0e9}.x2,.x7{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.x2{color:rgba(255,255,255,0.7)}.x7{color:#cac4d0}.x3{background-color:#121212;color:#fff;border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);padding:12px}.x4,.x5,.x9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x4{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x5,.x9{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.x5{color:rgba(255,255,255,0.7)}.x9{color:#cac4d0}.x8,.xa,.xb,.xc{background-color:#211f26;color:#e6e0e9;border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);background-image:none;box-shadow:none}.x8{background-color:#1d1b20;padding:12px}.xa{background-color:#211f26;padding:12px}.xb{background-color:#2b2930;padding:12px}.xc{background-color:#36343b;padding:12px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:16px}.x6>:not(style):not(style){margin:0}.x6>:not(style)~:not(style){margin-top:16px}</style>
```

:::details SurfacesDark.tsx（コード、91行）
```tsx:SurfacesDark.tsx
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 左: 既定のダーク。elevation の段に応じて影と白の重ね色（overlays）が付く
const defaultDark = createTheme({ palette: { mode: 'dark' } });

// 右: MD3 の基準の配色（ダーク）の面の色を、Paper の elevation ごとに当てたテーマ。
// 重ね色を消し、影も消して、面の色の違いだけで高さを表す
const md3Dark = createTheme({
  palette: {
    mode: 'dark',
    background: { default: '#141218', paper: '#211f26' },
    text: { primary: '#e6e0e9', secondary: '#cac4d0' },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          boxShadow: 'none',
          variants: [
            { props: { elevation: 1 }, style: { backgroundColor: '#1d1b20' } },
            { props: { elevation: 2 }, style: { backgroundColor: '#211f26' } },
            { props: { elevation: 3 }, style: { backgroundColor: '#2b2930' } },
            { props: { elevation: 8 }, style: { backgroundColor: '#36343b' } },
          ],
        },
      },
    },
  },
});

const LEVELS = [1, 2, 3, 8];

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'Default dark', theme: defaultDark },
  { label: 'MD3 surface containers', theme: md3Dark },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で塗る箱。読んでいる画面がライトでも、中はそのテーマのダークの色になる。
// 入れ子のテーマにはtheme.varsが無いので、無いときはthemeから読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 列の見出しにする等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// elevationの段ごとの面。段はPaperのpropsで渡す
const LevelCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.5),
}));

export default function SurfacesDark() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <CodeLabel>{label}</CodeLabel>
            {LEVELS.map((level) => (
              <LevelCard key={level} elevation={level}>
                <Typography variant="body2">elevation={level}</Typography>
                <Typography variant="caption" color="textSecondary">
                  3 tasks due this week
                </Typography>
              </LevelCard>
            ))}
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

```ts
import { createTheme } from '@mui/material/styles';

export const surfaceTheme = createTheme({
  palette: {
    mode: 'dark',
    background: { default: '#141218', paper: '#211f26' },
    text: { primary: '#e6e0e9', secondary: '#cac4d0' },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          boxShadow: 'none',
          variants: [
            { props: { elevation: 1 }, style: { backgroundColor: '#1d1b20' } },
            { props: { elevation: 2 }, style: { backgroundColor: '#211f26' } },
            { props: { elevation: 3 }, style: { backgroundColor: '#2b2930' } },
            { props: { elevation: 8 }, style: { backgroundColor: '#36343b' } },
          ],
        },
      },
    },
  },
});
```

この書き方で起きることは次のとおりです。

- `elevation`の段ごとに色を当てるので、使っている段（Paperの既定の1、AppBarの4、Menuの8、Drawerの16、Dialogの24など）をすべて並べる必要がある。並べ忘れた段は`background.paper`の色になる
- 影をすべて消すと、ライトでMenuやDialogが地と区切れなくなることがある。MD3もFAB、Menu、Dialogには高さを付けている（上の表）。影を消すのはダークだけにするか、`shadows`を少ない段の値に作り直す（「テーマのキー：shadows」）
- MUI Xの部品など、Paperを通らずに`background.paper`を直接読む部品は、この上書きの影響を受けない

### 形（角の丸み）

MD3は、角の丸みを10段の目盛りで決め、部品ごとにどの段を使うかを決めます。MD2は、部品の大きさで3段に分けていました（https://m3.material.io/styles/shape/corner-radius-scale ）。

| MD3の段 | 値 |
| --- | --- |
| None | 0dp |
| Extra small | 4dp |
| Small | 8dp |
| Medium | 12dp |
| Large | 16dp |
| Large increased | 20dp |
| Extra large | 28dp |
| Extra large increased | 32dp |
| Extra extra large | 48dp |
| Full | 完全な丸 |

MUIの角は、`shape.borderRadius`（既定値は4）の1つの値を、ButtonもTextFieldもPaperも同じように読みます（どの部品が読むかは「テーマのキー：shape」）。部品ごとのMD3の段と、v9.6.0の角は次のとおりです。MD3の段はMaterial Webのトークンの値です。

| 部品 | MD3 | Material UI v9.6.0 |
| --- | --- | --- |
| Button | Full | `shape.borderRadius`（4px） |
| FAB | Large（16dp） | 丸（`50%`）。`variant="extended"`は高さの半分 |
| Chip（filter chip） | Small（8dp） | 16px（`32 / 2`の固定の値） |
| TextField（outlined） | Extra small（4dp） | `shape.borderRadius`（4px） |
| Menu | Extra small（4dp） | `shape.borderRadius`（4px） |
| Dialog | Extra large（28dp） | `shape.borderRadius`（4px） |

TextFieldとMenuは、MD3でも4dpで、MUIの既定と同じです。MD3に寄せるために`shape.borderRadius`を大きくすると、MD3で4dpの部品まで丸くなります。
