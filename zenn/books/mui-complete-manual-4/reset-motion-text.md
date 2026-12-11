---
title: "MUIリセット：リップル・動き・文字"
---

この章では、押したときに広がる波紋（リップル）を止める方法、止めたときに無くなるキーボードのフォーカスの表示を補う方法、開閉や色の変化の動きを短くする方法、ボタンの大文字とツールチップの小さい文字を直す方法を説明します。読み終えると、これらを`createTheme()`の設定で書けるようになり、リップルを止めてもキーボードで操作できる画面を保てます。値はMaterial UI v9.6.0のものです。

この章の設定は、道具`mui-migrate modernize`の`ripple`、`motion`、`text`のレシピと同じ値です。

## 得るものと失うもの

| 直すこと | 得るもの | 失うもの |
| --- | --- | --- |
| リップルを止める | 押すたびの波紋（550ms）が無くなる。`focusVisible`を入れると、キーボードのフォーカスがどの部品でも同じ輪郭で見える | 押した場所と、押せたことを示す動き。ChipやMenuItemの、フォーカスしたときの半透明の地 |
| 動きを短くする | 開閉の待ち時間が短くなる（Dialogが開く動きは225msから150ms）。OSで動きを減らす設定にしている人には、動きを止める | 動きが見える時間。SnackbarとDrawerの出入り、ボタンの色の変化も一緒に短くなる |
| 文字を直す | ボタンとタブの文字が、書いたとおりの大文字と小文字で出る。Tooltipの文字が11pxから12pxになる | 大文字のボタンの見た目。ボタンとタブの幅が変わる |

リップルを止めると、Buttonを押した瞬間の表示は、`contained`のButtonの影の変化だけになります（`disableElevation`を付けていると、それも無くなります）。ポインターを乗せたときの地の色の変化は残ります。

## リップルを止める

### 止め方

リップルは、ButtonBaseの中の`TouchRipple`が描きます。Button、IconButton、Checkbox、Radio、Switch、Tab、ToggleButton、MenuItem、ListItemButton、クリックできるChipなど、ButtonBaseを使う部品のすべてに出ます。広がる動きの長さは、`TouchRipple`の中の定数で550msです。

公式の「FAQ」のページ（https://mui.com/material-ui/getting-started/faq/ ）にあるとおり、`MuiButtonBase`の`defaultProps`で`disableRipple`を既定にすると、アプリ全体のリップルが止まります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } },
  },
});
```

### 止めると、キーボードのフォーカスの表示が無くなる

ButtonBaseは、自分のスタイルで`outline: 0`を指定し、ブラウザーのフォーカスの線を消しています。代わりに、キーボードでフォーカスしたとき（`.Mui-focusVisible`のクラスが付いたとき）に、リップルを脈打たせてフォーカスを表します。ButtonBaseの型の宣言にも、リップルを止めると`:focus-visible`のスタイルが無くなるので、`.Mui-focusVisible`のクラスで別に表示を付けるように、という注意があります。

v9.6.0の既定のテーマ（`focusVisible`を指定しないテーマ）でリップルを止めたとき、キーボードでフォーカスした部品は次のようになります。

| 部品 | フォーカスの表示 |
| --- | --- |
| Button（`contained`） | `shadows[6]`の影。`disableElevation`を付けていると無し |
| Button（`outlined`、`text`）、IconButton、Checkbox、Tab | 無し |
| Chip、MenuItem、ListItemButton、AccordionSummary、PaginationItem、CardActionArea、Autocompleteの選択肢、Sliderのつまみ | 自分のスタイルの半透明の地が残る |

「MUIリセット：影を輪郭に替え、角をそろえる」の章の設定でButtonに`disableElevation`を付けると、`contained`のButtonも表示が無くなります。マウスを使わずにキーボードで操作する人は、どこにフォーカスがあるか分からなくなります。リップルを止めるときは、次の節の表示を必ず入れます。

### テーマのfocusVisibleで輪郭を出す

v9.4から、テーマに`focusVisible: true`を指定すると、ButtonBaseを使う部品に、キーボードでフォーカスしたときの輪郭が付きます。公式の「Focus visible」のページ（https://mui.com/material-ui/customization/focus-visible/ ）の説明と、v9.6.0のソースで確かめた既定の輪郭は次のとおりです。

- `outline`の`2px solid`、色は`palette.primary.main`、`outlineOffset`は2px（部品の外側に描く）
- Tabのように、外に描くと切れてしまう部品は、内側に描く
- Chip、MenuItem、ListItemButtonなどの半透明の地のフォーカスのスタイルは取り除かれ、どの部品も同じ輪郭になる
- AppBar、Alert、SnackbarContentの中の部品には、色の付いた地の上でも見えるように、`box-shadow`の層が足される

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  focusVisible: true,
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } },
  },
});
```

次の見本は、リップルを止めただけのテーマと、`focusVisible: true`を足したテーマです。すべての部品に、キーボードでフォーカスした状態のクラス（`Mui-focusVisible`）を最初から付けて描いています。左ではButtonとIconButtonとCheckboxとTabにフォーカスの表示が無く、Chipだけ地が濃くなっています。

![見本「FocusRing」の画面](/images/mui-complete-manual/book/reset-motion-text/FocusRing.png =700x)

:::details FocusRing.tsx（コード、79行）
```tsx:FocusRing.tsx
import DeleteIcon from '@mui/icons-material/Delete';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// どちらもリップルを止めている。左はそれだけ、右はテーマの focusVisible で輪郭を出す（ripple レシピ）。
// キーボードでフォーカスした状態（Mui-focusVisible）を、すべての部品に最初から付けて描く
const noRipple = {
  MuiButtonBase: { defaultProps: { disableRipple: true } },
  MuiButton: { defaultProps: { disableElevation: true } },
};

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'disableRipple only', theme: createTheme({ components: noRipple }) },
  { label: 'disableRipple + focusVisible: true', theme: createTheme({ focusVisible: true, components: noRipple }) },
];

const FOCUSED = 'Mui-focusVisible';

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  alignItems: 'flex-start',
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 部品を、上下の中央をそろえて横に並べる
const PartRow = styled(Stack)({
  alignItems: 'center',
});

export default function FocusRing() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            <PartRow direction="row" spacing={2}>
              <Button variant="contained" className={FOCUSED}>
                Save
              </Button>
              <Button variant="outlined" className={FOCUSED}>
                Cancel
              </Button>
              <IconButton aria-label="Delete task" className={FOCUSED}>
                <DeleteIcon />
              </IconButton>
            </PartRow>
            <PartRow direction="row" spacing={2}>
              <Checkbox defaultChecked className={FOCUSED} slotProps={{ input: { 'aria-label': 'Done' } }} />
              <Chip label="Open" onClick={() => {}} className={FOCUSED} />
            </PartRow>
            <Tabs value={0} aria-label="Task filter">
              <Tab label="All" className={FOCUSED} />
              <Tab label="Mine" />
            </Tabs>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

### 輪郭の形を変える

`focusVisible`にオブジェクトを渡すと、既定の輪郭に合わせて変えられます。次の例は、公式のページの例と同じ形です（色は見本に合わせて変えています）。

```ts
import { createTheme } from '@mui/material/styles';

// 色だけを変える。幅と離す長さは2pxのまま
const recolored = createTheme({
  focusVisible: { outlineColor: '#7b1fa2' },
});

// 内側の白い線と、外側の濃い色の線の2色にする。どの地の上でも見える
const twoTone = createTheme({
  focusVisible: {
    outlineColor: '#ffffff',
    outlineOffset: 0,
    boxShadow: '0 0 0 4px #193146',
  },
});

// outline を見えなくして、box-shadow だけで描く
const shadowOnly = createTheme({
  focusVisible: {
    outlineColor: 'transparent',
    boxShadow: '0 0 0 3px #1976d2',
  },
});
```

`outline`を消すときは、`outline: 'none'`ではなく`outlineColor: 'transparent'`にします。公式のページは、強制カラーモード（Windowsのハイコントラストなど）ではブラウザーが`box-shadow`を消し、透明にした`outline`をシステムの色で描くので、フォーカスの表示が残る、と説明しています。`boxShadow`はコンマで区切った複数の値にしないでください。内側に描く部品では、最初の値だけが内側に向きます。

![見本「FocusRingStyles」の画面](/images/mui-complete-manual/book/reset-motion-text/FocusRingStyles.png =700x)

:::details FocusRingStyles.tsx（コード、81行）
```tsx:FocusRingStyles.tsx
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Stack from '@mui/material/Stack';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const noRipple = { MuiButtonBase: { defaultProps: { disableRipple: true } } };

// focusVisible に渡す値ごとの輪郭。どれもキーボードでフォーカスした状態を最初から描く
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'focusVisible: true', theme: createTheme({ focusVisible: true, components: noRipple }) },
  {
    label: "outlineColor: '#7b1fa2'",
    theme: createTheme({ focusVisible: { outlineColor: '#7b1fa2' }, components: noRipple }),
  },
  {
    label: 'outline + boxShadow',
    theme: createTheme({
      focusVisible: { outlineColor: '#ffffff', outlineOffset: 0, boxShadow: '0 0 0 4px #193146' },
      components: noRipple,
    }),
  },
  {
    label: 'boxShadow only',
    theme: createTheme({
      focusVisible: { outlineColor: 'transparent', boxShadow: '0 0 0 3px #1976d2' },
      components: noRipple,
    }),
  },
];

// 輪郭の形を2列に並べる
const StyleGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(1),
}));

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  minWidth: 0,
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 部品を、上下の中央をそろえて横に並べる
const PartRow = styled(Stack)({
  alignItems: 'center',
});

export default function FocusRingStyles() {
  return (
    <StyleGrid>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
            <PartRow direction="row" spacing={2}>
              <Button variant="contained" className="Mui-focusVisible">
                Save
              </Button>
              <Button variant="outlined" className="Mui-focusVisible">
                Cancel
              </Button>
              <Checkbox defaultChecked className="Mui-focusVisible" slotProps={{ input: { 'aria-label': 'Done' } }} />
            </PartRow>
          </Surface>
        </ThemeProvider>
      ))}
    </StyleGrid>
  );
}
```
:::

### v9.4より前のバージョン

テーマの`focusVisible`はv9.4からです。それより前のバージョンでは、`.Mui-focusVisible`のクラスに輪郭を書きます。道具の`mui-migrate modernize`は、プロジェクトに入っている`@mui/material`のバージョンを読み、v9.4より前か、バージョンが分からないときは、この書き方を出します（`--focus-ring css`）。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiButtonBase: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: ({ theme }) => ({
          '&.Mui-focusVisible': {
            outline: `2px solid ${(theme.vars || theme).palette.primary.main}`,
            outlineOffset: 2,
          },
        }),
      },
    },
  },
});
```

この書き方では、Checkboxの輪郭はアイコンではなく、まわりの余白を含む箱（38pxや42px）に付きます。Tabの輪郭は外側に描かれ、Tabsの`overflow`で切れることがあります。v9.4以降なら、テーマの`focusVisible`を使います。

## 動きを短くする

### 動きの長さを決めているところ

部品の動きの長さは、`theme.transitions.duration`の7つの値で決まります。

| キー | 既定値 | 使う部品の例 |
| --- | --- | --- |
| `shortest` | 150ms | IconButtonの地の色 |
| `shorter` | 200ms | InputLabelの移動、Tooltipの表示、フォーカスのリップルの脈打ち |
| `short` | 250ms | Buttonの地の色、影、枠の色 |
| `standard` | 300ms | `transitions.create()`の既定 |
| `complex` | 375ms | |
| `enteringScreen` | 225ms | Dialogが開くとき（Fade） |
| `leavingScreen` | 195ms | Dialogが閉じるとき（Fade） |

キーごとの使われ方は「テーマのキー：transitions」の章にあります。

MenuとPopoverの開閉は、この値を使いません。`transitionDuration`の既定値が`'auto'`で、中身の高さから`transitions.getAutoHeightDuration()`で長さを計算します（高さ200pxで281ms）。Accordionの開閉も同じ計算です。

### 短くする

`motion`のレシピは、`duration`の値を短くし、MenuとPopoverの開閉の長さを`defaultProps`で決めます。値は、既定の値のおよそ3分の2にしたものです。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  motion: { reducedMotion: 'system' },
  transitions: {
    duration: {
      shortest: 100,
      shorter: 120,
      short: 150,
      standard: 200,
      complex: 250,
      enteringScreen: 150,
      leavingScreen: 120,
    },
  },
  components: {
    MuiPopover: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
    MuiMenu: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
  },
});
```

`transitions`は、`createTheme()`の1つめの引数に書きます。`createTheme(base, { transitions: … })`のように2つめ以降に書くと、`theme.transitions.duration`の値は変わりますが、長さを渡さずに`transitions.create()`を呼ぶ部品（Paperの影、Chipの地の色の変化など）は300msのまま残ります。

`MuiMenu`と`MuiPopover`の両方に書くのは、MenuがPopoverを使うときに、自分の`transitionDuration`（既定は`'auto'`）をPopoverに渡すためです。Selectの一覧はMenuなので、`MuiMenu`の設定で短くなります。

`motion.reducedMotion`を`'system'`にすると、OSの設定で動きを減らすように求めている人（`prefers-reduced-motion: reduce`）には、部品の動きが止まります。開閉はすぐに切り替わり、リップルの動きも止まります。`motion.reducedMotion`はv9.1からです。くわしくは「テーマのキー：transitions」の章にあります。

### 止める

動きをすべて止めるときは、公式の「FAQ」のページにあるとおり、`transitions.create`を`'none'`を返す関数に置き換えます。部品のCSSの`transition`が`none`になります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  transitions: {
    create: () => 'none',
  },
});
```

FadeとGrowも、要素に付ける`transition`を`transitions.create()`で作るので、すぐに切り替わって見えます。ただし、閉じた要素を取り除くまでの待ち時間（`timeout`）は`duration`の値のままです。待ち時間も0にしたいときは、`motion: { reducedMotion: 'always' }`を使います。Fade、Grow、Slide、Zoom、Collapseの長さと遅れが0になります。

## ボタンの大文字をやめる

`typography.button`の既定値は、`textTransform: 'uppercase'`と`letterSpacing: '0.02857em'`です。v9.6.0でこのバリアントを読む部品は、Button、Tab、ToggleButton、Fabです。`text`のレシピは、大文字をやめ、字間を0にします。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    button: { textTransform: 'none', letterSpacing: 0 },
  },
});
```

大文字は英語の文字の幅を広げます。日本語の文字は大文字にならないので、日本語のボタンの見た目は変わりませんが、英語と混ざったラベル（「CSVを出力」など）の英字が大文字になるのを止められます。大文字をやめるとボタンとタブの幅が少し狭くなるので、幅をそろえて並べている画面を確かめます。

![見本「ButtonText」の画面](/images/mui-complete-manual/book/reset-motion-text/ButtonText.png =700x)

:::details ButtonText.tsx（コード、77行）
```tsx:ButtonText.tsx
import AddIcon from '@mui/icons-material/Add';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// typography.button を読む部品（Button、Tab、ToggleButton、Fab）は、ここを変えるとまとめて変わる。text レシピと同じ値
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default (uppercase)', theme: createTheme() },
  {
    label: "textTransform: 'none'",
    theme: createTheme({ typography: { button: { textTransform: 'none', letterSpacing: 0 } } }),
  },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  alignItems: 'flex-start',
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 幅が足りないときに折り返すボタンの並び
const ButtonRow = styled(Stack)({
  flexWrap: 'wrap',
});

// Fabの文字の前に置くアイコン
const LeadingIcon = styled(AddIcon)(({ theme }) => ({
  marginRight: theme.spacing(1),
}));

export default function ButtonText() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            <ButtonRow direction="row" spacing={1} useFlexGap>
              <Button variant="contained">Add task</Button>
              <Button variant="outlined">Export CSV</Button>
              <Button>Show details</Button>
            </ButtonRow>
            <Tabs value={0} aria-label="Task filter">
              <Tab label="All tasks" />
              <Tab label="Assigned to me" />
            </Tabs>
            <ToggleButtonGroup size="small" value="list" aria-label="View">
              <ToggleButton value="list">List view</ToggleButton>
              <ToggleButton value="board">Board view</ToggleButton>
            </ToggleButtonGroup>
            <Fab variant="extended" size="medium" color="primary">
              <LeadingIcon />
              New task
            </Fab>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

## 文字の大きさと字間

### 全体の文字の大きさ

`typography.fontSize`（既定は14）を変えると、`typography`のすべてのバリアントが`fontSize / 14`の割合で変わります。13にするとcaptionが約11.1pxになり、12pxを下回ります。部品を小さくしたいときは、文字ではなく部品の大きさ（「MUIリセット：大きさを詰める」）で詰めます。

### 字間

`typography`のバリアントは、それぞれ`letterSpacing`を`em`で持っています（body1は`0.00938em`、body2は`0.01071em`、captionは`0.03333em`）。日本語の文字に字間を付けたくないときは、バリアントごとに`letterSpacing: 0`を書きます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  typography: {
    body1: { letterSpacing: 0 },
    body2: { letterSpacing: 0 },
    caption: { letterSpacing: 0 },
    button: { textTransform: 'none', letterSpacing: 0 },
  },
});
```

### Tooltipの文字

Tooltipの吹き出しの文字は、`pxToRem(11)`（11px）で、`typography`のバリアントを使いません。タッチで開いたときだけ14pxになります。`text`のレシピは、`MuiTooltip`の`tooltip`のスロットを12px（`0.75rem`）にします。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiTooltip: {
      styleOverrides: { tooltip: { fontSize: '0.75rem' } },
    },
  },
});
```

Tooltipは別の場所に描かれる部品なので、この章には見本を入れていません。

## 確かめること

- マウスを使わずに、キーボードの`Tab`と矢印のキーだけで画面を操作して、どの部品にフォーカスがあるかが見えるか
- AppBarの中や、色の付いた地の上のボタンで、フォーカスの輪郭が見えるか
- OSの動きを減らす設定を切り替えて、`motion.reducedMotion: 'system'`のとおりに部品の動きが止まるか。Chromeの開発者ツールの「Rendering」のパネルの`prefers-reduced-motion`でも切り替えられる
- ボタンやタブの幅が変わって、折り返しやはみ出しが出ていないか
