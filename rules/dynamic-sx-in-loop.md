---
id: dynamic-sx-in-loop
title: ループの変数で変わる見た目は、propsかCSS変数で渡す
summary: sxがループの変数（行のデータ）を参照しているときは、自動では変換せず、props・variants・CSS変数のどれで渡すかを人が決めます。
refs:
  - The sx prop: Dynamic values | https://mui.com/system/getting-started/the-sx-prop/#dynamic-values
  - How to customize: Dynamic overrides | https://mui.com/material-ui/customization/how-to-customize/#dynamic-overrides
  - Themed components: Variants | https://mui.com/material-ui/customization/theme-components/#variants
---

## 何が問題か

`sx={{ bgcolor: t.progress < 20 ? 'error.light' : 'success.light' }}`のように、sxの中で行のデータ（ループの変数`t`）を参照していると、styledの部品の外にある値に頼ることになります。styledの部品は、ファイルの一番外側で1回だけ定義するので、ループの変数は見えません。

このため、mui-migrateはこの書き方を自動では変換せず、「変換しないで残す箇所」として知らせます。

## どう直すか

値の種類で、渡し方を選びます。

- 状態が数種類に決まるもの（進み具合が「遅れ」「順調」など）は、propsで状態を渡し、styledの`variants`で見た目を切り替えます。状態に名前が付くので、条件がJSXから消えます
- 幅や割合のように連続した値は、CSS変数で渡します。MUIの公式ドキュメントは、値ごとにスタイルを作らないこの方法を勧めています（"This approach avoids inserting unnecessary style tags into the DOM"）
- 1か所だけで、行数も少ないなら、sxのまま残しても構いません。速さの差は小さく（Q&Aの「styledにすると速くなりますか」を参照）、無理に部品にすると読みにくくなります

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、[はじめに](start.md)の「使い分けの表」にあります。

## アンチパターン

```tsx
{tasks.map((t) => (
  <Chip label={`${t.progress}%`} sx={{ bgcolor: t.progress < 20 ? 'error.light' : 'success.light' }} />
))}
```

## 正解例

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

## 確かめ方

状態ごとの見た目が変わっていないことを、`nr compare`か画面で確かめます。境目の値（この例では19と20）を含むデータで見るのが確実です。
