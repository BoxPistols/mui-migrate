---
title: "何度も出てくる見た目は、テーマのvariantsにまとめる"
---

同じsxやstyledが画面をまたいで何度も出てくるなら、部品を増やすより、テーマのcomponentsにまとめます。

## 何が問題か

`<Chip sx={{ borderRadius: 1, fontWeight: 600 }} />`が10の画面にあると、見た目を変えるときに10か所を探して直すことになります。直し漏れがあると、同じ部品なのに画面ごとに見た目が違う、という状態が残ります。

これをstyledの部品（`MyChip`）にしても、使う側が`Chip`と`MyChip`のどちらを使うべきかを覚える必要が出てきます。

## どう直すか

- すべてのChipに当てたい見た目は、テーマの`components.MuiChip.styleOverrides`に書きます。使う側は普通に`<Chip>`と書くだけになります
- 一部のChipだけに当てたい見た目は、テーマの`components.MuiChip.variants`に名前を付けて登録し、`<Chip variant="status">`のように選びます

`styleOverrides`は、sxを書いていなかったChipも含め、プロジェクトのすべてのChipの見た目を変えます。直したい箇所以外のChipも変わることを前提に、影響する画面を確かめてください。

この直しはプロジェクト全体の見た目に関わるので、mui-migrateは自動では行いません。auditの結果で、同じ値の組み合わせが何度も出てくる箇所を見つけ、人が判断してください。目安は、2つ以上の画面で同じ組み合わせが出てくることです。1つの画面の中だけで繰り返しているならstyledの部品にします。

ほかの書き方（sx・styled・テーマ・props/CSS変数）とどう使い分けるかは、「sx・styled・テーマの使い分け」の章の「使い分けの表」にあります。

## アンチパターン

```tsx
// 画面Aと画面Bで同じ指定をくり返している
<Chip label="完了" sx={{ borderRadius: 1, fontWeight: 600 }} />
<Chip label="保留" sx={{ borderRadius: 1, fontWeight: 600 }} />
```

## 正解例

```tsx
// theme.ts
const theme = createTheme({
  components: {
    MuiChip: {
      // sxのborderRadius: 1はtheme.shape.borderRadius（既定は4px）の1倍。テーマではpxの数値で書くので4になる
      styleOverrides: { root: { borderRadius: 4, fontWeight: 600 } },
    },
  },
});

// 使う側は既定の Chip のまま
<Chip label="完了" />
```

一部のChipだけに当てるときは、`variants`に名前を付けて登録します。TypeScriptでは、新しい名前を`variant`に渡せるよう、型の宣言も足します。

```tsx
// theme.ts
declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    status: true;
  }
}

const theme = createTheme({
  components: {
    MuiChip: {
      variants: [{ props: { variant: 'status' }, style: { borderRadius: 4, fontWeight: 600 } }],
    },
  },
});

// 使う側はvariantで選ぶ
<Chip variant="status" label="完了" />
```

![見本「ChipTheme」の画面](/images/mui-complete-manual/book/rule-theme-variants/ChipTheme.png =700x)

:::details ChipTheme.tsx（コード、96行）
```tsx:ChipTheme.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider, createTheme, styled } from '@mui/material/styles';
import type { ReactNode } from 'react';

declare module '@mui/material/Chip' {
  interface ChipPropsVariantOverrides {
    status: true;
  }
}

// すべてのChipに当てる
const overridesTheme = createTheme({
  components: {
    MuiChip: {
      // sxのborderRadius: 1はtheme.shape.borderRadius（既定は4px）の1倍。テーマではpxの数値で書くので4になる
      styleOverrides: { root: { borderRadius: 4, fontWeight: 600 } },
    },
  },
});

// variant="status"のChipだけに当てる
const variantsTheme = createTheme({
  components: {
    MuiChip: {
      variants: [{ props: { variant: 'status' }, style: { borderRadius: 4, fontWeight: 600 } }],
    },
  },
});

// 列がこの幅を下回ると、次の列は下の段に回る
const COLUMN_MIN_WIDTH = 200;

// 3つの書き方を並べる
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(${COLUMN_MIN_WIDTH}px, 1fr))`,
  gap: theme.spacing(2),
}));

// 1つの書き方を囲む枠。入れ子のテーマの中でも描くので、色は(theme.vars ?? theme)で読む
const ColumnCard = styled('div')(({ theme }) => ({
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

function Column({ label, children }: { label: string; children: ReactNode }) {
  return (
    <ColumnCard>
      <Caption variant="caption">{label}</Caption>
      <Stack direction="row" spacing={1}>
        {children}
      </Stack>
    </ColumnCard>
  );
}

export default function ChipTheme() {
  return (
    <Columns>
      {/* 直す前の書き方。同じsxをChipごとにくり返している */}
      <Column label="sx on each Chip">
        <Chip label="Done" sx={{ borderRadius: 1, fontWeight: 600 }} />
        <Chip label="On hold" sx={{ borderRadius: 1, fontWeight: 600 }} />
      </Column>
      {/* 正解例の書き方。使う側は既定のChipのまま */}
      <ThemeProvider theme={overridesTheme}>
        <Column label="styleOverrides">
          <Chip label="Done" />
          <Chip label="On hold" />
        </Column>
      </ThemeProvider>
      {/* 一部のChipだけに当てるときは、variantで選ぶ */}
      <ThemeProvider theme={variantsTheme}>
        <Column label='variants: "status"'>
          <Chip variant="status" label="Done" />
          <Chip label="Default" />
        </Column>
      </ThemeProvider>
    </Columns>
  );
}
```
:::

## 確かめ方

テーマを変えたあと、そのコンポーネントを使っているすべての画面を見ます。範囲が広いので、Storybookや画面の比較のテストがあると確かめやすくなります。

## MUI公式のページ

- [How to customize: Global theme overrides](https://mui.com/material-ui/customization/how-to-customize/#3-global-theme-overrides)
- [Themed components: Theme style overrides](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)
- [Themed components: Variants](https://mui.com/material-ui/customization/theme-components/#variants)
