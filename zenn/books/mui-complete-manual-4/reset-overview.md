---
title: "MUIリセット：既定の見た目のどこを直すか"
---

この章と続く6章では、MUIの既定の見た目を、業務システムや管理画面に向くフラットでコンパクトな見た目に、テーマだけで直す手順を説明します。そのあとの「MUIリセット：新しいプロジェクトで通してやってみる」の章は、同じ手順を新しいプロジェクトで手を動かして確かめるチュートリアルです。この章を読むと、既定の見た目のどこが何pxなのか、直すと何を得て何を失うのか、どの順に直すと確かめやすいか、テーマで直せることと直せないことの区別が分かります。値はMaterial UI v9.6.0のものです。

## MUIリセットとは

CSSリセットは、ブラウザーが要素に付ける既定のスタイル（余白や文字の大きさ）を消して、そろった出発点を作るCSSです。この本でMUIリセットと呼ぶのは、同じことをMUIの部品に対して行うテーマの設定です。

MUIの部品の既定の見た目は、Material Design 2をもとにしています。影で面の高さを表し、操作の部品は指で押せる大きさを取り、ボタンの文字は大文字で、入力欄のラベルは枠の中から浮き上がり、押した場所から波紋（リップル）が広がります。1画面にたくさんの行と入力欄を並べる業務の画面では、この大きさと動きが、入る情報の量と見た目の落ち着きに響きます。

MUIリセットでは、画面のコード（各部品のJSX）を書き換えず、`createTheme()`に渡す設定だけで全体を変えます。部品の既定のprops（`defaultProps`）とスタイルの上書き（`styleOverrides`）、テーマのキー（`shadows`、`typography`、`transitions`など）を使います。

## なぜMUIリセットをするか

行と入力欄の多い画面では、既定の値のうち次の3つが合わないことがあります。

- 1画面に入る数。既定のTableの行は53px、TextFieldは56pxです。行を33px、入力欄を32pxにすると、同じ高さに入る行は約1.6倍になります
- 入力欄のラベルの位置。既定では、空の欄のラベルは枠の中に16pxで、値の入った欄のラベルは枠の線の上に12pxで出ます。入力の途中の画面では、欄ごとにラベルの位置と大きさが違います
- 影と動き。操作のたびに、リップル（550ms）と開閉の動き（225〜300ms）が入ります

これを画面ごとのpropsや`sx`で直すと、同じ指定が画面の数だけ増え、直していない画面だけ見た目が違うことになります。MUIリセットはテーマの1か所で直すので、画面のコードは変わりません。設定を外せば元の見た目に戻ります。

## 得るものと失うもの

MUIリセットは、既定の見た目が持っている性質の一部を手放して、別の性質を得る変更です。入れる前に両方を確かめてください。

全体で得るものは次の3つです。

- 1画面に入る行と入力欄が増える
- 入力欄のラベルが、空のときも値が入ったときも、同じ位置と大きさになる
- 見た目の指定がテーマの1か所に集まり、画面のコードに`size="small"`や影の指定を書かなくて済む

全体で失うものは次の3つです。

- Material Design 2の見た目。MUIの公式ドキュメントのデモや、既定のテーマで作ったほかの画面とは違う見た目になる
- 指で押しやすい大きさ。小さくした部品の高さは24〜40pxで、タッチで使う画面には小さい
- 既定のままなら要らなかった確かめ。テーマは自分たちで持つ設定になるので、MUIのバージョンを上げるときに、上書きした部品の見た目を確かめる

直すことごとの得るものと失うものは次のとおりです。先頭の語は、道具`mui-migrate modernize`のレシピの名前です。`label`は必ず入り、ほかは単独で入れたり外したりできます。

| 直すこと | 得るもの | 失うもの |
| --- | --- | --- |
| `label`：ラベルを枠の外の上に置く | ラベルが動かず、いつも14pxで読める。placeholderがいつも見える | 入力欄1つにつき高さ25px（`filled`の`small`は17px、`standard`は9px）。Material Designの入力欄の見た目 |
| `flat`：影を輪郭に替える | 面の境目が1pxの輪郭で見える。ダークでPaperの地が`background.paper`の色のままになる | 影の濃さで面の高さを見分けること。ダークで段ごとに地が明るくなること。Buttonの影の変化。Cardの`raised`は効かなくなる |
| `corners`：角をそろえる | Chipの角が`shape.borderRadius`（道具の既定は4px）に従い、Buttonや入力欄とそろう | Chipの丸い形。形でButtonと見分けていた画面では、色や枠で見分ける |
| `compact`：大きさを詰める | 行と欄が小さくなる（Tableの行は53pxから33px、TextFieldは56pxから32px） | 指で押しやすい大きさ。Button、MenuItem、Listの文字が1〜2px小さくなる |
| `ripple`：リップルを止める | 押すたびの波紋が無くなる。キーボードのフォーカスが輪郭で見える | 押した場所と、押せたことを示す動き |
| `motion`：動きを短くする | 開閉の待ち時間が短くなる（Dialogが開く動きは225msから150ms）。OSで動きを減らす設定にしている人には、動きを止める | 動きが見える時間。SnackbarとDrawerの出入りも短くなる |
| `text`：文字を読みやすくする | ボタンの文字が、書いたとおりの大文字と小文字で出る。Tooltipの文字が12pxになる | 大文字のボタンの見た目。ボタンとタブの幅が変わる |
| `color`：上のバーとChipの色を落ち着かせる | 画面でいちばん濃い面が、上のバーではなく、押してほしいボタンになる。Chipの文字がどの色でも読める濃さになる | 上のバーのブランドの色。Chipの色の強さ。白いロゴなど、塗りのあるバーを前提にした中身は直す |
| `spacing`：余白の偏りを直す | CardContentの最後の要素の下の余白が、ほかの辺と同じ16pxになる | Cardの高さが8px減る。24pxを前提にした配置は直す |

それぞれの章に、くわしい得るものと失うものを書いています。

### 入力欄のラベルは枠の外の上に置く

この本では、入力欄のラベルを、枠の中から浮き上がらせず、枠の外の上に置く形にそろえます。ラベルは入力欄から独立した、ふつうのフォームのラベルです。この本の見本も、既定の見た目を説明する箇所（「Default」と書いた側）を除いて、この形で描いています。理由と設定は「MUIリセット：入力欄のラベルを枠の外に置く」の章にあります。

## 既定の見た目の特徴

次の見本は、既定のテーマのまま描いた部品です。入力欄のラベルも、直す前の既定の形です。見出しの数値は、幅600px以上の画面で、Chromiumで測った高さです。

![見本「Traits」の画面](/images/mui-complete-manual/book/reset-overview/Traits.png =700x)

:::details Traits.tsx（コード、83行）
```tsx:Traits.tsx
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

// 既定のテーマ（Material UI v9.6.0）のまま描く。数値は幅600px以上の画面で測った高さ
const theme = createTheme();

// 既定のテーマで描く面。部品を、入るだけの列に並べる
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
  gap: theme.spacing(3),
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 部品の名前と、既定の値
const TraitName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

function Item({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <TraitName>{label}</TraitName>
      {children}
    </div>
  );
}

export default function Traits() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Typography variant="subtitle2" sx={{ gridColumn: '1 / -1' }}>
          Default theme (before the reset)
        </Typography>
        <Item label="Paper: shadows[1]">
          <Paper sx={{ p: 2 }}>3 tasks due today</Paper>
        </Item>
        <Item label="AppBar: shadows[4], 64px">
          <AppBar position="static">
            <Toolbar>Tasks</Toolbar>
          </AppBar>
        </Item>
        <Item label="Button: 36.5px, uppercase">
          <Stack direction="row" spacing={1}>
            <Button variant="contained">Add task</Button>
            <Button variant="outlined">Cancel</Button>
          </Stack>
        </Item>
        <Item label="TextField: 56px, label inside">
          <TextField label="Assignee" fullWidth />
        </Item>
        <Item label="TextField: label up, 12px">
          <TextField label="Assignee" defaultValue="Alex" fullWidth />
        </Item>
        {/* 見本の高さを500px以下に収めるため、小さい部品2つを1つの枠に並べる */}
        <Item label="Chip: 32px, radius 16px / Checkbox: 42px">
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Chip label="Open" />
            <Chip label="Done" color="success" />
            <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
          </Stack>
        </Item>
      </Surface>
    </ThemeProvider>
  );
}
```
:::

部品ごとの既定値を、MUIのソースと既定のテーマの値で確かめてまとめました。高さは、文字の大きさに行の高さを掛けたものに、上下のpaddingと枠を足した値です。

### 影と輪郭

| 部品 | 既定値 |
| --- | --- |
| Paper、Card | `shadows[1]`。Paperの`elevation`の既定値が`1` |
| AppBar | `shadows[4]` |
| Menu、Popover、Selectの一覧 | `shadows[8]` |
| Dialog | `shadows[24]` |
| Button（`variant="contained"`） | `shadows[2]`。ポインターを乗せると4、押すと8、キーボードのフォーカスで6 |
| ダークのPaper | `elevation`の段に応じて、白の半透明の色（`overlays`）が地に重なる |

影の値は3つの影を重ねたもので、1つめの濃さは`0.2`です。くわしくは「テーマのキー：shadows」の章にあります。

### 角

`shape.borderRadius`の既定値は`4`（4px）です。Button、TextField、Paperの角はこの値で決まります。Chipの角は`32 / 2`（16px）、PaginationItemの角は高さの半分、IconButtonとFabは円で、どれも`shape.borderRadius`を読みません。

### 大きさ

| 部品 | 既定（medium） | `compact`を入れた後 |
| --- | --- | --- |
| Button（contained） | 高さ36.5px、padding `6px 16px`、文字14px | 32px、`4px 10px`、文字13px |
| IconButton | 40px | 32px |
| TextField（outlined）、Select、Autocomplete | 56px | 32px |
| Chip | 32px | 24px |
| Checkbox、Radio | 42px（アイコン24px） | 38px（アイコン20px） |
| Switch | 58×38px | 40×24px |
| ToggleButton | 48.5px | 32px |
| Table（本文の行） | 53px（paddingは16px） | 33px（`6px 16px`） |
| ListItemButton（1行） | 48px | `dense`で36px |
| Toolbar | 64px（幅600px未満は56px） | `variant="dense"`で48px |

それぞれの部品のくわしい値と変え方は「MUIリセット：大きさを詰める」の章にあります。

### 入力欄のラベル

`variant="outlined"`のTextFieldでは、空でフォーカスが無いとき、ラベルは`translate(14px, 16px) scale(1)`の位置（枠の中）にあります。フォーカスしたときと値が入っているときは`translate(14px, -9px) scale(0.75)`に動き、枠の線に切れ目（notch）が開きます。動きの長さは`transitions.duration.shorter`（200ms）です。ラベルの文字は、枠の中では16px、動いた後は12px（16pxの0.75倍）です。

この本では、この動くラベルを使いません。「MUIリセット：入力欄のラベルを枠の外に置く」の章で、ラベルを枠の外の上に置く設定に替えます。

### リップルと動き

ButtonBaseを使う部品（Button、IconButton、Checkbox、Tab、MenuItemなど）は、押すとリップルが広がります。リップルの長さは`TouchRipple`の中の定数で550msです。キーボードでフォーカスしたときも、リップルが脈打つ形でフォーカスを表します。開閉の動きは`transitions.duration`で決まり、`standard`が300ms、Dialogが開くときの`enteringScreen`が225msです。

### 文字

| 場所 | 既定値 |
| --- | --- |
| `typography.fontSize` | `14` |
| `typography.button` | 14px、`fontWeight: 500`、`letterSpacing: 0.02857em`、`textTransform: 'uppercase'` |
| Tooltip | 11px（`pxToRem(11)`）。タッチで開いたときは14px |

### 色

| 部品 | 既定値 |
| --- | --- |
| AppBar | ライトで地が`palette.primary.main`、文字が`primary.contrastText`。ダークでは地が`background.paper`（影の段に応じた薄い白が重なる） |
| Chip（`color`を指定したとき） | 地が`palette[color].main`、文字が`palette[color].contrastText` |

## 直す順

次の順に直します。

1. 影と輪郭（「MUIリセット：影を輪郭に替え、角をそろえる」）
2. 角（同じ章）
3. 大きさ（「MUIリセット：大きさを詰める」）
4. 入力欄のラベル（「MUIリセット：入力欄のラベルを枠の外に置く」）
5. リップルと動き（「MUIリセット：リップル・動き・文字」）
6. 文字（同じ章）
7. 上のバーとChipの色（「MUIリセット：上のバーとChipの色を落ち着かせる」）

この順にする理由は次のとおりです。

- 影と角は、部品の大きさをほとんど変えません（Cardの高さが枠線のぶん2px、AppBarの高さが下の線のぶん1px増えます）。画面の配置が崩れにくいので、最初に入れても確かめることが少なく済みます
- 大きさとラベルは、部品の高さと配置を変えます。画面ごとに、はみ出しや揃いを確かめる必要があります。ラベルの直し方はTextFieldの高さに関わるので、大きさを決めた後に入れます。入力欄を32pxまで詰めるのも、このときに一緒に行います（枠の中のラベルは40pxの欄に合わせた位置にあり、先に詰めると枠に重なるため）
- リップルを止めると、キーボードのフォーカスの表示が無くなる部品があります。代わりの表示を入れて、キーボードで画面を確かめます。寸法は変わりません
- 文字の大文字をやめると、ボタンとタブの幅が少し変わります。ほかの設定と関係しないので、最後に入れても後戻りがありません
- 色は、寸法を変えず、ほかの設定とも関係しません。上のバーの色はブランドの決まりに関わることがあるので、決めてから入れられるように最後に置いています

次の見本は、同じ画面に、1から6までを順に足したものです。5と6（リップルと文字）は、最後の段でまとめて足しています。入力欄のラベルは、3段めまでは既定のまま枠の中にあり、4段めで枠の外の上に出て、欄が32pxになります。最後の段では、Saveのボタンにキーボードでフォーカスした状態を描いています。

![見本「Steps」の画面](/images/mui-complete-manual/book/reset-overview/Steps.png =700x)

:::details Steps.tsx（コード、137行）
```tsx:Steps.tsx
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Shadows, ThemeOptions } from '@mui/material/styles';

// flat レシピと同じ式の影
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

// 直す順に1段ずつ足す。それぞれ`mui-migrate modernize`のレシピの一部。
// 入力欄のラベルは、3段めまでは既定（枠の中）のままで、4段めのlabelで枠の外の上に出る
const flat: ThemeOptions = {
  shadows: softShadows(),
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
};
const corners: ThemeOptions = {
  components: {
    MuiChip: { styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) } },
  },
};
const compact: ThemeOptions = {
  components: {
    MuiButton: { defaultProps: { size: 'small' }, styleOverrides: { sizeSmall: { minHeight: 32 } } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiChip: { defaultProps: { size: 'small' } },
  },
};
const label: ThemeOptions = {
  components: {
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: ({ theme }) => ({
          position: 'relative',
          transform: 'none',
          maxWidth: '100%',
          marginBottom: 4,
          pointerEvents: 'auto',
          fontSize: theme.typography.pxToRem(14),
          lineHeight: 1.5,
        }),
      },
    },
    // ラベルが枠の中にあるまま欄を32pxにすると、ラベルが枠に重なる。外に出すこの段で詰める
    MuiOutlinedInput: {
      defaultProps: { notched: false },
      styleOverrides: { input: ({ ownerState }) => (!ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}) },
    },
    MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
  },
};
const rippleAndText: ThemeOptions = {
  focusVisible: true,
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
};

const STEPS: { title: string; options: ThemeOptions[] }[] = [
  { title: '0. Default', options: [] },
  { title: '1. + flat', options: [flat] },
  { title: '2. + corners', options: [flat, corners] },
  { title: '3. + compact', options: [flat, corners, compact] },
  { title: '4. + label', options: [flat, corners, compact, label] },
  { title: '5. + ripple, text', options: [flat, corners, compact, label, rippleAndText] },
];

// 段を3列に並べる
const StepGrid = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: theme.spacing(1),
}));

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  minWidth: 0,
  padding: theme.spacing(1.5),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 段の名前
const StepName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 入力欄とボタンを載せるPaper
const Panel = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(1.5),
}));

// Chipとボタンを、上下の中央をそろえて並べる
const Actions = styled(Stack)({
  alignItems: 'center',
});

export default function Steps() {
  return (
    <StepGrid>
      {STEPS.map(({ title, options }, index) => (
        <ThemeProvider key={title} theme={createTheme({}, ...options)}>
          <Surface spacing={1}>
            <StepName>{title}</StepName>
            <Panel>
              <Stack spacing={1.5}>
                <TextField label="Assignee" fullWidth />
                <Actions direction="row" spacing={1}>
                  <Chip label="Open" />
                  {/* 最後の段では、キーボードでフォーカスしたときの輪郭を最初から描く */}
                  <Button variant="contained" className={index === STEPS.length - 1 ? 'Mui-focusVisible' : undefined}>
                    Save
                  </Button>
                </Actions>
              </Stack>
            </Panel>
          </Surface>
        </ThemeProvider>
      ))}
    </StepGrid>
  );
}
```
:::

## 直した結果

既定のテーマと、7章の設定を全部入れたテーマで、同じ画面（タスクの一覧、フォーム、カード）を描きました。左右で画面のコードは同じです。右のテーマは、道具`mui-migrate modernize`が作る設定（全レシピ）と同じ値です。設定の全体は「MUIリセット：1つのテーマにまとめて、段階的に入れる」の章にあります。

![見本「BeforeAfter」の画面](/images/mui-complete-manual/book/reset-overview/BeforeAfter.png =700x)

:::details BeforeAfter.tsx（コード、229行）
```tsx:BeforeAfter.tsx
import AppBar from '@mui/material/AppBar';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Shadows, Theme } from '@mui/material/styles';

// 1pxの輪郭と、ごく薄い落ち影を重ねる。mui-migrate modernize の flat レシピと同じ式
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

const SMALL = { defaultProps: { size: 'small' } } as const;

// mui-migrate modernize の全レシピ（flat、ripple、compact、corners、text、spacing、label、motion、color）と同じ設定
const reset = createTheme({
  shadows: softShadows(),
  focusVisible: true,
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  motion: { reducedMotion: 'system' },
  transitions: {
    duration: { shortest: 100, shorter: 120, short: 150, standard: 200, complex: 250, enteringScreen: 150, leavingScreen: 120 },
  },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' }, styleOverrides: { sizeSmall: { minHeight: 32 } } },
    MuiButtonGroup: { defaultProps: { disableElevation: true, size: 'small' } },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'default' },
      styleOverrides: {
        root: ({ theme }) => ({ borderBottom: `1px solid ${(theme.vars || theme).palette.divider}` }),
        colorDefault: ({ theme }) => ({ backgroundColor: (theme.vars || theme).palette.background.paper, color: (theme.vars || theme).palette.text.primary }),
      },
    },
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiIconButton: { ...SMALL, styleOverrides: { sizeSmall: { padding: 4 } } },
    MuiFab: SMALL,
    MuiTextField: SMALL,
    MuiFormControl: SMALL,
    MuiAutocomplete: {
      ...SMALL,
      styleOverrides: { root: { '& .MuiOutlinedInput-root.MuiInputBase-sizeSmall': { paddingTop: 2, paddingBottom: 2 } } },
    },
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }),
        filled: ({ theme, ownerState: { color } }) => {
          const { palette } = theme.vars || theme;
          const main = color && color !== 'default' ? palette[color]?.main : undefined;
          if (!main) return {};
          const text = `color-mix(in srgb, ${main} 35%, ${palette.text.primary})`;
          const active = { backgroundColor: `color-mix(in srgb, ${main} 20%, ${palette.background.paper})` };
          return {
            backgroundColor: `color-mix(in srgb, ${main} 12%, ${palette.background.paper})`,
            color: text,
            '&.MuiChip-clickable:hover': active,
            '&.Mui-focusVisible': active,
            '& .MuiChip-deleteIcon, & .MuiChip-deleteIcon:hover': { color: text },
          };
        },
      },
    },
    MuiCheckbox: SMALL,
    MuiRadio: SMALL,
    MuiSwitch: SMALL,
    MuiToggleButton: { ...SMALL, styleOverrides: { sizeSmall: { minHeight: 32, paddingTop: 3, paddingBottom: 3 } } },
    MuiToggleButtonGroup: SMALL,
    MuiPagination: SMALL,
    MuiTable: SMALL,
    MuiList: { defaultProps: { dense: true } },
    MuiListItemButton: { defaultProps: { dense: true } },
    MuiMenuItem: { defaultProps: { dense: true } },
    MuiToolbar: { defaultProps: { variant: 'dense' } },
    MuiTooltip: { styleOverrides: { tooltip: { fontSize: '0.75rem' } } },
    MuiCardContent: { styleOverrides: { root: ({ theme }) => ({ '&:last-child': { paddingBottom: theme.spacing(2) } }) } },
    MuiInputLabel: {
      defaultProps: { shrink: true },
      styleOverrides: {
        root: ({ theme }) => ({
          position: 'relative',
          transform: 'none',
          maxWidth: '100%',
          marginBottom: 4,
          pointerEvents: 'auto',
          fontSize: theme.typography.pxToRem(14),
          lineHeight: 1.5,
        }),
      },
    },
    MuiOutlinedInput: {
      defaultProps: { notched: false },
      styleOverrides: {
        root: ({ ownerState }) => (ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}),
        input: ({ ownerState }) => (!ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}),
      },
    },
    MuiFilledInput: {
      styleOverrides: {
        root: ({ ownerState }) => (ownerState.multiline && ownerState.hiddenLabel && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}),
        input: ({ ownerState }) => (!ownerState.multiline && ownerState.hiddenLabel && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}),
      },
    },
    MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
    MuiPopover: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
    MuiMenu: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
  },
});

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default theme', theme: createTheme() },
  { label: 'Reset theme', theme: reset },
];

const TASKS = [
  { title: 'Write report', status: 'Open' },
  { title: 'Review budget', status: 'Done' },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  padding: theme.spacing(1),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 横に2つ並べ、幅を半分ずつ取る入力欄
const HalfField = styled(TextField)({
  flex: 1,
  minWidth: 0,
});

// 左にChip、右にボタンを置く行
const Actions = styled(Stack)({
  alignItems: 'center',
  justifyContent: 'space-between',
});

function Screen() {
  return (
    <Stack spacing={2}>
      <AppBar position="static">
        <Toolbar>
          {/* 題が残りの幅を取り、ボタンを右に寄せる */}
          <Typography sx={{ flexGrow: 1 }}>Tasks</Typography>
          <Button color="inherit">New task</Button>
        </Toolbar>
      </AppBar>
      <Card>
        <CardContent>
          <Stack spacing={2}>
            <Stack direction="row" spacing={1}>
              <HalfField label="Title" defaultValue="Write report" />
              <HalfField select label="Status" defaultValue="open">
                <MenuItem value="open">Open</MenuItem>
                <MenuItem value="done">Done</MenuItem>
              </HalfField>
            </Stack>
            <Actions direction="row">
              <Chip label="Due Fri" />
              <Stack direction="row" spacing={1}>
                <Button variant="outlined">Cancel</Button>
                <Button variant="contained">Save</Button>
              </Stack>
            </Actions>
          </Stack>
        </CardContent>
      </Card>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Task</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {TASKS.map((task) => (
            <TableRow key={task.title}>
              <TableCell>{task.title}</TableCell>
              <TableCell>{task.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Stack>
  );
}

export default function BeforeAfter() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1}>
            <ThemeName>{label}</ThemeName>
            <Screen />
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

## テーマで直せることと直せないこと

テーマで直せるのは、部品が自分のスタイルとpropsの既定値で決めている見た目です。

- 部品の既定のprops（`size`、`variant`、`elevation`、`dense`、`disableElevation`、`disableRipple`など）は、`components.Mui部品名.defaultProps`で変えられる
- 部品のスタイルは、`components.Mui部品名.styleOverrides`で上書きできる
- 影、角、文字、動きの長さは、テーマのキー（`shadows`、`shape`、`typography`、`transitions`）で変えられる。部品はこれらのキーを読んでスタイルを作る

テーマで直せないのは、画面のコードに書いた値です。

- JSXに書いたprops（`size="medium"`、`elevation={3}`、`variant="filled"`など）は、`defaultProps`より優先される
- `sx`や`styled()`に直接書いた値（`boxShadow: '0 4px 12px …'`、`p: 3`、`height: 56`）はテーマの外にある。数で書いた`sx={{ boxShadow: 3 }}`だけは`theme.shadows[3]`になるので、`shadows`を変えると変わる
- MUIの部品でない要素のスタイル（自分で書いたCSS、ほかのライブラリーの部品）
- 部品の中に固定の値で書かれている寸法は、propsで選べる段（Chipならmediumの32pxとsmallの24px）のほかの値にしたいとき、`styleOverrides`でCSSを上書きするしかない

画面のコードに書いた値の探し方は「MUIリセット：1つのテーマにまとめて、段階的に入れる」の章で説明します。
