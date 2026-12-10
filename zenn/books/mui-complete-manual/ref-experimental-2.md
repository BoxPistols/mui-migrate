---
title: "実験的なAPI：クラス名のジェネレーターと密度の強化（2/4）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので4章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Enhance density](https://mui.com/material-ui/experimental-api/enhance-density/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「TouchTargetDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/experimental-api/enhance-density/#consistent-sizing)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2"><nav class="x3" aria-label="mailbox folders"><ul class="x4"><li class="x5"><div class="x6" tabindex="0" role="button"><div class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.89-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.11-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19z"></path></svg></div><div class="x9"><span class="MuiTypography-root MuiListItemText-primary xa">Inbox</span></div></div></li><li class="xb" role="separator" aria-orientation="horizontal"></li><li class="x5"><div class="x6" tabindex="0" role="button"><div class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"></path></svg></div><div class="x9"><span class="MuiTypography-root MuiListItemText-primary xa">Starred</span></div></div></li><li class="xb" role="separator" aria-orientation="horizontal"></li><li class="x5"><div class="x6" tabindex="0" role="button"><div class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M21.99 8c0-.72-.37-1.35-.94-1.7L12 1 2.95 6.3C2.38 6.65 2 7.28 2 8v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2zM12 13 3.74 7.84 12 3l8.26 4.84z"></path></svg></div><div class="x9"><span class="MuiTypography-root MuiListItemText-primary xa">Drafts</span></div></div></li><li class="xb" role="separator" aria-orientation="horizontal"></li><li class="x5"><div class="x6" tabindex="0" role="button"><div class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6"></path></svg></div><div class="x9"><span class="MuiTypography-root MuiListItemText-primary xa">Settings</span></div></div></li></ul></nav><svg class="xp" aria-hidden="true" data-annotations="true"><defs><pattern id="_r_2_" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line class="hatch" x1="0" y1="0" x2="0" y2="6" stroke-width="3"></line></pattern></defs><g class="pass-lines"><g><line class="dim" x1="455" y1="0" x2="455" y2="32"></line><line class="dim" x1="451" y1="0" x2="459" y2="0"></line><line class="dim" x1="451" y1="32" x2="459" y2="32"></line><text x="465" y="16" text-anchor="start" dominant-baseline="middle">touchTarget (32px)</text></g><g><line class="dim" x1="455" y1="33" x2="455" y2="65"></line><line class="dim" x1="451" y1="33" x2="459" y2="33"></line><line class="dim" x1="451" y1="65" x2="459" y2="65"></line><text x="465" y="49" text-anchor="start" dominant-baseline="middle">touchTarget (32px)</text></g><g><line class="dim" x1="455" y1="66" x2="455" y2="98"></line><line class="dim" x1="451" y1="66" x2="459" y2="66"></line><line class="dim" x1="451" y1="98" x2="459" y2="98"></line><text x="465" y="82" text-anchor="start" dominant-baseline="middle">touchTarget (32px)</text></g><g><line class="dim" x1="455" y1="99" x2="455" y2="131"></line><line class="dim" x1="451" y1="99" x2="459" y2="99"></line><line class="dim" x1="451" y1="131" x2="459" y2="131"></line><text x="465" y="115" text-anchor="start" dominant-baseline="middle">touchTarget (32px)</text></g><g><rect class="slot-outline" x="218" y="9" width="14" height="14"></rect><line class="leader" x1="217" y1="16" x2="183" y2="16"></line><line class="leader" x1="183" y1="16" x2="173" y2="16"></line><text x="169" y="16" text-anchor="end" dominant-baseline="middle">iconSize (16px)</text></g><g><rect class="slot-outline" x="218" y="42" width="14" height="14"></rect><line class="leader" x1="217" y1="49" x2="183" y2="49"></line><line class="leader" x1="183" y1="49" x2="173" y2="49"></line><text x="169" y="49" text-anchor="end" dominant-baseline="middle">iconSize (16px)</text></g><g><rect class="slot-outline" x="218" y="75" width="14" height="14"></rect><line class="leader" x1="217" y1="82" x2="183" y2="82"></line><line class="leader" x1="183" y1="82" x2="173" y2="82"></line><text x="169" y="82" text-anchor="end" dominant-baseline="middle">iconSize (16px)</text></g><g><rect class="slot-outline" x="218" y="108" width="14" height="14"></rect><line class="leader" x1="217" y1="115" x2="183" y2="115"></line><line class="leader" x1="183" y1="115" x2="173" y2="115"></line><text x="169" y="115" text-anchor="end" dominant-baseline="middle">iconSize (16px)</text></g></g><g class="pass-labels"><g><line class="dim" x1="455" y1="0" x2="455" y2="32"></line><line class="dim" x1="451" y1="0" x2="459" y2="0"></line><line class="dim" x1="451" y1="32" x2="459" y2="32"></line><text x="465" y="16" text-anchor="start" dominant-baseline="middle">touchTarget (32px)</text></g><g><line class="dim" x1="455" y1="33" x2="455" y2="65"></line><line class="dim" x1="451" y1="33" x2="459" y2="33"></line><line class="dim" x1="451" y1="65" x2="459" y2="65"></line><text x="465" y="49" text-anchor="start" dominant-baseline="middle">touchTarget (32px)</text></g><g><line class="dim" x1="455" y1="66" x2="455" y2="98"></line><line class="dim" x1="451" y1="66" x2="459" y2="66"></line><line class="dim" x1="451" y1="98" x2="459" y2="98"></line><text x="465" y="82" text-anchor="start" dominant-baseline="middle">touchTarget (32px)</text></g><g><line class="dim" x1="455" y1="99" x2="455" y2="131"></line><line class="dim" x1="451" y1="99" x2="459" y2="99"></line><line class="dim" x1="451" y1="131" x2="459" y2="131"></line><text x="465" y="115" text-anchor="start" dominant-baseline="middle">touchTarget (32px)</text></g><g><rect class="slot-outline" x="218" y="9" width="14" height="14"></rect><line class="leader" x1="217" y1="16" x2="183" y2="16"></line><line class="leader" x1="183" y1="16" x2="173" y2="16"></line><text x="169" y="16" text-anchor="end" dominant-baseline="middle">iconSize (16px)</text></g><g><rect class="slot-outline" x="218" y="42" width="14" height="14"></rect><line class="leader" x1="217" y1="49" x2="183" y2="49"></line><line class="leader" x1="183" y1="49" x2="173" y2="49"></line><text x="169" y="49" text-anchor="end" dominant-baseline="middle">iconSize (16px)</text></g><g><rect class="slot-outline" x="218" y="75" width="14" height="14"></rect><line class="leader" x1="217" y1="82" x2="183" y2="82"></line><line class="leader" x1="183" y1="82" x2="173" y2="82"></line><text x="169" y="82" text-anchor="end" dominant-baseline="middle">iconSize (16px)</text></g><g><rect class="slot-outline" x="218" y="108" width="14" height="14"></rect><line class="leader" x1="217" y1="115" x2="183" y2="115"></line><line class="leader" x1="183" y1="115" x2="173" y2="115"></line><text x="169" y="115" text-anchor="end" dominant-baseline="middle">iconSize (16px)</text></g></g></svg></div></div><hr class="xc"><div class="xd"><div class="xe"><p class="MuiTypography-root xf"><code>iconSize</code></p><span class="xg"><span class="xh"></span><span class="xi" style="left: 0%; width: 33.3333%;"></span><span data-index="0" class="xj" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="xk" style="left: 0%;">12</span><span data-index="1" class="xj" style="left: 16.6667%;"></span><span aria-hidden="true" data-index="1" class="xk" style="left: 16.6667%;">14</span><span data-index="2" class="xj" style="left: 33.3333%;"></span><span aria-hidden="true" data-index="2" class="xk" style="left: 33.3333%;">16</span><span data-index="3" class="xl" style="left: 66.6667%;"></span><span aria-hidden="true" data-index="3" class="xm" style="left: 66.6667%;">20</span><span data-index="4" class="xl" style="left: 100%;"></span><span aria-hidden="true" data-index="4" class="xm" style="left: 100%;">24</span><span data-index="0" class="xn" style="left: 33.3333%;"></span></span></div><div class="xo"><div class="xe"><p class="MuiTypography-root xf"><code>touchTarget</code></p><span class="xg"><span class="xh"></span><span class="xi" style="left: 0%; width: 0%;"></span><span data-index="0" class="xj" style="left: 0%;"></span><span aria-hidden="true" data-index="0" class="xk" style="left: 0%;">32</span><span data-index="1" class="xl" style="left: 33.3333%;"></span><span aria-hidden="true" data-index="1" class="xm" style="left: 33.3333%;">36</span><span data-index="2" class="xl" style="left: 66.6667%;"></span><span aria-hidden="true" data-index="2" class="xm" style="left: 66.6667%;">40</span><span data-index="3" class="xl" style="left: 100%;"></span><span aria-hidden="true" data-index="3" class="xm" style="left: 100%;">44</span><span data-index="0" class="xn" style="left: 0%;"></span></span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);border:1px solid var(--mui-palette-divider);width:100%}.x1{overflow-x:auto;padding-top:calc(2 * var(--mui-spacing));padding-bottom:calc(2 * var(--mui-spacing))}.x2{position:relative;min-width:440px}.x3{width:240px;margin-left:auto;margin-right:auto}.x4{list-style:none;margin:0;padding:0;position:relative}.x5{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;gap:8px}.x6{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px;gap:8px;padding-block:4px;min-height:32px;padding-inline:12px}.x7{min-width:36px;color:rgba(0,0,0,0.54);flex-shrink:0;display:inline-flex;min-width:16px}.x8{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;font-size:16px}.x9{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin:0}.xa,.xf,.xb,.xc{margin:0}.xa,.xf{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xa{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xf{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;margin-bottom:calc(0.5 * var(--mui-spacing))}.xb,.xc{flex-shrink:0;border-width:0;border-style:solid}.xb{border-color:rgba(0,0,0,0.12);border-bottom-width:thin}.xc{border-color:var(--mui-palette-divider);border-bottom-width:thin}.xd{display:grid;grid-template-columns:1fr 1fr}.xe{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing));padding-top:calc(1.5 * var(--mui-spacing));padding-bottom:calc(1.5 * var(--mui-spacing))}.xg{border-radius:12px;box-sizing:content-box;display:inline-block;position:relative;color:var(--mui-palette-primary-main);height:4px;width:100%;padding:13px 0;margin-bottom:20px}.xh,.xi{display:block;position:absolute;border-radius:inherit}.xh{background-color:currentColor;opacity:0.38;width:100%;height:inherit;top:50%;transform:translateY(-50%)}.xi{border:1px solid currentColor;background-color:currentColor;height:inherit;top:50%;transform:translateY(-50%)}.xl,.xj,.xn,.xp{position:absolute}.xl,.xj{width:2px;height:2px;border-radius:1px;background-color:currentColor;top:50%;transform:translate(-1px,-50%)}.xj{background-color:var(--mui-palette-background-paper);opacity:0.8}.xn{width:20px;height:20px;box-sizing:border-box;border-radius:50%;background-color:currentColor;display:flex;align-items:center;justify-content:center;top:50%;transform:translate(-50%,-50%)}.xp{inset:0;width:100%;height:100%;overflow:visible;z-index:1200;color:var(--mui-palette-text-secondary);font-size:13px}.xm,.xk{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);position:absolute;white-space:nowrap;top:30px;transform:translateX(-50%)}.xk{color:var(--mui-palette-text-primary)}.xo{border-left:1px solid;border-color:var(--mui-palette-divider)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiTypography-root:where(.x9 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x9 .MuiListItemText-secondary){display:block}@media (pointer: coarse){.xg{padding:20px 0}}@media (forced-colors: active){.xh{border:1px solid transparent;box-sizing:border-box}}@media (pointer: coarse){.xk{top:40px}}@media (pointer: coarse){.xm{top:40px}}@media (forced-colors: active){.xn{border:1px solid ButtonBorder}}.xn::before{position:absolute;content:"";border-radius:inherit;width:100%;height:100%;box-shadow:var(--mui-shadows-2)}.xn::after{position:absolute;content:"";border-radius:50%;width:42px;height:42px;top:50%;left:50%;transform:translate(-50%,-50%)}.xp text{fill:currentColor;stroke:var(--mui-palette-background-paper);stroke-width:4;stroke-linejoin:round;paint-order:stroke}.xp .pass-lines text{display:none}.xp .pass-labels line,.xp .pass-labels rect,.xp .pass-labels path{display:none}.xp .dim{stroke:currentColor;fill:none}.xp .leader{stroke:currentColor;fill:none;stroke-dasharray:3 3;opacity:0.6}.xp .slot-outline{fill:none;stroke:currentColor;stroke-dasharray:2 2;opacity:0.6}.xp .hatch{stroke:#9b6cd9;opacity:0.55}</style>
```

:::details TouchTargetDemo.tsx（コード、158行）
```tsx:TouchTargetDemo.tsx
import * as React from 'react';
import {
  createTheme,
  unstable_enhanceDensity as enhanceDensity,
  ThemeProvider,
} from '@mui/material/styles';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';
import DraftsIcon from '@mui/icons-material/Drafts';
import InboxIcon from '@mui/icons-material/Inbox';
import SettingsIcon from '@mui/icons-material/Settings';
import StarIcon from '@mui/icons-material/Star';
import type { Claim } from './densityAnnotations';
import { Annotate, useClaims } from './densityAnnotations';

const TOUCH_STEPS = [32, 36, 40, 44];
const ICON_STEPS = [12, 14, 16, 20, 24];

const ITEMS = [
  { label: 'Inbox', icon: <InboxIcon /> },
  { label: 'Starred', icon: <StarIcon /> },
  { label: 'Drafts', icon: <DraftsIcon /> },
  { label: 'Settings', icon: <SettingsIcon /> },
];

const CLAIMS: Claim[] = [
  {
    on: '.MuiListItemButton-root',
    aspect: 'touch-target',
    token: 'touchTarget',
    route: { gutter: 'right' },
  },
  {
    on: '.MuiListItemIcon-root',
    aspect: 'icon',
    token: 'iconSize',
    route: { gutter: 'left' },
  },
];

function Knob({
  label,
  value,
  steps,
  onChange,
}: {
  label: string;
  value: number;
  steps: number[];
  onChange: (next: number) => void;
}) {
  return (
    <Box sx={{ px: 3, py: 1.5 }}>
      <Typography variant="body2" sx={{ mb: 0.5 }}>
        <code>{label}</code>
      </Typography>
      <Slider
        value={value}
        onChange={(event, next) => onChange(next as number)}
        step={null}
        min={steps[0]}
        max={steps[steps.length - 1]}
        marks={steps.map((step) => ({ value: step, label: `${step}` }))}
        valueLabelDisplay="off"
        aria-label={label}
      />
    </Box>
  );
}

const themes = new Map<string, ReturnType<typeof enhanceDensity>>();
function themeFor(touchTarget: number, iconSize: number) {
  const key = `${touchTarget}:${iconSize}`;
  let theme = themes.get(key);
  if (!theme) {
    theme = enhanceDensity(
      createTheme({ colorSchemes: { light: true, dark: true } }),
      {
        touchTarget,
        iconSize,
      },
    );
    themes.set(key, theme);
  }
  return theme;
}

export default function TouchTargetDemo() {
  // @focus-start @padding 1
  const [touchTarget, setTouchTarget] = React.useState(32);
  const [iconSize, setIconTarget] = React.useState(16);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const demoRef = React.useRef<HTMLDivElement>(null);
  const state = useClaims(stageRef, demoRef, CLAIMS);

  const theme = React.useMemo(
    () => themeFor(touchTarget, iconSize),
    [touchTarget, iconSize],
  );

  return (
    <Paper variant="outlined" sx={{ width: '100%' }}>
      <Box sx={{ overflowX: 'auto', py: 2 }}>
        <Box ref={stageRef} sx={{ position: 'relative', minWidth: 440 }}>
          <ThemeProvider theme={theme}>
            <Box
              ref={demoRef}
              component="nav"
              aria-label="mailbox folders"
              sx={{ width: 240, mx: 'auto' }}
            >
              <List disablePadding>
                {ITEMS.map((item, index) => (
                  <React.Fragment key={item.label}>
                    {index > 0 ? <Divider component="li" /> : null}
                    <ListItem disablePadding>
                      <ListItemButton>
                        <ListItemIcon>{item.icon}</ListItemIcon>
                        <ListItemText primary={item.label} />
                      </ListItemButton>
                    </ListItem>
                  </React.Fragment>
                ))}
              </List>
            </Box>
          </ThemeProvider>
          {state ? <Annotate items={state.items} bounds={state.bounds} /> : null}
        </Box>
      </Box>
      <Divider />
      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
        <Knob
          label="iconSize"
          value={iconSize}
          steps={ICON_STEPS}
          onChange={setIconTarget}
        />
        <Box sx={{ borderLeft: '1px solid', borderColor: 'divider' }}>
          <Knob
            label="touchTarget"
            value={touchTarget}
            steps={TOUCH_STEPS}
            onChange={setTouchTarget}
          />
        </Box>
      </Box>
    </Paper>
  );
  // @focus-end
}
```
:::

:::message
サイズが1つしかない操作できるコンポーネントと、`size="medium"`のものは、少なくとも`touchTarget`の大きさを占めます。

`small`のサイズのpropを持つ操作できるコンポーネントは、WCAG 2.2の最小のターゲットサイズである24×24px以上のタッチ領域を保ちます。

- Checkbox、Radio、Switch、グループにしたToggleButton、縦向きのButtonGroupの中のボタンは、24pxまで大きくなります。
- Button、IconButton、ToggleButton、PaginationItem、クリックできるChipは、サイズを保ちます。透明な`::before`がタッチ領域を広げ、マージンでその場所を確保して、近くのコントロールと重ならないようにします。横向きのButtonGroupでは、代わりにグループがその場所を確保します。

密なListItemButtonも24pxまで大きくなります。コンポーネントがすでに24px以上の高さなら、何も変わりません。
:::

### スペーシングの尺度（Spacing scale）

すべてのコンポーネントが、同じ決まった段階の組から余白とサイズを取ります。そのため、コンポーネントをまたいでそろうべき部分は同じ値を共有します。

| 段階 | 値 | 主な用途 |
| :-------- | :---- | :------------------------------------ |
| `xxSmall` | 4px   | アイコンとラベルの間隔、詰めた内側の余白 |
| `xSmall`  | 8px   | 詰めたパディング、小さいコントロールの内側の余白 |
| `small`   | 12px  | 既定の行内のパディング |
| `medium`  | 16px  | コンテナーのパディング |
| `large`   | 24px  | 大きい行内のパディング、ダイアログのマージン |
| `xLarge`  | 32px  | 広い内側の余白 |
| `xxLarge` | 48px  | 大きい面 |

中くらいのコントロールの高さは、上で説明した`touchTarget`です。ほかの高さは、そこに段階を1つ足すか引くかで決まります。小さいコントロールは`touchTarget`から`xxSmall`を引いたもの、大きいコントロールは`touchTarget`に`small`を足したもの、小さい表の行は`touchTarget`に`xxSmall`を足したもの、中くらいの表の行は`touchTarget`に`xxSmall`を2つ足したものです。

これらはテーマのスペーシングの単位の倍数ではなく絶対的な値なので、`spacing`を何に設定しても`small`は12pxです。値を変えるには、[カスタムの尺度](https://mui.com/material-ui/experimental-api/enhance-density/#customizing-the-scale)を渡します。

この尺度は、すでに使っているスペーシングのAPIの上に載っています。覚える新しい関数も、テーマの新しい項目もありません。[`theme.spacing()`](https://mui.com/material-ui/customization/spacing/)は、これまで受け付けていた数値やCSSの値に加えて段階の名前も解決し、先頭にダッシュを付けると段階の値を負にします。

```js
const theme = enhanceDensity(createTheme());

theme.spacing('small'); // '12px'
theme.spacing('-xSmall'); // '-8px'

<Box sx={{ p: 'small', gap: 'xSmall' }} />;
// .Box-hashed-class { padding: 12px; gap: 8px; }
```

:::message alert
自分の`styleOverrides`は、`enhanceDensity`に渡すテーマのほうに足してください。エンハンサーはあなたの上書きを最後の層として残すので、密度の値より優先されます。あとから`createTheme(enhancedTheme, { components: ... })`で足すと、上書きしたスロットがまるごと置き換わり（配列の値はマージされません）、そのスロットの密度のスタイルが知らないうちに失われます。
:::

テーマでのコンポーネントの上書きでこの尺度を使うには、テーマを受け取って`theme.spacing(<scale>)`を呼ぶコールバックを書きます。

```js
const customTheme = enhanceDensity(
  createTheme({
    components: {
      MuiCard: {
        styleOverrides: {
          root: ({ theme }) => ({ padding: theme.spacing('medium') }),
        },
      },
    },
  }),
);
```

### CSS変数への対応（CSS variables support）

[CSSテーマ変数](https://mui.com/material-ui/customization/css-theme-variables/overview/)で作ったテーマでは、段階はグローバルなCSS変数としても出力され、`theme.spacing()`はその変数への参照を返します。代わりの値として段階のpxの値が付きます。

```js
const theme = enhanceDensity(createTheme({ cssVariables: true }));

theme.spacing('small'); // 'var(--mui-spacing-small, 12px)'

// A step given an explicit value falls back to that length:
const dense = enhanceDensity(createTheme({ cssVariables: true }), {
  spacing: { small: 8 },
});

dense.spacing('small'); // 'var(--mui-spacing-small, 8px)'
```

段階の変数は`--mui-spacing`の倍数ではなく、ただのpxの値で定義されます。そのため、CSSからスペーシングの単位を上書きすると`theme.spacing(2)`は変わりますが、名前の付いた段階は変わりません。

つまり、この尺度はふつうのCSSから読むことも上書きすることもでき、ページの一部の領域だけを対象にすることもできます。

```css
.dense-region {
  --mui-spacing-medium: 12px;
}
```

サイズの2つの定数も変数として出力されます。

```css
.compact-region {
  --mui-touchTarget: 28px;
  --mui-iconSize: 14px;
}
```

:::message alert
入れ子の`ThemeProvider`は、そのテーマが外側のテーマと同じ`cssVarPrefix`でCSS変数を使っていると、自分の尺度を当てません。入れ子のプロバイダーは自分のスタイルシートを出力しないので、中のコンポーネントは外側のテーマの変数を読みます。ページの一部の密度を変えるには、上に示したようにラッパー要素で変数を上書きするか、内側のテーマに別の`cssVarPrefix`を付けてください。
:::

:::message
【この本の注釈】補足：`cssVarPrefix`は、CSS変数の接頭辞（既定は`--mui`）を変える設定で、`createTheme({ cssVariables: { cssVarPrefix: 'any' } })`のように指定します（根拠：公式のCSS theme variablesのConfigurationのページ）。
:::

これらは箱の間隔ではなく箱の大きさを決めるものなので、スペーシングのキーではありません。代わりにテーマから読み取ります。

```js
const Control = styled('div')(({ theme }) => ({
  height: (theme.vars || theme).touchTarget,
}));
```

CSSテーマ変数のテーマでは、`theme.vars`が変数への参照を返すので、値はCSSでの上書きにも従います。そうでないテーマでは、テーマが長さの値そのものを持っています。

:::message
`theme.spacing()`は`touchTarget`と`iconSize`を解決しません。また、どちらも`enhanceDensity`をかけるまでは`undefined`です。
:::

### TypeScript

`enhanceDensity`が返すテーマには、`touchTarget`と`iconSize`の型が付いています。`styled`や`sx`のコールバックなど、どこでも`Theme`の型にこれらを持たせ、`theme.spacing()`の候補に段階の名前を出すには、アプリで密度の型を一度だけimportします。

```ts
import type {} from '@mui/material/themeDensityAugmentation';
```

これらの型がオプトインなのは、エンハンサーを使わないプロジェクトで、独自の`Theme`の拡張とスペーシングの型を変えずに保つためです。

## すべてのコンポーネント（All components）

コンポーネントを選ぶと、その寸法がスペーシングの尺度にどう対応するかが見られます。パディングの輪、子要素の間隔、コントロールが落ち着く高さを、それぞれレンダーされた要素から測り、それを生んだ段階の名前で示します。
