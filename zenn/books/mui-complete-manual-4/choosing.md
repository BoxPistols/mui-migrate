---
title: "sx・styled・テーマの使い分け"
---

## mui-migrateは何をするか

MUIの部品には、見た目を書く場所が3つあります。

- `sx`：部品に直接書く見た目（`<Box sx={{ p: 2 }}>`）。1か所だけの調整に向きます
- `styled`：見た目に名前を付けた部品を作る書き方（`const TaskRow = styled(ListItem)(...)`）。同じ見た目を何度も使うときに向きます
- テーマ：アプリ全体の色・余白・部品の見た目を1か所で決める設定（`createTheme({ ... })`）。画面をまたいで同じ見た目にしたいときに向きます

mui-migrateは、`sx`で書かれた見た目のうち、場所が合っていないもの（ループの中の`sx`、直書きの色や長さなど）を見つけ、見た目を変えずに書き換えます。書き換えは、MUIが`sx`の値を解釈するのと同じ規則で行います（`p: 2`は2pxではなく16px）。

道具は4つの形で使えます。

- Claude Codeのプラグイン：AIがコードを書いた直後に、変えた行だけを検査し、直させます。「なぜ直したのか」と聞くと、このページの解説を引いて答えます
- CLI（コマンド）：`audit`で一覧を出し、`convert`で書き換えの差分を見ます。プラグインを入れていなくても使えます
- ESLintのルール：エディタとCIで検知し、`eslint --fix`で直します。AIを使っていない人のコードにも効きます
- 比較の画面：同梱の見本（`sandbox/src/components`の3つのファイル）を1か所ずつ変換し、変換前と変換後の見た目を並べて見せます。解説と速さの測定もここで読めます

## 使い分けの表

どの書き方を選ぶかは、同じ見た目が「どこで」「何回」使われるかで決めます。各解説は、この表のどれか1行を詳しく説明したものです。

| 場面 | 書き方 | 例 | 解説 |
|---|---|---|---|
| 1か所だけの調整 | `sx`のまま | 見出しの下だけ余白を広げる | 「1か所だけの調整はsxのまま残す」の章 |
| `.map()`で件数ぶん並ぶ要素 | `styled`で名前を付けた部品 | タスク一覧の各行 | 「ループの中のsxは、名前の付いたstyledの部品にする」の章 |
| 行のデータで見た目が変わる | 状態はpropsとvariants、連続した値はCSS変数 | 進み具合で色が変わるChip、割合で幅が変わるバー | 「ループの変数で変わる見た目は、propsかCSS変数で渡す」の章 |
| 複数の画面で同じ見た目 | テーマの`styleOverrides`か`variants` | どの画面でも同じ角の丸さのChip | 「何度も出てくる見た目は、テーマのvariantsにまとめる」の章 |
| 文字の大きさ | Typographyの`variant`属性 | 見出しの大きさ | 「文字の大きさはsxで上書きせず、Typographyのvariantで指定する」の章 |
| 色・余白の値 | テーマの値（色の名前、間隔の数） | `'#333'`ではなく`'text.primary'` | 「直書きの色はテーマの色にする」の章、「余白は'16px'でなく、テーマの間隔の倍数で書く」の章 |
| ダークのときだけ変える | `theme.applyStyles('dark', ...)` | ダークで背景を暗くする | 「ダークの見た目はpalette.modeの分岐でなく、theme.applyStylesで書く」の章 |

迷ったときの既定の手は次のとおりです。

- 1つのファイルの中で2回以上同じ見た目が出てきたら`styled`、2つ以上の画面で出てきたらテーマ、を目安にします
- どちらとも言えないときは`sx`のまま残します。`sx`から`styled`やテーマへは後から移せますが、早く部品にしすぎると、使われない名前が増えます

```html-embed
<div class="mui-demo"><div class="x0"><h2 class="x1">Tasks</h2><ul class="x2"><li class="x3"><div class="x4"><span class="x5">10%</span></div><div class="x6"><p class="x7">Fix the login bug</p><div class="x8" style="--progress: 10%;"></div></div><span class="x9">Due Fri</span></li><li class="x3"><div class="xa"><span class="x5">45%</span></div><div class="x6"><p class="x7">Write the release notes</p><div class="x8" style="--progress: 45%;"></div></div><span class="x9">Due Fri</span></li><li class="x3"><div class="xa"><span class="x5">90%</span></div><div class="x6"><p class="x7">Review the pull request</p><div class="x8" style="--progress: 90%;"></div></div><span class="x9">Due Fri</span></li></ul></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;padding:16px;border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x1,.x7,.x9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x1{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;margin-bottom:16px}.x7,.x9{font-weight:400}.x7{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x9{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:rgba(0,0,0,0.6)}.x2{list-style:none;margin:0;padding:0;position:relative}.x3,.x6{display:flex}.x3{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px;gap:16px;padding-top:12px;padding-bottom:12px;border-bottom:1px solid;border-color:rgba(0,0,0,0.12)}.x6{flex-direction:column;flex:1}.xa,.x4{max-width:100%;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:0.8125rem;display:inline-flex;align-items:center;justify-content:center;height:32px;line-height:1.5;color:rgba(0,0,0,0.87);background-color:rgba(0,0,0,0.08);border-radius:16px;white-space:nowrap;text-decoration:none;border:0;padding:0;vertical-align:middle;box-sizing:border-box;border-radius:4px;font-weight:600;background-color:#4caf50}.x4{background-color:#ef5350}.x5{overflow:hidden;text-overflow:ellipsis;padding-left:12px;padding-right:12px;white-space:nowrap}.x8{width:var(--progress);height:6px;border-radius:4px;background-color:#1976d2}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x6>:not(style):not(style){margin:0}.x6>:not(style)~:not(style){margin-top:4px}</style>
```

:::details ThreePlaces.tsx（コード、85行）
```tsx:ThreePlaces.tsx
import Chip from '@mui/material/Chip';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

const tasks = [
  { id: '1', name: 'Fix the login bug', progress: 10 },
  { id: '2', name: 'Write the release notes', progress: 45 },
  { id: '3', name: 'Review the pull request', progress: 90 },
];

// 複数の画面で同じ見た目：テーマのstyleOverrides（どの画面でも同じ角の丸さのChip）
const theme = createTheme({
  components: {
    MuiChip: { styleOverrides: { root: { borderRadius: 4, fontWeight: 600 } } },
  },
});

// この見本のテーマはcssVariablesを有効にしていないので、色は(theme.vars ?? theme)で読む

// .map()で件数ぶん並ぶ要素：styledで名前を付けた部品（タスク一覧の各行）
const TaskRow = styled(ListItem)(({ theme }) => ({
  gap: theme.spacing(2),
  paddingTop: theme.spacing(1.5),
  paddingBottom: theme.spacing(1.5),
  borderBottom: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
}));

// 行の中で、名前とバーが残りの幅を取る
const TaskBody = styled(Stack)({ flex: 1 });

// 行のデータで見た目が変わる：状態はpropsとvariants、連続した値はCSS変数
const ProgressChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'late' })<{ late: boolean }>(({ theme }) => ({
  backgroundColor: (theme.vars ?? theme).palette.success.light,
  variants: [{ props: { late: true }, style: { backgroundColor: (theme.vars ?? theme).palette.error.light } }],
}));
const Bar = styled('div')(({ theme }) => ({
  width: 'var(--progress)',
  height: theme.spacing(0.75),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.primary.main,
}));

// 色・余白の値：テーマの値（'#333'ではなく、テーマのtext.secondary）
const DueDate = styled(Typography)(({ theme }) => ({
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 入れ子のテーマの地の色と文字の色で描く面
const Surface = styled('div')(({ theme }) => ({
  width: '100%',
  padding: theme.spacing(2),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

export default function ThreePlaces() {
  return (
    <ThemeProvider theme={theme}>
      <Surface>
        {/* 1か所だけの調整：sxのまま（見出しの下だけ余白を広げる）。文字の大きさはvariant */}
        <Typography variant="h6" component="h2" sx={{ mb: 2 }}>
          Tasks
        </Typography>
        <List disablePadding>
          {tasks.map((task) => (
            <TaskRow key={task.id}>
              <ProgressChip label={`${task.progress}%`} late={task.progress < 20} />
              <TaskBody spacing={0.5}>
                <Typography variant="body2">{task.name}</Typography>
                <Bar style={{ '--progress': `${task.progress}%` } as CSSProperties} />
              </TaskBody>
              <DueDate variant="caption">Due Fri</DueDate>
            </TaskRow>
          ))}
        </List>
      </Surface>
    </ThemeProvider>
  );
}
```
:::

## MUI公式のページ

- [How to customize](https://mui.com/material-ui/customization/how-to-customize/)
- [The sx prop](https://mui.com/system/getting-started/the-sx-prop/)
- [styled()](https://mui.com/system/styled/)
- [Themed components](https://mui.com/material-ui/customization/theme-components/)
