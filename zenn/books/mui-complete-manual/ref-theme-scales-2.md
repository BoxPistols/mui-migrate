---
title: "カスタマイズ：余白・ブレークポイント・コンテナクエリ・形・z-index・密度・トランジション（2/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Transitions](https://mui.com/material-ui/customization/transitions/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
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

```html-embed
<div class="mui-demo"><div class="x0">OP</div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{position:relative;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;font-family:"Roboto","Helvetica","Arial",sans-serif;font-size:1.25rem;line-height:1;border-radius:50%;overflow:hidden;color:#fff;background-color:#bdbdbd;background-color:#673ab7}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@media (forced-colors: active){.x0{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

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
