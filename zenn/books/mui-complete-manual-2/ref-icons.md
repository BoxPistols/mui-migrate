---
title: "部品：IconsとMaterial Icons"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Icons](https://mui.com/material-ui/icons/)
- [Material Icons](https://mui.com/material-ui/material-icons/)
- [Icon API](https://mui.com/material-ui/api/icon/)
- [SvgIcon API](https://mui.com/material-ui/api/svg-icon/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# アイコン（Icons）

Material UIでアイコンを使うための手引きと提案です。

Material UIは、次の3つの方法でアイコンに対応しています。

1. Reactコンポーネントとしてエクスポートされた[Material Icons](#material%E3%81%AEsvg%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88material-svg-icons%EF%BC%89)（SVGアイコン）を使う。
1. 独自のSVGアイコンのためのReactのラッパーである[SvgIcon](#svgicon)コンポーネントを使う。
1. 独自のフォントアイコンのためのReactのラッパーである[Icon](#icon%E3%81%AB%E3%82%88%E3%82%8B%E3%83%95%E3%82%A9%E3%83%B3%E3%83%88%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88icon-(font-icons)%EF%BC%89)コンポーネントを使う。

:::message
【この本の注釈】このページの要点
- `@mui/icons-material`は、Googleの公式のMaterial iconsをReactコンポーネントとして提供し、1つのアイコンにFilled・Outlined・Rounded・Two-tone・Sharpの5つのテーマがあります
- 一覧に無いSVGアイコンは、`SvgIcon`で包むか`createSvgIcon`で作ります
- `Icon`コンポーネントは、合字に対応したアイコンフォントを表示します。フォントの読み込みは自分で行います
- 可能ならフォントよりSVGのアイコンが推奨されています
- 意味を持つアイコンには、`titleAccess`や`aria-label`で代わりの文を付けます
:::

## MaterialのSVGアイコン（Material SVG icons）

Googleは2,100を超える公式の[Material icons](https://fonts.google.com/icons?icon.set=Material+Icons)を作っており、それぞれに5つの異なる「テーマ」があります（後述）。SVGアイコンのそれぞれについて、対応するReactコンポーネントを`@mui/icons-material`パッケージからエクスポートしています。[これらのアイコンの全一覧を検索](#material%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88material-icons%EF%BC%89)できます。

### インストール（Installation）

次のコマンドのどれかを実行してインストールし、`package.json`の依存関係に保存します。

```bash:npm
npm install @mui/icons-material
```

```bash:pnpm
pnpm add @mui/icons-material
```

```bash:yarn
yarn add @mui/icons-material
```

これらのコンポーネントは、Material UIの`SvgIcon`コンポーネントを使って各アイコンのSVGのパスをレンダーします。そのため、`@mui/material`をピア依存関係に持ちます。

プロジェクトでまだMaterial UIを使っていなければ、[インストールの手引き](https://mui.com/material-ui/getting-started/installation/)に従って追加できます。

### 使い方（Usage）

アイコンは、次の2つの方法のどちらかでインポートします。

- 方法1:

  ```jsx
  import AccessAlarmIcon from '@mui/icons-material/AccessAlarm';
  import ThreeDRotation from '@mui/icons-material/ThreeDRotation';
  ```

- 方法2:

  ```jsx
  import { AccessAlarm, ThreeDRotation } from '@mui/icons-material';
  ```

バンドルの大きさの面で最も安全なのは方法1ですが、方法2を好む開発者もいます。2つめの方法を使う前に、必ず[バンドルの大きさを抑える手引き](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んでください。

それぞれのMaterial iconには「テーマ」もあります。Filled（既定）、Outlined、Rounded、Two-tone、Sharpです。既定以外のテーマのアイコンのコンポーネントをインポートするには、アイコンの名前の後ろにテーマの名前を付けます。たとえば`@mui/icons-material/Delete`のアイコンは、次のようにエクスポートされています。

- Filledのテーマ（既定）は`@mui/icons-material/Delete`
- Outlinedのテーマは`@mui/icons-material/DeleteOutlined`
- Roundedのテーマは`@mui/icons-material/DeleteRounded`
- Twotoneのテーマは`@mui/icons-material/DeleteTwoTone`
- Sharpのテーマは`@mui/icons-material/DeleteSharp`

:::message alert
Material Designのガイドラインでは、アイコンの名前を「snake_case」で付けています（たとえば`delete_forever`、`add_a_photo`）。一方、`@mui/icons-material`は対応するアイコンを「PascalCase」の名前でエクスポートしています（たとえば`DeleteForever`、`AddAPhoto`）。この命名の決まりには3つの例外があります。`3d_rotation`は`ThreeDRotation`として、`4k`は`FourK`として、`360`は`ThreeSixty`としてエクスポートされています。
:::

デモ「SvgMaterialIcons」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#usage)）

![デモ「SvgMaterialIcons」の画面](/images/mui-complete-manual/components/icons/SvgMaterialIcons.png =700x)

:::details SvgMaterialIcons.tsx（コード、68行）
```tsx:SvgMaterialIcons.tsx
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import DeleteIcon from '@mui/icons-material/Delete';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import DeleteTwoToneIcon from '@mui/icons-material/DeleteTwoTone';
import DeleteSharpIcon from '@mui/icons-material/DeleteSharp';
import DeleteForeverIcon from '@mui/icons-material/DeleteForever';
import DeleteForeverOutlinedIcon from '@mui/icons-material/DeleteForeverOutlined';
import DeleteForeverRoundedIcon from '@mui/icons-material/DeleteForeverRounded';
import DeleteForeverTwoToneIcon from '@mui/icons-material/DeleteForeverTwoTone';
import DeleteForeverSharpIcon from '@mui/icons-material/DeleteForeverSharp';
import ThreeDRotationIcon from '@mui/icons-material/ThreeDRotation';
import FourKIcon from '@mui/icons-material/FourK';
import ThreeSixtyIcon from '@mui/icons-material/ThreeSixty';

export default function SvgMaterialIcons() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container sx={{ color: 'text.primary' }}>
        <Grid size={4}>
          <Typography>Filled</Typography>
        </Grid>
        <Grid size={8}>
          <DeleteIcon />
          <DeleteForeverIcon />
        </Grid>
        <Grid size={4}>
          <Typography>Outlined</Typography>
        </Grid>
        <Grid size={8}>
          <DeleteOutlinedIcon />
          <DeleteForeverOutlinedIcon />
        </Grid>
        <Grid size={4}>
          <Typography>Rounded</Typography>
        </Grid>
        <Grid size={8}>
          <DeleteRoundedIcon />
          <DeleteForeverRoundedIcon />
        </Grid>
        <Grid size={4}>
          <Typography>Two Tone</Typography>
        </Grid>
        <Grid size={8}>
          <DeleteTwoToneIcon />
          <DeleteForeverTwoToneIcon />
        </Grid>
        <Grid size={4}>
          <Typography>Sharp</Typography>
        </Grid>
        <Grid size={8}>
          <DeleteSharpIcon />
          <DeleteForeverSharpIcon />
        </Grid>
        <Grid size={4}>
          <Typography>Edge-cases</Typography>
        </Grid>
        <Grid size={8}>
          <ThreeDRotationIcon />
          <FourKIcon />
          <ThreeSixtyIcon />
        </Grid>
      </Grid>
    </Box>
  );
}
```
:::

## SvgIcon

[Material Icons](#material%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88material-icons%EF%BC%89)に無い独自のSVGアイコンが必要なら、`SvgIcon`ラッパーを使えます。このコンポーネントはネイティブの`<svg>`要素を拡張したものです。

- アクセシビリティへの対応が組み込まれています。
- SVG要素は24x24pxのビューポートに合わせた大きさにしてください。そうすれば、できあがったアイコンをそのまま使ったり、アイコンを使うほかのMaterial UIコンポーネントの子として入れたりできます。この大きさは`viewBox`属性でカスタマイズできます。元の画像の`viewBox`の値を引き継ぐには、`inheritViewBox` propを使えます。
- 既定では、コンポーネントは現在の色を引き継ぎます。必要なら、`color` propでテーマの色のどれかを当てられます。
- 子として`<svg>`要素を受け付けるので、SVGをそのまま`SvgIcon`コンポーネントに貼り付けられます。

デモ「SvgIconChildren」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#svgicon)）

![デモ「SvgIconChildren」の画面](/images/mui-complete-manual/components/icons/SvgIconChildren.png =700x)

```tsx
<SvgIcon>
  {/* credit: cog icon from https://heroicons.com */}
  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205L12 12m6.894 5.785l-1.149-.964M6.256 7.178l-1.15-.964m15.352 8.864l-1.41-.513M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495"
    />
  </svg>
</SvgIcon>
```

:::details SvgIconChildren.tsx（コードの全体、16行）
```tsx:SvgIconChildren.tsx
import SvgIcon from '@mui/material/SvgIcon';

export default function SvgIconChildren() {
  return (
    <SvgIcon>
      {/* credit: cog icon from https://heroicons.com */}
      <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 12a7.5 7.5 0 0015 0m-15 0a7.5 7.5 0 1115 0m-15 0H3m16.5 0H21m-1.5 0H12m-8.457 3.077l1.41-.513m14.095-5.13l1.41-.513M5.106 17.785l1.15-.964m11.49-9.642l1.149-.964M7.501 19.795l.75-1.3m7.5-12.99l.75-1.3m-6.063 16.658l.26-1.477m2.605-14.772l.26-1.477m0 17.726l-.26-1.477M10.698 4.614l-.26-1.477M16.5 19.794l-.75-1.299M7.5 4.205L12 12m6.894 5.785l-1.149-.964M6.256 7.178l-1.15-.964m15.352 8.864l-1.41-.513M4.954 9.435l-1.41-.514M12.002 12l-3.75 6.495"
        />
      </svg>
    </SvgIcon>
  );
}
```
:::

### 色（Color）

デモ「SvgIconsColor」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#color)）

![デモ「SvgIconsColor」の画面](/images/mui-complete-manual/components/icons/SvgIconsColor.png =700x)

```tsx
<HomeIcon />
<HomeIcon color="primary" />
<HomeIcon color="secondary" />
<HomeIcon color="success" />
<HomeIcon color="action" />
<HomeIcon color="disabled" />
<HomeIcon sx={{ color: pink[500] }} />
```

:::details SvgIconsColor.tsx（コードの全体、26行）
```tsx:SvgIconsColor.tsx
import Stack from '@mui/material/Stack';
import { pink } from '@mui/material/colors';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import SvgIcon from '@mui/material/SvgIcon';

function HomeIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
    </SvgIcon>
  );
}

export default function SvgIconsColor() {
  return (
    <Stack direction="row" spacing={3}>
      <HomeIcon />
      <HomeIcon color="primary" />
      <HomeIcon color="secondary" />
      <HomeIcon color="success" />
      <HomeIcon color="action" />
      <HomeIcon color="disabled" />
      <HomeIcon sx={{ color: pink[500] }} />
    </Stack>
  );
}
```
:::

### 大きさ（Size）

デモ「SvgIconsSize」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#size)）

![デモ「SvgIconsSize」の画面](/images/mui-complete-manual/components/icons/SvgIconsSize.png =700x)

```tsx
<HomeIcon fontSize="small" />
<HomeIcon />
<HomeIcon fontSize="large" />
<HomeIcon sx={{ fontSize: 40 }} />
```

:::details SvgIconsSize.tsx（コードの全体、22行）
```tsx:SvgIconsSize.tsx
import Stack from '@mui/material/Stack';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import SvgIcon from '@mui/material/SvgIcon';

function HomeIcon(props: SvgIconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
    </SvgIcon>
  );
}

export default function SvgIconsSize() {
  return (
    <Stack direction="row" spacing={3} sx={{ alignItems: 'flex-end' }}>
      <HomeIcon fontSize="small" />
      <HomeIcon />
      <HomeIcon fontSize="large" />
      <HomeIcon sx={{ fontSize: 40 }} />
    </Stack>
  );
}
```
:::

### componentのprop（Component prop）

アイコンを`.svg`の形式で保存している場合でも、`SvgIcon`ラッパーを使えます。[svgr](https://github.com/gregberge/svgr)には、SVGのファイルをインポートしてReactコンポーネントとして使うためのローダーがあります。webpackでの例は次のとおりです。

```jsx
// webpack.config.js
{
  test: /\.svg$/,
  use: ['@svgr/webpack'],
}

// ---
import StarIcon from './star.svg';

<SvgIcon component={StarIcon} inheritViewBox />
```

「url-loader」や「file-loader」と組み合わせて使うこともできます。これはCreate React Appが使っている方法です。

```jsx
// webpack.config.js
{
  test: /\.svg$/,
  use: ['@svgr/webpack', 'url-loader'],
}

// ---
import { ReactComponent as StarIcon } from './star.svg';

<SvgIcon component={StarIcon} inheritViewBox />
```

### createSvgIcon

`createSvgIcon`ユーティリティコンポーネントは、[Material Icons](#material%E3%81%AEsvg%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88material-svg-icons%EF%BC%89)を作るのに使われています。これを使うと、[`SvgIcon`](#svgicon)コンポーネントに子として渡す`<svg>`要素やSVGのパスを包めます。

```jsx
const HomeIcon = createSvgIcon(
  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />,
  'Home',
);

// or with custom SVG
const PlusIcon = createSvgIcon(
  <svg
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="h-6 w-6"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>,
  'Plus',
);
```

デモ「CreateSvgIcon」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#createsvgicon)）

![デモ「CreateSvgIcon」の画面](/images/mui-complete-manual/components/icons/CreateSvgIcon.png =700x)

```tsx
<HomeIcon />
<HomeIcon color="primary" />
<PlusIcon />
<PlusIcon color="secondary" />
```

:::details CreateSvgIcon.tsx（コードの全体、26行）
```tsx:CreateSvgIcon.tsx
import Stack from '@mui/material/Stack';
import { createSvgIcon } from '@mui/material/utils';

const HomeIcon = createSvgIcon(
  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />,
  'Home',
);

const PlusIcon = createSvgIcon(
  // credit: plus icon from https://heroicons.com
  <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>,
  'Plus',
);

export default function CreateSvgIcon() {
  return (
    <Stack direction="row" spacing={3}>
      <HomeIcon />
      <HomeIcon color="primary" />
      <PlusIcon />
      <PlusIcon color="secondary" />
    </Stack>
  );
}
```
:::

### ほかのライブラリ（Other libraries）

#### MDI

[materialdesignicons.com](https://pictogrammers.com/library/mdi/)は2,000を超えるアイコンを提供しています。使いたいアイコンについて、提供されているSVGの`path`をコピーし、`SvgIcon`コンポーネントの子として、または`createSvgIcon()`と組み合わせて使います。

注：[mdi-material-ui](https://github.com/TeamWertarbyte/mdi-material-ui)は、これらのSVGアイコンをすでに1つずつ`SvgIcon`コンポーネントで包んでいるので、自分で包む必要はありません。

## Iconによるフォントアイコン（Icon (Font icons)）

`Icon`コンポーネントは、合字（リガチャ）に対応した任意のアイコンフォントからアイコンを表示します。前提として、[Material Iconsのフォント](https://google.github.io/material-design-icons/#icon-font-for-the-web)のようなフォントを、プロジェクトに読み込んでおく必要があります。アイコンを使うには、アイコンの名前（フォントの合字）を`Icon`コンポーネントで包むだけです。たとえば次のようにします。

```jsx
import Icon from '@mui/material/Icon';

<Icon>star</Icon>;
```

既定では、Iconは現在の文字の色を引き継ぎます。必要なら、テーマの色のプロパティのどれか（`primary`、`secondary`、`action`、`error`、`disabled`）でアイコンの色を設定できます。

### Material Iconsのフォント（Font Material Icons）

`Icon`は既定で、Material Iconsのフォント（filledのバリアント）に合った基本のクラス名を設定します。必要なのはフォントを読み込むことだけです。たとえばGoogle Web Fontsで読み込みます。

```html
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/icon?family=Material+Icons"
/>
```

デモ「Icons」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#font-material-icons)）

![デモ「Icons」の画面](/images/mui-complete-manual/components/icons/Icons.png =700x)

```tsx
<Icon>add_circle</Icon>
<Icon color="primary">add_circle</Icon>
<Icon sx={{ color: green[500] }}>add_circle</Icon>
<Icon fontSize="small">add_circle</Icon>
<Icon sx={{ fontSize: 30 }}>add_circle</Icon>
```

:::details Icons.tsx（コードの全体、15行）
```tsx:Icons.tsx
import Stack from '@mui/material/Stack';
import { green } from '@mui/material/colors';
import Icon from '@mui/material/Icon';

export default function Icons() {
  return (
    <Stack direction="row" spacing={3}>
      <Icon>add_circle</Icon>
      <Icon color="primary">add_circle</Icon>
      <Icon sx={{ color: green[500] }}>add_circle</Icon>
      <Icon fontSize="small">add_circle</Icon>
      <Icon sx={{ fontSize: 30 }}>add_circle</Icon>
    </Stack>
  );
}
```
:::

### 独自のフォント（Custom font）

ほかのフォントでは、`baseClassName` propで基本のクラス名をカスタマイズできます。たとえば、Material Designの2色（two-tone）のアイコンを表示できます。

```jsx
import Icon from '@mui/material/Icon';

<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css?family=Material+Icons+Two+Tone"
  // Import the two tones MD variant                           ^^^^^^^^
/>;
```

デモ「TwoToneIcons」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#custom-font)）

![デモ「TwoToneIcons」の画面](/images/mui-complete-manual/components/icons/TwoToneIcons.png =700x)

```tsx
<Icon
  sx={[isDarkMode && { filter: 'invert(1)' }]}
  baseClassName="material-icons-two-tone"
>
  add_circle
</Icon>
```

:::details TwoToneIcons.tsx（コードの全体、20行）
```tsx:TwoToneIcons.tsx
import { useTheme } from '@mui/material/styles';
import Icon from '@mui/material/Icon';

const useIsDarkMode = () => {
  const theme = useTheme();
  return theme.palette.mode === 'dark';
};

export default function TwoToneIcons() {
  const isDarkMode = useIsDarkMode();

  return (
    <Icon
      sx={[isDarkMode && { filter: 'invert(1)' }]}
      baseClassName="material-icons-two-tone"
    >
      add_circle
    </Icon>
  );
}
```
:::

#### 基本のクラス名を全体で変える（Global base class name）

コンポーネントを使うたびに`baseClassName` propを変えるのは、同じことの繰り返しになります。テーマを使えば、このpropの既定値を全体で変えられます。

```js
const theme = createTheme({
  components: {
    MuiIcon: {
      defaultProps: {
        // Replace the `material-icons` default value.
        baseClassName: 'material-icons-two-tone',
      },
    },
  },
});
```

そうすると、2色のフォントをそのまま使えます。

```jsx
<Icon>add_circle</Icon>
```

### Font Awesome

[Font Awesome](https://fontawesome.com/icons)は、次のように`Icon`コンポーネントと組み合わせて使えます。

デモ「FontAwesomeIcon」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#font-awesome)）

```tsx
<Icon baseClassName="fas" className="fa-plus-circle" />
<Icon baseClassName="fas" className="fa-plus-circle" color="primary" />
<Icon
  baseClassName="fas"
  className="fa-plus-circle"
  sx={{ color: green[500] }}
/>
<Icon baseClassName="fas" className="fa-plus-circle" fontSize="small" />
<Icon baseClassName="fas" className="fa-plus-circle" sx={{ fontSize: 30 }} />
```

:::details FontAwesomeIcon.tsx（コードの全体、39行）
```tsx:FontAwesomeIcon.tsx
import * as React from 'react';
import { loadCSS } from 'fg-loadcss';
import Stack from '@mui/material/Stack';
import { green } from '@mui/material/colors';
import Icon from '@mui/material/Icon';

export default function FontAwesomeIcon() {
  React.useEffect(() => {
    const href = 'https://use.fontawesome.com/releases/v5.14.0/css/all.css';
    if (document.querySelector(`link[href="${href}"]`)) {
      return undefined;
    }

    const node = loadCSS(
      href,
      // Inject before JSS
      (document.querySelector('#font-awesome-css') ||
        document.head.firstChild) as HTMLElement,
    );

    return () => {
      node.parentNode!.removeChild(node);
    };
  }, []);

  return (
    <Stack direction="row" spacing={4} sx={{ alignItems: 'flex-end' }}>
      <Icon baseClassName="fas" className="fa-plus-circle" />
      <Icon baseClassName="fas" className="fa-plus-circle" color="primary" />
      <Icon
        baseClassName="fas"
        className="fa-plus-circle"
        sx={{ color: green[500] }}
      />
      <Icon baseClassName="fas" className="fa-plus-circle" fontSize="small" />
      <Icon baseClassName="fas" className="fa-plus-circle" sx={{ fontSize: 30 }} />
    </Stack>
  );
}
```
:::

Font Awesomeのアイコンは、Material Iconsと同じ考え方で作られてはいない点に注意してください（前の2つのデモを比べてください）。faのアイコンは、使える場所をすべて使うように余白が切り詰められています。これは、全体への上書きで調整できます。

```js
const theme = createTheme({
  components: {
    MuiIcon: {
      styleOverrides: {
        root: {
          // Match 24px = 3 * 2 + 1.125 * 16
          boxSizing: 'content-box',
          padding: 3,
          fontSize: '1.125rem',
        },
      },
    },
  },
});
```

デモ「FontAwesomeIconSize」（[公式サイトで動きを見る](https://mui.com/material-ui/icons/#font-awesome)）

```tsx
<ThemeProvider theme={theme}>
  <Chip icon={<MdPhone />} label="Call me" />
  <Chip icon={<Icon className="fas fa-phone-alt" />} label="Call me" />
</ThemeProvider>
```

:::details FontAwesomeIconSize.tsx（コードの全体、52行）
```tsx:FontAwesomeIconSize.tsx
import * as React from 'react';
import { loadCSS } from 'fg-loadcss';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Icon from '@mui/material/Icon';
import MdPhone from '@mui/icons-material/Phone';
import Chip from '@mui/material/Chip';

const theme = createTheme({
  colorSchemes: { light: true, dark: true },
  components: {
    MuiIcon: {
      styleOverrides: {
        root: {
          // Match 24px = 3 * 2 + 1.125 * 16
          boxSizing: 'content-box',
          padding: 3,
          fontSize: '1.125rem',
        },
      },
    },
  },
});

export default function FontAwesomeIconSize() {
  React.useEffect(() => {
    const href = 'https://use.fontawesome.com/releases/v5.14.0/css/all.css';
    if (document.querySelector(`link[href="${href}"]`)) {
      return undefined;
    }

    const node = loadCSS(
      href,
      // Inject before JSS
      (document.querySelector('#font-awesome-css') ||
        document.head.firstChild) as HTMLElement,
    );

    return () => {
      node.parentNode!.removeChild(node);
    };
  }, []);

  return (
    <Stack direction="row" spacing={2}>
      <ThemeProvider theme={theme}>
        <Chip icon={<MdPhone />} label="Call me" />
        <Chip icon={<Icon className="fas fa-phone-alt" />} label="Call me" />
      </ThemeProvider>
    </Stack>
  );
}
```
:::

## フォントとSVGのどちらを使うか（Font vs. SVGs: Which approach to use?）

どちらの方法でも問題なく動きますが、特に性能とレンダーの品質の面で、細かな違いがあります。可能な場合はSVGが推奨されます。SVGはコードの分割ができ、より多くのアイコンに対応し、より速く、よりきれいにレンダーされるからです。

詳しくは、[GitHubがフォントアイコンからSVGアイコンへ移行した理由](https://github.blog/engineering/delivering-octicons-with-svg/)を参照してください。

## アクセシビリティ（Accessibility）

アイコンはさまざまな意味のある情報を伝えられるので、必要な場面でアクセシブルにしておくことが大切です。考えるべき使い方は2つあります。

- 「装飾のアイコン」は、見た目やブランドの印象を補うためだけに使うものです。ページから取り除いても、利用者はページを理解し、使えます。
- 「意味を持つアイコン」は、飾りのためではなく、意味を伝えるために使うものです。これには、横に文字が無く、操作の部品（ボタン、フォームの要素、トグルなど）として使うアイコンが含まれます。

### 装飾のアイコン（Decorative icons）

アイコンが純粋に装飾であれば、何もする必要はありません。`aria-hidden=true`属性が付くので、アイコンは正しくアクセシブル（支援技術から見えない状態）になります。

### 意味を持つアイコン（Semantic icons）

#### 意味を持つSVGアイコン（Semantic SVG icons）

意味のある値を設定した`titleAccess` propを含めてください。`role="img"`属性と`<title>`要素が付くので、アイコンは正しくアクセシブルになります。

フォーカスできる操作の要素の場合、たとえばアイコンボタンと組み合わせて使う場合は、`aria-label` propを使えます。

```jsx
import IconButton from '@mui/material/IconButton';
import SvgIcon from '@mui/material/SvgIcon';

// ...

<IconButton aria-label="delete">
  <SvgIcon>
    <path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z" />
  </SvgIcon>
</IconButton>;
```

#### 意味を持つフォントアイコン（Semantic font icons）

支援技術にだけ見える代わりの文を用意する必要があります。

```jsx
import Box from '@mui/material/Box';
import Icon from '@mui/material/Icon';
import { visuallyHidden } from '@mui/utils';

// ...

<Icon>add_circle</Icon>
<Box component="span" sx={visuallyHidden}>Create a user</Box>
```

#### 参考（Reference）

- https://www.tpgi.com/using-aria-enhance-svg-accessibility/

# Materialのアイコン（Material Icons）

公式のサイトにある、すぐに使える2,100を超えるReactのMaterial Iconsです。

:::message
【この本の注釈】このページの要点
- `@mui/icons-material`は、公式のMaterial Iconsを`SvgIcon`コンポーネントに変換したものです
- `@mui/material`とEmotionのパッケージと一緒にインストールします
- 後継のMaterial Symbolsには、いまはまだ対応していません
- このページの検索欄では、同じ意味の語でもアイコンを探せます
:::

<br/>

[@mui/icons-material](https://www.npmjs.com/package/@mui/icons-material)には、2,100を超える公式の[Material Icons](https://fonts.google.com/icons?icon.set=Material+Icons)を[`SvgIcon`](#svgicon-api)コンポーネントに変換したものが入っています。このパッケージは`@mui/material`に依存しており、`@mui/material`にはEmotionのパッケージが必要です。インストールするには、次のコマンドのどれかを使います。

```bash:npm
npm install @mui/icons-material @mui/material @emotion/styled @emotion/react
```

```bash:pnpm
pnpm add @mui/icons-material @mui/material @emotion/styled @emotion/react
```

```bash:yarn
yarn add @mui/icons-material @mui/material @emotion/styled @emotion/react
```

すべてが正しく設定されていることを確かめる方法についての追加のドキュメントは、[インストール](https://mui.com/material-ui/getting-started/installation/)のページを参照してください。

:::message
Googleは、Material Iconsの後継として[Material Symbols](https://fonts.google.com/icons?icon.set=Material+Symbols)を提供しています。ただし、`@mui/icons-material`がいま対応しているのはIconsだけで、Symbolsにはまだ対応していません。
:::

---

## Material Iconsの検索（Search Material Icons）

下のアイコンを見て回り、必要なものを探してください。検索欄は同じ意味の語に対応しています。たとえば「hamburger」や「logout」で検索してみてください。

デモ「SearchIcons」（[公式サイトで動きを見る](https://mui.com/material-ui/material-icons/#search-material-icons)）

コードは780行あるので載せていません。[SearchIcons.jsの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/material-icons/SearchIcons.js)

# APIリファレンス

## Icon API

ReactのIconコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Icons](#%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88icons%EF%BC%89)
- [Material Icons](#material%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88material-icons%EF%BC%89)

### インポート（Import）
```jsx
import Icon from '@mui/material/Icon';
// or
import { Icon } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| baseClassName | string | 'material-icons' | アイコンに適用する基本のクラスです。既定は'material-icons'ですが、使っているアイコンフォントに合うほかの基本のクラス（たとえばmaterial-icons-rounded、fasなど）に変えられます。 |
| children | node | \- | アイコンフォントの合字の名前です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| color | 'inherit'\| 'action'\| 'disabled'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'inherit' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| fontSize | 'inherit'\| 'large'\| 'medium'\| 'small'\| string | 'medium' | アイコンに適用するfontSizeです。既定は24pxですが、フォントサイズを継承するように設定できます。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiIcon`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiIcon-colorAction | colorAction | color="action"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorDisabled | colorDisabled | color="disabled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-fontSizeInherit | fontSizeInherit | fontSize="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-fontSizeLarge | fontSizeLarge | fontSize="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-fontSizeSmall | fontSizeSmall | fontSize="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiIcon-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Icon/Icon.js)を見ることを検討してください。

## SvgIcon API

ReactのSvgIconコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Icons](#%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88icons%EF%BC%89)
- [Material Icons](#material%E3%81%AE%E3%82%A2%E3%82%A4%E3%82%B3%E3%83%B3%EF%BC%88material-icons%EF%BC%89)

### インポート（Import）
```jsx
import SvgIcon from '@mui/material/SvgIcon';
// or
import { SvgIcon } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | SVG要素に渡すノードです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| color | 'inherit'\| 'action'\| 'disabled'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'inherit' | コンポーネントの色です。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。SVG要素にcolor属性を付けるにはhtmlColor propを使えます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| fontSize | 'inherit'\| 'large'\| 'medium'\| 'small'\| string | 'medium' | アイコンに適用するfontSizeです。既定は24pxですが、フォントサイズを継承するように設定できます。 |
| htmlColor | string | \- | SVG要素にcolor属性を当てます。 |
| inheritViewBox | bool | false | trueの場合、ルートのノードが独自のコンポーネントのviewBoxを引き継ぎ、viewBox propは無視されます。独自のコンポーネントを参照し、そのコンポーネントのviewBoxをSvgIconからルートのノードに渡したいときに役立ちます。 |
| shapeRendering | string | \- | shape-rendering属性です。各値の動作は[MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/shape-rendering)で説明されています。アイコンがぼやける問題があるときは、このpropを調べてください。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| titleAccess | string | \- | それを含む要素に、人が読める題を付けます。<https://www.w3.org/TR/SVG-access/#Equivalent> |
| viewBox | string | '0 0 24 24' | SVG要素の中で、単位の無い座標が何を意味するかを定め直せます。たとえばSVG要素の幅が500、高さが200のときにviewBox="0 0 50 20"を渡すと、SVGの中の座標は左上（0,0）から右下（50,20）までになり、1単位が10pxに相当します。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSvgIcon`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSvgIcon-colorAction | colorAction | color="action"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorDisabled | colorDisabled | color="disabled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeInherit | fontSizeInherit | fontSize="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeLarge | fontSizeLarge | fontSize="large"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeMedium | fontSizeMedium | fontSize="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-fontSizeSmall | fontSizeSmall | fontSize="small"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSvgIcon-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SvgIcon/SvgIcon.js)を見ることを検討してください。
