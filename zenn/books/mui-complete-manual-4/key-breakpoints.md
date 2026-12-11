---
title: "テーマのキー：breakpoints"
---

`breakpoints`は画面の幅の区切り（ブレークポイント）を決めるキーです。`xs`・`sm`・`md`・`lg`・`xl`の5つの名前に幅を割り当て、その幅からメディアクエリの文字を作る関数を持ちます。`sx`で`{ xs: 1, md: 2 }`のように幅ごとに値を書く書き方や、Grid、Container、`useMediaQuery`が、このキーを使います。同じ区切りでコンテナクエリを作る`containerQueries`も、この章で説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `breakpoints.keys` | `["xs","sm","md","lg","xl"]` | ライトと同じ | なし |
| `breakpoints.values.xs` | `0` | ライトと同じ | なし |
| `breakpoints.values.sm` | `600` | ライトと同じ | なし |
| `breakpoints.values.md` | `900` | ライトと同じ | なし |
| `breakpoints.values.lg` | `1200` | ライトと同じ | なし |
| `breakpoints.values.xl` | `1536` | ライトと同じ | なし |
| `breakpoints.up` | 関数 | 関数 | なし |
| `breakpoints.down` | 関数 | 関数 | なし |
| `breakpoints.between` | 関数 | 関数 | なし |
| `breakpoints.only` | 関数 | 関数 | なし |
| `breakpoints.not` | 関数 | 関数 | なし |
| `breakpoints.unit` | `px` | ライトと同じ | なし |
| `breakpoints.internal_mediaKeys` | `["@media (min-width:0px)","@media (min-width:600px)","@media (min-width:900px)","@media (min-width:1200px)","@media (min-width:1536px)"]` | ライトと同じ | なし |
| `containerQueries` | 関数 | 関数 | なし |

既定値はライトとダークで同じです。

## 区切りと関数の見本

次の見本は、上が`xs`から`xl`までの区間、下がそれぞれの関数が返すメディアクエリと、それが当てはまる幅の範囲です。目盛りの右端は1800pxです。

```html-embed
<div class="mui-demo"><div class="x0"><div><div class="x1"><div class="x2" style="--start: 0%; --end: 33.33333333333333%;">xs</div><div class="x3" style="--start: 33.33333333333333%; --end: 50%;">sm</div><div class="x2" style="--start: 50%; --end: 66.66666666666666%;">md</div><div class="x3" style="--start: 66.66666666666666%; --end: 85.33333333333334%;">lg</div><div class="x2" style="--start: 85.33333333333334%; --end: 100%;">xl</div></div><div class="x4"><span class="x5" style="--start: 0%;">0</span><span class="x5" style="--start: 33.33333333333333%;">600</span><span class="x5" style="--start: 50%;">900</span><span class="x5" style="--start: 66.66666666666666%;">1200</span><span class="x5" style="--start: 85.33333333333334%;">1536</span></div></div><div><code class="x6">up('md')</code><code class="x7">@media (min-width:900px)</code><div class="x8"><div class="x9" style="--start: 50%; --end: 100%;"></div></div></div><div><code class="x6">down('md')</code><code class="x7">@media (max-width:899.95px)</code><div class="x8"><div class="x9" style="--start: 0%; --end: 50%;"></div></div></div><div><code class="x6">between('sm', 'lg')</code><code class="x7">@media (min-width:600px) and (max-width:1199.95px)</code><div class="x8"><div class="x9" style="--start: 33.33333333333333%; --end: 66.66666666666666%;"></div></div></div><div><code class="x6">only('md')</code><code class="x7">@media (min-width:900px) and (max-width:1199.95px)</code><div class="x8"><div class="x9" style="--start: 50%; --end: 66.66666666666666%;"></div></div></div><div><code class="x6">not('md')</code><code class="x7">@media not all and (min-width:900px) and (max-width:1199.95px)</code><div class="x8"><div class="x9" style="--start: 0%; --end: 50%;"></div><div class="x9" style="--start: 66.66666666666666%; --end: 100%;"></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0,0,0,0.04);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255,255,255,0.08);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex}.x0{flex-direction:column;width:100%}.x1{flex-direction:row;height:32px}.x2,.x3{width:calc(var(--end) - var(--start));display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:500;color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main)}.x3{background-color:var(--mui-palette-primary-dark)}.x4,.x8{position:relative}.x4{height:20px}.x8{height:12px;background-color:var(--mui-palette-action-hover);border-radius:2px}.x5,.x6,.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x5{position:absolute;left:var(--start);top:2px;font-size:12px;font-family:monospace;border-left:1px solid;padding-left:calc(0.5 * var(--mui-spacing))}.x6,.x7{display:block}.x6{font-family:monospace;font-size:13px}.x7{margin-bottom:calc(0.5 * var(--mui-spacing));font-family:monospace;font-size:12px;color:var(--mui-palette-text-secondary);overflow-wrap:anywhere}.x9{position:absolute;top:0;bottom:0;left:var(--start);width:calc(var(--end) - var(--start));background-color:var(--mui-palette-primary-main);border-radius:2px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}</style>
```

:::details Ranges.tsx（コード、136行）
```tsx:Ranges.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { createTheme, styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const plain = createTheme();
const { keys, values } = plain.breakpoints;
// 目盛りの右端。xlより先も少し見せる
const MAX = 1800;
const pct = (px: number) => `${(Math.min(px, MAX) / MAX) * 100}%`;

// 各関数が当てはまる幅の範囲（[始まり, 終わり]）。終わりのMAXは「上限なし」
const ROWS: { call: string; query: string; ranges: [number, number][] }[] = [
  { call: "up('md')", query: plain.breakpoints.up('md'), ranges: [[900, MAX]] },
  { call: "down('md')", query: plain.breakpoints.down('md'), ranges: [[0, 900]] },
  { call: "between('sm', 'lg')", query: plain.breakpoints.between('sm', 'lg'), ranges: [[600, 1200]] },
  { call: "only('md')", query: plain.breakpoints.only('md'), ranges: [[900, 1200]] },
  { call: "not('md')", query: plain.breakpoints.not('md'), ranges: [[0, 900], [1200, MAX]] },
];

const SCALE_HEIGHT = 32;
const TICKS_HEIGHT = 20;
const TRACK_HEIGHT = 12;

// 区間や範囲の始まり（--start）と終わり（--end）は行のデータで決まるので、CSS変数で受け取る
const span = (start: number, end: number) => ({ '--start': pct(start), '--end': pct(end) }) as CSSProperties;

const BreakpointScale = styled(Stack)({
  height: SCALE_HEIGHT,
});

// xsからxlまでの区間。隣と見分けられるよう、1つおきに濃い色にする
const BreakpointSegment = styled('div', { shouldForwardProp: (prop) => prop !== 'alternate' })<{ alternate: boolean }>(({ theme }) => ({
  width: 'calc(var(--end) - var(--start))',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 13,
  fontWeight: theme.typography.fontWeightMedium,
  color: (theme.vars ?? theme).palette.primary.contrastText,
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
  variants: [{ props: { alternate: true }, style: { backgroundColor: (theme.vars ?? theme).palette.primary.dark } }],
}));

const TickRow = styled('div')({
  position: 'relative',
  height: TICKS_HEIGHT,
});

// 区間の始まりの幅（px）。等幅の12pxに当たるvariantが無いので、大きさをここで決める
const Tick = styled(Typography)(({ theme }) => ({
  position: 'absolute',
  left: 'var(--start)',
  top: 2,
  fontSize: 12,
  fontFamily: 'monospace',
  borderLeft: '1px solid',
  paddingLeft: theme.spacing(0.5),
})) as typeof Typography;

const QueryCall = styled(Typography)({
  display: 'block',
  fontFamily: 'monospace',
  fontSize: 13,
}) as typeof Typography;

const MediaQuery = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(0.5),
  fontFamily: 'monospace',
  fontSize: 12,
  color: (theme.vars ?? theme).palette.text.secondary,
  overflowWrap: 'anywhere',
})) as typeof Typography;

const RangeTrack = styled('div')(({ theme }) => ({
  position: 'relative',
  height: TRACK_HEIGHT,
  backgroundColor: (theme.vars ?? theme).palette.action.hover,
  // shape.borderRadiusは数か文字。数なら掛け、文字ならcalcにする
  borderRadius: typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * 0.5 : `calc(${theme.shape.borderRadius} * 0.5)`,
}));

const RangeFill = styled('div')(({ theme }) => ({
  position: 'absolute',
  top: 0,
  bottom: 0,
  left: 'var(--start)',
  width: 'calc(var(--end) - var(--start))',
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
  borderRadius: typeof theme.shape.borderRadius === 'number' ? theme.shape.borderRadius * 0.5 : `calc(${theme.shape.borderRadius} * 0.5)`,
}));

function Track({ ranges }: { ranges: [number, number][] }) {
  return (
    <RangeTrack>
      {ranges.map(([start, end]) => (
        <RangeFill key={start} style={span(start, end)} />
      ))}
    </RangeTrack>
  );
}

export default function Ranges() {
  return (
    <Stack spacing={2} sx={{ width: '100%' }}>
      <div>
        {/* xsからxlまでの区間を、幅の目盛りの上に並べる */}
        <BreakpointScale direction="row">
          {keys.map((key, index) => {
            const end = index + 1 < keys.length ? values[keys[index + 1]] : MAX;
            return (
              <BreakpointSegment key={key} alternate={index % 2 === 1} style={span(values[key], end)}>
                {key}
              </BreakpointSegment>
            );
          })}
        </BreakpointScale>
        <TickRow>
          {keys.map((key) => (
            <Tick key={key} component="span" style={{ '--start': pct(values[key]) } as CSSProperties}>
              {values[key]}
            </Tick>
          ))}
        </TickRow>
      </div>
      {ROWS.map((row) => (
        <div key={row.call}>
          <QueryCall component="code">{row.call}</QueryCall>
          <MediaQuery component="code">{row.query}</MediaQuery>
          <Track ranges={row.ranges} />
        </div>
      ))}
    </Stack>
  );
}
```
:::

## `breakpoints.keys`

ブレークポイントの名前を、幅の小さい順に並べた配列です。既定値は`["xs","sm","md","lg","xl"]`です。

`createTheme()`に`keys`を渡す必要はありません。`values`に渡した名前を、値の小さい順に並べ替えて作られます。名前を変えたいときは、`values`を変えます（下の「独自のブレークポイント」を見てください）。

## `breakpoints.values.xs`・`breakpoints.values.sm`・`breakpoints.values.md`・`breakpoints.values.lg`・`breakpoints.values.xl`

各ブレークポイントが始まる幅です。単位は`breakpoints.unit`（既定は`px`）です。区間は、その値以上、次のブレークポイントの値未満です。

| キー | 既定値 | 区間 |
| --- | --- | --- |
| `breakpoints.values.xs` | `0` | 0px以上、600px未満 |
| `breakpoints.values.sm` | `600` | 600px以上、900px未満 |
| `breakpoints.values.md` | `900` | 900px以上、1200px未満 |
| `breakpoints.values.lg` | `1200` | 1200px以上、1536px未満 |
| `breakpoints.values.xl` | `1536` | 1536px以上 |

### `breakpoints.values.xs`

いちばん狭い区間の始まりです。既定値は`0`です。`sx`で`{ xs: 1 }`と書くと`@media (min-width:0px)`の中に入るので、どの幅でも当たります。Dialogの`maxWidth="xs"`は、この値と444pxの大きいほうを最大の幅にします。

### `breakpoints.values.sm`

既定値は`600`です。v9.6.0の部品のスタイルでは、いちばん多く使われる区切りです。`theme.breakpoints.up('sm')`を使って、幅600px以上で次のように変わります。

- Toolbarの左右の余白が16pxから24pxになる。`mixins.toolbar`の高さが56pxから64pxになる
- Containerの左右の余白（`disableGutters`でないとき）が16pxから24pxになる
- Snackbarの画面の端からの距離が8pxから24pxになる。`anchorOrigin.horizontal`が`center`のときは、画面の幅いっぱいでなく中央に置かれる。SnackbarContentは横に広がらず、最小の幅が288pxになる
- MenuItem（`dense`でないもの）の最小の高さが48pxから`auto`になる
- Autocompleteの候補の行の最小の高さが48pxから`auto`になる

TablePaginationのツールバーも`up('sm')`のスタイルを書いていますが、値は600px未満のときと同じです。Toolbarの`mixins.toolbar`の高さを打ち消すためのものです。

Tabsは、`allowScrollButtonsMobile`を付けていないとき、`theme.breakpoints.down('sm')`（幅600px未満）でスクロールのボタンを隠します。Dialogの`maxWidth="sm"`は、最大の幅が600pxになります。

### `breakpoints.values.md`

既定値は`900`です。Dialogの`maxWidth="md"`の最大の幅、Containerの`maxWidth="md"`の最大の幅がこの値になります。

### `breakpoints.values.lg`

既定値は`1200`です。Dialogの`maxWidth="lg"`とContainerの`maxWidth="lg"`の最大の幅になります。

### `breakpoints.values.xl`

既定値は`1536`です。いちばん広い区間の始まりで、上限はありません。Dialogの`maxWidth="xl"`とContainerの`maxWidth="xl"`の最大の幅になります。

Dialogは`xs`以外の各ブレークポイントについて、`scroll="body"`のとき、その幅に左右の余白64pxを足した幅より狭い画面で、最大の幅を`calc(100% - 64px)`にします。

## `breakpoints.unit`

`values`の数に付ける単位です。既定値は`'px'`です。`up`・`down`・`between`・`only`・`not`が作るメディアクエリと、Dialog・Containerの最大の幅に、この単位が付きます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  breakpoints: {
    unit: 'rem',
    values: { xs: 0, sm: 40, md: 60, lg: 80, xl: 96 },
  },
});

theme.breakpoints.up('sm'); // '@media (min-width:40rem)'
theme.breakpoints.down('md'); // '@media (max-width:59.95rem)'
```

## `breakpoints.up`

`up(key)`はそのブレークポイント以上の幅に当たるメディアクエリを返します。名前のほかに、数も渡せます。単位の付いた文字（`'40em'`）は、実行すると`'@media (min-width:40em)'`を返しますが、TypeScriptの型（`Breakpoint | number`）が通りません。

| 呼び方 | 戻り値 |
| --- | --- |
| `up('md')` | `'@media (min-width:900px)'` |
| `up(700)` | `'@media (min-width:700px)'` |

`styled`や`styleOverrides`の中で、オブジェクトのキーとして使います。

```ts
import { styled } from '@mui/material/styles';

const TaskList = styled('ul')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  [theme.breakpoints.up('md')]: {
    gridTemplateColumns: '1fr 1fr',
  },
}));
```

`useMediaQuery(theme.breakpoints.up('md'))`のように、JavaScriptで幅を判定するときにも使えます。

## `breakpoints.down`

`down(key)`はそのブレークポイント未満の幅に当たるメディアクエリを返します。`up`と重ならないように、値から`0.05`を引いた幅を上限にします。

| 呼び方 | 戻り値 |
| --- | --- |
| `down('md')` | `'@media (max-width:899.95px)'` |
| `down(500)` | `'@media (max-width:499.95px)'` |

引く量は、`createTheme()`の`breakpoints.step`（既定は`5`）を100で割った値です。`step: 1`にすると`down('md')`は`'@media (max-width:899.99px)'`になります。`step`はテーマのキーとしては残りません。

## `breakpoints.between`

`between(start, end)`は、`start`以上、`end`未満の幅に当たるメディアクエリを返します。

| 呼び方 | 戻り値 |
| --- | --- |
| `between('sm', 'lg')` | `'@media (min-width:600px) and (max-width:1199.95px)'` |
| `between(600, 'lg')` | `'@media (min-width:600px) and (max-width:1199.95px)'` |

## `breakpoints.only`

`only(key)`はそのブレークポイントの区間だけに当たるメディアクエリを返します。`between(key, 次のキー)`と同じです。最後のキーのときは`up(key)`と同じです。

| 呼び方 | 戻り値 |
| --- | --- |
| `only('md')` | `'@media (min-width:900px) and (max-width:1199.95px)'` |
| `only('xl')` | `'@media (min-width:1536px)'` |

## `breakpoints.not`

`not(key)`はそのブレークポイントの区間を除いた幅に当たるメディアクエリを返します。

| 呼び方 | 戻り値 |
| --- | --- |
| `not('xs')` | `'@media (min-width:600px)'`（`up('sm')`と同じ） |
| `not('md')` | `'@media not all and (min-width:900px) and (max-width:1199.95px)'` |
| `not('xl')` | `'@media (max-width:1535.95px)'`（`down('xl')`と同じ） |

## `breakpoints.internal_mediaKeys`

各ブレークポイントの`up()`の戻り値を、小さい順に並べた配列です。既定値は次のとおりです。

```json
["@media (min-width:0px)", "@media (min-width:600px)", "@media (min-width:900px)", "@media (min-width:1200px)", "@media (min-width:1536px)"]
```

`@mui/system`が内部で使う値です。`sx`で幅ごとに書いた値を、狭い幅から広い幅の順にCSSへ並べるために使います。型の宣言には「Do not document」と書かれていて、アプリから読むことは想定されていません。`createTheme()`に渡す必要もありません。`values`から作られます。

## `containerQueries`

`containerQueries`は、`breakpoints`と同じ区切りで、メディアクエリの代わりにコンテナクエリ（`@container`）を作る関数です。`up`・`down`・`between`・`only`・`not`の5つの関数を持ち、名前を渡して呼ぶと、その名前のコンテナを対象にした同じ5つの関数を返します。

| 呼び方 | 戻り値 |
| --- | --- |
| `containerQueries.up('md')` | `'@container (min-width:900px)'` |
| `containerQueries.between('sm', 'md')` | `'@container (min-width:600px) and (max-width:899.95px)'` |
| `containerQueries('sidebar').down('sm')` | `'@container sidebar (max-width:599.95px)'` |
| `containerQueries.not('md')` | `'@container (width<900px) or (width>1199.95px)'` |

`@container`では`not all and`が使えないので、`not()`は`width<`と`width>`を`or`でつないだ形に書き換えます。

コンテナクエリは、祖先の要素に`container-type`を付けたときだけ当たります。

```tsx
import { styled } from '@mui/material/styles';

// 幅を測られる側の要素。中のコンテナクエリは、この要素の幅で切り替わる
const TaskPane = styled('div')({ containerType: 'inline-size' });

const TaskList = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  [theme.containerQueries.up('sm')]: {
    flexDirection: 'row',
  },
}));

<TaskPane>
  <TaskList>{/* タスクの一覧 */}</TaskList>
</TaskPane>;
```

1か所だけの調整を`sx`で書くときは、`@`で始まるキーで短く書けます。`@sm`はブレークポイントの値、`@600`は数、`@600/sidebar`は名前のコンテナを対象にします。

```tsx
import Box from '@mui/material/Box';

<Box sx={{ flexDirection: { '@': 'column', '@sm': 'row' }, p: { '@600/sidebar': 2 } }} />
// @container (min-width:0px) { flex-direction: column }
// @container (min-width:600px) { flex-direction: row }
// @container sidebar (min-width:600px) { padding: 16px }
```

v9.6.0の部品のスタイルで`containerQueries`を使っているところはありません。

## 変え方

区切りの幅を変えるときは、`values`の5つをすべて渡します。`values`は一部だけを渡すと、渡さなかった名前が無くなります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  breakpoints: {
    values: { xs: 0, sm: 480, md: 768, lg: 1024, xl: 1440 },
  },
});

theme.breakpoints.up('sm'); // '@media (min-width:480px)'
```

値を変えると、`sx`の幅ごとの値、Grid、Container、Dialogの`maxWidth`、上の`sm`の節に挙げた部品の切り替わる幅が、すべて変わります。

### 独自のブレークポイント

名前を変えるときは、`values`に新しい名前を書き、`BreakpointOverrides`の型を広げます。`false`にした名前は型から消え、`true`にした名前が足されます。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xs: false;
    sm: false;
    md: false;
    lg: false;
    xl: false;
    mobile: true;
    tablet: true;
    laptop: true;
    desktop: true;
  }
}

const theme = createTheme({
  breakpoints: {
    values: { mobile: 0, tablet: 640, laptop: 1024, desktop: 1280 },
  },
});

theme.breakpoints.keys; // ['mobile', 'tablet', 'laptop', 'desktop']
theme.breakpoints.up('tablet'); // '@media (min-width:640px)'
```

部品のスタイルの中には、`theme.breakpoints.up('sm')`のように既定の名前を直接書いているものがあります。名前を変えると、`values.sm`が無いので、`up('sm')`は`'@media (min-width:sm)'`、`down('sm')`は`'@media (max-width:NaNpx)'`という文字になり、そのスタイルは当たらなくなります。既定の名前を残したまま名前を足すほうが、部品の挙動は変わりません。

## 型

`breakpoints`の型は`Breakpoints`、`createTheme()`に渡すときの型は`BreakpointsOptions`です。どちらも`@mui/system`で宣言されています。

```ts
type Breakpoint = OverridableStringUnion<'xs' | 'sm' | 'md' | 'lg' | 'xl', BreakpointOverrides>;

interface Breakpoints {
  keys: Breakpoint[];
  values: { [key in Breakpoint]: number };
  up: (key: Breakpoint | number) => string;
  down: (key: Breakpoint | number) => string;
  between: (start: Breakpoint | number, end: Breakpoint | number) => string;
  only: (key: Breakpoint) => string;
  not: (key: Breakpoint) => string;
  unit?: string | undefined;
  internal_mediaKeys: string[];
}

interface BreakpointsOptions extends Partial<Breakpoints> {
  step?: number | undefined;
  unit?: string | undefined;
}

interface ContainerQueries {
  up: Breakpoints['up'];
  down: Breakpoints['down'];
  between: Breakpoints['between'];
  only: Breakpoints['only'];
  not: Breakpoints['not'];
}

interface CssContainerQueries {
  containerQueries: ((name: string) => ContainerQueries) & ContainerQueries;
}
```
