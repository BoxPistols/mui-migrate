---
title: "余白は'16px'でなく、テーマの間隔の倍数で書く"
---

sxの余白は数値で書くとtheme.spacingの倍数（既定は8px）になり、画面全体の間隔がそろいます。

## 何が問題か

`p: '13px'`や`mt: '20px'`のように余白を文字列で書くと、画面ごとに少しずつ違う間隔が増えていきます。MUIは余白の単位を8pxに決めていて（"Material UI uses a recommended 8px scaling factor by default."）、数値で書けばその倍数になります。

## どう直すか

sxの余白（`p`、`m`、`gap`など）は数値で書きます。数値は8倍されるので、`p: 2`は16px、`mt: 1.5`は12pxです（16pxのつもりで`p: 16`と書くと128pxになります）。4px刻みに当たらない値（13pxなど）は、前後の4px刻みの値（`1.5`＝12pxか`2`＝16px）のどちらにするかを人が決めます。迷ったら、同じ画面の周りの余白とそろうほうを選びます。見た目がわずかに変わるので、mui-migrateは自動では直しません。

styledでは`theme.spacing(2)`と書きます。

4px刻みに当たる値（`'16px'`など）は、プロジェクトの設定（`.claude/mui-migrate/config.json`の`tokens.spacingUnit`）に`theme.spacing(1)`のpx（MUIの既定は8）を書いておくと、CLIの`convert`とESLintの`--fix`が数値に置き換えます（`'16px'`は`2`）。mui-migrateはテーマを読まないので、書かれていなければ置き換えません。

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、「sx・styled・テーマの使い分け」の章の「使い分けの表」にあります。

## アンチパターン

```tsx
<Box sx={{ p: '16px', mt: '13px' }} />
```

## 正解例

```tsx
<Box sx={{ p: 2, mt: 1.5 }} />
```

![見本「SpacingMultiples」の画面](/images/mui-complete-manual/book/rule-raw-length-spacing/SpacingMultiples.png =700x)

:::details SpacingMultiples.tsx（コード、73行）
```tsx:SpacingMultiples.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

// 2つの書き方を左右に並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

// 上の余白（mt）が見えるよう、外側に付ける枠
const Frame = styled('div')(({ theme }) => ({
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
  overflow: 'hidden',
}));

// 余白（p）の範囲が見えるよう、色を付けた箱。pとmtは見本ごとにsxで渡す
const SpacingBox = styled('div')(({ theme }) => ({
  backgroundColor: theme.vars.palette.primary.light,
}));

// 余白の内側にある中身
const Content = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 1),
  backgroundColor: theme.vars.palette.background.paper,
  color: theme.vars.palette.text.primary,
}));

function TaskName() {
  return (
    <Content>
      <Typography variant="body2">Review the pull request</Typography>
    </Content>
  );
}

// 色の付いた部分がp、枠の上端との隙間がmt。p: '16px'とp: 2は同じ16px、mt: '13px'は丸めてmt: 1.5（12px）にしたので1px狭い
export default function SpacingMultiples() {
  return (
    <Columns>
      <Stack>
        <Caption variant="caption">{"Anti-pattern: p: '16px', mt: '13px'"}</Caption>
        <Frame>
          {/* 直す前の書き方。長さをpxの文字で直接書いている */}
          <SpacingBox sx={{ p: '16px', mt: '13px' }}>
            <TaskName />
          </SpacingBox>
        </Frame>
      </Stack>
      <Stack>
        <Caption variant="caption">Correct: p: 2, mt: 1.5</Caption>
        <Frame>
          {/* 正解例の書き方。テーマの間隔（既定は8px）の倍数で書く */}
          <SpacingBox sx={{ p: 2, mt: 1.5 }}>
            <TaskName />
          </SpacingBox>
        </Frame>
      </Stack>
    </Columns>
  );
}
```
:::

## 確かめ方

8の倍数に当たる値（16px → 2）は見た目が変わりません。当たらない値を丸めたときは、画面で間隔を見て確かめます。

## MUI公式のページ

- [Spacing](https://mui.com/material-ui/customization/spacing/)
- [The sx prop: Spacing](https://mui.com/system/getting-started/the-sx-prop/#spacing)
