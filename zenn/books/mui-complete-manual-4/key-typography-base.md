---
title: "テーマのキー：typographyの基本の値"
---

`typography`は文字の書体、大きさ、太さを決めるキーです。この章では、`h1`や`body1`のようなバリアントの元になる8つのキー（書体、基準の大きさ、4つの太さ、remへの換算）を1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `typography.fontFamily` | `"Roboto", "Helvetica", "Arial", sans-serif` | ライトと同じ | なし |
| `typography.fontSize` | `14` | ライトと同じ | なし |
| `typography.htmlFontSize` | `16` | ライトと同じ | なし |
| `typography.fontWeightLight` | `300` | ライトと同じ | なし |
| `typography.fontWeightRegular` | `400` | ライトと同じ | なし |
| `typography.fontWeightMedium` | `500` | ライトと同じ | なし |
| `typography.fontWeightBold` | `700` | ライトと同じ | なし |
| `typography.pxToRem` | 関数 | 関数 | なし |

`typography`はライトとダークで同じ値です。`palette`のように配色ごとに分かれていません。

## バリアントはこの8つのキーから作られる

`createTheme()`は、渡された`typography`を`createTypography()`（`@mui/material/styles/createTypography.js`）に渡して、13のバリアント（`h1`〜`h6`、`subtitle1`、`subtitle2`、`body1`、`body2`、`button`、`caption`、`overline`）と`inherit`を作ります。各バリアントは、次の5つの値から作られます。

- `fontFamily`は`typography.fontFamily`の値
- `fontWeight`は`fontWeightLight`、`fontWeightRegular`、`fontWeightMedium`のどれか
- `fontSize`は、Material Designの仕様のpxの値を`pxToRem()`でremにした値
- `lineHeight`は単位の無い数
- `letterSpacing`は、仕様のpxの字間をpxの大きさで割ったem。`fontFamily`が既定値のときだけ付きます

この計算は`createTheme()`を呼んだときに1回だけ行われます。そのため、基本のキーとバリアントの関係には次の決まりがあります。

- 同じ`createTheme()`の呼び出しで基本のキーを渡すと、バリアントもその値で作られます。`fontWeightMedium: 600`を渡すと、`h6`、`subtitle2`、`button`の太さも600になります
- 作ったテーマを`createTheme(theme, { typography: { fontSize: 13 } })`のように2つ目の引数で変えても、バリアントは作り直されません。`typography.fontSize`は13になりますが、`body1.fontSize`は`1rem`のままで、`pxToRem()`も14を基準にしたままです
- 作ったテーマの`theme.typography.fontFamily`を書き換えても、バリアントは変わりません

すべてのバリアントに同じスタイルを足すときは、`allVariants`を渡します。`allVariants`は各バリアントの既定値の後に混ぜられるので、既定値より優先されます。バリアントごとに渡した値（`button: { ... }`など）は、さらにその後に混ぜられるので、`allVariants`より優先されます。渡した`allVariants`は、`theme.typography.allVariants`としても残ります。既定のテーマには、このキーはありません。

```ts
const theme = createTheme({
  typography: {
    allVariants: { fontFeatureSettings: '"palt"' },
  },
});
```

`typography`には、`palette`を受け取ってオブジェクトを返す関数も渡せます。

```ts
const theme = createTheme({
  typography: (palette) => ({
    caption: { color: palette.text.secondary },
  }),
});
```

## `typography.fontFamily`

すべての文字の書体です。既定値は`"Roboto", "Helvetica", "Arial", sans-serif`です。CSSの`font-family`にそのまま入る文字列です。

この値は、13のバリアントすべての`fontFamily`に写されます。バリアントを通さずに、この値を直接読む部品もあります。v9.6.0では、Avatar、Badge、BottomNavigationAction、Chip、ImageListItemBar、ListSubheader、StepIcon（丸の中の数字）、Tooltipです。

`sx`では`fontFamily: 'fontFamily'`と書くと、この値になります（`fontFamily`は`typography`の下のキーを探します）。

変えると、Typography、Button、TextField、Chipなど、文字を持つほぼすべての部品の書体が変わります。

![見本「FontFamily」の画面](/images/mui-complete-manual/book/key-typography-base/FontFamily.png =700x)

:::details FontFamily.tsx（コード、66行）
```tsx:FontFamily.tsx
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

const defaultTheme = createTheme();

// fontFamilyを変えると、すべてのバリアントと、fontFamilyを直接読む部品（Chipなど）が変わる
const serifTheme = createTheme({
  typography: {
    fontFamily: 'Georgia, "Times New Roman", serif',
  },
});

const PANELS: Array<[string, Theme]> = [
  ['Default theme', defaultTheme],
  ['fontFamily: Georgia, serif', serifTheme],
];

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

// ボタンとChipと入力欄を、上下の中央をそろえて並べる行。幅が足りないときは折り返す
const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

export default function FontFamily() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 560 }}>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2} useFlexGap>
            <div>
              <Typography variant="overline" component="p" color="textSecondary">
                {label}
              </Typography>
              <Typography variant="h6">Today&apos;s tasks</Typography>
              <Typography variant="body2" color="textSecondary">
                3 tasks left. Review the release notes before Friday.
              </Typography>
            </div>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained">Add task</Button>
              <Chip label="In progress" color="primary" />
              <OutlinedInput size="small" defaultValue="Write tests" inputProps={{ 'aria-label': 'Task name' }} />
            </ControlRow>
            <Typography variant="caption" component="p">
              button.letterSpacing: {theme.typography.button.letterSpacing ?? 'not set'}
            </Typography>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

:::message
`fontFamily`を既定値から変えると、すべてのバリアントから`letterSpacing`が無くなります。`createTypography()`が、字間はRobotoに合わせて決めた値なので、ほかの書体では付けないようにしているためです。上の見本の下の行で、Georgiaに変えたテーマの`button.letterSpacing`が無いことを確かめられます。字間が要るときは、バリアントごとに`letterSpacing`を渡します。
:::

### 日本語の書体を指定するとき

`fontFamily`はCSSの`font-family`の文字列なので、CSSと同じ書き方の決まりがあります。

- 名前に空白を含む書体は、引用符で囲みます。`'"Noto Sans JP", sans-serif'`のように、JavaScriptの文字列の中に`"`を入れます。配列で書いて`join(',')`でつなげる書き方もあります
- 最後に`sans-serif`や`serif`などの総称の名前を置きます。指定した書体が無い環境では、これが使われます
- ブラウザは、文字ごとに先頭から順に、その文字を持つ書体を探します。英数字をRobotoで、かなと漢字を日本語の書体で出したいときは、Robotoを先に、日本語の書体を後に書きます。日本語の書体を先に書くと、英数字も日本語の書体で出ます
- テーマに名前を書くだけでは、書体は読み込まれません。Webフォントを使うときは、`<link>`や`@font-face`で読み込む必要があります。自分で配信するフォントは、`components.MuiCssBaseline.styleOverrides`に`@font-face`を書く方法が公式のページで案内されています
- 書体が持っていない太さは、ブラウザが近い太さで代用します。`h1`と`h2`は`fontWeightLight`（300）を使うので、300を持たない書体では400などで出ます

```ts
const theme = createTheme({
  typography: {
    fontFamily: [
      'Roboto',
      '"Noto Sans JP"',
      '"Hiragino Sans"',
      'sans-serif',
    ].join(','),
  },
});
```

この書き方でも、文字列が既定値と違うので、上の決まりのとおり`letterSpacing`は付きません。

公式のTypographyのページの例には、「中国語と日本語では文字がふつう大きめなので、小さめのフォントサイズが合うことがある」というコメントとともに`fontSize: 12`を渡す例があります。大きさの変え方は次の「`typography.fontSize`」を見てください。

## `typography.fontSize`

基準の文字の大きさ（px）です。既定値は`14`です。数で渡します（数でないと、開発中にコンソールにエラーが出ます）。

この値は、そのまま文字の大きさになるわけではありません。`pxToRem()`の計算に`fontSize / 14`の係数として入ります。既定の14のときは係数が1で、各バリアントは仕様どおりの大きさ（`body1`は16px、`body2`は14px）になります。13にすると、すべてのバリアントと、`pxToRem()`で大きさを決める部品の文字が13/14倍になります。

- `fontSize: 13`のとき、`body1`は約`0.92857rem`（約14.9px）、`body2`は13px、`caption`は約11.1pxになります
- `fontSize: 16`のとき、`body1`は約18.3px、`body2`は16pxになります

入力欄のラベルの大きさも変わります。既定のテーマのTextFieldのラベルは`body1`の大きさで、入力欄の中から浮き上がって縮むと`scale(0.75)`で0.75倍に描かれます。既定では16pxが12pxに、`fontSize: 13`では約11.1pxに見えます。この本の勧める形（ラベルを枠の外の上に置く。「MUIリセット：入力欄のラベルを枠の外に置く」）では、ラベルの大きさを`pxToRem(14)`で書くので、`fontSize: 13`で13px、`fontSize: 16`で16pxになります。

次の見本のラベルは、この書き方で入力欄の上に置いています。テーマを入れ子にした見本なので、FormControlの中にFormLabelとOutlinedInputを並べて、画面のコードで組んでいます。

![見本「FontSize」の画面](/images/mui-complete-manual/book/key-typography-base/FontSize.png =700x)

:::details FontSize.tsx（コード、85行）
```tsx:FontSize.tsx
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

const PANELS: Array<[string, Theme]> = [
  ['fontSize: 14 (default)', createTheme()],
  // 14を基準に、すべてのremの値が13/14倍になる
  ['fontSize: 13', createTheme({ typography: { fontSize: 13 } })],
  ['fontSize: 16', createTheme({ typography: { fontSize: 16 } })],
];

// 3つのテーマを左右に並べて比べる
const PanelGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: theme.spacing(2),
  alignItems: 'start',
}));

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

// AvatarとボタンとChipと入力欄を、上下の中央をそろえて並べる行。幅が足りないときは折り返す
const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

// 入力欄の上に置くラベル。大きさをpxToRem(14)で書くと、fontSize: 13では13px、16では16pxになる。
// 既定の浮き上がるラベルは縮むと0.75倍になり、fontSize: 13では12pxを下回る
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  marginBottom: theme.spacing(0.5),
  fontSize: theme.typography.pxToRem(14),
}));

// remの値は桁が長いので、幅の狭い箱でも折り返す
const ThemeValues = styled(Typography)({
  overflowWrap: 'anywhere',
});

export default function FontSize() {
  return (
    <PanelGrid>
      {PANELS.map(([label, theme], index) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5} useFlexGap>
            <div>
              {/* fontSize: 13ではcaptionとoverlineが12pxを下回るので、subtitle2とbody2で書く */}
              <Typography variant="subtitle2" component="p" color="textSecondary">
                {label}
              </Typography>
              <Typography>Review the release notes before Friday.</Typography>
            </div>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Avatar>TL</Avatar>
              <Button variant="contained">Add task</Button>
              <Chip label="In progress" />
              <FormControl size="small">
                <FieldLabel htmlFor={`font-size-task-${index}`}>Task name</FieldLabel>
                <OutlinedInput id={`font-size-task-${index}`} defaultValue="Write tests" />
              </FormControl>
            </ControlRow>
            <ThemeValues variant="body2">
              body1: {theme.typography.body1.fontSize} / pxToRem(16): {theme.typography.pxToRem(16)}
            </ThemeValues>
          </Surface>
        </ThemeProvider>
      ))}
    </PanelGrid>
  );
}
```
:::

部品のスタイルで`theme.typography.fontSize`を直接読むところは、v9.6.0にはありません。変わるのは、`pxToRem()`を通る値だけです。

```ts
const theme = createTheme({
  typography: {
    fontSize: 13,
  },
});
```

:::message
`fontSize`を小さくすると、`caption`と`overline`（既定で12px）も同じ割合で小さくなります。`fontSize: 13`では約11.1pxです。小さい文字の下限を決めているときは、`caption`と`overline`の`fontSize`を別に渡します。
:::

## `typography.htmlFontSize`

`<html>`要素の文字の大きさ（px）を、Material UIに伝える値です。既定値は`16`です。ブラウザの既定の文字の大きさが16pxなので、この値になっています。

`pxToRem()`はpxの値をこの数で割ってremにします。`<html>`の文字の大きさをCSSで変えたときに、remで書いた大きさがpxで見て仕様どおりになるように合わせるための値です。この値を変えても、`<html>`の文字の大きさは変わりません。CSSは自分で書きます。

```ts
const theme = createTheme({
  typography: {
    // html { font-size: 62.5%; } で 10px にしたとき
    htmlFontSize: 10,
  },
});
```

`htmlFontSize: 10`にすると、`h1`は`9.6rem`、`caption`は`1.2rem`になります。`<html>`を10pxにしていれば、どちらもpxでは既定と同じ96pxと12pxです。`<html>`を16pxのままにして`htmlFontSize`だけを10にすると、すべての文字が1.6倍になります。

`responsiveFontSizes()`も、remとpxの換算にこの値を使います。

## `typography.fontWeightLight`

細い文字の太さです。既定値は`300`です。

`h1`と`h2`の`fontWeight`になります。v9.6.0の部品のスタイルで、この値を直接読むところはありません。

## `typography.fontWeightRegular`

通常の文字の太さです。既定値は`400`です。

`h3`、`h4`、`h5`、`subtitle1`、`body1`、`body2`、`caption`、`overline`の`fontWeight`になります。部品のスタイルで直接読むのは、タッチで開いたTooltip（`touch`のとき）の文字だけです。

## `typography.fontWeightMedium`

少し太い文字の太さです。既定値は`500`です。

`h6`、`subtitle2`、`button`の`fontWeight`になります。Button、Fab、Tab、ToggleButtonの文字は`button`を使うので、この値で決まります。

直接読む部品もあります。v9.6.0では次のとおりです。

- `variant="filled"`のAlertの文字
- AlertTitleの文字
- Badgeの数字
- ListSubheaderの文字
- 見出しの行（`variant="head"`）のTableCellの文字
- Tooltipの文字

![見本「FontWeights」の画面](/images/mui-complete-manual/book/key-typography-base/FontWeights.png =700x)

:::details FontWeights.tsx（コード、87行）
```tsx:FontWeights.tsx
import Alert from '@mui/material/Alert';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled, type Theme } from '@mui/material/styles';

const PANELS: Array<[string, Theme]> = [
  ['fontWeightMedium: 500 (default)', createTheme()],
  // h6・subtitle2・buttonの太さと、fontWeightMediumを直接読む部品が変わる
  ['fontWeightMedium: 700', createTheme({ typography: { fontWeightMedium: 700 } })],
];

// 2つのテーマを左右に並べて比べる
const PanelGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
  alignItems: 'start',
}));

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

const ActionRow = styled(Stack)(({ theme }) => ({
  flexWrap: 'wrap',
  alignItems: 'center',
  marginTop: theme.spacing(1.5),
  marginBottom: theme.spacing(1.5),
}));

const SummaryAlert = styled(Alert)(({ theme }) => ({
  marginTop: theme.spacing(1.5),
}));

export default function FontWeights() {
  return (
    <PanelGrid>
      {PANELS.map(([label, theme]) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface>
            <Typography variant="overline" component="p" color="textSecondary">
              {label}
            </Typography>
            <Typography variant="h6">Today&apos;s tasks</Typography>
            <ActionRow direction="row" spacing={3} useFlexGap>
              <Button variant="contained">Add task</Button>
              <Badge badgeContent={4} color="primary">
                <Typography>Inbox</Typography>
              </Badge>
            </ActionRow>
            <Table size="small" aria-label="Tasks">
              <TableHead>
                <TableRow>
                  <TableCell>Task</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell>Write tests</TableCell>
                  <TableCell>Open</TableCell>
                </TableRow>
              </TableBody>
            </Table>
            <SummaryAlert variant="filled" severity="success">
              2 tasks completed today.
            </SummaryAlert>
          </Surface>
        </ThemeProvider>
      ))}
    </PanelGrid>
  );
}
```
:::

```ts
const theme = createTheme({
  typography: {
    fontWeightMedium: 600,
  },
});
```

## `typography.fontWeightBold`

太字の太さです。既定値は`700`です。

バリアントには使われません。CssBaselineとScopedCssBaselineが、`<strong>`と`<b>`の`font-weight`にこの値を使います。CssBaselineを入れていない画面では、この値を変えても何も変わりません。

`sx`では`fontWeight: 'fontWeightBold'`と書くと、この値になります。`fontWeightLight`、`fontWeightRegular`、`fontWeightMedium`も同じように書けます。

## `typography.pxToRem`

pxの数を受け取り、remの文字列を返す関数です。既定の計算は次のとおりです。

```ts
const coef = fontSize / 14;
const pxToRem = (size: number) => `${(size / htmlFontSize) * coef}rem`;
```

既定のテーマでは`theme.typography.pxToRem(16)`が`1rem`、`pxToRem(13)`が`0.8125rem`です。

13のバリアントの`fontSize`はこの関数で作られます。部品のスタイルでも、決まった大きさをremにするのに使われています。v9.6.0でこの関数を呼ぶ部品は、Avatar、Badge、BottomNavigationAction、Button（`small`と`large`の文字）、Chip、Icon、IconButton、ImageListItemBar、ListSubheader、PaginationItem、Rating、Slider、SvgIcon（`fontSize`の`small`、`medium`、`large`）、Tab、TableCell、TablePagination、ToggleButton、Tooltipです。たとえばChipの文字は`pxToRem(13)`、Tooltipの文字は`pxToRem(11)`です。

自分のスタイルでも、`fontSize`と`htmlFontSize`に合わせた大きさにしたいときに使えます。

```tsx
import { styled } from '@mui/material/styles';

const TaskCount = styled('span')(({ theme }) => ({
  fontSize: theme.typography.pxToRem(13),
}));
```

`createTypography()`は、`typography`に`pxToRem`の関数が渡されると、上の計算の代わりにそれを使います。ただし、v9.6.0の型（`TypographyVariantsOptions`）には`pxToRem`が無いので、TypeScriptでは`createTheme({ typography: { pxToRem } })`は型のエラーになります。

## CSSテーマ変数を有効にしたとき

`cssVariables: true`にすると、各バリアントが`--mui-font-<バリアント>`の変数になります。値は`font`の一括指定の形（`400 1rem/1.5 "Roboto", "Helvetica", "Arial", sans-serif`）で、`letterSpacing`と`textTransform`は入りません。この章の8つのキーは、変数になりません。

## 型

`theme.typography`の型は`TypographyVariants`です。基本のキーは`FontStyle`、`pxToRem`は`TypographyUtils`で宣言されています。

```ts
interface FontStyle {
  fontFamily: React.CSSProperties['fontFamily'];
  fontSize: number;
  fontWeightLight: React.CSSProperties['fontWeight'];
  fontWeightRegular: React.CSSProperties['fontWeight'];
  fontWeightMedium: React.CSSProperties['fontWeight'];
  fontWeightBold: React.CSSProperties['fontWeight'];
  htmlFontSize: number;
}

interface FontStyleOptions extends Partial<FontStyle> {
  allVariants?: React.CSSProperties | undefined;
}

interface TypographyUtils {
  pxToRem: (px: number) => string;
}
```

`createTheme()`に渡すときの型は`TypographyVariantsOptions`で、`FontStyleOptions`のキーとバリアントのキーをすべて省略できます。
