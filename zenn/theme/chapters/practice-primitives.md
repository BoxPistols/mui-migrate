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

{{demo practice-primitives/FlexGapWrap}}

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

{{demo practice-primitives/Primitives}}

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

{{demo practice-primitives/Blocks}}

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
