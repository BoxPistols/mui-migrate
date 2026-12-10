---
title: "ルーティングのライブラリ（Routing libraries）"
original: "Routing libraries"
---

# ルーティングのライブラリ（Routing libraries）

<p class="description">既定では、ページの移動はネイティブの&lt;a&gt;要素で行われます。これは、たとえばNext.jsのLinkやreact-routerを使ってカスタマイズできます。</p>

:::annot
このページの要点
- `Link`と、`ButtonBase`を元にしたコンポーネント（`Button`など）は、ページの移動に使えます
- テーマの`MuiLink`と`MuiButtonBase`の`defaultProps`に、ルーターのLinkを包んだコンポーネントを1度だけ設定できます
- `component` propを使うと、個々のコンポーネントにルーターのLinkを渡せます
- Next.jsのPages RouterとTanStack Routerでの組み合わせ方の例も載っています
:::

## ページを移動するコンポーネント（Navigation components）

ページの移動に使える主なコンポーネントは2つあります。最もよく使うのは、名前のとおり[`Link`](/material-ui/react-link/)です。これはネイティブの`<a>`要素をレンダーし、`href`を属性として当てます。

{{"demo": "LinkDemo.js"}}

ボタンにページの移動をさせることもできます。コンポーネントが[`ButtonBase`](/material-ui/api/button-base/)を拡張したものなら、`href` propを渡すとリンクとして動きます。たとえば`Button`コンポーネントでは次のようになります。

{{"demo": "ButtonDemo.js"}}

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

:::annot
補足：`ButtonBase`の`LinkComponent` propは、`href` propが渡されたときにリンクのレンダーに使うコンポーネントで、既定値は`'a'`です（根拠：MUI v9.6.0の型`ButtonBase/ButtonBase.d.ts`）。
:::

{{"demo": "LinkRouterWithTheme.js", "defaultCodeOpen": false}}

:::warning
この方法には、TypeScriptでの制約があります。`href` propは文字列しか受け付けません。より複雑な構造を渡す必要があるときは、次の節を参照してください。
:::

## `component` prop

`component` propを使うと、他社製のルーティングのライブラリと組み合わせられます。このpropについては、[コンポジションのガイド](/material-ui/guides/composition/#component-prop)で詳しく説明しています。

## React Routerの例（React Router examples）

[React Router](https://github.com/remix-run/react-router)の[Linkコンポーネント](https://reactrouter.com/start/declarative/navigating#link)を使ったデモをいくつか示します。同じ方法は、BottomNavigation、Cardなど、すべてのコンポーネントに使えます。

### Link

{{"demo": "LinkRouter.js"}}

### Button

{{"demo": "ButtonRouter.js"}}

注：ButtonBaseコンポーネントは、ネイティブの`<button>`要素を使わずにボタンをレンダーしようとしていると判断すると、`role="button"`属性を足します。リンクをレンダーするときには、これが問題になることがあります。`href`、`to`、`component="a"`のどのpropも使っていない場合は、`role`属性を上書きする必要があります。上のデモでは、展開したpropsの「後に」`role={undefined}`を置いて、これを実現しています。

```jsx
const LinkBehavior = React.forwardRef((props, ref) => (
  <RouterLink ref={ref} to="/" {...props} role={undefined} />
));
```

### Tabs

{{"demo": "TabsRouter.js", "defaultCodeOpen": false}}

### List

{{"demo": "ListRouter.js"}}

## そのほかの例（More examples）

### Next.jsのPages Router（Next.js Pages Router）

<!-- #target-branch-reference -->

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

- アダプターの2つめは、`Link`コンポーネントです。このコンポーネントはスタイルを持ちます。`NextLinkComposed`と一緒に[Material UIのLinkコンポーネント](/material-ui/react-link/)を使っています。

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
