---
title: "部品：Bottom Navigation・Breadcrumbs・Link・Pagination（3/5）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Breadcrumbs](https://mui.com/material-ui/react-breadcrumbs/)
- [Links](https://mui.com/material-ui/react-link/)
- [Pagination](https://mui.com/material-ui/react-pagination/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## react-routerとの連携（Integration with react-router）

デモ「RouterBreadcrumbs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#integration-with-react-router)）

```html-embed
<div class="mui-demo"><div class="x0"><nav class="MuiTypography-root x1" aria-label="breadcrumb"><ol class="x2"><li><a class="MuiTypography-root x3" data-discover="true">Home</a></li><li aria-hidden="true" class="x4">/</li><li><p class="MuiTypography-root x5">Inbox</p></li></ol></nav><nav class="x6" aria-label="mailbox folders"><ul class="x7"><li><a class="x8" tabindex="0" data-discover="true"><div class="x9"><span class="MuiTypography-root MuiListItemText-primary xa">Inbox</span></div><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 8-6 6 1.41 1.41L12 10.83l4.59 4.58L18 14z"></path></svg></a></li><li class="xc" style="min-height: 0px;"><div class="xd"><div class="xe"><ul class="xf"><li><a class="xg" tabindex="0" data-discover="true"><div class="x9"><span class="MuiTypography-root MuiListItemText-primary xa">Important</span></div></a></li></ul></div></div></li><li><a class="x8" tabindex="0" data-discover="true"><div class="x9"><span class="MuiTypography-root MuiListItemText-primary xa">Trash</span></div></a></li><li><a class="x8" tabindex="0" data-discover="true"><div class="x9"><span class="MuiTypography-root MuiListItemText-primary xa">Spam</span></div></a></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x2,.x4,.xd{display:flex}.x0{flex-direction:column;width:360px}.x2{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.x4{margin-left:8px;margin-right:8px}.xd{width:100%}.xa,.x1,.x5,.x3{margin:0}.xa,.x1,.x5{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x1{color:var(--mui-palette-text-secondary)}.x5{color:var(--mui-palette-text-primary)}.x3{font:inherit;line-height:inherit;letter-spacing:inherit;text-decoration:none;color:inherit}.x6{background-color:var(--mui-palette-background-paper);margin-top:var(--mui-spacing)}.xf,.x7{list-style:none;margin:0;padding:0;position:relative}.x7{padding-top:8px;padding-bottom:8px}.x8,.xg{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.xg{padding-left:calc(4 * var(--mui-spacing))}.x9{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.xb{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.xc{height:0;overflow:hidden;height:auto;overflow:visible}.xe{width:100%}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiTypography-root:where(.x9 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x9 .MuiListItemText-secondary){display:block}</style>
```

:::details RouterBreadcrumbs.tsx（コード、122行）
```tsx:RouterBreadcrumbs.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import type { LinkProps } from '@mui/material/Link';
import Link from '@mui/material/Link';
import type { ListItemProps } from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import Collapse from '@mui/material/Collapse';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import {
  Link as RouterLink,
  Route,
  Routes,
  MemoryRouter,
  useLocation,
} from 'react-router';

interface ListItemLinkProps extends ListItemProps {
  to: string;
  open?: boolean;
}

const breadcrumbNameMap: { [key: string]: string } = {
  '/inbox': 'Inbox',
  '/inbox/important': 'Important',
  '/trash': 'Trash',
  '/spam': 'Spam',
  '/drafts': 'Drafts',
};

function ListItemLink(props: ListItemLinkProps) {
  const { to, open, ...other } = props;
  const primary = breadcrumbNameMap[to];

  let icon = null;
  if (open != null) {
    icon = open ? <ExpandLess /> : <ExpandMore />;
  }

  return (
    <li>
      <ListItemButton component={RouterLink as any} to={to} {...other}>
        <ListItemText primary={primary} />
        {icon}
      </ListItemButton>
    </li>
  );
}

interface LinkRouterProps extends LinkProps {
  to: string;
  replace?: boolean;
}

function LinkRouter(props: LinkRouterProps) {
  return <Link {...props} component={RouterLink as any} />;
}

function Page() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter((x) => x);

  return (
    <Breadcrumbs aria-label="breadcrumb">
      <LinkRouter underline="hover" color="inherit" to="/">
        Home
      </LinkRouter>
      {pathnames.map((value, index) => {
        const last = index === pathnames.length - 1;
        const to = `/${pathnames.slice(0, index + 1).join('/')}`;

        return last ? (
          <Typography key={to} sx={{ color: 'text.primary' }}>
            {breadcrumbNameMap[to]}
          </Typography>
        ) : (
          <LinkRouter underline="hover" color="inherit" to={to} key={to}>
            {breadcrumbNameMap[to]}
          </LinkRouter>
        );
      })}
    </Breadcrumbs>
  );
}

export default function RouterBreadcrumbs() {
  const [open, setOpen] = React.useState(true);

  const handleClick = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  return (
    <MemoryRouter initialEntries={['/inbox']} initialIndex={0}>
      <Box sx={{ display: 'flex', flexDirection: 'column', width: 360 }}>
        <Routes>
          <Route path="*" element={<Page />} />
        </Routes>
        <Box
          sx={{ bgcolor: 'background.paper', mt: 1 }}
          component="nav"
          aria-label="mailbox folders"
        >
          <List>
            <ListItemLink to="/inbox" open={open} onClick={handleClick} />
            <Collapse component="li" in={open} timeout="auto" unmountOnExit>
              <List disablePadding>
                <ListItemLink sx={{ pl: 4 }} to="/inbox/important" />
              </List>
            </Collapse>
            <ListItemLink to="/trash" />
            <ListItemLink to="/spam" />
          </List>
        </Box>
      </Box>
    </MemoryRouter>
  );
}
```
:::

## アクセシビリティ（Accessibility）

（WAI-ARIA：https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/）

`Breadcrumbs`コンポーネントには、必ず`aria-label`で説明を付けてください。

このコンポーネントのアクセシビリティは、次の点に支えられています。

- リンクの並びを、順序付きのリスト（`<ol>`要素）で組み立てています。
- リンクの間にある見た目の区切りをスクリーンリーダーが読み上げないように、`aria-hidden`で隠しています。
- `aria-label`でラベルを付けたnav要素が、この構造をパンくずリストとして示し、見つけやすいようにナビゲーションのランドマークにしています。

# リンク（Links）

Linkコンポーネントを使うと、テーマの色とタイポグラフィのスタイルで、アンカー要素を簡単にカスタマイズできます。

:::message
【この本の注釈】このページの要点
- LinkはTypographyの上に作られているので、Typographyのpropsを使えます
- Typographyと違い、既定値は`color="primary"`と`variant="inherit"`です
- 下線の出し方は`underline` propで決め、既定は`always`です
- ルーティングのライブラリと組み合わせるには`component` propを使います
- 意味のあるhrefが無いリンクは、`<button>`要素でレンダーします
:::

## 基本のリンク（Basic links）

Linkコンポーネントは[Typography](https://mui.com/material-ui/api/typography/)コンポーネントの上に作られています。つまり、Typographyのpropsを使えます。

デモ「Links」（[公式サイトで動きを見る](https://mui.com/material-ui/react-link/#basic-links)）

```html-embed
<div class="mui-demo"><div class="x2"><a class="x0">Link</a><a class="x3">color="inherit"</a><a class="x1">variant="body2"</a></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--Link-underlineColor:rgba(var(--mui-palette-primary-mainChannel) / 0.4);margin:0px}.x0{font:inherit;letter-spacing:inherit;color:var(--mui-palette-primary-main);text-decoration-line:underline;text-decoration-thickness:initial;text-decoration-style:initial;text-decoration-color:var(--Link-underlineColor)}.x1{font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-primary-main);text-decoration-line:underline;text-decoration-thickness:initial;text-decoration-style:initial;text-decoration-color:var(--Link-underlineColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x3{margin:0;font:inherit;line-height:inherit;letter-spacing:inherit;text-decoration:underline;color:inherit}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}</style>
```

```tsx
<Link href="#">Link</Link>
<Link href="#" color="inherit">
  {'color="inherit"'}
</Link>
<Link href="#" variant="body2">
  {'variant="body2"'}
</Link>
```

:::details Links.tsx（コードの全体、27行）
```tsx:Links.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';

const preventDefault = (event: React.SyntheticEvent) => event.preventDefault();

export default function Links() {
  return (
    <Box
      sx={{
        typography: 'body1',
        '& > :not(style) ~ :not(style)': {
          ml: 2,
        },
      }}
      onClick={preventDefault}
    >
      <Link href="#">Link</Link>
      <Link href="#" color="inherit">
        {'color="inherit"'}
      </Link>
      <Link href="#" variant="body2">
        {'variant="body2"'}
      </Link>
    </Box>
  );
}
```
:::

ただし、Linkコンポーネントには、Typographyコンポーネントとは異なる既定のpropsがあります。

- `color="primary"`。リンクは目立つ必要があるからです。
- `variant="inherit"`。リンクはほとんどの場合、Typographyコンポーネントの子として使われるからです。

## 下線（Underline）

`underline` propで、下線の出し方を設定できます。既定は`always`です。

デモ「UnderlineLink」（[公式サイトで動きを見る](https://mui.com/material-ui/react-link/#underline)）

```html-embed
<div class="mui-demo"><div class="x1"><a class="x2">underline="none"</a><a class="x3">underline="hover"</a><a class="x0">underline="always"</a></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--Link-underlineColor:rgba(var(--mui-palette-primary-mainChannel) / 0.4);margin:0px;font:inherit;letter-spacing:inherit;color:var(--mui-palette-primary-main);text-decoration-line:underline;text-decoration-thickness:initial;text-decoration-style:initial;text-decoration-color:var(--Link-underlineColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:flex;flex-wrap:wrap;justify-content:center;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x2,.x3{margin:0;font:inherit;line-height:inherit;letter-spacing:inherit;color:var(--mui-palette-primary-main);text-decoration:none}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style)~:not(style){margin-left:calc(2 * var(--mui-spacing))}</style>
```

```tsx
<Link href="#" underline="none">
  {'underline="none"'}
</Link>
<Link href="#" underline="hover">
  {'underline="hover"'}
</Link>
<Link href="#" underline="always">
  {'underline="always"'}
</Link>
```

:::details UnderlineLink.tsx（コードの全体、32行）
```tsx:UnderlineLink.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';

const preventDefault = (event: React.SyntheticEvent) => event.preventDefault();

export default function UnderlineLink() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        typography: 'body1',
        '& > :not(style) ~ :not(style)': {
          ml: 2,
        },
      }}
      onClick={preventDefault}
    >
      <Link href="#" underline="none">
        {'underline="none"'}
      </Link>
      <Link href="#" underline="hover">
        {'underline="hover"'}
      </Link>
      <Link href="#" underline="always">
        {'underline="always"'}
      </Link>
    </Box>
  );
}
```
:::

:::message
【この本の注釈】補足：`underline`に渡せるのは`'none'`・`'hover'`・`'always'`の3つです（根拠：MUI v9.6.0のLinkの型）。
:::

## 外部のルーティングのライブラリ（Third-party routing library）

よくある使い方の1つに、サーバーとのHTTPのやり取りをせず、クライアントだけで画面を移動するものがあります。`Link`コンポーネントには、この使い方のための`component` propがあります。[より詳しい手引き](https://mui.com/material-ui/integrations/routing/#link)を参照してください。

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/link/）

- リンクの内容には、「ここをクリック」や「移動」のような一般的な説明を避けてください。代わりに、[具体的な説明](https://developers.google.com/web/tools/lighthouse/audits/descriptive-link-text)を使います。
- 利用者にとって最もよい体験にするには、リンクをページの文章から目立たせてください。たとえば、既定の`underline="always"`の動作をそのまま使えます。
- リンクに意味のあるhrefが無いなら、[`<button>`要素を使ってレンダーしてください](https://github.com/jsx-eslint/eslint-plugin-jsx-a11y/blob/HEAD/docs/rules/anchor-is-valid.md)。次のデモは、`<button>`で正しくリンクする方法を示しています。

デモ「ButtonLink」（[公式サイトで動きを見る](https://mui.com/material-ui/react-link/#accessibility)）

```html-embed
<div class="mui-demo"><span class="x0" role="button" style="text-align: center;">Button Link</span></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--Link-underlineColor:rgba(var(--mui-palette-primary-mainChannel) / 0.4);font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-primary-main);text-decoration-line:underline;text-decoration-thickness:initial;text-decoration-style:initial;text-decoration-color:var(--Link-underlineColor);position:relative;background-color:transparent;border:0px;margin:0px;border-radius:0px;padding:0px;vertical-align:middle;appearance:none}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Link
  component="button"
  variant="body2"
  onClick={() => {
    console.info("I'm a button.");
  }}
>
  Button Link
</Link>
```

:::details ButtonLink.tsx（コードの全体、15行）
```tsx:ButtonLink.tsx
import Link from '@mui/material/Link';

export default function ButtonLink() {
  return (
    <Link
      component="button"
      variant="body2"
      onClick={() => {
        console.info("I'm a button.");
      }}
    >
      Button Link
    </Link>
  );
}
```
:::

### キーボードのアクセシビリティ（Keyboard accessibility）

- 利用者が`Tab`キーを押したとき、操作できる要素には筋の通った順番でフォーカスが移るようにしてください。
- 利用者が`Enter`を押してリンクを開けるようにしてください。

### スクリーンリーダーのアクセシビリティ（Screen reader accessibility）

- リンクにフォーカスが移ったとき、スクリーンリーダーはリンクの内容がわかる名前を読み上げるべきです。リンクが新しいウィンドウやブラウザーのタブで開くなら、スクリーンリーダーの利用者に知らせるために[`aria-label`](https://www.w3.org/WAI/WCAG22/Techniques/aria/ARIA8)を付けてください。たとえば「詳しくは、新しいウィンドウで開く概要（About）のページを見てください。」のようにします。

# ページ送り（Pagination）

Paginationコンポーネントを使うと、利用者は複数のページの中から特定のページを選べます。

:::message
【この本の注釈】このページの要点
- Paginationには、枠付き・角の丸い形・大きさの違いなどの見た目があります
- 最初と最後のページへのボタンの表示や、前後のページへのボタンの非表示を選べます
- 現在のページの両側に出す数は`siblingCount`、先頭と末尾に出す数は`boundaryCount`で決めます
- 見た目を自前で作るときは`usePagination`フックを使い、表のページ送りには`TablePagination`を使います
- `Pagination`の`page`は1から、`TablePagination`の`page`は0から数えます
:::

## 基本のページ送り（Basic pagination）

デモ「BasicPagination」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#basic-pagination)）

```html-embed
<div class="mui-demo"><div class="x0"><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected x2" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x2" aria-label="Go to page 2" role="button">2</span></li><li><span class="x2" aria-label="Go to page 3" role="button">3</span></li><li><span class="x2" aria-label="Go to page 4" role="button">4</span></li><li><span class="x2" aria-label="Go to page 5" role="button">5</span></li><li><div class="x4">…</div></li><li><span class="x2" aria-label="Go to page 10" role="button">10</span></li><li><span class="x2" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-disabled Mui-disabled x5" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected x5" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x5" aria-label="Go to page 2" role="button">2</span></li><li><span class="x5" aria-label="Go to page 3" role="button">3</span></li><li><span class="x5" aria-label="Go to page 4" role="button">4</span></li><li><span class="x5" aria-label="Go to page 5" role="button">5</span></li><li><div class="x4">…</div></li><li><span class="x5" aria-label="Go to page 10" role="button">10</span></li><li><span class="x5" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-disabled Mui-disabled x6" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected x6" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x6" aria-label="Go to page 2" role="button">2</span></li><li><span class="x6" aria-label="Go to page 3" role="button">3</span></li><li><span class="x6" aria-label="Go to page 4" role="button">4</span></li><li><span class="x6" aria-label="Go to page 5" role="button">5</span></li><li><div class="x4">…</div></li><li><span class="x6" aria-label="Go to page 10" role="button">10</span></li><li><span class="x6" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-disabled Mui-disabled Mui-selected x2" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to page 2" role="button">2</span></li><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to page 3" role="button">3</span></li><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to page 4" role="button">4</span></li><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to page 5" role="button">5</span></li><li><div class="Mui-disabled x4">…</div></li><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to page 10" role="button">10</span></li><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledOpacity:0.38;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex}.x0{flex-direction:column}.x1{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.x2,.x5,.x6{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary)}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.x4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x2.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x2.Mui-selected{background-color:var(--mui-palette-action-selected)}.x2.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.x2.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.x4.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x5.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x5.Mui-selected{background-color:var(--mui-palette-action-selected)}.x5.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.x5.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.x5.Mui-selected{color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main)}.x5.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.x6.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x6.Mui-selected{background-color:var(--mui-palette-action-selected)}.x6.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.x6.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}.x6.Mui-selected{color:var(--mui-palette-secondary-contrastText);background-color:var(--mui-palette-secondary-main)}.x6.Mui-selected.Mui-disabled{color:var(--mui-palette-action-disabled)}</style>
```

```tsx
<Pagination count={10} />
<Pagination count={10} color="primary" />
<Pagination count={10} color="secondary" />
<Pagination count={10} disabled />
```

:::details BasicPagination.tsx（コードの全体、13行）
```tsx:BasicPagination.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function BasicPagination() {
  return (
    <Stack spacing={2}>
      <Pagination count={10} />
      <Pagination count={10} color="primary" />
      <Pagination count={10} color="secondary" />
      <Pagination count={10} disabled />
    </Stack>
  );
}
```
:::

## 枠付きのページ送り（Outlined pagination）

デモ「PaginationOutlined」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#outlined-pagination)）

```html-embed
<div class="mui-demo"><div class="x0"><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected x2" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x2" aria-label="Go to page 2" role="button">2</span></li><li><span class="x2" aria-label="Go to page 3" role="button">3</span></li><li><span class="x2" aria-label="Go to page 4" role="button">4</span></li><li><span class="x2" aria-label="Go to page 5" role="button">5</span></li><li><div class="x4">…</div></li><li><span class="x2" aria-label="Go to page 10" role="button">10</span></li><li><span class="x2" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-disabled Mui-disabled x5" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected x5" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x5" aria-label="Go to page 2" role="button">2</span></li><li><span class="x5" aria-label="Go to page 3" role="button">3</span></li><li><span class="x5" aria-label="Go to page 4" role="button">4</span></li><li><span class="x5" aria-label="Go to page 5" role="button">5</span></li><li><div class="x4">…</div></li><li><span class="x5" aria-label="Go to page 10" role="button">10</span></li><li><span class="x5" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-disabled Mui-disabled x6" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-selected x6" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="x6" aria-label="Go to page 2" role="button">2</span></li><li><span class="x6" aria-label="Go to page 3" role="button">3</span></li><li><span class="x6" aria-label="Go to page 4" role="button">4</span></li><li><span class="x6" aria-label="Go to page 5" role="button">5</span></li><li><div class="x4">…</div></li><li><span class="x6" aria-label="Go to page 10" role="button">10</span></li><li><span class="x6" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav><nav aria-label="pagination navigation"><ul class="x1"><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to previous page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg></span></li><li><span class="Mui-disabled Mui-disabled Mui-selected x2" aria-current="page" aria-label="page 1" role="button">1</span></li><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to page 2" role="button">2</span></li><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to page 3" role="button">3</span></li><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to page 4" role="button">4</span></li><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to page 5" role="button">5</span></li><li><div class="Mui-disabled x4">…</div></li><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to page 10" role="button">10</span></li><li><span class="Mui-disabled Mui-disabled x2" aria-label="Go to next page" role="button"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg></span></li></ul></nav></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-mainChannel:156 39 176;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-selected:rgba(0,0,0,0.08);--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-activatedOpacity:0.12;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-mainChannel:206 147 216;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-selected:rgba(255,255,255,0.16);--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);--mui-palette-action-disabledOpacity:0.38;--mui-palette-action-activatedOpacity:0.24;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:flex}.x0{flex-direction:column}.x1{flex-wrap:wrap;align-items:center;padding:0;margin:0;list-style:none}.x2,.x5,.x6{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;height:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);border:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;font-size:1.25rem;margin:0 -8px}.x4{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;border-radius:16px;text-align:center;box-sizing:border-box;min-width:32px;padding:0 6px;margin:0 3px;color:var(--mui-palette-text-primary);height:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x2.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x2.Mui-selected{background-color:var(--mui-palette-action-selected)}.x2.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.x2.Mui-selected.Mui-disabled{border-color:var(--mui-palette-action-disabledBackground);color:var(--mui-palette-action-disabled)}.x4.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x5.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x5.Mui-selected{background-color:var(--mui-palette-action-selected)}.x5.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.x5.Mui-selected.Mui-disabled{border-color:var(--mui-palette-action-disabledBackground);color:var(--mui-palette-action-disabled)}.x5.Mui-selected{color:var(--mui-palette-primary-main);border:1px solid rgba(var(--mui-palette-primary-mainChannel) / 0.5);background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-activatedOpacity)))}.x6.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.x6.Mui-selected{background-color:var(--mui-palette-action-selected)}.x6.Mui-selected.Mui-disabled{opacity:1;color:var(--mui-palette-action-disabled);background-color:var(--mui-palette-action-selected)}.x6.Mui-selected.Mui-disabled{border-color:var(--mui-palette-action-disabledBackground);color:var(--mui-palette-action-disabled)}.x6.Mui-selected{color:var(--mui-palette-secondary-main);border:1px solid rgba(var(--mui-palette-secondary-mainChannel) / 0.5);background-color:rgba(var(--mui-palette-secondary-mainChannel) / calc(var(--mui-palette-action-activatedOpacity)))}</style>
```

```tsx
<Pagination count={10} variant="outlined" />
<Pagination count={10} variant="outlined" color="primary" />
<Pagination count={10} variant="outlined" color="secondary" />
<Pagination count={10} variant="outlined" disabled />
```

:::details PaginationOutlined.tsx（コードの全体、13行）
```tsx:PaginationOutlined.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationOutlined() {
  return (
    <Stack spacing={2}>
      <Pagination count={10} variant="outlined" />
      <Pagination count={10} variant="outlined" color="primary" />
      <Pagination count={10} variant="outlined" color="secondary" />
      <Pagination count={10} variant="outlined" disabled />
    </Stack>
  );
}
```
:::
