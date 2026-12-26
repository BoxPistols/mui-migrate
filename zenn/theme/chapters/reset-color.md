---
title: "MUIリセット：上のバーとChipの色を落ち着かせる"
---

この章では、上のバー（AppBar）の塗りと、色の付いたChipの濃さを、テーマで弱める方法を説明します。読み終えると、画面の中身と操作のボタンが先に目に入る配色を、`createTheme()`の設定で書けるようになります。値はMaterial UI v9.6.0のものです。

この章の設定は、道具`mui-migrate modernize`の`color`のレシピと同じ値です。

## 得るものと失うもの

得るものは次のとおりです。

- 画面でいちばん濃い面が、上のバーではなく、押してほしい`contained`のButtonになる
- Chipが何行も並ぶ表で、状態の色を残したまま、行の文字のほうが読みやすくなる
- Chipの文字と地のコントラスト比が、MUIの既定の6色のどれでも4.5:1以上になる

失うものは次のとおりです。

- 上のバーのブランドの色。バーの色が製品の目印になっている画面では、このレシピのバーの部分を外す
- Chipの色の強さ。期限切れのように、離れて見ても気づいてほしい状態には弱い。その状態だけAlertや文字で補う
- 塗りのあるバーを前提にした中身。白いロゴや、白を直接書いた文字は、白い地の上で見えなくなる

部品の大きさは変わりません。

## 既定の色

| 部品 | ライト | ダーク |
| --- | --- | --- |
| AppBar（`color="primary"`、既定） | 地は`palette.primary.main`、文字は`palette.primary.contrastText` | 地は`background.paper`（影の段に応じた薄い白が重なる）、文字は白。`enableColorOnDark`を付けると`primary.main` |
| Chip（`variant="filled"`、`color="primary"`など） | 地は`palette[color].main`、文字は`palette[color].contrastText` | 同じ |
| Chip（`color="default"`、既定） | 地は`palette.action.selected`、文字は`palette.text.primary` | 同じ |

AppBarには、塗りの無い見た目を選ぶ`color`の値が用意されています。`color="default"`は薄い灰色の地（ライトで`grey[100]`）、`color="transparent"`は地なしです。Chipの`variant="outlined"`は地なしで、文字と枠が`main`の色になります。

## 設定

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  components: {
    MuiAppBar: {
      defaultProps: { color: 'default' },
      styleOverrides: {
        colorDefault: ({ theme }) => ({
          backgroundColor: (theme.vars || theme).palette.background.paper,
          color: (theme.vars || theme).palette.text.primary,
        }),
      },
    },
    MuiChip: {
      styleOverrides: {
        filled: ({ theme, ownerState: { color } }) => {
          const { palette } = theme.vars || theme;
          const main = color && color !== 'default' ? palette[color]?.main : undefined;
          if (!main) return {};
          const text = `color-mix(in srgb, ${main} 35%, ${palette.text.primary})`;
          const active = { backgroundColor: `color-mix(in srgb, ${main} 20%, ${palette.background.paper})` };
          return {
            backgroundColor: `color-mix(in srgb, ${main} 12%, ${palette.background.paper})`,
            color: text,
            '&.MuiChip-clickable:hover': active,
            '&.Mui-focusVisible': active,
            '& .MuiChip-deleteIcon, & .MuiChip-deleteIcon:hover': { color: text },
          };
        },
      },
    },
  },
});
```

次の見本は、既定のテーマと、この設定を足したテーマです。違いが色だけになるように、どちらのバーも影を外し、下に線を引いています。

{{demo reset-color/BarAndChips}}

### 上のバー

`color`の既定値を`'default'`に変え、その色のスタイルだけを上書きします。地は`background.paper`なので、バーとCardが同じ色になります。境目は、`flat`のレシピが引く下の線で示します。`flat`を入れないときは、既定の影が残って境目になります。このときダークでは、影の段に応じた薄い白がバーに重なるので、Cardより少し明るい色になります。

`defaultProps`で決めているので、画面のコードに`color="primary"`と書いたAppBarは塗りのまま残ります。1つの画面だけブランドの色にしたいときは、この書き方を使えます。ダークでも塗るなら、`enableColorOnDark`も付けます。

### Chip

色を別に決め直さず、パレットの`main`を地と文字の色に混ぜて作ります。`palette`を変えれば、Chipの色も一緒に変わります。

- 地は、`background.paper`に`main`を12%混ぜる。ポインターを乗せたときとフォーカスしたときは20%
- 文字は、`text.primary`に`main`を35%混ぜる。`main`の割合を増やすと色は鮮やかになり、コントラスト比は下がる

`color-mix()`は、CSSで2つの色を混ぜる関数です。CSSテーマ変数（`var(--mui-palette-…)`）もそのまま渡せるので、`cssVariables`の有無にかかわらず同じ書き方で動きます。`color-mix()`に対応していないブラウザーは、この宣言を読み飛ばすので、MUIの既定の濃い地と文字のまま表示されます。CSSテーマ変数を使うテーマでは、変数を入れた後で宣言が無効になるため、地が透明になり、文字はまわりと同じ色になります。

`filled`のスロットに書いているのは、`corners`のレシピが`root`のスロットに角の丸みを関数で書いているためです。`createTheme()`で重ねるとき、同じスロットの関数は後のもので丸ごと置き換わります。スロットを分ければ、両方が効きます。

## コントラスト比

MUIの既定の6色で、Chipの文字と地のコントラスト比を、Chromiumで描いた色から計算しました。

| `color` | ライト：既定 | ライト：この設定 | ダーク：既定 | ダーク：この設定 |
| --- | --- | --- | --- | --- |
| `primary` | 4.6 | 9.5 | 10.0 | 12.3 |
| `secondary` | 6.3 | 10.6 | 7.6 | 11.8 |
| `error` | 5.0 | 9.9 | 3.7 | 10.4 |
| `info` | 3.9 | 9.0 | 7.9 | 11.6 |
| `success` | 5.1 | 9.8 | 7.7 | 11.7 |
| `warning` | 3.1 | 8.4 | 9.2 | 12.0 |

文字の割合を50%にすると、明るい黄色のような`main`では、ライトのコントラスト比が4.5:1を下回ります。自分のパレットに明るい色があるときは、割合を変える前に測ってください。

## 確かめること

- 上のバーの中に、白いロゴ、`color: 'white'`、`common.white`が残っていないか。残っていると、ライトで見えなくなる
- 画面のコードで`<AppBar color="primary">`や`enableColorOnDark`を書いた画面が、ほかの画面と違って見えないか
- `.MuiAppBar-colorPrimary`や`.MuiChip-colorPrimary`を狙ったCSSが無いか。AppBarのほうは`color`が変わるので当たらなくなる
- 状態を色だけで伝えていないか。Chipの文字で状態が分かるようにする
