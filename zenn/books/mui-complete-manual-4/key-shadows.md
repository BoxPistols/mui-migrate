---
title: "テーマのキー：shadows"
---

`shadows`は部品の影を決めるキーです。25個の`box-shadow`の値を並べた配列で、0番めが影なし、数が大きいほど影が大きく広がります。Paperの`elevation`の数は、この配列の何番めを使うかを表します。値はMaterial UI v9.6.0の既定のテーマのものです。

## `shadows`

### 何を決める値か

`theme.shadows[n]`が、`n`番めの影の`box-shadow`の値です。既定値はライトとダークで同じです。1番めから24番めは、3つの影を重ねた値です。

- 1つめ：まっすぐ下に落ちる、濃さ`0.2`の影
- 2つめ：少しぼかした、濃さ`0.14`の影
- 3つめ：大きくぼかした、濃さ`0.12`の影

数が大きくなるにつれて、3つの影のずれとぼかしが大きくなります。

| 段 | 値 |
| --- | --- |
| 0 | `none` |
| 1 | `0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)` |
| 2 | `0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)` |
| 3 | `0px 3px 3px -2px rgba(0,0,0,0.2),0px 3px 4px 0px rgba(0,0,0,0.14),0px 1px 8px 0px rgba(0,0,0,0.12)` |
| 4 | `0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12)` |
| 5 | `0px 3px 5px -1px rgba(0,0,0,0.2),0px 5px 8px 0px rgba(0,0,0,0.14),0px 1px 14px 0px rgba(0,0,0,0.12)` |
| 6 | `0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)` |
| 7 | `0px 4px 5px -2px rgba(0,0,0,0.2),0px 7px 10px 1px rgba(0,0,0,0.14),0px 2px 16px 1px rgba(0,0,0,0.12)` |
| 8 | `0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12)` |
| 9 | `0px 5px 6px -3px rgba(0,0,0,0.2),0px 9px 12px 1px rgba(0,0,0,0.14),0px 3px 16px 2px rgba(0,0,0,0.12)` |
| 10 | `0px 6px 6px -3px rgba(0,0,0,0.2),0px 10px 14px 1px rgba(0,0,0,0.14),0px 4px 18px 3px rgba(0,0,0,0.12)` |
| 11 | `0px 6px 7px -4px rgba(0,0,0,0.2),0px 11px 15px 1px rgba(0,0,0,0.14),0px 4px 20px 3px rgba(0,0,0,0.12)` |
| 12 | `0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12)` |
| 13 | `0px 7px 8px -4px rgba(0,0,0,0.2),0px 13px 19px 2px rgba(0,0,0,0.14),0px 5px 24px 4px rgba(0,0,0,0.12)` |
| 14 | `0px 7px 9px -4px rgba(0,0,0,0.2),0px 14px 21px 2px rgba(0,0,0,0.14),0px 5px 26px 4px rgba(0,0,0,0.12)` |
| 15 | `0px 8px 9px -5px rgba(0,0,0,0.2),0px 15px 22px 2px rgba(0,0,0,0.14),0px 6px 28px 5px rgba(0,0,0,0.12)` |
| 16 | `0px 8px 10px -5px rgba(0,0,0,0.2),0px 16px 24px 2px rgba(0,0,0,0.14),0px 6px 30px 5px rgba(0,0,0,0.12)` |
| 17 | `0px 8px 11px -5px rgba(0,0,0,0.2),0px 17px 26px 2px rgba(0,0,0,0.14),0px 6px 32px 5px rgba(0,0,0,0.12)` |
| 18 | `0px 9px 11px -5px rgba(0,0,0,0.2),0px 18px 28px 2px rgba(0,0,0,0.14),0px 7px 34px 6px rgba(0,0,0,0.12)` |
| 19 | `0px 9px 12px -6px rgba(0,0,0,0.2),0px 19px 29px 2px rgba(0,0,0,0.14),0px 7px 36px 6px rgba(0,0,0,0.12)` |
| 20 | `0px 10px 13px -6px rgba(0,0,0,0.2),0px 20px 31px 3px rgba(0,0,0,0.14),0px 8px 38px 7px rgba(0,0,0,0.12)` |
| 21 | `0px 10px 13px -6px rgba(0,0,0,0.2),0px 21px 33px 3px rgba(0,0,0,0.14),0px 8px 40px 7px rgba(0,0,0,0.12)` |
| 22 | `0px 10px 14px -6px rgba(0,0,0,0.2),0px 22px 35px 3px rgba(0,0,0,0.14),0px 8px 42px 7px rgba(0,0,0,0.12)` |
| 23 | `0px 11px 14px -7px rgba(0,0,0,0.2),0px 23px 36px 3px rgba(0,0,0,0.14),0px 9px 44px 8px rgba(0,0,0,0.12)` |
| 24 | `0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)` |

次の見本は、25段を同じ大きさの箱に順に当てたものです。見本の`ShadowTile`は、`styled()`の中で`shadows`の配列から段の値を読んでいます。1か所だけの調整では、`sx`に`boxShadow: 3`のように数を書くと、`theme.shadows[3]`の値になります。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1">0</div><div class="x2">1</div><div class="x3">2</div><div class="x4">3</div><div class="x5">4</div><div class="x6">5</div><div class="x7">6</div><div class="x8">7</div><div class="x9">8</div><div class="xa">9</div><div class="xb">10</div><div class="xc">11</div><div class="xd">12</div><div class="xe">13</div><div class="xf">14</div><div class="xg">15</div><div class="xh">16</div><div class="xi">17</div><div class="xj">18</div><div class="xk">19</div><div class="xl">20</div><div class="xm">21</div><div class="xn">22</div><div class="xo">23</div><div class="xp">24</div></div></div><style>:root{--mui-spacing:8px;--mui-shadows-0:none;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-3:0px 3px 3px -2px rgba(0,0,0,0.2),0px 3px 4px 0px rgba(0,0,0,0.14),0px 1px 8px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-5:0px 3px 5px -1px rgba(0,0,0,0.2),0px 5px 8px 0px rgba(0,0,0,0.14),0px 1px 14px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-7:0px 4px 5px -2px rgba(0,0,0,0.2),0px 7px 10px 1px rgba(0,0,0,0.14),0px 2px 16px 1px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12);--mui-shadows-9:0px 5px 6px -3px rgba(0,0,0,0.2),0px 9px 12px 1px rgba(0,0,0,0.14),0px 3px 16px 2px rgba(0,0,0,0.12);--mui-shadows-10:0px 6px 6px -3px rgba(0,0,0,0.2),0px 10px 14px 1px rgba(0,0,0,0.14),0px 4px 18px 3px rgba(0,0,0,0.12);--mui-shadows-11:0px 6px 7px -4px rgba(0,0,0,0.2),0px 11px 15px 1px rgba(0,0,0,0.14),0px 4px 20px 3px rgba(0,0,0,0.12);--mui-shadows-12:0px 7px 8px -4px rgba(0,0,0,0.2),0px 12px 17px 2px rgba(0,0,0,0.14),0px 5px 22px 4px rgba(0,0,0,0.12);--mui-shadows-13:0px 7px 8px -4px rgba(0,0,0,0.2),0px 13px 19px 2px rgba(0,0,0,0.14),0px 5px 24px 4px rgba(0,0,0,0.12);--mui-shadows-14:0px 7px 9px -4px rgba(0,0,0,0.2),0px 14px 21px 2px rgba(0,0,0,0.14),0px 5px 26px 4px rgba(0,0,0,0.12);--mui-shadows-15:0px 8px 9px -5px rgba(0,0,0,0.2),0px 15px 22px 2px rgba(0,0,0,0.14),0px 6px 28px 5px rgba(0,0,0,0.12);--mui-shadows-16:0px 8px 10px -5px rgba(0,0,0,0.2),0px 16px 24px 2px rgba(0,0,0,0.14),0px 6px 30px 5px rgba(0,0,0,0.12);--mui-shadows-17:0px 8px 11px -5px rgba(0,0,0,0.2),0px 17px 26px 2px rgba(0,0,0,0.14),0px 6px 32px 5px rgba(0,0,0,0.12);--mui-shadows-18:0px 9px 11px -5px rgba(0,0,0,0.2),0px 18px 28px 2px rgba(0,0,0,0.14),0px 7px 34px 6px rgba(0,0,0,0.12);--mui-shadows-19:0px 9px 12px -6px rgba(0,0,0,0.2),0px 19px 29px 2px rgba(0,0,0,0.14),0px 7px 36px 6px rgba(0,0,0,0.12);--mui-shadows-20:0px 10px 13px -6px rgba(0,0,0,0.2),0px 20px 31px 3px rgba(0,0,0,0.14),0px 8px 38px 7px rgba(0,0,0,0.12);--mui-shadows-21:0px 10px 13px -6px rgba(0,0,0,0.2),0px 21px 33px 3px rgba(0,0,0,0.14),0px 8px 40px 7px rgba(0,0,0,0.12);--mui-shadows-22:0px 10px 14px -6px rgba(0,0,0,0.2),0px 22px 35px 3px rgba(0,0,0,0.14),0px 8px 42px 7px rgba(0,0,0,0.12);--mui-shadows-23:0px 11px 14px -7px rgba(0,0,0,0.2),0px 23px 36px 3px rgba(0,0,0,0.14),0px 9px 44px 8px rgba(0,0,0,0.12);--mui-shadows-24:0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(auto-fill,minmax(64px,1fr));gap:calc(3 * var(--mui-spacing));padding:calc(2 * var(--mui-spacing));background-color:var(--mui-palette-background-default);color:var(--mui-palette-text-primary)}.x1,.x2,.x3,.x4,.x5,.x6,.x7,.x8,.x9,.xa,.xb,.xc,.xd,.xe,.xf,.xg,.xh,.xi,.xj,.xk,.xl,.xm,.xn,.xo,.xp{height:56px;display:flex;align-items:center;justify-content:center;border-radius:4px;background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);font-size:14px}.x1{box-shadow:var(--mui-shadows-0)}.x2{box-shadow:var(--mui-shadows-1)}.x3{box-shadow:var(--mui-shadows-2)}.x4{box-shadow:var(--mui-shadows-3)}.x5{box-shadow:var(--mui-shadows-4)}.x6{box-shadow:var(--mui-shadows-5)}.x7{box-shadow:var(--mui-shadows-6)}.x8{box-shadow:var(--mui-shadows-7)}.x9{box-shadow:var(--mui-shadows-8)}.xa{box-shadow:var(--mui-shadows-9)}.xb{box-shadow:var(--mui-shadows-10)}.xc{box-shadow:var(--mui-shadows-11)}.xd{box-shadow:var(--mui-shadows-12)}.xe{box-shadow:var(--mui-shadows-13)}.xf{box-shadow:var(--mui-shadows-14)}.xg{box-shadow:var(--mui-shadows-15)}.xh{box-shadow:var(--mui-shadows-16)}.xi{box-shadow:var(--mui-shadows-17)}.xj{box-shadow:var(--mui-shadows-18)}.xk{box-shadow:var(--mui-shadows-19)}.xl{box-shadow:var(--mui-shadows-20)}.xm{box-shadow:var(--mui-shadows-21)}.xn{box-shadow:var(--mui-shadows-22)}.xo{box-shadow:var(--mui-shadows-23)}.xp{box-shadow:var(--mui-shadows-24)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details AllShadows.tsx（コード、42行）
```tsx:AllShadows.tsx
import { styled } from '@mui/material/styles';

// shadowsの25段を、同じ大きさの箱に順に当てる。sxのboxShadow: nも、同じtheme.shadows[n]になる
const LEVELS = Array.from({ length: 25 }, (_, index) => index);

const TILE_MIN_WIDTH = 64;
const TILE_HEIGHT = 56;

const ShadowGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(${TILE_MIN_WIDTH}px, 1fr))`,
  gap: theme.spacing(3),
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

const ShadowTile = styled('div', { shouldForwardProp: (prop) => prop !== 'level' })<{ level: number }>(({ theme }) => ({
  height: TILE_HEIGHT,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.paper,
  color: (theme.vars ?? theme).palette.text.primary,
  fontSize: 14,
  // 段ごとの影をvariantsにする。levelに合う1つだけが当たる
  variants: (theme.vars ?? theme).shadows.map((shadow, level) => ({ props: { level }, style: { boxShadow: shadow } })),
}));

export default function AllShadows() {
  return (
    <ShadowGrid>
      {LEVELS.map((level) => (
        <ShadowTile key={level} level={level}>
          {level}
        </ShadowTile>
      ))}
    </ShadowGrid>
  );
}
```
:::

### どの部品が何段めを使うか

v9.6.0の部品のソースで`shadows`を読んでいるところと、Paperの`elevation`の既定値をまとめました。Paperの上に作られた部品は、`elevation`の段の影になります。

| 部品 | 段 | 決まり方 |
| --- | --- | --- |
| Paper | 1 | `elevation`の既定値が`1`。`variant="outlined"`のときは影なし |
| Card | 1、`raised`のとき8 | Paperの`elevation` |
| Accordion | 1 | Paperの`elevation`の既定値 |
| Autocompleteの候補の一覧 | 1 | Paperの`elevation`の既定値 |
| AppBar | 4 | Paperの`elevation`を`4`にしている |
| SnackbarContent（Snackbar） | 6 | Paperの`elevation`を`6`にしている |
| Popover、Menu、Selectの一覧 | 8 | Popoverの`elevation`の既定値が`8`。MenuとSelectはPopoverを使う |
| Drawer | 16 | `variant="temporary"`のときの`elevation`の既定値が`16`。`persistent`と`permanent`では`0` |
| Dialog | 24 | Paperの`elevation`を`24`にしている |
| Alert、MobileStepper | 0 | Paperの`elevation`を`0`にしている |
| Button（`variant="contained"`） | 2、ポインターを乗せると4、押すと8、キーボードのフォーカスで6、無効で0 | `disableElevation`を付けると、どの状態でも影なし |
| ButtonGroup（`variant="contained"`） | 2 | グループの外側に1つの影。中のButtonの影は消す |
| Fab | 6、押すと12、キーボードのフォーカスで6、無効で0 | |
| Chip（クリックできるもの） | 押している間1 | |
| Switch | 1 | つまみの影 |
| Slider | 2 | つまみの`::before`の影 |
| SpeedDialAction | 1 | `tooltipOpen`のときに並ぶラベルの影 |
| Breadcrumbs | 押している間0 | 省略の印（`…`）のボタン |

Tooltip、Badge、Chipの通常の状態には影がありません。

次の見本は、部品ごとの影を並べたものです。Menu、Drawer、Dialogは別の場所に描かれて見本に出ないので、同じ段のPaperで代わりに見せています。

```html-embed
<div class="mui-demo"><div class="x2"><div><code class="x3">Paper (1)</code><div class="x4" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);">Today: 3 tasks</div></div><div><code class="x3">Card (1) / raised (8)</code><div class="x5"><div class="x6" style="--Paper-shadow: var(--mui-shadows-1); --Paper-overlay: var(--mui-overlays-1);"><div class="x7">Draft</div></div><div class="x6" style="--Paper-shadow: var(--mui-shadows-8); --Paper-overlay: var(--mui-overlays-8);"><div class="x7">Pinned</div></div></div></div><div><code class="x3">Button contained (2)</code><span class="x0" role="button" style="text-align: center;">Add task</span></div><div><code class="x3">AppBar (4)</code><header class="x1" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><div class="x8">Tasks</div></header></div><div><code class="x3">Fab (6)</code><span class="x9" aria-label="Add task" role="button" style="text-align: center;"><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span></div><div><code class="x3">SnackbarContent (6)</code><div class="xb" role="alert" style="--Paper-shadow: var(--mui-shadows-6); --Paper-overlay: var(--mui-overlays-6);"><div class="xc">Task saved</div></div></div><div><code class="x3">Menu, Popover (8)</code><div class="x4" style="--Paper-shadow: var(--mui-shadows-8); --Paper-overlay: var(--mui-overlays-8);">Sort by date</div></div><div><code class="x3">Drawer temporary (16)</code><div class="x4" style="--Paper-shadow: var(--mui-shadows-16); --Paper-overlay: var(--mui-overlays-16);">Filters</div></div><div><code class="x3">Dialog (24)</code><div class="x4" style="--Paper-shadow: var(--mui-shadows-24); --Paper-overlay: var(--mui-overlays-24);">Delete this task?</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-8:0px 5px 5px -3px rgba(0,0,0,0.2),0px 8px 10px 1px rgba(0,0,0,0.14),0px 3px 14px 2px rgba(0,0,0,0.12);--mui-shadows-16:0px 8px 10px -5px rgba(0,0,0,0.2),0px 16px 24px 2px rgba(0,0,0,0.14),0px 6px 30px 5px rgba(0,0,0,0.12);--mui-shadows-24:0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12);--mui-zIndex-fab:1050}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-SnackbarContent-bg:rgb(50,50,50);--mui-palette-SnackbarContent-color:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-AppBar-darkBg:var(--mui-palette-background-paper,#121212);--mui-palette-AppBar-darkColor:var(--mui-palette-text-primary,#fff);--mui-palette-SnackbarContent-bg:rgb(250,250,250);--mui-palette-SnackbarContent-color:rgba(0,0,0,0.87);--mui-overlays-1:linear-gradient(rgba(255 255 255 / 0.051),rgba(255 255 255 / 0.051));--mui-overlays-4:linear-gradient(rgba(255 255 255 / 0.092),rgba(255 255 255 / 0.092));--mui-overlays-6:linear-gradient(rgba(255 255 255 / 0.108),rgba(255 255 255 / 0.108));--mui-overlays-8:linear-gradient(rgba(255 255 255 / 0.119),rgba(255 255 255 / 0.119));--mui-overlays-16:linear-gradient(rgba(255 255 255 / 0.147),rgba(255 255 255 / 0.147));--mui-overlays-24:linear-gradient(rgba(255 255 255 / 0.165),rgba(255 255 255 / 0.165));color-scheme:dark}.x0{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.x1{--AppBar-background:var(--mui-palette-primary-main);--AppBar-color:var(--mui-palette-primary-contrastText);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:100%;display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:calc(3 * var(--mui-spacing));padding:calc(2 * var(--mui-spacing));background-color:var(--mui-palette-background-default);color:var(--mui-palette-text-primary)}.x3{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:var(--mui-spacing);font-family:monospace;font-size:12px;color:var(--mui-palette-text-secondary)}.x4,.x6,.xb{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay)}.x4{padding:calc(2 * var(--mui-spacing))}.x6{overflow:hidden}.xb{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-SnackbarContent-color);background-color:var(--mui-palette-SnackbarContent-bg);display:flex;align-items:center;flex-wrap:wrap;padding:6px 16px;flex-grow:1}.x5{display:flex;flex-direction:row}.x7{padding:16px}.x8{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:48px}.x9{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);width:48px;height:48px;color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main)}.xa{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xc{padding:8px 0}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5>:not(style):not(style){margin:0}.x5>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}.x7:last-child{padding-bottom:24px}*:where([data-theme="dark"]) .x1{background-color:var(--mui-palette-AppBar-darkBg,var(--AppBar-background));color:var(--mui-palette-AppBar-darkColor,var(--AppBar-color))}@media (min-width:600px){.x8{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:600px){.xb{flex-grow:initial;min-width:288px}}</style>
```

:::details ComponentShadows.tsx（コード、92行）
```tsx:ComponentShadows.tsx
import AddIcon from '@mui/icons-material/Add';
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Fab from '@mui/material/Fab';
import Paper from '@mui/material/Paper';
import SnackbarContent from '@mui/material/SnackbarContent';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography, { type TypographyProps } from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const CELL_MIN_WIDTH = 190;

const ShadowGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(${CELL_MIN_WIDTH}px, 1fr))`,
  gap: theme.spacing(3),
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 部品の名前と影の段は等幅で見せる。等幅の12pxに当たるvariantが無いので、大きさをここで決める
const Label = styled((props: TypographyProps) => <Typography component="code" {...props} />)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  fontSize: 12,
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 部品ごとの影の段。Menu・Dialog・Drawerは別の場所へ描くので、同じ段のPaperで代わりに見せる
const Sheet = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(2),
}));

export default function ComponentShadows() {
  return (
    <ShadowGrid>
      <div>
        <Label>Paper (1)</Label>
        <Sheet>Today: 3 tasks</Sheet>
      </div>
      <div>
        <Label>Card (1) / raised (8)</Label>
        <Stack direction="row" spacing={2}>
          <Card>
            <CardContent>Draft</CardContent>
          </Card>
          <Card raised>
            <CardContent>Pinned</CardContent>
          </Card>
        </Stack>
      </div>
      <div>
        <Label>Button contained (2)</Label>
        <Button variant="contained">Add task</Button>
      </div>
      <div>
        <Label>AppBar (4)</Label>
        <AppBar position="static">
          <Toolbar variant="dense">Tasks</Toolbar>
        </AppBar>
      </div>
      <div>
        <Label>Fab (6)</Label>
        <Fab color="primary" size="medium" aria-label="Add task">
          <AddIcon />
        </Fab>
      </div>
      <div>
        <Label>SnackbarContent (6)</Label>
        <SnackbarContent message="Task saved" />
      </div>
      <div>
        <Label>Menu, Popover (8)</Label>
        <Sheet elevation={8}>Sort by date</Sheet>
      </div>
      <div>
        <Label>Drawer temporary (16)</Label>
        <Sheet elevation={16}>Filters</Sheet>
      </div>
      <div>
        <Label>Dialog (24)</Label>
        <Sheet elevation={24}>Delete this task?</Sheet>
      </div>
    </ShadowGrid>
  );
}
```
:::

:::message
ダークのとき、`elevation`のあるPaperには影に加えて、段に応じた白の半透明の色が地に重なります。段が大きいほど、地が明るく見えます。この色は`shadows`では決まりません。CSSテーマ変数を使うテーマでは`palette`の隣の`overlays`で決まり、使わないテーマではPaperが`elevation`からその場で計算します。
:::

### 変え方

`shadows`を渡すときは、25個の値をすべて並べた配列を渡します。型が25個の組（タプル）なので、数が足りないと型の誤りになります。また、Paperは`theme.shadows[elevation]`が無いと、開発用のビルドで誤りを出します。

影をすべて消すテーマは、次のように書けます。

```ts
import { createTheme } from '@mui/material/styles';
import type { Shadows } from '@mui/material/styles';

const theme = createTheme({
  shadows: Array(25).fill('none') as Shadows,
});
```

既定の影の一部だけを変えるときは、既定のテーマの配列を写してから書き換えます。

```ts
import { createTheme } from '@mui/material/styles';
import type { Shadows } from '@mui/material/styles';

const base = createTheme();
const shadows = [...base.shadows] as Shadows;
shadows[1] = '0px 1px 3px rgba(0,0,0,0.12)';

const theme = createTheme({ shadows });
```

`shadows`を変えると、上の表の部品の影がすべて変わります。特定の部品だけ変えるときは、`components`でその部品の`boxShadow`を書きます。

### CSSテーマ変数を有効にしたとき

`cssVariables: true`にすると、段ごとに`--mui-shadows-0`から`--mui-shadows-24`までのCSS変数が作られます。部品のスタイルは`theme.vars.shadows[n]`を読むので、`var(--mui-shadows-2, …)`の形になります。`sx`の`boxShadow: 3`も`var(--mui-shadows-3, …)`になります。

## 型

`shadows`の型は`Shadows`です。0番めが`'none'`の、25個の文字の組です。

```ts
type Shadows = [
  'none',
  string, string, string, string, string, string, string, string,
  string, string, string, string, string, string, string, string,
  string, string, string, string, string, string, string, string,
];
```
