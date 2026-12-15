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
| テーマや部品の指定に勝ちたい | テーマの`styleOverrides`か`variants`を直す。`!important`とクラスの重ね書きは使わない | テーマが決めたChipの角の丸みを、一部の画面で変える | 「テーマを強さで打ち消さず、テーマの側を直す」の章 |
| 文字の大きさ | Typographyの`variant`属性 | 見出しの大きさ | 「文字の大きさはsxで上書きせず、Typographyのvariantで指定する」の章 |
| 色・余白の値 | テーマの値（色の名前、間隔の数） | `'#333'`ではなく`'text.primary'` | 「直書きの色はテーマの色にする」の章、「余白は'16px'でなく、テーマの間隔の倍数で書く」の章 |
| ダークのときだけ変える | `theme.applyStyles('dark', ...)` | ダークで背景を暗くする | 「ダークの見た目はpalette.modeの分岐でなく、theme.applyStylesで書く」の章 |
| アイコン | Material Iconsをパスから読み込み、無いものだけ`createSvgIcon` | 削除のボタンのアイコン、一覧に無い独自のアイコン | 「アイコンはMaterial Iconsから選び、無いものだけcreateSvgIconで作る」の章 |

迷ったときの既定の手は次のとおりです。

- 1つのファイルの中で2回以上同じ見た目が出てきたら`styled`、2つ以上の画面で出てきたらテーマ、を目安にします
- どちらとも言えないときは`sx`のまま残します。`sx`から`styled`やテーマへは後から移せますが、早く部品にしすぎると、使われない名前が増えます

![見本「ChooseByCount」の画面](/images/mui-complete-manual/book/rule-start/ChooseByCount.png =700x)

:::details ChooseByCount.tsx（コード、109行）
```tsx:ChooseByCount.tsx
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 「使い分けの表」と「迷ったときの既定の手」を1枚にした図。
// 横の軸は同じ見た目が使われる回数（1か所 → 1つのファイルで2回以上 → 2つ以上の画面）。
// 行のデータで見た目が変わるときの書き方は、件数ぶん並ぶ要素の下に分けて置く
type Column = { count: string; place: string; how: string; example: string; varies?: { how: string; example: string } };

const columns: Column[] = [
  { count: '1か所', place: 'その要素だけ', how: 'sxのまま', example: '見出しの下だけ余白を広げる' },
  {
    count: '1つのファイルで2回以上',
    place: '.map()で件数ぶん並ぶ要素など',
    how: 'styledで名前を付けた部品',
    example: 'タスク一覧の各行',
    varies: { how: '状態はpropsとvariants、連続した値はCSS変数', example: '進み具合で色が変わるChip、割合で幅が変わるバー' },
  },
  { count: '2つ以上の画面', place: 'アプリ全体', how: 'テーマのstyleOverridesかvariants', example: 'どの画面でも同じ角の丸さのChip' },
];

const Frame = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gap: theme.spacing(1.5),
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 回数の軸。左から右へ、使う回数が増える
const Axis = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  color: (theme.vars ?? theme).palette.text.secondary,
  fontSize: 13,
  '&::after': {
    content: '""',
    flex: 1,
    height: 1,
    backgroundColor: (theme.vars ?? theme).palette.divider,
  },
}));

const Columns = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
  gap: theme.spacing(1.5),
}));

const Card = styled('div')(({ theme }) => ({
  display: 'grid',
  alignContent: 'start',
  gap: theme.spacing(1),
  padding: theme.spacing(1.5),
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  borderRadius: theme.shape.borderRadius,
}));

const Count = styled(Chip)({ justifySelf: 'start', fontWeight: 600 });

const Place = styled(Typography)(({ theme }) => ({
  color: (theme.vars ?? theme).palette.text.secondary,
}));

const How = styled(Typography)({ fontWeight: 600 });

const Example = styled(Typography)(({ theme }) => ({
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 行のデータで見た目が変わるとき。親のカードの中で、面の色を変えて分ける
const Varies = styled('div')(({ theme }) => ({
  display: 'grid',
  gap: theme.spacing(0.5),
  padding: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.action.hover,
}));

const Note = styled(Typography)(({ theme }) => ({
  color: (theme.vars ?? theme).palette.text.secondary,
}));

export default function ChooseByCount() {
  return (
    <Frame>
      <Axis>同じ見た目が使われる回数</Axis>
      <Columns>
        {columns.map((column) => (
          <Card key={column.count}>
            <Count label={column.count} size="small" color="primary" variant="outlined" />
            <Place variant="caption">{column.place}</Place>
            <How variant="body2">{column.how}</How>
            <Example variant="caption">例：{column.example}</Example>
            {column.varies && (
              <Varies>
                <Place variant="caption">行のデータで見た目が変わるとき</Place>
                <How variant="body2">{column.varies.how}</How>
                <Example variant="caption">例：{column.varies.example}</Example>
              </Varies>
            )}
          </Card>
        ))}
      </Columns>
      <Note variant="caption">どちらとも言えないときはsxのまま残します。sxからstyledやテーマへは後から移せます。</Note>
    </Frame>
  );
}
```
:::

![見本「ThreePlaces」の画面](/images/mui-complete-manual/book/rule-start/ThreePlaces.png =700x)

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
