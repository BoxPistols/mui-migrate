---
title: "実践：RowやCenterのような部品を切り出す"
---

Tailwind CSSでは、`flex items-center gap-2`のような並べ方を、短いクラスの組み合わせで書きます。MUIで同じ並べ方を毎回`sx`に書くと、1つの並べ方に3〜4行かかります。この章を読むと、よく使う並べ方を`Row`・`Column`・`Center`・`Spacer`・`Cluster`のような小さな部品にまとめ、画面の区切りになる`PageHeader`・`Panel`・`Section`・`FormRow`のような部品を、テーマと分担して作れるようになります。

## 同じ並べ方を毎回書いたときと、部品にしたとき

タスクの一覧の1行を、`sx`だけで書くと次のようになります。

```tsx
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';

export function TaskRow() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, p: 1.5 }}>
      <Avatar>A</Avatar>
      <Typography noWrap sx={{ minWidth: 0 }}>
        Write tests
      </Typography>
      <Box sx={{ flex: '1 1 auto' }} />
      <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 0.5 }}>
        <Chip label="backend" size="small" />
        <Chip label="ci" size="small" />
      </Box>
    </Box>
  );
}
```

この章で作る部品を使うと、同じ行は次のように書けます。並べ方は部品の名前で読め、`sx`には並べ方以外のこと（余白や枠）だけが残ります。

```tsx
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { Cluster, Row, Spacer } from './layout';

export function TaskRow() {
  return (
    <Row gap={1.5} sx={{ p: 1.5 }}>
      <Avatar>A</Avatar>
      <Typography noWrap sx={{ minWidth: 0 }}>
        Write tests
      </Typography>
      <Spacer />
      <Cluster gap={0.5}>
        <Chip label="backend" size="small" />
        <Chip label="ci" size="small" />
      </Cluster>
    </Row>
  );
}
```

## 公式の部品との使い分け

部品を作る前に、MUIにすでにある4つの部品の役割を確かめます。どれもv9.6.0の`@mui/material`にあります。

| 部品 | 役割 | 向いている使い方 |
| --- | --- | --- |
| Box | `sx`を受け取る`div`。`component`で要素を変えられる | 1か所だけのスタイル |
| Stack | 子を1つの向きに並べ、間をあける。`direction`・`spacing`・`divider`・`useFlexGap`のprop | 縦や横の1列 |
| Grid | 12列（`columns`で変えられる）の中で、子が何列を占めるかを画面の幅ごとに決める | 画面の幅で列の数が変わる配置 |
| Container | 中身を横の中央に置き、最大の幅（`maxWidth`、既定値は`'lg'`）と左右の余白を付ける | ページの外枠 |

Stackの説明は公式の「Stack」のページ（https://mui.com/material-ui/react-stack/ ）、Gridは「Grid」のページ（https://mui.com/material-ui/react-grid/ ）にあります。

### Stackの`spacing`は、既定では子の`margin`で間をあける

v9.6.0のStackの`spacing`は、`useFlexGap`を付けないとき、2つめ以降の子に`margin`（横向きなら`margin-left`）を付けて間をあけます。CSSの`gap`は使いません（`@mui/system`の`Stack/createStack.js`）。このため、`flexWrap: 'wrap'`で折り返すと、2行めの先頭の子にも左の余白が付き、行と行の間はあきません。

次の見本は、左が`useFlexGap`なし、右が`useFlexGap`ありのStackです。

```html-embed
<div class="mui-demo"><div class="x0"><div><code class="x1">&lt;Stack spacing={1}&gt;</code><div class="x2"><div class="x3"><span class="x4">backend</span></div><div class="x3"><span class="x4">frontend</span></div><div class="x3"><span class="x4">docs</span></div><div class="x3"><span class="x4">ci</span></div><div class="x3"><span class="x4">design</span></div><div class="x3"><span class="x4">release</span></div><div class="x3"><span class="x4">bug</span></div><div class="x3"><span class="x4">research</span></div></div></div><div><code class="x1">&lt;Stack spacing={1} useFlexGap&gt;</code><div class="x5"><div class="x3"><span class="x4">backend</span></div><div class="x3"><span class="x4">frontend</span></div><div class="x3"><span class="x4">docs</span></div><div class="x3"><span class="x4">ci</span></div><div class="x3"><span class="x4">design</span></div><div class="x3"><span class="x4">release</span></div><div class="x3"><span class="x4">bug</span></div><div class="x3"><span class="x4">research</span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;display:block;margin-bottom:var(--mui-spacing);font-family:monospace;font-size:13px}.x2,.x5{display:flex;flex-direction:row}.x2{flex-wrap:wrap;width:240px;padding:var(--mui-spacing);border:1px solid;border-color:var(--mui-palette-divider);border-radius:var(--mui-shape-borderRadius)}.x5{gap:var(--mui-spacing);flex-wrap:wrap;width:240px;padding:var(--mui-spacing);border:1px solid;border-color:var(--mui-palette-divider);border-radius:var(--mui-shape-borderRadius)}.x3{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px}.x4{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:8px;padding-right:8px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-left:var(--mui-spacing)}</style>
```

```tsx:FlexGapWrap.tsx
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const TAGS = ['backend', 'frontend', 'docs', 'ci', 'design', 'release', 'bug', 'research'];

// 左はStackの既定（子のmarginで間をあける）、右はuseFlexGap（CSSのgapで間をあける）。
// 折り返したとき、左は2行めの先頭に左の余白が残り、行の間があかない
const CASES = [
  { label: '<Stack spacing={1}>', useFlexGap: false },
  { label: '<Stack spacing={1} useFlexGap>', useFlexGap: true },
];

export default function FlexGapWrap() {
  return (
    <Box sx={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 2 }}>
      {CASES.map(({ label, useFlexGap }) => (
        <Box key={label}>
          <Typography component="code" sx={{ display: 'block', mb: 1, fontFamily: 'monospace', fontSize: 13 }}>
            {label}
          </Typography>
          <Stack
            direction="row"
            spacing={1}
            useFlexGap={useFlexGap}
            sx={{ flexWrap: 'wrap', width: 240, p: 1, border: 1, borderColor: 'divider', borderRadius: 1 }}
          >
            {TAGS.map((tag) => (
              <Chip key={tag} label={tag} size="small" />
            ))}
          </Stack>
        </Box>
      ))}
    </Box>
  );
}
```

すべてのStackで`gap`を使うときは、テーマの`defaultProps`で`useFlexGap`を既定にします。公式のStackのページにある書き方です。

```ts
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  components: {
    MuiStack: {
      defaultProps: {
        useFlexGap: true,
      },
    },
  },
});
```

この章の部品は、どれも`useFlexGap`を付けたStackか、CSSの`gap`を直接書いた要素で作ります。

## 並べ方の部品を作る

### propsの設計

Tailwind CSSのクラスの名前に寄せて、次の4つのpropを持たせます。名前を短くし、値はCSSの値をそのまま受け取ります。

| prop | 意味 | Tailwind CSSのクラス | 渡す先 |
| --- | --- | --- | --- |
| `gap` | 子の間の長さ。数は`theme.spacing()`の数 | `gap-*` | Stackの`spacing` |
| `align` | 交わる向きの揃え方 | `items-*` | `alignItems` |
| `justify` | 並ぶ向きの揃え方 | `justify-*` | `justifyContent` |
| `wrap` | 折り返すか | `flex-wrap` | `flexWrap` |

部品ごとの既定値は次のとおりです。

| 部品 | 向き | `align`の既定値 | `wrap`の既定値 |
| --- | --- | --- | --- |
| `Row` | 横 | `center` | `false` |
| `Column` | 縦 | （指定しない。CSSの既定の`stretch`） | `false` |
| `Cluster` | 横 | `center` | `true` |
| `Center` | なし（中身を縦横の中央） | `center` | なし |
| `Spacer` | なし（残りの幅を埋める） | なし | なし |

### Stackを包んで作る

次のコードを`layout.tsx`のような名前で置きます。`Row`・`Column`・`Cluster`はStackを包み、`direction`・`spacing`・`useFlexGap`を決めます。ほかのprop（`component`、`ref`、`sx`、`onClick`など）は、そのままStackへ渡します。

```tsx
import type { CSSProperties, ElementType } from 'react';
import Stack, { type StackOwnProps } from '@mui/material/Stack';
import type { OverridableComponent, OverrideProps } from '@mui/material/OverridableComponent';
import { styled } from '@mui/material/styles';

interface FlexOwnProps extends Omit<StackOwnProps, 'direction' | 'spacing'> {
  gap?: StackOwnProps['spacing'];
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: boolean;
}

interface FlexTypeMap<AdditionalProps = {}, RootComponent extends ElementType = 'div'> {
  props: AdditionalProps & FlexOwnProps;
  defaultComponent: RootComponent;
}

type FlexProps = OverrideProps<FlexTypeMap, 'div'> & { component?: ElementType };

function createFlex(direction: 'row' | 'column', defaults: Partial<FlexOwnProps>) {
  function Flex({ gap = 1, align, justify, wrap = false, sx, ...other }: FlexProps) {
    return (
      <Stack
        direction={direction}
        spacing={gap}
        useFlexGap
        sx={[
          {
            alignItems: align ?? defaults.align,
            justifyContent: justify ?? defaults.justify,
            flexWrap: wrap || defaults.wrap ? 'wrap' : 'nowrap',
          },
          // 使う側のsxは、配列にして後ろへ足す（オブジェクト・関数・配列のどれでもよい）
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
        {...other}
      />
    );
  }
  return Flex as OverridableComponent<FlexTypeMap>;
}

export const Row = createFlex('row', { align: 'center' });
export const Column = createFlex('column', {});
export const Cluster = createFlex('row', { align: 'center', wrap: true });

export const Center = styled('div')({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const Spacer = styled('div')({ flex: '1 1 auto' });
```

次の見本は、この部品で組んだタスクの一覧です。見出しの行は`Row`と`Spacer`、一覧は`component="ul"`の`Column`と`component="li"`の`Row`、ラベルの並びは`Cluster`、ファイルを置く場所は`Center`です。

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><h2 class="x4">Tasks</h2><div class="x5"></div><span class="x0" role="button" style="text-align: center;">Filter</span><span class="x1" role="button" style="text-align: center;">Add task</span></div><ul class="x6"><li class="x7"><div class="x8">A</div><p class="x9">Write tests</p><div class="x5"></div><div class="xa"><div class="xb"><span class="xc">backend</span></div><div class="xb"><span class="xc">ci</span></div></div></li><li class="x7"><div class="x8">S</div><p class="x9">Review the release notes</p><div class="x5"></div><div class="xa"><div class="xb"><span class="xc">docs</span></div></div></li></ul><div class="xd"><span class="xe">Drop files here</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-Avatar-defaultBg:var(--mui-palette-grey-600,#757575);color-scheme:dark}.x0,.x1{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{border-radius:var(--mui-shape-borderRadius);border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);padding:3px 9px;font-size:0.8125rem}.x1{border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2);padding:4px 10px;font-size:0.8125rem}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x6,.x3,.x7,.xa,.xd{display:flex}.x2,.x6{flex-direction:column}.x2{gap:calc(2 * var(--mui-spacing));flex-wrap:nowrap;width:100%;max-width:560px}.x6{gap:var(--mui-spacing);flex-wrap:nowrap;margin:0;padding:0;list-style:none}.x3,.x7,.xa{flex-direction:row}.x3{gap:var(--mui-spacing);align-items:center;flex-wrap:nowrap}.x7{gap:calc(1.5 * var(--mui-spacing));align-items:center;flex-wrap:nowrap;padding:calc(1.5 * var(--mui-spacing));border:1px solid;border-color:var(--mui-palette-divider);border-radius:var(--mui-shape-borderRadius)}.xa{gap:calc(0.5 * var(--mui-spacing));align-items:center;flex-wrap:wrap}.xd{align-items:center;justify-content:center;height:72px;border:1px solid;border-style:dashed;border-color:var(--mui-palette-divider);border-radius:var(--mui-shape-borderRadius)}.x4,.x9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x4{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.x9{font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}.x5{flex:1 1 auto}.x8{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;color:var(--mui-palette-background-default);background-color:var(--mui-palette-Avatar-defaultBg);width:28px;height:28px;font-size:14px}.xb{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:var(--mui-palette-text-primary);background-color:var(--mui-palette-action-selected);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;height:24px}.xc{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap;padding-left:8px;padding-right:8px}.xe{color:var(--mui-palette-text-secondary);font-size:14px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (forced-colors: active){.x8{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx:Primitives.tsx
import type { CSSProperties, ElementType } from 'react';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack, { type StackOwnProps } from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { OverridableComponent, OverrideProps } from '@mui/material/OverridableComponent';
import { styled } from '@mui/material/styles';

// 並べ方の部品が受け取るprops。名前はTailwind CSSのクラスに寄せる（gap-2、items-center、justify-between、flex-wrap）
interface FlexOwnProps extends Omit<StackOwnProps, 'direction' | 'spacing'> {
  gap?: StackOwnProps['spacing'];
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: boolean;
}

interface FlexTypeMap<AdditionalProps = {}, RootComponent extends ElementType = 'div'> {
  props: AdditionalProps & FlexOwnProps;
  defaultComponent: RootComponent;
}

type FlexProps = OverrideProps<FlexTypeMap, 'div'> & { component?: ElementType };

// Stackを包み、向きと既定値だけを決める。component・ref・sxはStackへそのまま渡す
function createFlex(direction: 'row' | 'column', defaults: Partial<FlexOwnProps>) {
  function Flex({ gap = 1, align, justify, wrap = false, sx, ...other }: FlexProps) {
    return (
      <Stack
        direction={direction}
        spacing={gap}
        useFlexGap
        sx={[
          {
            alignItems: align ?? defaults.align,
            justifyContent: justify ?? defaults.justify,
            flexWrap: wrap || defaults.wrap ? 'wrap' : 'nowrap',
          },
          // 使う側のsxは、配列にして後ろへ足す（オブジェクト・関数・配列のどれでもよい）
          ...(Array.isArray(sx) ? sx : [sx]),
        ]}
        {...other}
      />
    );
  }
  return Flex as OverridableComponent<FlexTypeMap>;
}

const Row = createFlex('row', { align: 'center' });
const Column = createFlex('column', {});
const Cluster = createFlex('row', { align: 'center', wrap: true });

// 中身を縦横の中央に置く
const Center = styled('div')({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

// Rowの中で残りの幅を埋め、後ろの要素を右端へ寄せる
const Spacer = styled('div')({ flex: '1 1 auto' });

const TASKS = [
  { title: 'Write tests', assignee: 'A', tags: ['backend', 'ci'] },
  { title: 'Review the release notes', assignee: 'S', tags: ['docs'] },
];

export default function Primitives() {
  return (
    <Column gap={2} sx={{ width: '100%', maxWidth: 560 }}>
      <Row>
        <Typography variant="h6" component="h2">
          Tasks
        </Typography>
        <Spacer />
        <Button variant="outlined" size="small">
          Filter
        </Button>
        <Button variant="contained" size="small">
          Add task
        </Button>
      </Row>
      <Column component="ul" gap={1} sx={{ m: 0, p: 0, listStyle: 'none' }}>
        {TASKS.map((task) => (
          <Row component="li" key={task.title} gap={1.5} sx={{ p: 1.5, border: 1, borderColor: 'divider', borderRadius: 1 }}>
            <Avatar sx={{ width: 28, height: 28, fontSize: 14 }}>{task.assignee}</Avatar>
            <Typography sx={{ minWidth: 0 }} noWrap>
              {task.title}
            </Typography>
            <Spacer />
            <Cluster gap={0.5}>
              {task.tags.map((tag) => (
                <Chip key={tag} label={tag} size="small" />
              ))}
            </Cluster>
          </Row>
        ))}
      </Column>
      <Center sx={{ height: 72, border: 1, borderStyle: 'dashed', borderColor: 'divider', borderRadius: 1 }}>
        <Box component="span" sx={{ color: 'text.secondary', fontSize: 14 }}>
          Drop files here
        </Box>
      </Center>
    </Column>
  );
}
```

### `sx`を受け取って混ぜる

部品の中で決めた`sx`と、使う側が渡した`sx`を両方当てるには、`sx`を配列にします。`sx`には、オブジェクト、テーマを受け取る関数、それらの配列のどれでも渡せるので、`Array.isArray(sx) ? sx : [sx]`で配列にそろえてから後ろに並べます。配列の後ろのほうが優先されるので、使う側の`sx`が部品の既定を上書きします。公式の「The sx prop」のページの「Passing the sx prop」の節（https://mui.com/system/getting-started/the-sx-prop/#passing-the-sx-prop ）にも同じ考え方の書き方があり、そちらでは`...[sx].flat()`と書いています。

`{ ...defaults, ...sx }`のようにオブジェクトを混ぜる書き方は、`sx`が関数や配列のときに働きません。

### `ref`と`component`を通す

React 19では、関数の部品に渡した`ref`はpropsの1つとして届きます。上のコードは、`ref`を`...other`に含めたままStackへ渡すので、Stackの外側の要素（既定では`div`）を指します。React 18以前で使うときは、`Flex`を`forwardRef`で包みます。

`component`も`...other`に含めてStackへ渡します。Stackは`component`の要素で描くので、`<Row component="li">`は`li`になります。

### 型：`OverridableComponent`を使うか、単純な型にするか

部品の型の付け方は2つあります。

| 型の付け方 | 書き方 | `component="a"`のときの`href` | `ref`の型 |
| --- | --- | --- | --- |
| 単純な型 | `Omit<StackProps, 'direction' \| 'spacing'> & FlexOwnProps` | 型の誤り | `div`のまま |
| `OverridableComponent` | 上のコード（`FlexTypeMap`を作り、`as OverridableComponent<FlexTypeMap>`） | 通る | `component`の要素に合わせて変わる |

MUIの部品（Stack、Box、Typographyなど）は`OverridableComponent`の型です。`component`に渡した要素や部品のpropsが、そのまま型で確かめられます。単純な型でも`component`のprop自体は渡せますが、その要素だけが持つprop（`a`の`href`など）は型の誤りになります。

`component`を使わない部品なら、単純な型で足ります。

```tsx
import Stack, { type StackProps } from '@mui/material/Stack';

type RowProps = Omit<StackProps, 'direction'>;

export function Row({ sx, ...other }: RowProps) {
  return (
    <Stack
      direction="row"
      spacing={1}
      useFlexGap
      sx={[{ alignItems: 'center' }, ...(Array.isArray(sx) ? sx : [sx])]}
      {...other}
    />
  );
}
```

### `styled()`で作るときは`shouldForwardProp`を書く

Stackを使わず、`styled('div')`でCSSの`gap`を直接書くこともできます。このときは、`gap`・`align`・`justify`・`wrap`を`shouldForwardProp`でDOMに渡さないようにします。

```tsx
import type { CSSProperties } from 'react';
import { styled } from '@mui/material/styles';

interface RowProps {
  gap?: number;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: boolean;
}

const OWN_PROPS = ['gap', 'align', 'justify', 'wrap'];

export const Row = styled('div', {
  shouldForwardProp: (prop) => !OWN_PROPS.includes(prop as string),
})<RowProps>(({ theme, gap = 1, align = 'center', justify = 'flex-start', wrap = false }) => ({
  display: 'flex',
  gap: theme.spacing(gap),
  alignItems: align,
  justifyContent: justify,
  flexWrap: wrap ? 'wrap' : 'nowrap',
}));
```

`shouldForwardProp`を書かないと、v9.6.0の`styled()`は、HTMLの要素（`'div'`など）に対してEmotionの既定の判定を使います。この判定は、HTMLやSVGの属性として正しい名前のpropをDOMに渡します。`gap`・`align`・`justify`は渡されませんが、`wrap`と`direction`は属性の名前として正しいと判定され、`div`の属性として書き出されます（`@emotion/is-prop-valid`で確かめました）。`styled()`に`slot: 'Root'`を渡したときは、`ownerState`・`theme`・`sx`・`as`・`classes`のほかはすべてDOMに渡されます。どちらの場合も、自分で決めたpropは`shouldForwardProp`で外します。

`styled()`で作った部品は、要素を変えるときに`component`ではなく`as`のpropを使います（`<Row as="ul">`）。`sx`は、`styled()`の部品にもそのまま渡せます。

### テーマの`variants`で並べ方を切り替える

`styled()`に`name`を渡すと、テーマの`components`から自分の部品のスタイルを変えられます。公式の「テーマに対応したコンポーネントを作る」のページ（https://mui.com/material-ui/customization/creating-themed-components/ ）の手順です。次の例は、`Row`の`density`のpropの値ごとの`gap`を、テーマで決めるものです。

```tsx
import type { ComponentsOverrides, ComponentsVariants, Theme as MuiTheme } from '@mui/material/styles';
import { createTheme, styled, useThemeProps } from '@mui/material/styles';
import type { ComponentProps } from 'react';

export interface AppRowProps {
  density?: 'compact' | 'comfortable';
}

type Theme = Omit<MuiTheme, 'components'>;

declare module '@mui/material/styles' {
  interface ComponentNameToClassKey {
    AppRow: 'root';
  }
  interface ComponentsPropsList {
    AppRow: Partial<AppRowProps>;
  }
  interface Components {
    AppRow?: {
      defaultProps?: ComponentsPropsList['AppRow'];
      styleOverrides?: ComponentsOverrides<Theme>['AppRow'];
      variants?: ComponentsVariants['AppRow'];
    };
  }
}

const AppRowRoot = styled('div', {
  name: 'AppRow',
  slot: 'root',
  shouldForwardProp: (prop) => prop !== 'density',
})<AppRowProps>({
  display: 'flex',
  alignItems: 'center',
});

export function AppRow(inProps: AppRowProps & ComponentProps<typeof AppRowRoot>) {
  // テーマのdefaultPropsを混ぜる
  const props = useThemeProps({ props: inProps, name: 'AppRow' });
  return <AppRowRoot {...props} />;
}

export const theme = createTheme({
  components: {
    AppRow: {
      defaultProps: { density: 'comfortable' },
      variants: [
        { props: { density: 'compact' }, style: { gap: 4 } },
        { props: { density: 'comfortable' }, style: { gap: 12 } },
      ],
    },
  },
});
```

`variants`のpropsの照らし合わせは、部品に渡したprops（`density`）で行われます。`shouldForwardProp`でDOMに渡さないようにしても、照らし合わせには使われます。

並べ方の部品をテーマにつなぐのは、複数のプロジェクトで同じ部品を使い、プロジェクトごとに間隔を変えたいときです。1つのプロジェクトの中だけで使うなら、前の節までの形で足ります（公式のページにも、1つのプロジェクトでしか使わない部品はテーマにつなぐ必要が無いと書かれています）。

## 画面の区切りになる部品を作る

並べ方の部品のほかに、画面の区切りになる部品（題と操作の並ぶ見出し、枠のある面、見出しつきの区切り、ラベルと入力欄の1行）もよく作ります。

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><div class="x4"><h1 class="x5">Edit task</h1><p class="x6">Change the assignee and the due date.</p></div><div class="x7"><span class="x0" role="button" style="text-align: center;">Cancel</span><span class="x1" role="button" style="text-align: center;">Save</span></div></div><div class="x8"><div class="x9"><section><h2 class="xa">Details</h2><div class="xb"><div class="xc"><span class="xd">Title</span><div class="xe">Write tests</div></div><div class="xc"><span class="xd">Assignee</span><div class="xe">Alex</div></div></div></section><section><h2 class="xa">Schedule</h2><div class="xc"><span class="xd">Due date</span><div class="xe">2026-12-14</div></div></section></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{border-radius:var(--mui-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x1{padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}.x9,.xb,.x2,.x7,.x3{display:flex}.x9,.xb,.x2{flex-direction:column}.x2{width:100%;max-width:600px}.x7,.x3{flex-direction:row}.x3{gap:calc(2 * var(--mui-spacing));align-items:flex-start;flex-wrap:wrap}.x4{flex:1 1 240px;min-width:0}.x5,.xa,.xd,.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x5,.xa{font-weight:500}.x5{font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em}.xa{font-size:0.875rem;line-height:1.57;letter-spacing:0.00714em;margin-bottom:calc(1.5 * var(--mui-spacing))}.xd,.x6{font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x6{color:var(--mui-palette-text-secondary)}.x8{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);border:1px solid var(--mui-palette-divider);padding:calc(2 * var(--mui-spacing))}.xc{display:grid;grid-template-columns:1fr;gap:calc(0.5 * var(--mui-spacing));align-items:center}.xe{padding-left:calc(1.75 * var(--mui-spacing));padding-right:calc(1.75 * var(--mui-spacing));padding-top:var(--mui-spacing);padding-bottom:var(--mui-spacing);border:1px solid;border-color:var(--mui-palette-divider);border-radius:var(--mui-shape-borderRadius);font-size:16px;line-height:23px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x7>:not(style):not(style){margin:0}.x7>:not(style)~:not(style){margin-left:var(--mui-spacing)}.x9>:not(style):not(style){margin:0}.x9>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.xb>:not(style):not(style){margin:0}.xb>:not(style)~:not(style){margin-top:calc(1.5 * var(--mui-spacing))}@media (min-width:600px){.xc{grid-template-columns:120px minmax(0,1fr);gap:calc(2 * var(--mui-spacing))}}</style>
```

```tsx:Blocks.tsx
import type { ReactNode } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper, { type PaperProps } from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// Zennの埋め込みではinputが消えるので、入力欄と同じ見た目の箱で代わりに描く
function Field({ value }: { value: string }) {
  return (
    <Box
      sx={{ px: 1.75, py: 1, border: 1, borderColor: 'divider', borderRadius: 1, fontSize: 16, lineHeight: '23px' }}
    >
      {value}
    </Box>
  );
}

// 画面の見出し。題、説明、右端の操作の3つの場所を持つ
function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ alignItems: 'flex-start', flexWrap: 'wrap' }}>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <Typography variant="h6" component="h1">
          {title}
        </Typography>
        {description && (
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {description}
          </Typography>
        )}
      </Box>
      {actions && (
        <Stack direction="row" spacing={1}>
          {actions}
        </Stack>
      )}
    </Stack>
  );
}

// 枠のある面。Paperのoutlinedを土台にし、内側の余白だけを決める
const Panel = styled((props: PaperProps) => <Paper variant="outlined" {...props} />)(({ theme }) => ({
  padding: theme.spacing(2),
}));

// 見出しつきの区切り
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box component="section">
      <Typography variant="subtitle2" component="h2" sx={{ mb: 1.5 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

// ラベルと入力欄を横に並べる1行。幅が狭いときは縦に積む
const FormRow = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: theme.spacing(0.5),
  alignItems: 'center',
  [theme.breakpoints.up('sm')]: {
    gridTemplateColumns: '120px minmax(0, 1fr)',
    gap: theme.spacing(2),
  },
}));

export default function Blocks() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 600 }}>
      <PageHeader
        title="Edit task"
        description="Change the assignee and the due date."
        actions={
          <>
            <Button variant="outlined">Cancel</Button>
            <Button variant="contained">Save</Button>
          </>
        }
      />
      <Panel>
        <Stack spacing={2}>
          <Section title="Details">
            <Stack spacing={1.5}>
              <FormRow>
                <Typography component="span" variant="body2">
                  Title
                </Typography>
                <Field value="Write tests" />
              </FormRow>
              <FormRow>
                <Typography component="span" variant="body2">
                  Assignee
                </Typography>
                <Field value="Alex" />
              </FormRow>
            </Stack>
          </Section>
          <Section title="Schedule">
            <FormRow>
              <Typography component="span" variant="body2">
                Due date
              </Typography>
              <Field value="2026-12-14" />
            </FormRow>
          </Section>
        </Stack>
      </Panel>
    </Stack>
  );
}
```

見本のコードでは、次の4つを作っています。

| 部品 | 作り方 | 中身 |
| --- | --- | --- |
| `PageHeader` | 関数の部品 | 題（`h1`）、説明、右端の操作。Stackの`flexWrap: 'wrap'`で、幅が狭いと操作が下へ回る |
| `Panel` | `styled()`でPaperを包む | `variant="outlined"`のPaperに、内側の余白`theme.spacing(2)`を足す |
| `Section` | 関数の部品 | 見出し（`h2`、`subtitle2`）と中身 |
| `FormRow` | `styled('div')` | ラベルと入力欄の2列のグリッド。幅600px（`sm`）未満では1列 |

### テーマに置くものと、部品にするもの

Paperの見た目は、テーマの`components.MuiPaper`でも変えられます。ただし、Paperは多くの部品の土台です。v9.6.0では、Card、Accordion、AppBar、Alert、Dialog、Drawer、Menu・Popover・Selectの一覧、Autocompleteの候補の一覧、SnackbarContentが、Paperの上に作られています（「テーマのキー：shadows」）。`MuiPaper`の`styleOverrides.root`を変えると、これらの部品もすべて変わります。

| 変えたいこと | 置く場所 |
| --- | --- |
| すべての面の角・枠・影（Dialogやメニューも含めて） | テーマの`components.MuiPaper` |
| 画面の中の区切りの面だけの余白や枠 | `Panel`のような自分の部品 |
| 区切りの面だけの見た目を、テーマから変えられるようにしたい | Paperに独自の`variant`（`variant="panel"`）を足す |

3つめの形は、Paperの`variant`のpropに名前を足し、テーマの`variants`でスタイルを決めます。PaperとPaperの上の部品の既定の見た目は変わりません。

```tsx
import Paper from '@mui/material/Paper';
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/Paper' {
  interface PaperPropsVariantOverrides {
    panel: true;
  }
}

export const theme = createTheme({
  components: {
    MuiPaper: {
      styleOverrides: {
        root: ({ theme }) => ({
          variants: [
            {
              props: { variant: 'panel' },
              style: {
                padding: theme.spacing(2),
                border: `1px solid ${(theme.vars ?? theme).palette.divider}`,
              },
            },
          ],
        }),
      },
    },
  },
});

export function TaskDetails() {
  return <Paper variant="panel">Assignee: Alex</Paper>;
}
```

v9.6.0のPaperは、`elevation`の段の影を`variant: 'elevation'`のときだけ当てます。`variant="panel"`のPaperには影が付かないので、影を消す指定は要りません。角の丸み（`square`でないときの`shape.borderRadius`）はそのまま付きます。

### 部品の中では`theme.spacing()`と`sx`の名前を使う

区切りの部品の中の余白や色は、`theme.spacing()`と`palette`の名前で書きます。数を直接書くと、テーマの`spacing`を変えたときに、その部品だけが取り残されます。「実践：Tailwindの書き方との対応」で見たように、MUIの部品にも`theme.spacing()`を使うものと使わないものが混ざっています。自分の部品は`theme.spacing()`にそろえます。
