---
title: "ループの変数で変わる見た目は、propsかCSS変数で渡す"
---

sxがループの変数（行のデータ）を参照しているときは、既定では変換せず、props・variants・CSS変数のどれで渡すかを人が決めます。`--props`を付けると、形の決まったものを自動で移します。

## 何が問題か

`sx={{ bgcolor: t.progress < 20 ? 'error.light' : 'success.light' }}`のように、sxの中で行のデータ（ループの変数`t`）を参照していると、styledの部品の外にある値に頼ることになります。styledの部品は、ファイルの一番外側で1回だけ定義するので、ループの変数は見えません。

このため、mui-migrateは既定ではこの書き方を変換せず、「変換しないで残す箇所」として知らせます。`mui-migrate convert`に`--props`を付けると、下の「どう直すか」のうち形の決まったものを自動で移します。

## どう直すか

値の種類で、渡し方を選びます。

- 状態が数種類に決まるもの（進み具合が「遅れ」「順調」など）は、propsで状態を渡し、styledの`variants`で見た目を切り替えます。状態に名前が付くので、条件がJSXから消えます
- 幅や割合のように連続した値は、CSS変数で渡します。MUIの公式ドキュメントは、値ごとにスタイルを作らないこの方法を勧めています（"This approach avoids inserting unnecessary style tags into the DOM"、和訳：この方法は、不要なstyleタグをDOMに足さずに済む）
- 1か所だけで、行数も少ないなら、sxのまま残しても構いません。速さの差は小さく（Q&Aの「styledにすると速くなりますか」を参照）、無理に部品にすると読みにくくなります。行数の目安は、画面に一度に出る行が100行程度までです。mui-migrateの測定では、100行の再描画でsxとstyledの差は1ms未満でした

`--props`（設定の`dynamicProps: true`でも同じ）を付けると、次の2つを自動で移します。どちらも、値をsxと同じ解釈で直してから移すので、見た目は変わりません。

- 条件で切り替わる値（三項演算子と、配列の中の`条件 && { ... }`）は、真偽値のpropsと`variants`に移します。propsの名前は条件から決めます（`task.done`は`done`、`task.status === 'late'`は`late`、`t.progress < 20`は`progressBelow20`）。機械的に決めた名前なので、役目に合う名前に直してください
- 文字列だと分かる値（幅を`${t.progress}%`の形のテンプレート文字列で書いたものなど）は、`style`で渡すCSS変数に移します

次のものは`--props`を付けても移さず、理由を知らせます。

- 数値かもしれない値（`mt: task.depth`や`color: task.color`）。sxは余白の数値やパレットの色名をテーマで解釈しますが、解釈した結果をCSS変数にはできません
- 条件の中にさらに条件がある値と、画面の幅ごとの値の中の条件
- `style`が既にある要素と、TypeScriptで`component`を指定している要素

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、「sx・styled・テーマの使い分け」の章の「使い分けの表」にあります。

## アンチパターン

```tsx
{tasks.map((t) => (
  <Chip label={`${t.progress}%`} sx={{ bgcolor: t.progress < 20 ? 'error.light' : 'success.light' }} />
))}
```

## 正解例

正解例に出てくる書き方は次のとおりです。

- `theme.vars.palette.…`：CSS変数のテーマで色を参照する書き方です。ライトとダークの切り替えに追従します（Q&Aの「theme.varsとtheme.paletteは、どちらを使いますか」を参照）
- `shouldForwardProp`：`late`のように見た目のためだけに足したpropsを、元の部品（Chip）やHTMLに渡さないための指定です。渡すと、真偽値でない属性に`true`が渡されたという警告をReactが出します
- `variants`：propsの値ごとに見た目を切り替える設定です。条件に合ったときだけ`style`が重なります
- `as React.CSSProperties`：TypeScriptの`style`の型は`--progress`のような自分で決めたCSS変数の名前を知らないので、型を合わせるために付けます

```tsx
// 状態に名前を付け、見た目は variants で切り替える
const ProgressChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'late' })<{ late: boolean }>(({ theme }) => ({
  backgroundColor: theme.vars.palette.success.light,
  variants: [{ props: { late: true }, style: { backgroundColor: theme.vars.palette.error.light } }],
}));

{tasks.map((t) => (
  <ProgressChip key={t.id} label={`${t.progress}%`} late={t.progress < 20} />
))}
```

連続した値はCSS変数で渡します。

```tsx
const Bar = styled('div')({ width: 'var(--progress)' });

<Bar style={{ '--progress': `${t.progress}%` } as React.CSSProperties} />
```

![見本「ProgressChips」の画面](/images/mui-complete-manual/book/rule-dynamic-sx-in-loop/ProgressChips.png =700x)

:::details ProgressChips.tsx（コード、78行）
```tsx:ProgressChips.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import type { CSSProperties } from 'react';

// 境目の19と20を含むデータ
const tasks = [
  { id: '1', name: 'Fix the login bug', progress: 10 },
  { id: '2', name: 'Write the release notes', progress: 19 },
  { id: '3', name: 'Update the guide', progress: 20 },
  { id: '4', name: 'Review the pull request', progress: 80 },
];

// 状態に名前を付け、見た目は variants で切り替える
const ProgressChip = styled(Chip, { shouldForwardProp: (prop) => prop !== 'late' })<{ late: boolean }>(({ theme }) => ({
  backgroundColor: theme.vars.palette.success.light,
  variants: [{ props: { late: true }, style: { backgroundColor: theme.vars.palette.error.light } }],
}));

// 連続した値はCSS変数で渡す
const Bar = styled('div')(({ theme }) => ({
  width: 'var(--progress)',
  height: theme.spacing(1),
  borderRadius: theme.shape.borderRadius,
  backgroundColor: theme.vars.palette.primary.main,
}));

// Chipとタスクの名前を横に並べた1行
const TaskLine = styled(Stack)({ alignItems: 'center' });

// 列がこの幅を下回ると、次の列は下の段に回る
const COLUMN_MIN_WIDTH = 260;

// 2つの渡し方を並べる
const Columns = styled(Stack)({ width: '100%', flexWrap: 'wrap' });

// 1つの渡し方を囲む枠
const Column = styled(Stack)(({ theme }) => ({
  flex: `1 1 ${COLUMN_MIN_WIDTH}px`,
  padding: theme.spacing(2),
  border: '1px solid',
  borderColor: theme.vars.palette.divider,
  borderRadius: theme.shape.borderRadius,
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

export default function ProgressChips() {
  return (
    <Columns direction="row" spacing={2} useFlexGap>
      <Column spacing={1.5}>
        <Caption variant="caption">props + variants</Caption>
        {tasks.map((t) => (
          <TaskLine key={t.id} direction="row" spacing={1}>
            <ProgressChip label={`${t.progress}%`} late={t.progress < 20} />
            <Typography variant="body2">{t.name}</Typography>
          </TaskLine>
        ))}
      </Column>
      <Column spacing={1.5}>
        <Caption variant="caption">CSS variable --progress</Caption>
        {tasks.map((t) => (
          <div key={t.id}>
            <Typography variant="body2">{t.name}</Typography>
            <Bar style={{ '--progress': `${t.progress}%` } as CSSProperties} />
          </div>
        ))}
      </Column>
    </Columns>
  );
}
```
:::

## 確かめ方

状態ごとの見た目が変わっていないことを、`npm run compare`（手順は「sx・styled・テーマの使い分け」の章の「見た目が変わっていないか確かめる」）か画面で確かめます。境目の値（この例では19と20）を含むデータで見るのが確実です。

## MUI公式のページ

- [The sx prop: Dynamic values](https://mui.com/system/getting-started/the-sx-prop/#dynamic-values)
- [How to customize: Dynamic overrides](https://mui.com/material-ui/customization/how-to-customize/#dynamic-overrides)
- [Themed components: Variants](https://mui.com/material-ui/customization/theme-components/#variants)
