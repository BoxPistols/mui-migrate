---
title: "直書きの色はテーマの色にする"
---

'#fff'のような直書きの色は、ダークモードでもテーマの変更でも切り替わらないので、テーマの色の名前で書きます。

## 何が問題か

`color: '#333'`や`bgcolor: '#f5f7fa'`のように色を直接書くと、その色はダークモードに切り替えても、テーマの色を変えても変わりません。ダークで背景だけが暗くなり、直書きの文字色が読めなくなる、という崩れが起きます。

## どう直すか

テーマにある色の名前で書きます。sxでは`'text.secondary'`のような文字列、styledでは`theme.vars.palette.text.secondary`です。

mui-migrateが自動で直すのは、置き換え先が決まっているものだけです。mui-migrateはテーマを読まないので、どの色をどのテーマの色にするかは、プロジェクトの設定（`.claude/mui-migrate/config.json`の`tokens`）に書いて決めます。ここに書いた対応は、CLIの`convert`とESLintの`--fix`が同じように置き換えます。

```json
{ "tokens": { "common": true, "colors": { "#1976d2": "primary.main" } } }
```

- `colors`：直書きの色と、テーマの色の名前の対応です。対応は色の値だけで決まり、どの指定（`color`、`bgcolor`など）に書かれているかは見ません。同じ値を文字の色と面の色の両方に使っているとき（白の文字と白の面など）は、その値を書かないでください。片方がダークで意図と違う色になります
- `common`：`true`にすると、`'#fff'`と`'#ffffff'`と`'white'`を`common.white`に、`'#000'`などを`common.black`に置き換えます。MUIの既定のテーマでは同じ値なので見た目は変わりません。テーマで`palette.common`を変えているプロジェクトでは色が変わるので、既定では置き換えません

設定に無い色（`#1c2320`など）は、どのテーマの色に当てるかが見た目の判断になるので、自動では直さず「人が決める箇所」として知らせます。近い色を機械的に選ぶと、ライトとダークの片方で意図と違う色になることがあるためです。

色の値の近さではなく、その色を何に使っているか（用途）でテーマの色を選びます。よく使う色は次のとおりです。

| 用途 | sxでの名前 | 例 |
|---|---|---|
| 本文の文字 | `text.primary` | 段落、表の値 |
| 補足の文字 | `text.secondary` | 説明、日付、ラベル |
| 押せない状態の文字 | `text.disabled` | 無効のボタンの文字 |
| 画面の背景 | `background.default` | ページ全体の地 |
| カードやパネルの面 | `background.paper` | Paper、Card、メニュー |
| 区切りの線 | `divider` | 行の下線、枠 |
| マウスを載せたときの面 | `action.hover` | 一覧の行のhover |
| 選んでいる項目の面 | `action.selected` | 選択中の行 |
| 主な操作の色 | `primary.main` | 主なボタン、リンク |
| 失敗・危険 | `error.main`、`error.light` | エラーの文字、削除 |
| 成功・完了 | `success.main`、`success.light` | 完了の印 |
| 注意 | `warning.main` | 期限が近い |

テーマにある名前の一覧は、[Default theme viewer](https://mui.com/material-ui/customization/default-theme/)の`palette`で見られます。

用途に当たる名前が無い色（ブランドの色など）は、近い名前に無理に当てず、テーマの`palette`に名前を付けて足すかを、デザインの担当と決めます。決まるまでは直書きのまま残し、「人が決める箇所」の一覧に載せておきます。AIに頼むときは「直書きの色を一覧にし、それぞれの用途と、上の表から当てはまる名前の候補を出して。置き換えはしないで」と頼むと、判断の材料がそろいます。

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、「sx・styled・テーマの使い分け」の章の「使い分けの表」にあります。

## アンチパターン

```tsx
<ListItem sx={{ '&:hover': { bgcolor: '#f5f7fa' } }} />
```

## 正解例

```tsx
// 人が決めた例：hoverしたときの背景という用途なので、テーマのaction.hoverを選んだ
<ListItem sx={{ '&:hover': { bgcolor: 'action.hover' } }} />
```

```html-embed
<div class="mui-demo"><div class="x0"><div data-theme="light" class="x1"><span class="x2">light / Anti-pattern: bgcolor: '#f5f7fa'</span><ul class="x3"><li class="x4">Write the release notes</li><li class="x5">Review the pull request (hover)</li><li class="x4">Fix the login bug</li></ul></div><div data-theme="light" class="x1"><span class="x2">light / Correct: bgcolor: 'action.hover'</span><ul class="x3"><li class="x4">Write the release notes</li><li class="x6">Review the pull request (hover)</li><li class="x4">Fix the login bug</li></ul></div><div data-theme="dark" class="x1"><span class="x2">dark / Anti-pattern: bgcolor: '#f5f7fa'</span><ul class="x3"><li class="x4">Write the release notes</li><li class="x5">Review the pull request (hover)</li><li class="x4">Fix the login bug</li></ul></div><div data-theme="dark" class="x1"><span class="x2">dark / Correct: bgcolor: 'action.hover'</span><ul class="x3"><li class="x4">Write the release notes</li><li class="x6">Review the pull request (hover)</li><li class="x4">Fix the login bug</li></ul></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-hover:rgba(0,0,0,0.04);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-hover:rgba(255,255,255,0.08);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:calc(2 * var(--mui-spacing))}.x1{padding:calc(1.5 * var(--mui-spacing));border:1px solid;border-color:var(--mui-palette-divider);border-radius:4px;background-color:var(--mui-palette-background-default);color:var(--mui-palette-text-primary)}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;display:block;margin-bottom:var(--mui-spacing);font-family:monospace;color:var(--mui-palette-text-secondary)}.x3{list-style:none;margin:0;padding:0;position:relative}.x4,.x5,.x6{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.x5{background-color:#f5f7fa}.x6{background-color:var(--mui-palette-action-hover)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details HoverColor.tsx（コード、81行）
```tsx:HoverColor.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

type HoverColorKind = 'raw' | 'token';

// 見本は動かないので、2行めはポインターを乗せたときの面の色を最初から当てて描く
const ROWS = [
  { id: '1', name: 'Write the release notes', hovered: false },
  { id: '2', name: 'Review the pull request (hover)', hovered: true },
  { id: '3', name: 'Fix the login bug', hovered: false },
];

const COLUMNS: { label: string; hoverColor: HoverColorKind }[] = [
  { label: "Anti-pattern: bgcolor: '#f5f7fa'", hoverColor: 'raw' },
  { label: "Correct: bgcolor: 'action.hover'", hoverColor: 'token' },
];

// 書き方と配色の組み合わせを、2列で並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// data-themeを付けて、中をその配色の変数で描く面
const SchemeCard = styled('div')(({ theme }) => ({
  padding: theme.spacing(1.5),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.background.default,
  color: theme.vars.palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

// ポインターを乗せた行の面の色を、2つの書き方で当てる
const TaskRow = styled(ListItem, { shouldForwardProp: (prop) => prop !== 'hoverColor' })<{ hoverColor?: HoverColorKind }>(({ theme }) => ({
  variants: [
    // 直す前の書き方。色を直接書いているので、ダークでも明るい色のままになる
    { props: { hoverColor: 'raw' }, style: { backgroundColor: '#f5f7fa' } },
    // 正解例の書き方。テーマの色なので、配色に合わせて変わる
    { props: { hoverColor: 'token' }, style: { backgroundColor: theme.vars.palette.action.hover } },
  ],
}));

// この見本の外側のテーマはcssVariables: { colorSchemeSelector: 'data-theme' }。
// data-theme="light"とdata-theme="dark"を付けた箱の中は、それぞれの配色の変数で描かれる
export default function HoverColor() {
  return (
    <Columns>
      {(['light', 'dark'] as const).flatMap((scheme) =>
        COLUMNS.map((column) => (
          <SchemeCard key={`${scheme}-${column.label}`} data-theme={scheme}>
            <Caption variant="caption">
              {scheme} / {column.label}
            </Caption>
            <List disablePadding>
              {ROWS.map((row) => (
                <TaskRow key={row.id} hoverColor={row.hovered ? column.hoverColor : undefined}>
                  {row.name}
                </TaskRow>
              ))}
            </List>
          </SchemeCard>
        )),
      )}
    </Columns>
  );
}
```
:::

## 確かめ方

ライトとダークの両方で画面を見ます。`npm run compare`（手順は「sx・styled・テーマの使い分け」の章の「見た目が変わっていないか確かめる」）はライトとダークの両方を撮ります。

## MUI公式のページ

- [Palette: Default colors](https://mui.com/material-ui/customization/palette/#default-colors)
- [Default theme viewer](https://mui.com/material-ui/customization/default-theme/)
- [Dark mode](https://mui.com/material-ui/customization/dark-mode/)
