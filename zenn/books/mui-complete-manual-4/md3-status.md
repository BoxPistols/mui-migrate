---
title: "Material Design 3とMUI：いまの対応と見通し"
---

GoogleのMaterial Designの最新はMaterial Design 3ですが、Material UI v9.6.0の部品はMaterial Design 2をもとにしています。この章では、MUIがMaterial Design 3への対応についてこれまで公表してきたことを、出どころと日付を付けて時系列で並べ、公式が書いている見通しと、書いていないことを分けて示します。読み終えると、Material Design 3を使いたいときに、Material UIのテーマで寄せるか、ほかのライブラリを使うか、待つかを、確かめるべき点を押さえて選べるようになります。

この章の内容は、2026年12月10日に確かめたものです。引用には英語の原文と和訳を並べ、出どころのURLを付けます。

## この章で使う言葉

| 言葉 | 意味 |
| --- | --- |
| Material Design 2（MD2） | Material Designの2つめの仕様。仕様のサイトは https://m2.material.io/ |
| Material Design 3（MD3） | その次の仕様。発表のときの名前がMaterial You。仕様のサイトは https://m3.material.io/ |
| Material 3 Expressive | 2025年5月13日に公表された、MD3の更新。部品の追加と変更、動きのばね、強調した文字のスタイルなどを足したもの |
| Material UI | MUI社が作るReactの部品のライブラリ（`@mui/material`） |

Material 3 Expressiveについて、Material Designの公式ブログは次のように書いています。

> And to be clear — M3 Expressive isn't a new version of the system. We're not deprecating M3, and this isn't "M4."
>
> はっきりさせておくと、M3 Expressiveはシステムの新しいバージョンではありません。M3を非推奨にはしておらず、これは「M4」ではありません。

出どころ: https://m3.material.io/blog/building-with-m3-expressive （2025年5月13日の記事。2026年12月10日に確認）

## Material UI v9.6.0の部品は、Material Design 2をもとにしている

### 公式のドキュメントの記述

Material UIの概要のページ（v9.6.0）は、次のように書いています。

> Material UI supports Material Design 2. You can follow this GitHub issue for future design-related updates.
>
> Material UIはMaterial Design 2に対応しています。デザインに関わる今後の更新は、このGitHubのissueで追えます。

出どころ: https://mui.com/material-ui/getting-started/overview/ （2026年12月10日に確認。ページの上に「v9.6.0」と出ている）

文中の「このGitHubのissue」は、https://github.com/mui/material-ui/issues/29345 です。概要のページの「Material Design」のリンク先も、MD2の仕様のサイト（https://m2.material.io/ ）です。色、パレット、Paper、ブレークポイントのページも、MD2の仕様のサイトにリンクしています。

### ソースに残っているMD2の形

v9.6.0のソースと既定のテーマにも、MD2の仕様をもとにした値が残っています。

| ところ | v9.6.0の値 | 確かめた場所 |
| --- | --- | --- |
| 主な色 | `palette.primary.main`は`#1976d2`（2014年のMaterial Designの色の`blue[700]`） | 既定のテーマの値 |
| 影 | `shadows`は25段。Paperの`elevation`の数で段を選ぶ | 既定のテーマの値、`Paper/Paper.js` |
| ダークの面 | `elevation`の段に応じて白の半透明の色を重ねる。計算の式のコメントに、MDCのiOSの実装を参考にしたとある | `styles/getOverlayAlpha.js` |
| ボタンの文字 | `typography.button.textTransform`が`uppercase` | 既定のテーマの値 |
| ボタンの形 | `variant`は`contained`、`outlined`、`text`の3つ。角は`shape.borderRadius`（4px） | `Button/Button.js` |
| Fab | 丸（`borderRadius: '50%'`） | `Fab/Fab.js` |

次の見本は、左が既定のテーマ、右が色・角・影・文字の形だけをMD3の基準の値に寄せたテーマです。右のテーマの書き方と、寄せたときに起きることは「Material Design 3とMUI：違いと、寄せるときに起きること」で説明します。

```html-embed
<div class="mui-demo"><div class="x6"><div class="x7"><code class="x8">Default theme (Material Design 2)</code><header class="x0" style="--Paper-shadow: 0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);"><div class="x9"><span class="xa">Tasks</span></div></header><div class="xb" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><div class="xc"><div class="xd"><h6 class="xe">Write release notes</h6><div class="xf"><span class="xg">Open</span></div></div><p class="xh">Assignee: Alex, due Friday</p></div><div class="xi"><span class="x1" role="button" style="text-align: center;">Mark done</span><span class="x2" role="button" style="text-align: center;">Edit</span></div></div><div class="xj"><div class="xk"><span class="xl"><span class="Mui-checked xm"><input role="switch" aria-label="Show done tasks" class="MuiSwitch-input xn" type="checkbox" checked="" style=""><span class="xo"></span></span><span class="MuiSwitch-track xp"></span></span><p class="xq">Show done</p></div><span class="xr" aria-label="Add task" role="button" style="text-align: center;"><svg class="xs" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span></div></div><div class="xt"><code class="xu">Theme moved toward MD3</code><header class="x3" style="--Paper-shadow: none;"><div class="x9"><span class="xa">Tasks</span></div></header><div class="xv" style="--Paper-shadow: 0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);"><div class="xc"><div class="xd"><h6 class="xe">Write release notes</h6><div class="xw"><span class="xg">Open</span></div></div><p class="xx">Assignee: Alex, due Friday</p></div><div class="xi"><span class="x4" role="button" style="text-align: center;">Mark done</span><span class="x5" role="button" style="text-align: center;">Edit</span></div></div><div class="xj"><div class="xk"><span class="xl"><span class="Mui-checked xy"><input role="switch" aria-label="Show done tasks" class="MuiSwitch-input xn" type="checkbox" checked="" style=""><span class="xo"></span></span><span class="MuiSwitch-track xp"></span></span><p class="xq">Show done</p></div><span class="xz" aria-label="Add task" role="button" style="text-align: center;"><svg class="xs" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--AppBar-background:#1976d2;--AppBar-color:#fff;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.x1,.x2{--variant-textColor:#1976d2;--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:4px}.x1{color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px;padding:4px 10px;font-size:0.8125rem}.x2{color:var(--variant-textColor);background-color:var(--variant-textBg);padding:4px 5px;font-size:0.8125rem}.x3{--AppBar-background:transparent;--AppBar-color:inherit;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.x4,.x5{--variant-textColor:#6750a4;--variant-containedColor:#ffffff;--variant-containedBg:#6750a4;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-transform:none;letter-spacing:0.00625rem;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;min-width:64px;border:0px}.x4{color:var(--variant-containedColor);background-color:var(--variant-containedBg);padding:4px 10px;font-size:0.8125rem;box-shadow:none;border-radius:9999px;padding-inline:24px}.x5{color:var(--variant-textColor);background-color:var(--variant-textBg);padding:4px 5px;font-size:0.8125rem;box-shadow:none;border-radius:9999px;padding-inline:24px}.mui-demo{justify-content:center;padding:24px;display:flex}.x6{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x7,.xt,.xk,.xd,.xj,.xi{display:flex}.x7,.xt{flex-direction:column;padding:16px}.x7{background-color:#fff;color:rgba(0,0,0,0.87)}.xt{background-color:#fef7ff;color:#1d1b20}.xk,.xd,.xj{flex-direction:row;align-items:center}.xd{margin-bottom:4px}.xj{justify-content:space-between}.xi{align-items:center;padding:8px}.x8,.xu,.xe,.xq,.xh,.xx,.xa{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x8,.xu,.xe,.xq,.xh,.xx{font-weight:400}.x8,.xu,.xe{font-size:1rem}.x8,.xu{line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:12px}.x8{color:rgba(0,0,0,0.6)}.xu{color:#49454f}.xe{line-height:1.75;letter-spacing:0.00938em;flex-grow:1}.xq,.xh,.xx{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.xh{color:rgba(0,0,0,0.6)}.xx{color:#49454f}.xa{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.x9{position:relative;display:flex;align-items:center;padding-left:16px;padding-right:16px;min-height:48px}.xb{background-color:#fff;color:rgba(0,0,0,0.87);border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow:hidden}.xc{padding:16px;padding-bottom:8px}.xf,.xw{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5}.xf{color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px}.xw{color:#1d1b20;background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px;border-radius:8px}.xg{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:8px;padding-right:8px}.xl,.xm,.xy,.xr,.xz{display:inline-flex}.xl{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.xm,.xy,.xr,.xz{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit}.xm,.xy{padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:#fff}.xr{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:1050;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);color:rgba(0,0,0,0.87);background-color:#e0e0e0;width:48px;height:48px;color:#fff;background-color:#1976d2}.xz{text-transform:none;letter-spacing:0.00625rem;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:1050;box-shadow:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);color:rgba(0,0,0,0.87);background-color:#e0e0e0;width:48px;height:48px;color:#ffffff;background-color:#6750a4;border-radius:16px;background-color:#eaddff;color:#21005d}.xn{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xo{box-shadow:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xp{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:#000;opacity:0.38}.xs{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xv{background-color:#f7f2fa;color:#1d1b20;border-radius:4px;box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);overflow:hidden;border-radius:12px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-top:12px}@media (min-width:600px){.x9{padding-left:24px;padding-right:24px}}.xc:last-child{padding-bottom:24px}.xd>:not(style):not(style){margin:0}.xd>:not(style)~:not(style){margin-left:8px}.xi>:not(style)~:not(style){margin-left:8px}.xj>:not(style):not(style){margin:0}.xj>:not(style)~:not(style){margin-left:8px}.xm.Mui-checked{transform:translateX(20px)}.xm.Mui-checked+.MuiSwitch-track{opacity:0.5}.xm .MuiSwitch-input{left:-100%;width:300%}.xm.Mui-checked{color:#1976d2}.xm.Mui-checked+.MuiSwitch-track{background-color:#1976d2}@media (forced-colors: active){.xp{box-sizing:border-box;border:1px solid ButtonBorder}}.xt>:not(style):not(style){margin:0}.xt>:not(style)~:not(style){margin-top:12px}.xy.Mui-checked{transform:translateX(20px)}.xy.Mui-checked+.MuiSwitch-track{opacity:0.5}.xy .MuiSwitch-input{left:-100%;width:300%}.xy.Mui-checked{color:#6750a4}.xy.Mui-checked+.MuiSwitch-track{background-color:#6750a4}</style>
```

```tsx:Overview.tsx
import AddIcon from '@mui/icons-material/Add';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 右: 色・角・影・文字の形だけを MD3 の基準の値に寄せたテーマ。部品の構造は変えていない
const md3Like = createTheme({
  palette: {
    primary: { main: '#6750a4', contrastText: '#ffffff' },
    secondary: { main: '#625b71', contrastText: '#ffffff' },
    background: { default: '#fef7ff', paper: '#f7f2fa' },
    text: { primary: '#1d1b20', secondary: '#49454f' },
    divider: '#cac4d0',
  },
  typography: {
    button: { textTransform: 'none', letterSpacing: '0.00625rem' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 9999, paddingInline: 24 } },
    },
    MuiCard: { styleOverrides: { root: { borderRadius: 12 } } },
    MuiChip: { styleOverrides: { root: { borderRadius: 8 } } },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'transparent' },
    },
    MuiFab: {
      styleOverrides: {
        root: { borderRadius: 16, backgroundColor: '#eaddff', color: '#21005d', '&:hover': { backgroundColor: '#d0bcff' } },
      },
    },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'Default theme (Material Design 2)', theme: createTheme() },
  { label: 'Theme moved toward MD3', theme: md3Like },
];

export default function Overview() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <AppBar position="static">
              <Toolbar variant="dense">
                <Typography variant="h6" component="span">
                  Tasks
                </Typography>
              </Toolbar>
            </AppBar>
            <Card>
              <CardContent sx={{ pb: 1 }}>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 0.5 }}>
                  <Typography variant="subtitle1" sx={{ flexGrow: 1 }}>
                    Write release notes
                  </Typography>
                  <Chip size="small" label="Open" />
                </Stack>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  Assignee: Alex, due Friday
                </Typography>
              </CardContent>
              <CardActions>
                <Button variant="contained" size="small">
                  Mark done
                </Button>
                <Button size="small">Edit</Button>
              </CardActions>
            </Card>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
              <Stack direction="row" sx={{ alignItems: 'center' }}>
                <Switch defaultChecked slotProps={{ input: { 'aria-label': 'Show done tasks' } }} />
                <Typography variant="body2">Show done</Typography>
              </Stack>
              <Fab color="primary" size="medium" aria-label="Add task">
                <AddIcon />
              </Fab>
            </Stack>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}
```

## MUIがこれまでに公表してきたこと

MUIの公式ブログ、ドキュメント、GitHubのissue（MUIの社員の書き込み）、npmの記録から、MD3に関わるものを古い順に並べました。日付は、それぞれのページに出ている日付か、GitHubの記録の日付（協定世界時）です。

### 2021年から2022年：実験用のパッケージで試す

| 日付 | 出来事 | 出どころ |
| --- | --- | --- |
| 2021年10月27日 | 利用者がissue #29345「Adopt material design 3 specs」を立てる。2022年1月12日に「Adopt Material Design 3 / Material You」に改名 | https://github.com/mui/material-ui/issues/29345 |
| 2022年1月11日 | MUIのメンバーが、MD3への変更は互換性を壊す変更なので`@mui/material`の部品は変えられず、実験用のパッケージ`@mui/material-next`で試すのがよいと書く | https://github.com/mui/material-ui/issues/29345#issuecomment-1009742112 |
| 2022年1月12日 | 別のメンバーが、`@mui/material-next`は実験用で、予告なく互換性を壊す変更を入れるため、本番で頼るのは安全でないと書く | https://github.com/mui/material-ui/issues/29345#issuecomment-1010827474 |
| 2022年8月23日 | メンバーが、MD3はまだ成熟していないので、Material UIが近いうちに大きく作り直されることはないだろうと書く。同じ書き込みで、Material UI v5のテーマのカスタマイズでMD3に似せたテーマは作れると書く | https://github.com/mui/material-ui/issues/29345#issuecomment-1223655334 |
| 2022年10月12日 | 実装の方針を話し合うディスカッション「[RFC] Material You support implementation strategy in Material UI」が立つ。条件として、互換性を壊さないこと（選んで使う形）と、少しずつ移れることを挙げる | https://github.com/mui/material-ui/discussions/34738 |
| 2022年11月23日 | MD3の最初の部品を`@mui/material-next`で公開したと告知 | https://github.com/mui/material-ui/issues/29345#issuecomment-1325182323 |

2022年1月11日の書き込みの一部です。

> It is a breaking change, so I am not sure that we can start with it right away (at least we cannot update the components which are part of `@mui/material`).
>
> これは互換性を壊す変更なので、すぐに始められるかはわかりません（少なくとも、`@mui/material`に含まれる部品は変えられません）。

### 2023年：v7でMD3に対応すると告知する

| 日付 | 出来事 | 出どころ |
| --- | --- | --- |
| 2023年3月29日 | メンバーが「MD3の採用はロードマップに入っている」と書き、`@mui/material-next`をBase UIとMD3で進め、v6の土台にする案を、推測の時期つきで示す | https://github.com/mui/material-ui/issues/29345#issuecomment-1489370246 |
| 2023年7月3日 | MD3への対応の作業を始めたと告知。issueの本文に、部品ごとの進み具合の一覧が載る（いまの本文では、Badge、Chip、Button、Divider、Progress、Sliderが完了の欄にある） | https://github.com/mui/material-ui/issues/29345#issuecomment-1618880220 |
| 2023年12月23日 | 公式ブログの記事「The road to Material UI v6 and beyond」が、MD3への対応はv7で行い、v7は2024年の第4四半期の予定と書く | https://mui.com/blog/2023-material-ui-v6-and-beyond/ |
| 2023年12月26日 | issueを「Material UI: v7」のマイルストーンに移す。MD3の部品は引き続き`@mui/material-next`で使えると書く | https://github.com/mui/material-ui/issues/29345#issuecomment-1869726633 |

2023年12月23日の記事の一部です。

> Material UI v7 is where you can expect to see native support for Material Design 3
>
> Material Design 3への標準の対応は、Material UI v7で見込めます

### 2024年：実験用のパッケージをやめ、時期を延ばす

| 日付 | 出来事 | 出どころ |
| --- | --- | --- |
| 2024年1月2日 | MD2のスタイルに頼っている利用者のために、MD2からMD3へ無理なく移る道を用意することは必須の条件だと書く | https://github.com/mui/material-ui/issues/29345#issuecomment-1874380799 |
| 2024年1月10日 | ガイド「Material 3 components」を公開したと告知。このページは2026年12月10日の時点で404 | https://github.com/mui/material-ui/issues/29345#issuecomment-1885186735 、https://mui.com/material-ui/guides/material-3-components/ |
| 2024年3月12日〜13日 | MD2をこの先どう扱うかは未定と書く。MD2用の別のパッケージを残す案に触れる | https://github.com/mui/material-ui/issues/29345#issuecomment-1991576675 |
| 2024年3月18日 | `@mui/material-next`をやめるプルリクエスト#41544がマージされる。最後のバージョンは2024年3月13日の`6.0.0-alpha.126`。npmでは非推奨の印が付いている | https://github.com/mui/material-ui/pull/41544 |
| 2024年4月24日 | ガイドを下げたと告知。理由は、互換性を保ってMD3の部品を届ける最善の方法を決めている間だから | https://github.com/mui/material-ui/issues/29345#issuecomment-2075675227 |
| 2024年8月26日 | Material UI v6を公開。告知の記事にMD3への言及は無い | https://mui.com/blog/material-ui-v6-is-out/ |
| 2024年9月29日 | issueのマイルストーンを「Material UI: v7 (draft)」から「Material UI v8 (draft)」に移す | issue #29345の履歴 |
| 2024年10月2日 | v6を出したので、MD3の作業は進行中だと書く | https://github.com/mui/material-ui/issues/29345#issuecomment-2388745292 |
| 2024年12月11日 | 公式ブログの記事「Material UI 2024 end-of-year updates」が、2024年中には届けられなかったと書く。2025年の最優先事項の1つとし、2025年前半のv7には見た目の変更を入れないと書く | https://mui.com/blog/material-ui-2024-updates/ |
| 2024年12月17日 | 2025年前半にも出ないと書く。理由は、2024年後半にv6への移行の支援とReact 19への対応に力を割いたため | https://github.com/mui/material-ui/issues/29345#issuecomment-2549302843 |

`@mui/material-next`をやめた理由として、プルリクエスト#41544は次のように書いています。

> We don't have the bandwidth to focus on both versions at the same time, and it is a maintenance burden to keep the package alive.
>
> 2つのバージョンに同時に力を注ぐ余力が無く、このパッケージを生かしておくことは保守の負担になります。

npmの`@mui/material-next`の非推奨の文言は「The work on this npm package has stopped.」（このnpmのパッケージの作業は止まりました）です（2026年12月10日に`npm view`で確認）。

2024年12月11日の記事の一部です。

> A year ago, we shared that we expected to have a Material Design 3 implementation ready by the end of 2024.
>
> 1年前、2024年末までにMaterial Design 3の実装を用意できる見込みだとお伝えしました。

> Due to the more pressing efforts mentioned above, we have not been able to deliver on this yet.
>
> 上に書いた、より差し迫った作業のため、まだ届けられていません。

> This is one of our top priorities for 2025,
>
> これは2025年の最優先事項の1つです。

> While v7 won't contain visual updates since its sole focus is fixing bugs,
>
> v7は不具合の修正だけに集中するので見た目の変更は含みませんが、

### 2025年から2026年：告知の記事からMD3が消える

| 日付 | 出来事 | 出どころ |
| --- | --- | --- |
| 2025年3月26日 | Material UI v7を公開。告知の記事にMD3への言及は無い | https://mui.com/blog/material-ui-v7-is-here/ |
| 2025年5月13日 | Googleが、Material 3 Expressiveを公表 | https://m3.material.io/blog/building-with-m3-expressive |
| 2025年8月29日〜9月8日 | 公式ブログの下書きのプルリクエスト#46842「[blog] Blog next Material UI」が立ち、マージされずに閉じられる。記事は公開されていない | https://github.com/mui/material-ui/pull/46842 |
| 2026年1月1日 | 公式ブログの記事「MUI Update: What we've been working on (and why)」が、次のメジャーバージョン（v8）の機能を固めているところと書く。MD3への言及は無い | https://mui.com/blog/2026-and-beyond/ |
| 2026年1月12日 | issueを「Material UI v8 (draft)」のマイルストーンから外す。どのマイルストーンにも入っていない状態になる | issue #29345の履歴 |
| 2026年4月8日 | Material UI v9を公開。v8は飛ばした（マイルストーンの説明は「We skip v8 to align with MUI X next major version」、MUI Xの次のメジャーバージョンに番号を合わせるためv8を飛ばす）。告知の記事にMD3への言及は無い | https://mui.com/blog/introducing-mui-v9/ 、https://github.com/mui/material-ui/milestone/52 |
| 2026年5月5日 | マイルストーン「v10 (Material UI)」が作られる。2026年12月10日の時点で入っている6件に、MD3のissueは無い | https://github.com/mui/material-ui/milestone/55 |

下書きのプルリクエスト#46842は公開されなかった記事なので、この章では中身を公式の見通しとして扱いません。

## いまの状態（2026年12月10日）

- 概要のページは「Material UIはMaterial Design 2に対応しています」と書いている
- issue #29345は開いたままで、ラベルは`on hold`（保留）、`breaking change`、`design: material you`など。マイルストーンには入っていない。MUIのメンバーの最後の書き込みは2024年12月17日
- 実験用のパッケージ`@mui/material-next`は2024年3月に作業が止まり、npmで非推奨になっている
- ロードマップのページ（https://mui.com/material-ui/discover-more/roadmap/ ）にMD3の記述は無い。進行中の作業はGitHubのプロジェクトボードとマイルストーンで追うように書いている
- 2025年以降の公式ブログのMaterial UIの記事（v7、2026年1月の近況、v9）に、MD3への言及は無い

## 今後の見通し

### 公式が書いていること

v9の告知の記事は、次のメジャーバージョンでスタイルの層とテーマの重ね方を作り直すことを探ると書き、その目標の1つを次のように書いています。

> Support for using Material Design or bringing your own brand theme without having to override every class.
>
> Material Designを使うことも、すべてのクラスを上書きせずに自社のブランドのテーマを持ち込むこともできるようにする。

出どころ: https://mui.com/blog/introducing-mui-v9/ （2026年4月8日の記事。2026年12月10日に確認）

この文は「Material Design」とだけ書いていて、MD2とMD3のどちらを指すかは書いていません。

2026年1月1日の記事は、次のメジャーバージョンについて「While it's still early to share specifics, this work is under way and will be communicated as it solidifies.」（具体的に伝えるにはまだ早いものの、作業は進んでいて、固まったら伝える）と書いています（https://mui.com/blog/2026-and-beyond/ ）。

### 公表されていないこと

2026年12月10日の時点で、次のことは公表されていません。

- Material UIがMD3に対応するかどうかの、2024年12月より後の判断
- 対応する場合の時期と、メジャーバージョンの番号
- 対応したときに、MD2の見た目を残すか（別のパッケージ、テーマの選択など）
- Material 3 Expressiveを扱うかどうか
- v6で安定したCSSテーマ変数（`--mui-palette-primary-main`など）が、MD3への対応の準備にあたるかどうか

最後の点について、事実だけを書いておきます。やめた`@mui/material-next`のテーマは、MD3のトークンの構造に沿っていて、`--md-sys-color-primary`のような名前のCSS変数を使っていました（https://github.com/mui/material-ui/issues/29345#issuecomment-1872247166 、2023年12月29日）。一方、`@mui/material`のCSSテーマ変数は、`--mui-palette-…`のようにMUIのテーマのキーの構造をそのまま名前にしたもので、MD3のトークンの名前ではありません。この2つの関係をMUIが説明した文章は見つかりませんでした。

### こちらの解釈

ここからは、上の事実をもとにしたこの本の解釈です。公式の見通しではありません。

- 2023年から2024年に公表した時期（v7、2024年末、2025年前半）は、どれも守られず、2025年以降の告知の記事ではMD3に触れなくなっています。issueがマイルストーンから外れ、`on hold`のラベルが付いていることからも、近いメジャーバージョンでMD3の部品が出ることを前提に計画を立てるのは避けたほうがよいと考えます
- v9の記事の「Material Designを使うことも、自社のテーマを持ち込むこともできるようにする」という目標は、見た目をテーマとして切り替えられる形にする方向に読めます。そうなれば、MD3はその上の1つのテーマとして扱われる可能性がありますが、MUIはそう書いていません

## Google側の実装の状況

MD3を使う方法を選ぶときは、Google自身のWeb向けの実装の状況も前提になります。m3.material.ioの開発者向けのページは、次のように書いています。

> Material Web Components are currently in maintenance mode. No updates are currently being made to this library. Material 3 Expressive is not implemented on Web.
>
> Material Web Componentsは現在、保守のみの状態です。このライブラリは現在更新されていません。Material 3 ExpressiveはWebには実装されていません。

出どころ: https://m3.material.io/develop/web （2026年12月10日に確認）

同じサイトの開発のページ（https://m3.material.io/develop ）は、Googleが社内で作り最新の更新を最初に受けるのはJetpack Compose（Android）のライブラリで、FlutterのライブラリはFlutterのチームが保守していると書いています。Webについては、上のとおり保守のみです。

## MD3を使いたいときの選択肢

### 1. Material UIのテーマで寄せる

色、角、文字、影の消し方は、`createTheme()`のパレット、`shape`、`typography`、`components`で寄せられます。部品の構造（MD3にしかない部品、Navigation barの選択中の印、Switchの形など）は、スタイルの上書きで近づけるか、自分で部品を作ることになります。

次の見本は、MD3のButtonの5つの色の形（elevated、filled、tonal、outlined、text）を、Material UIの3つの`variant`と`sx`で描いたものです。Material UIの`variant`にtonalとelevatedは無いので、色をテーマか`sx`で当てます。

```html-embed
<div class="mui-demo"><div class="x8"><div class="x9"><p class="xa">Material UI variants</p><div class="xb"><code class="xc">variant="contained"</code><span class="x0" role="button" style="text-align: center;">Add task</span></div><div class="xb"><code class="xc">variant="outlined"</code><span class="x1" role="button" style="text-align: center;">Add task</span></div><div class="xb"><code class="xc">variant="text"</code><span class="x2" role="button" style="text-align: center;">Add task</span></div></div><div class="xd"><p class="xa">MD3 button styles (variant + sx)</p><div class="xb"><code class="xc">elevated</code><span class="x3" role="button" style="text-align: center;">Add task</span></div><div class="xb"><code class="xc">filled</code><span class="x4" role="button" style="text-align: center;">Add task</span></div><div class="xb"><code class="xc">tonal</code><span class="x5" role="button" style="text-align: center;">Add task</span></div><div class="xb"><code class="xc">outlined</code><span class="x6" role="button" style="text-align: center;">Add task</span></div><div class="xb"><code class="xc">text</code><span class="x7" role="button" style="text-align: center;">Add task</span></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1,.x2,.x3,.x4,.x5,.x6,.x7{--variant-textColor:#1976d2;--variant-outlinedColor:#1976d2;--variant-outlinedBorder:rgba(25,118,210,0.5);--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75}.x0,.x1,.x2{letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.x1{border-radius:4px;padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x2{border:0px;border-radius:4px;padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.x3,.x4,.x5,.x6,.x7{min-width:64px}.x3,.x4,.x5{padding:6px 24px;border:0px}.x3{border-radius:39996px;text-transform:none;letter-spacing:0.00625rem;background-color:rgb(247,242,250);color:rgb(103,80,164);box-shadow:rgba(0,0,0,0.2) 0px 2px 1px -1px,rgba(0,0,0,0.14) 0px 1px 1px 0px,rgba(0,0,0,0.12) 0px 1px 3px 0px}.x4,.x5{box-shadow:none;border-radius:39996px;text-transform:none;letter-spacing:0.00625rem}.x4{background-color:rgb(103,80,164);color:rgb(255,255,255)}.x5{background-color:rgb(232,222,248);color:rgb(29,25,43)}.x6{padding:5px 24px;border:1px solid rgb(202,196,208);background-color:var(--variant-outlinedBg);border-radius:39996px;text-transform:none;letter-spacing:0.00625rem;color:rgb(73,69,79)}.x7{border:0px;padding:6px 12px;background-color:var(--variant-textBg);border-radius:39996px;text-transform:none;letter-spacing:0.00625rem;color:rgb(103,80,164)}.mui-demo{justify-content:center;padding:24px;display:flex}.x8{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.x9,.xd,.xb{display:flex}.x9,.xd{flex-direction:column;padding:16px}.x9{background-color:#fff;color:rgba(0,0,0,0.87)}.xd{background-color:#fef7ff;color:#1d1b20}.xb{flex-direction:row;align-items:center}.xa,.xc{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xa{font-size:13px;font-weight:500}.xc{width:170px;flex-shrink:0;font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x9>:not(style):not(style){margin:0}.x9>:not(style)~:not(style){margin-top:12px}.xb>:not(style):not(style){margin:0}.xb>:not(style)~:not(style){margin-left:16px}.xd>:not(style):not(style){margin:0}.xd>:not(style)~:not(style){margin-top:12px}</style>
```

```tsx:ButtonStyles.tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { ReactNode } from 'react';

// MD3 の Button の5つの色の形（elevated・filled・tonal・outlined・text）を、
// Material UI の3つの variant と sx で描いたもの。色は MD3 の基準の配色（ライト）
// 読んでいる画面がダークでも、両方の列をライトの既定のテーマで描く
const light = createTheme();

const PILL = { borderRadius: 9999, px: 3, textTransform: 'none', letterSpacing: '0.00625rem' } as const;

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
      <Typography component="code" sx={{ width: 170, flexShrink: 0, fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
        {label}
      </Typography>
      {children}
    </Stack>
  );
}

export default function ButtonStyles() {
  return (
    <ThemeProvider theme={light}>
      <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
        <Stack spacing={1.5} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
          <Typography sx={{ fontSize: 13, fontWeight: 500 }}>Material UI variants</Typography>
          <Row label='variant="contained"'>
            <Button variant="contained">Add task</Button>
          </Row>
          <Row label='variant="outlined"'>
            <Button variant="outlined">Add task</Button>
          </Row>
          <Row label='variant="text"'>
            <Button>Add task</Button>
          </Row>
        </Stack>
        <Stack spacing={1.5} sx={{ p: 2, bgcolor: '#fef7ff', color: '#1d1b20' }}>
          <Typography sx={{ fontSize: 13, fontWeight: 500 }}>MD3 button styles (variant + sx)</Typography>
          <Row label="elevated">
            <Button
              variant="contained"
              sx={{ ...PILL, bgcolor: '#f7f2fa', color: '#6750a4', boxShadow: 1, '&:hover': { bgcolor: '#f7f2fa' } }}
            >
              Add task
            </Button>
          </Row>
          <Row label="filled">
            <Button variant="contained" disableElevation sx={{ ...PILL, bgcolor: '#6750a4', color: '#ffffff' }}>
              Add task
            </Button>
          </Row>
          <Row label="tonal">
            <Button variant="contained" disableElevation sx={{ ...PILL, bgcolor: '#e8def8', color: '#1d192b' }}>
              Add task
            </Button>
          </Row>
          <Row label="outlined">
            <Button variant="outlined" sx={{ ...PILL, borderColor: '#cac4d0', color: '#49454f' }}>
              Add task
            </Button>
          </Row>
          <Row label="text">
            <Button sx={{ ...PILL, px: 1.5, color: '#6750a4' }}>Add task</Button>
          </Row>
        </Stack>
      </Box>
    </ThemeProvider>
  );
}
```

MD3にあってMaterial UIに無い形は、部品のスタイルを上書きして近づけます。次の見本は、BottomNavigationをMD3のNavigation barの寸法（高さ80px、選択中のアイコンの後ろに64×32pxの丸い印）に寄せたものです。寸法は、Googleの実装Material Webのトークン（`_md-comp-navigation-bar.scss`）の値です。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><code class="x2">BottomNavigation (default)</code><div class="x3"><span class="Mui-selected x4" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="MuiSvgIcon-root x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 7h-9v2h9zm0 8h-9v2h9zM5.54 11 2 7.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41zm0 8L2 15.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41z"></path></svg><span class="Mui-selected x6">Tasks</span></span><span class="x4" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="MuiSvgIcon-root x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 12h-5v5h5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1zm3 18H5V8h14z"></path></svg><span class="x6">Calendar</span></span><span class="x4" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="MuiSvgIcon-root x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3m-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3m0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5m8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5"></path></svg><span class="x6">Team</span></span></div></div><div class="x7"><code class="x2">BottomNavigation styled like MD3</code><div class="x8"><span class="Mui-selected x9" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="MuiSvgIcon-root x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 7h-9v2h9zm0 8h-9v2h9zM5.54 11 2 7.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41zm0 8L2 15.46l1.41-1.41 2.12 2.12 4.24-4.24 1.41 1.41z"></path></svg><span class="Mui-selected xa">Tasks</span></span><span class="x9" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="MuiSvgIcon-root x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 12h-5v5h5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1zm3 18H5V8h14z"></path></svg><span class="xa">Calendar</span></span><span class="x9" role="button" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><svg class="MuiSvgIcon-root x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3m-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3m0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5m8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5"></path></svg><span class="xa">Team</span></span></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x1,.x7,.x3,.x8{display:flex}.x1,.x7{flex-direction:column;padding:16px}.x1{background-color:#fff;color:rgba(0,0,0,0.87)}.x7{background-color:#fef7ff;color:rgba(0,0,0,0.87)}.x3,.x8{justify-content:center;height:56px;background-color:#fff}.x8{height:80px;background-color:#f3edf7}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;font-family:monospace;font-size:12px;color:rgba(0,0,0,0.6)}.x4,.x9{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:0px 12px;min-width:80px;max-width:168px;color:rgba(0,0,0,0.6);flex-direction:column;flex:1}.x9{gap:4px;color:#49454f}.x5{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x6,.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.75rem;opacity:1}.xa{font-size:0.75rem;font-weight:500}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:12px}.x4.Mui-selected{color:#1976d2}.x6.Mui-selected{font-size:0.875rem}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-top:12px}.x9.Mui-selected{color:#1976d2}.x9 .MuiSvgIcon-root{box-sizing:content-box;padding:4px 20px;border-radius:16px}.x9.Mui-selected{color:#1d1b20}.x9.Mui-selected .MuiSvgIcon-root{background-color:#e8def8;color:#1d192b}.xa.Mui-selected{font-size:0.875rem}.xa.Mui-selected{font-size:0.75rem}</style>
```

```tsx:NavigationBar.tsx
import ChecklistIcon from '@mui/icons-material/Checklist';
import EventIcon from '@mui/icons-material/Event';
import PeopleIcon from '@mui/icons-material/People';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 右: BottomNavigation のスタイルを、MD3 の Navigation bar の寸法と色に寄せたテーマ。
// 高さ 80px、選択中のアイコンの後ろに 64×32px の丸いインジケーター（secondary container の色）
const md3NavigationBar = createTheme({
  palette: {
    background: { default: '#fef7ff' },
  },
  components: {
    MuiBottomNavigation: {
      styleOverrides: { root: { height: 80, backgroundColor: '#f3edf7' } },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          gap: 4,
          color: '#49454f',
          '& .MuiSvgIcon-root': {
            boxSizing: 'content-box',
            padding: '4px 20px',
            borderRadius: 16,
          },
          '&.Mui-selected': { color: '#1d1b20' },
          '&.Mui-selected .MuiSvgIcon-root': { backgroundColor: '#e8def8', color: '#1d192b' },
        },
        label: {
          fontSize: '0.75rem',
          fontWeight: 500,
          '&.Mui-selected': { fontSize: '0.75rem' },
        },
      },
    },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'BottomNavigation (default)', theme: createTheme() },
  { label: 'BottomNavigation styled like MD3', theme: md3NavigationBar },
];

export default function NavigationBar() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Stack spacing={1.5} sx={{ p: 2, bgcolor: 'background.default', color: 'text.primary' }}>
            <Typography component="code" sx={{ fontFamily: 'monospace', fontSize: 12, color: 'text.secondary' }}>
              {label}
            </Typography>
            <BottomNavigation showLabels value={0}>
              <BottomNavigationAction label="Tasks" icon={<ChecklistIcon />} />
              <BottomNavigationAction label="Calendar" icon={<EventIcon />} />
              <BottomNavigationAction label="Team" icon={<PeopleIcon />} />
            </BottomNavigation>
          </Stack>
        </ThemeProvider>
      ))}
    </Box>
  );
}
```

この見本は、アイコン（`.MuiSvgIcon-root`）に余白と地の色を付けて印にしています。BottomNavigationActionには印のための要素（slot）が無いので、アイコンを`Icon`のような別の部品に変えると、このスタイルは当たらなくなります。

確かめること:

- どこまで寄せるか（色と形だけか、部品の構造までか）を先に決める。寄せ方とそれぞれで起きることは「Material Design 3とMUI：違いと、寄せるときに起きること」にまとめた
- テーマで変えた値が、MUIの更新で効かなくなっていないか。上書きはクラス名（`.MuiSvgIcon-root`、`.Mui-selected`など）に頼るので、メジャーバージョンを上げたら見本と見比べる
- 将来MUIがMD3に対応したときに戻しやすいよう、MD3の値をテーマの1か所に集めておく

### 2. ほかのライブラリを使う

Google自身のWeb向けのMD3の実装はMaterial Web（`@material/web`、https://material-web.dev/ ）です。Web Componentsで作られていて、Reactを含む多くのフレームワークで動くと書かれています（https://material-web.dev/about/intro/ ）。npmの最新は2.5.0です（2026年12月10日に`npm view`で確認）。ただし、上のとおり保守のみの状態で、Material 3 Expressiveは実装されていません。

MD3の配色（トーンのパレットと色の役割）を作る計算は、Googleの`@material/material-color-utilities`（https://github.com/material-foundation/material-color-utilities ）で行えます。部品のライブラリではありませんが、Material UIのテーマにMD3の色を入れるときに使えます。

Googleの公式でない、Reactや素のWeb向けのMD3の部品のライブラリもあります。この章では、公式サイトで現状を確かめられたものだけを挙げる方針なので、名前は挙げません。選ぶときは次を確かめます。

確かめること:

- MD3のどこまで（Material 3 Expressiveを含むか）を実装しているか
- 保守が続いているか（最後のリリースの日、issueへの反応）
- サーバーでの描画（SSR）に対応しているか。Web Componentsのライブラリでは特に確かめる
- Material UIからの移行の量。部品の名前とpropが違うので、画面のコードを書き換えることになる
- Material UIと並べて使う場合、2つのスタイルの仕組みと2つのテーマを保つことになる

### 3. 待つ

MUIは2024年12月より後、MD3への対応の時期を公表していません。待つ場合は、次のところを見ておくと変化に気づけます。

- issue #29345（https://github.com/mui/material-ui/issues/29345 ）。マイルストーンとラベルの変化
- マイルストーンの一覧（https://github.com/mui/material-ui/milestones/ ）。いまは「v10 (Material UI)」がある
- 公式ブログ（https://mui.com/blog/ ）のメジャーバージョンの告知
- 概要のページの「Material UI supports Material Design 2.」の文

確かめること:

- 待つ間に作る画面が、MD2の見た目のままで困らないか
- 待つ間にテーマで寄せた場合、MUIが対応したときに、そのテーマを外す手間がどれくらいか

### 選び方の目安

| 状況 | 向いている選択肢 |
| --- | --- |
| 既にMaterial UIで作った画面があり、色と形がMD3に近ければよい | テーマで寄せる |
| MD3の部品の構造（Navigation rail、Search、Split buttonなど）が多く要る | ほかのライブラリか、自分で部品を作る。ほかのライブラリは上の確かめることを見る |
| Material UIのData GridなどMUI Xの部品を使う | テーマで寄せる。Data Gridは、Material UIのテーマの`palette`（`background.paper`、`text.primary`、`primary.main`など）から色を決める（`@mui/x-data-grid/material/variables.js`） |
| 見た目を急いで変える必要がない | 待つ。ただし時期は公表されていない |
