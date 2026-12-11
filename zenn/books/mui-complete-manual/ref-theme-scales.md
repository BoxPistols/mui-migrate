---
title: "カスタマイズ：余白・ブレークポイント・コンテナクエリ・形・z-index・密度・トランジション"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Spacing](https://mui.com/material-ui/customization/spacing/)
- [Breakpoints](https://mui.com/material-ui/customization/breakpoints/)
- [Container queries](https://mui.com/material-ui/customization/container-queries/)
- [Shape](https://mui.com/material-ui/customization/shape/)
- [z-index](https://mui.com/material-ui/customization/z-index/)
- [Density](https://mui.com/material-ui/customization/density/)
- [Transitions](https://mui.com/material-ui/customization/transitions/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# スペーシング（Spacing）

theme.spacing()のヘルパーを使い、UIの要素の間に一貫したスペーシングを作ります。

Material UIは、既定で[推奨されている8pxの倍率](https://m2.material.io/design/layout/understanding-layout.html)を使います。

```js
const theme = createTheme();

theme.spacing(2); // `${8 * 2}px` = '16px'
```

:::message
【この本の注釈】このページの要点
- `theme.spacing(n)`は、既定で`8 * n`pxを返します
- テーマの`spacing`には、数・関数・配列のどれかを渡して変換の仕方を変えられます
- 配列で決めると、`0.5`や負の数、`'auto'`などを扱えないので、必要なら関数で書きます
- `theme.spacing()`は引数を4つまで受け取り、`'auto'`のような文字列も混ぜられます
:::

## 独自のスペーシング（Custom spacing）

スペーシングの変換の仕方は、次のどれかを渡して変えられます。

- 数

```js
const theme = createTheme({
  spacing: 4,
});

theme.spacing(2); // `${4 * 2}px` = '8px'
```

- 関数

```js
const theme = createTheme({
  spacing: (factor) => `${0.25 * factor}rem`, // (Bootstrap strategy)
});

theme.spacing(2); // = 0.25 * 2rem = 0.5rem = 8px
```

- 配列

```js
const theme = createTheme({
  spacing: [0, 4, 8, 16, 32, 64],
});

theme.spacing(2); // = '8px'
```

::::message alert
スペーシングを配列で決めたときは、配列の添え字として使われる正の整数でしか動かないことに注意してください。<br />
`theme.spacing()`のヘルパーが受け取れるすべての呼び出し方には対応しません。たとえば、`theme.spacing(0.5)`、`theme.spacing(-1)`、`theme.spacing(1, 'auto')`は使えません。

どうしても配列のスペーシングを使う必要があるときは、`theme.spacing()`のヘルパーのすべての呼び出し方を扱える関数の形で書くことを検討してください。

:::details　スペーシングの関数の例

```tsx
const spacings = [0, 4, 8, 16, 32, 64];

const theme = createTheme({
  spacing: (factor: number | 'auto' = 1) => {
    if (factor === 'auto') {
      return 'auto';
    }
    const sign = factor >= 0 ? 1 : -1;
    const factorAbs = Math.min(Math.abs(factor), spacings.length - 1);
    if (Number.isInteger(factor)) {
      return spacings[factorAbs] * sign;
    }
    return interpolate(factorAbs, spacings) * sign;
  },
});

const interpolate = (value: number, array: readonly number[]) => {
  const floor = Math.floor(value);
  const ceil = Math.ceil(value);
  const diff = value - floor;
  return array[floor] + (array[ceil] - array[floor]) * diff;
};
```

:::

::::

## 複数の引数（Multiple arity）

`theme.spacing()`のヘルパーは、引数を4つまで受け取ります。引数を使うと、決まりきった記述を減らせます。

```diff
-padding: `${theme.spacing(1)} ${theme.spacing(2)}`, // '8px 16px'
+padding: theme.spacing(1, 2), // '8px 16px'
```

文字列の値を混ぜることもできます。

```js
margin: theme.spacing(1, 'auto'), // '8px auto'
```

# ブレークポイント（Breakpoints）

さまざまな場面でブレークポイントを使えるようにするAPIです。

最適なユーザー体験のために、Material Designのインターフェースは、さまざまなブレークポイントでレイアウトを変えられる必要があります。Material UIは、元の[仕様](https://m2.material.io/design/layout/responsive-layout-grid.html#breakpoints)を簡略化した実装を使っています。

ブレークポイントは、さまざまなコンポーネントの内部で、レスポンシブにするために使われています。また、[Grid](https://mui.com/material-ui/react-grid/)コンポーネントを通して、アプリケーションのレイアウトを制御するのにも使えます。

:::message
【この本の注釈】このページの要点
- 既定のブレークポイントは`xs`（0px）、`sm`（600px）、`md`（900px）、`lg`（1200px）、`xl`（1536px）の5つです
- `theme.breakpoints`の`up`・`down`・`only`・`not`・`between`で、メディアクエリの文字列を作れます
- `theme.breakpoints.values`で値や名前を変えられます。既定の値を変えるときはすべてを指定します
- TypeScriptで独自の名前を使うときは、`BreakpointOverrides`をモジュール拡張で広げます
:::

## 既定のブレークポイント（Default breakpoints）

各ブレークポイント（キー）は、固定の画面の幅（値）に対応します。

- 「xs」、extra-small：0px
- 「sm」、small：600px
- 「md」、medium：900px
- 「lg」、large：1200px
- 「xl」、extra-large：1536px

これらの値は[カスタマイズ](#%E7%8B%AC%E8%87%AA%E3%81%AE%E3%83%96%E3%83%AC%E3%83%BC%E3%82%AF%E3%83%9D%E3%82%A4%E3%83%B3%E3%83%88%EF%BC%88custom-breakpoints%EF%BC%89)できます。

## CSSのメディアクエリ（CSS Media Queries）

CSSのメディアクエリは、UIをレスポンシブにするための標準的な方法です。テーマは、そのためにスタイルの補助の関数を5つ用意しています。

- [theme.breakpoints.up(key)](#theme.breakpoints.up(key)-%3D%3E-media-query)
- [theme.breakpoints.down(key)](#theme.breakpoints.down(key)-%3D%3E-media-query)
- [theme.breakpoints.only(key)](#theme.breakpoints.only(key)-%3D%3E-media-query)
- [theme.breakpoints.not(key)](#theme.breakpoints.not(key)-%3D%3E-media-query)
- [theme.breakpoints.between(start, end)](#theme.breakpoints.between(start%2C-end)-%3D%3E-media-query)

次のデモでは、画面の幅に応じて背景の色（赤、青、緑）を変えます。

```jsx
const styles = (theme) => ({
  root: {
    padding: theme.spacing(1),
    [theme.breakpoints.down('md')]: {
      backgroundColor: theme.palette.secondary.main,
    },
    [theme.breakpoints.up('md')]: {
      backgroundColor: theme.palette.primary.main,
    },
    [theme.breakpoints.up('lg')]: {
      backgroundColor: green[500],
    },
  },
});
```

デモ「MediaQuery」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/breakpoints/#css-media-queries)）

![デモ「MediaQuery」の画面](/images/mui-complete-manual/customization/breakpoints/MediaQuery.png =700x)

```tsx
<Root>
  <Typography>down(md): red</Typography>
  <Typography>up(md): blue</Typography>
  <Typography>up(lg): green</Typography>
</Root>
```

:::details MediaQuery.tsx（コードの全体、26行）
```tsx:MediaQuery.tsx
import { styled } from '@mui/material/styles';
import Typography from '@mui/material/Typography';
import { red, green, blue } from '@mui/material/colors';

const Root = styled('div')(({ theme }) => ({
  padding: theme.spacing(1),
  [theme.breakpoints.down('md')]: {
    backgroundColor: red[500],
  },
  [theme.breakpoints.up('md')]: {
    backgroundColor: blue[500],
  },
  [theme.breakpoints.up('lg')]: {
    backgroundColor: green[500],
  },
}));

export default function MediaQuery() {
  return (
    <Root>
      <Typography>down(md): red</Typography>
      <Typography>up(md): blue</Typography>
      <Typography>up(lg): green</Typography>
    </Root>
  );
}
```
:::

## JavaScriptのメディアクエリ（JavaScript Media Queries）

CSSだけでは足りないこともあります。ブレークポイントの値に応じて、JavaScriptでReactのレンダーのツリーを変えたい場合です。

### useMediaQueryのフック（useMediaQuery hook）

詳しくは[useMediaQuery](https://mui.com/material-ui/react-use-media-query/)のページを参照してください。

## 独自のブレークポイント（Custom breakpoints）

プロジェクトのブレークポイントは、テーマの`theme.breakpoints`の部分で定義します。

- [`theme.breakpoints.values`](https://mui.com/material-ui/customization/default-theme/?expand-path=$.breakpoints.values)：既定値は[上の値](#%E6%97%A2%E5%AE%9A%E3%81%AE%E3%83%96%E3%83%AC%E3%83%BC%E3%82%AF%E3%83%9D%E3%82%A4%E3%83%B3%E3%83%88%EF%BC%88default-breakpoints%EF%BC%89)です。キーは画面の名前で、値はそのブレークポイントが始まる最小の幅（min-width）です。
- `theme.breakpoints.unit`：既定値は`'px'`です。ブレークポイントの値に使う単位です。
- `theme.breakpoints.step`：既定値は`5`です。ブレークポイントの境界を含めない形にするために使う増分を、100で割ったものです。たとえば`{ step: 5 }`は、`down(500)`が`'(max-width: 499.95px)'`になることを意味します。

既定のブレークポイントの値を変える場合は、すべての値を指定する必要があります。

```jsx
const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
});
```

ブレークポイントの数は自由に増やしたり減らしたりでき、名前もプロジェクトに合わせて好きに付けられます。

```js
const theme = createTheme({
  breakpoints: {
    values: {
      mobile: 0,
      tablet: 640,
      laptop: 1024,
      desktop: 1200,
    },
  },
});
```

TypeScriptを使っている場合は、テーマが上の値を受け付けるように、[モジュール拡張](https://mui.com/material-ui/guides/typescript/#customization-of-theme)も使う必要があります。

```ts
declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xs: false; // removes the `xs` breakpoint
    sm: false;
    md: false;
    lg: false;
    xl: false;
    mobile: true; // adds the `mobile` breakpoint
    tablet: true;
    laptop: true;
    desktop: true;
  }
}
```

## API

### `theme.breakpoints.up(key) => media query`

#### 引数（Arguments）

1. `key`（string | number）：ブレークポイントのキー（`xs`、`sm`など）か、pxで表した画面の幅の数値です。

#### 返り値（Returns）

`media query`：ほとんどのスタイルの手段でそのまま使えるメディアクエリの文字列です。ブレークポイントのキーが表す画面の大きさ以上（その値を含む）の画面の幅に一致します。

#### 例（Examples）

```js
const styles = (theme) => ({
  root: {
    backgroundColor: 'blue',
    // Match [md, ∞)
    //       [900px, ∞)
    [theme.breakpoints.up('md')]: {
      backgroundColor: 'red',
    },
  },
});
```

### `theme.breakpoints.down(key) => media query`

#### 引数（Arguments）

1. `key`（string | number）：ブレークポイントのキー（`xs`、`sm`など）か、pxで表した画面の幅の数値です。

#### 返り値（Returns）

`media query`：ほとんどのスタイルの手段でそのまま使えるメディアクエリの文字列です。ブレークポイントのキーが表す画面の大きさ未満（その値を含まない）の画面の幅に一致します。

#### 例（Examples）

```js
const styles = (theme) => ({
  root: {
    backgroundColor: 'blue',
    // Match [0, md)
    //       [0, 900px)
    [theme.breakpoints.down('md')]: {
      backgroundColor: 'red',
    },
  },
});
```

### `theme.breakpoints.only(key) => media query`

#### 引数（Arguments）

1. `key`（string）：ブレークポイントのキー（`xs`、`sm`など）です。

#### 返り値（Returns）

`media query`：ほとんどのスタイルの手段でそのまま使えるメディアクエリの文字列です。ブレークポイントのキーが表す画面の大きさ（その値を含む）から始まり、次のブレークポイントのキーが表す画面の大きさ（その値を含まない）で終わる画面の幅に一致します。

#### 例（Examples）

```js
const styles = (theme) => ({
  root: {
    backgroundColor: 'blue',
    // Match [md, md + 1)
    //       [md, lg)
    //       [900px, 1200px)
    [theme.breakpoints.only('md')]: {
      backgroundColor: 'red',
    },
  },
});
```

### `theme.breakpoints.not(key) => media query`

#### 引数（Arguments）

1. `key`（string）：ブレークポイントのキー（`xs`、`sm`など）です。

#### 返り値（Returns）

`media query`：ほとんどのスタイルの手段でそのまま使えるメディアクエリの文字列です。ブレークポイントのキーが表す画面の大きさ（その値を含まない）で終わり、次のブレークポイントのキーが表す画面の大きさ（その値を含む）から始まる画面の幅に一致します。

#### 例（Examples）

```js
const styles = (theme) => ({
  root: {
    backgroundColor: 'blue',
    // Match [xs, md) and [md + 1, ∞)
    //       [xs, md) and [lg, ∞)
    //       [0px, 900px) and [1200px, ∞)
    [theme.breakpoints.not('md')]: {
      backgroundColor: 'red',
    },
  },
});
```

### `theme.breakpoints.between(start, end) => media query`

#### 引数（Arguments）

1. `start`（string）：ブレークポイントのキー（`xs`、`sm`など）か、pxで表した画面の幅の数値です。
2. `end`（string）：ブレークポイントのキー（`xs`、`sm`など）か、pxで表した画面の幅の数値です。

:::message
【この本の注釈】補足：原文では`start`と`end`の型を「string」としていますが、説明のとおり数値も渡せます。v9.6.0の型では、どちらも`Breakpoint | number`です（根拠：`@mui/system`の`createBreakpoints.d.ts`の型）。
:::

#### 返り値（Returns）

`media query`：ほとんどのスタイルの手段でそのまま使えるメディアクエリの文字列です。第1引数のブレークポイントのキーが表す画面の大きさ以上（その値を含む）で、第2引数のブレークポイントのキーが表す画面の大きさ未満（その値を含まない）の画面の幅に一致します。

#### 例（Examples）

```js
const styles = (theme) => ({
  root: {
    backgroundColor: 'blue',
    // Match [sm, md)
    //       [600px, 900px)
    [theme.breakpoints.between('sm', 'md')]: {
      backgroundColor: 'red',
    },
  },
});
```

## 既定値（Default values）

ブレークポイントの既定値は、[テーマのエクスプローラー](https://mui.com/material-ui/customization/default-theme/?expand-path=$.breakpoints)で調べるか、このページで開発者ツールのコンソールを開いて（`window.theme.breakpoints`）確かめられます。

# コンテナクエリ（Container queries）

Material UIは、テーマのブレークポイントをもとにCSSのコンテナクエリを作るユーティリティ関数を提供しています。

:::message
【この本の注釈】このページの要点
- `theme.containerQueries`には、`theme.breakpoints`と同じメソッド（`up`、`down`、`only`、`between`、`not`）があり、`@container`のクエリを返します
- 祖先の要素のどれかに、CSSのコンテナの種類（`container-type`）を指定しておく必要があります
- `theme.containerQueries('sidebar')`のように名前を渡すと、名前付きのコンテナを対象にできます
- `sx` propでは、`@<size>`や`@<size>/<name>`の短い書き方を使えます。単位の無い値は`px`になり、単位はそろえる必要があります
:::

## 使い方（Usage）

[CSSのコンテナクエリ](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries)を作るには、`theme.containerQueries`を、[`theme.breakpoints`](#api)にあるどのメソッドとも組み合わせて使えます。値は、単位の無い数値（この場合はピクセルとしてレンダーされます）、文字列、ブレークポイントのキーのどれでもかまいません。たとえば次のとおりです。

```js
theme.containerQueries.up('sm'); // => '@container (min-width: 600px)'
```

デモ「BasicContainerQueries」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/container-queries/#usage)）

![デモ「BasicContainerQueries」の画面](/images/mui-complete-manual/customization/container-queries/BasicContainerQueries.png =700x)

:::details BasicContainerQueries.tsx（コード、91行）
```tsx:BasicContainerQueries.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import ResizableDemo from './ResizableDemo';

const DynamicCard = styled(Card)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  [theme.containerQueries.up(350)]: {
    flexDirection: 'row',
  },
}));

const Image = styled('img')(({ theme }) => ({
  alignSelf: 'stretch',
  aspectRatio: '16 / 9',
  objectFit: 'cover',
  width: '100%',
  maxHeight: 160,
  transition: '0.4s',
  [theme.containerQueries.up(350)]: {
    maxWidth: '36%',
    maxHeight: 'initial',
  },
  [theme.containerQueries.up(500)]: {
    maxWidth: 240,
  },
}));

const Content = styled(CardContent)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
  padding: theme.spacing(2),
  flex: 'auto',
  transition: 'padding 0.4s',
  [theme.containerQueries.up(500)]: {
    padding: theme.spacing(3),
  },
}));

export default function BasicContainerQueries() {
  return (
    <ResizableDemo>
      <Box
        sx={{
          overflow: 'auto',
          resize: 'horizontal',
          width: 400,
          maxWidth: 'min(80vw, 600px)',
          containerType: 'inline-size', // required for container queries
        }}
      >
        <DynamicCard variant="outlined">
          <Image
            alt="The house from the offer."
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&w=350&dpr=2"
          />
          <Content>
            <div>
              <Typography
                component="div"
                sx={{ color: 'text.secondary', fontSize: '0.875rem' }}
              >
                123 Main St, Phoenix AZ
              </Typography>
              <Typography
                component="div"
                sx={{
                  color: 'primary.main',
                  fontSize: '1.125rem',
                  fontWeight: 'bold',
                }}
              >
                $280,000 — $310,000
              </Typography>
            </div>
            <Chip
              size="small"
              label="Confidence score: 85%"
              sx={{ p: 0, width: 'fit-content' }}
            />
          </Content>
        </DynamicCard>
      </Box>
    </ResizableDemo>
  );
}
```
:::

:::message
祖先の要素のどれかに、CSSのコンテナの種類を指定しておく必要があります。
:::

### 名前付きのコンテナの文脈（Named containment contexts）

[コンテナの文脈](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Containment/Container_queries#naming_containment_contexts)を参照するには、コンテナの名前を渡して`containerQueries`メソッドを呼び出します。返り値から、ブレークポイントのすべてのメソッドを使えます。

```js
theme.containerQueries('sidebar').up('500px'); // => '@container sidebar (min-width: 500px)'
```

## 短い書き方（Shorthand syntax）

`sx` propでスタイルを足すときは、`@<size>`または`@<size>/<name>`の書き方を使うと、テーマを参照せずにコンテナクエリを当てられます。

- `<size>`：幅、またはブレークポイントのキー。
- `<name>`（省略可）：名前付きのコンテナの文脈。

デモ「SxPropContainerQueries」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/container-queries/#shorthand-syntax)）

![デモ「SxPropContainerQueries」の画面](/images/mui-complete-manual/customization/container-queries/SxPropContainerQueries.png =700x)

:::details SxPropContainerQueries.tsx（コード、91行）
```tsx:SxPropContainerQueries.tsx
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import ResizableDemo from './ResizableDemo';

export default function SxPropContainerQueries() {
  return (
    <ResizableDemo>
      <Box
        sx={{
          overflow: 'auto',
          resize: 'horizontal',
          width: 400,
          maxWidth: 'min(80vw, 600px)',
          containerType: 'inline-size', // required for container queries
        }}
      >
        <Card
          variant="outlined"
          sx={{
            display: 'flex',
            flexDirection: {
              '@': 'column',
              '@350': 'row',
            },
          }}
        >
          <Box
            component="img"
            alt="The house from the offer."
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&w=350&dpr=2"
            sx={{
              alignSelf: 'stretch',
              aspectRatio: '16 / 9',
              objectFit: 'cover',
              width: '100%',
              maxHeight: {
                '@': 160,
                '@350': 'initial',
              },
              maxWidth: {
                '@350': '36%',
                '@500': 240,
              },
              transition: '0.4s',
            }}
          />
          <CardContent
            sx={{
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
              padding: {
                '@': 2,
                '@500': 3,
              },
              flex: 'auto',
              transition: 'padding 0.4s',
            }}
          >
            <div>
              <Typography
                component="div"
                sx={{ color: 'text.secondary', fontSize: '0.875rem' }}
              >
                123 Main St, Phoenix AZ
              </Typography>
              <Typography
                component="div"
                sx={{
                  color: 'primary.main',
                  fontSize: '1.125rem',
                  fontWeight: 'bold',
                }}
              >
                $280,000 — $310,000
              </Typography>
            </div>
            <Chip
              size="small"
              label="Confidence score: 85%"
              sx={{ p: 0, width: 'fit-content' }}
            />
          </CardContent>
        </Card>
      </Box>
    </ResizableDemo>
  );
}
```
:::

### 注意点（Caveats）

- 単位の無い値に`@`を付けると`px`としてレンダーされます。そのため、`@500`は`@500px`と同じです。
- 数値の無い`@`は`0px`としてレンダーされます。
- 次のように、コンテナクエリの単位はそろえる必要があります（大きさを書く順番は問いません）。

  ```js
  // ✅ These container queries will be sorted correctly.
  padding: {
    '@40em': 4,
    '@20em': 2,
    '@': 0,
  }

  // ❌ These container queries won't be sorted correctly
  //    because 40em is typically greater than 50px
  //    and the units don't match.
  padding: {
    '@40em': 4,
    '@50': 2,
    '@': 0,
  }
  ```

## API

CSSのコンテナクエリは、[ブレークポイントのAPI](#api)にあるすべてのメソッドに対応しています。

```js
// For default breakpoints
theme.containerQueries.up('sm'); // => '@container (min-width: 600px)'
theme.containerQueries.down('md'); // => '@container (max-width: 900px)'
theme.containerQueries.only('md'); // => '@container (min-width: 600px) and (max-width: 900px)'
theme.containerQueries.between('sm', 'lg'); // => '@container (min-width: 600px) and (max-width: 1200px)'
theme.containerQueries.not('sm'); // => '@container (max-width: 600px)'
```

# 形（Shape）

shapeは、コンポーネントの角丸の半径を制御するためのデザイントークンです。

`shape`には`borderRadius`というプロパティが1つだけあり、既定値は`4px`です。いくつかのコンポーネントがこの値を使い、ライブラリ全体で角丸の半径をそろえています。

:::message
【この本の注釈】このページの要点
- `theme.shape`の既定のプロパティは`borderRadius`だけで、既定値は`4px`です
- テーマの`shape`に、`borderRadiusSm`のような独自のプロパティを足せます
- TypeScriptで独自のプロパティを足すときは、`Shape`と`ShapeOptions`のインターフェースをモジュール拡張で広げます
:::

## 独自の形（Custom shape）

独自の形を足すには、`shape`のキーを持つテーマを作ります。

```js
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  shape: {
    borderRadius: 8,
    borderRadiusSm: 4, // new property
    borderRadiusMd: 8, // new property
    borderRadiusLg: 16, // new property
    borderRadiusXl: 24, // new property
  },
});
```

:::message
【この本の注釈】補足：`borderRadius`の型は`number | string`です。既定のテーマでは数の`4`が入っており、本文の`4px`はこの値を指します（根拠：MUI v9.6.0の`@mui/system`の`createTheme/shape`の型と既定値）。
:::

### TypeScript

TypeScriptを使っているときは、[モジュール拡張](https://mui.com/material-ui/guides/typescript/#customization-of-theme)を使い、「新しい」形のプロパティをテーマに足す必要があります。

```ts
declare module '@mui/material/styles' {
  interface Shape {
    borderRadiusSm: number;
    borderRadiusMd: number;
    borderRadiusLg: number;
    borderRadiusXl: number;
  }

  interface ShapeOptions {
    borderRadiusSm?: number;
    borderRadiusMd?: number;
    borderRadiusLg?: number;
    borderRadiusXl?: number;
  }
}
```

# z-index

z-indexは、内容を並べる3つめの軸を与えて、レイアウトを制御しやすくするCSSのプロパティです。

Material UIのいくつかのコンポーネントは`z-index`を使っています。その値には、ドロワー、モーダル、スナックバー、ツールチップなどを正しく重ねるように設計された既定のz-indexの段階を使っています。

`z-index`の値は、衝突をなるべく避けられるように、十分に大きく固有の任意の数から始まります。

- mobile stepper：1000
- fab：1050
- speed dial：1050
- app bar：1100
- drawer：1200
- modal：1300
- snackbar：1400
- tooltip：1500

:::message
【この本の注釈】このページの要点
- Material UIのコンポーネントは、重なりの順を既定のz-indexの段階で決めています
- 値は1000（mobile stepper）から1500（tooltip）まで、コンポーネントの種類ごとに決まっています
- 値はテーマの`zIndex`のキーで変えられますが、1つだけ変えることは勧められていません
:::

:::message
【この本の注釈】補足：テーマの`zIndex`のキーの名前は、`mobileStepper`、`fab`、`speedDial`、`appBar`、`drawer`、`modal`、`snackbar`、`tooltip`です（根拠：MUI v9.6.0の型の`@mui/material/styles/zIndex.d.ts`）。
:::

これらの値はいつでもカスタマイズできます。値はテーマの[`zIndex`](https://mui.com/material-ui/customization/default-theme/?expand-path=$.zIndex)のキーにあります。個々の値だけを変えることは勧めません。1つを変える場合は、おそらくすべてを変える必要があります。

# 密度（Density）

Material UIのコンポーネントに密度を当てる方法です。

:::message
【この本の注釈】このページの要点
- 一部のコンポーネントは、propsで密度を高くできます
- 密度は、コンポーネントによって、スペーシングを狭くするか、サイズを小さくするかで当たります
- 対応するpropsは`size: 'small'`、`margin: 'dense'`、`dense: true`、`variant: 'dense'`などです
- テーマの`defaultProps`にまとめて書くと、すべてのコンポーネントの密度を高くできますが、アプリ全体に当てることは勧められていません
:::

## 密度を当てる（Applying density）

この節では、密度を当てる方法を説明します。考えられる使いどころや、アプリケーションで密度を使うときに考えておくべきことは扱いません。これらの話題は、マテリアルデザインのガイドラインにある[詳しいガイド](https://m2.material.io/design/layout/applying-density.html)で詳しく扱われています。

## 密度を実装する（Implementing density）

一部のコンポーネントでは、propsで高い密度を当てられます。それぞれのコンポーネントのページには、高い密度を当てたそのコンポーネントの例が少なくとも1つあります。

コンポーネントによって、密度はスペーシングを狭くするか、単にサイズを小さくするかで当てられます。

次のコンポーネントには、高い密度を当てるpropsがあります。

- [Button](https://mui.com/material-ui/api/button/)
- [Fab](https://mui.com/material-ui/api/fab/)
- [FilledInput](https://mui.com/material-ui/api/filled-input/)
- [FormControl](https://mui.com/material-ui/api/form-control/)
- [FormHelperText](https://mui.com/material-ui/api/form-helper-text/)
- [IconButton](https://mui.com/material-ui/api/icon-button/)
- [InputBase](https://mui.com/material-ui/api/input-base/)
- [InputLabel](https://mui.com/material-ui/api/input-label/)
- [ListItem](https://mui.com/material-ui/api/list-item/)
- [OutlinedInput](https://mui.com/material-ui/api/outlined-input/)
- [Table](https://mui.com/material-ui/api/table/)
- [TextField](https://mui.com/material-ui/api/text-field/)
- [Toolbar](https://mui.com/material-ui/api/toolbar/)

:::message
【この本の注釈】補足：バージョン9.6からは、ほとんどのコンポーネントを1つの共通のスペーシングの尺度に対応させる、実験的なテーマのエンハンサー`unstable_enhanceDensity`もあります（根拠：公式のEnhance densityのページ）。
:::

## テーマの密度を試す（Explore theme density）

このツールでは、スペーシングとコンポーネントのpropsで密度を当てられます。ページを見て回り、Material UIのコンポーネント全体の印象がどう変わるかを確かめられます。

高い密度を有効にすると、ドキュメントに独自のテーマが当たります。このテーマは見せるためだけのものです。利用者の使い心地を損なうおそれがあるので、このテーマをアプリケーション全体に当てるべきではありません。[マテリアルデザインのガイドライン](https://m2.material.io/design/layout/applying-density.html)には、密度を当てるべきでない場合の例があります。

このテーマは、次のオプションで設定しています。

```js
const theme = createTheme({
  components: {
    MuiButton: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiFilledInput: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiFormControl: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiFormHelperText: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiIconButton: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiInputBase: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiInputLabel: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiListItem: {
      defaultProps: {
        dense: true,
      },
    },
    MuiOutlinedInput: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiFab: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiTable: {
      defaultProps: {
        size: 'small',
      },
    },
    MuiTextField: {
      defaultProps: {
        margin: 'dense',
      },
    },
    MuiToolbar: {
      defaultProps: {
        variant: 'dense',
      },
    },
  },
});
```

デモ「DensityTool」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/density/#explore-theme-density)）

:::details DensityTool.js（コード、121行）
```jsx:DensityTool.js
import * as React from 'react';
import Box from '@mui/material/Box';
import Input from '@mui/material/Input';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import IncreaseIcon from '@mui/icons-material/AddCircleOutlined';
import DecreaseIcon from '@mui/icons-material/RemoveCircleOutlined';
import {
  DispatchContext,
  ThemeOptionsContext,
} from '@mui/internal-core-docs/ThemeContext';
import { useTranslate } from '@mui/internal-core-docs/i18n';
import { setDocsSpacing, resetDocsSpacing } from '@mui/internal-core-docs/branding';

const minSpacing = 0;
const maxSpacing = 20;

export default function DensityTool() {
  const [spacingUnit, setSpacingUnit] = React.useState(8);
  const dispatch = React.useContext(DispatchContext);
  const themeOptions = React.useContext(ThemeOptionsContext);
  const handleDensityChange = (event) => {
    dispatch({
      type: 'SET_DENSE',
      payload: event.target.checked,
    });
  };

  const handleSpacingChange = (event, value) => {
    let spacing = value || +event.target.value;

    //  If the entered value is greater than maxSpacing, setting up maxSpacing as value
    if (spacing > maxSpacing) {
      spacing = maxSpacing;
    }
    //  If the entered value is less than minSpacing, setting up minSpacing as value
    if (spacing < minSpacing) {
      spacing = minSpacing;
    }

    setSpacingUnit(spacing);
    setDocsSpacing(spacing);
  };

  const resetDensity = () => {
    setSpacingUnit(8);
    resetDocsSpacing();
    dispatch({ type: 'RESET_DENSITY' });
  };

  const t = useTranslate();

  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 2,
      }}
    >
      <FormControlLabel
        control={
          <Switch
            checked={themeOptions.dense}
            onChange={handleDensityChange}
            value="dense"
            color="secondary"
          />
        }
        label={t('useHighDensity')}
      />
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Typography id="input-slider" gutterBottom>
          {t('spacingUnit')}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            aria-label={t('decreaseSpacing')}
            onClick={() => {
              setSpacingUnit(spacingUnit - 1);
              setDocsSpacing(spacingUnit - 1);
            }}
            disabled={spacingUnit === minSpacing}
          >
            <DecreaseIcon />
          </IconButton>
          <Input
            value={spacingUnit}
            margin="dense"
            onChange={handleSpacingChange}
            inputProps={{
              step: 1,
              min: minSpacing,
              max: maxSpacing,
              type: 'number',
              'aria-labelledby': 'input-slider',
            }}
          />
          <IconButton
            aria-label={t('increaseSpacing')}
            onClick={() => {
              setSpacingUnit(spacingUnit + 1);
              setDocsSpacing(spacingUnit + 1);
            }}
            disabled={spacingUnit === maxSpacing}
          >
            <IncreaseIcon />
          </IconButton>
        </Box>
      </Box>
      <Button variant="contained" onClick={resetDensity}>
        {t('resetDensity')}
      </Button>
    </Box>
  );
}
```
:::

# トランジション（Transitions）

これらのテーマのヘルパーを使うと、独自のCSSのトランジションを作れます。長さやイージングなども変えられます。

:::message
【この本の注釈】このページの要点
- `theme.transitions.create()`は、CSSのプロパティと長さ・イージング・遅れから`transition`の値の文字列を作ります
- `theme.motion.reducedMotion`（v9.1.0から）で、動きを減らす挙動を`never`・`system`・`always`から選べます
- 独自のCSSのトランジションでは、動きを減らす上書きを自分で足します。個々のトランジションのコンポーネントは`disablePrefersReducedMotion`で対象から外せます
- テーマの`transitions.duration`と`transitions.easing`で、既定の長さとイージングを変えたり、足したりできます
:::

## API

### `theme.transitions.create(props, options) => transition`

#### 引数（Arguments）

1. `props`（_string_ | _string[]_）：既定は`['all']`です。トランジションさせるCSSのプロパティを1つ、またはその一覧を渡します。
2. `options`（_object_ [省略可]）：

- `options.duration`（_string_ | _number_ [省略可]）：既定は`theme.transitions.duration.standard`です。トランジションの長さを渡します。
- `options.easing`（_string_ [省略可]）：既定は`theme.transitions.easing.easeInOut`です。トランジションのイージングを渡します。
- `options.delay`（_string_ | _number_ [省略可]）：既定は`0`です。トランジションの遅れを渡します。

#### 戻り値（Returns）

`transition`：CSSのtransitionの値です。トランジションさせるすべてのCSSのプロパティを、指定した長さ・イージング・遅れと組み合わせたものです。

たとえば`theme.transitions.create(['background-color', 'transform'])`を呼ぶと、次のような文字列が返ります。

```js
'background-color 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,transform 300ms cubic-bezier(0.4, 0, 0.2, 1) 0ms';
```

UIの要素のトランジションをそろえるには、`theme.transitions.create()`ヘルパーを使います。

```js
theme.transitions.create(['background-color', 'transform']);
```

#### 例（Example）

デモ「TransitionHover」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/transitions/#theme-transitions-create-props-options-transition)）

![デモ「TransitionHover」の画面](/images/mui-complete-manual/customization/transitions/TransitionHover.png =700x)

```tsx
<ThemeProvider theme={customTheme}>
  <StyledAvatar>OP</StyledAvatar>
</ThemeProvider>
```

:::details TransitionHover.tsx（コードの全体、33行）
```tsx:TransitionHover.tsx
import { styled, createTheme, ThemeProvider } from '@mui/material/styles';
import { deepPurple } from '@mui/material/colors';
import Avatar from '@mui/material/Avatar';

const customTheme = createTheme({
  palette: {
    primary: {
      main: deepPurple[500],
    },
  },
});

const StyledAvatar = styled(Avatar)`
  ${({ theme }) => `
  cursor: pointer;
  background-color: ${theme.palette.primary.main};
  transition: ${theme.transitions.create(['background-color', 'transform'], {
    duration: theme.transitions.duration.standard,
  })};
  &:hover {
    background-color: ${theme.palette.secondary.main};
    transform: scale(1.3);
  }
  `}
`;

export default function TransitionHover() {
  return (
    <ThemeProvider theme={customTheme}>
      <StyledAvatar>OP</StyledAvatar>
    </ThemeProvider>
  );
}
```
:::

### `theme.transitions.getAutoHeightDuration(height) => duration`

#### 引数（Arguments）

1. `height`（_number_）：コンポーネントの高さです。

#### 戻り値（Returns）

`duration`：高さをもとに計算した長さです。

## 動きを減らす（Reduced motion）

v9.1.0から、動きを減らす挙動を`theme.motion.reducedMotion`で設定できます。

```js
const theme = createTheme({
  motion: {
    reducedMotion: 'system',
  },
});
```

使える値は次のとおりです。

- `never`（既定）：通常のトランジションの挙動を保ちます。
- `system`：利用者のOSが`prefers-reduced-motion: reduce`で求めているときだけ、動きを減らします。
- `always`：OSの設定にかかわらず、すべての利用者に対して動きを減らします。

この設定は、Collapse、Fade、Grow、Slide、ZoomなどのMaterial UIのトランジションのコンポーネントと、Accordion、Menu、Tabsなどのアニメーションを持つコンポーネントに効きます。

アプリの独自のCSSのトランジションでは、`theme.transitions.create()`を使い、動きを減らす上書きを直接足してください。

```js
const styles = {
  transition: theme.transitions.create(['background-color', 'transform']),
  ...(theme.motion.reducedMotion === 'always' && {
    transition: 'none',
  }),
  ...(theme.motion.reducedMotion === 'system' && {
    '@media (prefers-reduced-motion: reduce)': {
      transition: 'none',
    },
  }),
};
```

テーマが`system`か`always`を使っているときに、特定のトランジションのコンポーネントだけ通常の動きを保ちたい場合は、そのコンポーネントに`disablePrefersReducedMotion`を付けます。

```jsx
<Fade in disablePrefersReducedMotion>
  <div />
</Fade>
```

## 長さ（Durations）

長さの値の一部またはすべてを変えたり、（`create()`ヘルパーで使うための）独自の値を足したりできます。この例は既定の値（ミリ秒）をすべて示していますが、渡すのは変えたいキーや足したいキーだけで構いません。

```js
const theme = createTheme({
  transitions: {
    duration: {
      shortest: 150,
      shorter: 200,
      short: 250,
      // most basic recommended timing
      standard: 300,
      // this is to be used in complex animations
      complex: 375,
      // recommended when something is entering screen
      enteringScreen: 225,
      // recommended when something is leaving screen
      leavingScreen: 195,
    },
  },
});
```

:::message
【この本の注釈】補足：コードのコメントの意味は次のとおりです。`standard`はもっとも基本の推奨の長さ、`complex`は複雑なアニメーション用、`enteringScreen`は要素が画面に入るとき、`leavingScreen`は画面から出るときに推奨される長さです（根拠：公式のTransitionsのページ）。
:::

## イージング（Easings）

独自のCSSの`transition-timing-function`の値を渡して、イージングの値の一部またはすべてを変えたり、独自の値を足したりできます。

```js
const theme = createTheme({
  transitions: {
    easing: {
      // This is the most common easing curve.
      easeInOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
      // Objects enter the screen at full velocity from off-screen and
      // slowly decelerate to a resting point.
      easeOut: 'cubic-bezier(0.0, 0, 0.2, 1)',
      // Objects leave the screen at full velocity. They do not decelerate when off-screen.
      easeIn: 'cubic-bezier(0.4, 0, 1, 1)',
      // The sharp curve is used by objects that may return to the screen at any time.
      sharp: 'cubic-bezier(0.4, 0, 0.6, 1)',
    },
  },
});
```

:::message
【この本の注釈】補足：コードのコメントの意味は次のとおりです。`easeInOut`はもっともよく使う曲線です。`easeOut`は、画面の外から最大の速さで入り、止まる位置へ向けてゆっくり減速する動きに使います。`easeIn`は、最大の速さで画面から出ていき、画面の外でも減速しない動きに使います。`sharp`は、いつでも画面に戻りうる要素に使います（根拠：公式のTransitionsのページ）。
:::

## 参考（References）

Material UIに含まれるトランジションのコンポーネントは、[Transitions](https://mui.com/material-ui/transitions/)のページで確かめられます。
