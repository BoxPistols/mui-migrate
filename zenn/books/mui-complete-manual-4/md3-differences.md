---
title: "Material Design 3とMUI：違いと、寄せるときに起きること"
---

Material UI v9.6.0の部品はMaterial Design 2（MD2）をもとにしています。この章では、Material Design 3（MD3）との違いを、MUIのテーマのどのキーにあたるかで整理し、テーマだけでMD3に寄せたときにどこまでできて、どこで見た目が崩れるかを、見本とソースで示します。読み終えると、寄せる範囲を決めて、あとでMUIがMD3に対応したときに外しやすい形でテーマを書けるようになります。

MUIのMD3への対応の経緯と見通しは「Material Design 3とMUI：いまの対応と見通し」にまとめました。

## 値の出どころ

この章のMD3の値は、次の2つで確かめました（2026年12月10日）。

- MD3の仕様のサイト（https://m3.material.io/ ）。ページごとにURLを書きます
- Googleが作るMD3のWeb向けの実装Material Webのトークンのファイル（https://github.com/material-components/material-web/tree/main/tokens/versions/v0_192 ）。仕様のサイトの表に値が出ていないもの（色の値、部品の寸法）は、ここから取りました。Material Webは保守のみの状態で、Material 3 Expressiveは実装されていません（https://m3.material.io/develop/web ）。この章の部品の寸法は、Expressiveより前のMD3の基準の値です

色は、MD3の基準の配色（baseline。紫の`#6750a4`を主な色にした配色）を使います。自分のブランドの色からMD3の配色を作るときは、Googleの`@material/material-color-utilities`（https://github.com/material-foundation/material-color-utilities ）で計算できます。

## MD2とMD3の違いを、テーマのキーで整理する

### 色の役割とトーンのパレット

MD3は、1つの元の色から5つの鍵の色（primary、secondary、tertiary、neutral、neutral variant）を作り、それぞれを0（黒）から100（白）までのトーンのパレットにして、トーンを色の役割に割り当てます。たとえば、ライトでは`primary`の役割にトーン40、`on primary`にトーン100を当てます（https://m3.material.io/styles/color/system/how-the-system-works ）。色の役割は26個あり、primary、secondary、tertiary、error、surface、outlineの6つの組に分かれます（https://m3.material.io/styles/color/roles ）。

MUIの`palette`は、色ごとに`main`、`light`、`dark`、`contrastText`の4つを持つ形です。MD3の役割と1対1には対応しません。

| MD3の色の役割 | 基準の値（ライト） | 近いMUIのキー | 合わないところ |
| --- | --- | --- | --- |
| primary | `#6750a4` | `palette.primary.main` | |
| on primary | `#ffffff` | `palette.primary.contrastText` | |
| primary container | `#eaddff` | 無い | `light`は`main`から計算された明るい色で、役割が違う |
| on primary container | `#21005d` | 無い | |
| secondary | `#625b71` | `palette.secondary.main` | |
| secondary container | `#e8def8` | 無い | tonalのButtonやNavigation barの選択中の印に使う色 |
| tertiary | `#7d5260` | 無い | 独自の色として足す |
| error | `#b3261e` | `palette.error.main` | |
| error container | `#f9dedc` | 無い | |
| surface | `#fef7ff` | `palette.background.default` | |
| surface container（5段） | `#ffffff`〜`#e6e0e9` | `palette.background.paper`の1つだけ | 段の数が足りない |
| on surface | `#1d1b20` | `palette.text.primary` | |
| on surface variant | `#49454f` | `palette.text.secondary` | |
| outline | `#79747e` | 無い | OutlinedInputの枠の色は`palette`のキーでなく、ソースに書かれた`rgba(0, 0, 0, 0.23)` |
| outline variant | `#cac4d0` | `palette.divider` | |
| inverse surface | `#322f35` | 無い | Snackbarの地は`background.default`から`emphasize()`で計算される |

MUIには、MD2の役割にあってMD3に無い`warning`、`info`、`success`もあります。MD3の色の役割にこの3つは無いので、MD3に寄せるときも残しておきます。

次の見本は、左が既定のテーマ、右がMD3の基準の配色の色を、対応するキーに入れただけのテーマです。色は変わりますが、角、影、文字の大文字、Switchの形はMD2のままです。入力欄は、ラベルを入力欄の上に置く形（FormLabelとOutlinedInput）で描いています。ラベルの色は`palette.text.secondary`（on surface variantを入れたキー）です。

![見本「ColorMapping」の画面](/images/mui-complete-manual/book/md3-differences/ColorMapping.png =700x)

:::details ColorMapping.tsx（コード、109行）
```tsx:ColorMapping.tsx
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 右は、MD3の基準の配色（ライト）の色を、対応するpaletteのキーに入れただけのテーマ。
// 角・影・文字の形は変えていない
const md3Colors = createTheme({
  palette: {
    primary: { main: '#6750a4', contrastText: '#ffffff' },
    secondary: { main: '#625b71', contrastText: '#ffffff' },
    error: { main: '#b3261e', contrastText: '#ffffff' },
    background: { default: '#fef7ff', paper: '#f7f2fa' },
    text: { primary: '#1d1b20', secondary: '#49454f' },
    divider: '#cac4d0',
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'Default theme', theme: createTheme() },
  { label: 'MD3 baseline colors in palette', theme: md3Colors },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で塗る箱。読んでいる画面がダークでも、中はそのテーマの色になる。
// 入れ子のテーマにはtheme.varsが無いので、無いときはthemeから読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 列の見出しにする等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 幅が足りないときは折り返す横並び。向きと間隔は、使う側でStackのpropsに書く
const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
  alignItems: 'center',
});

// 入力欄の上に置くラベル。入力欄との間を4px空け、文字はlabelのレシピと同じ14pxにする
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  marginBottom: theme.spacing(0.5),
  fontSize: theme.typography.pxToRem(14),
}));

// CardContentは最後の子の下の余白だけ24pxなので、ほかの辺と同じ16pxにそろえる
const TaskCardContent = styled(CardContent)(({ theme }) => ({
  '&:last-child': { paddingBottom: theme.spacing(2) },
}));

export default function ColorMapping() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme }, index) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <CodeLabel>{label}</CodeLabel>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained">Save</Button>
              <Button variant="outlined">Cancel</Button>
              <Button color="error">Delete</Button>
            </ControlRow>
            <ControlRow direction="row" spacing={1} useFlexGap>
              <Chip label="Open" color="primary" />
              <Chip label="Review" variant="outlined" />
              <Switch defaultChecked slotProps={{ input: { 'aria-label': 'Notify' } }} />
              <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
            </ControlRow>
            {/* 入れ子のテーマには描く側のラベルの設定が届かないので、ラベルを入力欄の上に置く形を画面のコードで組む */}
            <FormControl size="small">
              <FieldLabel htmlFor={`color-mapping-assignee-${index}`}>Assignee</FieldLabel>
              <OutlinedInput id={`color-mapping-assignee-${index}`} defaultValue="Alex" />
            </FormControl>
            <Card>
              <TaskCardContent>
                <Typography variant="subtitle2">Write release notes</Typography>
                <Typography variant="body2" color="textSecondary">
                  Due Friday
                </Typography>
              </TaskCardContent>
            </Card>
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

MD3の役割をテーマに持たせるには、型を足して独自のキーを作ります。v9.6.0の`createPalette`は、`primary`、`secondary`、`error`、`warning`、`info`、`success`の6つだけを`augmentColor()`にかけて`light`、`dark`、`contrastText`を計算します。独自の色（下の`tertiary`）は計算されないので、4つを自分で渡します。

```ts
import { createTheme } from '@mui/material/styles';

// MD3 の色の役割のうち、MUI に入れ物が無いものを型に足す
declare module '@mui/material/styles' {
  interface PaletteColor {
    container?: string;
    onContainer?: string;
  }
  interface SimplePaletteColorOptions {
    container?: string;
    onContainer?: string;
  }
  interface Palette {
    tertiary: PaletteColor;
    surfaceContainer: {
      lowest: string;
      low: string;
      default: string;
      high: string;
      highest: string;
    };
    outline: {
      default: string;
      variant: string;
    };
  }
  interface PaletteOptions {
    tertiary?: SimplePaletteColorOptions;
    surfaceContainer?: Partial<Palette['surfaceContainer']>;
    outline?: Partial<Palette['outline']>;
  }
}

declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    tertiary: true;
  }
}

export const theme = createTheme({
  palette: {
    primary: { main: '#6750a4', contrastText: '#ffffff', container: '#eaddff', onContainer: '#21005d' },
    secondary: { main: '#625b71', contrastText: '#ffffff', container: '#e8def8', onContainer: '#1d192b' },
    // 独自の色は light・dark・contrastText が計算されないので、すべて渡す
    tertiary: { main: '#7d5260', light: '#ffd8e4', dark: '#633b48', contrastText: '#ffffff', container: '#ffd8e4', onContainer: '#31111d' },
    error: { main: '#b3261e', contrastText: '#ffffff', container: '#f9dedc', onContainer: '#410e0b' },
    background: { default: '#fef7ff', paper: '#f3edf7' },
    text: { primary: '#1d1b20', secondary: '#49454f' },
    divider: '#cac4d0',
    surfaceContainer: {
      lowest: '#ffffff',
      low: '#f7f2fa',
      default: '#f3edf7',
      high: '#ece6f0',
      highest: '#e6e0e9',
    },
    outline: { default: '#79747e', variant: '#cac4d0' },
  },
});
```

:::message
`palette`に足すオブジェクトに、文字の値の`main`を持たせると、`color`のpropを持つ部品（Button、Chipなど）がそれを色の1つとして読み、色ごとのスタイルを作ります（`utils/createSimplePaletteValueFilter.js`）。面の色の段のように、部品の`color`に使わない値の入れ物には、`main`という名前のキーを使わないでください。上の例で`surfaceContainer`と`outline`のキーを`default`にしているのはこのためです。
:::

### 面の色と高さ

MD2は、面の高さを影で表し、ダークでは高い面ほど白を重ねて明るくします。MD3は、既定では面の色のトーンの違いで面の区切りを表します。

> By default, Material 3's surfaces use tonal difference to indicate separation.
>
> 既定では、Material 3の面は、トーンの違いで区切りを表します。

出どころ: https://m3.material.io/styles/elevation/applying-elevation （2026年12月10日に確認）

MD3の高さは0から5の6段（0、1、3、6、8、12dp）だけで、面の色の役割（surface container）は高さとは結び付いていないと書かれています。高さを面の色で表す`surface tint`の色は非推奨になりました（https://m3.material.io/styles/elevation/tokens ）。

MUIでは、高さはPaperの`elevation`（0から24）で、影（`shadows`）とダークの重ね色（`overlays`）が同時に決まります。v9.6.0のPaperは、`elevation`に応じて`--Paper-shadow`と`--Paper-overlay`のCSS変数を要素に書き、`box-shadow`と`background-image`で使います（`Paper/Paper.js`）。CSSテーマ変数を使わないダークのテーマでは、重ね色の濃さを`getOverlayAlpha(elevation)`で計算します。

| | MD3 | Material UI v9.6.0 |
| --- | --- | --- |
| 段の数 | 6（0〜5） | 25（`shadows`の0〜24） |
| 面の区切り | 面の色のトーンの違い（surface containerの5段） | 影。ダークでは白の重ね色も |
| ダークで面を明るくする仕組み | surface containerの色そのものが明るい | `background.paper`に白の半透明を重ねる |
| Menu | surface container、高さ2（3dp） | Popoverの`elevation`の既定値8 |
| Dialog | surface container high、高さ3（6dp） | Paperの`elevation`を24にしている |

次の見本は、ダークで、左が既定のテーマ、右がPaperの影と重ね色を消し、`elevation`ごとにMD3のダークのsurface containerの色を当てたテーマです。

![見本「SurfacesDark」の画面](/images/mui-complete-manual/book/md3-differences/SurfacesDark.png =700x)

:::details SurfacesDark.tsx（コード、91行）
```tsx:SurfacesDark.tsx
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 左: 既定のダーク。elevation の段に応じて影と白の重ね色（overlays）が付く
const defaultDark = createTheme({ palette: { mode: 'dark' } });

// 右: MD3 の基準の配色（ダーク）の面の色を、Paper の elevation ごとに当てたテーマ。
// 重ね色を消し、影も消して、面の色の違いだけで高さを表す
const md3Dark = createTheme({
  palette: {
    mode: 'dark',
    background: { default: '#141218', paper: '#211f26' },
    text: { primary: '#e6e0e9', secondary: '#cac4d0' },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          boxShadow: 'none',
          variants: [
            { props: { elevation: 1 }, style: { backgroundColor: '#1d1b20' } },
            { props: { elevation: 2 }, style: { backgroundColor: '#211f26' } },
            { props: { elevation: 3 }, style: { backgroundColor: '#2b2930' } },
            { props: { elevation: 8 }, style: { backgroundColor: '#36343b' } },
          ],
        },
      },
    },
  },
});

const LEVELS = [1, 2, 3, 8];

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'Default dark', theme: defaultDark },
  { label: 'MD3 surface containers', theme: md3Dark },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で塗る箱。読んでいる画面がライトでも、中はそのテーマのダークの色になる。
// 入れ子のテーマにはtheme.varsが無いので、無いときはthemeから読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 列の見出しにする等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// elevationの段ごとの面。段はPaperのpropsで渡す
const LevelCard = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.5),
}));

export default function SurfacesDark() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <CodeLabel>{label}</CodeLabel>
            {LEVELS.map((level) => (
              <LevelCard key={level} elevation={level}>
                <Typography variant="body2">elevation={level}</Typography>
                <Typography variant="caption" color="textSecondary">
                  3 tasks due this week
                </Typography>
              </LevelCard>
            ))}
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

```ts
import { createTheme } from '@mui/material/styles';

export const surfaceTheme = createTheme({
  palette: {
    mode: 'dark',
    background: { default: '#141218', paper: '#211f26' },
    text: { primary: '#e6e0e9', secondary: '#cac4d0' },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          boxShadow: 'none',
          variants: [
            { props: { elevation: 1 }, style: { backgroundColor: '#1d1b20' } },
            { props: { elevation: 2 }, style: { backgroundColor: '#211f26' } },
            { props: { elevation: 3 }, style: { backgroundColor: '#2b2930' } },
            { props: { elevation: 8 }, style: { backgroundColor: '#36343b' } },
          ],
        },
      },
    },
  },
});
```

この書き方で起きることは次のとおりです。

- `elevation`の段ごとに色を当てるので、使っている段（Paperの既定の1、AppBarの4、Menuの8、Drawerの16、Dialogの24など）をすべて並べる必要がある。並べ忘れた段は`background.paper`の色になる
- 影をすべて消すと、ライトでMenuやDialogが地と区切れなくなることがある。MD3もFAB、Menu、Dialogには高さを付けている（上の表）。影を消すのはダークだけにするか、`shadows`を少ない段の値に作り直す（「テーマのキー：shadows」）
- MUI Xの部品など、Paperを通らずに`background.paper`を直接読む部品は、この上書きの影響を受けない

### 形（角の丸み）

MD3は、角の丸みを10段の目盛りで決め、部品ごとにどの段を使うかを決めます。MD2は、部品の大きさで3段に分けていました（https://m3.material.io/styles/shape/corner-radius-scale ）。

| MD3の段 | 値 |
| --- | --- |
| None | 0dp |
| Extra small | 4dp |
| Small | 8dp |
| Medium | 12dp |
| Large | 16dp |
| Large increased | 20dp |
| Extra large | 28dp |
| Extra large increased | 32dp |
| Extra extra large | 48dp |
| Full | 完全な丸 |

MUIの角は、`shape.borderRadius`（既定値は4）の1つの値を、ButtonもTextFieldもPaperも同じように読みます（どの部品が読むかは「テーマのキー：shape」）。部品ごとのMD3の段と、v9.6.0の角は次のとおりです。MD3の段はMaterial Webのトークンの値です。

| 部品 | MD3 | Material UI v9.6.0 |
| --- | --- | --- |
| Button | Full | `shape.borderRadius`（4px） |
| FAB | Large（16dp） | 丸（`50%`）。`variant="extended"`は高さの半分 |
| Chip（filter chip） | Small（8dp） | 16px（`32 / 2`の固定の値） |
| TextField（outlined） | Extra small（4dp） | `shape.borderRadius`（4px） |
| Menu | Extra small（4dp） | `shape.borderRadius`（4px） |
| Dialog | Extra large（28dp） | `shape.borderRadius`（4px） |

TextFieldとMenuは、MD3でも4dpで、MUIの既定と同じです。MD3に寄せるために`shape.borderRadius`を大きくすると、MD3で4dpの部品まで丸くなります。

次の見本は、左が`shape.borderRadius`を28にしたテーマ、右がButtonの角だけを`components`で丸くしたテーマです。

![見本「LargeCorners」の画面](/images/mui-complete-manual/book/md3-differences/LargeCorners.png =700x)

:::details LargeCorners.tsx（コード、105行）
```tsx:LargeCorners.tsx
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import OutlinedInput from '@mui/material/OutlinedInput';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// 左: shape.borderRadius を MD3 の extra large（28）にしたテーマ。角を読む部品がすべて28pxになる
const globalCorners = createTheme({ shape: { borderRadius: 28 } });

// 右: Button の角だけを丸くしたテーマ。ButtonGroup の外側の箱と ToggleButton は shape.borderRadius（4）のまま
const buttonOnly = createTheme({
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 9999 } } },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'shape.borderRadius: 28', theme: globalCorners },
  { label: 'MuiButton borderRadius: 9999 only', theme: buttonOnly },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で塗る箱。読んでいる画面がダークでも、中はそのテーマの色になる。
// 入れ子のテーマにはtheme.varsが無いので、無いときはthemeから読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 列の見出しにする等幅のコードのラベル。
// 見本の高さが上限の500pxに近いので、行の高さが増えるcaptionにせず、body1の行の高さのまま文字だけ12pxにする
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.body1,
  fontFamily: 'monospace',
  fontSize: theme.typography.pxToRem(12),
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// Surfaceは子を横いっぱいに広げるので、ボタンのグループは中身の幅のまま左に寄せる
const TaskActions = styled(ButtonGroup)({ alignSelf: 'flex-start' });
const TaskFilter = styled(ToggleButtonGroup)({ alignSelf: 'flex-start' });

// Menuの面（PopoverのPaper）と同じく、はみ出しを隠す。Menuは別の場所に描かれて見本に出ない
const MenuSurface = styled(Paper)({
  overflowX: 'hidden',
  overflowY: 'auto',
});

// sxの数で書いた角がshape.borderRadiusの倍になることを見せる箱なので、ここだけsxで書く。
// sxのborderRadius: 1は、shape.borderRadiusの1倍になる
function SxCorner() {
  return (
    <Paper variant="outlined" sx={{ p: 1, borderRadius: 1 }}>
      sx borderRadius: 1
    </Paper>
  );
}

export default function LargeCorners() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <CodeLabel>{label}</CodeLabel>
            <OutlinedInput defaultValue="Write report" inputProps={{ 'aria-label': 'Task name' }} />
            <TaskActions variant="contained" aria-label="Task actions">
              <Button>Edit</Button>
              <Button>Move</Button>
              <Button>Archive</Button>
            </TaskActions>
            <TaskFilter size="small" value="open" aria-label="Task filter">
              <ToggleButton value="all">All</ToggleButton>
              <ToggleButton value="open">Open</ToggleButton>
              <ToggleButton value="done">Done</ToggleButton>
            </TaskFilter>
            <Alert severity="warning">2 tasks are overdue</Alert>
            <MenuSurface elevation={8}>
              <MenuList dense>
                <MenuItem selected>Sort by due date</MenuItem>
                <MenuItem>Sort by assignee</MenuItem>
              </MenuList>
            </MenuSurface>
            <SxCorner />
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

左のテーマで起きていることは次のとおりです。

- 入力欄（OutlinedInput）の角も28pxになる。MD3のTextFieldは4dpなので、MD3より丸くなる
- 既定のテーマの浮き上がるラベルを使っている画面では、ラベルの切り欠きが、左上の曲線の途中にかかる。OutlinedInputの枠（`fieldset`）は左右に`padding: '0 8px'`の固定の余白を持ち、ラベルの切り欠き（`legend`）はその内側から始まる（`OutlinedInput/NotchedOutline.js`）。ラベルは`translate(14px, -9px) scale(0.75)`の固定の位置に置かれる（`InputLabel/InputLabel.js`）。角が28pxだと、曲線の範囲が切り欠きの始まりより広くなり、曲線が途中で切れる。見本の入力欄はラベルを付けないOutlinedInputなので、切り欠きは出ていない。ラベルを枠の外の上に置く形（「MUIリセット：入力欄のラベルを枠の外に置く」）では切り欠きを開けないので、この重なりは起きない
- Menuの面（Popoverの`Paper`）は`overflowX: 'hidden'`なので、角の内側にはみ出す選択中の項目の地が、曲線で切られる。MenuItemは角を持たないので、選択中やポインターを乗せたときの地の角が曲線に合わない
- 2行以上のAlertも28pxの角になる
- `sx={{ borderRadius: 1 }}`のように数で書いた角は、`shape.borderRadius`の倍になる（`@mui/system`の`borders.js`）。既存のコードの`borderRadius: 2`は56pxになる

右のテーマで起きていることは次のとおりです。

- `variant="contained"`のButtonGroupでは、影がグループの外側の箱に付き、その箱の角は`shape.borderRadius`のまま（`ButtonGroup/ButtonGroup.js`）。中のButtonは丸いのに、影の角が四角く残る。ButtonGroupの`root`にも同じ角を書くと揃う
- ToggleButtonはButtonの上書きを受けない。ToggleButtonとToggleButtonGroupの両方に角を書く
- ButtonGroupとToggleButtonGroupの中の部品は、グループのスタイルがつなぎ目の側の角を0にするので（セレクタは`.MuiButtonGroup-firstButton`などの2つのクラスで、Buttonの`styleOverrides`より強い）、外側だけが丸くなる

部品ごとにMD3の段を当てるテーマは次のように書けます。`shape.borderRadius`は既定の4のまま残します。

```ts
import { createTheme } from '@mui/material/styles';

export const shapeTheme = createTheme({
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 9999 } },
    },
    // ButtonGroup の外側の箱（contained のときの影）も同じ角にする
    MuiButtonGroup: { styleOverrides: { root: { borderRadius: 9999 } } },
    MuiToggleButtonGroup: { styleOverrides: { root: { borderRadius: 9999 } } },
    MuiToggleButton: { styleOverrides: { root: { borderRadius: 9999 } } },
    // MD3 の Chip（filter chip など）は small（8px）
    MuiChip: { styleOverrides: { root: { borderRadius: 8 } } },
    // MD3 の Card は medium（12px）
    MuiCard: { styleOverrides: { root: { borderRadius: 12 } } },
    // MD3 の Dialog は extra large（28px）
    MuiDialog: { styleOverrides: { paper: { borderRadius: 28 } } },
    // MD3 の FAB は large（16px）
    MuiFab: { styleOverrides: { root: { borderRadius: 16 } } },
  },
});
```

Cardの12pxは、MD3の仕様のサイトの角の段のページにある「Customizing the corner size of the medium style applies the change to all components using this style, such as cards and small FABs」（mediumの段の大きさを変えると、cardや小さいFABなど、この段を使うすべての部品に変更が及ぶ）という説明によります（https://m3.material.io/styles/shape/corner-radius-scale ）。

### 状態の層（ポインター、フォーカス、押したとき）

MD3は、部品の状態を、中身（文字やアイコン）の色を決まった濃さで重ねた層で表します（https://m3.material.io/foundations/interaction/states/state-layers ）。

> The state layer is an overlay with a fixed opacity for each state and uses the same color as the content.
>
> 状態の層は、状態ごとに決まった濃さを持つ重ねの層で、中身と同じ色を使います。

| 状態 | MD3（仕様のサイト） | Material UI v9.6.0（ライト） |
| --- | --- | --- |
| ポインターを乗せたとき | 8% | `palette.action.hoverOpacity`が`0.04`。`palette.action.hover`は`rgba(0, 0, 0, 0.04)` |
| フォーカス | 10% | `palette.action.focusOpacity`が`0.12`。`palette.action.focus`は`rgba(0, 0, 0, 0.12)` |
| 押したとき | 10% | リップル（`currentColor`を濃さ`0.3`で広げる。`ButtonBase/TouchRipple.js`） |
| ドラッグ | 16% | 無い |

:::message
Material Webのトークン（`_md-sys-state.scss`、v0_192）では、フォーカスと押したときの濃さが`0.12`です。仕様のサイトの表（`0.1`）と合いません。この章は仕様のサイトの値を使います。
:::

MUIの部品が状態の色をどう作るかは、部品ごとに違います（v9.6.0のソースで確認）。

| 部品 | ポインターを乗せたときの地 |
| --- | --- |
| Button（`text`、`outlined`） | `palette[color].main`を`hoverOpacity`の濃さで。中身の色と同じで、MD3の考え方に近い |
| Button（`contained`） | `palette[color].dark`。重ねの層ではなく、別の色に替える |
| IconButton、Checkbox、Switch | `palette.action.active`か`palette[color].main`を`hoverOpacity`の濃さで |
| ToggleButton | `palette.text.primary`を`hoverOpacity`の濃さで |
| MenuItem、ListItemButton | `palette.action.hover`（固定の色） |

`palette.action.hover`は`hoverOpacity`から計算されません。v9.6.0の`createPalette`は、ライトの既定値として`hover: 'rgba(0, 0, 0, 0.04)'`と`hoverOpacity: 0.04`を別々に持っています。`hoverOpacity`だけを`0.08`にすると、Buttonは8%になり、MenuItemとListItemButtonは4%のまま残ります。

次の見本は、左が既定のテーマ、右が`hoverOpacity`と`focusOpacity`だけをMD3の値にしたテーマです。ポインターを乗せたときの地は見本では出せないので、部品のスタイルと同じ式で塗った箱で見せています。

![見本「StateLayers」の画面](/images/mui-complete-manual/book/md3-differences/StateLayers.png =700x)

:::details StateLayers.tsx（コード、115行）
```tsx:StateLayers.tsx
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, alpha, createTheme, styled, useTheme } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';
import type { CSSProperties } from 'react';

// 右: MD3 の状態の層の濃さ（ポインター 8%、フォーカス 10%）を hoverOpacity と focusOpacity に入れたテーマ。
// action.hover は hoverOpacity から計算されないので、既定の 4% のまま残る
const md3Opacity = createTheme({
  palette: {
    primary: { main: '#6750a4' },
    action: { hoverOpacity: 0.08, focusOpacity: 0.1 },
  },
});

const COLUMNS: { label: string; theme: Theme }[] = [
  { label: 'Default theme', theme: createTheme() },
  { label: 'hoverOpacity 0.08, focusOpacity 0.1', theme: md3Opacity },
];

// 色見本の四角の大きさ
const SWATCH_WIDTH = 32;
const SWATCH_HEIGHT = 24;

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で塗る箱。読んでいる画面がダークでも、中はそのテーマの色になる。
// 入れ子のテーマにはtheme.varsが無いので、無いときはthemeから読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 列の見出しにする等幅のコードのラベル
const CodeLabel = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 上下の余白を詰めたListItemButton
const CompactItemButton = styled(ListItemButton)(({ theme }) => ({
  paddingTop: theme.spacing(0.5),
  paddingBottom: theme.spacing(0.5),
}));

// 色見本の四角。塗る色はテーマから計算した値なので、CSS変数--swatch-colorで受け取る
const SwatchColor = styled('div')(({ theme }) => ({
  width: SWATCH_WIDTH,
  height: SWATCH_HEIGHT,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: 'var(--swatch-color)',
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

// ポインターを乗せたときの地の色は見本では出せないので、部品のスタイルと同じ式で塗った箱で見せる
function Swatch({ label, color }: { label: string; color: string }) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <SwatchColor style={{ '--swatch-color': color } as CSSProperties} />
      <Typography variant="caption">{label}</Typography>
    </Stack>
  );
}

function Swatches() {
  const theme = useTheme();
  const { action, primary } = theme.palette;
  return (
    <Stack spacing={1}>
      <Swatch label={`Button text, hover: primary ${action.hoverOpacity}`} color={alpha(primary.main, action.hoverOpacity)} />
      <Swatch label={`ListItemButton, hover: action.hover`} color={action.hover} />
    </Stack>
  );
}

export default function StateLayers() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <CodeLabel>{label}</CodeLabel>
            <Paper variant="outlined">
              <MenuList dense>
                <MenuItem>All tasks</MenuItem>
                <MenuItem selected>Open (selected)</MenuItem>
                <MenuItem className="Mui-focusVisible">Done (focused)</MenuItem>
              </MenuList>
            </Paper>
            <Paper variant="outlined">
              <CompactItemButton selected className="Mui-focusVisible">
                <ListItemText primary="Selected and focused" />
              </CompactItemButton>
            </Paper>
            <Swatches />
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

`hover`と`focus`も同じ濃さで書きます。MD3の層の色は中身の色なので、文字の色（on surface、`#1d1b20`）を使います。

```ts
import { createTheme } from '@mui/material/styles';

export const stateTheme = createTheme({
  palette: {
    action: {
      hoverOpacity: 0.08,
      focusOpacity: 0.1,
      // hover と focus は hoverOpacity・focusOpacity から計算されないので、同じ濃さを自分で書く
      hover: 'rgba(29, 27, 32, 0.08)',
      focus: 'rgba(29, 27, 32, 0.1)',
    },
  },
});
```

`variant="contained"`のButtonのポインターの色は、`palette.primary.dark`を替えると変わります。MD3の8%の層に合わせるなら、`main`（`#6750a4`）に中身の色（`#ffffff`）を8%重ねた色を`dark`に渡します。ただし`dark`はほかの部品（`color="primary"`のChipの中のAvatarの地など）でも使われます。

押したときのリップルは、テーマの`components.MuiButtonBase.defaultProps.disableRipple`で消せます。ButtonBaseの型の説明には、リップルを消すとキーボードのフォーカスの見た目が既定では無くなるので、`.Mui-focusVisible`のスタイルを書くようにとあります（`ButtonBase/ButtonBase.d.ts`）。

### 文字の段階

MD3の文字の段階は、display、headline、title、body、labelの5つの役割に、それぞれlarge、medium、smallの3つの大きさを持つ15のスタイルです。Material 3 Expressiveで、太さを上げた強調のスタイル15個が足されました（https://m3.material.io/styles/typography/type-scale-tokens ）。MUIの`typography`は、h1〜h6、subtitle1・2、body1・2、button、caption、overlineの13のバリアントです。

基準の15のスタイルの値は次のとおりです（Material Webの`_md-sys-typescale.scss`）。字体は、display・headline・title largeがbrand、title medium・title small・body・labelがplainで、どちらも既定はRobotoです。

| MD3のスタイル | 大きさ | 行の高さ | 太さ | 近いMUIのバリアント（既定の大きさ） |
| --- | --- | --- | --- | --- |
| display large | 3.5625rem（57px） | 4rem | 400 | h2（3.75rem） |
| display medium | 2.8125rem（45px） | 3.25rem | 400 | h3（3rem） |
| display small | 2.25rem（36px） | 2.75rem | 400 | h4（2.125rem） |
| headline large | 2rem（32px） | 2.5rem | 400 | 無い |
| headline medium | 1.75rem（28px） | 2.25rem | 400 | 無い |
| headline small | 1.5rem（24px） | 2rem | 400 | h5（1.5rem） |
| title large | 1.375rem（22px） | 1.75rem | 400 | h6（1.25rem、太さ500） |
| title medium | 1rem（16px） | 1.5rem | 500 | subtitle1（1rem、太さ400） |
| title small | 0.875rem（14px） | 1.25rem | 500 | subtitle2（0.875rem、太さ500） |
| body large | 1rem（16px） | 1.5rem | 400 | body1（1rem） |
| body medium | 0.875rem（14px） | 1.25rem | 400 | body2（0.875rem） |
| body small | 0.75rem（12px） | 1rem | 400 | caption（0.75rem） |
| label large | 0.875rem（14px） | 1.25rem | 500 | button（0.875rem、大文字） |
| label medium | 0.75rem（12px） | 1rem | 500 | 無い |
| label small | 0.6875rem（11px） | 1rem | 500 | 無い |

MUIの部品は、決まったバリアントを読みます。Buttonは`typography.button`、MenuItemとListItemTextの主な文字は`body1`（`dense`のときは`body2`）を読みます。Chipの文字（13px）とTooltip（11px）は、`typography.pxToRem()`で計算した固定の大きさです。バリアントの名前をMD3の名前に増やしても、部品が読むバリアントは変わりません。

次の見本は、左が既定のテーマ、右がMD3の値を近い役目の既存のバリアントに入れたテーマです。名前はMUIのままなので、部品が読む文字もMD3の値になります。

![見本「TypeScale」の画面](/images/mui-complete-manual/book/md3-differences/TypeScale.png =700x)

:::details TypeScale.tsx（コード、82行）
```tsx:TypeScale.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme, TypographyVariant } from '@mui/material/styles';

// 右: MD3 の文字の段階（baseline）の値を、近い役目の既存のバリアントに入れたテーマ。
// 名前は MUI のまま（h5 に headline small の値、など）
const md3Type = createTheme({
  typography: {
    h5: { fontSize: '1.5rem', lineHeight: '2rem', fontWeight: 400, letterSpacing: 0 },
    h6: { fontSize: '1.375rem', lineHeight: '1.75rem', fontWeight: 400, letterSpacing: 0 },
    subtitle1: { fontSize: '1rem', lineHeight: '1.5rem', fontWeight: 500, letterSpacing: '0.009375rem' },
    body1: { fontSize: '1rem', lineHeight: '1.5rem', fontWeight: 400, letterSpacing: '0.03125rem' },
    body2: { fontSize: '0.875rem', lineHeight: '1.25rem', fontWeight: 400, letterSpacing: '0.015625rem' },
    button: { fontSize: '0.875rem', lineHeight: '1.25rem', fontWeight: 500, letterSpacing: '0.00625rem', textTransform: 'none' },
    caption: { fontSize: '0.75rem', lineHeight: '1rem', fontWeight: 400, letterSpacing: '0.025rem' },
  },
});

const ROWS: { variant: TypographyVariant; md3: string; text: string }[] = [
  { variant: 'h5', md3: 'headline small', text: 'Tasks' },
  { variant: 'h6', md3: 'title large', text: 'This week' },
  { variant: 'subtitle1', md3: 'title medium', text: 'Write release notes' },
  { variant: 'body1', md3: 'body large', text: 'Assigned to Alex' },
  { variant: 'body2', md3: 'body medium', text: 'Due Friday, 3 subtasks' },
  { variant: 'button', md3: 'label large', text: 'Add task' },
  { variant: 'caption', md3: 'body small', text: 'Updated 2 hours ago' },
];

const COLUMNS: { label: string; theme: Theme; showMd3: boolean }[] = [
  { label: 'Default theme', theme: createTheme(), showMd3: false },
  { label: 'MD3 baseline values', theme: md3Type, showMd3: true },
];

// 2つのテーマを左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 入れ子のテーマの地の色と文字の色で塗る箱。読んでいる画面がダークでも、中はそのテーマの色になる。
// 入れ子のテーマにはtheme.varsが無いので、無いときはthemeから読む
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// バリアントの名前を出す等幅のコードのラベル。
// 見本の高さが上限の500pxに近いので、行の高さが増えるcaptionにせず、body1の行の高さのまま文字だけ12pxにする
const CodeLabel = styled('code')(({ theme }) => ({
  display: 'block',
  ...theme.typography.body1,
  fontFamily: 'monospace',
  fontSize: theme.typography.pxToRem(12),
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 文字の見本。buttonとcaptionは既定でspanになるので、どのバリアントも1行ずつに分ける
const Sample = styled(Typography)({ display: 'block' });

export default function TypeScale() {
  return (
    <Columns>
      {COLUMNS.map(({ label, theme, showMd3 }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1}>
            <CodeLabel>{label}</CodeLabel>
            {ROWS.map(({ variant, md3, text }) => (
              <div key={variant}>
                <CodeLabel>{showMd3 ? `${variant} = ${md3}` : variant}</CodeLabel>
                <Sample variant={variant}>{text}</Sample>
              </div>
            ))}
          </Surface>
        </ThemeProvider>
      ))}
    </Columns>
  );
}
```
:::

MD3の名前でも書きたいときは、型を足して独自のバリアントを作ります。部品の中の文字には効かないので、画面で直接使う文字のためのものです。

```ts
import { createTheme } from '@mui/material/styles';
import type { CSSProperties } from 'react';

declare module '@mui/material/styles' {
  interface TypographyVariants {
    titleMedium: CSSProperties;
    labelLarge: CSSProperties;
  }
  interface TypographyVariantsOptions {
    titleMedium?: CSSProperties;
    labelLarge?: CSSProperties;
  }
}

declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    titleMedium: true;
    labelLarge: true;
  }
}

export const typeTheme = createTheme({
  typography: {
    titleMedium: { fontSize: '1rem', lineHeight: '1.5rem', fontWeight: 500, letterSpacing: '0.009375rem' },
    labelLarge: { fontSize: '0.875rem', lineHeight: '1.25rem', fontWeight: 500, letterSpacing: '0.00625rem' },
    button: { textTransform: 'none', letterSpacing: '0.00625rem' },
  },
});
```

label smallは11pxです。画面の文字を12px以上にする決まりがあるプロジェクトでは、この段は使わないか、12pxにします。

### 部品の違い

MD3の部品の寸法と、v9.6.0の近い部品の寸法を並べました。MD3の値はMaterial Webのトークン（Material 3 Expressiveより前の基準の値）です。

| MD3の部品 | MD3の寸法と色 | Material UI v9.6.0の近い部品 | v9.6.0の寸法と色 |
| --- | --- | --- | --- |
| Button（filled） | 高さ40px、角は完全な丸、地はprimary、影なし | Button（`contained`） | 高さ36.5px（`padding: '6px 16px'`と行の高さ1.75）、角4px、地は`primary.main`、影は`shadows[2]` |
| Button（tonal、elevated） | tonalは地がsecondary container、elevatedは地がsurface container lowで影が高さ1 | 無い | テーマに`variant`を足すか、`styled`の部品で描く |
| FAB | 56px、角16px、地はprimary container、高さ3 | Fab | 56px、丸、地は`primary.main`（`color="primary"`のとき）、`shadows[6]` |
| Navigation bar | 高さ80px、地はsurface container、選択中のアイコンの後ろに64×32pxの印 | BottomNavigation | 高さ56px、選択中は文字とアイコンの色が`primary.main`になり、ラベルの文字が12pxから14pxになる |
| Navigation rail | 画面の横に縦に並ぶナビゲーション | 無い | Drawerか、Listで作る |
| Segmented button（outlined） | 高さ40px、角は完全な丸、選択中の地はsecondary container | ToggleButtonGroup | 角は`shape.borderRadius`、選択中の地は`text.primary`を`selectedOpacity`の濃さで |
| Chip（filter chip） | 高さ32px、角8px | Chip | 高さ32px、角16px |
| TextField（outlined） | 高さ56px（上下の余白16pxずつと、行の高さ24px）、角4px、枠はoutline | TextField（`outlined`） | 高さ56px、角4px、枠は`rgba(0, 0, 0, 0.23)` |
| Switch | 溝52×32px、つまみはオフで16px、オンで24px | Switch | 溝34×14px、つまみ20px（全体は58×38px） |
| Slider | 溝の高さ4px、つまみ20px | Slider | 溝の高さ4px、つまみ20px |
| Menu | 角4px、地はsurface container、高さ2 | Menu | 角4px、地は`background.paper`、`elevation`8 |
| Dialog | 角28px、地はsurface container high、高さ3 | Dialog | 角4px、地は`background.paper`、`elevation`24 |

Material 3 Expressiveで足された部品（Button groups、FAB menu、Loading indicator、Split button、Toolbars）と変わった部品（App bars、Common buttons、Navigation bar、Sliderなど）は、合わせて14で、公式ブログの一覧で確かめられます（https://m3.material.io/blog/building-with-m3-expressive ）。v9.6.0の`@mui/material`には、Navigation rail、Search、Split button、Loading indicator、Carouselという名前の部品はありません。Split buttonは公式のドキュメントのButtonGroupのページにデモとして載っています。FAB menuに近いものはSpeedDialです。

SwitchとNavigation barは、色だけでなく形が違います。テーマの`styleOverrides`で寸法を書き換えれば近づけられますが、つまみの大きさが状態で変わる動き（MD3のSwitch）のように、部品の中の要素の構造が要るものは、スタイルの上書きだけでは作れないことがあります。Navigation barの印をBottomNavigationで描いた例は「Material Design 3とMUI：いまの対応と見通し」にあります。

## テーマだけで寄せたときに起きること

上の節で確かめたことを、症状ごとにまとめます。

| 症状 | 原因（v9.6.0のソース） | 避け方 |
| --- | --- | --- |
| 既定の浮き上がるラベルのTextFieldで、ラベルの切り欠きが角の曲線にかかる | 切り欠きの位置とラベルの位置が固定のpx（`NotchedOutline.js`の`padding: '0 8px'`、`InputLabel.js`の`translate(14px, -9px)`） | MD3でもTextFieldは4dp。`shape.borderRadius`を上げず、OutlinedInputの角を変えない。ラベルを枠の外の上に置く形では、切り欠きが無いので起きない |
| Menuの選択中の項目の地が、角の曲線で切られる | Popoverの面は`overflowX: 'hidden'`、MenuItemは角を持たない | Menuの角を4pxのままにする。MD3のMenuも4dp |
| 既存の`sx={{ borderRadius: 2 }}`が大きくなる | `sx`の数は`shape.borderRadius`の倍（`@mui/system/borders`） | `shape.borderRadius`を変えない。固定したいところは`'8px'`のように文字で書く |
| `variant="contained"`のButtonGroupの影の角が四角い | 影はグループの外側の箱に付き、箱の角は`shape.borderRadius` | `MuiButtonGroup`の`root`にも角を書く |
| `hoverOpacity`を変えても、MenuItemとListItemButtonの地が変わらない | `palette.action.hover`は固定の色で、`hoverOpacity`から計算されない | `hover`と`focus`も書く |
| ダークで面が白っぽく明るくなる | Paperの`--Paper-overlay`（`overlays`か`getOverlayAlpha()`） | Paperの`styleOverrides`で`backgroundImage: 'none'` |
| 独自の色を`color`に渡すと、ポインターの地や文字の色が無い | 独自の色は`augmentColor()`にかからず、`dark`と`contrastText`が作られない | `light`、`dark`、`contrastText`も渡す |
| 面の段を足したら、Buttonに知らない`color`のスタイルが増えた | `main`という名前の文字のキーを持つオブジェクトは、色として扱われる | 面の段のキーに`main`を使わない |
| Buttonの文字が大文字のまま | `typography.button.textTransform`が`uppercase` | `typography.button`の`textTransform: 'none'` |

## 寄せる範囲の決め方

テーマで寄せる範囲は、次の3つの段で考えると決めやすくなります。

1. 色だけ。MD3の配色を`palette`の既存のキーに入れる。部品の見た目の形は変わらないが、壊れるところもない。見本の「MD3 baseline colors in palette」がこの段
2. 色と形と文字。1に加えて、部品ごとの角、影の消し方、文字の段階を`components`と`typography`で変える。この章の表の「避け方」に従えば、見た目が崩れるところを避けられる
3. 部品の構造まで。tonalのButton、Navigation barの印、Switchの形など、MUIに無い形をスタイルの上書きや独自の部品で作る。MUIのクラス名と中の要素の構造に頼るので、MUIを更新するたびに見本と見比べる必要がある

デザインの担当者がMD3の見た目にどこまで近づけたいかと、MUIを更新するときに見直せる手間を比べて段を選びます。2の段で、MD3の配色、丸いButton、影の少ない面、大文字でない文字が揃います。

## あとで戻しやすい書き方

MUIが将来MD3に対応したときや、MD2の見た目に戻すときに、外す範囲を小さくするための書き方です。

- MD3の値は、テーマを作るファイル1か所にまとめる。部品の`sx`に`#6750a4`や`borderRadius: 9999`を直接書かない。画面のコードはテーマのキー（`'primary.main'`、`'secondary.container'`など）だけを書く
- 色は、MD3の役割の名前を持つ1つのオブジェクトに置き、そこから`palette`を作る。役割と値の対応が1か所で読める

```ts
import { createTheme } from '@mui/material/styles';

// MD3 の色の役割（基準の配色、ライト）。値を替えるときはここだけを直す
const md3 = {
  primary: '#6750a4',
  onPrimary: '#ffffff',
  secondary: '#625b71',
  onSecondary: '#ffffff',
  error: '#b3261e',
  onError: '#ffffff',
  surface: '#fef7ff',
  surfaceContainer: '#f3edf7',
  onSurface: '#1d1b20',
  onSurfaceVariant: '#49454f',
  outlineVariant: '#cac4d0',
} as const;

export const theme = createTheme({
  palette: {
    primary: { main: md3.primary, contrastText: md3.onPrimary },
    secondary: { main: md3.secondary, contrastText: md3.onSecondary },
    error: { main: md3.error, contrastText: md3.onError },
    background: { default: md3.surface, paper: md3.surfaceContainer },
    text: { primary: md3.onSurface, secondary: md3.onSurfaceVariant },
    divider: md3.outlineVariant,
  },
});
```

- 部品の`variant`を足す（tonalのButtonなど）ときは、名前をMD3の名前にそろえる。MUIが同じ名前を用意したときに、テーマの上書きを消すだけで済む見込みがある（MUIがどんな名前を使うかは公表されていない）
- `shape.borderRadius`と`shadows`の配列は変えず、部品ごとの`styleOverrides`で書く。既定の値を変えると、`sx`の数で書いた角や影もすべて変わり、戻すときにどこが変わったかを探すことになる
- 型を足す宣言（`declare module`）は、テーマのファイルの隣の1つのファイルにまとめる

`tonal`の`variant`を足す例です。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    tonal: true;
  }
}

export const tonalTheme = createTheme({
  components: {
    MuiButton: {
      variants: [
        {
          props: { variant: 'tonal' },
          style: {
            backgroundColor: '#e8def8',
            color: '#1d192b',
            // secondary container に on secondary container を8%重ねた色
            '&:hover': { backgroundColor: '#d8cee8' },
          },
        },
      ],
    },
  },
});
```

`variant="tonal"`のButtonは、`contained`、`outlined`、`text`のどのスタイルも受けません。v9.6.0のButtonの`variant`ごとのスタイルは`props: { variant: 'contained' }`のように名前で分かれているので、`tonal`のButtonには、上の`style`に書いたものと、すべての`variant`に共通の`root`のスタイル（余白、角、文字）だけが当たります。
