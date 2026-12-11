---
title: "カスタマイズ：CSSレイヤー・Shadow DOM・右から左への表示・フォーカスの表示（2/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Focus visible](https://mui.com/material-ui/customization/focus-visible/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

### 内側のフォーカスの表示をカスタマイズする（Customizing the inner focus indicator）

バージョン9.6から、[内側にフォーカスの表示を描く](https://mui.com/material-ui/customization/focus-visible/#inner-focus-indicator)コンポーネントの表示を変えるには`insetOverrides`を使います。CSSのプロパティを受け取り、それらのコンポーネントは、`focusVisible`の残りの指定の上にそれをマージします。

```js
createTheme({
  focusVisible: {
    outlineWidth: 2,
    outlineOffset: 1,
    boxShadow: '0 0 0 1px #fff',
    insetOverrides: {
      boxShadow: 'inset 0 0 0 3px #fff',
    },
  },
});
```

デモ「FocusVisibleInsetOverrides」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#customizing-the-inner-focus-indicator)）

![デモ「FocusVisibleInsetOverrides」の画面](/images/mui-complete-manual/customization/focus-visible/FocusVisibleInsetOverrides.png =700x)

:::details FocusVisibleInsetOverrides.tsx（コード、100行）
```tsx:FocusVisibleInsetOverrides.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import PersonIcon from '@mui/icons-material/Person';
import LockIcon from '@mui/icons-material/Lock';
import CreditCardIcon from '@mui/icons-material/CreditCard';

const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'data-mui-color-scheme' },
  focusVisible: {
    outlineWidth: 2,
    outlineOffset: 1,
    boxShadow: '0 0 0 1px var(--mui-palette-background-paper)',
    insetOverrides: {
      boxShadow: 'inset 0 0 0 3px var(--mui-palette-background-paper)',
    },
  },
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

export default function FocusVisibleInsetOverrides() {
  const [tab, setTab] = React.useState(0);
  const [selectedIndex, setSelectedIndex] = React.useState(1);
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTab(newValue);
  };
  const handleListItemClick = (
    event: React.MouseEvent<HTMLDivElement, MouseEvent>,
    index: number,
  ) => {
    setSelectedIndex(index);
  };
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2} sx={{ width: '100%', alignItems: 'center' }}>
        <Typography variant="body2" color="text.secondary">
          Click <strong>Reset focus</strong> in the toolbar below the demo, then
          press <kbd>Tab</kbd> to move focus.
        </Typography>
        <Card sx={{ width: '100%', maxWidth: 360 }}>
          <Tabs
            value={tab}
            onChange={handleTabChange}
            aria-label="Settings sections"
          >
            <Tab label="Account" />
            <Tab label="Notifications" />
          </Tabs>
          <Divider />
          <List component="nav" aria-label="Account settings">
            <ListItemButton
              selected={selectedIndex === 0}
              onClick={(event) => handleListItemClick(event, 0)}
            >
              <ListItemIcon>
                <PersonIcon />
              </ListItemIcon>
              <ListItemText primary="Profile" />
            </ListItemButton>
            <ListItemButton
              selected={selectedIndex === 1}
              onClick={(event) => handleListItemClick(event, 1)}
            >
              <ListItemIcon>
                <LockIcon />
              </ListItemIcon>
              <ListItemText primary="Security" />
            </ListItemButton>
            <ListItemButton
              selected={selectedIndex === 2}
              onClick={(event) => handleListItemClick(event, 2)}
            >
              <ListItemIcon>
                <CreditCardIcon />
              </ListItemIcon>
              <ListItemText primary="Billing" />
            </ListItemButton>
          </List>
          <Divider />
          <CardActions sx={{ justifyContent: 'flex-end' }}>
            <Button variant="contained">Save</Button>
          </CardActions>
        </Card>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

`insetOverrides`が無い場合、内側にフォーカスの表示を描くコンポーネントは`outlineOffset: -outlineWidth`を使うので、outlineは縁のすぐ内側に描かれます。また、`boxShadow`を内側に向けて描きます。`outlineWidth`がキーワード（`thin`、`medium`、`thick`）の場合は、代わりに`outlineOffset`を負の値にしたものを使います。

これらのコンポーネントは、自分のフォーカスのセレクターで表示全体を設定するので、ほかのコンポーネントのスタイルの上書きでは変わりません。たとえば、`MuiButtonBase`の上書きは`MenuItem`に届かず、`MuiIconButton`の上書きは`TablePagination`の操作ボタンに届きません。これらの表示を変えるには、`insetOverrides`か、それぞれのコンポーネントのスタイルの上書きを使います。

:::message
`Tab`は、縁から少なくとも6px内側にoutlineを描くので、幅4pxまでのoutlineは選択中のタブのインジケーターと重なりません。動くのはoutlineだけです。`insetOverrides`で指定した内側のbox-shadowは縁にとどまるので、`Tab`ではoutlineの外側に来ます。`Tab`に別の表示を描くには、[コンポーネントの表示を選ぶ](#%E3%82%B3%E3%83%B3%E3%83%9D%E3%83%BC%E3%83%8D%E3%83%B3%E3%83%88%E3%81%AE%E8%A1%A8%E7%A4%BA%E3%82%92%E9%81%B8%E3%81%B6%EF%BC%88choosing-the-indicator-of-a-component%EF%BC%89)で説明するように、`MuiTab`のスタイルの上書きで`theme.applyFocusVisible()`を使います。
:::

### コンポーネントの表示を選ぶ（Choosing the indicator of a component）

各コンポーネントは、ふつう置かれる場所に合わせて、表示を縁の外側か内側にすでに描いています。コンポーネントをそれとは違う場所に置くときは、そのフォーカスのセレクターで`theme.applyFocusVisible('outset')`か`theme.applyFocusVisible('inset')`を使い、もう一方の表示を描きます。`'outset'`は`theme.focusVisible`を返し、`'inset'`はそれに`insetOverrides`をマージしたものを返します。`theme.applyFocusVisible()`のように、テーマのメソッドとして呼び出してください。分割代入で取り出したメソッドは動きません。

たとえば、パディングのあるメニューには、`MenuItem`の表示を外側に描く余地があります。

デモ「FocusVisibleOffset」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#choosing-the-indicator-of-a-component)）

![デモ「FocusVisibleOffset」の画面](/images/mui-complete-manual/customization/focus-visible/FocusVisibleOffset.png =700x)

```tsx
<ThemeProvider theme={theme}>
  <Paper sx={{ width: 220 }}>
    <MenuList
      sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, p: 0.5 }}
    >
      <MenuItem>Profile</MenuItem>
      <MenuItem>My account</MenuItem>
      <MenuItem>Logout</MenuItem>
    </MenuList>
  </Paper>
</ThemeProvider>
```

:::details FocusVisibleOffset.tsx（コードの全体、37行）
```tsx:FocusVisibleOffset.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Paper from '@mui/material/Paper';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';

const theme = createTheme({
  focusVisible: true,
  colorSchemes: { light: true, dark: true },
  components: {
    MuiButtonBase: { defaultProps: { disableRipple: true } },
    MuiMenuItem: {
      styleOverrides: {
        root: ({ theme }) => ({
          '&.Mui-focusVisible': theme.applyFocusVisible('outset'),
          borderRadius: theme.shape.borderRadius,
        }),
      },
    },
  },
});

export default function FocusVisibleOffset() {
  return (
    <ThemeProvider theme={theme}>
      <Paper sx={{ width: 220 }}>
        <MenuList
          sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, p: 0.5 }}
        >
          <MenuItem>Profile</MenuItem>
          <MenuItem>My account</MenuItem>
          <MenuItem>Logout</MenuItem>
        </MenuList>
      </Paper>
    </ThemeProvider>
  );
}
```
:::

同じメソッドで、切り取るコンテナーの中にある独自のコンポーネントに、内側の表示を描けます。

```js
const Item = styled('div')(({ theme }) => ({
  '&:focus-visible': theme.applyFocusVisible('inset'),
}));
```

`'outset'`が置き換えるのは、`theme.focusVisible`が設定するプロパティだけです。`insetOverrides`が`borderRadius`のような別のプロパティを設定している場合は、同じ上書きの中でその外側用の値を設定してください。

:::message alert
表示を外側に動かすのは、コンテナーにその余地がある場合だけにしてください。余地が無いと、コンテナーが表示を切り取るか、表示が隣の要素と重なります。
:::

## フォーカスの表示のすべてのデモ（Full focus visible demo）

`focusVisible`を有効にしたときにフォーカスの表示を描くコンポーネントのすべてです。キーボード（`Tab`と矢印キー）でフォーカスを動かすと、輪が現れます。

デモ「FullFocusVisibleDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#full-focus-visible-demo)）

![デモ「FullFocusVisibleDemo」の画面](/images/mui-complete-manual/customization/focus-visible/FullFocusVisibleDemo.png =700x)

コードは448行あるので載せていません。[FullFocusVisibleDemo.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/customization/focus-visible/FullFocusVisibleDemo.tsx)

## 注意点（Caveats）

### CheckboxとRadioの独自のアイコンはSVGにする（Checkbox and Radio custom icons must be SVG）

CheckboxとRadioは、コンポーネントの中の最初の`<svg>`要素にフォーカスの表示を付けます。`icon`と`checkedIcon`のpropsでカスタマイズするときは、独自のアイコンが`<svg>`要素をレンダーしなければなりません。フォントアイコンや`<img>`のように、ほかの要素としてレンダーされるアイコンには、フォーカスの表示が付きません。

表示はsvgがレンダーされる箱にぴったり沿うので、置き換えるアイコンが小さければ、調整しなくても、それに合わせて輪も小さくなります。

:::message
スタイルをそろえるために、独自のsvgを[`SvgIcon`](https://mui.com/material-ui/icons/#svgicon)で包むことを勧めます。
:::

デモ「FocusVisibleCustomIcons」（[公式サイトで動きを見る](https://mui.com/material-ui/customization/focus-visible/#checkbox-and-radio-custom-icons-must-be-svg)）

![デモ「FocusVisibleCustomIcons」の画面](/images/mui-complete-manual/customization/focus-visible/FocusVisibleCustomIcons.png =700x)

:::details FocusVisibleCustomIcons.tsx（コード、170行）
```tsx:FocusVisibleCustomIcons.tsx
import * as React from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import type { SvgIconProps } from '@mui/material/SvgIcon';
import SvgIcon from '@mui/material/SvgIcon';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';

const theme = createTheme({
  focusVisible: true,
  colorSchemes: { light: true, dark: true },
  // These demos opt out of the ripple, so the focus ring is the only keyboard indicator.
  components: { MuiButtonBase: { defaultProps: { disableRipple: true } } },
});

function TightSquareIcon(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 16 16" {...props} sx={{ fontSize: 16 }}>
      <rect
        x="0.75"
        y="0.75"
        width="14.5"
        height="14.5"
        rx="3.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </SvgIcon>
  );
}

function TightSquareCheckedIcon(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 16 16" {...props} sx={{ fontSize: 16 }}>
      <rect x="0" y="0" width="16" height="16" rx="4" fill="currentColor" />
      <path
        d="m4.5 8.5 2.5 2.5 4.5-5"
        fill="none"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </SvgIcon>
  );
}

function TightCircleIcon(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 16 16" {...props} sx={{ fontSize: 16 }}>
      <circle
        cx="8"
        cy="8"
        r="7.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </SvgIcon>
  );
}

function TightCircleCheckedIcon(props: SvgIconProps) {
  return (
    <SvgIcon viewBox="0 0 16 16" {...props} sx={{ fontSize: 16 }}>
      <circle
        cx="8"
        cy="8"
        r="7.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <circle cx="8" cy="8" r="3.75" fill="currentColor" />
    </SvgIcon>
  );
}

export default function FocusVisibleCustomIcons() {
  return (
    <ThemeProvider theme={theme}>
      <Stack spacing={2}>
        <Typography variant="body2" color="text.secondary">
          Press <kbd>Tab</kbd> — the ring hugs the 16px svg icons.
        </Typography>
        <Stack direction="row" spacing={6}>
          <FormControl component="fieldset">
            <FormLabel component="legend">Settings</FormLabel>
            <FormGroup>
              <FormControlLabel
                control={
                  <Checkbox
                    icon={<TightSquareIcon />}
                    checkedIcon={<TightSquareCheckedIcon />}
                    defaultChecked
                  />
                }
                label="Autosave"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    icon={<TightSquareIcon />}
                    checkedIcon={<TightSquareCheckedIcon />}
                  />
                }
                label="Notifications"
              />
              <FormControlLabel
                control={
                  <Checkbox
                    icon={<TightSquareIcon />}
                    checkedIcon={<TightSquareCheckedIcon />}
                  />
                }
                label="Public profile"
              />
            </FormGroup>
          </FormControl>
          <FormControl>
            <FormLabel id="custom-icons-density-label">Density</FormLabel>
            <RadioGroup
              aria-labelledby="custom-icons-density-label"
              defaultValue="medium"
              name="density"
            >
              <FormControlLabel
                value="compact"
                control={
                  <Radio
                    icon={<TightCircleIcon />}
                    checkedIcon={<TightCircleCheckedIcon />}
                  />
                }
                label="Compact"
              />
              <FormControlLabel
                value="medium"
                control={
                  <Radio
                    icon={<TightCircleIcon />}
                    checkedIcon={<TightCircleCheckedIcon />}
                  />
                }
                label="Medium"
              />
              <FormControlLabel
                value="spacious"
                control={
                  <Radio
                    icon={<TightCircleIcon />}
                    checkedIcon={<TightCircleCheckedIcon />}
                  />
                }
                label="Spacious"
              />
            </RadioGroup>
          </FormControl>
        </Stack>
      </Stack>
    </ThemeProvider>
  );
}
```
:::

### コンポーネントのフォーカスのスタイルはテーマのものに置き換わる（Component focus-visible styles are replaced by the theme）

いくつかのコンポーネントは、既定で、半透明の背景や重ねた層でキーボードでのフォーカスを示します。`Chip`、`MenuItem`、`ListItemButton`、`AccordionSummary`、`PaginationItem`、`CardActionArea`、`Autocomplete`の選択肢、`Slider`のつまみがそれです。`focusVisible`を有効にすると、テーマの表示だけが残り、すべてのコンポーネントでそろうように、これらのコンポーネントのフォーカスのスタイルは取り除かれます。ホバー、選択、アクティブのスタイルは変わりません。

### パレットを変えてテーマを組み立て直す（Recomposing a theme with a palette change）

作ったテーマを`createTheme()`に展開して渡し、パレットを変えると、表示の色は元のパレットから決めたものが残ります。新しいパレットから色を決め直すには、同じ呼び出しで`focusVisible`をもう一度渡します。

```js
const base = createTheme({ focusVisible: true });

// ✅ re-pass focusVisible to re-derive the color from the new palette
createTheme({
  ...base,
  palette: { primary: { main: '#2e7d32' } },
  focusVisible: true,
});
```
