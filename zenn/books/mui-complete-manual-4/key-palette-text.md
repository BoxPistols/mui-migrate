---
title: "テーマのキー：palette.text"
---

`palette.text`は文字の色を決める3つの値です。本文、補足の文字、無効になった部品の文字を、濃さの違う3段で描き分けます。この章では、`palette.text`の下のキーを1つずつ説明します。値はMaterial UI v9.6.0の既定のテーマのものです。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `palette.text.primary` | `rgba(0, 0, 0, 0.87)` | `#fff` | `--mui-palette-text-primary` |
| `palette.text.secondary` | `rgba(0, 0, 0, 0.6)` | `rgba(255, 255, 255, 0.7)` | `--mui-palette-text-secondary` |
| `palette.text.disabled` | `rgba(0, 0, 0, 0.38)` | `rgba(255, 255, 255, 0.5)` | `--mui-palette-text-disabled` |
| `palette.text.primaryChannel` | `0 0 0` | `255 255 255` | `--mui-palette-text-primaryChannel` |
| `palette.text.secondaryChannel` | `0 0 0` | `255 255 255` | `--mui-palette-text-secondaryChannel` |

`primaryChannel`と`secondaryChannel`の2つは、CSSテーマ変数を有効にしたとき（`cssVariables: true`）だけ作られます。`disabled`の`Channel`のキーは作られません。

```html-embed
<div class="tk"><div class="row head"><span class="name">キー</span><span>ライトの既定値</span><span>ダークの既定値</span></div><div class="row"><code class="name">palette.text.primary</code><div class="cell l"><span class="chip" style="background:rgba(0, 0, 0, 0.87)"></span><span class="val">rgba(0, 0, 0, 0.87)</span></div><div class="cell d"><span class="chip" style="background:#fff"></span><span class="val">#fff</span></div></div><div class="row"><code class="name">palette.text.secondary</code><div class="cell l"><span class="chip" style="background:rgba(0, 0, 0, 0.6)"></span><span class="val">rgba(0, 0, 0, 0.6)</span></div><div class="cell d"><span class="chip" style="background:rgba(255, 255, 255, 0.7)"></span><span class="val">rgba(255, 255, 255, 0.7)</span></div></div><div class="row"><code class="name">palette.text.disabled</code><div class="cell l"><span class="chip" style="background:rgba(0, 0, 0, 0.38)"></span><span class="val">rgba(0, 0, 0, 0.38)</span></div><div class="cell d"><span class="chip" style="background:rgba(255, 255, 255, 0.5)"></span><span class="val">rgba(255, 255, 255, 0.5)</span></div></div></div><style>.tk{box-sizing:border-box;padding:16px;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Hiragino Sans","Noto Sans JP",sans-serif;color:#1c2430;background:#fff}[data-theme="dark"] .tk{color:#e8ebf0;background:#15181d}.tk *{box-sizing:border-box}.tk code{font:13px/1.5 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}.tk .row{display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) minmax(0,1fr);gap:8px;align-items:stretch;margin:0 0 8px}.tk .head{font-size:12px;font-weight:600;margin-bottom:4px}.tk .name{align-self:center;overflow-wrap:anywhere}.tk .cell{display:flex;align-items:center;gap:10px;padding:8px 10px;border:1px solid #c4cbd4;border-radius:6px;min-width:0}.tk .cell.l{background:#fff;color:#1c2430}.tk .cell.d{background:#121212;color:#f2f4f7;border-color:#4a515c}.tk .chip{flex:none;width:36px;height:36px;border-radius:4px;border:1px solid rgba(128,128,128,.5)}.tk .val{font-size:12px;overflow-wrap:anywhere}@media (max-width:520px){.tk .row{grid-template-columns:1fr 1fr}.tk .name{grid-column:1/-1}.tk .row.head .name{display:none}}</style>
```

ライトの3つの値は、どれも黒（`rgba(0, 0, 0, …)`）の濃さを変えた色です。ダークの値は白の濃さを変えた色で、`primary`だけは半透明でない`#fff`です。半透明の色なので、置いた地の色が透けて見えます。

## どこに出る色か

次の見本は、3つの値を文字に使っている部品です。上から順に`primary`、`secondary`、`disabled`が使われます。

この章の見本は、入力欄のラベルを枠の外の上に置くテーマで描いています（設定は「MUIリセット：入力欄のラベルを枠の外に置く」）。そのため、`<TextField label="…" />`と書いたラベルが、入力欄の上に出ます。ラベルの色は、置く場所を変えても`palette.text.secondary`のままです。

![見本「WhereItShows」の画面](/images/mui-complete-manual/book/key-palette-text/WhereItShows.png =700x)

:::details WhereItShows.tsx（コード、43行）
```tsx:WhereItShows.tsx
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 入力の部品を横に並べる行。幅が足りないときは折り返す
const ControlRow = styled(Stack)({
  flexWrap: 'wrap',
});

export default function WhereItShows() {
  return (
    <Stack spacing={2} sx={{ width: '100%', maxWidth: 520 }}>
      {/* Typographyのcolorにtext.*を指定する */}
      <Stack spacing={0.5}>
        <Typography color="textPrimary">Write the release notes</Typography>
        <Typography variant="body2" color="textSecondary">
          Due Friday, assigned to the docs team
        </Typography>
        <Typography variant="body2" color="textDisabled">
          Archived task
        </Typography>
      </Stack>
      <Tabs value={0} aria-label="Task filters">
        <Tab label="All" />
        <Tab label="Mine" />
        <Tab label="Done" disabled />
      </Tabs>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <TextField label="Title" defaultValue="Review the plan" helperText="Shown in the list" />
        <TextField label="Owner" defaultValue="Unassigned" helperText="Locked" disabled />
      </ControlRow>
      <ControlRow direction="row" spacing={2} useFlexGap>
        <FormControlLabel control={<Checkbox />} label="Notify me" />
        <FormControlLabel control={<Checkbox />} label="Repeat weekly" disabled />
      </ControlRow>
    </Stack>
  );
}
```
:::

Typographyの`color`には、`textPrimary`、`textSecondary`、`textDisabled`を渡せます。Typographyは`palette.text`の下の文字の値を順に読み、`text`に名前の頭を大文字にして付けた値を作ります。`styled()`の中では`theme.vars.palette.text.secondary`と読み、`sx`では`color: 'text.secondary'`のように、キーをそのまま書けます。

## `palette.text.primary`

本文の文字の色です。既定値は、ライトが`rgba(0, 0, 0, 0.87)`、ダークが`#fff`です。

v9.6.0の部品では、次のところに使われます。

- CssBaselineを置いたときの`body`の文字
- Paperの文字。Paperを土台にするCard、Dialog、Menu、Popoverの中の文字も、この色を受け継ぎます
- InputBaseの入力した文字（TextField、Select、Autocompleteの入力欄）
- TableCellの`head`と`body`の文字、TablePaginationの文字、並べ替えた列のTableSortLabelの文字
- Chipの`color="default"`の文字。Chipの削除のアイコンは、この色を`0.26`の濃さにした色で、ポインターを乗せると`0.4`になります
- 選択中の`color="standard"`のToggleButtonの文字。地は、この色に`palette.action.selectedOpacity`の濃さを掛けた色です
- StepLabelの現在の手順と完了した手順の文字、PaginationItemの文字、Sliderの範囲に入った目盛りのラベル
- ポインターを乗せたときの、OutlinedInputの枠の色とInputとFilledInputの下線の色
- `color="inherit"`のButtonの`text`と`outlined`に、ポインターを乗せたときの地。この色に`palette.action.hoverOpacity`の濃さを掛けた色です
- `color="default"`のAppBarの文字（CSSテーマ変数を使うとき）
- Skeletonの地。この色を、ライトでは`0.11`、ダークでは`0.13`の濃さにした色です

## `palette.text.secondary`

補足の文字の色です。既定値は、ライトが`rgba(0, 0, 0, 0.6)`、ダークが`rgba(255, 255, 255, 0.7)`です。

v9.6.0の部品では、次のところに使われます。

- FormLabelとFormHelperTextの文字（TextFieldのラベルと補足の文字）
- 選択していないCheckboxとRadioの枠の色
- 選択していないTabの文字（`textColor`が`primary`か`secondary`のとき。既定は`primary`）
- 選択していないBottomNavigationActionの文字
- ListSubheaderの文字、Tableの`caption`の文字、TableCellの`footer`の文字
- TableSortLabelにポインターを乗せたときとフォーカスしたときの文字、並べ替えた列の矢印のアイコン
- Autocompleteの読み込み中（`loading`）と候補が無いときの文字
- Sliderの目盛りのラベル、StepLabelのラベルを囲む部分、SpeedDialActionのアイコンとラベル
- `underline="always"`と`color="textSecondary"`を指定したLinkの下線。この色を`0.4`の濃さにした色です

## `palette.text.disabled`

無効になった部品の文字の色です。既定値は、ライトが`rgba(0, 0, 0, 0.38)`、ダークが`rgba(255, 255, 255, 0.5)`です。

v9.6.0の部品では、次のところに使われます。

- `disabled`のInputBaseの文字（Safariのために`-webkit-text-fill-color`にも同じ色を入れます）
- `disabled`のFormLabel、FormHelperText、FormControlLabelのラベルの文字
- `disabled`のTabの文字（`textColor`が`primary`か`secondary`のとき）
- まだ進んでいない手順のStepIconの丸
- `underline="always"`と`color="textDisabled"`を指定したLinkの下線

無効のときの見た目には、ほかに`palette.action.disabled`（アイコンや枠）と`palette.action.disabledOpacity`（部品の全体を薄くする）が使われます。部品によって、どれを使うかが違います。

## 変え方

`createTheme()`の`palette.text`に、変えたいキーだけを渡します。渡さなかったキーは既定値のままです。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    text: {
      primary: '#1c2430',
      secondary: '#4a5565',
      disabled: 'rgba(28, 36, 48, 0.45)',
    },
  },
});
```

次の見本は、上のテーマで同じ部品を描いたものです。本文、ラベル、選択していないCheckbox、無効の入力欄の文字が、それぞれ変わります。テーマを入れ子にした見本には、ラベルを枠の外の上に置く設定が届かないので、入力欄はFormControlの中にFormLabelとOutlinedInputを並べて、画面のコードで組んでいます。

![見本「CustomText」の画面](/images/mui-complete-manual/book/key-palette-text/CustomText.png =700x)

:::details CustomText.tsx（コード、80行）
```tsx:CustomText.tsx
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 文字の3つの値だけを変える。ほかのキーは既定値のまま
const theme = createTheme({
  palette: {
    text: {
      primary: '#1c2430',
      secondary: '#4a5565',
      disabled: 'rgba(28, 36, 48, 0.45)',
    },
  },
});

const KEYS = ['primary', 'secondary', 'disabled'] as const;

type TextKey = (typeof KEYS)[number];

// 入れ子のテーマの地の色と文字の色を持つ箱。文字の色も書かないと、ダークのページで中の文字が読めなくなる
const Surface = styled(Stack)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 行ごとに違うのは文字の色だけなので、キーをpropsで受け取り、variantsで色を切り替える
const TextSample = styled('div', { shouldForwardProp: (prop) => prop !== 'textKey' })<{ textKey: TextKey }>(({ theme }) => ({
  variants: KEYS.map((key) => ({
    props: { textKey: key },
    style: { color: (theme.vars ?? theme).palette.text[key] },
  })),
}));

// 入力欄の上に置くラベル。文字を14pxにし、入力欄との間を4px空ける
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  marginBottom: theme.spacing(0.5),
  fontSize: theme.typography.pxToRem(14),
}));

export default function CustomText() {
  return (
    <ThemeProvider theme={theme}>
      <Surface spacing={2}>
        <Stack spacing={0.5}>
          {KEYS.map((key) => (
            <TextSample key={key} textKey={key}>
              text.{key}: {theme.palette.text[key]}
            </TextSample>
          ))}
        </Stack>
        <Typography variant="body2" color="textSecondary">
          Due Friday, assigned to the docs team
        </Typography>
        <Stack direction="row" spacing={2} useFlexGap sx={{ flexWrap: 'wrap' }}>
          {/* 入れ子のテーマには描く側のラベルの設定が届かないので、ラベルを入力欄の上に置く形を画面のコードで組む */}
          <FormControl>
            <FieldLabel htmlFor="custom-text-title">Title</FieldLabel>
            <OutlinedInput id="custom-text-title" defaultValue="Review the plan" aria-describedby="custom-text-title-help" />
            <FormHelperText id="custom-text-title-help" sx={{ mx: 0 }}>
              Shown in the list
            </FormHelperText>
          </FormControl>
          <FormControl disabled>
            <FieldLabel htmlFor="custom-text-owner">Owner</FieldLabel>
            <OutlinedInput id="custom-text-owner" defaultValue="Unassigned" />
          </FormControl>
        </Stack>
        <FormControlLabel control={<Checkbox />} label="Notify me" />
      </Surface>
    </ThemeProvider>
  );
}
```
:::

`palette.text`は`palette.mode`で既定値が切り替わる値です。ライトとダークで別の色にするときは、`colorSchemes`の下にそれぞれ書きます。片方だけ書くと、もう片方は既定値のままです。

```ts
const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: { palette: { text: { primary: '#1c2430', secondary: '#4a5565' } } },
    dark: { palette: { text: { primary: '#e8ebf0', secondary: '#b4bcc8' } } },
  },
});
```

## CSSテーマ変数を有効にしたときに増えるキー

`cssVariables: true`にすると、`primary`と`secondary`について、赤・緑・青の数値を空白で区切った文字が作られます。

### `palette.text.primaryChannel`

`text.primary`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。元の色の透明度は含みません。

CSSテーマ変数を使うとき、`theme.alpha(theme.vars.palette.text.primary, 0.26)`のように変数の色に濃さを掛けると、`rgba(var(--mui-palette-text-primaryChannel, 0 0 0) / 0.26)`という値になります。Chipの削除のアイコン、ToggleButtonの地、`color="inherit"`のButtonにポインターを乗せたときの地、`underline="always"`と`color="textPrimary"`を指定したLinkの下線は、このキーを通して描かれます。Skeletonの地（`palette.Skeleton.bg`）も、このキーから作られます。

### `palette.text.secondaryChannel`

`text.secondary`の赤・緑・青の値です。既定値は、ライトが`0 0 0`、ダークが`255 255 255`です。`underline="always"`と`color="textSecondary"`を指定したLinkの下線が、このキーを通して描かれます。

`text.primary`を`#nnnnnn`、`rgb()`、`hsl()`などで渡せば、`Channel`のキーは自動で作り直されます。CSSの`var()`のように数値に分けられない値を渡したときは、警告が出ます。そのときは`primaryChannel`も自分で渡します。`cssVariables: { nativeColor: true }`を指定したときは、`Channel`のキーは作られません。

## 型

`palette.text`の型は`TypeText`です。`createTheme()`に渡すときは`Partial<TypeText>`で、どのキーも省けます。`Channel`のキーは、CSSテーマ変数のテーマの型（`PaletteTextChannel`）にあります。

```ts
interface TypeText {
  primary: string;
  secondary: string;
  disabled: string;
}

interface PaletteTextChannel {
  primaryChannel: string;
  secondaryChannel: string;
}
```
