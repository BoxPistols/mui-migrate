---
title: "部品：Bottom Navigation・Breadcrumbs・Link・Pagination（1/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Bottom Navigation](https://mui.com/material-ui/react-bottom-navigation/)
- [Breadcrumbs](https://mui.com/material-ui/react-breadcrumbs/)
- [Links](https://mui.com/material-ui/react-link/)
- [Pagination](https://mui.com/material-ui/react-pagination/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# ボトムナビゲーション（Bottom Navigation）

Bottom Navigationのバーを使うと、アプリの主な行き先の間を移動できます。

ボトムナビゲーションのバーは、画面の下に3〜5個の行き先を表示します。それぞれの行き先は、アイコンと任意の文字のラベルで表します。ボトムナビゲーションのアイコンを押すと、利用者はそのアイコンに結び付いた最上位のナビゲーションの行き先へ移動します。

:::message
【この本の注釈】このページの要点
- 操作が3つだけなら、アイコンと文字のラベルを常に両方表示します
- 操作が4つか5つなら、選ばれていない項目はアイコンだけにします
- クライアント側だけで画面を移動するには、`BottomNavigationAction`の`component` propにルーティングのライブラリのリンクを渡します
:::

## ボトムナビゲーション（Bottom navigation）

操作が3つだけのときは、アイコンと文字のラベルを常に両方表示します。

デモ「SimpleBottomNavigation」（[公式サイトで動きを見る](https://mui.com/material-ui/react-bottom-navigation/#bottom-navigation)）

![デモ「SimpleBottomNavigation」の画面](/images/mui-complete-manual/components/bottom-navigation/SimpleBottomNavigation.png =700x)

```tsx
<BottomNavigation
  showLabels
  value={value}
  onChange={(event, newValue) => {
    setValue(newValue);
  }}
>
  <BottomNavigationAction label="Recents" icon={<RestoreIcon />} />
  <BottomNavigationAction label="Favorites" icon={<FavoriteIcon />} />
  <BottomNavigationAction label="Nearby" icon={<LocationOnIcon />} />
</BottomNavigation>
```

:::details SimpleBottomNavigation.tsx（コードの全体、27行）
```tsx:SimpleBottomNavigation.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';

export default function SimpleBottomNavigation() {
  const [value, setValue] = React.useState(0);

  return (
    <Box sx={{ width: 500 }}>
      <BottomNavigation
        showLabels
        value={value}
        onChange={(event, newValue) => {
          setValue(newValue);
        }}
      >
        <BottomNavigationAction label="Recents" icon={<RestoreIcon />} />
        <BottomNavigationAction label="Favorites" icon={<FavoriteIcon />} />
        <BottomNavigationAction label="Nearby" icon={<LocationOnIcon />} />
      </BottomNavigation>
    </Box>
  );
}
```
:::

## ラベルの無いボトムナビゲーション（Bottom navigation with no label）

操作が4つか5つのときは、選ばれていない項目はアイコンだけで表示します。

デモ「LabelBottomNavigation」（[公式サイトで動きを見る](https://mui.com/material-ui/react-bottom-navigation/#bottom-navigation-with-no-label)）

![デモ「LabelBottomNavigation」の画面](/images/mui-complete-manual/components/bottom-navigation/LabelBottomNavigation.png =700x)

```tsx:LabelBottomNavigation.tsx
import * as React from 'react';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import FolderIcon from '@mui/icons-material/Folder';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import LocationOnIcon from '@mui/icons-material/LocationOn';

export default function LabelBottomNavigation() {
  const [value, setValue] = React.useState('recents');

  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  return (
    <BottomNavigation sx={{ width: 500 }} value={value} onChange={handleChange}>
      <BottomNavigationAction
        label="Recents"
        value="recents"
        icon={<RestoreIcon />}
      />
      <BottomNavigationAction
        label="Favorites"
        value="favorites"
        icon={<FavoriteIcon />}
      />
      <BottomNavigationAction
        label="Nearby"
        value="nearby"
        icon={<LocationOnIcon />}
      />
      <BottomNavigationAction label="Folder" value="folder" icon={<FolderIcon />} />
    </BottomNavigation>
  );
}
```

## 固定の配置（Fixed positioning）

このデモでは、画面上の内容の量に関係なく、ボトムナビゲーションを下に固定しています。

デモ「FixedBottomNavigation」（[公式サイトで動きを見る](https://mui.com/material-ui/react-bottom-navigation/#fixed-positioning)）

![デモ「FixedBottomNavigation」の画面](/images/mui-complete-manual/components/bottom-navigation/FixedBottomNavigation.png =700x)
*縦に長いデモなので、上の900pxだけを載せています。*

:::details FixedBottomNavigation.tsx（コード、110行）
```tsx:FixedBottomNavigation.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import CssBaseline from '@mui/material/CssBaseline';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import RestoreIcon from '@mui/icons-material/Restore';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ArchiveIcon from '@mui/icons-material/Archive';
import Paper from '@mui/material/Paper';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import Avatar from '@mui/material/Avatar';

function refreshMessages(): MessageExample[] {
  const getRandomInt = (max: number) => Math.floor(Math.random() * Math.floor(max));

  return Array.from(new Array(50)).map(
    () => messageExamples[getRandomInt(messageExamples.length)],
  );
}

export default function FixedBottomNavigation() {
  const [value, setValue] = React.useState(0);
  const ref = React.useRef<HTMLDivElement>(null);
  const [messages, setMessages] = React.useState(() => refreshMessages());

  React.useEffect(() => {
    (ref.current as HTMLDivElement).ownerDocument.body.scrollTop = 0;
    setMessages(refreshMessages());
  }, [value, setMessages]);

  return (
    <Box sx={{ pb: 7 }} ref={ref}>
      <CssBaseline />
      <List>
        {messages.map(({ primary, secondary, person }, index) => (
          <ListItemButton key={index + person}>
            <ListItemAvatar>
              <Avatar alt="Profile Picture" src={person} />
            </ListItemAvatar>
            <ListItemText primary={primary} secondary={secondary} />
          </ListItemButton>
        ))}
      </List>
      <Paper sx={{ position: 'fixed', bottom: 0, left: 0, right: 0 }} elevation={3}>
        <BottomNavigation
          showLabels
          value={value}
          onChange={(event, newValue) => {
            setValue(newValue);
          }}
        >
          <BottomNavigationAction label="Recents" icon={<RestoreIcon />} />
          <BottomNavigationAction label="Favorites" icon={<FavoriteIcon />} />
          <BottomNavigationAction label="Archive" icon={<ArchiveIcon />} />
        </BottomNavigation>
      </Paper>
    </Box>
  );
}

interface MessageExample {
  primary: string;
  secondary: string;
  person: string;
}

const messageExamples: readonly MessageExample[] = [
  {
    primary: 'Brunch this week?',
    secondary: "I'll be in the neighbourhood this week. Let's grab a bite to eat",
    person: '/static/images/avatar/5.jpg',
  },
  {
    primary: 'Birthday Gift',
    secondary: `Do you have a suggestion for a good present for John on his work
      anniversary. I am really confused & would love your thoughts on it.`,
    person: '/static/images/avatar/1.jpg',
  },
  {
    primary: 'Recipe to try',
    secondary: 'I am try out this new BBQ recipe, I think this might be amazing',
    person: '/static/images/avatar/2.jpg',
  },
  {
    primary: 'Yes!',
    secondary: 'I have the tickets to the ReactConf for this year.',
    person: '/static/images/avatar/3.jpg',
  },
  {
    primary: "Doctor's Appointment",
    secondary: 'My appointment for the doctor was rescheduled for next Saturday.',
    person: '/static/images/avatar/4.jpg',
  },
  {
    primary: 'Discussion',
    secondary: `Menus that are generated by the bottom app bar (such as a bottom
      navigation drawer or overflow menu) open as bottom sheets at a higher elevation
      than the bar.`,
    person: '/static/images/avatar/5.jpg',
  },
  {
    primary: 'Summer BBQ',
    secondary: `Who wants to have a cookout this weekend? I just got some furniture
      for my backyard and would love to fire up the grill.`,
    person: '/static/images/avatar/1.jpg',
  },
];
```
:::

## サードパーティのルーティングのライブラリ（Third-party routing library）

よくある使い方の1つは、サーバーとのHTTPの往復をせずに、クライアントだけで画面を移動することです。この使い方のために、`BottomNavigationAction`コンポーネントには`component` propがあります。[詳しいガイド](https://mui.com/material-ui/integrations/routing/)を参照してください。

# パンくずリスト（Breadcrumbs）

パンくずリストは、サイトの階層の中でのページの位置を見えるようにするリンクの並びで、どの上位の階層へも移動できるようにします。

:::message
【この本の注釈】このページの要点
- 区切りの文字は、文字列やSVGのアイコンに替えられます
- 項目が多いときは折りたたんで表示し、折りたたんだリンクをMenuで出す方法もあります
- `Breadcrumbs`には`aria-label`で説明を付けます
:::

## 基本のパンくずリスト（Basic breadcrumbs）

デモ「BasicBreadcrumbs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#basic-breadcrumbs)）

![デモ「BasicBreadcrumbs」の画面](/images/mui-complete-manual/components/breadcrumbs/BasicBreadcrumbs.png =700x)

```tsx
<Breadcrumbs aria-label="breadcrumb">
  <Link underline="hover" color="inherit" href="/">
    MUI
  </Link>
  <Link
    underline="hover"
    color="inherit"
    href="/material-ui/getting-started/installation/"
  >
    Core
  </Link>
  <Typography sx={{ color: 'text.primary' }}>Breadcrumbs</Typography>
</Breadcrumbs>
```

:::details BasicBreadcrumbs.tsx（コードの全体、29行）
```tsx:BasicBreadcrumbs.tsx
import * as React from 'react';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';

function handleClick(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

export default function BasicBreadcrumbs() {
  return (
    <div role="presentation" onClick={handleClick}>
      <Breadcrumbs aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="/">
          MUI
        </Link>
        <Link
          underline="hover"
          color="inherit"
          href="/material-ui/getting-started/installation/"
        >
          Core
        </Link>
        <Typography sx={{ color: 'text.primary' }}>Breadcrumbs</Typography>
      </Breadcrumbs>
    </div>
  );
}
```
:::

## 最後の項目を操作できるようにする（Active last breadcrumb）

最後の項目も操作できるままにします。

デモ「ActiveLastBreadcrumb」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#active-last-breadcrumb)）

![デモ「ActiveLastBreadcrumb」の画面](/images/mui-complete-manual/components/breadcrumbs/ActiveLastBreadcrumb.png =700x)

```tsx:ActiveLastBreadcrumb.tsx
import * as React from 'react';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';

function handleClick(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

export default function ActiveLastBreadcrumb() {
  return (
    <div role="presentation" onClick={handleClick}>
      <Breadcrumbs aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="/">
          MUI
        </Link>
        <Link
          underline="hover"
          color="inherit"
          href="/material-ui/getting-started/installation/"
        >
          Core
        </Link>
        <Link
          underline="hover"
          href="/material-ui/react-breadcrumbs/"
          aria-current="page"
          sx={{
            color: 'text.primary',
          }}
        >
          Breadcrumbs
        </Link>
      </Breadcrumbs>
    </div>
  );
}
```

## 独自の区切り（Custom separator）

次の例では、2つの文字列の区切りと、SVGのアイコンを使っています。

デモ「CustomSeparator」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#custom-separator)）

![デモ「CustomSeparator」の画面](/images/mui-complete-manual/components/breadcrumbs/CustomSeparator.png =700x)

```tsx
<Breadcrumbs separator="›" aria-label="breadcrumb">
  {breadcrumbs}
</Breadcrumbs>
<Breadcrumbs separator="-" aria-label="breadcrumb">
  {breadcrumbs}
</Breadcrumbs>
<Breadcrumbs
  separator={<NavigateNextIcon fontSize="small" />}
  aria-label="breadcrumb"
>
  {breadcrumbs}
</Breadcrumbs>
```

:::details CustomSeparator.tsx（コードの全体、48行）
```tsx:CustomSeparator.tsx
import * as React from 'react';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

function handleClick(event: React.MouseEvent<HTMLAnchorElement, MouseEvent>) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

export default function CustomSeparator() {
  const breadcrumbs = [
    <Link underline="hover" key="1" color="inherit" href="/" onClick={handleClick}>
      MUI
    </Link>,
    <Link
      underline="hover"
      key="2"
      color="inherit"
      href="/material-ui/getting-started/installation/"
      onClick={handleClick}
    >
      Core
    </Link>,
    <Typography key="3" sx={{ color: 'text.primary' }}>
      Breadcrumb
    </Typography>,
  ];

  return (
    <Stack spacing={2}>
      <Breadcrumbs separator="›" aria-label="breadcrumb">
        {breadcrumbs}
      </Breadcrumbs>
      <Breadcrumbs separator="-" aria-label="breadcrumb">
        {breadcrumbs}
      </Breadcrumbs>
      <Breadcrumbs
        separator={<NavigateNextIcon fontSize="small" />}
        aria-label="breadcrumb"
      >
        {breadcrumbs}
      </Breadcrumbs>
    </Stack>
  );
}
```
:::

## アイコン付きのパンくずリスト（Breadcrumbs with icons）

デモ「IconBreadcrumbs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#breadcrumbs-with-icons)）

![デモ「IconBreadcrumbs」の画面](/images/mui-complete-manual/components/breadcrumbs/IconBreadcrumbs.png =700x)

```tsx:IconBreadcrumbs.tsx
import * as React from 'react';
import Typography from '@mui/material/Typography';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import HomeIcon from '@mui/icons-material/Home';
import WhatshotIcon from '@mui/icons-material/Whatshot';
import GrainIcon from '@mui/icons-material/Grain';

function handleClick(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

export default function IconBreadcrumbs() {
  return (
    <div role="presentation" onClick={handleClick}>
      <Breadcrumbs aria-label="breadcrumb">
        <Link
          underline="hover"
          sx={{ display: 'flex', alignItems: 'center' }}
          color="inherit"
          href="/"
        >
          <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          MUI
        </Link>
        <Link
          underline="hover"
          sx={{ display: 'flex', alignItems: 'center' }}
          color="inherit"
          href="/material-ui/getting-started/installation/"
        >
          <WhatshotIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Core
        </Link>
        <Typography
          sx={{ color: 'text.primary', display: 'flex', alignItems: 'center' }}
        >
          <GrainIcon sx={{ mr: 0.5 }} fontSize="inherit" />
          Breadcrumb
        </Typography>
      </Breadcrumbs>
    </div>
  );
}
```

## 折りたたんだパンくずリスト（Collapsed breadcrumbs）

デモ「CollapsedBreadcrumbs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#collapsed-breadcrumbs)）

![デモ「CollapsedBreadcrumbs」の画面](/images/mui-complete-manual/components/breadcrumbs/CollapsedBreadcrumbs.png =700x)

```tsx
<Breadcrumbs maxItems={2} aria-label="breadcrumb">
  <Link underline="hover" color="inherit" href="#">
    Home
  </Link>
  <Link underline="hover" color="inherit" href="#">
    Catalog
  </Link>
  <Link underline="hover" color="inherit" href="#">
    Accessories
  </Link>
  <Link underline="hover" color="inherit" href="#">
    New Collection
  </Link>
  <Typography sx={{ color: 'text.primary' }}>Belts</Typography>
</Breadcrumbs>
```

:::details CollapsedBreadcrumbs.tsx（コードの全体、31行）
```tsx:CollapsedBreadcrumbs.tsx
import * as React from 'react';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';

function handleClick(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

export default function CollapsedBreadcrumbs() {
  return (
    <div role="presentation" onClick={handleClick}>
      <Breadcrumbs maxItems={2} aria-label="breadcrumb">
        <Link underline="hover" color="inherit" href="#">
          Home
        </Link>
        <Link underline="hover" color="inherit" href="#">
          Catalog
        </Link>
        <Link underline="hover" color="inherit" href="#">
          Accessories
        </Link>
        <Link underline="hover" color="inherit" href="#">
          New Collection
        </Link>
        <Typography sx={{ color: 'text.primary' }}>Belts</Typography>
      </Breadcrumbs>
    </div>
  );
}
```
:::

:::message
【この本の注釈】補足：項目の数が`maxItems`（既定値は`8`）を超えると折りたたみ、最初の`itemsBeforeCollapse`個（既定値は`1`）と最後の`itemsAfterCollapse`個（既定値は`1`）だけを表示します（根拠：MUI v9.6.0のBreadcrumbsの型）。
:::

## メニューで詰めて表示する（Condensed with menu）

別の方法として、Menuコンポーネントを足し、詰めたリンクをドロップダウンのリストで表示することも検討してください。

デモ「CondensedWithMenu」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#condensed-with-menu)）

![デモ「CondensedWithMenu」の画面](/images/mui-complete-manual/components/breadcrumbs/CondensedWithMenu.png =700x)

:::details CondensedWithMenu.tsx（コード、51行）
```tsx:CondensedWithMenu.tsx
import * as React from 'react';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Link from '@mui/material/Link';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';

export default function CondensedWithMenu() {
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement> | null) => {
    if (event) {
      setAnchorEl(event.currentTarget);
    }
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <React.Fragment>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        aria-labelledby="with-menu-demo-breadcrumbs"
      >
        <MenuItem onClick={handleClose}>Breadcrumb 2</MenuItem>
        <MenuItem onClick={handleClose}>Breadcrumb 3</MenuItem>
        <MenuItem onClick={handleClose}>Breadcrumb 4</MenuItem>
      </Menu>
      <Breadcrumbs aria-label="breadcrumbs">
        <Link color="primary" href="#condensed-with-menu">
          Breadcrumb 1
        </Link>
        <IconButton color="primary" size="small" onClick={handleClick}>
          <MoreHorizIcon />
        </IconButton>
        <Link color="primary" href="#condensed-with-menu">
          Breadcrumb 5
        </Link>
        <Link color="primary" href="#condensed-with-menu">
          Breadcrumb 6
        </Link>
      </Breadcrumbs>
    </React.Fragment>
  );
}
```
:::

## カスタマイズ（Customization）

次はコンポーネントをカスタマイズする例です。詳しくは[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を参照してください。

デモ「CustomizedBreadcrumbs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#customization)）

![デモ「CustomizedBreadcrumbs」の画面](/images/mui-complete-manual/components/breadcrumbs/CustomizedBreadcrumbs.png =700x)

```tsx
<Breadcrumbs aria-label="breadcrumb">
  <StyledBreadcrumb
    component="a"
    href="#"
    label="Home"
    icon={<HomeIcon fontSize="small" />}
  />
  <StyledBreadcrumb component="a" href="#" label="Catalog" />
  <StyledBreadcrumb
    label="Accessories"
    deleteIcon={<ExpandMoreIcon />}
    onDelete={handleClick}
  />
</Breadcrumbs>
```

:::details CustomizedBreadcrumbs.tsx（コードの全体、57行）
```tsx:CustomizedBreadcrumbs.tsx
import * as React from 'react';
import { emphasize, styled } from '@mui/material/styles';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Chip from '@mui/material/Chip';
import HomeIcon from '@mui/icons-material/Home';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const StyledBreadcrumb = styled(Chip)(({ theme }) => {
  return {
    backgroundColor: theme.palette.grey[100],
    height: theme.spacing(3),
    color: (theme.vars || theme).palette.text.primary,
    fontWeight: theme.typography.fontWeightRegular,
    '&:hover, &:focus': {
      backgroundColor: emphasize(theme.palette.grey[100], 0.06),
      ...theme.applyStyles('dark', {
        backgroundColor: emphasize(theme.palette.grey[800], 0.06),
      }),
    },
    '&:active': {
      boxShadow: theme.shadows[1],
      backgroundColor: emphasize(theme.palette.grey[100], 0.12),
      ...theme.applyStyles('dark', {
        backgroundColor: emphasize(theme.palette.grey[800], 0.12),
      }),
    },
    ...theme.applyStyles('dark', {
      backgroundColor: theme.palette.grey[800],
    }),
  };
}) as typeof Chip; // TypeScript only: need a type cast here because https://github.com/Microsoft/TypeScript/issues/26591

function handleClick(event: React.MouseEvent<Element, MouseEvent>) {
  event.preventDefault();
  console.info('You clicked a breadcrumb.');
}

export default function CustomizedBreadcrumbs() {
  return (
    <div role="presentation" onClick={handleClick}>
      <Breadcrumbs aria-label="breadcrumb">
        <StyledBreadcrumb
          component="a"
          href="#"
          label="Home"
          icon={<HomeIcon fontSize="small" />}
        />
        <StyledBreadcrumb component="a" href="#" label="Catalog" />
        <StyledBreadcrumb
          label="Accessories"
          deleteIcon={<ExpandMoreIcon />}
          onDelete={handleClick}
        />
      </Breadcrumbs>
    </div>
  );
}
```
:::

## react-routerとの連携（Integration with react-router）

デモ「RouterBreadcrumbs」（[公式サイトで動きを見る](https://mui.com/material-ui/react-breadcrumbs/#integration-with-react-router)）

![デモ「RouterBreadcrumbs」の画面](/images/mui-complete-manual/components/breadcrumbs/RouterBreadcrumbs.png =700x)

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

![デモ「Links」の画面](/images/mui-complete-manual/components/links/Links.png =700x)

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

![デモ「UnderlineLink」の画面](/images/mui-complete-manual/components/links/UnderlineLink.png =700x)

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

![デモ「ButtonLink」の画面](/images/mui-complete-manual/components/links/ButtonLink.png =700x)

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

![デモ「BasicPagination」の画面](/images/mui-complete-manual/components/pagination/BasicPagination.png =700x)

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

![デモ「PaginationOutlined」の画面](/images/mui-complete-manual/components/pagination/PaginationOutlined.png =700x)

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

## 角の丸いページ送り（Rounded pagination）

デモ「PaginationRounded」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#rounded-pagination)）

![デモ「PaginationRounded」の画面](/images/mui-complete-manual/components/pagination/PaginationRounded.png =700x)

```tsx
<Pagination count={10} shape="rounded" />
<Pagination count={10} variant="outlined" shape="rounded" />
```

:::details PaginationRounded.tsx（コードの全体、11行）
```tsx:PaginationRounded.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationRounded() {
  return (
    <Stack spacing={2}>
      <Pagination count={10} shape="rounded" />
      <Pagination count={10} variant="outlined" shape="rounded" />
    </Stack>
  );
}
```
:::

## ページ送りの大きさ（Pagination size）

デモ「PaginationSize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#pagination-size)）

![デモ「PaginationSize」の画面](/images/mui-complete-manual/components/pagination/PaginationSize.png =700x)

```tsx
<Pagination count={10} size="small" />
<Pagination count={10} />
<Pagination count={10} size="large" />
```

:::details PaginationSize.tsx（コードの全体、12行）
```tsx:PaginationSize.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationSize() {
  return (
    <Stack spacing={2}>
      <Pagination count={10} size="small" />
      <Pagination count={10} />
      <Pagination count={10} size="large" />
    </Stack>
  );
}
```
:::

## ボタン（Buttons）

必要に応じて、最初のページと最後のページへのボタンを有効にしたり、前のページと次のページへのボタンを無効にしたりできます。

デモ「PaginationButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#buttons)）

![デモ「PaginationButtons」の画面](/images/mui-complete-manual/components/pagination/PaginationButtons.png =700x)

```tsx
<Pagination count={10} showFirstButton showLastButton />
<Pagination count={10} hidePrevButton hideNextButton />
```

:::details PaginationButtons.tsx（コードの全体、11行）
```tsx:PaginationButtons.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationButtons() {
  return (
    <Stack spacing={2}>
      <Pagination count={10} showFirstButton showLastButton />
      <Pagination count={10} hidePrevButton hideNextButton />
    </Stack>
  );
}
```
:::

## アイコンのカスタマイズ（Custom icons）

操作のアイコンはカスタマイズできます。

デモ「CustomIcons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#custom-icons)）

![デモ「CustomIcons」の画面](/images/mui-complete-manual/components/pagination/CustomIcons.png =700x)

```tsx
<Pagination
  count={10}
  renderItem={(item) => (
    <PaginationItem
      slots={{ previous: ArrowBackIcon, next: ArrowForwardIcon }}
      {...item}
    />
  )}
/>
```

:::details CustomIcons.tsx（コードの全体、21行）
```tsx:CustomIcons.tsx
import Pagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';
import Stack from '@mui/material/Stack';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

export default function CustomIcons() {
  return (
    <Stack spacing={2}>
      <Pagination
        count={10}
        renderItem={(item) => (
          <PaginationItem
            slots={{ previous: ArrowBackIcon, next: ArrowForwardIcon }}
            {...item}
          />
        )}
      />
    </Stack>
  );
}
```
:::

## ページの範囲（Pagination ranges）

現在のページの両側にいくつの数字を表示するかを`siblingCount` propで、最初と最後のページ番号の隣にいくつ表示するかを`boundaryCount` propで指定できます。

デモ「PaginationRanges」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#pagination-ranges)）

![デモ「PaginationRanges」の画面](/images/mui-complete-manual/components/pagination/PaginationRanges.png =700x)

```tsx
<Pagination count={11} defaultPage={6} siblingCount={0} />
<Pagination count={11} defaultPage={6} /> {/* Default ranges */}
<Pagination count={11} defaultPage={6} siblingCount={0} boundaryCount={2} />
<Pagination count={11} defaultPage={6} boundaryCount={2} />
```

:::details PaginationRanges.tsx（コードの全体、13行）
```tsx:PaginationRanges.tsx
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationRanges() {
  return (
    <Stack spacing={2}>
      <Pagination count={11} defaultPage={6} siblingCount={0} />
      <Pagination count={11} defaultPage={6} /> {/* Default ranges */}
      <Pagination count={11} defaultPage={6} siblingCount={0} boundaryCount={2} />
      <Pagination count={11} defaultPage={6} boundaryCount={2} />
    </Stack>
  );
}
```
:::

## 制御されたページ送り（Controlled pagination）

デモ「PaginationControlled」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#controlled-pagination)）

![デモ「PaginationControlled」の画面](/images/mui-complete-manual/components/pagination/PaginationControlled.png =700x)

```tsx
<Typography>Page: {page}</Typography>
<Pagination count={10} page={page} onChange={handleChange} />
```

:::details PaginationControlled.tsx（コードの全体、18行）
```tsx:PaginationControlled.tsx
import * as React from 'react';
import Typography from '@mui/material/Typography';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';

export default function PaginationControlled() {
  const [page, setPage] = React.useState(1);
  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  return (
    <Stack spacing={2}>
      <Typography>Page: {page}</Typography>
      <Pagination count={10} page={page} onChange={handleChange} />
    </Stack>
  );
}
```
:::

## ルーターとの連携（Router integration）

デモ「PaginationLink」（[公式サイトで動きを見る](https://mui.com/material-ui/react-pagination/#router-integration)）

![デモ「PaginationLink」の画面](/images/mui-complete-manual/components/pagination/PaginationLink.png =700x)

```tsx
<MemoryRouter initialEntries={['/inbox']} initialIndex={0}>
  <Routes>
    <Route path="*" element={<Content />} />
  </Routes>
</MemoryRouter>
```

:::details PaginationLink.tsx（コードの全体、32行）
```tsx:PaginationLink.tsx
import { Link, MemoryRouter, Route, Routes, useLocation } from 'react-router';
import Pagination from '@mui/material/Pagination';
import PaginationItem from '@mui/material/PaginationItem';

function Content() {
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const page = parseInt(query.get('page') || '1', 10);
  return (
    <Pagination
      page={page}
      count={10}
      renderItem={(item) => (
        <PaginationItem
          component={Link}
          to={`/inbox${item.page === 1 ? '' : `?page=${item.page}`}`}
          {...item}
        />
      )}
    />
  );
}

export default function PaginationLink() {
  return (
    <MemoryRouter initialEntries={['/inbox']} initialIndex={0}>
      <Routes>
        <Route path="*" element={<Content />} />
      </Routes>
    </MemoryRouter>
  );
}
```
:::
