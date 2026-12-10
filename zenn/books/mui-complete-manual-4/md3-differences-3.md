---
title: "Material Design 3とMUI：違いと、寄せるときに起きること（3/3）あとで戻しやすい書き方"
---

## あとで戻しやすい書き方

MUIが将来MD3に対応したときや、MD2の見た目に戻すときに、外す範囲を小さくするための書き方です。

- MD3の値は、テーマを作るファイル1か所にまとめる。部品の`sx`に`#6750a4`や`borderRadius: 9999`を直接書かない。画面のコードはテーマのキー（`'primary.main'`、`'secondary.container'`など）だけを書く
- 色は、MD3の役割の名前を持つ1つのオブジェクトに置き、そこから`palette`を作る。役割と値の対応が1か所で読める

```ts
import { createTheme } from '@mui/material/styles';

// MD3 の色の役割（基準の配色、ライト）。値を替えるときはここだけを直す
const md3 = {
  primary: '#6750a4',
  onPrimary: '#ffffff',
  secondary: '#625b71',
  onSecondary: '#ffffff',
  error: '#b3261e',
  onError: '#ffffff',
  surface: '#fef7ff',
  surfaceContainer: '#f3edf7',
  onSurface: '#1d1b20',
  onSurfaceVariant: '#49454f',
  outlineVariant: '#cac4d0',
} as const;

export const theme = createTheme({
  palette: {
    primary: { main: md3.primary, contrastText: md3.onPrimary },
    secondary: { main: md3.secondary, contrastText: md3.onSecondary },
    error: { main: md3.error, contrastText: md3.onError },
    background: { default: md3.surface, paper: md3.surfaceContainer },
    text: { primary: md3.onSurface, secondary: md3.onSurfaceVariant },
    divider: md3.outlineVariant,
  },
});
```

- 部品の`variant`を足す（tonalのButtonなど）ときは、名前をMD3の名前にそろえる。MUIが同じ名前を用意したときに、テーマの上書きを消すだけで済む見込みがある（MUIがどんな名前を使うかは公表されていない）
- `shape.borderRadius`と`shadows`の配列は変えず、部品ごとの`styleOverrides`で書く。既定の値を変えると、`sx`の数で書いた角や影もすべて変わり、戻すときにどこが変わったかを探すことになる
- 型を足す宣言（`declare module`）は、テーマのファイルの隣の1つのファイルにまとめる

`tonal`の`variant`を足す例です。

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/Button' {
  interface ButtonPropsVariantOverrides {
    tonal: true;
  }
}

export const tonalTheme = createTheme({
  components: {
    MuiButton: {
      variants: [
        {
          props: { variant: 'tonal' },
          style: {
            backgroundColor: '#e8def8',
            color: '#1d192b',
            // secondary container に on secondary container を8%重ねた色
            '&:hover': { backgroundColor: '#d8cee8' },
          },
        },
      ],
    },
  },
});
```

`variant="tonal"`のButtonは、`contained`、`outlined`、`text`のどのスタイルも受けません。v9.6.0のButtonの`variant`ごとのスタイルは`props: { variant: 'contained' }`のように名前で分かれているので、`tonal`のButtonには、上の`style`に書いたものと、すべての`variant`に共通の`root`のスタイル（余白、角、文字）だけが当たります。
