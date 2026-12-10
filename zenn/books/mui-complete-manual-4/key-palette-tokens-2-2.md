---
title: "テーマのキー：部品ごとの色（LinearProgressからTooltipまで）（2/2）"
---

画面の一部だけ変えるときは、囲んだ要素でCSS変数を上書きします。次の見本の右側は、`--mui-palette-LinearProgress-primaryBg`、`--mui-palette-Slider-primaryTrack`、`--mui-palette-TableCell-border`を上書きしたものです。

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><div class="x3"><h6 class="x4">Default</h6><span class="x5" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="Default progress"><span class="x6" style="transform: translateX(-60%);"></span></span><span class="x7"><span class="x8"></span><span class="x9" style="left: 0%; width: 40%;"></span><span data-index="0" class="xa" style="left: 40%;"></span></span><table class="xb" aria-label="Default tasks"><tbody class="xc"><tr class="xd"><td class="xe">Write release notes</td></tr><tr class="xd"><td class="xe">Review pull request</td></tr></tbody></table></div></div><div class="x0"><div class="x3"><h6 class="x4">Overridden</h6><span class="x5" role="progressbar" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100" aria-label="Overridden progress"><span class="x6" style="transform: translateX(-60%);"></span></span><span class="x7"><span class="x8"></span><span class="x9" style="left: 0%; width: 40%;"></span><span data-index="0" class="xa" style="left: 40%;"></span></span><table class="xb" aria-label="Overridden tasks"><tbody class="xc"><tr class="xd"><td class="xe">Write release notes</td></tr><tr class="xd"><td class="xe">Review pull request</td></tr></tbody></table></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-LinearProgress-primaryBg:rgb(167,202,237);--mui-palette-Slider-primaryTrack:rgb(167,202,237);--mui-palette-TableCell-border:rgba(224,224,224,1);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-LinearProgress-primaryBg:rgb(72,101,124);--mui-palette-Slider-primaryTrack:rgb(72,101,124);--mui-palette-TableCell-border:rgba(81,81,81,1);color-scheme:dark}.x0{--mui-palette-LinearProgress-primaryBg:#e0e0e0;--mui-palette-Slider-primaryTrack:#e0e0e0;--mui-palette-TableCell-border:#90caf9;display:flex;flex-direction:column;flex:1 1 220px}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x3,.x2{display:flex}.x1{flex-direction:row;gap:calc(4 * var(--mui-spacing));flex-wrap:wrap;width:100%}.x3,.x2{flex-direction:column}.x2{flex:1 1 220px}.x4{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em}.x5{position:relative;overflow:hidden;display:block;height:4px;z-index:0;background-color:var(--mui-palette-LinearProgress-primaryBg)}.x6{width:100%;position:absolute;left:0;bottom:0;top:0;transform-origin:left;background-color:var(--mui-palette-primary-main)}.x7{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0}.x8,.x9{display:block;position:absolute;border-radius:inherit}.x8{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%);opacity:1}.x9{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%);background-color:var(--mui-palette-Slider-primaryTrack);border-color:var(--mui-palette-Slider-primaryTrack)}.xa{position:absolute;width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.xb{display:table;width:100%;border-collapse:collapse;border-spacing:0}.xc{display:table-row-group}.xd{color:inherit;display:table-row;vertical-align:middle}.xe{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:table-cell;vertical-align:inherit;border-bottom:1px solid var(--mui-palette-TableCell-border);text-align:left;padding:16px;color:var(--mui-palette-text-primary);padding:6px 16px}:where([data-theme="dark"]) .x0{--mui-palette-LinearProgress-primaryBg:#424242;--mui-palette-Slider-primaryTrack:#424242;--mui-palette-TableCell-border:#1565c0}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>:not(style):not(style){margin:0}.x3>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}@media (pointer: coarse){.x7{padding:20px 0}}@media (forced-colors: active){.x8{border:1px solid transparent;box-sizing:border-box}}@media (forced-colors: active){.xa{border:1px solid ButtonBorder}}.xa::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.xa::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}.xb caption{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;padding:calc(2 * var(--mui-spacing));color:var(--mui-palette-text-secondary);text-align:left;caption-side:bottom}</style>
```

:::details OverrideTracks.tsx（コード、58行）
```tsx:OverrideTracks.tsx
import LinearProgress from '@mui/material/LinearProgress';
import Slider from '@mui/material/Slider';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 左右に並べる列。幅が足りないときは、折り返して縦に並ぶ
const Column = styled(Stack)({ flex: '1 1 220px' });

// 囲んだ要素でCSS変数を上書きすると、その中の部品の色だけが変わる。
// 上書きする値そのものを見せる見本なので、色はここに直接書く
const OverriddenColumn = styled(Column)(({ theme }) => ({
  '--mui-palette-LinearProgress-primaryBg': '#e0e0e0',
  '--mui-palette-Slider-primaryTrack': '#e0e0e0',
  '--mui-palette-TableCell-border': '#90caf9',
  ...theme.applyStyles('dark', {
    '--mui-palette-LinearProgress-primaryBg': '#424242',
    '--mui-palette-Slider-primaryTrack': '#424242',
    '--mui-palette-TableCell-border': '#1565c0',
  }),
}));

function Sample({ title }: { title: string }) {
  return (
    <Stack spacing={2}>
      <Typography variant="subtitle2">{title}</Typography>
      <LinearProgress variant="determinate" value={40} aria-label={`${title} progress`} />
      <Slider track="inverted" defaultValue={40} aria-label={`${title} remaining effort`} />
      <Table size="small" aria-label={`${title} tasks`}>
        <TableBody>
          <TableRow>
            <TableCell>Write release notes</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Review pull request</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </Stack>
  );
}

export default function OverrideTracks() {
  return (
    <Stack direction="row" spacing={4} useFlexGap sx={{ flexWrap: 'wrap', width: '100%' }}>
      <Column>
        <Sample title="Default" />
      </Column>
      <OverriddenColumn>
        <Sample title="Overridden" />
      </OverriddenColumn>
    </Stack>
  );
}
```
:::

`styleOverrides`の中で部品ごとの色を使うときは、`theme.vars`から読みます。

```ts
const theme = createTheme({
  cssVariables: true,
  components: {
    MuiCard: {
      styleOverrides: {
        // 表のセルと同じ線の色で、カードを囲む
        root: ({ theme }) => ({
          border: `1px solid ${theme.vars?.palette.TableCell.border}`,
        }),
      },
    },
  },
});
```

## 型

```ts
interface PaletteLinearProgress {
  primaryBg: string;
  secondaryBg: string;
  errorBg: string;
  infoBg: string;
  successBg: string;
  warningBg: string;
}

interface PaletteSkeleton {
  bg: string;
}

interface PaletteSlider {
  primaryTrack: string;
  secondaryTrack: string;
  errorTrack: string;
  infoTrack: string;
  successTrack: string;
  warningTrack: string;
}

interface PaletteSnackbarContent {
  bg: string;
  color: string;
}

interface PaletteSpeedDialAction {
  fabHoverBg: string;
}

interface PaletteStepConnector {
  border: string;
}

interface PaletteStepContent {
  border: string;
}

interface PaletteSwitch {
  defaultColor: string;
  defaultDisabledColor: string;
  primaryDisabledColor: string;
  secondaryDisabledColor: string;
  errorDisabledColor: string;
  infoDisabledColor: string;
  successDisabledColor: string;
  warningDisabledColor: string;
}

interface PaletteTableCell {
  border: string;
}

interface PaletteTooltip {
  bg: string;
}
```

`createTheme()`の`colorSchemes`に渡すときは、どのキーも省けます。
