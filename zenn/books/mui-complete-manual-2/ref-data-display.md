---
title: "部品：Avatar・Badge・Chip・Divider（1/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Avatar](https://mui.com/material-ui/react-avatar/)
- [Badge](https://mui.com/material-ui/react-badge/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# アバター（Avatar）

アバターは、Material Designのあらゆる所に登場し、表からダイアログのメニューまで、さまざまな場面で使われます。

:::message
【この本の注釈】このページの要点
- 画像は`src`か`srcSet`で、文字やアイコンは`children`で渡します
- 大きさはCSSの`height`と`width`で、形は`variant`で変えます
- 画像を読み込めないときは、`children`、`alt`の最初の文字、汎用のアイコンの順に代わりを表示します
- 複数のアバターは`AvatarGroup`で重ねて並べ、`max`・`total`・`renderSurplus`・`spacing`で表示を調整します
:::

## 画像のアバター（Image avatars）

画像のアバターは、標準の`img`のprops、`src`か`srcSet`をコンポーネントに渡して作ります。

デモ「ImageAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#image-avatars)）

![デモ「ImageAvatars」の画面](/images/mui-complete-manual/components/avatars/ImageAvatars.png =700x)

```tsx
<Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
<Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
<Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
```

:::details ImageAvatars.tsx（コードの全体、12行）
```tsx:ImageAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

export default function ImageAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
      <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
    </Stack>
  );
}
```
:::

## 文字のアバター（Letter avatars）

簡単な文字を入れたアバターは、`children`に文字列を渡して作ります。

デモ「LetterAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#letter-avatars)）

![デモ「LetterAvatars」の画面](/images/mui-complete-manual/components/avatars/LetterAvatars.png =700x)

```tsx
<Avatar>H</Avatar>
<Avatar sx={{ bgcolor: deepOrange[500] }}>N</Avatar>
<Avatar sx={{ bgcolor: deepPurple[500] }}>OP</Avatar>
```

:::details LetterAvatars.tsx（コードの全体、13行）
```tsx:LetterAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { deepOrange, deepPurple } from '@mui/material/colors';

export default function LetterAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar>H</Avatar>
      <Avatar sx={{ bgcolor: deepOrange[500] }}>N</Avatar>
      <Avatar sx={{ bgcolor: deepPurple[500] }}>OP</Avatar>
    </Stack>
  );
}
```
:::

アバターの背景色は変えられます。次のデモでは、人の名前から色を作っています。

デモ「BackgroundLetterAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#letter-avatars)）

![デモ「BackgroundLetterAvatars」の画面](/images/mui-complete-manual/components/avatars/BackgroundLetterAvatars.png =700x)

```tsx
<Avatar {...stringAvatar('Kent Dodds')} />
<Avatar {...stringAvatar('Jed Watson')} />
<Avatar {...stringAvatar('Tim Neutkens')} />
```

:::details BackgroundLetterAvatars.tsx（コードの全体、41行）
```tsx:BackgroundLetterAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

function stringToColor(string: string) {
  let hash = 0;
  let i;

  /* eslint-disable no-bitwise */
  for (i = 0; i < string.length; i += 1) {
    hash = string.charCodeAt(i) + ((hash << 5) - hash);
  }

  let color = '#';

  for (i = 0; i < 3; i += 1) {
    const value = (hash >> (i * 8)) & 0xff;
    color += `00${value.toString(16)}`.slice(-2);
  }
  /* eslint-enable no-bitwise */

  return color;
}

function stringAvatar(name: string) {
  return {
    sx: {
      bgcolor: stringToColor(name),
    },
    children: `${name.split(' ')[0][0]}${name.split(' ')[1][0]}`,
  };
}

export default function BackgroundLetterAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar {...stringAvatar('Kent Dodds')} />
      <Avatar {...stringAvatar('Jed Watson')} />
      <Avatar {...stringAvatar('Tim Neutkens')} />
    </Stack>
  );
}
```
:::

## サイズ（Sizes）

アバターの大きさは、CSSの`height`と`width`のプロパティで変えられます。

デモ「SizeAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#sizes)）

![デモ「SizeAvatars」の画面](/images/mui-complete-manual/components/avatars/SizeAvatars.png =700x)

```tsx
<Avatar
  alt="Remy Sharp"
  src="/static/images/avatar/1.jpg"
  sx={{ width: 24, height: 24 }}
/>
<Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
<Avatar
  alt="Remy Sharp"
  src="/static/images/avatar/1.jpg"
  sx={{ width: 56, height: 56 }}
/>
```

:::details SizeAvatars.tsx（コードの全体、20行）
```tsx:SizeAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

export default function SizeAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar
        alt="Remy Sharp"
        src="/static/images/avatar/1.jpg"
        sx={{ width: 24, height: 24 }}
      />
      <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar
        alt="Remy Sharp"
        src="/static/images/avatar/1.jpg"
        sx={{ width: 56, height: 56 }}
      />
    </Stack>
  );
}
```
:::

## アイコンのアバター（Icon avatars）

アイコンのアバターは、`children`にアイコンを渡して作ります。

デモ「IconAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#icon-avatars)）

![デモ「IconAvatars」の画面](/images/mui-complete-manual/components/avatars/IconAvatars.png =700x)

```tsx
<Avatar>
  <FolderIcon />
</Avatar>
<Avatar sx={{ bgcolor: pink[500] }}>
  <PageviewIcon />
</Avatar>
<Avatar sx={{ bgcolor: green[500] }}>
  <AssignmentIcon />
</Avatar>
```

:::details IconAvatars.tsx（コードの全体、22行）
```tsx:IconAvatars.tsx
import { green, pink } from '@mui/material/colors';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import FolderIcon from '@mui/icons-material/Folder';
import PageviewIcon from '@mui/icons-material/Pageview';
import AssignmentIcon from '@mui/icons-material/Assignment';

export default function IconAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar>
        <FolderIcon />
      </Avatar>
      <Avatar sx={{ bgcolor: pink[500] }}>
        <PageviewIcon />
      </Avatar>
      <Avatar sx={{ bgcolor: green[500] }}>
        <AssignmentIcon />
      </Avatar>
    </Stack>
  );
}
```
:::

## バリアント（Variants）

四角や角の丸いアバターが必要なときは、`variant` propを使います。

デモ「VariantAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#variants)）

![デモ「VariantAvatars」の画面](/images/mui-complete-manual/components/avatars/VariantAvatars.png =700x)

```tsx
<Avatar sx={{ bgcolor: deepOrange[500] }} variant="square">
  N
</Avatar>
<Avatar sx={{ bgcolor: green[500] }} variant="rounded">
  <AssignmentIcon />
</Avatar>
```

:::details VariantAvatars.tsx（コードの全体、17行）
```tsx:VariantAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { deepOrange, green } from '@mui/material/colors';
import AssignmentIcon from '@mui/icons-material/Assignment';

export default function VariantAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar sx={{ bgcolor: deepOrange[500] }} variant="square">
        N
      </Avatar>
      <Avatar sx={{ bgcolor: green[500] }} variant="rounded">
        <AssignmentIcon />
      </Avatar>
    </Stack>
  );
}
```
:::

## 代わりの表示（Fallbacks）

アバターの画像を読み込むときにエラーが起きると、コンポーネントは次の順で代わりのものを表示します。

- 渡されたchildren
- `alt`の文の最初の文字
- 汎用のアバターのアイコン

デモ「FallbackAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#fallbacks)）

![デモ「FallbackAvatars」の画面](/images/mui-complete-manual/components/avatars/FallbackAvatars.png =700x)

```tsx
<Avatar
  sx={{ bgcolor: deepOrange[500] }}
  alt="Remy Sharp"
  src="/broken-image.jpg"
>
  B
</Avatar>
<Avatar
  sx={{ bgcolor: deepOrange[500] }}
  alt="Remy Sharp"
  src="/broken-image.jpg"
/>
<Avatar src="/broken-image.jpg" />
```

:::details FallbackAvatars.tsx（コードの全体、23行）
```tsx:FallbackAvatars.tsx
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import { deepOrange } from '@mui/material/colors';

export default function FallbackAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <Avatar
        sx={{ bgcolor: deepOrange[500] }}
        alt="Remy Sharp"
        src="/broken-image.jpg"
      >
        B
      </Avatar>
      <Avatar
        sx={{ bgcolor: deepOrange[500] }}
        alt="Remy Sharp"
        src="/broken-image.jpg"
      />
      <Avatar src="/broken-image.jpg" />
    </Stack>
  );
}
```
:::

## グループ（Grouped）

`AvatarGroup`は、childrenを重ねて並べてレンダーします。アバターの数を制限するには、`max` propを使います。

デモ「GroupAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#grouped)）

![デモ「GroupAvatars」の画面](/images/mui-complete-manual/components/avatars/GroupAvatars.png =700x)

```tsx
<AvatarGroup max={4}>
  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
  <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
  <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
  <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
</AvatarGroup>
```

:::details GroupAvatars.tsx（コードの全体、14行）
```tsx:GroupAvatars.tsx
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';

export default function GroupAvatars() {
  return (
    <AvatarGroup max={4}>
      <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
      <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
      <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
      <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
    </AvatarGroup>
  );
}
```
:::

:::message
【この本の注釈】補足：`max`の既定値は`5`です。数えるときは、あふれた数を示す「+n」のアバターも1つに含みます（根拠：MUI v9.6.0のAvatarGroupの型と実装）。
:::

### アバターの総数（Total avatars）

表示していないアバターの総数を制御する必要があるときは、`total` propを使えます。

デモ「TotalAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#total-avatars)）

![デモ「TotalAvatars」の画面](/images/mui-complete-manual/components/avatars/TotalAvatars.png =700x)

```tsx
<AvatarGroup total={24}>
  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
  <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
  <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
</AvatarGroup>
```

:::details TotalAvatars.tsx（コードの全体、13行）
```tsx:TotalAvatars.tsx
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';

export default function TotalAvatars() {
  return (
    <AvatarGroup total={24}>
      <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
      <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
      <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
    </AvatarGroup>
  );
}
```
:::

### あふれた分の独自の表示（Custom surplus）

あふれた分を示すアバターをカスタマイズするには、`renderSurplus` propにコールバックを設定します。このコールバックは、childrenと`max` propから決まる、あふれた数を引数に受け取り、`React.ReactNode`を返す必要があります。

`renderSurplus` propは、サーバーから送られたデータをもとにあふれた分をレンダーしたいときに役に立ちます。

デモ「CustomSurplusAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#custom-surplus)）

![デモ「CustomSurplusAvatars」の画面](/images/mui-complete-manual/components/avatars/CustomSurplusAvatars.png =700x)

```tsx
<AvatarGroup
  renderSurplus={(surplus) => <span>+{surplus.toString()[0]}k</span>}
  total={4251}
>
  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
  <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
  <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
</AvatarGroup>
```

:::details CustomSurplusAvatars.tsx（コードの全体、16行）
```tsx:CustomSurplusAvatars.tsx
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';

export default function CustomSurplusAvatars() {
  return (
    <AvatarGroup
      renderSurplus={(surplus) => <span>+{surplus.toString()[0]}k</span>}
      total={4251}
    >
      <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
      <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
      <Avatar alt="Agnes Walker" src="/static/images/avatar/4.jpg" />
      <Avatar alt="Trevor Henderson" src="/static/images/avatar/5.jpg" />
    </AvatarGroup>
  );
}
```
:::

### 間隔（Spacing）

`spacing` propで、アバターどうしの間隔を変えられます。用意された値（既定の`"medium"`か`"small"`）のどちらかを使うか、独自の数値を設定します。

デモ「Spacing」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#spacing)）

![デモ「Spacing」の画面](/images/mui-complete-manual/components/avatars/Spacing.png =700x)

```tsx
<AvatarGroup spacing="medium">
  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
  <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
</AvatarGroup>
<AvatarGroup spacing="small">
  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
  <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
</AvatarGroup>
<AvatarGroup spacing={24}>
  <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
  <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
  <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
</AvatarGroup>
```

:::details Spacing.tsx（コードの全体、25行）
```tsx:Spacing.tsx
import Avatar from '@mui/material/Avatar';
import AvatarGroup from '@mui/material/AvatarGroup';
import Stack from '@mui/material/Stack';

export default function Spacing() {
  return (
    <Stack spacing={4}>
      <AvatarGroup spacing="medium">
        <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
        <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
        <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
      </AvatarGroup>
      <AvatarGroup spacing="small">
        <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
        <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
        <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
      </AvatarGroup>
      <AvatarGroup spacing={24}>
        <Avatar alt="Remy Sharp" src="/static/images/avatar/1.jpg" />
        <Avatar alt="Travis Howard" src="/static/images/avatar/2.jpg" />
        <Avatar alt="Cindy Baker" src="/static/images/avatar/3.jpg" />
      </AvatarGroup>
    </Stack>
  );
}
```
:::

## バッジ付き（With badge）

デモ「BadgeAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#with-badge)）

![デモ「BadgeAvatars」の画面](/images/mui-complete-manual/components/avatars/BadgeAvatars.png =700x)

:::details BadgeAvatars.tsx（コード、75行）
```tsx:BadgeAvatars.tsx
import { styled } from '@mui/material/styles';
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';

const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    backgroundColor: '#44b700',
    color: '#44b700',
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    '&::after': {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      animation: 'ripple 1.2s infinite ease-in-out',
      border: '1px solid currentColor',
      content: '""',
    },
  },
  '@keyframes ripple': {
    '0%': {
      transform: 'scale(.8)',
      opacity: 1,
    },
    '100%': {
      transform: 'scale(2.4)',
      opacity: 0,
    },
  },
}));

const SmallAvatar = styled(Avatar)(({ theme }) => ({
  width: 22,
  height: 22,
  border: `2px solid ${theme.palette.background.paper}`,
}));

export default function BadgeAvatars() {
  return (
    <Stack direction="row" spacing={2}>
      <StyledBadge
        overlap="circular"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        variant="dot"
      >
        <Avatar alt="Remy Sharp, online" src="/static/images/avatar/1.jpg" />
      </StyledBadge>
      <Badge
        overlap="circular"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        badgeContent={2}
        color="primary"
      >
        <Avatar
          alt="Travis Howard, 2 unread messages"
          src="/static/images/avatar/2.jpg"
        />
      </Badge>
      <Badge
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        badgeContent={<SmallAvatar alt="" src="/static/images/avatar/1.jpg" />}
      >
        <InsertDriveFileIcon
          color="action"
          fontSize="large"
          titleAccess="Q4 budget spreadsheet, last edited by Remy Sharp"
        />
      </Badge>
    </Stack>
  );
}
```
:::

## アバターのアップロード（Avatar upload）

デモ「UploadAvatars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-avatar/#avatar-upload)）

![デモ「UploadAvatars」の画面](/images/mui-complete-manual/components/avatars/UploadAvatars.png =700x)

:::details UploadAvatars.tsx（コード、53行）
```tsx:UploadAvatars.tsx
import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import ButtonBase from '@mui/material/ButtonBase';

export default function UploadAvatars() {
  const [avatarSrc, setAvatarSrc] = React.useState<string | undefined>(undefined);

  const handleAvatarChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Read the file as a data URL
      const reader = new FileReader();
      reader.onload = () => {
        setAvatarSrc(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <ButtonBase
      component="label"
      role={undefined}
      tabIndex={-1} // prevent label from tab focus
      aria-label="Avatar image"
      sx={{
        borderRadius: '40px',
        '&:has(:focus-visible)': {
          outline: '2px solid',
          outlineOffset: '2px',
        },
      }}
    >
      <Avatar alt="Upload new avatar" src={avatarSrc} />
      <input
        type="file"
        accept="image/*"
        style={{
          border: 0,
          clipPath: 'inset(50%)',
          height: '1px',
          margin: '-1px',
          overflow: 'hidden',
          padding: 0,
          position: 'absolute',
          whiteSpace: 'nowrap',
          width: '1px',
        }}
        onChange={handleAvatarChange}
      />
    </ButtonBase>
  );
}
```
:::

# バッジ（Badge）

Badgeは、子要素の右上に小さなバッジを作ります。

:::message
【この本の注釈】このページの要点
- バッジは補助的な状態を示すものです。意味は、バッジを持つ要素のアクセシブルな名前にも含めます
- `badgeContent`で数やラベルを、`variant="dot"`で数の無い点を表示します
- 表示は`invisible`で制御し、0のときは自動で隠れます。0も見せるには`showZero`を使います
- 位置は`anchorOrigin`で、丸い要素に付けるときは`overlap`で調整します
:::

## 使い方の指針（Usage guidelines）

- 補助的な状態にバッジを使う：バッジは、短い数や小さな状態を示すのに使います。受信箱のボタンの未読のメッセージのように、すでにある操作の部品や項目を補うものです。その状態がそれだけで重要なら、バッジだけに頼らず、UIの中に表示します。
- バッジを持つ要素にラベルを付ける：バッジは別の要素に結び付いた視覚的な手がかりなので、その意味はその要素のアクセシブルな名前に含めます。たとえば、対象の要素には`aria-label="Inbox"`ではなく`aria-label="Inbox, 4 unread messages"`を使います。
- 簡単な状態には点のバッジを使う：点のバッジは文字も数も表示しないので、`Online`や`Unread`のように、周りのUIで状態がはっきり分かるときだけ使います。

デモ「BadgeIntro」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#usage-guidelines)）

![デモ「BadgeIntro」の画面](/images/mui-complete-manual/components/badges/BadgeIntro.png =700x)

```tsx
<IconButton aria-label={label}>
  <Badge
    badgeContent={unreadNotificationsCount}
    color="secondary"
    max={maxVisibleNotifications}
  >
    <MailIcon />
  </Badge>
</IconButton>
```

:::details BadgeIntro.tsx（コードの全体、32行）
```tsx:BadgeIntro.tsx
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import MailIcon from '@mui/icons-material/Mail';

const maxVisibleNotifications = 99;
const unreadNotificationsCount = 100;

function getUnreadNotificationsLabel(count: number) {
  if (count === 0) {
    return 'show no unread notifications';
  }
  if (count > maxVisibleNotifications) {
    return `show more than ${maxVisibleNotifications} unread notifications`;
  }
  return `show ${count} unread notification${count === 1 ? '' : 's'}`;
}

export default function BadgeIntro() {
  const label = getUnreadNotificationsLabel(unreadNotificationsCount);

  return (
    <IconButton aria-label={label}>
      <Badge
        badgeContent={unreadNotificationsCount}
        color="secondary"
        max={maxVisibleNotifications}
      >
        <MailIcon />
      </Badge>
    </IconButton>
  );
}
```
:::

このデモは、同じパターンを`Badge`付きの`ListItemButton`に当てたものです。表示している数を項目のアクセシブルな名前に含めているので、周りのUIの文脈の中で読み上げられます。

デモ「BadgeListItem」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#usage-guidelines)）

![デモ「BadgeListItem」の画面](/images/mui-complete-manual/components/badges/BadgeListItem.png =700x)

```tsx:BadgeListItem.tsx
import Badge from '@mui/material/Badge';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import DraftsIcon from '@mui/icons-material/Drafts';
import InboxIcon from '@mui/icons-material/Inbox';
import SendIcon from '@mui/icons-material/Send';

const unreadMessagesCount = 4;

export default function BadgeListItem() {
  return (
    <Paper variant="outlined" sx={{ width: 320, maxWidth: '100%' }}>
      <List component="nav" aria-label="mail folders" sx={{ py: 0 }}>
        <ListItemButton
          selected
          aria-current="page"
          aria-label={`Inbox, ${unreadMessagesCount} unread messages`}
        >
          <ListItemIcon>
            <Badge badgeContent={unreadMessagesCount} color="primary">
              <InboxIcon />
            </Badge>
          </ListItemIcon>
          <ListItemText primary="Inbox" />
        </ListItemButton>
        <ListItemButton>
          <ListItemIcon>
            <SendIcon />
          </ListItemIcon>
          <ListItemText primary="Sent" />
        </ListItemButton>
        <ListItemButton>
          <ListItemIcon>
            <DraftsIcon />
          </ListItemIcon>
          <ListItemText primary="Drafts" />
        </ListItemButton>
      </List>
    </Paper>
  );
}
```

## バッジの内容（Badge content）

`badgeContent`を使うと、包んだ要素に短い数やラベルを足せます。

デモ「SimpleBadge」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#badge-content)）

![デモ「SimpleBadge」の画面](/images/mui-complete-manual/components/badges/SimpleBadge.png =700x)

```tsx
<IconButton aria-label="show 4 unread messages">
  <Badge badgeContent={4} color="primary">
    <MailIcon />
  </Badge>
</IconButton>
```

:::details SimpleBadge.tsx（コードの全体、13行）
```tsx:SimpleBadge.tsx
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import MailIcon from '@mui/icons-material/Mail';

export default function SimpleBadge() {
  return (
    <IconButton aria-label="show 4 unread messages">
      <Badge badgeContent={4} color="primary">
        <MailIcon />
      </Badge>
    </IconButton>
  );
}
```
:::

### 点のバッジ（Dot badge）

数の無い小さな状態の表示には、`variant="dot"`を使います。

デモ「DotBadge」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#dot-badge)）

![デモ「DotBadge」の画面](/images/mui-complete-manual/components/badges/DotBadge.png =700x)

```tsx
<IconButton aria-label="show new notifications">
  <Badge color="secondary" variant="dot">
    <NotificationsIcon />
  </Badge>
</IconButton>
```

:::details DotBadge.tsx（コードの全体、13行）
```tsx:DotBadge.tsx
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import NotificationsIcon from '@mui/icons-material/Notifications';

export default function DotBadge() {
  return (
    <IconButton aria-label="show new notifications">
      <Badge color="secondary" variant="dot">
        <NotificationsIcon />
      </Badge>
    </IconButton>
  );
}
```
:::

### 表示（Visibility）

バッジを表示するかどうかは、`invisible` propで制御します。

デモ「BadgeVisibility」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#visibility)）

![デモ「BadgeVisibility」の画面](/images/mui-complete-manual/components/badges/BadgeVisibility.png =700x)

```tsx:BadgeVisibility.tsx
import * as React from 'react';
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import Switch from '@mui/material/Switch';
import FormControlLabel from '@mui/material/FormControlLabel';
import MailIcon from '@mui/icons-material/Mail';

const unreadMessagesCount = 4;

export default function BadgeVisibility() {
  const [invisible, setInvisible] = React.useState(false);

  const handleBadgeVisibility = () => {
    setInvisible((previousInvisible) => !previousInvisible);
  };

  return (
    <Stack direction="row" spacing={3} sx={{ alignItems: 'center' }}>
      <IconButton
        aria-label={
          invisible
            ? 'open inbox'
            : `open inbox, ${unreadMessagesCount} unread messages`
        }
      >
        <Badge
          color="secondary"
          badgeContent={unreadMessagesCount}
          invisible={invisible}
        >
          <MailIcon />
        </Badge>
      </IconButton>
      <FormControlLabel
        control={<Switch checked={!invisible} onChange={handleBadgeVisibility} />}
        label="Show unread count"
      />
    </Stack>
  );
}
```

`badgeContent`が0のとき、バッジは自動で隠れます。インターフェースにとって0に意味があるときは、`showZero` propでこの動作を上書きします。

デモ「ShowZeroBadge」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#visibility)）

![デモ「ShowZeroBadge」の画面](/images/mui-complete-manual/components/badges/ShowZeroBadge.png =700x)

```tsx
<IconButton aria-label="show no unread messages">
  <Badge color="secondary" badgeContent={0}>
    <MailIcon />
  </Badge>
</IconButton>
<IconButton aria-label="show 0 unread messages">
  <Badge color="secondary" badgeContent={0} showZero>
    <MailIcon />
  </Badge>
</IconButton>
```

:::details ShowZeroBadge.tsx（コードの全体、21行）
```tsx:ShowZeroBadge.tsx
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import MailIcon from '@mui/icons-material/Mail';

export default function ShowZeroBadge() {
  return (
    <Stack spacing={2} direction="row">
      <IconButton aria-label="show no unread messages">
        <Badge color="secondary" badgeContent={0}>
          <MailIcon />
        </Badge>
      </IconButton>
      <IconButton aria-label="show 0 unread messages">
        <Badge color="secondary" badgeContent={0} showZero>
          <MailIcon />
        </Badge>
      </IconButton>
    </Stack>
  );
}
```
:::

### 最大値（Maximum value）

大きな数値に上限を設けるには、`max` propを使います。

デモ「BadgeMax」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#maximum-value)）

![デモ「BadgeMax」の画面](/images/mui-complete-manual/components/badges/BadgeMax.png =700x)

```tsx
<IconButton aria-label="show 99 unread messages">
  <Badge color="secondary" badgeContent={99}>
    <MailIcon />
  </Badge>
</IconButton>
<IconButton aria-label="show more than 99 unread messages">
  <Badge color="secondary" badgeContent={100}>
    <MailIcon />
  </Badge>
</IconButton>
<IconButton aria-label="show more than 999 unread messages">
  <Badge color="secondary" badgeContent={1000} max={999}>
    <MailIcon />
  </Badge>
</IconButton>
```

:::details BadgeMax.tsx（コードの全体、26行）
```tsx:BadgeMax.tsx
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import IconButton from '@mui/material/IconButton';
import MailIcon from '@mui/icons-material/Mail';

export default function BadgeMax() {
  return (
    <Stack spacing={2} direction="row">
      <IconButton aria-label="show 99 unread messages">
        <Badge color="secondary" badgeContent={99}>
          <MailIcon />
        </Badge>
      </IconButton>
      <IconButton aria-label="show more than 99 unread messages">
        <Badge color="secondary" badgeContent={100}>
          <MailIcon />
        </Badge>
      </IconButton>
      <IconButton aria-label="show more than 999 unread messages">
        <Badge color="secondary" badgeContent={1000} max={999}>
          <MailIcon />
        </Badge>
      </IconButton>
    </Stack>
  );
}
```
:::

:::message
【この本の注釈】補足：`max`の既定値は`99`で、これを超える数値は「99+」のように表示します（根拠：MUI v9.6.0のBadgeの型）。
:::

## カスタマイズ（Customization）

### 色（Color）

`color` propを使うと、テーマのパレットの色をバッジに当てられます。

デモ「ColorBadge」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#color)）

![デモ「ColorBadge」の画面](/images/mui-complete-manual/components/badges/ColorBadge.png =700x)

```tsx
<IconButton aria-label="show 8 shared files">
  <Badge badgeContent={8} color="primary">
    <FolderOpenIcon />
  </Badge>
</IconButton>
<IconButton aria-label="show 2 confirmed events">
  <Badge badgeContent={2} color="success">
    <CalendarMonthIcon />
  </Badge>
</IconButton>
<IconButton aria-label="show 1 critical alert">
  <Badge badgeContent={1} color="error">
    <ReportProblemOutlinedIcon />
  </Badge>
</IconButton>
```

:::details ColorBadge.tsx（コードの全体、28行）
```tsx:ColorBadge.tsx
import Badge from '@mui/material/Badge';
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import FolderOpenIcon from '@mui/icons-material/FolderOpen';
import ReportProblemOutlinedIcon from '@mui/icons-material/ReportProblemOutlined';

export default function ColorBadge() {
  return (
    <Stack spacing={2} direction="row">
      <IconButton aria-label="show 8 shared files">
        <Badge badgeContent={8} color="primary">
          <FolderOpenIcon />
        </Badge>
      </IconButton>
      <IconButton aria-label="show 2 confirmed events">
        <Badge badgeContent={2} color="success">
          <CalendarMonthIcon />
        </Badge>
      </IconButton>
      <IconButton aria-label="show 1 critical alert">
        <Badge badgeContent={1} color="error">
          <ReportProblemOutlinedIcon />
        </Badge>
      </IconButton>
    </Stack>
  );
}
```
:::

### バッジの配置（Badge alignment）

`anchorOrigin` propを使うと、包んだ要素のどの角にもバッジを動かせます。

デモ「BadgeAlignment」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#badge-alignment)）

:::details BadgeAlignment.tsx（コード、152行）
```tsx:BadgeAlignment.tsx
import * as React from 'react';
import Badge from '@mui/material/Badge';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import MailIcon from '@mui/icons-material/Mail';
import { HighlightedCode } from '@mui/internal-core-docs/HighlightedCode';

type BadgeVerticalOrigin = 'top' | 'bottom';
type BadgeHorizontalOrigin = 'right' | 'left';

export default function BadgeAlignment() {
  const [horizontal, setHorizontal] = React.useState<BadgeHorizontalOrigin>('right');
  const [vertical, setVertical] = React.useState<BadgeVerticalOrigin>('top');

  const handleHorizontalChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setHorizontal(event.target.value as BadgeHorizontalOrigin);
  };

  const handleVerticalChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setVertical(event.target.value as BadgeVerticalOrigin);
  };

  const jsx = `
<IconButton aria-label="show 12 unread messages">
  <Badge
    badgeContent={12}
    color="secondary"
    anchorOrigin={{
      vertical: '${vertical}',
      horizontal: '${horizontal}',
    }}
  >
    <MailIcon />
  </Badge>
</IconButton>
`;

  return (
    <Box sx={{ width: '100%' }}>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          '& fieldset': {
            margin: 3,
          },
        }}
      >
        <FormControl component="fieldset">
          <FormLabel component="legend">Vertical</FormLabel>
          <RadioGroup
            name="vertical"
            value={vertical}
            onChange={handleVerticalChange}
          >
            <FormControlLabel value="top" control={<Radio />} label="Top" />
            <FormControlLabel value="bottom" control={<Radio />} label="Bottom" />
          </RadioGroup>
        </FormControl>
        <FormControl component="fieldset">
          <FormLabel component="legend">Horizontal</FormLabel>
          <RadioGroup
            name="horizontal"
            value={horizontal}
            onChange={handleHorizontalChange}
          >
            <FormControlLabel value="right" control={<Radio />} label="Right" />
            <FormControlLabel value="left" control={<Radio />} label="Left" />
          </RadioGroup>
        </FormControl>
      </Box>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          color: 'action.active',
          '& > *': {
            margin: 2,
          },
        }}
      >
        <IconButton aria-label="show unread messages">
          <Badge
            color="secondary"
            variant="dot"
            anchorOrigin={{
              horizontal,
              vertical,
            }}
          >
            <MailIcon />
          </Badge>
        </IconButton>
        <IconButton aria-label="show 1 unread message">
          <Badge
            color="secondary"
            badgeContent={1}
            anchorOrigin={{
              horizontal,
              vertical,
            }}
          >
            <MailIcon />
          </Badge>
        </IconButton>
        <IconButton aria-label="show 12 unread messages">
          <Badge
            color="secondary"
            badgeContent={12}
            anchorOrigin={{
              horizontal,
              vertical,
            }}
          >
            <MailIcon />
          </Badge>
        </IconButton>
        <IconButton aria-label="show more than 99 unread messages">
          <Badge
            color="secondary"
            badgeContent={123}
            anchorOrigin={{
              horizontal,
              vertical,
            }}
          >
            <MailIcon />
          </Badge>
        </IconButton>
        <IconButton aria-label="show more than 999 unread messages">
          <Badge
            color="secondary"
            max={999}
            badgeContent={1337}
            anchorOrigin={{
              horizontal,
              vertical,
            }}
          >
            <MailIcon />
          </Badge>
        </IconButton>
      </Box>
      <HighlightedCode code={jsx} language="jsx" />
    </Box>
  );
}
```
:::

### バッジの重なり（Badge overlap）

包んだ要素が円形のときは、`overlap` propを使います。

デモ「BadgeOverlap」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#badge-overlap)）

![デモ「BadgeOverlap」の画面](/images/mui-complete-manual/components/badges/BadgeOverlap.png =700x)

```tsx
<Badge color="secondary" badgeContent={1}>
  <Rectangle />
</Badge>
<Badge color="secondary" variant="dot">
  <Rectangle />
</Badge>
<Badge color="secondary" overlap="circular" badgeContent={1}>
  <Circle />
</Badge>
<Badge color="secondary" overlap="circular" variant="dot">
  <Circle />
</Badge>
```

:::details BadgeOverlap.tsx（コードの全体、47行）
```tsx:BadgeOverlap.tsx
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';

const shapeSize = 32;

export default function BadgeOverlap() {
  return (
    <Stack spacing={3} direction="row">
      <Badge color="secondary" badgeContent={1}>
        <Rectangle />
      </Badge>
      <Badge color="secondary" variant="dot">
        <Rectangle />
      </Badge>
      <Badge color="secondary" overlap="circular" badgeContent={1}>
        <Circle />
      </Badge>
      <Badge color="secondary" overlap="circular" variant="dot">
        <Circle />
      </Badge>
    </Stack>
  );
}

function Rectangle() {
  return (
    <Box
      component="span"
      sx={{ bgcolor: 'primary.main', width: shapeSize, height: shapeSize }}
    />
  );
}

function Circle() {
  return (
    <Box
      component="span"
      sx={{
        bgcolor: 'primary.main',
        width: shapeSize,
        height: shapeSize,
        borderRadius: '50%',
      }}
    />
  );
}
```
:::

### 独自のスタイル（Custom styles）

バッジをカスタマイズするには、テーマのスタイルの上書き、`sx` prop、`styled()`を使います。詳しくは[カスタマイズのガイド](https://mui.com/material-ui/customization/how-to-customize/)を参照してください。

デモ「CustomizedBadges」（[公式サイトで動きを見る](https://mui.com/material-ui/react-badge/#custom-styles)）

![デモ「CustomizedBadges」の画面](/images/mui-complete-manual/components/badges/CustomizedBadges.png =700x)

:::details CustomizedBadges.tsx（コード、79行）
```tsx:CustomizedBadges.tsx
import Badge from '@mui/material/Badge';
import Avatar from '@mui/material/Avatar';
import List from '@mui/material/List';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';

type ContactStatus = 'online' | 'offline';

const statusLabels: Record<ContactStatus, string> = {
  online: 'Online',
  offline: 'Offline',
};

const contacts = [
  { name: 'Remy Sharp', initials: 'R', status: 'online' },
  { name: 'Travis Howard', initials: 'T', status: 'offline' },
  { name: 'Cindy Baker', initials: 'C', status: 'online' },
] as const;

const ContactStatusBadge = styled(Badge, {
  shouldForwardProp: (prop) => prop !== 'status',
})<{ status: ContactStatus }>(({ theme, status }) => {
  const themePalette = (theme.vars ?? theme).palette;
  const offlineBadgeColor = theme.vars
    ? theme.vars.palette.Avatar.defaultBg
    : theme.palette.grey[400];

  return {
    '& .MuiBadge-badge': {
      height: 10,
      minWidth: 10,
      border: `1px solid ${themePalette.grey[300]}`,
      boxShadow: `0 0 0 2px ${themePalette.background.paper}`,
      ...(status === 'offline' && {
        backgroundColor: offlineBadgeColor,
        ...(theme.vars
          ? {}
          : theme.applyStyles('dark', {
              backgroundColor: theme.palette.grey[600],
            })),
      }),
    },
  };
});

export default function CustomizedBadges() {
  return (
    <Paper variant="outlined" sx={{ width: 320, maxWidth: '100%' }}>
      <List component="nav" aria-label="contacts" sx={{ py: 0 }}>
        {contacts.map((contact) => {
          const statusLabel = statusLabels[contact.status];

          return (
            <ListItemButton
              key={contact.name}
              aria-label={`${contact.name}, ${contact.status}`}
            >
              <ListItemAvatar>
                <ContactStatusBadge
                  status={contact.status}
                  color={contact.status === 'online' ? 'success' : 'default'}
                  variant="dot"
                  overlap="circular"
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                >
                  <Avatar>{contact.initials}</Avatar>
                </ContactStatusBadge>
              </ListItemAvatar>
              <ListItemText primary={contact.name} secondary={statusLabel} />
            </ListItemButton>
          );
        })}
      </List>
    </Paper>
  );
}
```
:::
