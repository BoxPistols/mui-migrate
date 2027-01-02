---
id: theme-override
title: テーマを強さで打ち消さず、テーマの側を直す
summary: テーマや部品の指定に勝つために!importantを書いたり、クラスを重ねて詳細度を上げたりすると、あとからテーマを変えてもそこだけ効かなくなります。勝たせたい見た目は、テーマのstyleOverridesかvariantsに書きます。
refs:
  - How to customize | https://mui.com/material-ui/customization/how-to-customize/
  - Themed components | https://mui.com/material-ui/customization/theme-components/
  - CSS Layers | https://mui.com/material-ui/customization/css-layers/
---

## 何が問題か

画面の側で、テーマや部品の指定に強さで勝つ書き方が3つあります。

- `!important`：ほかのどの指定よりも優先されます
- クラスの重ね書き：`&&`や`.MuiChip-root.MuiChip-root`のように、同じクラスを2回書いて詳細度を上げます
- ほかの部品の内側のクラスへの指定：`& .MuiOutlinedInput-notchedOutline`のように、包んでいる側から、中の部品の一部を名指しして書き換えます

どれも、書いた時点では意図どおりに見えます。困るのは、あとからテーマを変えたときです。

- テーマでChipの角の丸みや色を変えても、`!important`や重ね書きのある画面だけ前の見た目のまま残ります
- 残った箇所は、テーマのファイルを読んでも見つかりません。画面を1つずつ開いて探すことになります
- 次に書く人は、効かない理由を調べる代わりに、さらに強い指定を重ねがちです。強さの競り合いになります

3つめの、ほかの部品の内側への指定は、公式も案内している書き方です（`sx`の中で`& .MuiSlider-thumb`と書いて、つまみの形を変える）。1か所だけの調整なら問題になりません。同じ指定を2か所以上に書くと、同じ見た目の決まりが画面ごとに散らばり、テーマに書いた指定と食い違います。

打ち消しに当たらない書き方もあります。`&.Mui-selected`や`&.Mui-disabled`のように、部品のクラスと状態のクラスを組み合わせる書き方です。公式は、状態のスタイルは高い詳細度で当てられているので、変えるには詳細度を上げる必要があるとしています。これはMUIが用意している上書きの形で、検査も指摘しません。

## どう直すか

まず、何に勝とうとしているのかを確かめます。ブラウザの開発者ツールで、その要素に当たっている指定と、その出どころを見ます。

相手がテーマのとき（`createTheme`の`components`に書いた`styleOverrides`や`variants`）は、テーマの側を直します。

- 全部の画面で変えたいなら、テーマの`styleOverrides`の値を変える
- 一部の画面だけ別の見た目にしたいなら、テーマの`variants`に、propsで切り替わる見た目として足す。画面の側はpropsを渡すだけにします
- 部品の一部（入力欄の枠線など）を変えたいなら、その部品のスロットの名前で書く（`MuiOutlinedInput`の`styleOverrides.notchedOutline`）

相手が部品の既定のスタイルのときは、強さを上げなくても、ふつうの`sx`か`styled`で勝てます。公式は、`sx`のほうがテーマの指定より詳細度が高いとしています。効かないときは、相手が状態のスタイル（ホバー、無効、選択など）であることが多いので、状態のクラスを組み合わせて書きます（`'&.Mui-disabled': { … }`）。

相手がMUIの外のCSS（Tailwind CSSのユーティリティや、全体に当てているCSS）のときは、読み込みの順番かカスケードレイヤーで決めます。公式は、カスケードレイヤーを使うと`!important`なしでMaterial UIのスタイルを上書きできるとしています。

外のライブラリーが`style`属性に書く値に勝つ必要があるなど、強さを上げるしかない箇所は、理由を書いて残します。同じ行か、直前のコメントだけの行に`mui-migrate-allow: 理由`と書くと、検査はその箇所を指摘しません。理由の無い印は効きません。

mui-migrateでの扱いは次のとおりです。

| 書き方 | 変更した行の検査（フックと`check`） | `audit` |
|---|---|---|
| `!important` | 止める（`theme-override`） | 数と場所を出す |
| クラスの重ね書き | 止める（`theme-override`） | 数と場所を出す |
| ほかの部品の内側のクラスへの指定 | 止めない | 数だけ出す |
| 状態のクラスとの組み合わせ（`&.Mui-disabled`など） | 止めない | 数えない |

`styled`でMUIの部品を包み、既定の見た目や状態を書き換える書き方（`styled(Button)`の中の`&.Mui-disabled`など）も、検査は止めません。1つの画面のための部品なら、そのままで構いません。同じ部品への同じ書き換えが2つ以上のファイルにあるときは、テーマの`styleOverrides`か`variants`へ移す候補です。`mui-migrate similar`が、同じ要素への同じ指定の組を出します。移し方は、[何度も出てくる見た目は、テーマのvariantsにまとめる](theme-variants.md)にあります。

テーマのファイルの中に書いた`!important`も数えます。テーマの中でも、`!important`の前に、セレクタの詳細度をそろえる方法とカスケードレイヤーを試します。自分の部品のクラス（同じファイルで定義したクラスの一覧）への指定は、ほかの部品への指定に数えません。

ほかの書き方との使い分けは、[はじめに](start.md)の「使い分けの表」にあります。

## アンチパターン

```tsx
import Chip from '@mui/material/Chip';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

// テーマが決めた角の丸みを、強さで打ち消している。テーマを変えても、ここだけ変わらない
const StatusChip = styled(Chip)({
  borderRadius: '4px !important',
  '&&': { height: 22 },
});

export default function TaskFilter() {
  return (
    <>
      <StatusChip label="進行中" />
      {/* 枠線の色を、入力欄のたびに外から書き換えている */}
      <TextField
        placeholder="担当者"
        slotProps={{ htmlInput: { 'aria-label': '担当者' } }}
        sx={{ '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' } }}
      />
      <TextField
        placeholder="期限"
        slotProps={{ htmlInput: { 'aria-label': '期限' } }}
        sx={{ '& .MuiOutlinedInput-notchedOutline': { borderColor: 'divider' } }}
      />
    </>
  );
}
```

## 正解例

```tsx
import Chip from '@mui/material/Chip';
import TextField from '@mui/material/TextField';
import { createTheme } from '@mui/material/styles';

// 見た目の決まりはテーマに1回だけ書く。画面の側には強さを上げる指定が残らない
export const theme = createTheme({
  components: {
    MuiChip: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: theme.shape.borderRadius,
          variants: [{ props: { size: 'small' }, style: { height: 22 } }],
        }),
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: ({ theme }) => ({
          borderColor: (theme.vars || theme).palette.divider,
        }),
      },
    },
  },
});

export default function TaskFilter() {
  return (
    <>
      <Chip size="small" label="進行中" />
      <TextField placeholder="担当者" slotProps={{ htmlInput: { 'aria-label': '担当者' } }} />
      <TextField placeholder="期限" slotProps={{ htmlInput: { 'aria-label': '期限' } }} />
    </>
  );
}
```

## 確かめ方

- すでにある箇所の数と場所を見る：`npx mui-migrate audit src`の「テーマを打ち消す書き方」の行と、その下の表
- 変更した行に残っていないこと：`npx mui-migrate check`が`theme-override`を出さない
- 残した箇所に理由があること：`grep -rn "mui-migrate-allow" src`で出る行を読み、理由が今も成り立つかを見る
- テーマが効くこと：テーマの値（角の丸みなど）を一時的に変え、直した画面の見た目が一緒に変わることを見る
- 同じ書き換えが散らばっていないこと：`npx mui-migrate similar src`の組に、同じ部品への同じ指定が残っていない
