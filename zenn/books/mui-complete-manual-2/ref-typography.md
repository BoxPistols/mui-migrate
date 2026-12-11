---
title: "部品：Typography・Tooltip"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Typography](https://mui.com/material-ui/react-typography/)
- [Tooltip](https://mui.com/material-ui/react-tooltip/)
- [Tooltip API](https://mui.com/material-ui/api/tooltip/)
- [Typography API](https://mui.com/material-ui/api/typography/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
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

![デモ「Types」の画面](/images/mui-complete-manual/components/typography/Types.png =700x)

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

![デモ「TypographyTheme」の画面](/images/mui-complete-manual/components/typography/TypographyTheme.png =700x)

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

![デモ「BasicTooltip」の画面](/images/mui-complete-manual/components/tooltips/BasicTooltip.png =700x)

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

![デモ「AccessibilityTooltips」の画面](/images/mui-complete-manual/components/tooltips/AccessibilityTooltips.png =700x)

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

![デモ「PositionedTooltips」の画面](/images/mui-complete-manual/components/tooltips/PositionedTooltips.png =700x)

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

![デモ「CustomizedTooltips」の画面](/images/mui-complete-manual/components/tooltips/CustomizedTooltips.png =700x)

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

![デモ「ArrowTooltips」の画面](/images/mui-complete-manual/components/tooltips/ArrowTooltips.png =700x)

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

![デモ「TooltipOffset」の画面](/images/mui-complete-manual/components/tooltips/TooltipOffset.png =700x)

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

![デモ「TooltipMargin」の画面](/images/mui-complete-manual/components/tooltips/TooltipMargin.png =700x)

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

![デモ「TriggersTooltips」の画面](/images/mui-complete-manual/components/tooltips/TriggersTooltips.png =700x)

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

![デモ「ControlledTooltips」の画面](/images/mui-complete-manual/components/tooltips/ControlledTooltips.png =700x)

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

## 幅を変える（Variable width）

`Tooltip`は既定で、読みやすいように長い文字を折り返します。

デモ「VariableWidth」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#variable-width)）

![デモ「VariableWidth」の画面](/images/mui-complete-manual/components/tooltips/VariableWidth.png =700x)

```tsx
<Tooltip describeChild title={longText}>
  <Button sx={{ m: 1 }}>Default Width [300px]</Button>
</Tooltip>
<CustomWidthTooltip title={longText}>
  <Button sx={{ m: 1 }}>Custom Width [500px]</Button>
</CustomWidthTooltip>
<NoMaxWidthTooltip title={longText}>
  <Button sx={{ m: 1 }}>No wrapping</Button>
</NoMaxWidthTooltip>
```

:::details VariableWidth.tsx（コードの全体、42行）
```tsx:VariableWidth.tsx
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import type { TooltipProps } from '@mui/material/Tooltip';
import Tooltip, { tooltipClasses } from '@mui/material/Tooltip';

const CustomWidthTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip describeChild {...props} classes={{ popper: className }} />
))({
  [`& .${tooltipClasses.tooltip}`]: {
    maxWidth: 500,
  },
});

const NoMaxWidthTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip describeChild {...props} classes={{ popper: className }} />
))({
  [`& .${tooltipClasses.tooltip}`]: {
    maxWidth: 'none',
  },
});

const longText = `
Aliquam eget finibus ante, non facilisis lectus. Sed vitae dignissim est, vel aliquam tellus.
Praesent non nunc mollis, fermentum neque at, semper arcu.
Nullam eget est sed sem iaculis gravida eget vitae justo.
`;

export default function VariableWidth() {
  return (
    <div>
      <Tooltip describeChild title={longText}>
        <Button sx={{ m: 1 }}>Default Width [300px]</Button>
      </Tooltip>
      <CustomWidthTooltip title={longText}>
        <Button sx={{ m: 1 }}>Custom Width [500px]</Button>
      </CustomWidthTooltip>
      <NoMaxWidthTooltip title={longText}>
        <Button sx={{ m: 1 }}>No wrapping</Button>
      </NoMaxWidthTooltip>
    </div>
  );
}
```
:::

## 操作できるツールチップ（Interactive）

ツールチップは既定で操作できます（[WCAG 2.2の達成基準1.4.13](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html)を満たすためです）。`leaveDelay`の時間が過ぎる前に利用者がツールチップにホバーすると、ツールチップは閉じません。`disableInteractive`を渡すと、この動きを無効にできます（その場合、レベルAAに必要なこの達成基準を満たさなくなります）。

デモ「NonInteractiveTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#interactive)）

![デモ「NonInteractiveTooltips」の画面](/images/mui-complete-manual/components/tooltips/NonInteractiveTooltips.png =700x)

```tsx
<Tooltip describeChild title="Add" disableInteractive>
  <Button>Not interactive</Button>
</Tooltip>
```

:::details NonInteractiveTooltips.tsx（コードの全体、10行）
```tsx:NonInteractiveTooltips.tsx
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';

export default function NonInteractiveTooltips() {
  return (
    <Tooltip describeChild title="Add" disableInteractive>
      <Button>Not interactive</Button>
    </Tooltip>
  );
}
```
:::

## 無効な要素（Disabled elements）

既定では、`<button>`のような無効な要素は利用者の操作に反応しないので、ホバーのような通常のイベントでは`Tooltip`が表示されません。無効な要素に対応するには、`span`のような簡単なラッパー要素を足します。

:::message alert
Safariで動かすには、ツールチップのラッパーの下に、displayがblockの要素かflexのアイテムが少なくとも1つ必要です。
:::

デモ「DisabledTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#disabled-elements)）

![デモ「DisabledTooltips」の画面](/images/mui-complete-manual/components/tooltips/DisabledTooltips.png =700x)

```tsx
<Tooltip describeChild title="You don't have permission to do this">
  <span>
    <Button disabled>A Disabled Button</Button>
  </span>
</Tooltip>
```

:::details DisabledTooltips.tsx（コードの全体、12行）
```tsx:DisabledTooltips.tsx
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';

export default function DisabledTooltips() {
  return (
    <Tooltip describeChild title="You don't have permission to do this">
      <span>
        <Button disabled>A Disabled Button</Button>
      </span>
    </Tooltip>
  );
}
```
:::

:::message alert
`ButtonBase`を継承したMaterial UIのコンポーネントではないもの（たとえばネイティブの`<button>`要素）を包む場合は、無効のときに、その要素にCSSのプロパティー「pointer-events: none;」も足してください。
:::

```jsx
<Tooltip describeChild title="You don't have permission to do this">
  <span>
    <button disabled={disabled} style={disabled ? { pointerEvents: 'none' } : {}}>
      A disabled button
    </button>
  </span>
</Tooltip>
```

## トランジション（Transitions）

別のトランジションを使うには、`slots.transition`と`slotProps.transition`を使います。

デモ「TransitionsTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#transitions)）

![デモ「TransitionsTooltips」の画面](/images/mui-complete-manual/components/tooltips/TransitionsTooltips.png =700x)

```tsx:TransitionsTooltips.tsx
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import Fade from '@mui/material/Fade';
import Zoom from '@mui/material/Zoom';

export default function TransitionsTooltips() {
  return (
    <div>
      <Tooltip describeChild title="Add">
        <Button>Grow</Button>
      </Tooltip>
      <Tooltip
        describeChild
        title="Add"
        slots={{
          transition: Fade,
        }}
        slotProps={{
          transition: { timeout: 600 },
        }}
      >
        <Button>Fade</Button>
      </Tooltip>
      <Tooltip
        describeChild
        title="Add"
        slots={{
          transition: Zoom,
        }}
      >
        <Button>Zoom</Button>
      </Tooltip>
    </div>
  );
}
```

## カーソルを追う（Follow cursor）

`followCursor={true}`を設定すると、ツールチップがカーソルを追うようにできます。

デモ「FollowCursorTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#follow-cursor)）

![デモ「FollowCursorTooltips」の画面](/images/mui-complete-manual/components/tooltips/FollowCursorTooltips.png =700x)

```tsx
<Tooltip describeChild title="You don't have permission to do this" followCursor>
  <Box sx={{ bgcolor: 'text.disabled', color: 'background.paper', p: 2 }}>
    Disabled Action
  </Box>
</Tooltip>
```

:::details FollowCursorTooltips.tsx（コードの全体、12行）
```tsx:FollowCursorTooltips.tsx
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';

export default function FollowCursorTooltips() {
  return (
    <Tooltip describeChild title="You don't have permission to do this" followCursor>
      <Box sx={{ bgcolor: 'text.disabled', color: 'background.paper', p: 2 }}>
        Disabled Action
      </Box>
    </Tooltip>
  );
}
```
:::

## 仮想の要素（Virtual element）

独自の配置を実装する必要があるときは、`anchorEl` propを使えます。`anchorEl` propの値には、偽のDOM要素への参照を渡せます。[`VirtualElement`](https://github.com/floating-ui/popper-docs/blob/main/docs/v2/virtual-elements.md)の形をしたオブジェクトを作る必要があります。

デモ「AnchorElTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#virtual-element)）

![デモ「AnchorElTooltips」の画面](/images/mui-complete-manual/components/tooltips/AnchorElTooltips.png =700x)

:::details AnchorElTooltips.tsx（コード、53行）
```tsx:AnchorElTooltips.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tooltip from '@mui/material/Tooltip';
import type { Instance } from '@popperjs/core';

export default function AnchorElTooltips() {
  const positionRef = React.useRef<{ x: number; y: number }>({
    x: 0,
    y: 0,
  });
  const popperRef = React.useRef<Instance>(null);
  const areaRef = React.useRef<HTMLDivElement>(null);

  const handleMouseMove = (event: React.MouseEvent) => {
    positionRef.current = { x: event.clientX, y: event.clientY };

    if (popperRef.current != null) {
      popperRef.current.update();
    }
  };

  return (
    <Tooltip
      describeChild
      title="Add"
      placement="top"
      arrow
      slotProps={{
        popper: {
          popperRef,
          anchorEl: {
            getBoundingClientRect: () => {
              return new DOMRect(
                positionRef.current.x,
                areaRef.current!.getBoundingClientRect().y,
                0,
                0,
              );
            },
          },
        },
      }}
    >
      <Box
        ref={areaRef}
        onMouseMove={handleMouseMove}
        sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', p: 2 }}
      >
        Hover
      </Box>
    </Tooltip>
  );
}
```
:::

## 表示と非表示（Showing and hiding）

ツールチップは通常、利用者のマウスが要素にホバーするとすぐに表示され、マウスが離れるとすぐに隠れます。`enterDelay`と`leaveDelay`のpropsで、表示や非表示に遅れを付けられます。

モバイルでは、利用者が要素を長押しするとツールチップが表示され、1500ms後に隠れます。この機能は`disableTouchListener` propで無効にできます。

デモ「DelayTooltips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-tooltip/#showing-and-hiding)）

![デモ「DelayTooltips」の画面](/images/mui-complete-manual/components/tooltips/DelayTooltips.png =700x)

```tsx
<Tooltip describeChild title="Add" enterDelay={500} leaveDelay={200}>
  <Button>[500ms, 200ms]</Button>
</Tooltip>
```

:::details DelayTooltips.tsx（コードの全体、10行）
```tsx:DelayTooltips.tsx
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';

export default function DelayTooltips() {
  return (
    <Tooltip describeChild title="Add" enterDelay={500} leaveDelay={200}>
      <Button>[500ms, 200ms]</Button>
    </Tooltip>
  );
}
```
:::

## アクセシビリティ（Accessibility）

（WAI-ARIA：https://www.w3.org/WAI/ARIA/apg/patterns/tooltip/）

ツールチップは、すべての利用者が表示させられるように、フォーカスでき、ホバーできる、表示のきっかけの要素（ボタンなど）を包むようにします。ツールチップは表示されると、自動できっかけの要素に結び付きます。きっかけの要素には、ツールチップの内容がラベルか説明として付きます。ただし、ツールチップの内容を、途中で切れた内容の全文の代わりとして使わないでください。

# APIリファレンス

## Tooltip API

ReactのTooltipコンポーネントのAPIリファレンスです。このモジュールが公開するprops、CSS、そのほかのAPIを説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Tooltip](#%E3%83%84%E3%83%BC%E3%83%AB%E3%83%81%E3%83%83%E3%83%97%EF%BC%88tooltip%EF%BC%89)

### インポート（Import）
```jsx
import Tooltip from '@mui/material/Tooltip';
// or
import { Tooltip } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | ツールチップの基準になる要素です。この要素は[refを保持できる必要があります](https://mui.com/material-ui/guides/composition/#caveat-with-refs)。 |
| arrow | bool | false | trueの場合、ツールチップに矢印を加えます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| describeChild | bool | false | titleがアクセシブルな説明として働く場合はtrueにします。既定では、titleは子要素のアクセシブルなラベルとして働きます。 |
| disableFocusListener | bool | false | focus-visibleのイベントに反応しません。 |
| disableHoverListener | bool | false | ホバーのイベントに反応しません。 |
| disableInteractive | bool | false | ツールチップを操作できないものにします。つまり、leaveDelayが切れる前に利用者がツールチップの上にホバーしても、ツールチップは閉じます。 |
| disableTouchListener | bool | false | 長押しのタッチイベントに反応しません。 |
| enterDelay | number | 100 | ツールチップを表示するまでに待つミリ秒数です。このpropはタッチしたときの遅延（enterTouchDelay）には影響しません。 |
| enterNextDelay | number | 0 | 直前にツールチップが開かれていたときに、ツールチップを表示するまでに待つミリ秒数です。 |
| enterTouchDelay | number | 700 | ツールチップを表示するまでに、利用者が要素に触れ続ける必要があるミリ秒数です。 |
| followCursor | bool | false | trueの場合、包まれた要素の上でツールチップがカーソルに付いて動きます。 |
| id | string | \- | このpropはアクセシビリティのロジックの実装に使います。このpropを指定しない場合は、ランダムに生成したidを使います。 |
| leaveDelay | number | 0 | ツールチップを隠すまでに待つミリ秒数です。このpropはタッチを離したときの遅延（leaveTouchDelay）には影響しません。 |
| leaveTouchDelay | number | 1500 | 利用者が要素に触れるのをやめてから、ツールチップを隠すまでのミリ秒数です。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent) => voidevent: コールバックの元になったイベントです。 |
| onOpen | func | \- | コンポーネントが開くよう求めたときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent) => voidevent: コールバックの元になったイベントです。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| placement | 'auto-end'\| 'auto-start'\| 'auto'\| 'bottom-end'\| 'bottom-start'\| 'bottom'\| 'left-end'\| 'left-start'\| 'left'\| 'right-end'\| 'right-start'\| 'right'\| 'top-end'\| 'top-start'\| 'top' | 'bottom' | ツールチップの配置です。 |
| slotProps | { arrow?: func\| object, popper?: func\| object, tooltip?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { arrow?: elementType, popper?: elementType, tooltip?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| title | node | \- | ツールチップのタイトルです。長さ0の文字列、undefined、null、falseのタイトルは表示されません。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTooltip`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| popper | .MuiTooltip-popper | Popper | popperに使うコンポーネントです。 |
| transition |  | Grow | トランジションに使うコンポーネントです。[このガイドに沿って](https://mui.com/material-ui/transitions/#transition-slots)、このコンポーネントの要件を確かめてください。 |
| tooltip | .MuiTooltip-tooltip |  | ツールチップに使うコンポーネントです。 |
| arrow | .MuiTooltip-arrow |  | 矢印に使うコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTooltip-popperArrow | popperArrow | arrow={true}の場合に、Popperコンポーネントに適用されるスタイルです。 |
| .MuiTooltip-popperClose | popperClose | ツールチップが開いていない場合に、Popperコンポーネントに適用されるスタイルです。 |
| .MuiTooltip-popperInteractive | popperInteractive | disableInteractive={true}でない場合に、Popperコンポーネントに適用されるスタイルです。 |
| .MuiTooltip-tooltipArrow | tooltipArrow | arrow={true}の場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |
| .MuiTooltip-tooltipPlacementBottom | tooltipPlacementBottom | placementが"bottom"を含む場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |
| .MuiTooltip-tooltipPlacementLeft | tooltipPlacementLeft | placementが"left"を含む場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |
| .MuiTooltip-tooltipPlacementRight | tooltipPlacementRight | placementが"right"を含む場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |
| .MuiTooltip-tooltipPlacementTop | tooltipPlacementTop | placementが"top"を含む場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |
| .MuiTooltip-touch | touch | タッチでツールチップが開かれた場合に、ツールチップ（ラベルのラッパー）の要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Tooltip/Tooltip.js)を見ることを検討してください。

## Typography API

ReactのTypographyコンポーネントのAPIリファレンスです。このモジュールが公開するprops、CSS、そのほかのAPIを説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Breadcrumbs](https://mui.com/material-ui/react-breadcrumbs/)
- [Menubar](https://mui.com/material-ui/react-menubar/)
- [Typography](#%E3%82%BF%E3%82%A4%E3%83%9D%E3%82%B0%E3%83%A9%E3%83%95%E3%82%A3%EF%BC%88typography%EF%BC%89)

### インポート（Import）
```jsx
import Typography from '@mui/material/Typography';
// or
import { Typography } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| align | 'center'\| 'inherit'\| 'justify'\| 'left'\| 'right' | 'inherit' | コンポーネントのtext-alignを設定します。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| color | 'primary'\| 'secondary'\| 'success'\| 'error'\| 'info'\| 'warning'\| 'textPrimary'\| 'textSecondary'\| 'textDisabled'\| string | \- | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| gutterBottom | bool | false | trueの場合、テキストの下にmarginを付けます。 |
| noWrap | bool | false | trueの場合、テキストを折り返さず、はみ出した部分を省略記号で切り詰めます。テキストのはみ出しは、blockやinline-blockの要素でだけ起きる点に注意してください（はみ出すには要素に幅が必要です）。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'body1'\| 'body2'\| 'button'\| 'caption'\| 'h1'\| 'h2'\| 'h3'\| 'h4'\| 'h5'\| 'h6'\| 'inherit'\| 'overline'\| 'subtitle1'\| 'subtitle2'\| string | 'body1' | テーマのタイポグラフィのスタイルを適用します。 |
| variantMapping | object | { h1: 'h1', h2: 'h2', h3: 'h3', h4: 'h4', h5: 'h5', h6: 'h6', subtitle1: 'h6', subtitle2: 'h6', body1: 'p', body2: 'p', inherit: 'p', } | このコンポーネントは、variant propの値をそれぞれのHTML要素の種類に対応させます。たとえばsubtitle1は<h6>です。この対応を変えたい場合は、独自の対応を渡せます。または、component propを使えます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiTypography`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiTypography-alignCenter | alignCenter | align="center"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-alignJustify | alignJustify | align="justify"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-alignLeft | alignLeft | align="left"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-alignRight | alignRight | align="right"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-body1 | body1 | variant="body1"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-body2 | body2 | variant="body2"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-button | button | variant="button"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-caption | caption | variant="caption"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-gutterBottom | gutterBottom | gutterBottom={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h1 | h1 | variant="h1"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h2 | h2 | variant="h2"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h3 | h3 | variant="h3"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h4 | h4 | variant="h4"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h5 | h5 | variant="h5"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-h6 | h6 | variant="h6"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-inherit | inherit | variant="inherit"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-noWrap | noWrap | nowrap={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-overline | overline | variant="overline"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-root | root | ルート要素に適用されるスタイルです。 |
| .MuiTypography-subtitle1 | subtitle1 | variant="subtitle1"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiTypography-subtitle2 | subtitle2 | variant="subtitle2"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Typography/Typography.js)を見ることを検討してください。
