---
title: "MUIリセット：既定の見た目のどこを直すか（1/2）"
---

この章と続く5章では、MUIの既定の見た目を、業務システムや管理画面に向くフラットでコンパクトな見た目に、テーマだけで直す手順を説明します。そのあとの「MUIリセット：新しいプロジェクトで通してやってみる」の章は、同じ手順を新しいプロジェクトで手を動かして確かめるチュートリアルです。この章を読むと、既定の見た目のどこが何pxなのか、直すと何を得て何を失うのか、どの順に直すと確かめやすいか、テーマで直せることと直せないことの区別が分かります。値はMaterial UI v9.6.0のものです。

## MUIリセットとは

CSSリセットは、ブラウザーが要素に付ける既定のスタイル（余白や文字の大きさ）を消して、そろった出発点を作るCSSです。この本でMUIリセットと呼ぶのは、同じことをMUIの部品に対して行うテーマの設定です。

MUIの部品の既定の見た目は、Material Design 2をもとにしています。影で面の高さを表し、操作の部品は指で押せる大きさを取り、ボタンの文字は大文字で、入力欄のラベルは枠の中から浮き上がり、押した場所から波紋（リップル）が広がります。1画面にたくさんの行と入力欄を並べる業務の画面では、この大きさと動きが、入る情報の量と見た目の落ち着きに響きます。

MUIリセットでは、画面のコード（各部品のJSX）を書き換えず、`createTheme()`に渡す設定だけで全体を変えます。部品の既定のprops（`defaultProps`）とスタイルの上書き（`styleOverrides`）、テーマのキー（`shadows`、`typography`、`transitions`など）を使います。

## なぜMUIリセットをするか

行と入力欄の多い画面では、既定の値のうち次の3つが合わないことがあります。

- 1画面に入る数。既定のTableの行は53px、TextFieldは56pxです。行を33px、入力欄を40pxにすると、同じ高さに入る行は約1.6倍になります
- 入力欄のラベルの位置。既定では、空の欄のラベルは枠の中に16pxで、値の入った欄のラベルは枠の線の上に12pxで出ます。入力の途中の画面では、欄ごとにラベルの位置と大きさが違います
- 影と動き。操作のたびに、リップル（550ms）と開閉の動き（225〜300ms）が入ります

これを画面ごとのpropsや`sx`で直すと、同じ指定が画面の数だけ増え、直していない画面だけ見た目が違うことになります。MUIリセットはテーマの1か所で直すので、画面のコードは変わりません。設定を外せば元の見た目に戻ります。

## 得るものと失うもの

MUIリセットは、既定の見た目が持っている性質の一部を手放して、別の性質を得る変更です。入れる前に両方を確かめてください。

全体で得るものは次の3つです。

- 1画面に入る行と入力欄が増える
- 入力欄のラベルが、空のときも値が入ったときも、同じ位置と大きさになる
- 見た目の指定がテーマの1か所に集まり、画面のコードに`size="small"`や影の指定を書かなくて済む

全体で失うものは次の3つです。

- Material Design 2の見た目。MUIの公式ドキュメントのデモや、既定のテーマで作ったほかの画面とは違う見た目になる
- 指で押しやすい大きさ。小さくした部品の高さは24〜40pxで、タッチで使う画面には小さい
- 既定のままなら要らなかった確かめ。テーマは自分たちで持つ設定になるので、MUIのバージョンを上げるときに、上書きした部品の見た目を確かめる

直すことごとの得るものと失うものは次のとおりです。先頭の語は、道具`mui-migrate modernize`のレシピの名前です。どれも単独で入れたり外したりできます。

| 直すこと | 得るもの | 失うもの |
| --- | --- | --- |
| `flat`：影を輪郭に替える | 面の境目が1pxの輪郭で見える。ダークでPaperの地が`background.paper`の色のままになる | 影の濃さで面の高さを見分けること。ダークで段ごとに地が明るくなること。Buttonの影の変化。Cardの`raised`は効かなくなる |
| `corners`：角をそろえる | Chipの角が`shape.borderRadius`に従い、Buttonや入力欄とそろう | Chipの丸い形。形でButtonと見分けていた画面では、色や枠で見分ける |
| `compact`：大きさを詰める | 行と欄が小さくなる（Tableの行は53pxから33px、TextFieldは56pxから40px） | 指で押しやすい大きさ。Button、MenuItem、Listの文字が1〜2px小さくなる |
| `label`：ラベルを枠の外の上に置く | ラベルが動かず、いつも14pxで読める。placeholderがいつも見える | 入力欄1つにつき高さ25px。`filled`と`standard`のvariant。Material Designの入力欄の見た目 |
| `ripple`：リップルを止める | 押すたびの波紋が無くなる。キーボードのフォーカスが輪郭で見える | 押した場所と、押せたことを示す動き |
| `motion`：動きを短くする | 開閉の待ち時間が短くなる（Dialogが開く動きは225msから150ms）。OSで動きを減らす設定にしている人には、動きを止める | 動きが見える時間。SnackbarとDrawerの出入りも短くなる |
| `text`：文字を読みやすくする | ボタンの文字が、書いたとおりの大文字と小文字で出る。Tooltipの文字が12pxになる | 大文字のボタンの見た目。ボタンとタブの幅が変わる |
| `spacing`：余白の偏りを直す | CardContentの最後の要素の下の余白が、ほかの辺と同じ16pxになる | Cardの高さが8px減る。24pxを前提にした配置は直す |

それぞれの章に、くわしい得るものと失うものを書いています。

### 入力欄のラベルは枠の外の上に置く

この本では、入力欄のラベルを、枠の中から浮き上がらせず、枠の外の上に置く形にそろえます。ラベルは入力欄から独立した、ふつうのフォームのラベルです。この本の見本も、既定の見た目を説明する箇所（「Default」と書いた側）を除いて、この形で描いています。理由と設定は「MUIリセット：入力欄のラベルを枠の外に置く」の章にあります。

## 既定の見た目の特徴

次の見本は、既定のテーマのまま描いた部品です。入力欄のラベルも、直す前の既定の形です。見出しの数値は、幅600px以上の画面で、Chromiumで測った高さです。

```html-embed
<div class="mui-demo"><div class="x3"><h6 class="x4">Default theme (before the reset)</h6><div><code class="x5">Paper: shadows[1]</code><div class="x6" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);">3 tasks due today</div></div><div><code class="x5">AppBar: shadows[4], 64px</code><header class="x0" style="--Paper-shadow: 0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);"><div class="x7">Tasks</div></header></div><div><code class="x5">Button: 36.5px, uppercase</code><div class="x8"><span class="x1" role="button" style="text-align: center;">Add task</span><span class="x2" role="button" style="text-align: center;">Cancel</span></div></div><div><code class="x5">TextField: 56px, label inside</code><div class="x9"><label class="xa" data-shrink="false" for="_r_4_" id="_r_4_-label">Assignee</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_4_" class="xc" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Assignee</span></legend></fieldset></div></div></div><div><code class="x5">TextField: label up, 12px</code><div class="x9"><label class="xf" data-shrink="true" for="_r_5_" id="_r_5_-label">Assignee</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_5_" class="xc" style="overflow: hidden; white-space: nowrap;">Alex</span><fieldset aria-hidden="true" class="xd"><legend class="xg"><span>Assignee</span></legend></fieldset></div></div></div><div><code class="x5">Chip: 32px, radius 16px / Checkbox: 42px</code><div class="xh"><div class="xi"><span class="xj">Open</span></div><div class="xk"><span class="xj">Done</span></div><span class="Mui-checked xl"><input data-indeterminate="false" aria-label="Done" class="xm" type="checkbox" checked="" style=""><svg class="xn" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.11 0 2-.9 2-2V5c0-1.1-.89-2-2-2zm-9 14l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg></span></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--AppBar-background:#1976d2;--AppBar-color:#fff;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.x1,.x2{--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x1{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x2{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x3{width:100%;display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:24px;padding:16px;color:rgba(0,0,0,0.87);background-color:#fff}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em;grid-column:1/-1}.x5{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;display:block;margin-bottom:8px;color:rgba(0,0,0,0.6)}.x6{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);padding:16px}.x7{position:relative;display:flex;align-items:center;padding-left:16px;padding-right:16px;min-height:56px}.x8,.xh{display:flex;flex-direction:row}.xh{align-items:center}.x9,.xl{display:inline-flex}.x9{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.xl{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:rgba(0,0,0,0.6)}.xa,.xf{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.xa{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.xf{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75)}.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:4px}.xc{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.xd{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xe,.xg{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xg{max-width:100%}.xi,.xk{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xk{background-color:#2e7d32;color:#fff}.xj{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xm{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xn{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (min-width:600px){.x7{padding-left:24px;padding-right:24px}}@media (min-width:0px){@media (orientation: landscape){.x7{min-height:48px}}}@media (min-width:600px){.x7{min-height:64px}}.x8>:not(style):not(style){margin:0}.x8>:not(style)~:not(style){margin-left:8px}.xc::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xc:invalid{box-shadow:none}.xc::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xc::-webkit-input-placeholder{opacity:0!important}.xc:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xc:-webkit-autofill{border-radius:inherit}.xe>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xg>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xh>:not(style):not(style){margin:0}.xh>:not(style)~:not(style){margin-left:8px}.xl.Mui-checked{color:#1976d2}</style>
```

:::details Traits.tsx（コード、83行）
```tsx:Traits.tsx
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

// 既定のテーマ（Material UI v9.6.0）のまま描く。数値は幅600px以上の画面で測った高さ
const theme = createTheme();

// 既定のテーマで描く面。部品を、入るだけの列に並べる
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
  gap: theme.spacing(3),
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 部品の名前と、既定の値
const TraitName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

function Item({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <TraitName>{label}</TraitName>
      {children}
    </div>
  );
}

export default function Traits() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Typography variant="subtitle2" sx={{ gridColumn: '1 / -1' }}>
          Default theme (before the reset)
        </Typography>
        <Item label="Paper: shadows[1]">
          <Paper sx={{ p: 2 }}>3 tasks due today</Paper>
        </Item>
        <Item label="AppBar: shadows[4], 64px">
          <AppBar position="static">
            <Toolbar>Tasks</Toolbar>
          </AppBar>
        </Item>
        <Item label="Button: 36.5px, uppercase">
          <Stack direction="row" spacing={1}>
            <Button variant="contained">Add task</Button>
            <Button variant="outlined">Cancel</Button>
          </Stack>
        </Item>
        <Item label="TextField: 56px, label inside">
          <TextField label="Assignee" fullWidth />
        </Item>
        <Item label="TextField: label up, 12px">
          <TextField label="Assignee" defaultValue="Alex" fullWidth />
        </Item>
        {/* 見本の高さを500px以下に収めるため、小さい部品2つを1つの枠に並べる */}
        <Item label="Chip: 32px, radius 16px / Checkbox: 42px">
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Chip label="Open" />
            <Chip label="Done" color="success" />
            <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
          </Stack>
        </Item>
      </Surface>
    </ThemeProvider>
  );
}
```
:::

部品ごとの既定値を、MUIのソースと既定のテーマの値で確かめてまとめました。高さは、文字の大きさに行の高さを掛けたものに、上下のpaddingと枠を足した値です。

### 影と輪郭

| 部品 | 既定値 |
| --- | --- |
| Paper、Card | `shadows[1]`。Paperの`elevation`の既定値が`1` |
| AppBar | `shadows[4]` |
| Menu、Popover、Selectの一覧 | `shadows[8]` |
| Dialog | `shadows[24]` |
| Button（`variant="contained"`） | `shadows[2]`。ポインターを乗せると4、押すと8、キーボードのフォーカスで6 |
| ダークのPaper | `elevation`の段に応じて、白の半透明の色（`overlays`）が地に重なる |

影の値は3つの影を重ねたもので、1つめの濃さは`0.2`です。くわしくは「テーマのキー：shadows」の章にあります。

### 角

`shape.borderRadius`の既定値は`4`（4px）です。Button、TextField、Paperの角はこの値で決まります。Chipの角は`32 / 2`（16px）、PaginationItemの角は高さの半分、IconButtonとFabは円で、どれも`shape.borderRadius`を読みません。

### 大きさ

| 部品 | 既定（medium） | `size="small"`など |
| --- | --- | --- |
| Button（contained） | 高さ36.5px、padding `6px 16px`、文字14px | 30.75px、`4px 10px`、文字13px |
| IconButton | 40px | 34px |
| TextField（outlined）、Select、Autocomplete | 56px | 40px |
| Chip | 32px | 24px |
| Checkbox、Radio | 42px（アイコン24px） | 38px（アイコン20px） |
| Switch | 58×38px | 40×24px |
| ToggleButton | 48.5px | 38.75px |
| Table（本文の行） | 53px（paddingは16px） | 33px（`6px 16px`） |
| ListItemButton（1行） | 48px | `dense`で36px |
| Toolbar | 64px（幅600px未満は56px） | `variant="dense"`で48px |

それぞれの部品のくわしい値と変え方は「MUIリセット：大きさを詰める」の章にあります。

### 入力欄のラベル

`variant="outlined"`のTextFieldでは、空でフォーカスが無いとき、ラベルは`translate(14px, 16px) scale(1)`の位置（枠の中）にあります。フォーカスしたときと値が入っているときは`translate(14px, -9px) scale(0.75)`に動き、枠の線に切れ目（notch）が開きます。動きの長さは`transitions.duration.shorter`（200ms）です。ラベルの文字は、枠の中では16px、動いた後は12px（16pxの0.75倍）です。

この本では、この動くラベルを使いません。「MUIリセット：入力欄のラベルを枠の外に置く」の章で、ラベルを枠の外の上に置く設定に替えます。

### リップルと動き

ButtonBaseを使う部品（Button、IconButton、Checkbox、Tab、MenuItemなど）は、押すとリップルが広がります。リップルの長さは`TouchRipple`の中の定数で550msです。キーボードでフォーカスしたときも、リップルが脈打つ形でフォーカスを表します。開閉の動きは`transitions.duration`で決まり、`standard`が300ms、Dialogが開くときの`enteringScreen`が225msです。

### 文字

| 場所 | 既定値 |
| --- | --- |
| `typography.fontSize` | `14` |
| `typography.button` | 14px、`fontWeight: 500`、`letterSpacing: 0.02857em`、`textTransform: 'uppercase'` |
| Tooltip | 11px（`pxToRem(11)`）。タッチで開いたときは14px |

## 直す順

次の順に直します。

1. 影と輪郭（「MUIリセット：影を輪郭に替え、角をそろえる」）
2. 角（同じ章）
3. 大きさ（「MUIリセット：大きさを詰める」）
4. 入力欄のラベル（「MUIリセット：入力欄のラベルを枠の外に置く」）
5. リップルと動き（「MUIリセット：リップル・動き・文字」）
6. 文字（同じ章）

この順にする理由は次のとおりです。

- 影と角は、部品の大きさをほとんど変えません（Cardの高さが枠線のぶん2px、AppBarの高さが下の線のぶん1px増えます）。画面の配置が崩れにくいので、最初に入れても確かめることが少なく済みます
- 大きさとラベルは、部品の高さと配置を変えます。画面ごとに、はみ出しや揃いを確かめる必要があります。ラベルの直し方はTextFieldの高さに関わるので、大きさを決めた後に入れます
- リップルを止めると、キーボードのフォーカスの表示が無くなる部品があります。代わりの表示を入れて、キーボードで画面を確かめます。寸法は変わりません
- 文字の大文字をやめると、ボタンとタブの幅が少し変わります。ほかの設定と関係しないので、最後に入れても後戻りがありません

次の見本は、同じ画面に1段ずつ足したものです。入力欄のラベルは、3段めまでは既定のまま枠の中にあり、4段めで枠の外の上に出ます。最後の段では、Saveのボタンにキーボードでフォーカスした状態を描いています。

```html-embed
<div class="mui-demo"><div class="x4"><div class="x5"><code class="x6">0. Default</code><div class="x7" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><div class="x8"><div class="x9"><label class="xa" data-shrink="false" for="_r_2_" id="_r_2_-label">Assignee</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_2_" class="xc" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Assignee</span></legend></fieldset></div></div><div class="xf"><div class="xg"><span class="xh">Open</span></div><span class="x0" role="button" style="text-align: center;">Save</span></div></div></div></div><div class="x5"><code class="x6">1. + flat</code><div class="xi" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 2px 4px rgba(0, 0, 0, 0.044);"><div class="x8"><div class="x9"><label class="xa" data-shrink="false" for="_r_5_" id="_r_5_-label">Assignee</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_5_" class="xc" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Assignee</span></legend></fieldset></div></div><div class="xf"><div class="xg"><span class="xh">Open</span></div><span class="x1" role="button" style="text-align: center;">Save</span></div></div></div></div><div class="x5"><code class="x6">2. + corners</code><div class="xi" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 2px 4px rgba(0, 0, 0, 0.044);"><div class="x8"><div class="x9"><label class="xa" data-shrink="false" for="_r_8_" id="_r_8_-label">Assignee</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_8_" class="xc" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Assignee</span></legend></fieldset></div></div><div class="xf"><div class="xj"><span class="xh">Open</span></div><span class="x1" role="button" style="text-align: center;">Save</span></div></div></div></div><div class="x5"><code class="x6">3. + compact</code><div class="xi" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 2px 4px rgba(0, 0, 0, 0.044);"><div class="x8"><div class="x9"><label class="xk" data-shrink="false" for="_r_b_" id="_r_b_-label">Assignee</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_b_" class="xl" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Assignee</span></legend></fieldset></div></div><div class="xf"><div class="xm"><span class="xn">Open</span></div><span class="x2" role="button" style="text-align: center;">Save</span></div></div></div></div><div class="x5"><code class="x6">4. + label</code><div class="xi" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 2px 4px rgba(0, 0, 0, 0.044);"><div class="x8"><div class="x9"><label class="xo" data-shrink="true" for="_r_e_" id="_r_e_-label">Assignee</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_e_" class="xl" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Assignee</span></legend></fieldset></div></div><div class="xf"><div class="xm"><span class="xn">Open</span></div><span class="x2" role="button" style="text-align: center;">Save</span></div></div></div></div><div class="x5"><code class="x6">5. + ripple, text</code><div class="xi" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 2px 4px rgba(0, 0, 0, 0.044);"><div class="x8"><div class="x9"><label class="xo" data-shrink="true" for="_r_h_" id="_r_h_-label">Assignee</label><div class="MuiInputBase-formControl xb"><span aria-invalid="false" id="_r_h_" class="xl" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="xd"><legend class="xe"><span>Assignee</span></legend></fieldset></div></div><div class="xf"><div class="xm"><span class="xn">Open</span></div><span class="Mui-focusVisible x3" role="button" style="text-align: center;">Save</span></div></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1,.x2,.x3{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x0,.x1{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg)}.x0{box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{box-shadow:none}.x2,.x3{line-height:1.75}.x2{letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);padding:4px 10px;font-size:0.8125rem;box-shadow:none}.x3{letter-spacing:0px;text-transform:none;min-width:64px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);padding:4px 10px;font-size:0.8125rem;box-shadow:none}.mui-demo{justify-content:center;padding:24px;display:flex}.x4{width:100%;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--mui-spacing)}.x8,.x5,.xf{display:flex}.x8,.x5{flex-direction:column}.x5{min-width:0;padding:12px;color:rgba(0,0,0,0.87);background-color:#fff}.xf{flex-direction:row;align-items:center}.x6{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:rgba(0,0,0,0.6)}.x7,.xi{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay)}.x7{padding:12px}.xi{background-image:none;padding:12px}.x9{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.xa,.xk,.xo{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.xa{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.xk,.xo{transform:translate(0,17px) scale(1)}.xk{z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1)}.xo{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:4px}.xc,.xl{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.xc{padding:16.5px 14px}.xl{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xd{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xe{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xg,.xj,.xm{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box}.xj{border-radius:4px}.xm{height:24px;border-radius:4px}.xh,.xn{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.xn{padding-left:8px;padding-right:8px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5>:not(style):not(style){margin:0}.x5>:not(style)~:not(style){margin-top:8px}.x8>:not(style):not(style){margin:0}.x8>:not(style)~:not(style){margin-top:12px}.xc::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xc:invalid{box-shadow:none}.xc::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xc::-webkit-input-placeholder{opacity:0!important}.xc:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xc:-webkit-autofill{border-radius:inherit}.xe>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xf>:not(style):not(style){margin:0}.xf>:not(style)~:not(style){margin-left:8px}.x0.Mui-focusVisible{box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}.x1.Mui-focusVisible{box-shadow:0 0 0 1px rgba(128,128,128,0.2),0 5px 12px rgba(0,0,0,0.064)}.x1.Mui-focusVisible{box-shadow:none}.xl::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xl:invalid{box-shadow:none}.xl::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xl::-webkit-input-placeholder{opacity:0!important}.xl:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xl:-webkit-autofill{border-radius:inherit}.x2.Mui-focusVisible{box-shadow:0 0 0 1px rgba(128,128,128,0.2),0 5px 12px rgba(0,0,0,0.064)}.x2.Mui-focusVisible{box-shadow:none}.x3.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:var(--_focusVisible-shadow,0 0)}.x3.Mui-focusVisible{outline-style:solid;outline-color:#1976d2;outline-width:2px;outline-offset:2px;box-shadow:0 0 0 1px rgba(128,128,128,0.2),0 5px 12px rgba(0,0,0,0.064),var(--_focusVisible-shadow,0 0)}.x3.Mui-focusVisible{box-shadow:var(--_focusVisible-shadow,0 0)}</style>
```

:::details Steps.tsx（コード、133行）
```tsx:Steps.tsx
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Shadows, ThemeOptions } from '@mui/material/styles';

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

// 直す順に1段ずつ足す。それぞれ`mui-migrate modernize`のレシピの一部。
// 入力欄のラベルは、3段めまでは既定（枠の中）のままで、4段めのlabelで枠の外の上に出る
const flat: ThemeOptions = {
  shadows: softShadows(),
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
};
const corners: ThemeOptions = {
  components: {
    MuiChip: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
  },
};
const compact: ThemeOptions = {
  components: {
    MuiButton: { defaultProps: { size: 'small' } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiChip: { defaultProps: { size: 'small' } },
  },
};
const label: ThemeOptions = {
  components: {
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: ({ theme }) => ({
          position: 'relative',
          transform: 'none',
          maxWidth: '100%',
          marginBottom: 4,
          pointerEvents: 'auto',
          fontSize: theme.typography.pxToRem(14),
          lineHeight: 1.5,
        }),
      },
    },
    MuiOutlinedInput: { defaultProps: { notched: false } },
    MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
  },
};
const rippleAndText: ThemeOptions = {
  focusVisible: true,
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
};

const STEPS: { title: string; options: ThemeOptions[] }[] = [
  { title: '0. Default', options: [] },
  { title: '1. + flat', options: [flat] },
  { title: '2. + corners', options: [flat, corners] },
  { title: '3. + compact', options: [flat, corners, compact] },
  { title: '4. + label', options: [flat, corners, compact, label] },
  { title: '5. + ripple, text', options: [flat, corners, compact, label, rippleAndText] },
];

// 段を3列に並べる
const StepGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: theme.spacing(1),
}));

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  minWidth: 0,
  padding: theme.spacing(1.5),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 段の名前
const StepName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 入力欄とボタンを載せるPaper
const Panel = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.5),
}));

// Chipとボタンを、上下の中央をそろえて並べる
const Actions = styled(Stack)({
  alignItems: 'center',
});

export default function Steps() {
  return (
    <StepGrid>
      {STEPS.map(({ title, options }, index) => (
        <ThemeProvider key={title} theme={createTheme({}, ...options)}>
          <Surface spacing={1}>
            <StepName>{title}</StepName>
            <Panel>
              <Stack spacing={1.5}>
                <TextField label="Assignee" fullWidth />
                <Actions direction="row" spacing={1}>
                  <Chip label="Open" />
                  {/* 最後の段では、キーボードでフォーカスしたときの輪郭を最初から描く */}
                  <Button variant="contained" className={index === STEPS.length - 1 ? 'Mui-focusVisible' : undefined}>
                    Save
                  </Button>
                </Actions>
              </Stack>
            </Panel>
          </Surface>
        </ThemeProvider>
      ))}
    </StepGrid>
  );
}
```
:::
