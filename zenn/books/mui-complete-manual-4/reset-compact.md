---
title: "MUIリセット：大きさを詰める"
---

この章では、ボタン、入力欄、表、一覧などの部品を、テーマだけで1段階小さくする方法を説明します。読み終えると、`size="small"`や`dense`を`defaultProps`で既定にする書き方、ボタンと入力欄の高さを32pxにそろえる書き方、部品ごとに何pxから何pxになるか、v9.6.0で足された`unstable_enhanceDensity`との使い分け、指で操作する画面での注意が分かります。値はMaterial UI v9.6.0のものです。

この章の設定は、道具`mui-migrate modernize`の`compact`のレシピと同じ値です。

## 得るものと失うもの

得るものは次のとおりです。

- 1画面に入る行と入力欄が増える（Tableの本文の行は53pxから33px、TextFieldは56pxから32px）
- 横に並べたボタンと入力欄の高さがそろう（どちらも32px）
- 画面のコードに`size="small"`や`dense`を書かなくて済む

失うものは次のとおりです。

- 指で押しやすい大きさ。ButtonとIconButtonは32px、Checkboxは38pxになる
- 文字の大きさの一部。Buttonの文字は14pxから13px、ListとMenuItemの文字は16pxから14pxになる
- CheckboxとRadioのアイコンの大きさ。24pxから20pxになる

入力欄のラベルを枠の外の上に置く設定（「MUIリセット：入力欄のラベルを枠の外に置く」の章）と合わせると、ラベルのぶんの25pxが入力欄の上に加わります。32pxの入力欄は、ラベルを含めて57pxです。

## 2つのやり方

部品を小さくするやり方は2つあります。

1. 部品の`size`、`dense`、`variant`のpropsの既定値を、`defaultProps`で小さいほうに変える。どのバージョンでも使える。部品ごとに用意された`small`などの寸法になる。`small`どうしでも高さは30.75〜40pxとばらつくので、ボタンと入力欄は`styleOverrides`で32pxにそろえる
2. v9.6.0で足された`unstable_enhanceDensity`でテーマを包む。部品の高さと余白が、共通の尺度（`touchTarget`と7段の余白）で決まるようになる。公式のドキュメントは、このAPIを「不安定な段階にあり、今後変わる可能性がある」としている

`compact`のレシピは、既定では1を使います。道具に`--density enhance`を付けると2を使います。

## defaultPropsでsmallを既定にする

### 書き方

`components.Mui部品名.defaultProps`に書いたpropsは、その部品を使うすべての場所で既定値になります。画面のコードに同じpropsを書いたところは、そちらが優先されます。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiButton: { defaultProps: { size: 'small' } },
    MuiButtonGroup: { defaultProps: { size: 'small' } },
    MuiIconButton: { defaultProps: { size: 'small' } },
    MuiFab: { defaultProps: { size: 'small' } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiFormControl: { defaultProps: { size: 'small' } },
    MuiAutocomplete: { defaultProps: { size: 'small' } },
    MuiChip: { defaultProps: { size: 'small' } },
    MuiCheckbox: { defaultProps: { size: 'small' } },
    MuiRadio: { defaultProps: { size: 'small' } },
    MuiSwitch: { defaultProps: { size: 'small' } },
    MuiToggleButton: { defaultProps: { size: 'small' } },
    MuiToggleButtonGroup: { defaultProps: { size: 'small' } },
    MuiPagination: { defaultProps: { size: 'small' } },
    MuiTable: { defaultProps: { size: 'small' } },
    MuiList: { defaultProps: { dense: true } },
    MuiListItemButton: { defaultProps: { dense: true } },
    MuiMenuItem: { defaultProps: { dense: true } },
    MuiToolbar: { defaultProps: { variant: 'dense' } },
  },
});
```

`MuiTextField`と`MuiFormControl`の両方に書くのは、TextFieldを使わずに`FormControl`と`Select`で組んだ入力欄も小さくするためです。TextFieldは自分の`size`をFormControlに渡すので、TextFieldだけなら`MuiTextField`で足ります。`MuiList`の`dense`は、中のListItemとListItemTextにも伝わります。

### ボタンと入力欄を32pxにそろえる

`small`にしただけでは、Buttonは30.75px、IconButtonは34px、ToggleButtonは38.75px、TextFieldは40pxです。検索欄とボタンを横に並べると、上下の端がそろいません。`styleOverrides`で、`small`のときの高さをどれも32pxにします。上の設定の同じ部品に、次のように足します。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiButton: { defaultProps: { size: 'small' }, styleOverrides: { sizeSmall: { minHeight: 32 } } },
    MuiIconButton: { defaultProps: { size: 'small' }, styleOverrides: { sizeSmall: { padding: 4 } } },
    MuiToggleButton: {
      defaultProps: { size: 'small' },
      styleOverrides: { sizeSmall: { minHeight: 32, paddingTop: 3, paddingBottom: 3 } },
    },
    MuiAutocomplete: {
      defaultProps: { size: 'small' },
      styleOverrides: { root: { '& .MuiOutlinedInput-root.MuiInputBase-sizeSmall': { paddingTop: 2, paddingBottom: 2 } } },
    },
    MuiOutlinedInput: {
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
  },
});
```

入力欄の32pxは、文字の1行（23px）と、上下の余白4.5pxずつです。1行の欄は余白が`input`に、複数行の欄は`root`に付いているので、両方に書きます。`filled`は、ラベルを枠の外に置いて`hiddenLabel`にした欄だけを詰めます。ラベルが枠の中にある`filled`で余白を減らすと、ラベルと値が重なるためです。

入力欄の設定は、ラベルを枠の外の上に置く設定（「MUIリセット：入力欄のラベルを枠の外に置く」の章）と一緒に入れます。MUIの枠の中のラベルは40pxの欄に合わせた位置にあるので、欄だけを32pxにすると、ラベルが枠に重なります。道具では`label`のレシピが必ず入るので、重なりません。

画面のコードで`size="medium"`と書いた部品には、この設定は反映されません。大きくしたい所だけ`medium`を書けます。

### 部品ごとの大きさ

幅600px以上の画面で、Chromiumで測った高さです。高さは文字の行の高さで決まるので、フォントが変わっても変わりません（幅は変わります）。

ボタンと入力欄は、32pxにそろえる設定を足した後の値です。

| 部品 | 既定 | 小さくした後 | 変わるところ |
| --- | --- | --- | --- |
| Button（contained、text） | 36.5px | 32px | padding `6px 16px` → `4px 10px`（textは`6px 8px` → `4px 5px`）、文字14px → 13px |
| Button（outlined） | 36.5px | 32px | padding `5px 15px` → `3px 9px`、文字14px → 13px |
| IconButton | 40px | 32px | padding 8px → 4px。中のアイコンは24pxのまま |
| Fab | 56px | 40px | `size`の既定は`large`。`medium`は48px |
| TextField（outlined）、Select、Autocomplete | 56px | 32px | 入力欄のpadding `16.5px 14px` → `4.5px 14px` |
| TextField（filled） | 56px | 48px | ラベルが枠の中にあるとき。枠の外に置くと32px |
| TextField（standard） | 48px | 45px | ラベルのぶんの16pxを含む |
| Chip | 32px | 24px | 角は16pxのまま |
| Checkbox、Radio | 42px | 38px | アイコン24px → 20px |
| Switch | 58×38px | 40×24px | |
| ToggleButton | 48.5px | 32px | padding 11px → `3px 7px` |
| PaginationItem | 32px | 26px | |
| Table（見出しの行） | 56.5px | 36.5px | セルのpadding 16px → `6px 16px` |
| Table（本文の行） | 53px | 33px | 同上 |
| ListItem、ListItemButton（1行） | 48px | 36px | padding 8px → 4px、文字16px → 14px |
| ListItemButton（2行） | 72px | 60px | |
| MenuItem | 36px（幅600px未満は48px） | 32px | `dense`では`minHeight: 32` |
| Toolbar | 64px（幅600px未満は56px、横向きの狭い画面は48px） | 48px | |
| Tabs | 48px | 48px | `size`のpropが無いので変わらない |

次の見本は、操作の部品を既定と小さくした後で並べたものです。左の数は測った高さ（px）です。入力欄は、枠の高さだけを比べるためにラベルを付けていません。

![見本「Sizes」の画面](/images/mui-complete-manual/book/reset-compact/Sizes.png =700x)

:::details Sizes.tsx（コード、112行）
```tsx:Sizes.tsx
import DeleteIcon from '@mui/icons-material/Delete';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const SMALL = { defaultProps: { size: 'small' } } as const;

// compact レシピのうち、ここに並べた部品のぶん。画面のコードには size を書いていない
const compact = createTheme({
  components: {
    MuiButton: { ...SMALL, styleOverrides: { sizeSmall: { minHeight: 32 } } },
    MuiIconButton: { ...SMALL, styleOverrides: { sizeSmall: { padding: 4 } } },
    MuiTextField: SMALL,
    MuiOutlinedInput: { styleOverrides: { input: ({ ownerState }) => (!ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}) } },
    MuiChip: SMALL,
    MuiCheckbox: SMALL,
    MuiSwitch: SMALL,
    MuiToggleButton: { styleOverrides: { sizeSmall: { minHeight: 32, paddingTop: 3, paddingBottom: 3 } } },
    MuiToggleButtonGroup: SMALL,
    MuiPagination: SMALL,
  },
});

const COLUMNS: { label: string; theme: Theme; heights: string[] }[] = [
  { label: 'Default (medium)', theme: createTheme(), heights: ['36.5', '40', '56', '32', '42', '38', '48.5', '32'] },
  { label: 'compact recipe', theme: compact, heights: ['32', '32', '32', '24', '38', '24', '32', '26'] },
];

// 入力欄の幅（px）。高さだけを比べるので、幅は左右で同じにする
const FIELD_WIDTH = 150;

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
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

// 測った高さと部品を横に並べる1行
const SizeRow = styled(Stack)({
  alignItems: 'center',
});

// 測った高さ（px）
const Height = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  width: theme.spacing(5.5),
  flexShrink: 0,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 入力欄の高さだけを比べるので、ラベルは付けない（読み上げ用の名前はaria-labelで付ける）
const TitleField = styled(TextField)({
  width: FIELD_WIDTH,
});

const PARTS = [
  <Button key="button" variant="contained">
    Save
  </Button>,
  <IconButton key="icon-button" aria-label="Delete task">
    <DeleteIcon />
  </IconButton>,
  <TitleField key="text-field" defaultValue="Write report" slotProps={{ htmlInput: { 'aria-label': 'Title' } }} />,
  <Chip key="chip" label="Open" />,
  <Checkbox key="checkbox" defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />,
  <Switch key="switch" defaultChecked slotProps={{ input: { 'aria-label': 'Notify me' } }} />,
  <ToggleButtonGroup key="toggle" value="list" aria-label="View">
    <ToggleButton value="list">List</ToggleButton>
    <ToggleButton value="board">Board</ToggleButton>
  </ToggleButtonGroup>,
  <Pagination key="pagination" count={3} page={1} />,
];

export default function Sizes() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {COLUMNS.map(({ label, theme, heights }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1}>
            <ThemeName>{label}</ThemeName>
            {PARTS.map((part, index) => (
              <SizeRow key={part.key} direction="row" spacing={1}>
                <Height>{heights[index]}</Height>
                {part}
              </SizeRow>
            ))}
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

表、一覧、Toolbarは次のとおりです。Tableの見出しの行と本文の行は、それぞれ20px低くなります。

![見本「TableList」の画面](/images/mui-complete-manual/book/reset-compact/TableList.png =700x)

:::details TableList.tsx（コード、94行）
```tsx:TableList.tsx
import AppBar from '@mui/material/AppBar';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Toolbar from '@mui/material/Toolbar';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

// compact レシピのうち、Toolbar・Table・List のぶん
const compact = createTheme({
  components: {
    MuiToolbar: { defaultProps: { variant: 'dense' } },
    MuiTable: { defaultProps: { size: 'small' } },
    MuiList: { defaultProps: { dense: true } },
    MuiListItemButton: { defaultProps: { dense: true } },
  },
});

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Default', theme: createTheme() },
  { label: 'compact recipe', theme: compact },
];

const TASKS = [
  { title: 'Write report', owner: 'Alex', due: 'Fri' },
  { title: 'Review budget', owner: 'Sam', due: 'Mon' },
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

export default function TableList() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
            <AppBar position="static" elevation={0}>
              <Toolbar>Tasks</Toolbar>
            </AppBar>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Task</TableCell>
                  <TableCell>Owner</TableCell>
                  <TableCell>Due</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {TASKS.map((task) => (
                  <TableRow key={task.title}>
                    <TableCell>{task.title}</TableCell>
                    <TableCell>{task.owner}</TableCell>
                    <TableCell>{task.due}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <Paper variant="outlined">
              <List disablePadding>
                {TASKS.map((task) => (
                  <ListItemButton key={task.title}>
                    <ListItemText primary={task.title} secondary={`Due ${task.due}`} />
                  </ListItemButton>
                ))}
              </List>
            </Paper>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

### Toolbarと上のバー

`variant="dense"`のToolbarは、画面の幅に関係なく`minHeight: 48`です。既定（`regular`）のToolbarは`theme.mixins.toolbar`の値を使い、幅600px以上で64px、未満で56pxです。AppBarの下に中身を置くとき、`theme.mixins.toolbar`で上の余白を取っている画面は、denseにするとAppBarより余白のほうが大きくなります。`<Toolbar />`を空で置いて余白を取っている画面なら、同じdenseの高さになります。

### 余白（spacing）と文字の大きさ

`spacing`（既定は8px）を小さくしても、Button、TextField、Chip、Tableのセルなどの大きさは変わりません。これらの部品は、余白を`theme.spacing()`ではなく固定のpxで書いているためです。v9.6.0で`theme.spacing()`を使っている部品は、Toolbarの左右の余白、AccordionSummaryとAccordionDetailsの余白、ListItemIconの幅、Dividerの余白、MenuItemの区切り、Tabのアイコンの間隔などです。`spacing`が変えるのは主に、画面のコードの`sx`の`p: 2`やStackの`spacing={2}`、Gridの間隔です。

`typography.fontSize`（既定は14）を小さくすると、`typography`のすべてのバリアントが同じ割合で小さくなります。`pxToRem()`が`fontSize / 14`を掛けるためです。13にすると、body1が16px → 約14.9px、captionが12px → 約11.1pxになります。12pxを下回る文字が出るので、`typography.fontSize`は変えずに、部品の大きさで詰めることを勧めます。

## unstable_enhanceDensityとの使い分け

### 何が変わるか

`unstable_enhanceDensity`は、テーマを受け取って、部品の高さと余白を共通の尺度で決めるテーマに作り直す関数です。v9.6.0の公式のドキュメントの説明（https://mui.com/material-ui/experimental-api/enhance-density/ ）では、次のとおりです。

- `touchTarget`（既定は32px）が、`size="medium"`の操作の部品の高さになる。`small`はそこから4px引いた28px、`large`は12px足した44px
- `iconSize`（既定は16px）が、IconButton、Checkbox、Radio、Chipの中のアイコンの大きさになる
- 余白は`xxSmall`（4px）から`xxLarge`（48px）までの7段で決まり、`theme.spacing('small')`のように名前で読める
- ButtonとToggleButtonは、どの大きさでも`typography.button`の文字（14px）を使う

同じ条件で測った高さは次のとおりです（`touchTarget`は既定の32px）。

| 部品 | 既定 | `enhanceDensity` |
| --- | --- | --- |
| Button（medium） | 36.5px | 32px |
| Button（small、large） | 30.75px、42.25px | 28px、44px |
| IconButton | 40px | 32px |
| TextField（outlined）、Select、Autocomplete | 56px | 32px |
| TextField（filled） | 56px | 48px |
| Checkbox、Radio | 42px | 32px（アイコン16px） |
| Chip | 32px | 32px |
| Table（見出しと本文の行） | 56.5px、53px | 40px、40px |
| ListItemButton | 48px | 32px |
| MenuItem | 36px | 32px |
| Toolbar | 64px | 48px |
| Tabs | 48px | 32px |

次の見本は、既定、`compact`のレシピ（`small`にして32pxにそろえたもの）、`enhanceDensity`で包んだものです。入力欄は3つとも、`FormControl`の中で`FormLabel`を入力欄の上に置く形で組んでいます。まん中のテーマで入力欄が小さくなるのは、`MuiFormControl`の`size`を`small`にしているためです。ボタンと入力欄は、まん中と右のどちらも32pxです。

![見本「ThreeWays」の画面](/images/mui-complete-manual/book/reset-compact/ThreeWays.png =700x)

:::details ThreeWays.tsx（コード、93行）
```tsx:ThreeWays.tsx
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import Stack from '@mui/material/Stack';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { ThemeProvider, createTheme, styled, unstable_enhanceDensity as enhanceDensity } from '@mui/material/styles';
import type { Theme } from '@mui/material/styles';

const SMALL = { defaultProps: { size: 'small' } } as const;

const THEMES: { id: string; label: string; theme: Theme }[] = [
  { id: 'default', label: 'Default', theme: createTheme() },
  {
    // compact レシピ（--density props）の一部
    id: 'small',
    label: 'compact recipe',
    theme: createTheme({
      components: {
        MuiButton: { ...SMALL, styleOverrides: { sizeSmall: { minHeight: 32 } } },
        MuiOutlinedInput: { styleOverrides: { input: ({ ownerState }) => (!ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}) } },
        MuiFormControl: SMALL,
        MuiCheckbox: SMALL,
        MuiChip: SMALL,
      },
    }),
  },
  {
    // compact レシピ（--density enhance）と同じ。touchTarget の既定は32px
    id: 'enhance',
    label: 'unstable_enhanceDensity',
    theme: enhanceDensity(createTheme(), { touchTarget: 32 }),
  },
];

// 入れ子のテーマで描く面。地の色と文字の色を、そのテーマの値にする
const Surface = styled(Stack)(({ theme }) => ({
  flex: 1,
  minWidth: 0,
  alignItems: 'flex-start',
  padding: theme.spacing(1.5),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 面の見出し。どのテーマで描いたかを示す
const ThemeName = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 入力欄の上に置くラベル。3つとも同じ形にして、入力欄の高さの違いだけが見えるようにする
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  ...theme.typography.body2,
  marginBottom: theme.spacing(0.5),
}));

// ボタンとChipを、上下の中央をそろえて並べる
const Actions = styled(Stack)({
  alignItems: 'center',
});

export default function ThreeWays() {
  return (
    <Stack direction="row" spacing={1} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ id, label, theme }) => (
        <ThemeProvider key={id} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
            <FormControl fullWidth>
              <FieldLabel htmlFor={`three-ways-title-${id}`}>Title</FieldLabel>
              <OutlinedInput id={`three-ways-title-${id}`} defaultValue="Write report" />
            </FormControl>
            <Actions direction="row" spacing={1}>
              <Button variant="contained">Save</Button>
              <Chip label="Open" />
            </Actions>
            <FormControlLabel control={<Checkbox defaultChecked />} label="Done" />
            <Tabs value={0} aria-label="Task filter">
              <Tab label="All" />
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

### 書き方

`enhanceDensity`は、`createTheme()`で作ったテーマを受け取ります。自分の`styleOverrides`は、包む前のテーマに入れます。公式のドキュメントは、包んだ後に`createTheme(enhancedTheme, { components: … })`で足すと、上書きしたスロットの密度のスタイルが失われると注意しています。

```ts
import { createTheme, unstable_enhanceDensity as enhanceDensity } from '@mui/material/styles';

const theme = enhanceDensity(
  createTheme({
    components: {
      MuiAppBar: { defaultProps: { elevation: 0 } },
    },
  }),
  { touchTarget: 32 },
);
```

`theme.touchTarget`や`theme.spacing('small')`を型で使うときは、アプリで1回だけ次の型を読み込みます。

```ts
import type {} from '@mui/material/themeDensityAugmentation';
```

### どちらを使うか

| | `compact`の既定（`small`と32px） | `enhanceDensity` |
| --- | --- | --- |
| 使えるバージョン | どのバージョンでも | v9.6以降。APIが変わる可能性がある |
| 高さのそろい方 | ボタンと入力欄は32px。ほかは部品ごとの`small`の寸法（Chipは24px、Checkboxは38px） | 同じ大きさの部品は同じ高さ（既定は32px） |
| 変える範囲 | 書いた部品だけ | ほとんどの部品 |
| 高さの調整 | 段（small、medium、large）を選ぶ。`small`の高さは`styleOverrides`の数で決める | `touchTarget`の数で決める。CSS変数でページの一部だけ変えられる |
| 既存の画面への影響 | 画面のコードに`size`を書いたところは変わらない | 画面のコードの`size`も、新しい尺度の寸法になる |

既存のプロジェクトに入れるときは、`defaultProps`のやり方を先に勧めます。`size="small"`は以前からある公開のpropで、画面のコードに書いた`size`もそのまま効くので、何が変わるかを部品ごとに追えます。チェックボックスやタブまで同じ高さにそろえたいときや、新しく作る画面では、`enhanceDensity`が向いています。

## 指で操作する画面への配慮

小さくすると、指やペンで押す的が小さくなります。公式の「Density」のページ（https://mui.com/material-ui/customization/density/ ）は、密度を高くしたテーマを見せたうえで、利用者の使い心地を損なうおそれがあるので、そのテーマをアプリ全体に当てるべきではないとしています。

`small`の寸法は、どれも24px以上です（Switchは高さ24px、Chipは24px）。24×24pxは、公式の`enhanceDensity`のページがWCAG 2.2の最小のターゲットサイズとして挙げている大きさです。それでも、タブレットで操作する画面や、現場で手袋をして操作する画面では、押し間違いが増えます。

次のようにします。

- 指で操作する端末が主な画面では、`compact`のレシピを入れない
- 同じ画面を机と端末の両方で使うときは、`enhanceDensity`とCSSテーマ変数を使い、`touchTarget`の変数を`(pointer: coarse)`のメディアクエリーで大きくする

```ts
import { createTheme, unstable_enhanceDensity as enhanceDensity } from '@mui/material/styles';

const theme = enhanceDensity(
  createTheme({
    cssVariables: true,
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          // 指で操作する端末では、操作の部品の高さを44pxにする
          '@media (pointer: coarse)': {
            ':root': { '--mui-touchTarget': '44px' },
          },
        },
      },
    },
  }),
);
```

`--mui-touchTarget`を44pxにすると、mediumのButton、TextField、Checkboxの高さが44pxになることを、Chromiumで確かめました。この書き方は`CssBaseline`を描いている画面で効きます。

## 確かめること

- 表と一覧で、1画面に入る行の数が増えたか。行の中の部品（Chip、Checkbox、IconButton）が行からはみ出していないか
- `FormControl`と`Select`で組んだ入力欄と、TextFieldの高さがそろっているか（`MuiFormControl`の`size`を忘れると、56pxのまま残る）
- 画面のコードに`size="medium"`や`size="large"`を書いたところが、意図したとおり大きいまま残っているか
- AppBarの下の余白が、denseのToolbarの高さと合っているか
- 指で操作する端末で、押し間違いが起きないか
