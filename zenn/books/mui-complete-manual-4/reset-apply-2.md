---
title: "MUIリセット：1つのテーマにまとめて、段階的に入れる（2/2）道具で作る：mui-migrate modernize"
---

## 道具で作る：mui-migrate modernize

### 使い方

:::message
道具mui-migrateのリポジトリは、この章を書いた時点（2026年12月）ではまだ公開していません。公開するまでは、この章の「テーマの全体」のファイルを写して使ってください。道具が作るファイルと同じ値です。
:::

道具`mui-migrate modernize`は、この章の`resetOptions`と同じ形のファイルを作ります。テーマを使うプロジェクトのルート（`@mui/material`が入っている場所）で実行します。

```bash
# レシピの一覧を表示する
node <mui-migrateの場所>/cli/mui-migrate.mjs modernize --list

# ファイルの中身を表示する（書き込まない）
node <mui-migrateの場所>/cli/mui-migrate.mjs modernize

# ファイルに書く。あるときは --force を付けると上書きする
node <mui-migrateの場所>/cli/mui-migrate.mjs modernize --out src/theme/modern.ts
```

書いたファイルは、`modernThemeOptions`（`ThemeOptions`）と、`createModernTheme(base)`の関数をexportします。`createModernTheme`は、上の`createResetTheme`と同じ形で、`base`の上に`modernThemeOptions`を重ねたテーマを返します。

```ts
import { createModernTheme } from './theme/modern';

const theme = createModernTheme({ palette: { primary: { main: '#00695c' } } });
```

### レシピ

`--list`で表示されるレシピと、この本の章の対応は次のとおりです。

| レシピ | 中身 | 章 |
| --- | --- | --- |
| `flat` | 影を輪郭に替える | 「MUIリセット：影を輪郭に替え、角をそろえる」 |
| `ripple` | リップルを止め、フォーカスの輪郭を出す | 「MUIリセット：リップル・動き・文字」 |
| `compact` | 大きさを1段階小さくする | 「MUIリセット：大きさを詰める」 |
| `corners` | 角の丸みをそろえる | 「MUIリセット：影を輪郭に替え、角をそろえる」 |
| `text` | ボタンの大文字とツールチップの文字を直す | 「MUIリセット：リップル・動き・文字」 |
| `spacing` | Cardの最後の要素の下の余白を直す | この章 |
| `label` | 入力欄のラベルを枠の外の上に置く | 「MUIリセット：入力欄のラベルを枠の外に置く」 |
| `motion` | 動きを短くする | 「MUIリセット：リップル・動き・文字」 |

### オプション

| オプション | 中身 |
| --- | --- |
| `--recipes flat,compact` | 入れるレシピをコンマで区切って選ぶ。付けなければ全部。1つずつ入れるときは、ここで足していく |
| `--density props` または `enhance` | `compact`のやり方。`props`（既定）は`defaultProps`で`small`にする。`enhance`は`unstable_enhanceDensity`で包む（v9.6以降。それより前のバージョンが入っていると止まる） |
| `--touch-target 32` | `enhance`のときの`touchTarget` |
| `--radius 6` | `shape.borderRadius`。付けなければテーマの値のまま |
| `--focus-ring theme` または `css` | フォーカスの輪郭の書き方。`theme`はテーマの`focusVisible`、`css`は`.Mui-focusVisible`に`outline`を書く。付けなければ、入っている`@mui/material`がv9.4以降なら`theme`、それより前か、見つからなければ`css` |

`motion`のレシピの`motion.reducedMotion`はv9.1からのキーです。道具は、入っている`@mui/material`がv9.1以降のときだけこのキーを書きます。それより前か、見つからないときは、動きの長さだけを書きます。

1つずつ入れるときは、たとえば次のように、`--recipes`に足しながら実行し直して、`--force`で上書きします。

```bash
node <mui-migrateの場所>/cli/mui-migrate.mjs modernize --recipes flat --out src/theme/modern.ts
node <mui-migrateの場所>/cli/mui-migrate.mjs modernize --recipes flat,corners --out src/theme/modern.ts --force
node <mui-migrateの場所>/cli/mui-migrate.mjs modernize --recipes flat,corners,compact --out src/theme/modern.ts --force
```

## 直せないものが残ったとき

テーマで直せないもの（画面のコードに書いた値、MUIの部品でない要素、固定の寸法）は、次の見本のように残ります。左はテーマだけに任せたもの、右は画面のコードに値を書いたものです。

- Buttonは、書いた`size="medium"`と`disableElevation={false}`のとおり、高さが36.5pxになり、`shadows`の2段の影が付く
- TextFieldは、書いた`variant="filled"`と`size="medium"`のまま残る。ラベルは枠の外の上に出るが、`filled`の入力欄の中にラベルのぶんの余白が残る
- Paperの`elevation={3}`は新しい`shadows`の3段を読むので、輪郭の影になる。右下は直す前の書き方の例で、`sx`に文字で書いた影は、テーマの`shadows`を変えても変わらない

```html-embed
<div class="mui-demo"><div class="x2"><h6 class="x3">Theme only</h6><h6 class="x3">Value written in JSX</h6><div class="x4"><code class="x5">&lt;Button variant="contained"&gt;</code><span class="x0" role="button" style="text-align: center;">Save</span></div><div class="x4"><code class="x5">size="medium" disableElevation={false}</code><span class="x1" role="button" style="text-align: center;">Save</span></div><div class="x4"><code class="x5">&lt;TextField&gt;</code><div class="x6"><label class="x7" data-shrink="true" for="_r_4_" id="_r_4_-label">Title</label><div class="MuiInputBase-formControl x8"><span aria-invalid="false" id="_r_4_" class="x9" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Write report</span><fieldset aria-hidden="true" class="xa"><legend class="xb"><span>Title</span></legend></fieldset></div></div></div><div class="x4"><code class="x5">variant="filled" size="medium"</code><div class="x6"><label class="xc" data-shrink="true" for="_r_5_" id="_r_5_-label">Title</label><div class="MuiInputBase-formControl xd"><span aria-invalid="false" id="_r_5_" class="xe" style="overflow: hidden; white-space: nowrap; width: 166px; max-width: 100%;">Write report</span></div></div></div><div class="x4"><code class="x5">&lt;Paper elevation={3}&gt;</code><div class="xf" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 3px 7px rgba(0, 0, 0, 0.052);">shadows[3] of the theme</div></div><div class="x4"><code class="x5">sx={{ boxShadow: '0 4px 12px …' }}</code><div class="xg" style="--Paper-shadow: 0 0 0 1px rgba(128, 128, 128, 0.2), 0 3px 7px rgba(0, 0, 0, 0.052);">Before fixing: raw boxShadow in sx</div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-transform:none;letter-spacing:0px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x0{line-height:1.75;min-width:64px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);padding:4px 10px;font-size:0.8125rem;box-shadow:none}.x1{font-size:0.875rem;line-height:1.75;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(128,128,128,0.2) 0px 0px 0px 1px,rgba(0,0,0,0.047) 0px 2px 5px}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start;column-gap:24px;row-gap:8px;padding:16px;color:rgba(0,0,0,0.87);background-color:#fff}.x3{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em}.x4{min-width:0;padding-top:8px}.x5{font-family:monospace;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;display:block;margin-bottom:8px;color:rgba(0,0,0,0.6)}.x6{display:inline-flex;flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x7,.xc{color:rgba(0,0,0,0.6);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1)}.x7{transform:translate(0,17px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(14px,9px) scale(1);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xc{transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(12px,16px) scale(1);max-width:calc(100% - 24px);transform:translate(12px,7px) scale(0.75);max-width:calc(133% - 24px);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.x8,.xd{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:rgba(0,0,0,0.87);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative}.x8{border-radius:4px}.xd{background-color:rgba(0,0,0,0.06);border-top-left-radius:4px;border-top-right-radius:4px}.x9,.xe{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms}.x9{padding-top:1px;padding:16.5px 14px;padding:8.5px 14px}.xe{padding-top:25px;padding-right:12px;padding-bottom:8px;padding-left:12px}.xa{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(0,0,0,0.23)}.xb{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.xf,.xg{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:12px}.xg{box-shadow:0 4px 12px rgba(0,0,0,0.3)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x9::-webkit-input-placeholder{color:currentColor;opacity:0.42}.x9:invalid{box-shadow:none}.x9::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x9::-webkit-input-placeholder{opacity:0!important}.x9:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x9:-webkit-autofill{border-radius:inherit}.xb>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xd::after{left:0;bottom:0;content:"";position:absolute;right:0;transform:scaleX(0)}.xd::before{border-bottom:1px solid rgba(0,0,0,0.42);left:0;bottom:0;content:"";position:absolute;right:0}.xd::after{border-bottom:2px solid #1976d2}.xe::-webkit-input-placeholder{color:currentColor;opacity:0.42}.xe:invalid{box-shadow:none}.xe::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .xe::-webkit-input-placeholder{opacity:0!important}.xe:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.xe:-webkit-autofill{border-top-left-radius:inherit;border-top-right-radius:inherit}</style>
```

:::details PropsWin.tsx（コード、133行）
```tsx:PropsWin.tsx
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Shadows } from '@mui/material/styles';
import { Fragment } from 'react';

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

// リセットの一部（flat、compact、text、label）を当てたテーマ。
// 左の列は画面のコードに何も書かないもの、右の列は画面のコードに値を書いたもの
const theme = createTheme({
  shadows: softShadows(),
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: {
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' } },
    MuiTextField: { defaultProps: { size: 'small' } },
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
});

// リセットのテーマで描く面。左右の2列に並べる
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  alignItems: 'start',
  columnGap: theme.spacing(3),
  rowGap: theme.spacing(1),
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 1つの例を置く場所
const Example = styled('div')(({ theme }) => ({
  minWidth: 0,
  paddingTop: theme.spacing(1),
}));

// 例のコード
const ExampleCode = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 影の段を見せるPaper
const Sheet = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1.5),
}));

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
    // 画面のコードに書いたvariantとsizeは残る。labelのレシピはoutlinedが前提なので、filledの入力欄の中にラベルのぶんの余白も残る
    right: <TextField label="Title" defaultValue="Write report" variant="filled" size="medium" />,
    rightCode: 'variant="filled" size="medium"',
  },
  {
    code: '<Paper elevation={3}>',
    left: <Sheet elevation={3}>shadows[3] of the theme</Sheet>,
    // 直す前の書き方の例。sxに文字で書いた影は、テーマのshadowsを変えても変わらない
    right: (
      <Sheet elevation={3} sx={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)' }}>
        Before fixing: raw boxShadow in sx
      </Sheet>
    ),
    rightCode: "sx={{ boxShadow: '0 4px 12px …' }}",
  },
];

export default function PropsWin() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Typography variant="subtitle2">Theme only</Typography>
        <Typography variant="subtitle2">Value written in JSX</Typography>
        {ROWS.map((row) => (
          <Fragment key={row.code}>
            <Example>
              <ExampleCode>{row.code}</ExampleCode>
              {row.left}
            </Example>
            <Example>
              <ExampleCode>{row.rightCode}</ExampleCode>
              {row.right}
            </Example>
          </Fragment>
        ))}
      </Surface>
    </ThemeProvider>
  );
}
```
:::
