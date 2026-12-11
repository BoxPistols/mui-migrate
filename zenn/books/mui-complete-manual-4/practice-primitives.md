---
title: "実践：RowやCenterのような部品を切り出す"
---

Tailwind CSSでは、`flex items-center gap-2`のような並べ方を、短いクラスの組み合わせで要素に書きます。MUIでは、何度も使う並べ方は、`styled()`で名前を付けた部品に1回だけ書きます。この章を読むと、よく使う並べ方を`Row`・`Column`・`Center`・`Spacer`・`Cluster`のような小さな部品にまとめ、画面の区切りになる`PageHeader`・`Panel`・`Section`・`FormRow`のような部品を、テーマと分担して作れるようになります。部品に書くもの、テーマに書くもの、`sx`に残すものの分け方も説明します。

## 同じ並べ方を毎回書いたときと、部品にしたとき

タスクの一覧の1行を、要素ごとの`sx`で書くと次のようになります。Tailwind CSSのクラスを`sx`に置き換えただけの形で、直す前の例です。並べ方の指定が要素ごとに繰り返され、行が何でできているかを読み取りにくくなります。

```tsx
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';

// 直す前：並べ方を要素ごとのsxに書いている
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

この章で作る部品を使うと、同じ行は次のように書けます。並べ方は部品の名前で読めます。行の余白のように、この行だけが持つ見た目は、並べ方の部品を`styled()`で包んで名前を付けます。

```tsx
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import { Cluster, Row, Spacer } from './layout';

// 行の見た目。並べ方はRowが決め、ここでは余白だけを足す
const TaskRowRoot = styled(Row)(({ theme }) => ({
  padding: theme.spacing(1.5),
}));

// minWidth: 0が無いと、長い題が省略されずに行を押し広げる
const TaskTitle = styled(Typography)({ minWidth: 0 });

export function TaskRow() {
  return (
    <TaskRowRoot spacing={1.5}>
      <Avatar>A</Avatar>
      <TaskTitle noWrap>Write tests</TaskTitle>
      <Spacer />
      <Cluster spacing={0.5}>
        <Chip label="backend" size="small" />
        <Chip label="ci" size="small" />
      </Cluster>
    </TaskRowRoot>
  );
}
```

見た目を書く場所は、次のように分けます。選び方の全体は「sx・styled・テーマの使い分け」にあります。

| 書くもの | 書く場所 | この章の例 |
| --- | --- | --- |
| 何度も使う並べ方 | `styled()`で名前を付けた部品 | `Row`、`Cluster`、`Center` |
| 並べ方に足す、その画面の見た目 | 並べ方の部品を`styled()`で包んだ部品 | `TaskRow`、`DropZone` |
| どの画面でも同じにしたい既定 | テーマの`components` | Stackの`useFlexGap`、Paperの`variant` |
| 1か所だけの調整 | `sx` | 一覧の全体の幅、見出しの下の余白 |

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

![見本「FlexGapWrap」の画面](/images/mui-complete-manual/book/practice-primitives/FlexGapWrap.png =700x)

:::details FlexGapWrap.tsx（コード、59行）
```tsx:FlexGapWrap.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
// theme.varsを型で読めるようにする。プロジェクトのどこか1つのファイルにあれば足りる
import type {} from '@mui/material/themeCssVarsAugmentation';

const TAGS = ['backend', 'frontend', 'docs', 'ci', 'design', 'release', 'bug', 'research'];

// 左はStackの既定（子のmarginで間をあける）、右はuseFlexGap（CSSのgapで間をあける）。
// 折り返したとき、左は2行めの先頭に左の余白が残り、行の間があかない
const CASES = [
  { label: '<Stack spacing={1}>', useFlexGap: false },
  { label: '<Stack spacing={1} useFlexGap>', useFlexGap: true },
];

// 折り返しが起きる幅
const TAG_BOX_WIDTH = 240;

const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 列で比べているStackの書き方を見せるラベル
const CaseLabel = styled('code')(({ theme }) => ({
  ...theme.typography.body2,
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
}));

// 比べるのはspacingとuseFlexGapなので、この2つはpropsで渡し、枠と折り返しだけをここに書く
const TagBox = styled(Stack)(({ theme }) => ({
  flexWrap: 'wrap',
  width: TAG_BOX_WIDTH,
  padding: theme.spacing(1),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.vars.shape.borderRadius,
}));

export default function FlexGapWrap() {
  return (
    <Columns>
      {CASES.map(({ label, useFlexGap }) => (
        <div key={label}>
          <CaseLabel>{label}</CaseLabel>
          <TagBox direction="row" spacing={1} useFlexGap={useFlexGap}>
            {TAGS.map((tag) => (
              <Chip key={tag} label={tag} size="small" />
            ))}
          </TagBox>
        </div>
      ))}
    </Columns>
  );
}
```
:::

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

### 部品の設計

部品は並べ方ごとに1つ作ります。揃え方と折り返しは部品が決め、使う側が渡すのは間隔（Stackの`spacing`）だけにします。

| 部品 | Tailwind CSSのクラス | 決めること | 作り方 |
| --- | --- | --- | --- |
| `Row` | `flex items-center gap-2` | 横に並べ、縦の中央にそろえる | `styled(Stack)`を包んだ関数 |
| `Column` | `flex flex-col gap-2` | 縦に並べる | Stackを包んだ関数 |
| `Cluster` | `flex flex-wrap items-center gap-2` | 横に並べ、入りきらないぶんを折り返す | `styled(Stack)`を包んだ関数 |
| `Center` | `flex items-center justify-center` | 中身を縦横の中央に置く | `styled('div')` |
| `Spacer` | `flex-auto` | 残りの幅を埋め、後ろの要素を端へ寄せる | `styled('div')` |

`Row`・`Column`・`Cluster`の間隔の既定値は`spacing={1}`（8px）で、Tailwind CSSの`gap-2`にあたります。

揃え方を変えたいときは、部品のpropを増やす代わりに、次のどちらかにします。

- 1か所だけなら、`sx`で足す（`<Row sx={{ justifyContent: 'space-between' }}>`）
- 同じ見た目を繰り返し使うなら、`styled(Row)`で包んで名前を付ける（下の見本の`TaskRow`）

### Stackを包んで作る

次のコードを`layout.tsx`のような名前で置きます。`Row`と`Cluster`は、揃え方と折り返しを`styled(Stack)`に書き、`direction`・`spacing`・`useFlexGap`を決めた関数で包みます。ほかのprop（`component`、`ref`、`sx`、`className`、`onClick`など）は、そのままStackへ渡します。

```tsx
import Stack, { type StackProps } from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

// 向きとuseFlexGapは部品が決めるので、使う側からは渡せないようにする
type FlexProps = Omit<StackProps, 'direction' | 'useFlexGap'>;

// 横に並べ、縦の中央にそろえる（flex items-center gap-2）
const RowRoot = styled(Stack)({ alignItems: 'center' });

export function Row(props: FlexProps) {
  return <RowRoot direction="row" spacing={1} useFlexGap {...props} />;
}

// 縦に並べる（flex flex-col gap-2）
export function Column(props: FlexProps) {
  return <Stack spacing={1} useFlexGap {...props} />;
}

// 横に並べ、入りきらないぶんを折り返す（flex flex-wrap items-center gap-2）
const ClusterRoot = styled(Stack)({ alignItems: 'center', flexWrap: 'wrap' });

export function Cluster(props: FlexProps) {
  return <ClusterRoot direction="row" spacing={1} useFlexGap {...props} />;
}

// 中身を縦横の中央に置く（flex items-center justify-center）
export const Center = styled('div')({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

// Rowの中で残りの幅を埋め、後ろの要素を右端へ寄せる（flex-auto）
export const Spacer = styled('div')({ flex: '1 1 auto' });
```

次の見本は、この部品で組んだタスクの一覧です。見出しの行は`Row`と`Spacer`、一覧は`Column`を包んだ`TaskList`（`component="ul"`）と、`Row`を包んだ`TaskRow`（`component="li"`）、ラベルの並びは`Cluster`、ファイルを置く場所は`Center`を包んだ`DropZone`です。一覧の全体の幅だけを`sx`で書いています。

![見本「Primitives」の画面](/images/mui-complete-manual/book/practice-primitives/Primitives.png =700x)

:::details Primitives.tsx（コード、116行）
```tsx:Primitives.tsx
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Stack, { type StackProps } from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
// theme.varsを型で読めるようにする。プロジェクトのどこか1つのファイルにあれば足りる
import type {} from '@mui/material/themeCssVarsAugmentation';

// 並べ方の部品。向きとuseFlexGapは部品が決めるので、使う側からは渡せないようにする
type FlexProps = Omit<StackProps, 'direction' | 'useFlexGap'>;

// 横に並べ、縦の中央にそろえる（Tailwind CSSのflex items-center gap-2）
const RowRoot = styled(Stack)({ alignItems: 'center' });

function Row(props: FlexProps) {
  return <RowRoot direction="row" spacing={1} useFlexGap {...props} />;
}

// 縦に並べる（flex flex-col gap-2）
function Column(props: FlexProps) {
  return <Stack spacing={1} useFlexGap {...props} />;
}

// 横に並べ、入りきらないぶんを折り返す（flex flex-wrap items-center gap-2）
const ClusterRoot = styled(Stack)({ alignItems: 'center', flexWrap: 'wrap' });

function Cluster(props: FlexProps) {
  return <ClusterRoot direction="row" spacing={1} useFlexGap {...props} />;
}

// 中身を縦横の中央に置く（flex items-center justify-center）
const Center = styled('div')({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

// Rowの中で残りの幅を埋め、後ろの要素を右端へ寄せる（flex-auto）
const Spacer = styled('div')({ flex: '1 1 auto' });

// ここから下は、この画面の部品。並べ方の部品に見た目を足し、役目の名前を付ける
const AVATAR_SIZE = 28;
const DROP_ZONE_HEIGHT = 72;

const TaskList = styled(Column)({
  margin: 0,
  padding: 0,
  listStyle: 'none',
});

const TaskRow = styled(Row)(({ theme }) => ({
  padding: theme.spacing(1.5),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.vars.shape.borderRadius,
}));

const AssigneeAvatar = styled(Avatar)(({ theme }) => ({
  width: AVATAR_SIZE,
  height: AVATAR_SIZE,
  fontSize: theme.typography.body2.fontSize,
}));

// minWidth: 0が無いと、長い題が省略されずに行を押し広げる
const TaskTitle = styled(Typography)({ minWidth: 0 });

const DropZone = styled(Center)(({ theme }) => ({
  height: DROP_ZONE_HEIGHT,
  border: '1px dashed',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.vars.shape.borderRadius,
}));

const TASKS = [
  { title: 'Write tests', assignee: 'A', tags: ['backend', 'ci'] },
  { title: 'Review the release notes', assignee: 'S', tags: ['docs'] },
];

export default function Primitives() {
  return (
    <Column spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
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
      <TaskList component="ul">
        {TASKS.map((task) => (
          <TaskRow component="li" key={task.title} spacing={1.5}>
            <AssigneeAvatar>{task.assignee}</AssigneeAvatar>
            <TaskTitle noWrap>{task.title}</TaskTitle>
            <Spacer />
            <Cluster spacing={0.5}>
              {task.tags.map((tag) => (
                <Chip key={tag} label={tag} size="small" />
              ))}
            </Cluster>
          </TaskRow>
        ))}
      </TaskList>
      <DropZone>
        <Typography variant="body2" component="span" color="textSecondary">
          Drop files here
        </Typography>
      </DropZone>
    </Column>
  );
}
```
:::

### 使う側の`sx`をそのまま通す

上の部品は、受け取ったpropsをそのままStackへ渡すので、使う側が書いた`sx`も届きます。スタイルは、`styled(Stack)`に書いたもの、その部品をさらに`styled()`で包んで書いたもの、`sx`の順に書き出され、後ろのほうが優先されます。使う側の`sx`は、部品が決めた揃え方を上書きできます。

部品の見た目を`styled()`に書いておくと、部品の中に`sx`が無いので、使う側の`sx`と混ぜる処理が要りません。部品の中にも`sx`を書いていて、使う側の`sx`と両方を当てるときは、`sx={[{ … }, ...(Array.isArray(sx) ? sx : [sx])]}`のように配列にします。`sx`には、オブジェクト、テーマを受け取る関数、それらの配列のどれでも渡せるので、`{ ...defaults, ...sx }`のようにオブジェクトを混ぜる書き方は、`sx`が関数や配列のときに働きません。公式の「The sx prop」のページの「Passing the sx prop」の節（https://mui.com/system/getting-started/the-sx-prop/#passing-the-sx-prop ）にも同じ考え方の書き方があります。

### `ref`と`component`を通す

React 19では、関数の部品に渡した`ref`はpropsの1つとして届きます。上のコードは、`ref`を含むpropsをそのままStackへ渡すので、`ref`はStackの外側の要素（既定では`div`）を指します。React 18以前で使うときは、`Row`・`Column`・`Cluster`を`forwardRef`で包みます。

`component`も同じようにStackへ渡ります。Stackは`component`の要素で描くので、`<Row component="li">`は`li`になります。`Row`を`styled()`で包んだ部品（見本の`TaskRow`）でも同じです。

### 型：単純な型にするか、`OverridableComponent`を使うか

部品の型の付け方は2つあります。

| 型の付け方 | 書き方 | `component="a"`のときの`href` | `ref`の型 |
| --- | --- | --- | --- |
| 単純な型 | 上のコード（`Omit<StackProps, 'direction' \| 'useFlexGap'>`） | 型の誤り | `div`のまま |
| `OverridableComponent` | 下のコード（`as OverridableComponent<StackTypeMap>`） | 通る | `component`の要素に合わせて変わる |

MUIの部品（Stack、Box、Typographyなど）は`OverridableComponent`の型です。`component`に渡した要素や部品のpropsが、そのまま型で確かめられます。単純な型でも`component`のprop自体は渡せますが、その要素だけが持つprop（`a`の`href`など）は型の誤りになります。

`component`で`a`や`button`に変えて使う部品は、Stackと同じ型にします。

```tsx
import type { OverridableComponent } from '@mui/material/OverridableComponent';
import Stack, { type StackProps, type StackTypeMap } from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

const RowRoot = styled(Stack)({ alignItems: 'center' });

// Stackと同じ型にすると、componentに渡した要素のpropsとrefも型で確かめられる
export const Row = function Row(props: StackProps) {
  return <RowRoot direction="row" spacing={1} useFlexGap {...props} />;
} as OverridableComponent<StackTypeMap>;
```

この型では、`<Row component="a" href="/tasks">`が通ります。`direction`と`useFlexGap`も型の上では渡せるようになるので、渡さない決まりにします。

### `styled()`で作るときは`shouldForwardProp`を書く

Stackを使わず、`styled('div')`でCSSの`gap`を直接書き、間隔や揃え方を自分で決めたpropで受け取る形にもできます。このときは、`gap`・`align`・`justify`・`wrap`を`shouldForwardProp`でDOMに渡さないようにします。

```tsx
import type { CSSProperties } from 'react';
import { styled } from '@mui/material/styles';

interface RowProps {
  gap?: number;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: boolean;
}

// shouldForwardPropを自分で書くと、この関数だけで判定される。sxとasがDOMの属性として出ないように、一緒に外す
const NOT_FORWARDED = ['gap', 'align', 'justify', 'wrap', 'sx', 'as'];

export const Row = styled('div', {
  shouldForwardProp: (prop) => !NOT_FORWARDED.includes(prop as string),
})<RowProps>(({ theme, gap = 1, align = 'center', justify = 'flex-start', wrap = false }) => ({
  display: 'flex',
  gap: theme.spacing(gap),
  alignItems: align,
  justifyContent: justify,
  flexWrap: wrap ? 'wrap' : 'nowrap',
}));
```

`shouldForwardProp`を書かないと、v9.6.0の`styled()`は、HTMLの要素（`'div'`など）に対してEmotionの既定の判定を使います。この判定は、HTMLやSVGの属性として正しい名前のpropをDOMに渡します。`gap`・`align`・`justify`は渡されませんが、`wrap`と`direction`は属性の名前として正しいと判定され、DOMに渡されます（`@emotion/is-prop-valid`で確かめました）。文字の`direction`は`div`の属性として書き出され、真偽値の`wrap`はReactが属性を書き出さずに警告を出します。`styled()`に`slot: 'Root'`を渡したときは、`ownerState`・`theme`・`sx`・`as`・`classes`のほかはすべてDOMに渡されます。どちらの場合も、自分で決めたpropは`shouldForwardProp`で外します。

`shouldForwardProp`を自分で書くと、上の既定の判定は使われず、書いた関数だけで判定されます。自分のpropだけを外す関数にすると、`sx`と`as`もDOMに渡り、`sx="[object Object]"`のような属性として出ます（`as`は要素を変えなくなります）。上の`Row`のように、`sx`と`as`も一緒に外します。外しても、`sx`のスタイルと`as`での要素の切り替えは働きます。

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
  shouldForwardProp: (prop) => prop !== 'density' && prop !== 'sx' && prop !== 'as',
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

![見本「Blocks」の画面](/images/mui-complete-manual/book/practice-primitives/Blocks.png =700x)

:::details Blocks.tsx（コード、131行）
```tsx:Blocks.tsx
import type { ReactNode } from 'react';
import Button from '@mui/material/Button';
import Paper, { type PaperProps } from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
// theme.varsを型で読めるようにする。プロジェクトのどこか1つのファイルにあれば足りる
import type {} from '@mui/material/themeCssVarsAugmentation';

// 題と説明の列が折り返す幅。これより狭くなると、操作が下の行へ回る
const HEADER_TEXT_MIN_WIDTH = 240;

// Zennの埋め込みではinputが消えるので、入力欄と同じ見た目の箱で代わりに描く。
// 文字はInputBaseと同じくbody1で、行の高さも同じ1.4375emにする
const Field = styled('div')(({ theme }) => ({
  ...theme.typography.body1,
  lineHeight: '1.4375em',
  padding: theme.spacing(1, 1.75),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.vars.shape.borderRadius,
}));

// 幅が狭いときは、操作が下の行へ回る
const PageHeaderRoot = styled(Stack)({
  alignItems: 'flex-start',
  flexWrap: 'wrap',
});

const PageHeaderText = styled('div')({
  flex: `1 1 ${HEADER_TEXT_MIN_WIDTH}px`,
  minWidth: 0,
});

// 画面の見出し。題、説明、右端の操作の3つの場所を持つ
function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <PageHeaderRoot direction="row" spacing={2} useFlexGap>
      <PageHeaderText>
        <Typography variant="h6" component="h1">
          {title}
        </Typography>
        {description && (
          <Typography variant="body2" color="textSecondary">
            {description}
          </Typography>
        )}
      </PageHeaderText>
      {actions && (
        <Stack direction="row" spacing={1}>
          {actions}
        </Stack>
      )}
    </PageHeaderRoot>
  );
}

// 枠のある面。Paperのoutlinedを土台にし、内側の余白だけを決める
const Panel = styled((props: PaperProps) => <Paper variant="outlined" {...props} />)(({ theme }) => ({
  padding: theme.spacing(2),
}));

// 見出しつきの区切り
function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      {/* 見出しの下の余白は、ここ1か所だけの調整なのでsxで書く */}
      <Typography variant="subtitle2" component="h2" sx={{ mb: 1.5 }}>
        {title}
      </Typography>
      {children}
    </section>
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
                <Field>Write tests</Field>
              </FormRow>
              <FormRow>
                <Typography component="span" variant="body2">
                  Assignee
                </Typography>
                <Field>Alex</Field>
              </FormRow>
            </Stack>
          </Section>
          <Section title="Schedule">
            <FormRow>
              <Typography component="span" variant="body2">
                Due date
              </Typography>
              <Field>2026-12-14</Field>
            </FormRow>
          </Section>
        </Stack>
      </Panel>
    </Stack>
  );
}
```
:::

見本のコードでは、次の4つを作っています。

| 部品 | 作り方 | 中身 |
| --- | --- | --- |
| `PageHeader` | 関数の部品。外側は`styled(Stack)`の`PageHeaderRoot` | 題（`h1`）、説明、右端の操作。`PageHeaderRoot`に書いた`flexWrap: 'wrap'`で、幅が狭いと操作が下へ回る |
| `Panel` | `styled()`でPaperを包む | `variant="outlined"`のPaperに、内側の余白`theme.spacing(2)`を足す |
| `Section` | 関数の部品 | 見出し（`h2`、`subtitle2`）と中身。見出しの下の余白は1か所だけなので`sx`で書く |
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

### 部品の中の値はテーマから読む

区切りの部品の中の余白や色は、`styled()`の中で`theme.spacing()`と`theme.vars.palette`から読みます。数を直接書くと、テーマの`spacing`を変えたときに、その部品だけが取り残されます。「実践：Tailwindの書き方との対応」で見たように、MUIの部品にも`theme.spacing()`を使うものと使わないものが混ざっています。自分の部品は`theme.spacing()`にそろえます。
