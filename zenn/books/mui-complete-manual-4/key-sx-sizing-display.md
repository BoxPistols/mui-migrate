---
title: "テーマのキー：sxの大きさと表示"
---

`unstable_sxConfig`のうち、大きさ（`width`・`height`と、その`min`・`max`）、印刷のときの表示（`displayPrint`）、重なりの順（`zIndex`）のキーを説明します。大きさのキーは0から1までの数を割合に直し、`maxWidth`は`breakpoints.values`の名前を、`zIndex`は`theme.zIndex`の名前を読みます。値はMaterial UI v9.6.0の既定のテーマのものです。表の全体の仕組みは「テーマのキー：unstable_sxConfigの仕組み」の章にあります。

## キーの一覧

| キー | 既定値（ライト） | 既定値（ダーク） | CSS変数 |
| --- | --- | --- | --- |
| `unstable_sxConfig.width.transform` | 関数 | 関数 | なし |
| `unstable_sxConfig.maxWidth.style` | 関数 | 関数 | なし |
| `unstable_sxConfig.minWidth.transform` | 関数 | 関数 | なし |
| `unstable_sxConfig.height.transform` | 関数 | 関数 | なし |
| `unstable_sxConfig.maxHeight.transform` | 関数 | 関数 | なし |
| `unstable_sxConfig.minHeight.transform` | 関数 | 関数 | なし |
| `unstable_sxConfig.displayPrint.cssProperty` | `false` | ライトと同じ | なし |
| `unstable_sxConfig.displayPrint.transform` | 関数 | 関数 | なし |
| `unstable_sxConfig.zIndex.themeKey` | `zIndex` | ライトと同じ | なし |

## 大きさの読み替えの決まり

`maxWidth`以外の大きさのキーは、`transform`に`@mui/system`の`sizingTransform`を持ちます。`themeKey`は持たないので、テーマの値は読みません。`sizingTransform`は次のように値を直します。

- 0より大きく1以下の数は、100を掛けた割合になります。`width: 0.5`は`width: 50%`、`width: 1`は`width: 100%`です
- `0`はそのままです。`width: 0`は`width: 0`です
- 1より大きい数はそのまま渡り、Emotionが`px`を付けます。`width: 120`は`width: 120px`です
- 負の数も割合になります。`width: -0.5`は`width: -50%`です
- 文字はそのままです。`'auto'`や`'50%'`、`'calc(100% - 16px)'`は書いたとおりです。ただし判定は`value <= 1`の比較なので、`'0.5'`のように数として読める文字も割合になり、`width: '0.5'`は`width: 50%`です

`1`は`1px`ではなく`100%`になります。1pxの大きさは`width: '1px'`と文字で書きます。

次の見本は、上が`sx`の値、下が同じ結果をCSSで書いたバーです。

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div><div class="x2">sx: width: 0.5</div><div class="x3"></div></div><div><div class="x2">CSS: width: 50%</div><div class="x4" style="width: 50%;"></div></div></div><div class="x1"><div><div class="x2">sx: width: 1</div><div class="x5"></div></div><div><div class="x2">CSS: width: 100%</div><div class="x4" style="width: 100%;"></div></div></div><div class="x1"><div><div class="x2">sx: width: 120</div><div class="x6"></div></div><div><div class="x2">CSS: width: 120px</div><div class="x4" style="width: 120px;"></div></div></div><div class="x1"><div><div class="x2">sx: width: 1, maxWidth: 'sm'</div><div class="x7"></div></div><div><div class="x2">CSS: width: 100%; max-width: 600px</div><div class="x4" style="width: 100%; max-width: 600px;"></div></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex;flex-direction:column}.x1{padding:var(--mui-spacing);border:1px solid;border-color:var(--mui-palette-divider)}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace}.x4,.x3,.x5,.x7,.x6{height:12px;background-color:var(--mui-palette-primary-main)}.x3{width:50%}.x5,.x7{width:100%}.x7{max-width:600px}.x6{width:120px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:var(--mui-spacing)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:calc(0.5 * var(--mui-spacing))}</style>
```

```tsx:SizeEquals.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { CSSProperties } from 'react';
import type { SystemStyleObject, Theme } from '@mui/system';

// 上はsxの値、下は同じ結果をCSSで書いたバー。0〜1の数は割合、それより大きい数はpxになる
const ROWS: { sx: string; css: string; left: SystemStyleObject<Theme>; right: CSSProperties }[] = [
  { sx: 'width: 0.5', css: 'width: 50%', left: { width: 0.5 }, right: { width: '50%' } },
  { sx: 'width: 1', css: 'width: 100%', left: { width: 1 }, right: { width: '100%' } },
  { sx: 'width: 120', css: 'width: 120px', left: { width: 120 }, right: { width: 120 } },
  { sx: "width: 1, maxWidth: 'sm'", css: 'width: 100%; max-width: 600px', left: { width: 1, maxWidth: 'sm' }, right: { width: '100%', maxWidth: 600 } },
];

function Bar({ sx, style, label }: { sx?: SystemStyleObject<Theme>; style?: CSSProperties; label: string }) {
  // ラベルはバーの外に置く。幅の狭いバーでも読めるようにする
  return (
    <div>
      <Typography variant="caption" component="div" sx={{ fontFamily: 'monospace' }}>
        {label}
      </Typography>
      <Box sx={{ height: 12, bgcolor: 'primary.main', ...sx }} style={style} />
    </div>
  );
}

export default function SizeEquals() {
  return (
    <Stack spacing={1}>
      {ROWS.map((row) => (
        <Stack key={row.sx} spacing={0.5} sx={{ p: 1, border: 1, borderColor: 'divider' }}>
          <Bar sx={row.left} label={`sx: ${row.sx}`} />
          <Bar style={row.right} label={`CSS: ${row.css}`} />
        </Stack>
      ))}
    </Stack>
  );
}
```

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

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1"><div class="x2">zIndex: 'drawer'</div><div class="x2">z-index: 1200</div></div><div class="x3"><div class="x2">zIndex: 'appBar'</div><div class="x2">z-index: 1100</div></div><div class="x4"><div class="x2">zIndex: 'fab'</div><div class="x2">z-index: 1050</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-zIndex-fab:1050;--mui-zIndex-appBar:1100;--mui-zIndex-drawer:1200}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{position:relative;height:160px;max-width:320px;isolation:isolate}.x1,.x3,.x4{position:absolute}.x1{top:0;left:0;width:200px;height:72px;padding:var(--mui-spacing);border:1px solid;border-color:var(--mui-palette-divider);box-shadow:var(--mui-shadows-2);border-radius:var(--mui-shape-borderRadius);background-color:var(--mui-palette-primary-main);color:var(--mui-palette-primary-contrastText);z-index:var(--mui-zIndex-drawer)}.x3{top:40px;left:40px;width:200px;height:72px;padding:var(--mui-spacing);border:1px solid;border-color:var(--mui-palette-divider);box-shadow:var(--mui-shadows-2);border-radius:var(--mui-shape-borderRadius);background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);z-index:var(--mui-zIndex-appBar)}.x4{top:80px;left:80px;width:200px;height:72px;padding:var(--mui-spacing);border:1px solid;border-color:var(--mui-palette-divider);box-shadow:var(--mui-shadows-2);border-radius:var(--mui-shape-borderRadius);background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);z-index:var(--mui-zIndex-fab)}.x2{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;font-family:monospace}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx:ZIndexOrder.tsx
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

// 先に書いた箱ほど下に描かれるが、zIndexのテーマの名前で重なりの順を入れ替える
const LAYERS = [
  { name: 'drawer', value: 1200, top: 0, left: 0 },
  { name: 'appBar', value: 1100, top: 40, left: 40 },
  { name: 'fab', value: 1050, top: 80, left: 80 },
] as const;

export default function ZIndexOrder() {
  return (
    <Box sx={{ position: 'relative', height: 160, maxWidth: 320, isolation: 'isolate' }}>
      {LAYERS.map((layer, index) => (
        <Box
          key={layer.name}
          sx={{
            position: 'absolute',
            top: layer.top,
            left: layer.left,
            width: 200,
            height: 72,
            p: 1,
            border: 1,
            borderColor: 'divider',
            boxShadow: 2,
            borderRadius: 1,
            bgcolor: index === 0 ? 'primary.main' : 'background.paper',
            color: index === 0 ? 'primary.contrastText' : 'text.primary',
            zIndex: layer.name,
          }}
        >
          <Typography variant="caption" component="div" sx={{ fontFamily: 'monospace' }}>
            {`zIndex: '${layer.name}'`}
          </Typography>
          <Typography variant="caption" component="div" sx={{ fontFamily: 'monospace' }}>
            {`z-index: ${layer.value}`}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}
```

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
