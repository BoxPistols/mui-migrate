---
title: "部品：Typography・Tooltip（1/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Typography](https://mui.com/material-ui/react-typography/)
- [Tooltip](https://mui.com/material-ui/react-tooltip/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# タイポグラフィ（Typography）

タイポグラフィを使って、デザインと内容をできるだけ明確に、効率よく伝えます。

:::message
【この本の注釈】このページの要点
- Material UIは既定でRobotoのフォントを使います。Fontsourceか、Google FontsのCDNで読み込みます
- Typographyコンポーネントは`variant`で文字の大きさの段階を選び、どのHTML要素でレンダーするかは`variantMapping`と`component`で決まります
- 見た目のバリアントと意味の上の要素は別に決められます。見出しの階層を飛ばさないように`component`で要素を変えます
- Typographyコンポーネントを使えない場面では、テーマの`typography`のキーを使えます
:::

## Robotoフォント（Roboto font）

Material UIは、既定で[Roboto](https://fonts.google.com/specimen/Roboto)のフォントを使います。Fontsourceか、Google FontsのCDNで、プロジェクトに入れてください。

```bash:npm
npm install @fontsource/roboto
```

```bash:pnpm
pnpm add @fontsource/roboto
```

```bash:yarn
yarn add @fontsource/roboto
```

そのあと、エントリーポイントで次のようにインポートします。

```tsx
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
```

:::message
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

デモ「Types」（[公式サイトで動きを見る](https://mui.com/material-ui/react-typography/#usage)）

```html-embed
<div class="mui-demo"><div class="x0"><h1 class="x1">h1. Heading</h1><h2 class="x2">h2. Heading</h2><h3 class="x3">h3. Heading</h3><h4 class="x4">h4. Heading</h4><h5 class="x5">h5. Heading</h5><h6 class="x6">h6. Heading</h6><h6 class="x7">subtitle1. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur</h6><h6 class="x8">subtitle2. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur</h6><p class="x9">body1. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur unde suscipit, quam beatae rerum inventore consectetur, neque doloribus, cupiditate numquam dignissimos laborum fugiat deleniti? Eum quasi quidem quibusdam.</p><p class="xa">body2. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos blanditiis tenetur unde suscipit, quam beatae rerum inventore consectetur, neque doloribus, cupiditate numquam dignissimos laborum fugiat deleniti? Eum quasi quidem quibusdam.</p><span class="xb">button text</span><span class="xc">caption text</span><span class="xd">overline text</span></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;max-width:500px}.x1,.x2,.x3,.x4,.x5,.x7,.x9,.xa,.xc,.xd,.x6,.x8,.xb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x1,.x2{font-weight:300}.x1{font-size:6rem;line-height:1.167;letter-spacing:-0.01562em;margin-bottom:0.35em}.x2{font-size:3.75rem;line-height:1.2;letter-spacing:-0.00833em;margin-bottom:0.35em}.x3,.x4,.x5,.x7,.x9,.xa,.xc,.xd{font-weight:400}.x3{font-size:3rem;line-height:1.167;letter-spacing:0em;margin-bottom:0.35em}.x4{font-size:2.125rem;line-height:1.235;letter-spacing:0.00735em;margin-bottom:0.35em}.x5{font-size:1.5rem;line-height:1.334;letter-spacing:0em;margin-bottom:0.35em}.x7,.x9{font-size:1rem}.x7{line-height:1.75;letter-spacing:0.00938em;margin-bottom:0.35em}.x9{line-height:1.5;letter-spacing:0.00938em;margin-bottom:0.35em}.xa{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;margin-bottom:0.35em}.xc,.xd{font-size:0.75rem}.xc{line-height:1.66;letter-spacing:0.03333em;margin-bottom:0.35em;display:block}.xd{line-height:2.66;letter-spacing:0.08333em;text-transform:uppercase;margin-bottom:0.35em;display:block}.x6,.x8,.xb{font-weight:500}.x6{font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;margin-bottom:0.35em}.x8,.xb{font-size:0.875rem}.x8{line-height:1.57;letter-spacing:0.00714em;margin-bottom:0.35em}.xb{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;margin-bottom:0.35em;display:block}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details Types.tsx（コード、56行）
```tsx:Types.tsx
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function Types() {
  return (
    <Box sx={{ width: '100%', maxWidth: 500 }}>
      <Typography variant="h1" gutterBottom>
        h1. Heading
      </Typography>
      <Typography variant="h2" gutterBottom>
        h2. Heading
      </Typography>
      <Typography variant="h3" gutterBottom>
        h3. Heading
      </Typography>
      <Typography variant="h4" gutterBottom>
        h4. Heading
      </Typography>
      <Typography variant="h5" gutterBottom>
        h5. Heading
      </Typography>
      <Typography variant="h6" gutterBottom>
        h6. Heading
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        subtitle1. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos
        blanditiis tenetur
      </Typography>
      <Typography variant="subtitle2" gutterBottom>
        subtitle2. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos
        blanditiis tenetur
      </Typography>
      <Typography variant="body1" gutterBottom>
        body1. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos
        blanditiis tenetur unde suscipit, quam beatae rerum inventore consectetur,
        neque doloribus, cupiditate numquam dignissimos laborum fugiat deleniti? Eum
        quasi quidem quibusdam.
      </Typography>
      <Typography variant="body2" gutterBottom>
        body2. Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quos
        blanditiis tenetur unde suscipit, quam beatae rerum inventore consectetur,
        neque doloribus, cupiditate numquam dignissimos laborum fugiat deleniti? Eum
        quasi quidem quibusdam.
      </Typography>
      <Typography variant="button" gutterBottom sx={{ display: 'block' }}>
        button text
      </Typography>
      <Typography variant="caption" gutterBottom sx={{ display: 'block' }}>
        caption text
      </Typography>
      <Typography variant="overline" gutterBottom sx={{ display: 'block' }}>
        overline text
      </Typography>
    </Box>
  );
}
```
:::

### テーマのキー（Theme keys）

Typographyコンポーネントを使えない場面もあります。その場合でも、テーマの[`typography`](https://mui.com/material-ui/customization/default-theme/?expand-path=$.typography)のキーを使えるかもしれません。

デモ「TypographyTheme」（[公式サイトで動きを見る](https://mui.com/material-ui/react-typography/#theme-keys)）

```html-embed
<div class="mui-demo"><div class="x0">This div's text looks like that of a button.</div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;background-color:var(--mui-palette-background-paper);padding:var(--mui-spacing)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Div>{"This div's text looks like that of a button."}</Div>
```

:::details TypographyTheme.tsx（コードの全体、11行）
```tsx:TypographyTheme.tsx
import { styled } from '@mui/material/styles';

const Div = styled('div')(({ theme }) => ({
  ...theme.typography.button,
  backgroundColor: (theme.vars || theme).palette.background.paper,
  padding: theme.spacing(1),
}));

export default function TypographyTheme() {
  return <Div>{"This div's text looks like that of a button."}</Div>;
}
```
:::

## カスタマイズ（Customization）

### バリアントの追加と無効化（Adding & disabling variants）

既定のタイポグラフィのバリアントを使うだけでなく、独自のバリアントを足したり、要らないバリアントを無効にしたりできます。詳しくは[バリアントの追加と無効化](https://mui.com/material-ui/customization/typography/#adding-disabling-variants)のページを見てください。

### 意味の上の要素を変える（Changing the semantic element）

Typographyコンポーネントは、`variantMapping` propを使って、UIのバリアントを意味の上の要素に対応させます。タイポグラフィのコンポーネントのスタイルは、中にある意味の上の要素とは別のものだと理解しておくことが大切です。

ページに`h1`要素が2つできるのを避けるときのように、1か所だけで中の要素を変えるには、`component` propを使います。

```jsx
<Typography variant="h1" component="h2">
  h1. Heading
</Typography>
```

タイポグラフィの要素の対応をアプリ全体で変えるには、[テーマを使います](https://mui.com/material-ui/customization/typography/#adding-disabling-variants)。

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

[`sx` prop](https://mui.com/system/getting-started/the-sx-prop/)を使うと、どのTypographyのインスタンスでも手早くカスタマイズできます。`sx` propはCSSを拡張したもので、MUI Systemのパッケージが公開するすべてのスタイルの関数と、テーマを参照するプロパティーを使えます。このpropで余白を当てる例を次に示します。

```jsx
<Typography sx={{ m: 2 }} />
```

## アクセシビリティ（Accessibility）

アクセシブルなタイポグラフィのために守る主な点は次のとおりです。

- 色：文字とその背景の間に十分なコントラストを持たせます。推奨される最小の[WCAG 2.2の色のコントラスト比](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)（4.5:1）を確かめてください。
- 文字の大きさ：利用者のブラウザーの設定に合わせられるように、ピクセルではなく[相対的な単位（rem）](https://mui.com/material-ui/customization/typography/#font-size)を使います。
- 見出しの階層：[W3のガイドライン](https://www.w3.org/WAI/tutorials/page-structure/headings/)に従い、見出しのレベルを飛ばさないでください。[意味とスタイルを分ける](#%E6%84%8F%E5%91%B3%E3%81%AE%E4%B8%8A%E3%81%AE%E8%A6%81%E7%B4%A0%E3%82%92%E5%A4%89%E3%81%88%E3%82%8B%EF%BC%88changing-the-semantic-element%EF%BC%89)ようにしてください。

# ツールチップ（Tooltip）

ツールチップは、利用者が要素にホバーしたとき、フォーカスしたとき、またはタップしたときに、情報を伝える文字を表示します。

ツールチップは、表示されると、要素が何であるかを示す文字のラベル（その要素の働きの説明など）を表示します。

:::message
【この本の注釈】このページの要点
- Tooltipは、表示する文字を`title`に渡し、対象の要素を子として包んで使います
- 既定では子のラベルになります。子にすでに見えるラベルか`aria-label`があるときは、`describeChild`を付けて説明として使います
- 位置は`placement`の12通りから選び、矢印は`arrow`で付けます
- 無効な要素にはホバーのイベントが届かないので、`span`などのラッパーで包みます
- 表示と非表示の遅れは`enterDelay`と`leaveDelay`で、制御された使い方は`open`・`onOpen`・`onClose`で行います
:::

## 基本のツールチップ（Basic tooltip）

デモ「BasicTooltip」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#basic-tooltip)）

```html-embed
<div class="mui-demo"><span class="x0" aria-label="Delete" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x1" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;color-scheme:dark}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Tooltip title="Delete">
  <IconButton>
    <DeleteIcon />
  </IconButton>
</Tooltip>
```

:::details BasicTooltip.tsx（コードの全体、13行）
```tsx:BasicTooltip.tsx
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';

export default function BasicTooltip() {
  return (
    <Tooltip title="Delete">
      <IconButton>
        <DeleteIcon />
      </IconButton>
    </Tooltip>
  );
}
```
:::

## ラベルと説明（Labels and descriptions）

既定では、ツールチップは子の要素のラベルになるだけです。この点は`title`属性と大きく異なります。`title`属性は、子にすでにラベルがあるかどうかによって、子のラベルにも説明にもなります。たとえば次の要素では、`title`はアクセシブルな説明として働きます。

```html
<button title="some more information">A button</button>
```

ツールチップをアクセシブルな説明として働かせたいときは、`describeChild` propを渡します。ツールチップが目に見える唯一のラベルである場合は、`describeChild`を使わないでください。その場合、子にはアクセシブルな名前が無くなり、ツールチップは[WCAG 2.2の達成基準2.5.3](https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html)に違反します。ツールチップを表示するきっかけの要素に、見える文字か`aria-label`のどちらかがすでにあるときは、ツールチップを説明として使い、`describeChild` propを渡します。そうでないときは、既定の動きのまま、ツールチップをきっかけの要素のラベルにできます。

デモ「AccessibilityTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#labels-and-descriptions)）

```html-embed
<div class="mui-demo"><div><span class="x0" aria-label="Delete" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z"></path></svg></span><span class="x1" title="Does not add if it already exists." role="button" style="text-align: center;">Add</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;color-scheme:dark}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;color:var(--mui-palette-action-active)}.x1{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Tooltip title="Delete">
  <IconButton>
    <DeleteIcon />
  </IconButton>
</Tooltip>
<Tooltip describeChild title="Does not add if it already exists.">
  <Button>Add</Button>
</Tooltip>
```

:::details AccessibilityTooltips.tsx（コードの全体、19行）
```tsx:AccessibilityTooltips.tsx
import DeleteIcon from '@mui/icons-material/Delete';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';

export default function AccessibilityTooltips() {
  return (
    <div>
      <Tooltip title="Delete">
        <IconButton>
          <DeleteIcon />
        </IconButton>
      </Tooltip>
      <Tooltip describeChild title="Does not add if it already exists.">
        <Button>Add</Button>
      </Tooltip>
    </div>
  );
}
```
:::

## 位置を決めたツールチップ（Positioned tooltips）

`Tooltip`には、「placement」（位置）の選択肢が12通りあります。方向を示す矢印は付きません。代わりに、もとの要素から広がる動きで方向を伝えます。

デモ「PositionedTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#positioned-tooltips)）

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2"><span class="x0" title="Add" role="button" style="text-align: center;">top-start</span><span class="x0" title="Add" role="button" style="text-align: center;">top</span><span class="x0" title="Add" role="button" style="text-align: center;">top-end</span></div><div class="x3"><div class="x4"><span class="x0" title="Add" role="button" style="text-align: center;">left-start</span><span class="x0" title="Add" role="button" style="text-align: center;">left</span><span class="x0" title="Add" role="button" style="text-align: center;">left-end</span></div><div class="x5"><span class="x0" title="Add" role="button" style="text-align: center;">right-start</span><span class="x0" title="Add" role="button" style="text-align: center;">right</span><span class="x0" title="Add" role="button" style="text-align: center;">right-end</span></div></div><div class="x2"><span class="x0" aria-label="Add" role="button" style="text-align: center;">bottom-start</span><span class="x0" aria-label="Add" role="button" style="text-align: center;">bottom</span><span class="x0" aria-label="Add" role="button" style="text-align: center;">bottom-end</span></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{width:500px}.x2,.x3,.x4,.x5{display:flex}.x2{flex-direction:row;justify-content:center}.x3{justify-content:space-between}.x4,.x5{flex-direction:column}.x4{align-items:flex-start}.x5{align-items:flex-end}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details PositionedTooltips.tsx（コード、57行）
```tsx:PositionedTooltips.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';

export default function PositionedTooltips() {
  return (
    <Box sx={{ width: 500 }}>
      <Stack direction="row" sx={{ justifyContent: 'center' }}>
        <Tooltip describeChild title="Add" placement="top-start">
          <Button>top-start</Button>
        </Tooltip>
        <Tooltip describeChild title="Add" placement="top">
          <Button>top</Button>
        </Tooltip>
        <Tooltip describeChild title="Add" placement="top-end">
          <Button>top-end</Button>
        </Tooltip>
      </Stack>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Stack direction="column" sx={{ alignItems: 'flex-start' }}>
          <Tooltip describeChild title="Add" placement="left-start">
            <Button>left-start</Button>
          </Tooltip>
          <Tooltip describeChild title="Add" placement="left">
            <Button>left</Button>
          </Tooltip>
          <Tooltip describeChild title="Add" placement="left-end">
            <Button>left-end</Button>
          </Tooltip>
        </Stack>
        <Stack direction="column" sx={{ alignItems: 'flex-end' }}>
          <Tooltip describeChild title="Add" placement="right-start">
            <Button>right-start</Button>
          </Tooltip>
          <Tooltip describeChild title="Add" placement="right">
            <Button>right</Button>
          </Tooltip>
          <Tooltip describeChild title="Add" placement="right-end">
            <Button>right-end</Button>
          </Tooltip>
        </Stack>
      </Box>
      <Stack direction="row" sx={{ justifyContent: 'center' }}>
        <Tooltip title="Add" placement="bottom-start">
          <Button>bottom-start</Button>
        </Tooltip>
        <Tooltip title="Add" placement="bottom">
          <Button>bottom</Button>
        </Tooltip>
        <Tooltip title="Add" placement="bottom-end">
          <Button>bottom-end</Button>
        </Tooltip>
      </Stack>
    </Box>
  );
}
```
:::

## カスタマイズ（Customization）

このコンポーネントをカスタマイズする例をいくつか示します。カスタマイズについては、[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)で詳しく説明しています。

デモ「CustomizedTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#customization)）

```html-embed
<div class="mui-demo"><div><span class="x0" title="Add" role="button" style="text-align: center;">Light</span><span class="x0" title="Add" role="button" style="text-align: center;">Bootstrap</span><span class="x0" role="button" style="text-align: center;">HTML</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details CustomizedTooltips.tsx（コード、70行）
```tsx:CustomizedTooltips.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import type { TooltipProps } from '@mui/material/Tooltip';
import Tooltip, { tooltipClasses } from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';

const LightTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip describeChild {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.white,
    color: 'rgba(0, 0, 0, 0.87)',
    boxShadow: theme.shadows[1],
    fontSize: 11,
  },
}));

const BootstrapTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip describeChild {...props} arrow classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.arrow}`]: {
    color: theme.palette.common.black,
  },
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: theme.palette.common.black,
  },
}));

const HtmlTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip describeChild {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: '#f5f5f9',
    color: 'rgba(0, 0, 0, 0.87)',
    maxWidth: 220,
    fontSize: theme.typography.pxToRem(12),
    border: '1px solid #dadde9',
  },
}));

export default function CustomizedTooltips() {
  return (
    <div>
      <LightTooltip title="Add">
        <Button>Light</Button>
      </LightTooltip>
      <BootstrapTooltip title="Add">
        <Button>Bootstrap</Button>
      </BootstrapTooltip>
      <HtmlTooltip
        title={
          <React.Fragment>
            <Typography
              sx={{
                color: 'inherit',
              }}
            >
              Tooltip with HTML
            </Typography>
            <em>{"And here's"}</em> <b>{'some'}</b> <u>{'amazing content'}</u>.{' '}
            {"It's very engaging. Right?"}
          </React.Fragment>
        }
      >
        <Button>HTML</Button>
      </HtmlTooltip>
    </div>
  );
}
```
:::

## 矢印の付いたツールチップ（Arrow tooltips）

`arrow` propを使うと、ツールチップに、どの要素を指しているかを示す矢印を付けられます。

デモ「ArrowTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#arrow-tooltips)）

```html-embed
<div class="mui-demo"><span class="x0" title="Add" role="button" style="text-align: center;">Arrow</span></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Tooltip describeChild title="Add" arrow>
  <Button>Arrow</Button>
</Tooltip>
```

:::details ArrowTooltips.tsx（コードの全体、10行）
```tsx:ArrowTooltips.tsx
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';

export default function ArrowTooltips() {
  return (
    <Tooltip describeChild title="Add" arrow>
      <Button>Arrow</Button>
    </Tooltip>
  );
}
```
:::

## 基準の要素からの距離（Distance from anchor）

ツールチップと基準の要素の間の距離を調整するには、`slotProps` propでポッパーの[offset](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/modifiers/offset.md)を変えます。

デモ「TooltipOffset」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#distance-from-anchor)）

```html-embed
<div class="mui-demo"><span class="x0" title="Add" role="button" style="text-align: center;">Offset</span></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx:TooltipOffset.tsx
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';

export default function TooltipOffset() {
  return (
    <Tooltip
      describeChild
      title="Add"
      slotProps={{
        popper: {
          modifiers: [
            {
              name: 'offset',
              options: {
                offset: [0, -14],
              },
            },
          ],
        },
      }}
    >
      <Button>Offset</Button>
    </Tooltip>
  );
}
```

代わりに、`slotProps` propでポッパーのmarginを変えることもできます。

デモ「TooltipMargin」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#distance-from-anchor)）

```html-embed
<div class="mui-demo"><span class="x0" title="Add" role="button" style="text-align: center;">Margin</span></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx:TooltipMargin.tsx
import Button from '@mui/material/Button';
import Tooltip, { tooltipClasses } from '@mui/material/Tooltip';

export default function TooltipMargin() {
  return (
    <Tooltip
      title="Add"
      describeChild
      slotProps={{
        popper: {
          sx: {
            [`&.${tooltipClasses.popper}[data-popper-placement*="bottom"] .${tooltipClasses.tooltip}`]:
              {
                marginTop: '0px',
              },
            [`&.${tooltipClasses.popper}[data-popper-placement*="top"] .${tooltipClasses.tooltip}`]:
              {
                marginBottom: '0px',
              },
            [`&.${tooltipClasses.popper}[data-popper-placement*="right"] .${tooltipClasses.tooltip}`]:
              {
                marginLeft: '0px',
              },
            [`&.${tooltipClasses.popper}[data-popper-placement*="left"] .${tooltipClasses.tooltip}`]:
              {
                marginRight: '0px',
              },
          },
        },
      }}
    >
      <Button>Margin</Button>
    </Tooltip>
  );
}
```

## 独自の子の要素（Custom child element）

ツールチップは、子の要素にDOMのイベントリスナーを付ける必要があります。子が独自のReact要素の場合は、その要素がpropsを中のDOM要素に展開して渡すようにしてください。

```jsx
const MyComponent = React.forwardRef(function MyComponent(props, ref) {
  //  Spread the props to the underlying DOM element.
  return (
    <div {...props} ref={ref}>
      Bin
    </div>
  );
});

// ...

<Tooltip title="Delete">
  <MyComponent />
</Tooltip>;
```

子にクラスコンポーネントを使う場合は、refが中のDOM要素に転送されるようにする必要もあります（クラスコンポーネント自体へのrefでは動きません）。

```jsx
class MyComponent extends React.Component {
  render() {
    const { innerRef, ...props } = this.props;
    //  Spread the props to the underlying DOM element.
    return (
      <div {...props} ref={innerRef}>
        Bin
      </div>
    );
  }
}

// Wrap MyComponent to forward the ref as expected by Tooltip
const WrappedMyComponent = React.forwardRef(function WrappedMyComponent(props, ref) {
  return <MyComponent {...props} innerRef={ref} />;
});

// ...

<Tooltip title="Delete">
  <WrappedMyComponent />
</Tooltip>;
```

## 表示のきっかけ（Triggers）

ツールチップを表示させるイベントの種類を決められます。

`enterTouchDelay` propの既定値が`700`msなので、タッチで表示するには長押しが必要です。

デモ「TriggersTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#triggers)）

```html-embed
<div class="mui-demo"><div><div class="x0"><div class="x2"><span class="x1" title="Add" role="button" style="text-align: center;">Hover or touch</span></div><div class="x2"><span class="x1" role="button" style="text-align: center;">Focus or touch</span></div><div class="x2"><span class="x1" title="Add" role="button" style="text-align: center;">Hover</span></div><div class="x2"><div><span class="x1" role="button" style="text-align: center;">Click</span></div></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--Grid-columnSpacing:0px;--Grid-rowSpacing:0px;flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing);justify-content:center}.x1{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{min-width:0;box-sizing:border-box}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details TriggersTooltips.tsx（コード、66行）
```tsx:TriggersTooltips.tsx
import * as React from 'react';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import ClickAwayListener from '@mui/material/ClickAwayListener';

export default function TriggersTooltips() {
  const [open, setOpen] = React.useState(false);

  const handleTooltipClose = () => {
    setOpen(false);
  };

  const handleTooltipOpen = () => {
    setOpen(true);
  };

  return (
    <div>
      <Grid container sx={{ justifyContent: 'center' }}>
        <Grid>
          <Tooltip describeChild disableFocusListener title="Add">
            <Button>Hover or touch</Button>
          </Tooltip>
        </Grid>
        <Grid>
          <Tooltip describeChild disableHoverListener title="Add">
            <Button>Focus or touch</Button>
          </Tooltip>
        </Grid>
        <Grid>
          <Tooltip
            describeChild
            disableFocusListener
            disableTouchListener
            title="Add"
          >
            <Button>Hover</Button>
          </Tooltip>
        </Grid>
        <Grid>
          <ClickAwayListener onClickAway={handleTooltipClose}>
            <div>
              <Tooltip
                describeChild
                onClose={handleTooltipClose}
                open={open}
                disableFocusListener
                disableHoverListener
                disableTouchListener
                title="Add"
                slotProps={{
                  popper: {
                    disablePortal: true,
                  },
                }}
              >
                <Button onClick={handleTooltipOpen}>Click</Button>
              </Tooltip>
            </div>
          </ClickAwayListener>
        </Grid>
      </Grid>
    </div>
  );
}
```
:::

## 制御されたツールチップ（Controlled tooltips）

`open`、`onOpen`、`onClose`のpropsを使うと、ツールチップの動きを制御できます。

デモ「ControlledTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#controlled-tooltips)）

```html-embed
<div class="mui-demo"><span class="x0" title="Add" role="button" style="text-align: center;">Controlled</span></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Tooltip
  describeChild
  open={open}
  onClose={handleClose}
  onOpen={handleOpen}
  title="Add"
>
  <Button>Controlled</Button>
</Tooltip>
```

:::details ControlledTooltips.tsx（コードの全体、27行）
```tsx:ControlledTooltips.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';

export default function ControlledTooltips() {
  const [open, setOpen] = React.useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <Tooltip
      describeChild
      open={open}
      onClose={handleClose}
      onOpen={handleOpen}
      title="Add"
    >
      <Button>Controlled</Button>
    </Tooltip>
  );
}
```
:::
