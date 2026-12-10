---
title: "テーマのキー：sxの大きさと表示"
---

`unstable_sxConfig`のうち、大きさ（`width`・`height`と、その`min`・`max`）、印刷のときの表示（`displayPrint`）、重なりの順（`zIndex`）のキーを説明します。大きさのキーは0から1までの数を割合に直し、`maxWidth`は`breakpoints.values`の名前を、`zIndex`は`theme.zIndex`の名前を読みます。値はMaterial UI v9.6.0の既定のテーマのものです。表の全体の仕組みは「テーマのキー：unstable_sxConfigの仕組み」の章にあります。

`sx`は1か所だけの調整のための書き方で、`.map()`で並べる要素や何度も使う見た目は、`styled()`で名前を付けた部品かテーマに書きます（「sx・styled・テーマの使い分け」）。この章は、`sx`に書いたキーがどう読み替えられるかを確かめるための資料です。

## キーの一覧

{{keys unstable_sxConfig.width unstable_sxConfig.maxWidth unstable_sxConfig.minWidth unstable_sxConfig.height unstable_sxConfig.maxHeight unstable_sxConfig.minHeight unstable_sxConfig.displayPrint unstable_sxConfig.zIndex}}

## 大きさの読み替えの決まり

`maxWidth`以外の大きさのキーは、`transform`に`@mui/system`の`sizingTransform`を持ちます。`themeKey`は持たないので、テーマの値は読みません。`sizingTransform`は次のように値を直します。

- 0より大きく1以下の数は、100を掛けた割合になります。`width: 0.5`は`width: 50%`、`width: 1`は`width: 100%`です
- `0`はそのままです。`width: 0`は`width: 0`です
- 1より大きい数はそのまま渡り、Emotionが`px`を付けます。`width: 120`は`width: 120px`です
- 負の数も割合になります。`width: -0.5`は`width: -50%`です
- 文字はそのままです。`'auto'`や`'50%'`、`'calc(100% - 16px)'`は書いたとおりです。ただし判定は`value <= 1`の比較なので、`'0.5'`のように数として読める文字も割合になり、`width: '0.5'`は`width: 50%`です

`1`は`1px`ではなく`100%`になります。1pxの大きさは`width: '1px'`と文字で書きます。

次の見本は、上が`sx`の値、下が同じ結果をCSSで書いたバーです。

{{demo key-sx-sizing-display/SizeEquals}}

## `unstable_sxConfig.width.transform`

`width`になります。`transform`は`sizingTransform`です。`width: { xs: 1, sm: 0.5 }`のように画面の幅ごとに変えると、`@media (min-width:0px)`で`100%`、`@media (min-width:600px)`で`50%`になります。

## `unstable_sxConfig.maxWidth.style`

`max-width`になります。ほかの大きさのキーと違い、`transform`ではなく`style`に`@mui/system`の`sizing`のモジュールの`maxWidth`の関数を持ちます。

- 値が`breakpoints.values`の名前のときは、その幅になります。既定では`maxWidth: 'sm'`が`max-width: 600px`、`'md'`が`900px`、`'lg'`が`1200px`、`'xl'`が`1536px`です
- `breakpoints.unit`が`px`でないテーマでは、単位を付けた文字になります。`unit: 'rem'`で`sm`が`40`のテーマなら、`maxWidth: 'sm'`は`max-width: 40rem`です
- それ以外の値は`sizingTransform`で直します。`maxWidth: 0.5`は`max-width: 50%`、`maxWidth: 400`は`max-width: 400px`です

`xs`の幅は`0`なので、名前として見つからなかった扱いになります。`maxWidth: 'xs'`は`max-width: xs`という無効なCSSになり、幅は制限されません。

## `unstable_sxConfig.minWidth.transform`

`min-width`になります。`transform`は`sizingTransform`です。`minWidth: 0.5`は`min-width: 50%`です。flexの子が中身の幅より狭くならないときに書く`minWidth: 0`は、`min-width: 0`のままです。

## `unstable_sxConfig.height.transform`

`height`になります。`transform`は`sizingTransform`です。`height: 1`は`height: 100%`で、親の高さが決まっているときだけ効きます。画面の高さに合わせるときは`height: '100vh'`と文字で書きます。

## `unstable_sxConfig.maxHeight.transform`

`max-height`になります。`transform`は`sizingTransform`です。`maxHeight: 1`は`max-height: 100%`、`maxHeight: 240`は`max-height: 240px`です。`maxWidth`と違い、`breakpoints.values`の名前は読みません。

## `unstable_sxConfig.minHeight.transform`

`min-height`になります。`transform`は`sizingTransform`です。`minHeight: 100`は`min-height: 100px`です。

## `unstable_sxConfig.displayPrint.cssProperty` `unstable_sxConfig.displayPrint.transform`

印刷するときだけの`display`を決める、CSSにないキーです。

- `cssProperty`は`false`です。キーの名前をCSSのプロパティにせず、`transform`が返したオブジェクトをそのままスタイルに混ぜます
- `transform`は、値を`{ '@media print': { display: 値 } }`にする関数です。`displayPrint: 'none'`は、印刷のときだけ`display: none`になります

画面では表示して印刷では隠すボタンなどに、`display: 'flex', displayPrint: 'none'`のように並べて書きます。テーマの値は読みません。

## `unstable_sxConfig.zIndex.themeKey`

`z-index`になります。`themeKey`は`zIndex`で、`theme.zIndex`の名前を書くとその数になります。既定の名前と値は次のとおりです。

| 名前 | 値 |
| --- | --- |
| `mobileStepper` | `1000` |
| `fab` | `1050` |
| `speedDial` | `1050` |
| `appBar` | `1100` |
| `drawer` | `1200` |
| `modal` | `1300` |
| `snackbar` | `1400` |
| `tooltip` | `1500` |

`zIndex: 'appBar'`は`z-index: 1100`です。数は読み替えず、`zIndex: 5`は`z-index: 5`です。名前に無い文字は、そのままCSSになります。CSSテーマ変数を有効にしたときは、`zIndex: 'appBar'`が`var(--mui-zIndex-appBar, 1100)`になります。

次の見本は、先に書いた箱ほど上に重なるように、`zIndex`にテーマの名前を書いたものです。

{{demo key-sx-sizing-display/ZIndexOrder}}

## 表に中身の無い表示のキー

`display`、`overflow`、`textOverflow`、`visibility`、`whiteSpace`、`position`、`top`、`right`、`bottom`、`left`、`boxSizing`と、flexboxとグリッドのプロパティ（`flexDirection`、`alignItems`、`gridTemplateColumns`など）は、表に中身の無い項目（`{}`）として載っています。テーマの値は読まず、書いた値がそのままCSSになります。`display: { xs: 'none', sm: 'block' }`のように画面の幅ごとに書くことはできます。

`size`や`aspectRatio`、`inset`は表に無く、これも書いた値がそのままCSSになります。`size: 0.5`は割合にならず、`size`という無効なプロパティのまま出ます。

## 変え方

`maxWidth`の名前で読む幅は`breakpoints.values`、`zIndex`の名前で読む値は`theme.zIndex`です。`createTheme()`でこれらを変えると、`sx`の結果も変わります。

```ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  // maxWidth: 'md'はmax-width: 960pxになる
  breakpoints: { values: { xs: 0, sm: 600, md: 960, lg: 1280, xl: 1920 } },
  // zIndex: 'appBar'はz-index: 1250になり、drawer（1200）より上に重なる
  zIndex: { appBar: 1250 },
});
```

大きさのキーの0から1を割合にする決まりは、テーマの値ではなく`unstable_sxConfig`の`transform`です。割合にしたくないときは、`'1px'`のように文字で書きます。

## 型

`displayPrint`の型は`AliasesCSSProperties`に、文字を受け取れるように広げた`zIndex`の型は`OverwriteCSSProperties`にあります（どちらも`@mui/system`）。

```ts
interface AliasesCSSProperties {
  displayPrint?: StandardCSSProperties['display'] | undefined;
}

interface OverwriteCSSProperties {
  zIndex?: CSS.Property.ZIndex | string | undefined;
}
```

`width`や`maxWidth`などは、CSSのプロパティの型（`csstype`）のままで、数と文字を受け取ります。
