---
title: "文字の大きさはsxで上書きせず、Typographyのvariantで指定する"
---

sxのtypography指定はvariantに移し、元の要素（pなど）はcomponentで保ちます。

## 何が問題か

`<Typography sx={{ typography: 'h6' }}>`は、Typographyの既定の設定（本文の`body1`）を、sxで`h6`の設定に上書きしています。同じことは`variant="h6"`で書けます。上書きの形にすると、あとから読む人には「本文なのか見出しなのか」がコードから読み取れません。

`sx={{ fontSize: 14 }}`や`fontSize: '13px'`のように大きさを直接書く場合も同じです。テーマの文字の大きさの段階（`h1`〜`h6`、`body1`、`body2`、`caption`など）から外れた大きさが画面ごとに増え、テーマで文字の大きさを変えても追従しません。

## どう直すか

sxの`typography`を`variant`に移します。ただし`variant="h6"`にすると、描かれるHTMLの要素が`<p>`から`<h6>`に変わります。見出しの構造が変わると、スクリーンリーダーでの読まれ方やページの構造が変わるので、mui-migrateは`component="p"`を付けて元の要素を保ちます。

見出しとして扱いたい場合は、`component="p"`を外してください。それは見た目ではなく文書の構造の判断なので、人が決めます。決めるときの目安は次のとおりです。

- その文字の下に、その文字が名前になっている内容のまとまり（一覧、フォーム、カードの並びなど）が続くなら見出しにします。画面の読み上げでは、見出しを順にたどってページの中を移動するためです
- ボタンの中の文字、数値のラベル、注記のように、下にまとまりが続かないものは見出しにしません
- 迷ったときは`component="p"`のまま残します。見た目は同じで、あとから見出しに変えても見た目は変わりません

大きさを直接書いている箇所は、mui-migrateは自動では直しません。`fontSize: '13px'`のように単位付きの文字列で書いたものは直書きの長さとして知らせますが、`fontSize: 14`のような数値は知らせないので、検索して探します。見つけたら、近い段階の`variant`を選んで置き換えます。MUIの既定のテーマでは、`body1`が16px、`body2`が14px、`caption`が12pxです（[Default theme viewer](https://mui.com/material-ui/customization/default-theme/)の`typography`で確かめられます）。どの段階にも近くない大きさが何度も出てくるなら、テーマの`typography`に段階を足すかを決めます。

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、「sx・styled・テーマの使い分け」の章の「使い分けの表」にあります。

## アンチパターン

```tsx
<Typography sx={{ typography: 'h6', mb: 2 }}>タスク一覧</Typography>

// 大きさを直接書いている
<Typography sx={{ fontSize: 14 }}>最終更新：3分前</Typography>
```

## 正解例

```tsx
// 見た目はh6、要素は元のpのまま
<Typography variant="h6" component="p" sx={{ mb: 2 }}>
  タスク一覧
</Typography>

// fontSize: 14の直書きは、14pxの段階であるbody2にする
<Typography variant="body2">最終更新：3分前</Typography>
```

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><span class="x2">createTheme()</span><div class="x3"><div><span class="x4">Anti-pattern: sx</span><p class="x5">Tasks</p><p class="x6">Updated 3 minutes ago</p></div><div><span class="x7">Correct: variant</span><p class="x8">Tasks</p><p class="x9">Updated 3 minutes ago</p></div></div></div><div class="x1"><span class="x2">h6: '1.1rem', body2: '0.8125rem' (13px)</span><div class="x3"><div><span class="x4">Anti-pattern: sx</span><p class="xa">Tasks</p><p class="x6">Updated 3 minutes ago</p></div><div><span class="x7">Correct: variant</span><p class="xb">Tasks</p><p class="xc">Updated 3 minutes ago</p></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;width:100%}.x1{padding:16px;border:1px solid;border-color:rgba(0,0,0,0.12);border-radius:4px;background-color:#fff;color:rgba(0,0,0,0.87)}.x2,.x4,.x7,.x5,.x6,.xa,.x9,.x8,.xb,.xc{margin:0}.x2,.x4,.x7,.x5,.x6,.xa,.x9,.x8{font-family:"Roboto","Helvetica","Arial",sans-serif}.x2,.x4,.x7,.x5,.x6,.xa,.x9{font-weight:400}.x2,.x4,.x7{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.x2{display:block;margin-bottom:12px;font-family:monospace;color:rgba(0,0,0,0.6)}.x4{color:#d32f2f;display:block;margin-bottom:8px;font-family:monospace}.x7{color:#2e7d32;display:block;margin-bottom:8px;font-family:monospace}.x5,.x6,.xa{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x5{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;margin-bottom:16px}.x6{font-size:14px}.xa{font-size:1.1rem;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;line-height:1.6;letter-spacing:0.0075em;margin-bottom:16px}.x9{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x8{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;margin-bottom:16px}.xb{font-size:1.1rem;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;line-height:1.6;letter-spacing:0.0075em;margin-bottom:16px}.xc{font-size:0.8125rem;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;line-height:1.43;letter-spacing:0.01071em}.x3{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}</style>
```

:::details FollowTheme.tsx（コード、95行）
```tsx:FollowTheme.tsx
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';

// 既定のテーマと、テーマで文字の大きさを変えたもの（h6とbody2を小さくした）
const THEMES = [
  { label: 'createTheme()', theme: createTheme() },
  { label: "h6: '1.1rem', body2: '0.8125rem' (13px)", theme: createTheme({ typography: { h6: { fontSize: '1.1rem' }, body2: { fontSize: '0.8125rem' } } }) },
];

// 1つのテーマで描く面。入れ子のテーマの地の色と文字の色で描く
const ThemeCard = styled('div')(({ theme }) => ({
  padding: theme.spacing(2),
  border: '1px solid',
  borderColor: (theme.vars ?? theme).palette.divider,
  borderRadius: theme.shape.borderRadius,
  backgroundColor: (theme.vars ?? theme).palette.background.default,
  color: (theme.vars ?? theme).palette.text.primary,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1.5),
  fontFamily: 'monospace',
  color: (theme.vars ?? theme).palette.text.secondary,
}));

// 2つの書き方を左右に並べる
const Columns = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 書き方の名前。色はTypographyのcolorで渡す
const PatternLabel = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
}));

// 直す前の書き方
function Before() {
  return (
    <>
      <Typography sx={{ typography: 'h6', mb: 2 }}>Tasks</Typography>
      {/* 大きさを直接書いている */}
      <Typography sx={{ fontSize: 14 }}>Updated 3 minutes ago</Typography>
    </>
  );
}

// 正解例の書き方
function After() {
  return (
    <>
      {/* 見た目はh6、要素は元のpのまま */}
      <Typography variant="h6" component="p" sx={{ mb: 2 }}>
        Tasks
      </Typography>
      {/* fontSize: 14の直書きは、14pxの段階であるbody2にする */}
      <Typography variant="body2">Updated 3 minutes ago</Typography>
    </>
  );
}

// 行がテーマ、列が書き方。テーマで大きさを変えたとき、直書きのfontSize: 14だけが14pxのまま残る
export default function FollowTheme() {
  return (
    <Stack spacing={2} sx={{ width: '100%' }}>
      {THEMES.map(({ label, theme }) => (
        <ThemeProvider key={label} theme={theme}>
          <ThemeCard>
            <Caption variant="caption">{label}</Caption>
            <Columns>
              <div>
                <PatternLabel variant="caption" color="error">
                  Anti-pattern: sx
                </PatternLabel>
                <Before />
              </div>
              <div>
                <PatternLabel variant="caption" color="success">
                  Correct: variant
                </PatternLabel>
                <After />
              </div>
            </Columns>
          </ThemeCard>
        </ThemeProvider>
      ))}
    </Stack>
  );
}
```
:::

## 確かめ方

`npm run compare`（手順は「sx・styled・テーマの使い分け」の章の「見た目が変わっていないか確かめる」）で見た目が同じであることを確かめます。要素が`<p>`のままであることは、ブラウザの開発者ツールで確かめられます。

## MUI公式のページ

- [Typography: Changing the semantic element](https://mui.com/material-ui/react-typography/#changing-the-semantic-element)
- [Typography](https://mui.com/material-ui/react-typography/)
