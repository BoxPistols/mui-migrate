---
title: "連携：ルーティング・styled-components・テーマのスコープ"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Routing libraries](https://mui.com/material-ui/integrations/routing/)
- [Using styled-components](https://mui.com/material-ui/integrations/styled-components/)
- [Theme scoping](https://mui.com/material-ui/integrations/theme-scoping/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# ルーティングのライブラリ（Routing libraries）

既定では、ページの移動はネイティブの&lt;a&gt;要素で行われます。これは、たとえばNext.jsのLinkやreact-routerを使ってカスタマイズできます。

:::message
【この本の注釈】このページの要点
- `Link`と、`ButtonBase`を元にしたコンポーネント（`Button`など）は、ページの移動に使えます
- テーマの`MuiLink`と`MuiButtonBase`の`defaultProps`に、ルーターのLinkを包んだコンポーネントを1度だけ設定できます
- `component` propを使うと、個々のコンポーネントにルーターのLinkを渡せます
- Next.jsのPages RouterとTanStack Routerでの組み合わせ方の例も載っています
:::

## ページを移動するコンポーネント（Navigation components）

ページの移動に使える主なコンポーネントは2つあります。最もよく使うのは、名前のとおり[`Link`](https://mui.com/material-ui/react-link/)です。これはネイティブの`<a>`要素をレンダーし、`href`を属性として当てます。

デモ「LinkDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/routing/#navigation-components)）

```html-embed
<div class="mui-demo"><div class="x1"><a class="x0">Link</a></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--Link-underlineColor:rgba(var(--mui-palette-primary-mainChannel) / 0.4);margin:0px;font:inherit;letter-spacing:inherit;color:var(--mui-palette-primary-main);text-decoration-line:underline;text-decoration-thickness:initial;text-decoration-style:initial;text-decoration-color:var(--Link-underlineColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Link href="/">Link</Link>
```

:::details LinkDemo.tsx（コードの全体、10行）
```tsx:LinkDemo.tsx
import Link from '@mui/material/Link';
import Box from '@mui/material/Box';

export default function LinkDemo() {
  return (
    <Box sx={{ typography: 'body1' }}>
      <Link href="/">Link</Link>
    </Box>
  );
}
```
:::

ボタンにページの移動をさせることもできます。コンポーネントが[`ButtonBase`](https://mui.com/material-ui/api/button-base/)を拡張したものなら、`href` propを渡すとリンクとして動きます。たとえば`Button`コンポーネントでは次のようになります。

デモ「ButtonDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/routing/#navigation-components)）

```html-embed
<div class="mui-demo"><a class="x0" tabindex="0">Link</a></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Button href="/" variant="contained">
  Link
</Button>
```

:::details ButtonDemo.tsx（コードの全体、9行）
```tsx:ButtonDemo.tsx
import Button from '@mui/material/Button';

export default function ButtonDemo() {
  return (
    <Button href="/" variant="contained">
      Link
    </Button>
  );
}
```
:::

## テーマ全体のLink（Global theme Link）

実際のアプリケーションでは、ネイティブの`<a>`要素だけで足りることはほとんどありません。機能を強化したLinkコンポーネントを一貫して使うと、ユーザー体験を改善できます。Material UIのテーマでは、このコンポーネントを1度だけ設定できます。たとえばreact-routerでは次のようにします。

```tsx
import { Link as RouterLink, LinkProps as RouterLinkProps } from 'react-router';
import { LinkProps } from '@mui/material/Link';

const LinkBehavior = React.forwardRef<
  HTMLAnchorElement,
  Omit<RouterLinkProps, 'to'> & { href: RouterLinkProps['to'] }
>((props, ref) => {
  const { href, ...other } = props;
  // Map href (Material UI) -> to (react-router)
  return <RouterLink ref={ref} to={href} {...other} />;
});

const theme = createTheme({
  components: {
    MuiLink: {
      defaultProps: {
        component: LinkBehavior,
      } as LinkProps,
    },
    MuiButtonBase: {
      defaultProps: {
        LinkComponent: LinkBehavior,
      },
    },
  },
});
```

:::message
【この本の注釈】補足：`ButtonBase`の`LinkComponent` propは、`href` propが渡されたときにリンクのレンダーに使うコンポーネントで、既定値は`'a'`です（根拠：MUI v9.6.0の型`ButtonBase/ButtonBase.d.ts`）。
:::

デモ「LinkRouterWithTheme」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/routing/#global-theme-link)）

```html-embed
<div class="mui-demo"><div class="x2"><a class="x0" data-discover="true">Link</a><a class="x1" tabindex="0" data-discover="true">Link</a></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--Link-underlineColor:rgba(25,118,210,0.4);margin:0px;font:inherit;letter-spacing:inherit;color:rgb(25,118,210);text-decoration-line:underline;text-decoration-thickness:initial;text-decoration-style:initial;text-decoration-color:var(--Link-underlineColor)}.x1{--variant-containedColor:#fff;--variant-containedBg:#1976d2;display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:4px;color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:rgba(0,0,0,0.2) 0px 3px 1px -2px,rgba(0,0,0,0.14) 0px 2px 2px 0px,rgba(0,0,0,0.12) 0px 1px 5px 0px}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{display:flex;flex-direction:column;align-items:center;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:var(--mui-spacing)}</style>
```

```tsx
<ThemeProvider theme={theme}>
  <Router>
    <Link href="/">Link</Link>
    <Button href="/" variant="contained">
      Link
    </Button>
  </Router>
</ThemeProvider>
```

:::details LinkRouterWithTheme.tsx（コードの全体、56行）
```tsx:LinkRouterWithTheme.tsx
import * as React from 'react';
import type { LinkProps as RouterLinkProps } from 'react-router';
import { Link as RouterLink, MemoryRouter, StaticRouter } from 'react-router';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import type { LinkProps } from '@mui/material/Link';
import Link from '@mui/material/Link';

const LinkBehavior = React.forwardRef<
  HTMLAnchorElement,
  Omit<RouterLinkProps, 'to'> & { href: RouterLinkProps['to'] }
>((props, ref) => {
  const { href, ...other } = props;
  // Map href (MUI) -> to (react-router)
  return <RouterLink data-testid="custom-link" ref={ref} to={href} {...other} />;
});

function Router(props: { children?: React.ReactNode }) {
  const { children } = props;
  if (typeof window === 'undefined') {
    return <StaticRouter location="/">{children}</StaticRouter>;
  }

  return <MemoryRouter>{children}</MemoryRouter>;
}

const theme = createTheme({
  components: {
    MuiLink: {
      defaultProps: {
        component: LinkBehavior,
      } as LinkProps,
    },
    MuiButtonBase: {
      defaultProps: {
        LinkComponent: LinkBehavior,
      },
    },
  },
});

export default function LinkRouterWithTheme() {
  return (
    <Stack spacing={1} sx={{ alignItems: 'center', typography: 'body1' }}>
      <ThemeProvider theme={theme}>
        <Router>
          <Link href="/">Link</Link>
          <Button href="/" variant="contained">
            Link
          </Button>
        </Router>
      </ThemeProvider>
    </Stack>
  );
}
```
:::

:::message alert
この方法には、TypeScriptでの制約があります。`href` propは文字列しか受け付けません。より複雑な構造を渡す必要があるときは、次の節を参照してください。
:::

## `component` prop

`component` propを使うと、他社製のルーティングのライブラリと組み合わせられます。このpropについては、[コンポジションのガイド](https://mui.com/material-ui/guides/composition/#component-prop)で詳しく説明しています。

## React Routerの例（React Router examples）

[React Router](https://github.com/remix-run/react-router)の[Linkコンポーネント](https://reactrouter.com/start/declarative/navigating#link)を使ったデモをいくつか示します。同じ方法は、BottomNavigation、Cardなど、すべてのコンポーネントに使えます。

### Link

デモ「LinkRouter」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/routing/#link)）

```html-embed
<div class="mui-demo"><div class="x1"><a class="x0" data-discover="true">With prop forwarding</a><br><a class="x0" data-discover="true">Without prop forwarding</a></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--Link-underlineColor:rgba(var(--mui-palette-primary-mainChannel) / 0.4);margin:0px;font:inherit;letter-spacing:inherit;color:var(--mui-palette-primary-main);text-decoration-line:underline;text-decoration-thickness:initial;text-decoration-style:initial;text-decoration-color:var(--Link-underlineColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Router>
  <Link component={RouterLink} to="/">
    With prop forwarding
  </Link>
  <br />
  <Link component={LinkBehavior}>Without prop forwarding</Link>
</Router>
```

:::details LinkRouter.tsx（コードの全体、38行）
```tsx:LinkRouter.tsx
import * as React from 'react';
import type { LinkProps as RouterLinkProps } from 'react-router';
import { Link as RouterLink, MemoryRouter, StaticRouter } from 'react-router';
import Link from '@mui/material/Link';
import Box from '@mui/material/Box';

const LinkBehavior = React.forwardRef<any, Omit<RouterLinkProps, 'to'>>(
  (props, ref) => (
    <RouterLink
      ref={ref}
      to="/material-ui/getting-started/installation/"
      {...props}
    />
  ),
);

function Router(props: { children?: React.ReactNode }) {
  const { children } = props;
  if (typeof window === 'undefined') {
    return <StaticRouter location="/">{children}</StaticRouter>;
  }

  return <MemoryRouter>{children}</MemoryRouter>;
}

export default function LinkRouter() {
  return (
    <Box sx={{ typography: 'body1' }}>
      <Router>
        <Link component={RouterLink} to="/">
          With prop forwarding
        </Link>
        <br />
        <Link component={LinkBehavior}>Without prop forwarding</Link>
      </Router>
    </Box>
  );
}
```
:::

### Button

デモ「ButtonRouter」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/routing/#button)）

```html-embed
<div class="mui-demo"><div><a class="x0" tabindex="0" data-discover="true">With prop forwarding</a><br><a class="x0" tabindex="0" type="button" data-discover="true">With inlining</a></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Router>
  <Button component={RouterLink} to="/">
    With prop forwarding
  </Button>
  <br />
  <Button component={LinkBehavior}>With inlining</Button>
</Router>
```

:::details ButtonRouter.tsx（コードの全体、31行）
```tsx:ButtonRouter.tsx
import * as React from 'react';
import type { LinkProps as RouterLinkProps } from 'react-router';
import { Link as RouterLink, MemoryRouter, StaticRouter } from 'react-router';
import Button from '@mui/material/Button';

const LinkBehavior = React.forwardRef<any, Omit<RouterLinkProps, 'to'>>(
  (props, ref) => <RouterLink ref={ref} to="/" {...props} role={undefined} />,
);

function Router(props: { children?: React.ReactNode }) {
  const { children } = props;
  if (typeof window === 'undefined') {
    return <StaticRouter location="/">{children}</StaticRouter>;
  }

  return <MemoryRouter>{children}</MemoryRouter>;
}

export default function ButtonRouter() {
  return (
    <div>
      <Router>
        <Button component={RouterLink} to="/">
          With prop forwarding
        </Button>
        <br />
        <Button component={LinkBehavior}>With inlining</Button>
      </Router>
    </div>
  );
}
```
:::

注：ButtonBaseコンポーネントは、ネイティブの`<button>`要素を使わずにボタンをレンダーしようとしていると判断すると、`role="button"`属性を足します。リンクをレンダーするときには、これが問題になることがあります。`href`、`to`、`component="a"`のどのpropも使っていない場合は、`role`属性を上書きする必要があります。上のデモでは、展開したpropsの「後に」`role={undefined}`を置いて、これを実現しています。

```jsx
const LinkBehavior = React.forwardRef((props, ref) => (
  <RouterLink ref={ref} to="/" {...props} role={undefined} />
));
```

### Tabs

デモ「TabsRouter」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/routing/#tabs)）

```html-embed
<div class="mui-demo"><div class="x0"><p class="x1">Current route: /drafts</p><div class="x2"><div class="x3" style="overflow: hidden; margin-bottom: 0px;"><div role="tablist" class="x4"><a class="x5" tabindex="-1" role="tab" aria-selected="false" data-discover="true">Inbox</a><a class="Mui-selected x5" tabindex="0" role="tab" aria-selected="true" data-discover="true">Drafts</a><a class="x5" tabindex="-1" role="tab" aria-selected="false" data-discover="true">Trash</a></div><span class="x6" style="left: 90px; width: 90.4062px;"></span></div></div></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%}.x1{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);padding-bottom:calc(2 * var(--mui-spacing))}.x2{overflow:hidden;min-height:48px;-webkit-overflow-scrolling:touch;display:flex}.x3{position:relative;display:inline-block;flex:1 1 auto;white-space:nowrap;overflow-x:hidden;width:100%}.x4{display:flex}.x5{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.25;letter-spacing:0.02857em;text-transform:uppercase;max-width:360px;min-width:90px;position:relative;min-height:48px;flex-shrink:0;padding:12px 16px;overflow:hidden;white-space:normal;text-align:center;flex-direction:column;color:var(--mui-palette-text-secondary)}.x6{position:absolute;height:2px;bottom:0;width:100%;background-color:var(--mui-palette-primary-main)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5.Mui-selected{color:var(--mui-palette-primary-main)}</style>
```

```tsx
<Router>
  <Box sx={{ width: '100%' }}>
    <Routes>
      <Route path="*" element={<CurrentRoute />} />
    </Routes>
    <MyTabs />
  </Box>
</Router>
```

:::details TabsRouter.tsx（コードの全体、81行）
```tsx:TabsRouter.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import {
  MemoryRouter,
  Route,
  Routes,
  Link,
  matchPath,
  useLocation,
  StaticRouter,
} from 'react-router';

function Router(props: { children?: React.ReactNode }) {
  const { children } = props;
  if (typeof window === 'undefined') {
    return <StaticRouter location="/drafts">{children}</StaticRouter>;
  }

  return (
    <MemoryRouter initialEntries={['/drafts']} initialIndex={0}>
      {children}
    </MemoryRouter>
  );
}

function useRouteMatch(patterns: readonly string[]) {
  const { pathname } = useLocation();

  for (let i = 0; i < patterns.length; i += 1) {
    const pattern = patterns[i];
    const possibleMatch = matchPath(pattern, pathname);
    if (possibleMatch !== null) {
      return possibleMatch;
    }
  }

  return null;
}

function MyTabs() {
  // You need to provide the routes in descendant order.
  // This means that if you have nested routes like:
  // users, users/new, users/edit.
  // Then the order should be ['users/add', 'users/edit', 'users'].
  const routeMatch = useRouteMatch(['/inbox/:id', '/drafts', '/trash']);
  const currentTab = routeMatch?.pattern?.path;

  return (
    <Tabs value={currentTab}>
      <Tab label="Inbox" value="/inbox/:id" to="/inbox/1" component={Link} />
      <Tab label="Drafts" value="/drafts" to="/drafts" component={Link} />
      <Tab label="Trash" value="/trash" to="/trash" component={Link} />
    </Tabs>
  );
}

function CurrentRoute() {
  const location = useLocation();

  return (
    <Typography variant="body2" sx={{ color: 'text.secondary', pb: 2 }}>
      Current route: {location.pathname}
    </Typography>
  );
}

export default function TabsRouter() {
  return (
    <Router>
      <Box sx={{ width: '100%' }}>
        <Routes>
          <Route path="*" element={<CurrentRoute />} />
        </Routes>
        <MyTabs />
      </Box>
    </Router>
  );
}
```
:::

### List

デモ「ListRouter」（[公式サイトで動きを見る](https://mui.com/material-ui/integrations/routing/#list)）

```html-embed
<div class="mui-demo"><div class="x0"><p class="MuiTypography-root x1">Current route: /drafts</p><div class="x2" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><ul class="x3" aria-label="main mailbox folders"><li class="x4"><a class="x5" tabindex="0" data-discover="true"><div class="x6"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 3H4.99c-1.11 0-1.98.89-1.98 2L3 19c0 1.1.88 2 1.99 2H19c1.1 0 2-.9 2-2V5c0-1.11-.9-2-2-2m0 12h-4c0 1.66-1.35 3-3 3s-3-1.34-3-3H4.99V5H19z"></path></svg></div><div class="x8"><span class="MuiTypography-root MuiListItemText-primary x9">Inbox</span></div></a></li><li class="x4"><a class="x5" tabindex="0" data-discover="true"><div class="x6"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M21.99 8c0-.72-.37-1.35-.94-1.7L12 1 2.95 6.3C2.38 6.65 2 7.28 2 8v10c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2zM12 13 3.74 7.84 12 3l8.26 4.84z"></path></svg></div><div class="x8"><span class="MuiTypography-root MuiListItemText-primary x9">Drafts</span></div></a></li></ul><hr class="xa"><ul class="x3" aria-label="secondary mailbox folders"><li class="x4"><a class="x5" tabindex="0" data-discover="true"><div class="x8"><span class="MuiTypography-root MuiListItemText-primary x9">Trash</span></div></a></li><li class="x4"><a class="x5" tabindex="0" data-discover="true"><div class="x8"><span class="MuiTypography-root MuiListItemText-primary x9">Spam</span></div></a></li></ul></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-overlays-0:none;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:360px}.x1,.x9,.xa{margin:0}.x1,.x9{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x1{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary);padding-bottom:calc(2 * var(--mui-spacing))}.x9{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xa{flex-shrink:0;border-width:0;border-style:solid;border-color:var(--mui-palette-divider);border-bottom-width:thin}.x2{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay)}.x3{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.x4{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left}.x5{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.x6{min-width:calc(4.5 * var(--mui-spacing));color:var(--mui-palette-action-active);flex-shrink:0;display:inline-flex}.x7{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x8{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiTypography-root:where(.x8 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x8 .MuiListItemText-secondary){display:block}</style>
```

:::details ListRouter.tsx（コード、91行）
```tsx:ListRouter.tsx
import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import Box from '@mui/material/Box';
import ListItemButton from '@mui/material/ListItemButton';
import Paper from '@mui/material/Paper';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import InboxIcon from '@mui/icons-material/Inbox';
import DraftsIcon from '@mui/icons-material/Drafts';
import Typography from '@mui/material/Typography';
import {
  Link,
  Route,
  Routes,
  MemoryRouter,
  useLocation,
  StaticRouter,
} from 'react-router';

function Router(props: { children?: React.ReactNode }) {
  const { children } = props;
  if (typeof window === 'undefined') {
    return <StaticRouter location="/drafts">{children}</StaticRouter>;
  }

  return (
    <MemoryRouter initialEntries={['/drafts']} initialIndex={0}>
      {children}
    </MemoryRouter>
  );
}

interface ListItemLinkProps {
  icon?: React.ReactElement<unknown>;
  primary: string;
  to: string;
}

function ListItemLink(props: ListItemLinkProps) {
  const { icon, primary, to } = props;

  return (
    <ListItemButton component={Link} to={to}>
      {icon ? <ListItemIcon>{icon}</ListItemIcon> : null}
      <ListItemText primary={primary} />
    </ListItemButton>
  );
}

function Content() {
  const location = useLocation();
  return (
    <Typography variant="body2" sx={{ color: 'text.secondary', pb: 2 }}>
      Current route: {location.pathname}
    </Typography>
  );
}

export default function ListRouter() {
  return (
    <Router>
      <Box sx={{ width: 360 }}>
        <Routes>
          <Route path="*" element={<Content />} />
        </Routes>

        <Paper elevation={0}>
          <List aria-label="main mailbox folders">
            <ListItem disablePadding>
              <ListItemLink to="/inbox" primary="Inbox" icon={<InboxIcon />} />
            </ListItem>
            <ListItem disablePadding>
              <ListItemLink to="/drafts" primary="Drafts" icon={<DraftsIcon />} />
            </ListItem>
          </List>
          <Divider />
          <List aria-label="secondary mailbox folders">
            <ListItem disablePadding>
              <ListItemLink to="/trash" primary="Trash" />
            </ListItem>
            <ListItem disablePadding>
              <ListItemLink to="/spam" primary="Spam" />
            </ListItem>
          </List>
        </Paper>
      </Box>
    </Router>
  );
}
```
:::

## そのほかの例（More examples）

### Next.jsのPages Router（Next.js Pages Router）

[examplesのフォルダ](https://github.com/mui/material-ui/tree/v9.x/examples/material-ui-nextjs-pages-router-ts)に、[Next.jsのLinkコンポーネント](https://nextjs.org/docs/pages/api-reference/components/link)をMaterial UIと組み合わせて使うためのアダプターがあります。

- アダプターの1つめは、[`NextLinkComposed`](https://github.com/mui/material-ui/blob/-/examples/material-ui-nextjs-pages-router-ts/src/Link.tsx)コンポーネントです。このコンポーネントはスタイルを持たず、ページの移動だけを受け持ちます。名前の衝突を避けるため、`href` propは`to`という名前に変えてあります。これはreact-routerのLinkコンポーネントと同じ形です。

  ```tsx
  import Button from '@mui/material/Button';
  import { NextLinkComposed } from '../src/Link';

  export default function Index() {
    return (
      <Button
        component={NextLinkComposed}
        to={{
          pathname: '/about',
          query: { name: 'test' },
        }}
      >
        Button link
      </Button>
    );
  }
  ```

- アダプターの2つめは、`Link`コンポーネントです。このコンポーネントはスタイルを持ちます。`NextLinkComposed`と一緒に[Material UIのLinkコンポーネント](https://mui.com/material-ui/react-link/)を使っています。

  ```tsx
  import Link from '../src/Link';

  export default function Index() {
    return (
      <Link
        href={{
          pathname: '/about',
          query: { name: 'test' },
        }}
      >
        Link
      </Link>
    );
  }
  ```

### TanStack Router

TanStack Routerは、`createLink`というヘルパー関数で独自のリンクに対応しています。次のコードは、Material UIのLinkコンポーネントを包む、最も基本的な実装です。ほかのコンポーネントと組み合わせる例は、[TanStack Router—Custom Link](https://tanstack.com/router/latest/docs/framework/react/guide/custom-link)を参照してください。

```tsx
import { createLink } from '@tanstack/react-router';
import { Link as MUILink } from '@mui/material';

const CustomLink = createLink(MUILink);

function App() {
  return (
    <CustomLink underline="none" to="/about">
      Link to about page
    </CustomLink>
  );
}
```

# styled-componentsを使う（Using styled-components）

Material UIで、Emotionの代わりにstyled-componentsを使う方法を説明します。

:::message alert
2021年の後半の時点で、[styled-components](https://github.com/styled-components/styled-components)は、サーバーでレンダーするMaterial UIのプロジェクトとは「互換性がありません」。`babel-plugin-styled-components`が、`@mui`のパッケージの中にある`styled()`ユーティリティを扱えないためです。詳しくは[このGitHubのissue](https://github.com/mui/material-ui/issues/29742)を参照してください。

SSRのプロジェクトでは、Emotionを使うことを強く勧めます。
:::

:::message
【この本の注釈】このページの要点
- Material UIは既定で、Emotionを使ってCSSのスタイルを作ります
- `@mui/styled-engine`を`@mui/styled-engine-sc`に差し替えると、styled-componentsを使えます
- 差し替えは、yarnならpackage resolution、npmならバンドラーのエイリアスで行い、TypeScriptでは`tsconfig.json`の`paths`も直します
- サーバーでレンダーするプロジェクトではstyled-componentsは使えないため、Emotionを使います
:::

既定では、Material UIは[Emotion](https://github.com/emotion-js/emotion)を使ってCSSのスタイルを作ります。すべてのコンポーネントは、`styled()`のAPIを使ってCSSをページに入れています。このAPIは広く使われている複数のスタイルのライブラリが備えているので、Material UIではそれらを切り替えて使えます。

選んだスタイルの仕組みをMaterial UIと互換にするために、包むためのパッケージを2つ用意しています。

- `@mui/styled-engine`：Emotionの[`styled()`](https://emotion.sh/docs/styled)のAPIを薄く包んだもので、`<GlobalStyles />`コンポーネント、`css`と`keyframe`のヘルパーなど、必要なユーティリティを含みます。これが既定なので、インストールする必要はありません。
- `@mui/styled-engine-sc`：同じように包んだものですが、styled-componentsに合わせて作られています。Material UIでstyled-componentsを使うには、このパッケージをインストールして組み込む必要があります。

:::message
【この本の注釈】補足：MUI v9.6.0の`@mui/styled-engine`が書き出しているヘルパーの名前は`keyframes`です（根拠：MUI v9.6.0の型`@mui/styled-engine/index.d.ts`）。
:::

この2つのパッケージは同じインターフェースを実装しているので、入れ替えて使えます。

## バンドラーの設定（Bundler configuration）

既定では、`@mui/material`は`@mui/styled-engine`に依存しています。styled-componentsを使うには、これを`@mui/styled-engine-sc`に置き換えるようにバンドラーを設定する必要があります。

:::message
【この本の注釈】補足：インストールのコマンド（`@mui/material`、`@mui/styled-engine-sc`、`styled-components`を入れるもの）は、公式のInstallationのページに載っています（根拠：公式のInstallationのページ）。
:::

### yarnの場合（With yarn）

yarnを使っている場合は、package resolutionで設定できます。

```diff:package.json
 {
   "dependencies": {
-    "@mui/styled-engine": "latest"
+    "@mui/styled-engine": "npm:@mui/styled-engine-sc@latest"
   },
+  "resolutions": {
+    "@mui/styled-engine": "npm:@mui/styled-engine-sc@latest"
+  },
 }
```

### npmの場合（With npm）

npmではpackage resolutionが使えないので、バンドラーの設定を変えてこのエイリアスを足す必要があります。次の例は、webpackでの設定の仕方です。

```diff:webpack.config.js
 module.exports = {
   //...
+  resolve: {
+    alias: {
+      '@mui/styled-engine': '@mui/styled-engine-sc'
+    },
+  },
 };
```

TypeScriptでは、次のように`tsconfig.json`も変える必要があります。

```diff:tsconfig.json
 {
   "compilerOptions": {
+    "paths": {
+      "@mui/styled-engine": ["./node_modules/@mui/styled-engine-sc"]
+    }
   },
 }
```

### Next.js

```diff:next.config.js
+const withTM = require('next-transpile-modules')([
+  '@mui/material',
+  '@mui/system',
+  '@mui/icons-material', // If @mui/icons-material is being used
+]);

+module.exports = withTM({
 webpack: (config) => {
   config.resolve.alias = {
     ...config.resolve.alias,
+    '@mui/styled-engine': '@mui/styled-engine-sc',
    };
    return config;
  }
+});
```

:::message
バージョンの互換性：`@mui/styled-engine-sc`は、Material UIのパッケージと同じメジャーバージョンを使ってください。たとえば、`@mui/material@9.x`には`@mui/styled-engine-sc@9.x`を使います。

インストールする`styled-components`のバージョンは、`@mui/styled-engine-sc`のpeer dependencyを満たしていれば十分です。Material UI v7とv9では、`styled-components@^6.0.0`です。
:::

# テーマのスコープ（Theme scoping）

1つのMaterial UIのアプリで、複数のスタイルの仕組みを使う方法を説明します。

:::message alert
スタイルのライブラリを2つ以上使うと、プロジェクトが不必要に複雑になることがあります。そうするには、相応の理由が必要です。
:::

[v5.12.0](https://github.com/mui/material-ui/releases/tag/v5.12.0)から、Material UIは、Emotionやstyled-componentsに依存するほかのコンポーネントのライブラリと共存できます。これはテーマのスコープ（theme scoping）の仕組みによるものです。

:::message
【この本の注釈】このページの要点
- Material UIのテーマを`THEME_ID`のキーに入れて渡すと、Emotionやstyled-componentsを使うほかのライブラリのテーマと分けて持てます
- Material UIの`ThemeProvider`は、ほかのライブラリのプロバイダーの内側に置きます
- `styled`、`sx` prop、`useTheme`からは、ふだんどおりMaterial UIのテーマを参照できます
- この仕組みはv5.12.0で入りました。Theme UIとChakra UIでの例が載っています
:::

そのためには、次のように、Material UIの`ThemeProvider`を内側のプロバイダーとしてレンダーし、`THEME_ID`を使ってテーマを入れます。

```js
import { ThemeProvider, THEME_ID, createTheme } from '@mui/material/styles';
import { AnotherThemeProvider } from 'another-ui-library';

const materialTheme = createTheme(/* your theme */);

function App() {
  return (
    <AnotherThemeProvider>
      <ThemeProvider theme={{ [THEME_ID]: materialTheme }}>
        {/* components from another library and Material UI */}
      </ThemeProvider>
    </AnotherThemeProvider>
  );
}
```

:::message
【この本の注釈】補足：`THEME_ID`は`@mui/material/styles`から書き出されている文字列の定数で、値は`'$$material'`です（根拠：MUI v9.6.0の`@mui/material/styles/identifier.js`）。
:::

Material UIのテーマはほかのライブラリのテーマと分けられるので、`styled`、`sx` prop、`useTheme`などのAPIを使うときは、ふだんどおりMaterial UIのテーマを参照できます。

## 必要なバージョン（Minimum version）

[テーマのスコープ](https://github.com/mui/material-ui/pull/36664)はMaterial UI v5.12.0で入ったので、そのバージョン以上を使っていることを確かめてください。

### Theme UIと使う（Using with Theme UI）

Material UIのテーマのプロバイダーをTheme UIのプロバイダーの下にレンダーし、`materialTheme`を`THEME_ID`のプロパティに割り当てます。

```js
import { ThemeUIProvider } from 'theme-ui';
import { createTheme as materialCreateTheme, THEME_ID } from '@mui/material/styles';

const themeUITheme = {
  fonts: {
    body: 'system-ui, sans-serif',
    heading: '"Avenir Next", sans-serif',
    monospace: 'Menlo, monospace',
  },
  colors: {
    text: '#000',
    background: '#fff',
    primary: '#33e',
  },
};

const materialTheme = materialCreateTheme();

function App() {
  return (
    <ThemeUIProvider theme={themeUITheme}>
      <MaterialThemeProvider theme={{ [THEME_ID]: materialTheme }}>
        Theme UI components and Material UI components
      </MaterialThemeProvider>
    </ThemeUIProvider>
  );
}
```

:::message
【この本の注釈】補足：原文のこの例は`MaterialThemeProvider`をimportしていません。次のChakra UIの例と同じく、`@mui/material/styles`の`ThemeProvider`を`ThemeProvider as MaterialThemeProvider`としてimportする必要があります（根拠：公式のTheme scopingのページのChakra UIの例）。
:::

### Chakra UIと使う（Using with Chakra UI）

Material UIのテーマのプロバイダーをChakra UIのプロバイダーの下にレンダーし、`materialTheme`を`THEME_ID`のプロパティに割り当てます。

```js
import { ChakraProvider, extendTheme as chakraExtendTheme } from '@chakra-ui/react';
import {
  ThemeProvider as MaterialThemeProvider,
  createTheme as muiCreateTheme,
  THEME_ID,
} from '@mui/material/styles';

const chakraTheme = chakraExtendTheme();
const materialTheme = muiCreateTheme();

function App() {
  return (
    <ChakraProvider theme={chakraTheme} resetCSS>
      <MaterialThemeProvider theme={{ [THEME_ID]: materialTheme }}>
        Chakra UI components and Material UI components
      </MaterialThemeProvider>
    </ChakraProvider>
  );
}
```
