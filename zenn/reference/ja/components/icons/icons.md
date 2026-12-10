---
title: "Icons（アイコン）"
original: "Icons"
---

# アイコン（Icons）

<p class="description">Material UIでアイコンを使うための手引きと提案です。</p>

Material UIは、次の3つの方法でアイコンに対応しています。

1. Reactコンポーネントとしてエクスポートされた[Material Icons](#material-svg-icons)（SVGアイコン）を使う。
1. 独自のSVGアイコンのためのReactのラッパーである[SvgIcon](#svgicon)コンポーネントを使う。
1. 独自のフォントアイコンのためのReactのラッパーである[Icon](#icon-font-icons)コンポーネントを使う。

:::annot
このページの要点
- `@mui/icons-material`は、Googleの公式のMaterial iconsをReactコンポーネントとして提供し、1つのアイコンにFilled・Outlined・Rounded・Two-tone・Sharpの5つのテーマがあります
- 一覧に無いSVGアイコンは、`SvgIcon`で包むか`createSvgIcon`で作ります
- `Icon`コンポーネントは、合字に対応したアイコンフォントを表示します。フォントの読み込みは自分で行います
- 可能ならフォントよりSVGのアイコンが推奨されています
- 意味を持つアイコンには、`titleAccess`や`aria-label`で代わりの文を付けます
:::

## MaterialのSVGアイコン（Material SVG icons）

Googleは2,100を超える公式の[Material icons](https://fonts.google.com/icons?icon.set=Material+Icons)を作っており、それぞれに5つの異なる「テーマ」があります（後述）。SVGアイコンのそれぞれについて、対応するReactコンポーネントを`@mui/icons-material`パッケージからエクスポートしています。[これらのアイコンの全一覧を検索](/material-ui/material-icons/)できます。

### インストール（Installation）

次のコマンドのどれかを実行してインストールし、`package.json`の依存関係に保存します。

<!-- #npm-tag-reference -->

<codeblock storageKey="package-manager">
```bash npm
npm install @mui/icons-material
```

```bash pnpm
pnpm add @mui/icons-material
```

```bash yarn
yarn add @mui/icons-material
```

</codeblock>

これらのコンポーネントは、Material UIの`SvgIcon`コンポーネントを使って各アイコンのSVGのパスをレンダーします。そのため、`@mui/material`をピア依存関係に持ちます。

プロジェクトでまだMaterial UIを使っていなければ、[インストールの手引き](/material-ui/getting-started/installation/)に従って追加できます。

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

バンドルの大きさの面で最も安全なのは方法1ですが、方法2を好む開発者もいます。2つめの方法を使う前に、必ず[バンドルの大きさを抑える手引き](/material-ui/guides/minimizing-bundle-size/)を読んでください。

それぞれのMaterial iconには「テーマ」もあります。Filled（既定）、Outlined、Rounded、Two-tone、Sharpです。既定以外のテーマのアイコンのコンポーネントをインポートするには、アイコンの名前の後ろにテーマの名前を付けます。たとえば`@mui/icons-material/Delete`のアイコンは、次のようにエクスポートされています。

- Filledのテーマ（既定）は`@mui/icons-material/Delete`
- Outlinedのテーマは`@mui/icons-material/DeleteOutlined`
- Roundedのテーマは`@mui/icons-material/DeleteRounded`
- Twotoneのテーマは`@mui/icons-material/DeleteTwoTone`
- Sharpのテーマは`@mui/icons-material/DeleteSharp`

:::warning
Material Designのガイドラインでは、アイコンの名前を「snake_case」で付けています（たとえば`delete_forever`、`add_a_photo`）。一方、`@mui/icons-material`は対応するアイコンを「PascalCase」の名前でエクスポートしています（たとえば`DeleteForever`、`AddAPhoto`）。この命名の決まりには3つの例外があります。`3d_rotation`は`ThreeDRotation`として、`4k`は`FourK`として、`360`は`ThreeSixty`としてエクスポートされています。
:::

{{"demo": "SvgMaterialIcons.js"}}

## SvgIcon

[Material Icons](/material-ui/material-icons/)に無い独自のSVGアイコンが必要なら、`SvgIcon`ラッパーを使えます。このコンポーネントはネイティブの`<svg>`要素を拡張したものです。

- アクセシビリティへの対応が組み込まれています。
- SVG要素は24x24pxのビューポートに合わせた大きさにしてください。そうすれば、できあがったアイコンをそのまま使ったり、アイコンを使うほかのMaterial UIコンポーネントの子として入れたりできます。この大きさは`viewBox`属性でカスタマイズできます。元の画像の`viewBox`の値を引き継ぐには、`inheritViewBox` propを使えます。
- 既定では、コンポーネントは現在の色を引き継ぎます。必要なら、`color` propでテーマの色のどれかを当てられます。
- 子として`<svg>`要素を受け付けるので、SVGをそのまま`SvgIcon`コンポーネントに貼り付けられます。

{{"demo": "SvgIconChildren.js"}}

### 色（Color）

{{"demo": "SvgIconsColor.js"}}

### 大きさ（Size）

{{"demo": "SvgIconsSize.js"}}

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

`createSvgIcon`ユーティリティコンポーネントは、[Material Icons](#material-svg-icons)を作るのに使われています。これを使うと、[`SvgIcon`](#svgicon)コンポーネントに子として渡す`<svg>`要素やSVGのパスを包めます。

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

{{"demo": "CreateSvgIcon.js"}}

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

{{"demo": "Icons.js"}}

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

{{"demo": "TwoToneIcons.js"}}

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

{{"demo": "FontAwesomeIcon.js"}}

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

{{"demo": "FontAwesomeIconSize.js"}}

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
