---
title: "Typography（タイポグラフィ）"
original: "Typography"
---

# タイポグラフィ（Typography）

<p class="description">タイポグラフィを使って、デザインと内容をできるだけ明確に、効率よく伝えます。</p>

:::annot
このページの要点
- Material UIは既定でRobotoのフォントを使います。Fontsourceか、Google FontsのCDNで読み込みます
- Typographyコンポーネントは`variant`で文字の大きさの段階を選び、どのHTML要素でレンダーするかは`variantMapping`と`component`で決まります
- 見た目のバリアントと意味の上の要素は別に決められます。見出しの階層を飛ばさないように`component`で要素を変えます
- Typographyコンポーネントを使えない場面では、テーマの`typography`のキーを使えます
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## Robotoフォント（Roboto font）

Material UIは、既定で[Roboto](https://fonts.google.com/specimen/Roboto)のフォントを使います。Fontsourceか、Google FontsのCDNで、プロジェクトに入れてください。

<codeblock storageKey="package-manager">

```bash npm
npm install @fontsource/roboto
```

```bash pnpm
pnpm add @fontsource/roboto
```

```bash yarn
yarn add @fontsource/roboto
```

</codeblock>

そのあと、エントリーポイントで次のようにインポートします。

```tsx
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
```

:::info
Fontsourceは、特定のサブセット、太さ、スタイルだけを読み込むように設定できます。Material UIの既定のタイポグラフィの設定が使うのは、300、400、500、700の太さだけです。
:::

### Google Web Fonts

Google Web FontsのCDNでRobotoを入れるには、プロジェクトの`<head />`タグの中に次のコードを足します。

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap"
/>
```

## コンポーネント（Component）

### 使い方（Usage）

Typographyコンポーネントは、[Material Designの文字の大きさの段階](https://m2.material.io/design/typography/#type-scale)に従います。この段階は、組み合わせてもよくなじむ、限られた数の文字の大きさで、一貫したレイアウトを作れます。

{{"demo": "Types.js"}}

### テーマのキー（Theme keys）

Typographyコンポーネントを使えない場面もあります。その場合でも、テーマの[`typography`](/material-ui/customization/default-theme/?expand-path=$.typography)のキーを使えるかもしれません。

{{"demo": "TypographyTheme.js"}}

## カスタマイズ（Customization）

### バリアントの追加と無効化（Adding & disabling variants）

既定のタイポグラフィのバリアントを使うだけでなく、独自のバリアントを足したり、要らないバリアントを無効にしたりできます。詳しくは[バリアントの追加と無効化](/material-ui/customization/typography/#adding-disabling-variants)のページを見てください。

### 意味の上の要素を変える（Changing the semantic element）

Typographyコンポーネントは、`variantMapping` propを使って、UIのバリアントを意味の上の要素に対応させます。タイポグラフィのコンポーネントのスタイルは、中にある意味の上の要素とは別のものだと理解しておくことが大切です。

ページに`h1`要素が2つできるのを避けるときのように、1か所だけで中の要素を変えるには、`component` propを使います。

```jsx
<Typography variant="h1" component="h2">
  h1. Heading
</Typography>
```

タイポグラフィの要素の対応をアプリ全体で変えるには、[テーマを使います](/material-ui/customization/typography/#adding-disabling-variants)。

```js
const theme = createTheme({
  components: {
    MuiTypography: {
      defaultProps: {
        variantMapping: {
          h1: 'h2',
          h2: 'h2',
          h3: 'h2',
          h4: 'h2',
          h5: 'h2',
          h6: 'h2',
          subtitle1: 'h2',
          subtitle2: 'h2',
          body1: 'span',
          body2: 'span',
        },
      },
    },
  },
});
```

### sx prop

[`sx` prop](/system/getting-started/the-sx-prop/)を使うと、どのTypographyのインスタンスでも手早くカスタマイズできます。`sx` propはCSSを拡張したもので、MUI Systemのパッケージが公開するすべてのスタイルの関数と、テーマを参照するプロパティーを使えます。このpropで余白を当てる例を次に示します。

```jsx
<Typography sx={{ m: 2 }} />
```

## アクセシビリティ（Accessibility）

アクセシブルなタイポグラフィのために守る主な点は次のとおりです。

- 色：文字とその背景の間に十分なコントラストを持たせます。推奨される最小の[WCAG 2.2の色のコントラスト比](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)（4.5:1）を確かめてください。
- 文字の大きさ：利用者のブラウザーの設定に合わせられるように、ピクセルではなく[相対的な単位（rem）](/material-ui/customization/typography/#font-size)を使います。
- 見出しの階層：[W3のガイドライン](https://www.w3.org/WAI/tutorials/page-structure/headings/)に従い、見出しのレベルを飛ばさないでください。[意味とスタイルを分ける](#changing-the-semantic-element)ようにしてください。
