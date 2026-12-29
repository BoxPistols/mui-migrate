---
title: "MUIリセット：新しいプロジェクトで通してやってみる"
---

この章は、手を動かして進めるチュートリアルです。新しいプロジェクトにタスクの画面を1つ作り、MUIの既定の見た目を、テーマの設定を6回に分けて足しながら直します。画面のコード（JSX）は最初に書いたまま変えません。終えると、テーマに何を書くと画面のどこが変わるのかを、自分の画面で確かめた状態になります。

所要時間の目安は30分です。Node.jsが入っていて、ReactとTypeScriptの基本が分かっていれば進められます。

この章の手順は、2026年12月に、Vite 8.4、React 19.3、TypeScript 7.0、Material UI 9.6.0の新しいプロジェクトで実行しました。手順ごとに型の検査とビルド（`npm run build`）が通ることと、本文に書いた寸法を、幅700pxの画面で確かめています。

## 作るもの

最初に作る画面は、次の見本です。テーマには何も渡していないので、MUIの既定の見た目です。面に影が付き、ボタンの文字は大文字で、空の入力欄のラベルは枠の中にあります。

{{demo reset-tutorial/Start}}

6つの手順を終えると、同じ画面が次の見本になります。`TaskBoard.tsx`は1文字も変えていません。変えたのは`theme.ts`だけです。

{{demo reset-tutorial/Finish}}

## 準備：プロジェクトを作る

Viteのテンプレートでプロジェクトを作り、Material UIと、スタイルを書き出すEmotionを入れます。

```bash
npm create vite@latest task-board -- --template react-ts
cd task-board
npm install
npm install @mui/material @emotion/react @emotion/styled
```

テンプレートの見本の画面は使わないので、`src/App.tsx`、`src/App.css`、`src/index.css`と、`src/assets`のフォルダを消します。

MUIの既定のフォントはRobotoです。入れるときは、公式の「Installation」のページ（https://mui.com/material-ui/getting-started/installation/ ）のとおり、`npm install @fontsource/roboto`を実行し、`src/main.tsx`の先頭で太さごとのCSS（300、400、500、700）を読み込みます。入れなくても動きます。そのときは、次の候補のHelveticaやArialで描かれます。

## 既定の画面を作る

ファイルを3つ書きます。1つめはテーマです。まだ何も渡しません。

```ts:src/theme.ts
import { createTheme } from '@mui/material/styles';

export const theme = createTheme();
```

2つめは入口です。`ThemeProvider`でテーマを渡し、`CssBaseline`でブラウザごとの差をならします。

```tsx:src/main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import { TaskBoard } from './TaskBoard';
import { theme } from './theme';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <TaskBoard />
    </ThemeProvider>
  </StrictMode>,
);
```

3つめは画面です。上のバー、件数のカード、タスクを足す行、タスクの表を並べます。

{{code reset-tutorial/TaskBoard.tsx src/TaskBoard.tsx}}

このコードには、あとの手順のために守っていることが2つあります。

- 部品の大きさ、影、角、文字の指定を書いていない。`size="small"`や`elevation={0}`のようにJSXに書いた値は、テーマの既定値より優先されるので、書くとテーマを変えても動かなくなる
- 並べ方と余白は、役目で名前を付けた`styled`の部品（`Content`、`SummaryGrid`、`FormRow`など）に、テーマの値（`theme.spacing()`）で書いている

`npm run dev`で開発用のサーバーを起動し、表示されたURLを開きます。「作るもの」の1つめの見本と同じ画面が出れば、準備は終わりです。

幅600px以上の画面で、主な部品の大きさは次のとおりです。あとの手順で、この値がどう変わるかを見ていきます。

| 部品 | 既定の大きさ |
| --- | --- |
| 上のバー | 高さ64px。下に影 |
| 件数のカード | 影。中身の余白は上と左右が16px、下だけ24px |
| 入力欄 | 高さ56px |
| ボタン | 高さ36.5px。文字は大文字 |
| Chip | 高さ32px、角の丸みは16px |
| 表 | 見出しの行が56.5px、中身の行が65px |
| 表のチェックボックス | 押せる範囲が42px四方 |

## 手順1：影を輪郭に替える

`src/theme.ts`を次の内容に書き換えます。あとの手順では、この`reset`に設定を足していきます。

```ts:src/theme.ts
import { createTheme } from '@mui/material/styles';
import type { Shadows, ThemeOptions } from '@mui/material/styles';

// 1pxの輪郭と、ごく薄い落ち影を重ねる
function softShadows(): Shadows {
  const level = (i: number) => {
    const y = Math.round(i * 0.6) + 1;
    const blur = Math.round(i * 1.6) + 2;
    const alpha = Math.round((0.04 + i * 0.004) * 1000) / 1000;
    return `0 0 0 1px rgba(128, 128, 128, 0.2), 0 ${y}px ${blur}px rgba(0, 0, 0, ${alpha})`;
  };
  return ['none', ...Array.from({ length: 24 }, (_, i) => level(i + 1))] as Shadows;
}

const reset: ThemeOptions = {
  shadows: softShadows(),
  components: {
    MuiPaper: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiCard: { defaultProps: { variant: 'outlined' } },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: ({ theme }) => ({ borderBottom: `1px solid ${(theme.vars || theme).palette.divider}` }),
      },
    },
    MuiButton: { defaultProps: { disableElevation: true } },
  },
};

export const theme = createTheme(reset);
```

保存すると、画面は次のように変わります。

- 上のバーの影が消え、下に1pxの線が付く（高さは線のぶん65pxになる）
- 件数のカードの影が消え、1pxの枠線になる
- Add taskのボタンの影が消える
- 表を載せた面（Paper）の影が、1pxの輪郭とごく薄い落ち影になる

書いた設定は2種類です。`shadows`は、テーマが持つ25段の影の値そのものを置き換えます。`components`の`defaultProps`は、部品のpropsの既定値を変えます。`MuiCard`に`variant: 'outlined'`を書くと、画面の`<Card>`は`<Card variant="outlined">`と書いたのと同じになります。

`MuiPaper`の`backgroundImage: 'none'`は、ライトの画面では変化がありません。ダークで、影の段が大きい面ほど地が明るくなる仕組みを止める設定です。理由と値は「MUIリセット：影を輪郭に替え、角をそろえる」の章にあります。

## 手順2：角をそろえる

`components`に、Chipの設定を足します。

```ts
    // componentsの中に足す
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }),
      },
    },
```

表の状態のChipの角が、16pxから4pxになり、ボタンや入力欄の角とそろいます。4pxは、テーマの`shape.borderRadius`の既定値です。値を直接書かずにテーマの値を読んでいるので、あとで`shape.borderRadius`を変えると、Chipの角も一緒に変わります。

`styleOverrides`は、部品のスタイルを上書きする設定です。`defaultProps`で変えられるのは、部品がpropsとして用意している見た目だけなので、Chipの角のようにpropsが無いものは`styleOverrides`で書きます。

## 手順3：大きさを1段階小さくする

`MuiButton`と`MuiChip`に`size`を足し、ほかの部品の設定を足します。

```ts
    // MuiButtonに、sizeと、smallのときの高さを足す
    MuiButton: { defaultProps: { disableElevation: true, size: 'small' }, styleOverrides: { sizeSmall: { minHeight: 32 } } },
    // MuiChipに、defaultPropsを足す
    MuiChip: {
      defaultProps: { size: 'small' },
      styleOverrides: {
        root: ({ theme }) => ({ borderRadius: (theme.vars || theme).shape.borderRadius }),
      },
    },
    // componentsの中に足す
    MuiTextField: { defaultProps: { size: 'small' } },
    MuiCheckbox: { defaultProps: { size: 'small' } },
    MuiTable: { defaultProps: { size: 'small' } },
    MuiMenuItem: { defaultProps: { dense: true } },
    MuiToolbar: { defaultProps: { variant: 'dense' } },
```

`size: 'small'`だけだと、ボタンは30.75pxです。`MuiButton`の`minHeight`は、これを32pxにする設定です。入力欄はこの時点では40pxです。ラベルが枠の中にあるまま欄を32pxにすると、ラベルが枠に重なるので、次の手順でラベルを外に出してから32pxにそろえます。

この手順は、画面の配置がいちばん大きく変わります。

| 部品 | 手順2まで | 手順3のあと |
| --- | --- | --- |
| 上のバー（下の線を含む） | 65px | 49px |
| 入力欄 | 56px | 40px |
| ボタン | 36.5px | 32px |
| Chip | 32px | 24px |
| 表の見出しの行 | 56.5px | 36.5px |
| 表の中身の行 | 65px | 37px |
| 表のチェックボックスの押せる範囲 | 42px四方 | 20px四方 |
| Statusの一覧の項目 | 36px | 32px |

表のチェックボックスは、押せる範囲が20px四方まで小さくなります。マウスで操作する画面では行を詰められますが、指で操作する画面では押しにくくなります。どこまで詰めるかの考え方と、指で操作する画面への配慮は、「MUIリセット：大きさを詰める」の章にあります。

## 手順4：入力欄のラベルを枠の外の上に置く

`components`に、ラベルと入力欄の枠の設定を足します。

```ts
    // componentsの中に足す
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
        input: ({ ownerState }) => (!ownerState.multiline && ownerState.size === 'small' ? { paddingTop: 4.5, paddingBottom: 4.5 } : {}),
      },
    },
```

変わるのは次の4つです。

- TitleとStatusのラベルが、枠の外の上に14pxで出る。空の欄でも値の入った欄でも、同じ場所にある
- 空のTitleの欄に、`placeholder`に書いた「What needs to be done?」が見える。手順3までは、同じ場所にラベルがあるので、フォーカスするまで見えなかった
- Statusの枠の上の辺にあった、ラベルのぶんの切れ目が無くなる
- 入力欄の枠の高さが40pxから32pxになり、Add taskのボタンと高さがそろう

ラベルのぶんを足した、1つの欄の高さは57pxになります。画面のコードは`<TextField label="Title" />`のままです。ラベルと入力欄の結び付き（Titleは`for`と`id`、Statusは`aria-labelledby`）は、TextFieldが付けたものがそのまま残ります。この設定の理由と、`filled`や`standard`の入力欄で合わない点は、「MUIリセット：入力欄のラベルを枠の外に置く」の章にあります。

## 手順5：リップルを止め、動きを短くする

`reset`の直下と`components`に、次の設定を足します。

```ts
  // resetの直下（shadowsと同じ階層）に足す
  focusVisible: true,
  motion: { reducedMotion: 'system' },
  transitions: {
    duration: { shortest: 100, shorter: 120, short: 150, standard: 200, complex: 250, enteringScreen: 150, leavingScreen: 120 },
  },
```

```ts
    // componentsの中に足す
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiPopover: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
    MuiMenu: { defaultProps: { transitionDuration: { enter: 150, exit: 120 } } },
```

止まっている画面は変わりません。次の3つを操作して確かめます。

- ボタンを押す。押した場所から広がる波紋（リップル）が出なくなる
- Tabキーで画面の中を移動する。フォーカスのある部品に輪郭が出る
- Statusの一覧を開いて閉じる。開閉が短くなる

リップルは、キーボードのフォーカスの表示も兼ねています。`disableRipple`だけを書くと、Tabキーで移動したときにどこにフォーカスがあるのかが見えなくなるので、`focusVisible: true`と必ず一緒に入れます。`motion.reducedMotion`を`'system'`にすると、OSで動きを減らす設定にしている人には、開閉や色の変化の動きを止めます。`focusVisible`はv9.4から、`motion.reducedMotion`はv9.1からのキーです。それより前のバージョンでの書き方は、「MUIリセット：リップル・動き・文字」の章にあります。

## 手順6：文字と余白を直す

最後に、ボタンの文字、ツールチップの文字、カードの余白の3つを足します。

```ts
  // resetの直下に足す
  typography: {
    button: { textTransform: 'none', letterSpacing: 0 },
  },
```

```ts
    // componentsの中に足す
    MuiTooltip: { styleOverrides: { tooltip: { fontSize: '0.75rem' } } },
    MuiCardContent: {
      styleOverrides: {
        root: ({ theme }) => ({ '&:last-child': { paddingBottom: theme.spacing(2) } }),
      },
    },
```

- ボタンの文字が、書いたとおりの「Export」「Add task」になる。手順5までは、大文字の「EXPORT」「ADD TASK」だった
- Exportにポインターを乗せると出るツールチップの文字が、11pxから12pxになる
- 件数のカードの下の余白が24pxから16pxになり、上と同じになる。カードの高さは8px減る

ここまでで、`src/theme.ts`は次の内容になっています。設定の並びが違っていても、同じキーがそろっていれば同じ画面になります。画面は「作るもの」の2つめの見本と同じです。

:::details src/theme.ts（6つの手順を終えたときの全体）
{{code reset-tutorial/theme.ts src/theme.ts}}
:::

## 確かめる

型の検査とビルドを実行します。

```bash
npm run build
```

誤りが出なければ、次の2つを試します。どちらも、`src/theme.ts`の最後の1行だけを変えます。

### 自分の色を渡す

`reset`に自分の色を足した設定を、`createTheme()`に渡します。上のバーとボタンの色が変わり、大きさや影は変わりません。

```ts
export const theme = createTheme({ ...reset, palette: { primary: { main: '#00695c' } } });
```

`createTheme({ palette: … }, reset)`のように2つに分けて渡しても、色・大きさ・影は同じ結果になります。違うのは動きの長さです。`transitions.create()`の既定の長さは1つめの引数で決まるので、2つめに渡した`reset`の`standard: 200`は効かず、Paperの影やChipの地の色の変化が300msのまま残ります。すでにテーマがあるプロジェクトに重ねるときの書き方は、「MUIリセット：1つのテーマにまとめて、段階的に入れる」にあります。

### ダークにする

`reset`に`palette.mode: 'dark'`を足します。

```ts
export const theme = createTheme({ ...reset, palette: { mode: 'dark' } });
```

ダークでは、件数のカードと表の面が、輪郭で地と区別されます。手順1で`MuiPaper`に書いた`backgroundImage: 'none'`を外すと、表を載せた面の地が少し明るくなることも確かめられます。

## このチュートリアルで書かなかったこと

この章の`theme.ts`には、この画面で使っている部品の設定だけを書きました。実際のプロジェクトで使う全体の設定（IconButton、Switch、Radio、List、Autocomplete、Paginationなども含むもの）は、「MUIリセット：1つのテーマにまとめて、段階的に入れる」の章にあります。その章には、すでにテーマがあるプロジェクトに重ねる方法と、同じファイルを道具`mui-migrate modernize`で作る方法も書いています。

同じ6つの設定を、もう少し大きい画面に1段ずつ足していく様子は、検証アプリ（https://mui-migrate.netlify.app/ ）でも見られます。

テーマで変わるのは、テーマの値を読んでいる箇所だけです。画面のコードに`sx`で直接書いた色や大きさは、テーマを変えても変わりません。続きの「チュートリアル：sxに書いた値を、styledとテーマに移す」の章では、このプロジェクトにそういうコードを足し、直していきます。
