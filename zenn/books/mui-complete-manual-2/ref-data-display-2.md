---
title: "部品：Avatar・Badge・Chip・Divider（2/3）チップ（Chip）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Chip](https://mui.com/material-ui/react-chip/)
- [Divider](https://mui.com/material-ui/react-divider/)
- [Avatar API](https://mui.com/material-ui/api/avatar/)
- [AvatarGroup API](https://mui.com/material-ui/api/avatar-group/)
- [Badge API](https://mui.com/material-ui/api/badge/)
- [Chip API](https://mui.com/material-ui/api/chip/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# チップ（Chip）

チップは、入力、属性、操作を表す小さな要素です。

チップを使うと、利用者は情報を入力したり、選択をしたり、内容を絞り込んだり、操作を実行したりできます。

ここでは単独のコンポーネントとして載せていますが、最もよくある使い方は何らかの入力の中で使うものです。そのため、ここで示す動作の一部は、実際に使う場面の中では示していません。

:::message
【この本の注釈】このページの要点
- Chipのバリアントは、塗りつぶし（既定）と枠線の2つです
- `onClick`を渡すとクリックでき、`onDelete`を渡すと削除のアイコンが出ます
- 先頭には`avatar`でアバターを、`icon`でアイコンを置けます
- 複数行で表示するには、`sx`で高さとラベルの`whiteSpace`を変えます
:::

## 基本のチップ（Basic chip）

`Chip`コンポーネントは、枠線と塗りつぶしのスタイルに対応しています。

デモ「BasicChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#basic-chip)）

![デモ「BasicChips」の画面](/images/mui-complete-manual/components/chips/BasicChips.png =700x)

```tsx
<Chip label="Chip Filled" />
<Chip label="Chip Outlined" variant="outlined" />
```

:::details BasicChips.tsx（コードの全体、11行）
```tsx:BasicChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function BasicChips() {
  return (
    <Stack direction="row" spacing={1}>
      <Chip label="Chip Filled" />
      <Chip label="Chip Outlined" variant="outlined" />
    </Stack>
  );
}
```
:::

## チップの操作（Chip actions）

次の操作を使えます。

- `onClick` propを定義したチップは、フォーカス、ホバー、クリックで見た目が変わります。
- `onDelete` propを定義したチップは、削除のアイコンを表示します。このアイコンはホバーで見た目が変わります。

### クリックできるチップ（Clickable）

デモ「ClickableChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#clickable)）

![デモ「ClickableChips」の画面](/images/mui-complete-manual/components/chips/ClickableChips.png =700x)

```tsx
<Chip label="Clickable" onClick={handleClick} />
<Chip label="Clickable" variant="outlined" onClick={handleClick} />
```

:::details ClickableChips.tsx（コードの全体、15行）
```tsx:ClickableChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function ClickableChips() {
  const handleClick = () => {
    console.info('You clicked the Chip.');
  };

  return (
    <Stack direction="row" spacing={1}>
      <Chip label="Clickable" onClick={handleClick} />
      <Chip label="Clickable" variant="outlined" onClick={handleClick} />
    </Stack>
  );
}
```
:::

### 削除できるチップ（Deletable）

デモ「DeletableChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#deletable)）

![デモ「DeletableChips」の画面](/images/mui-complete-manual/components/chips/DeletableChips.png =700x)

```tsx
<Chip label="Deletable" onDelete={handleDelete} />
<Chip label="Deletable" variant="outlined" onDelete={handleDelete} />
```

:::details DeletableChips.tsx（コードの全体、15行）
```tsx:DeletableChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function DeletableChips() {
  const handleDelete = () => {
    console.info('You clicked the delete icon.');
  };

  return (
    <Stack direction="row" spacing={1}>
      <Chip label="Deletable" onDelete={handleDelete} />
      <Chip label="Deletable" variant="outlined" onDelete={handleDelete} />
    </Stack>
  );
}
```
:::

### クリックも削除もできるチップ（Clickable and deletable）

デモ「ClickableAndDeletableChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#clickable-and-deletable)）

![デモ「ClickableAndDeletableChips」の画面](/images/mui-complete-manual/components/chips/ClickableAndDeletableChips.png =700x)

```tsx
<Chip
  label="Clickable Deletable"
  onClick={handleClick}
  onDelete={handleDelete}
/>
<Chip
  label="Clickable Deletable"
  variant="outlined"
  onClick={handleClick}
  onDelete={handleDelete}
/>
```

:::details ClickableAndDeletableChips.tsx（コードの全体、28行）
```tsx:ClickableAndDeletableChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function ClickableAndDeletableChips() {
  const handleClick = () => {
    console.info('You clicked the Chip.');
  };

  const handleDelete = () => {
    console.info('You clicked the delete icon.');
  };

  return (
    <Stack direction="row" spacing={1}>
      <Chip
        label="Clickable Deletable"
        onClick={handleClick}
        onDelete={handleDelete}
      />
      <Chip
        label="Clickable Deletable"
        variant="outlined"
        onClick={handleClick}
        onDelete={handleDelete}
      />
    </Stack>
  );
}
```
:::

### クリックできるリンク（Clickable link）

デモ「ClickableLinkChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#clickable-link)）

![デモ「ClickableLinkChips」の画面](/images/mui-complete-manual/components/chips/ClickableLinkChips.png =700x)

```tsx
<Chip label="Clickable Link" component="a" href="#basic-chip" clickable />
<Chip
  label="Clickable Link"
  component="a"
  href="#basic-chip"
  variant="outlined"
  clickable
/>
```

:::details ClickableLinkChips.tsx（コードの全体、17行）
```tsx:ClickableLinkChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function ClickableLinkChips() {
  return (
    <Stack direction="row" spacing={1}>
      <Chip label="Clickable Link" component="a" href="#basic-chip" clickable />
      <Chip
        label="Clickable Link"
        component="a"
        href="#basic-chip"
        variant="outlined"
        clickable
      />
    </Stack>
  );
}
```
:::

### 独自の削除のアイコン（Custom delete icon）

デモ「CustomDeleteIconChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#custom-delete-icon)）

![デモ「CustomDeleteIconChips」の画面](/images/mui-complete-manual/components/chips/CustomDeleteIconChips.png =700x)

```tsx
<Chip
  label="Custom delete icon"
  onClick={handleClick}
  onDelete={handleDelete}
  deleteIcon={<DoneIcon />}
/>
<Chip
  label="Custom delete icon"
  onClick={handleClick}
  onDelete={handleDelete}
  deleteIcon={<DeleteIcon />}
  variant="outlined"
/>
```

:::details CustomDeleteIconChips.tsx（コードの全体、32行）
```tsx:CustomDeleteIconChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import DoneIcon from '@mui/icons-material/Done';
import DeleteIcon from '@mui/icons-material/Delete';

export default function CustomDeleteIconChips() {
  const handleClick = () => {
    console.info('You clicked the Chip.');
  };

  const handleDelete = () => {
    console.info('You clicked the delete icon.');
  };

  return (
    <Stack direction="row" spacing={1}>
      <Chip
        label="Custom delete icon"
        onClick={handleClick}
        onDelete={handleDelete}
        deleteIcon={<DoneIcon />}
      />
      <Chip
        label="Custom delete icon"
        onClick={handleClick}
        onDelete={handleDelete}
        deleteIcon={<DeleteIcon />}
        variant="outlined"
      />
    </Stack>
  );
}
```
:::

## チップの装飾（Chip adornments）

コンポーネントの先頭に装飾を足せます。

アバターを足すには`avatar` propを、アイコンを足すには`icon` propを使います。

### アバターのチップ（Avatar chip）

デモ「AvatarChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#avatar-chip)）

![デモ「AvatarChips」の画面](/images/mui-complete-manual/components/chips/AvatarChips.png =700x)

```tsx
<Chip avatar={<Avatar>M</Avatar>} label="Avatar" />
<Chip
  avatar={<Avatar alt="Natacha" src="/static/images/avatar/1.jpg" />}
  label="Avatar"
  variant="outlined"
/>
```

:::details AvatarChips.tsx（コードの全体、16行）
```tsx:AvatarChips.tsx
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function AvatarChips() {
  return (
    <Stack direction="row" spacing={1}>
      <Chip avatar={<Avatar>M</Avatar>} label="Avatar" />
      <Chip
        avatar={<Avatar alt="Natacha" src="/static/images/avatar/1.jpg" />}
        label="Avatar"
        variant="outlined"
      />
    </Stack>
  );
}
```
:::

### アイコンのチップ（Icon chip）

デモ「IconChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#icon-chip)）

![デモ「IconChips」の画面](/images/mui-complete-manual/components/chips/IconChips.png =700x)

```tsx
<Chip icon={<FaceIcon />} label="With Icon" />
<Chip icon={<FaceIcon />} label="With Icon" variant="outlined" />
```

:::details IconChips.tsx（コードの全体、12行）
```tsx:IconChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import FaceIcon from '@mui/icons-material/Face';

export default function IconChips() {
  return (
    <Stack direction="row" spacing={1}>
      <Chip icon={<FaceIcon />} label="With Icon" />
      <Chip icon={<FaceIcon />} label="With Icon" variant="outlined" />
    </Stack>
  );
}
```
:::

## チップの色（Color chip）

`color` propを使うと、テーマのパレットから色を指定できます。

デモ「ColorChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#color-chip)）

![デモ「ColorChips」の画面](/images/mui-complete-manual/components/chips/ColorChips.png =700x)

```tsx
<Stack direction="row" spacing={1}>
  <Chip label="primary" color="primary" />
  <Chip label="success" color="success" />
</Stack>
<Stack direction="row" spacing={1}>
  <Chip label="primary" color="primary" variant="outlined" />
  <Chip label="success" color="success" variant="outlined" />
</Stack>
```

:::details ColorChips.tsx（コードの全体、17行）
```tsx:ColorChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function ColorChips() {
  return (
    <Stack spacing={1} sx={{ alignItems: 'center' }}>
      <Stack direction="row" spacing={1}>
        <Chip label="primary" color="primary" />
        <Chip label="success" color="success" />
      </Stack>
      <Stack direction="row" spacing={1}>
        <Chip label="primary" color="primary" variant="outlined" />
        <Chip label="success" color="success" variant="outlined" />
      </Stack>
    </Stack>
  );
}
```
:::

## チップの大きさ（Sizes chip）

`size` propを使うと、小さいChipを指定できます。

デモ「SizesChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#sizes-chip)）

![デモ「SizesChips」の画面](/images/mui-complete-manual/components/chips/SizesChips.png =700x)

```tsx
<Chip label="Small" size="small" />
<Chip label="Small" size="small" variant="outlined" />
```

:::details SizesChips.tsx（コードの全体、11行）
```tsx:SizesChips.tsx
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function SizesChips() {
  return (
    <Stack direction="row" spacing={1}>
      <Chip label="Small" size="small" />
      <Chip label="Small" size="small" variant="outlined" />
    </Stack>
  );
}
```
:::

## 複数行のチップ（Multiline chip）

既定では、Chipはラベルを1行だけで表示します。複数行の内容に対応させるには、`sx` propを使って、Chipコンポーネントに`height:auto`を、`label`のスタイルに`whiteSpace: normal`を足します。

デモ「MultilineChips」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#multiline-chip)）

![デモ「MultilineChips」の画面](/images/mui-complete-manual/components/chips/MultilineChips.png =700x)

```tsx
<Chip
  sx={{
    height: 'auto',
    '& .MuiChip-label': {
      display: 'block',
      whiteSpace: 'normal',
    },
  }}
  label="This is a chip that has multiple lines."
/>
```

:::details MultilineChips.tsx（コードの全体、19行）
```tsx:MultilineChips.tsx
import Chip from '@mui/material/Chip';
import Box from '@mui/material/Box';

export default function MultilineChips() {
  return (
    <Box sx={{ width: 100 }}>
      <Chip
        sx={{
          height: 'auto',
          '& .MuiChip-label': {
            display: 'block',
            whiteSpace: 'normal',
          },
        }}
        label="This is a chip that has multiple lines."
      />
    </Box>
  );
}
```
:::

## チップの配列（Chip array）

値の配列から複数のチップをレンダーする例です。チップを削除すると、配列からも取り除かれます。なお、`onClick` propを定義していないため、`Chip`はフォーカスできますが、クリックやタッチをしても浮き上がる表示にはなりません。

デモ「ChipsArray」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#chip-array)）

![デモ「ChipsArray」の画面](/images/mui-complete-manual/components/chips/ChipsArray.png =700x)

:::details ChipsArray.tsx（コード、60行）
```tsx:ChipsArray.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import TagFacesIcon from '@mui/icons-material/TagFaces';

interface ChipData {
  key: number;
  label: string;
}

const ListItem = styled('li')(({ theme }) => ({
  margin: theme.spacing(0.5),
}));

export default function ChipsArray() {
  const [chipData, setChipData] = React.useState<readonly ChipData[]>([
    { key: 0, label: 'Angular' },
    { key: 1, label: 'jQuery' },
    { key: 2, label: 'Polymer' },
    { key: 3, label: 'React' },
    { key: 4, label: 'Vue.js' },
  ]);

  const handleDelete = (chipToDelete: ChipData) => () => {
    setChipData((chips) => chips.filter((chip) => chip.key !== chipToDelete.key));
  };

  return (
    <Paper
      sx={{
        display: 'flex',
        justifyContent: 'center',
        flexWrap: 'wrap',
        listStyle: 'none',
        p: 0.5,
        m: 0,
      }}
      component="ul"
    >
      {chipData.map((data) => {
        let icon;

        if (data.label === 'React') {
          icon = <TagFacesIcon />;
        }

        return (
          <ListItem key={data.key}>
            <Chip
              icon={icon}
              label={data.label}
              onDelete={data.label === 'React' ? undefined : handleDelete(data)}
            />
          </ListItem>
        );
      })}
    </Paper>
  );
}
```
:::

## チップを試す場所（Chip playground）

デモ「ChipsPlayground」（[公式サイトで動きを見る](https://mui.com/material-ui/react-chip/#chip-playground)）

コードは291行あるので載せていません。[ChipsPlayground.jsの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/chips/ChipsPlayground.js)

## アクセシビリティ（Accessibility）

Chipが削除できるかクリックできる場合、Chipはタブ順の中のボタンになります。Chipにフォーカスがあるとき（たとえばTabキーで移ったとき）、`Backspace`か`Delete`を離す（`keyup`イベント）と`onDelete`ハンドラーが呼ばれ、`Escape`を離すとChipからフォーカスが外れます。

# 区切り線（Divider）

Dividerコンポーネントは、要素をまとめて見た目の階層を補強するための、細く目立たない線を表示します。

:::message
【この本の注釈】このページの要点
- Dividerは、既定では濃い灰色の`<hr>`としてレンダーされます
- バリアントは`fullWidth`（既定）・`inset`・`middle`の3つです
- 縦の区切り線は`orientation="vertical"`で作り、flexのコンテナーの中では`flexItem`を付けます
- 飾りとして使うときは`aria-hidden="true"`を付け、スクリーンリーダーに読ませないようにします
:::

## はじめに（Introduction）

Material UIのDividerコンポーネントは、既定では濃い灰色の`<hr>`としてレンダーされます。スタイルを手早く調整するための便利なpropsをいくつか持っています。

デモ「IntroDivider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#introduction)）

![デモ「IntroDivider」の画面](/images/mui-complete-manual/components/dividers/IntroDivider.png =700x)

```tsx:IntroDivider.tsx
import Card from '@mui/material/Card';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';

export default function IntroDivider() {
  return (
    <Card variant="outlined" sx={{ maxWidth: 360 }}>
      <Box sx={{ p: 2 }}>
        <Stack
          direction="row"
          sx={{ justifyContent: 'space-between', alignItems: 'center' }}
        >
          <Typography gutterBottom variant="h5" component="div">
            Toothbrush
          </Typography>
          <Typography gutterBottom variant="h6" component="div">
            $4.50
          </Typography>
        </Stack>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Pinstriped cornflower blue cotton blouse takes you on a walk to the park or
          just down the hall.
        </Typography>
      </Box>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Typography gutterBottom variant="body2">
          Select type
        </Typography>
        <Stack direction="row" spacing={1}>
          <Chip color="primary" label="Soft" size="small" />
          <Chip label="Medium" size="small" />
          <Chip label="Hard" size="small" />
        </Stack>
      </Box>
    </Card>
  );
}
```

## 基本（Basics）

```jsx
import Divider from '@mui/material/Divider';
```

### バリアント（Variants）

Dividerコンポーネントは、`fullWidth`（既定）、`inset`、`middle`の3つのバリアントに対応しています。

デモ「DividerVariants」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#variants)）

![デモ「DividerVariants」の画面](/images/mui-complete-manual/components/dividers/DividerVariants.png =700x)

```tsx:DividerVariants.tsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';

const style = {
  py: 0,
  width: '100%',
  maxWidth: 360,
  borderRadius: 2,
  border: '1px solid',
  borderColor: 'divider',
  backgroundColor: 'background.paper',
};

export default function DividerVariants() {
  return (
    <List sx={style}>
      <ListItem>
        <ListItemText primary="Full width variant below" />
      </ListItem>
      <Divider component="li" />
      <ListItem>
        <ListItemText primary="Inset variant below" />
      </ListItem>
      <Divider variant="inset" component="li" />
      <ListItem>
        <ListItemText primary="Middle variant below" />
      </ListItem>
      <Divider variant="middle" component="li" />
      <ListItem>
        <ListItemText primary="List item" />
      </ListItem>
    </List>
  );
}
```

### 向き（Orientation）

Dividerを横から縦に変えるには、`orientation` propを使います。縦の向きを使うとき、DividerはWAI-ARIAの[仕様](https://www.w3.org/TR/wai-aria-1.2/#separator)に従うため、`<hr>`の代わりに、対応するアクセシビリティの属性を持つ`<div>`をレンダーします。

デモ「VerticalDividers」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#orientation)）

![デモ「VerticalDividers」の画面](/images/mui-complete-manual/components/dividers/VerticalDividers.png =700x)

```tsx
<FormatAlignLeftIcon />
<FormatAlignCenterIcon />
<FormatAlignRightIcon />
<Divider orientation="vertical" flexItem />
<FormatBoldIcon />
```

:::details VerticalDividers.tsx（コードの全体、34行）
```tsx:VerticalDividers.tsx
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import Box from '@mui/material/Box';
import Divider, { dividerClasses } from '@mui/material/Divider';

export default function VerticalDividers() {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 1,
        bgcolor: 'background.paper',
        color: 'text.secondary',
        '& svg': {
          m: 1,
        },
        [`& .${dividerClasses.root}`]: {
          mx: 0.5,
        },
      }}
    >
      <FormatAlignLeftIcon />
      <FormatAlignCenterIcon />
      <FormatAlignRightIcon />
      <Divider orientation="vertical" flexItem />
      <FormatBoldIcon />
    </Box>
  );
}
```
:::

### flexの項目（Flex item）

flexのコンテナーの中でDividerを使うときは、`flexItem` propを使って表示します。

デモ「FlexDivider」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#flex-item)）

![デモ「FlexDivider」の画面](/images/mui-complete-manual/components/dividers/FlexDivider.png =700x)

```tsx
<FormatBoldIcon />
<Divider orientation="vertical" variant="middle" flexItem />
<FormatItalicIcon />
```

:::details FlexDivider.tsx（コードの全体、27行）
```tsx:FlexDivider.tsx
import FormatBoldIcon from '@mui/icons-material/FormatBold';
import FormatItalicIcon from '@mui/icons-material/FormatItalic';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';

export default function FlexDivider() {
  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        border: '1px solid',
        borderColor: 'divider',
        borderRadius: 2,
        bgcolor: 'background.paper',
        color: 'text.secondary',
        '& svg': {
          m: 1,
        },
      }}
    >
      <FormatBoldIcon />
      <Divider orientation="vertical" variant="middle" flexItem />
      <FormatItalicIcon />
    </Box>
  );
}
```
:::

### 子要素を持つ場合（With children）

Dividerで包んだ要素の位置をそろえるには、`textAlign` propを使います。

デモ「DividerText」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#with-children)）

![デモ「DividerText」の画面](/images/mui-complete-manual/components/dividers/DividerText.png =700x)

```tsx
<Root>
  {content}
  <Divider>CENTER</Divider>
  {content}
  <Divider textAlign="left">LEFT</Divider>
  {content}
  <Divider textAlign="right">RIGHT</Divider>
  {content}
  <Divider>
    <Chip label="Chip" size="small" />
  </Divider>
  {content}
</Root>
```

:::details DividerText.tsx（コードの全体、34行）
```tsx:DividerText.tsx
import { styled } from '@mui/material/styles';
import Divider from '@mui/material/Divider';
import Chip from '@mui/material/Chip';

const Root = styled('div')(({ theme }) => ({
  width: '100%',
  ...theme.typography.body2,
  color: (theme.vars || theme).palette.text.secondary,
  '& > :not(style) ~ :not(style)': {
    marginTop: theme.spacing(2),
  },
}));

export default function DividerText() {
  const content = (
    <p>{`Lorem ipsum dolor sit amet, consectetur adipiscing elit.`}</p>
  );

  return (
    <Root>
      {content}
      <Divider>CENTER</Divider>
      {content}
      <Divider textAlign="left">LEFT</Divider>
      {content}
      <Divider textAlign="right">RIGHT</Divider>
      {content}
      <Divider>
        <Chip label="Chip" size="small" />
      </Divider>
      {content}
    </Root>
  );
}
```
:::

## カスタマイズ（Customization）

### Listと一緒に使う（Use with a List）

Listの項目を区切るためにDividerを使うときは、`component` propを使って`<li>`としてレンダーしてください。そうしないと、正しいHTMLの要素になりません。

デモ「ListDividers」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#use-with-a-list)）

![デモ「ListDividers」の画面](/images/mui-complete-manual/components/dividers/ListDividers.png =700x)

```tsx:ListDividers.tsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';

const style = {
  p: 0,
  width: '100%',
  maxWidth: 360,
  borderRadius: 2,
  border: '1px solid',
  borderColor: 'divider',
  backgroundColor: 'background.paper',
};

export default function ListDividers() {
  return (
    <List sx={style} aria-label="mailbox folders">
      <ListItem>
        <ListItemText primary="Inbox" />
      </ListItem>
      <Divider component="li" />
      <ListItem>
        <ListItemText primary="Drafts" />
      </ListItem>
      <Divider component="li" />
      <ListItem>
        <ListItemText primary="Trash" />
      </ListItem>
      <Divider component="li" />
      <ListItem>
        <ListItemText primary="Spam" />
      </ListItem>
    </List>
  );
}
```

### アイコンのまとまり（Icon grouping）

次のデモは、`variant="middle"`と`orientation="vertical"`のpropsを組み合わせる方法を示します。

デモ「VerticalDividerMiddle」（[公式サイトで動きを見る](https://mui.com/material-ui/react-divider/#icon-grouping)）

![デモ「VerticalDividerMiddle」の画面](/images/mui-complete-manual/components/dividers/VerticalDividerMiddle.png =700x)

```tsx:VerticalDividerMiddle.tsx
import Card from '@mui/material/Card';
import Divider, { dividerClasses } from '@mui/material/Divider';
import FormatAlignLeftIcon from '@mui/icons-material/FormatAlignLeft';
import FormatAlignCenterIcon from '@mui/icons-material/FormatAlignCenter';
import FormatAlignRightIcon from '@mui/icons-material/FormatAlignRight';
import FormatBoldIcon from '@mui/icons-material/FormatBold';

export default function VerticalDividerMiddle() {
  return (
    <Card
      variant="outlined"
      sx={{
        display: 'flex',
        color: 'text.secondary',
        '& svg': {
          m: 1,
        },
        [`& .${dividerClasses.root}`]: {
          mx: 0.5,
        },
      }}
    >
      <FormatAlignLeftIcon />
      <FormatAlignCenterIcon />
      <FormatAlignRightIcon />
      <Divider orientation="vertical" variant="middle" flexItem />
      <FormatBoldIcon />
    </Card>
  );
}
```

## アクセシビリティ（Accessibility）

Dividerは`<hr>`要素で、暗黙の`separator`のロールを持つため、スクリーンリーダーには「Horizontal Splitter」（`orientation` propを使っている場合はvertical）として読み上げられます。

純粋に見た目のための要素として使う場合は、`aria-hidden="true"`を設定することを勧めます。こうすると、スクリーンリーダーはこの要素を飛ばします。

```js
<Divider aria-hidden="true" />
```

文字やチップのようなほかの要素を包むためにDividerを使う場合は、`component` propを使ってレンダーする要素を素の`<div>`に変え、`role="presentation"`を設定することを勧めます。こうすると、中の要素の意味を保ったまま、Divider自体はスクリーンリーダーに読み上げられなくなります。

```js
<Divider component="div" role="presentation">
  <Typography>Text element</Typography>
</Divider>
```

## 構造（Anatomy）

Dividerコンポーネントは、ルートの`<hr>`でできています。

```html
<hr class="MuiDivider-root">
  <!-- Divider children goes here -->
</hr>
```

# APIリファレンス

## Avatar API

ReactのAvatarコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Avatar](https://mui.com/material-ui/react-avatar/)

### インポート（Import）
```jsx
import Avatar from '@mui/material/Avatar';
// or
import { Avatar } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| alt | string | \- | srcまたはsrcSetと組み合わせて、描画するimg要素にalt属性を与えるのに使います。 |
| children | node | \- | srcが設定されていない場合に、Avatarの中にアイコンや文字の要素を描画するのに使います。要素か、単なる文字列を渡せます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| sizes | string | \- | img要素のsizes属性です。 |
| slotProps | { fallback?: func\| object, img?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { fallback?: elementType, img?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| src | string | \- | img要素のsrc属性です。 |
| srcSet | string | \- | img要素のsrcSet属性です。レスポンシブな画像の表示にはこの属性を使います。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'circular'\| 'rounded'\| 'square'\| string | 'circular' | アバターの形です。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiAvatar`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiAvatar-root | 'div' | ルートのスロットをレンダーするコンポーネントです。 |
| img | .MuiAvatar-img | 'img' | imgスロットを描画するコンポーネントです。 |
| fallback | .MuiAvatar-fallback | Person icon | fallbackスロットを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiAvatar-circular | circular | variant="circular"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAvatar-colorDefault | colorDefault | srcもsrcSetも無い場合に、ルート要素に適用されるスタイルです。 |
| .MuiAvatar-rounded | rounded | variant="rounded"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAvatar-square | square | variant="square"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Avatar/Avatar.js)を見ることを検討してください。

## AvatarGroup API

ReactのAvatarGroupコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Avatar](https://mui.com/material-ui/react-avatar/)

### インポート（Import）
```jsx
import AvatarGroup from '@mui/material/AvatarGroup';
// or
import { AvatarGroup } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | 重ねて並べるアバターです。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| max | number | 5 | +xの前に表示するアバターの最大数です。 |
| renderSurplus | func | \- | extraAvatarsを独自に描画する関数です。シグネチャ:function(surplus: number) => React.ReactNode。surplusは追加のアバターの数です。 |
| slotProps | { surplus?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { surplus?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| spacing | 'medium'\| 'small'\| number | 'medium' | アバターの間隔です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| total | number | children.length | アバターの総数です。追加のアバターの数を計算するのに使われます。 |
| variant | 'circular'\| 'rounded'\| 'square'\| string | 'circular' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiAvatarGroup`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| surplus |  | Avatar | 表示しきれないアバターの数を示すアバターを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiAvatarGroup-avatar | avatar | アバターの各要素に適用されるスタイルです。 |
| .MuiAvatarGroup-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/AvatarGroup/AvatarGroup.js)を見ることを検討してください。

## Badge API

ReactのBadgeコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Avatar](https://mui.com/material-ui/react-avatar/)
- [Badge](https://mui.com/material-ui/react-badge/)

### インポート（Import）
```jsx
import Badge from '@mui/material/Badge';
// or
import { Badge } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| anchorOrigin | { horizontal?: 'left'\| 'right', vertical?: 'bottom'\| 'top' } | { vertical: 'top', horizontal: 'right', } | バッジの位置の基準です。 |
| badgeContent | node | \- | バッジの中に描画する内容です。 |
| children | node | \- | バッジは、このノードを基準にして付けられます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'default' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| invisible | bool | false | trueの場合、バッジを見えなくします。 |
| max | number | 99 | 表示する数の最大値です。 |
| overlap | 'circular'\| 'rectangular' | 'rectangular' | バッジが重なる、包まれた要素の形です。 |
| showZero | bool | false | badgeContentが0のときにバッジを隠すかどうかを決めます。 |
| slotProps | { badge?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { badge?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'dot'\| 'standard'\| string | 'standard' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiBadge`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiBadge-root | span | ルートをレンダーするコンポーネントです。 |
| badge | .MuiBadge-badge | span | バッジを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiBadge-anchorOriginBottomLeft | anchorOriginBottomLeft | anchorOrigin={{ 'bottom', 'left' }}の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginBottomLeftCircular | anchorOriginBottomLeftCircular | anchorOrigin={{ 'bottom', 'left' }} overlap="circular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginBottomLeftRectangular | anchorOriginBottomLeftRectangular | anchorOrigin={{ 'bottom', 'left' }} overlap="rectangular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginBottomRight | anchorOriginBottomRight | anchorOrigin={{ 'bottom', 'right' }}の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginBottomRightCircular | anchorOriginBottomRightCircular | anchorOrigin={{ 'bottom', 'right' }} overlap="circular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginBottomRightRectangular | anchorOriginBottomRightRectangular | anchorOrigin={{ 'bottom', 'right' }} overlap="rectangular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopLeft | anchorOriginTopLeft | anchorOrigin={{ 'top', 'left' }}の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopLeftCircular | anchorOriginTopLeftCircular | anchorOrigin={{ 'top', 'left' }} overlap="circular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopLeftRectangular | anchorOriginTopLeftRectangular | anchorOrigin={{ 'top', 'left' }} overlap="rectangular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopRight | anchorOriginTopRight | anchorOrigin={{ 'top', 'right' }}の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopRightCircular | anchorOriginTopRightCircular | anchorOrigin={{ 'top', 'right' }} overlap="circular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-anchorOriginTopRightRectangular | anchorOriginTopRightRectangular | anchorOrigin={{ 'top', 'right' }} overlap="rectangular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorError | colorError | color="error"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorInfo | colorInfo | color="info"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorPrimary | colorPrimary | color="primary"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorSecondary | colorSecondary | color="secondary"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorSuccess | colorSuccess | color="success"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-colorWarning | colorWarning | color="warning"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-dot | dot | variant="dot"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-invisible | invisible | invisible={true}の場合に、バッジのspan要素に適用される状態のクラスです。 |
| .MuiBadge-overlapCircular | overlapCircular | overlap="circular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-overlapRectangular | overlapRectangular | overlap="rectangular"の場合に、バッジのspan要素に適用されるスタイルです。 |
| .MuiBadge-standard | standard | variant="standard"の場合に、バッジのspan要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Badge/Badge.js)を見ることを検討してください。

## Chip API

ReactのChipコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Chip](#%E3%83%81%E3%83%83%E3%83%97%EF%BC%88chip%EF%BC%89)

### インポート（Import）
```jsx
import Chip from '@mui/material/Chip';
// or
import { Chip } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

Chipは、連絡先のような複合的なものを小さなブロックで表します。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| avatar | element | \- | 表示するAvatar要素です。 |
| children | unsupportedProp | \- | このpropには対応していません。子の構造を変える必要がある場合は、component propを使ってください。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| clickable | bool | \- | trueの場合、onClick propを指定していなくても、チップがクリックできる見た目になり、押すと浮き上がります。falseの場合、onClick propを指定していても、チップはクリックできる見た目になりません。たとえば、component propと組み合わせて、リンクのChipがクリックできることを示すのに使えます。注意: これは見た目を決めるだけで、onClickのイベントには影響しません。 |
| color | 'default'\| 'primary'\| 'secondary'\| 'error'\| 'info'\| 'success'\| 'warning'\| string | 'default' | コンポーネントの色です。既定のテーマの色とカスタムのテーマの色の両方に対応しています。カスタムの色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)に示す方法で追加できます。 |
| component | elementType | \- | ルートのノードに使うコンポーネントです。HTML要素を使う文字列か、コンポーネントのいずれかです。 |
| deleteIcon | element | \- | 既定の削除アイコンの要素を上書きします。onDeleteを指定しているときだけ表示されます。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| icon | element | \- | アイコンの要素です。 |
| label | node | \- | コンポーネントの中身です。 |
| nativeButton | bool | \- | trueの場合、コンポーネントがネイティブの<button>要素になることを前提にします。省くと、独自のコンポーネントは、いまのラッパーが持つ既定のボタンの意味づけを引き継ぎます。独自のコンポーネントがネイティブの<button>になるときはtrue、ボタン以外の要素になるときはfalseにしてください。 |
| onDelete | func | \- | 削除アイコンがクリックされたときに呼ばれるコールバックです。指定すると削除アイコンが表示されます。 |
| size | 'medium'\| 'small'\| string | 'medium' | コンポーネントのサイズです。 |
| skipFocusWhenDisabled | bool | false | trueの場合、無効になっているチップからフォーカスが外れるようにします。falseの場合、無効になっているチップがフォーカスを受け取れるようにします。 |
| slotProps | { label?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { label?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[sxのページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| string | 'filled' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiChip`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiChip-root | div | ルートをレンダーするコンポーネントです。 |
| label | .MuiChip-label | span | ラベルをレンダーするコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-disabled |  | disabled={true}の場合に、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされたときに、ルート要素に適用される状態のクラスです。 |
| .MuiChip-avatar | avatar | アバターの要素に適用されるスタイルです。 |
| .MuiChip-clickable | clickable | onClickが定義されているか、clickable={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorDefault | colorDefault | color="default"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorInfo | colorInfo | color="info"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorPrimary | colorPrimary | color="primary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorSecondary | colorSecondary | color="secondary"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorSuccess | colorSuccess | color="success"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-colorWarning | colorWarning | color="warning"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-deletable | deletable | onDeleteが定義されている場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-deleteIcon | deleteIcon | deleteIcon要素に適用されるスタイルです。 |
| .MuiChip-filled | filled | variant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-icon | icon | アイコンの要素に適用されるスタイルです。 |
| .MuiChip-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-sizeMedium | sizeMedium | size="medium"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiChip-sizeSmall | sizeSmall | size="small"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Chip/Chip.js)を見ることを検討してください。
