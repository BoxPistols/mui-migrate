---
title: "MUIリセット：1つのテーマにまとめて、段階的に入れる"
---

この章では、「MUIリセット」のここまでの章の設定を1つのテーマにまとめ、既存のプロジェクトに少しずつ入れる手順を説明します。読み終えると、そのまま使えるテーマのファイルを置き、すでにあるテーマの上に重ね、入れるたびに何を確かめればよいかが分かります。道具`mui-migrate modernize`で、同じ設定のファイルを作る方法も説明します。値はMaterial UI v9.6.0のものです。

## 得るものと失うもの

設定を1つのテーマにまとめて重ねるやり方で、得るものは次のとおりです。

- 見た目の指定が1つのファイルに集まる。画面のコードは書き換えない
- レシピごとに入れたり外したりできるので、1つ入れるたびに画面を確かめられる
- すでにあるテーマの色、角、フォントは残る

失うものは次のとおりです。

- すでにあるテーマの`shadows`と、関数で書いた`styleOverrides`は、同じ場所にリセットの値があると丸ごと置き換わる
- 画面のコードに書いた値は変わらないので、テーマと合わなくなった箇所を自分で探して直す手間が要る
- テーマは自分たちで持つ設定になる。MUIのバージョンを上げるときに、上書きした部品の見た目を確かめる

直すことごとの得るものと失うものは、「MUIリセット：既定の見た目のどこを直すか」の章の表にまとめています。

## テーマの全体

次のファイルは、ここまでの章の設定をすべて入れたものです。`mui-migrate modernize`の9つのレシピ（flat、ripple、compact、corners、text、spacing、label、motion、color）を、v9.4以降向け（フォーカスの輪郭はテーマの`focusVisible`）で出したものと同じ値です。角の丸みだけは書いていません。道具の出力には`shape: { borderRadius: 4 }`も入ります。v9.6.0の型で確かめてあります。

```ts
// src/theme/reset.ts
import { createTheme } from '@mui/material/styles';
import type { Shadows, ThemeOptions } from '@mui/material/styles';

// 1pxの輪郭と、ごく薄い落ち影を重ねる（flat）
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

export const resetOptions: ThemeOptions = {
  // 影を輪郭に替える（flat）
  shadows: softShadows(),
  // リップルの代わりに、キーボードのフォーカスの輪郭を出す（ripple）
  focusVisible: true,
  // ボタンの大文字をやめる（text）
  typography: {
    button: { textTransform: 'none', letterSpacing: 0 },
  },
  // 動きを短くし、OSで動きを減らす設定の人には止める（motion）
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
    // flat（MuiAppBarの色はcolor）
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' }, styleOverrides: { sizeSmall: { minHeight: 32 } } },
    MuiButtonGroup: { defaultProps: { disableElevation: true, size: 'small' } },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'default' },
      styleOverrides: {
        root: ({ theme }) => ({
          borderBottom: `1px solid ${(theme.vars || theme).palette.divider}`,
        }),
        colorDefault: ({ theme }) => ({
          backgroundColor: (theme.vars || theme).palette.background.paper,
          color: (theme.vars || theme).palette.text.primary,
        }),
      },
    },
    // ripple
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    // compact
    MuiIconButton: { ...SMALL, styleOverrides: { sizeSmall: { padding: 4 } } },
    MuiFab: SMALL,
    MuiTextField: SMALL,
    MuiFormControl: SMALL,
    MuiAutocomplete: {
      ...SMALL,
      styleOverrides: { root: { '& .MuiOutlinedInput-root.MuiInputBase-sizeSmall': { paddingTop: 2, paddingBottom: 2 } } },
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
    // compact と corners と color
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
    // text
    MuiTooltip: { styleOverrides: { tooltip: { fontSize: '0.75rem' } } },
    // spacing: Cardの最後の要素の下の余白（既定は24px）を、上と同じ16pxにする
    MuiCardContent: {
      styleOverrides: {
        root: ({ theme }) => ({ '&:last-child': { paddingBottom: theme.spacing(2) } }),
      },
    },
    // label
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
    // label と compact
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
    MuiFormHelperText: {
      styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } },
    },
    // motion
    MuiPopover: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
    MuiMenu: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
  },
};

// 自分のテーマの設定（色やフォント）を渡すと、その上にリセットを重ねたテーマを返す
export function createResetTheme(base: ThemeOptions = {}) {
  // transitions.create()の既定の長さは、createTheme()の1つめの引数で決まる。2つめ以降に書いても変わらないので、transitionsだけは1つめに入れる
  const { transitions, ...rest } = resetOptions;
  return createTheme({ ...base, transitions: { ...base.transitions, ...transitions } }, rest);
}
```

使う側では、作ったテーマを`ThemeProvider`に渡します。

```tsx
// src/App.tsx
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { createResetTheme } from './theme/reset';

const theme = createResetTheme({
  palette: { primary: { main: '#00695c' } },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* 画面 */}
    </ThemeProvider>
  );
}
```

`spacing`のレシピは、ほかの章では扱っていない1つの設定です。CardContentは、最後の子のとき下のpaddingを24pxにします（上と左右は16px）。業務の画面ではカードの上下の余白をそろえたいことが多いので、16pxにしています。

次の見本は、このテーマのライトとダークです。ダークのテーマは`createResetTheme({ palette: { mode: 'dark' } })`で作っています。

![見本「LightDark」の画面](/images/mui-complete-manual/book/reset-apply/LightDark.png =700x)

:::details LightDark.tsx（コード、208行）
```tsx:LightDark.tsx
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import Chip from '@mui/material/Chip';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import TextField from '@mui/material/TextField';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Shadows, Theme, ThemeOptions } from '@mui/material/styles';

// 「MUIリセット」の7章で作ったテーマの設定。mui-migrate modernize の全レシピ（focusRing は theme）と同じ値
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

const resetOptions: ThemeOptions = {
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
};

function createResetTheme(base: ThemeOptions = {}) {
  // transitions.create()の既定の長さは、createTheme()の1つめの引数で決まる。2つめ以降に書いても変わらないので、transitionsだけは1つめに入れる
  const { transitions, ...rest } = resetOptions;
  return createTheme({ ...base, transitions: { ...base.transitions, ...transitions } }, rest);
}

const THEMES: { label: string; theme: Theme }[] = [
  { label: 'Reset theme (light)', theme: createResetTheme({ palette: { mode: 'light' } }) },
  { label: 'Reset theme (dark)', theme: createResetTheme({ palette: { mode: 'dark' } }) },
];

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

// 左にChip、右にボタンを置く行
const Actions = styled(Stack)({
  alignItems: 'center',
  justifyContent: 'space-between',
});

export default function LightDark() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={2}>
            <ThemeName>{label}</ThemeName>
            <Card>
              <CardContent>
                <Stack spacing={1.5}>
                  <TextField label="Title" defaultValue="Write report" />
                  <Actions direction="row">
                    <Chip label="Open" color="primary" />
                    <Stack direction="row" spacing={1}>
                      <Button variant="outlined">Cancel</Button>
                      <Button variant="contained">Save</Button>
                    </Stack>
                  </Actions>
                </Stack>
              </CardContent>
            </Card>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox defaultChecked slotProps={{ input: { 'aria-label': 'Done' } }} />
                  </TableCell>
                  <TableCell>Review budget</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell padding="checkbox">
                    <Checkbox slotProps={{ input: { 'aria-label': 'Done' } }} />
                  </TableCell>
                  <TableCell>Plan sprint</TableCell>
                </TableRow>
              </TableBody>
            </Table>
            {/* Menu（8段）は別の場所に描かれるので、同じ段のPaperで見せる */}
            <Paper elevation={8}>
              <MenuList>
                <MenuItem>Edit</MenuItem>
                <MenuItem>Archive</MenuItem>
              </MenuList>
            </Paper>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

## すでにテーマがあるプロジェクトに重ねる

### createTheme(base, reset)

`createTheme()`は、1つめの引数のあとに渡したものを、順に深く重ねます（後ろが勝ちます）。すでにあるテーマの設定を1つめ、リセットを2つめに渡すと、色やフォントを保ったまま、リセットの設定が上に乗ります。上の`createResetTheme()`が、この形で重ねています。

```ts
import type { ThemeOptions } from '@mui/material/styles';
import { createResetTheme } from './theme/reset';

// プロジェクトにすでにあるテーマの設定
const base: ThemeOptions = {
  palette: { primary: { main: '#00695c' }, secondary: { main: '#6a1b9a' } },
  shape: { borderRadius: 6 },
  typography: { fontFamily: 'system-ui, sans-serif' },
};

export const theme = createResetTheme(base);
```

重なり方は次のとおりです。

- オブジェクトは、キーごとに重なる。`base`の`typography.fontFamily`は残り、`typography.button`だけがリセットの値になる
- `components.MuiButton`のように、両方に同じ部品があるときも、`defaultProps`と`styleOverrides`のキーごとに重なる
- 配列（`shadows`）と関数（`styleOverrides`の中の`({ theme }) => …`）は、丸ごと置き換わる。`base`の`components.MuiChip.styleOverrides.root`が関数なら、リセットの関数に置き換わる
- `transitions`だけは、2つめに渡さず、1つめの設定に入れてから渡す。`createTheme()`は1つめの引数から`transitions.create()`を作るので、2つめ以降に書いた`duration.standard`は、長さを渡さずに`create()`を呼ぶ部品（Paperの影、Chipの地の色の変化など）に効かず、300msのまま残る。`createResetTheme()`が`transitions`を取り出して1つめに入れているのは、このため

`base`のほうを優先したい設定（たとえば`base`で決めたCardの`variant`）があるときは、3つめの引数に渡します。

```ts
import { createTheme } from '@mui/material/styles';
import { resetOptions } from './theme/reset';

const { transitions, ...reset } = resetOptions;

export const theme = createTheme(
  { palette: { primary: { main: '#00695c' } }, transitions },
  reset,
  { components: { MuiCard: { defaultProps: { variant: 'elevation' } } } },
);
```

次の見本は、`base`だけのテーマと、`createTheme(base, reset)`のテーマです。`reset`はリセットの設定の一部です。左は重ねる前なので、影、大きさ、入力欄のラベルはMUIの既定のままです。右では、色、角（6px）、フォントが`base`のまま残り、ラベルは枠の外の上に出ています。

![見本「Layering」の画面](/images/mui-complete-manual/book/reset-apply/Layering.png =700x)

:::details Layering.tsx（コード、105行）
```tsx:Layering.tsx
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Theme, ThemeOptions } from '@mui/material/styles';

// プロジェクトにすでにあるテーマの設定（色・角・フォント）
const base: ThemeOptions = {
  palette: { primary: { main: '#00695c' }, secondary: { main: '#6a1b9a' } },
  shape: { borderRadius: 6 },
  typography: { fontFamily: 'system-ui, sans-serif' },
};

// リセットの設定の一部（flat、corners、compact、text、label のレシピから抜き出したもの）
const reset: ThemeOptions = {
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: {
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' }, styleOverrides: { sizeSmall: { minHeight: 32 } } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: { root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }) },
    },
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
      styleOverrides: { input: ({ ownerState }) => (!ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}) },
    },
    MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
  },
};

// 2つめの引数に渡したものが、1つめの上に深く重なる。typographyはfontFamilyを残したままbuttonだけが変わる。
// 左は重ねる前なので、影・大きさ・入力欄のラベルはMUIの既定のまま
const THEMES: { label: string; theme: Theme }[] = [
  { label: 'createTheme(base): MUI defaults', theme: createTheme(base) },
  { label: 'createTheme(base, reset)', theme: createTheme(base, reset) },
];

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

// 左にChip、右にボタンを置く行
const Actions = styled(Stack)({
  alignItems: 'center',
  justifyContent: 'space-between',
});

export default function Layering() {
  return (
    <Stack direction="row" spacing={2} useFlexGap sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <Surface spacing={1.5}>
            <ThemeName>{label}</ThemeName>
            <Card>
              <CardContent>
                <Stack spacing={1.5}>
                  <TextField label="Title" defaultValue="Write report" />
                  <Actions direction="row">
                    <Chip label="Open" color="secondary" />
                    <Stack direction="row" spacing={1}>
                      <Button variant="outlined">Cancel</Button>
                      <Button variant="contained">Save</Button>
                    </Stack>
                  </Actions>
                </Stack>
              </CardContent>
            </Card>
          </Surface>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

### 作ったテーマを渡すとき

1つめの引数には、`createTheme()`で作ったテーマそのものも渡せます。このとき、テーマの`focusVisible`の色は、作ったときのパレットから決めた色が残ります。公式の「Focus visible」のページ（https://mui.com/material-ui/customization/focus-visible/ ）は、パレットを変えて組み立て直すときは、同じ呼び出しで`focusVisible`をもう一度渡すように説明しています。`resetOptions`は`focusVisible: true`を持っているので、`createTheme(baseTheme, resetOptions)`の形なら、重ねたあとのパレットの色で輪郭が描かれます。

### unstable_enhanceDensityを使うとき

`compact`のレシピの代わりに`unstable_enhanceDensity`を使うときは、リセットを重ねたテーマを包みます。`resetOptions`から`size`と`dense`の`defaultProps`と、compactの`styleOverrides`を外し、重ねたあとに包みます。包んだあとに`createTheme(enhancedTheme, …)`で`styleOverrides`を足すと、そのスロットの密度のスタイルが失われる、と公式のドキュメントは注意しています。

```ts
import { createTheme, unstable_enhanceDensity as enhanceDensity } from '@mui/material/styles';
import type { ThemeOptions } from '@mui/material/styles';

// size と dense の defaultProps を入れていない、リセットの設定（一部）
const resetWithoutSize: ThemeOptions = {
  focusVisible: true,
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiButton: { defaultProps: { disableElevation: true } },
    MuiButtonBase: { defaultProps: { disableRipple: true } },
  },
};

export const theme = enhanceDensity(createTheme(resetWithoutSize), { touchTarget: 32 });
```

## 1つずつ入れる順と、確かめること

既存の画面には、一度に全部を入れず、次の順に1つずつ入れて、そのたびに画面を確かめます。順の理由は「MUIリセット：既定の見た目のどこを直すか」の章にあります。

| 順 | 入れる設定 | 確かめること |
| --- | --- | --- |
| 1 | flat（`shadows`、Paper、Card、Button、AppBar） | ライトとダークで、Card、Menu、Dialogの面と地の境目が見えるか。`background.paper`を指定していれば、ダークでその色になるか |
| 2 | corners（Chip） | Chipと、同じ行のButtonやTextFieldの角がそろっているか |
| 3 | compact（`size`、`dense`、Toolbar。入力欄を32pxにする`styleOverrides`は4で入れる） | 表と一覧のはみ出し、FormControlで組んだ入力欄の高さ、AppBarの下の余白、指で操作する端末での押しやすさ |
| 4 | label（InputLabel、OutlinedInput、FormHelperText）と、compactの入力欄の`styleOverrides` | 空の欄と値の入った欄でラベルの場所が同じか。Select、Autocomplete、ほかのライブラリーの入力欄。ラベルの無い欄と並べたところの揃い |
| 5 | ripple、motion（`focusVisible`、ButtonBase、`transitions`、Menu、Popover） | キーボードだけで操作して、フォーカスの場所が見えるか。MenuとDialogの開閉 |
| 6 | text（`typography.button`、Tooltip）、spacing（CardContent） | ボタンとタブの幅、Cardの下の余白 |
| 7 | color（AppBar、Chip） | 上のバーの中の白いロゴと文字。バーの色がブランドの決まりなら、`base`を優先する書き方でAppBarの`color`を`'primary'`に戻す（ダークでも塗るなら`enableColorOnDark: true`も） |

見た目の検査（ビジュアルリグレッションテスト）があるプロジェクトでは、1つ入れるごとに撮り直して、変わった画面が上の表の範囲に収まっているかを見ます。`motion: { reducedMotion: 'always' }`を検査のときだけ足すと、開閉の動きの途中を撮らずに済みます。

### 画面のコードに書いた値を探す

テーマは、画面のコードに書いた値を変えません。入れる前に、次の値が画面のコードに無いかを探します。

```bash
grep -rnE 'elevation=\{|size="(medium|large)"|variant="(filled|standard)"|disableElevation=\{false\}|disableRipple=\{false\}|shrink' src
grep -rnE "boxShadow: '|textTransform: 'uppercase'" src
```

見つかったものは、次のどれかにします。

- テーマと同じ値にしたいなら、画面のコードから消す
- そこだけ違う見た目にしたいなら、残す。理由をコメントに書く
- `sx`に文字で書いた`boxShadow`は、`boxShadow: 1`のように`shadows`の段の数に直すと、テーマの影に従う

## 道具で作る：mui-migrate modernize

### 使い方

道具`mui-migrate modernize`は、この章の`resetOptions`と同じ形のファイルを作ります。テーマを使うプロジェクトのルート（`@mui/material`が入っている場所）で実行します。

```bash
# レシピの一覧を表示する
npx github:BoxPistols/mui-migrate modernize --list

# ファイルの中身を表示する（書き込まない）
npx github:BoxPistols/mui-migrate modernize

# ファイルに書く。あるときは --force を付けると上書きする
npx github:BoxPistols/mui-migrate modernize --out src/theme/modern.ts
```

書いたファイルは、`modernThemeOptions`（`ThemeOptions`）と、`createModernTheme(base)`の関数をexportします。`createModernTheme`は、上の`createResetTheme`と同じ形で、`base`の上に`modernThemeOptions`を重ねたテーマを返します。

```ts
import { createModernTheme } from './theme/modern';

const theme = createModernTheme({ palette: { primary: { main: '#00695c' } } });
```

### レシピ

`--list`で表示されるレシピと、この本の章の対応は次のとおりです。

| レシピ | 中身 | 章 |
| --- | --- | --- |
| `flat` | 影を輪郭に替える | 「MUIリセット：影を輪郭に替え、角をそろえる」 |
| `ripple` | リップルを止め、フォーカスの輪郭を出す | 「MUIリセット：リップル・動き・文字」 |
| `compact` | 大きさを1段階小さくする | 「MUIリセット：大きさを詰める」 |
| `corners` | 角の丸みをそろえる | 「MUIリセット：影を輪郭に替え、角をそろえる」 |
| `text` | ボタンの大文字とツールチップの文字を直す | 「MUIリセット：リップル・動き・文字」 |
| `spacing` | Cardの最後の要素の下の余白を直す | この章 |
| `label` | 入力欄のラベルを枠の外の上に置く | 「MUIリセット：入力欄のラベルを枠の外に置く」 |
| `motion` | 動きを短くする | 「MUIリセット：リップル・動き・文字」 |
| `color` | 上のバーとChipの色を落ち着かせる | 「MUIリセット：上のバーとChipの色を落ち着かせる」 |

### オプション

| オプション | 中身 |
| --- | --- |
| `--recipes flat,compact` | 入れるレシピをコンマで区切って選ぶ。付けなければ全部。`label`は、書かなくても必ず入る。1つずつ入れるときは、ここで足していく |
| `--density props` または `enhance` | `compact`のやり方。`props`（既定）は`defaultProps`で`small`にし、ボタンと入力欄を32pxにそろえる。`enhance`は`unstable_enhanceDensity`で包む（v9.6以降。それより前のバージョンが入っていると止まる） |
| `--touch-target 32` | `enhance`のときの`touchTarget` |
| `--radius 6` | `shape.borderRadius`。付けなければ`4`。`theme`にすると、もとのテーマの値のまま |
| `--focus-ring theme` または `css` | フォーカスの輪郭の書き方。`theme`はテーマの`focusVisible`、`css`は`.Mui-focusVisible`に`outline`を書く。付けなければ、入っている`@mui/material`がv9.4以降なら`theme`、それより前か、見つからなければ`css` |

`motion`のレシピの`motion.reducedMotion`はv9.1からのキーです。道具は、入っている`@mui/material`がv9.1以降のときだけこのキーを書きます。それより前か、見つからないときは、動きの長さだけを書きます。

1つずつ入れるときは、たとえば次のように、`--recipes`に足しながら実行し直して、`--force`で上書きします。

```bash
npx github:BoxPistols/mui-migrate modernize --recipes flat --out src/theme/modern.ts
npx github:BoxPistols/mui-migrate modernize --recipes flat,corners --out src/theme/modern.ts --force
npx github:BoxPistols/mui-migrate modernize --recipes flat,corners,compact --out src/theme/modern.ts --force
```

## 直せないものが残ったとき

テーマで直せないもの（画面のコードに書いた値、MUIの部品でない要素、固定の寸法）は、次の見本のように残ります。左はテーマだけに任せたもの、右は画面のコードに値を書いたものです。

- Buttonは、書いた`size="medium"`と`disableElevation={false}`のとおり、高さが36.5pxになり、`shadows`の2段の影が付く
- TextFieldは、書いた`variant="filled"`と`size="medium"`のまま残る。ラベルは、`filled`のままでも枠の外の上に出る
- Paperの`elevation={3}`は新しい`shadows`の3段を読むので、輪郭の影になる。右下は直す前の書き方の例で、`sx`に文字で書いた影は、テーマの`shadows`を変えても変わらない

![見本「PropsWin」の画面](/images/mui-complete-manual/book/reset-apply/PropsWin.png =700x)

:::details PropsWin.tsx（コード、141行）
```tsx:PropsWin.tsx
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { Shadows } from '@mui/material/styles';
import { Fragment } from 'react';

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

// リセットの一部（flat、compact、text、label）を当てたテーマ。
// 左の列は画面のコードに何も書かないもの、右の列は画面のコードに値を書いたもの
const theme = createTheme({
  shadows: softShadows(),
  typography: { button: { textTransform: 'none', letterSpacing: 0 } },
  components: {
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' }, styleOverrides: { sizeSmall: { minHeight: 32 } } },
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiInputLabel: {
      defaultProps: { shrink: true, disableAnimation: true },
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
        notchedOutline: { top: 0, '& legend': { display: 'none' } },
        input: ({ ownerState }) => (!ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}),
      },
    },
    MuiFilledInput: { defaultProps: { hiddenLabel: true } },
    MuiInput: { styleOverrides: { root: { 'label + &, .MuiInputLabel-root + &': { marginTop: 0 } } } },
    MuiFormHelperText: { styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } } },
  },
});

// リセットのテーマで描く面。左右の2列に並べる
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  alignItems: 'start',
  columnGap: theme.spacing(3),
  rowGap: theme.spacing(1),
  padding: theme.spacing(2),
  color: (theme.vars ?? theme).palette.text.primary,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
}));

// 1つの例を置く場所
const Example = styled('div')(({ theme }) => ({
  minWidth: 0,
  paddingTop: theme.spacing(1),
}));

// 例のコード
const ExampleCode = styled('code')(({ theme }) => ({
  ...theme.typography.caption,
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 影の段を見せるPaper
const Sheet = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  padding: theme.spacing(1.5),
}));

const ROWS = [
  {
    code: '<Button variant="contained">',
    left: <Button variant="contained">Save</Button>,
    right: (
      <Button variant="contained" size="medium" disableElevation={false}>
        Save
      </Button>
    ),
    rightCode: 'size="medium" disableElevation={false}',
  },
  {
    code: '<TextField>',
    left: <TextField label="Title" defaultValue="Write report" />,
    // 画面のコードに書いたvariantとsizeは残る。labelのレシピはfilledにも効くので、ラベルは枠の外の上に出て、入力欄の中のラベルのぶんの余白は無くなる
    right: <TextField label="Title" defaultValue="Write report" variant="filled" size="medium" />,
    rightCode: 'variant="filled" size="medium"',
  },
  {
    code: '<Paper elevation={3}>',
    left: <Sheet elevation={3}>shadows[3] of the theme</Sheet>,
    // 直す前の書き方の例。sxに文字で書いた影は、テーマのshadowsを変えても変わらない
    right: (
      <Sheet elevation={3} sx={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)' }}>
        Before fixing: raw boxShadow in sx
      </Sheet>
    ),
    rightCode: "sx={{ boxShadow: '0 4px 12px …' }}",
  },
];

export default function PropsWin() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        <Typography variant="subtitle2">Theme only</Typography>
        <Typography variant="subtitle2">Value written in JSX</Typography>
        {ROWS.map((row) => (
          <Fragment key={row.code}>
            <Example>
              <ExampleCode>{row.code}</ExampleCode>
              {row.left}
            </Example>
            <Example>
              <ExampleCode>{row.rightCode}</ExampleCode>
              {row.right}
            </Example>
          </Fragment>
        ))}
      </Surface>
    </ThemeProvider>
  );
}
```
:::
