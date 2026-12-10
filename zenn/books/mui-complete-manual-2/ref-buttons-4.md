---
title: "部品：Button・Button Group・Floating Action Button・Toggle Button（4/7）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので7章に分けています（これは4章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Button Group](https://mui.com/material-ui/react-button-group/)
- [Floating Action Button](https://mui.com/material-ui/react-floating-action-button/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## サイズと色（Sizes and colors）

`size`と`color`のpropsを使うと、ボタングループの見た目を制御できます。

デモ「GroupSizesColors」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#sizes-and-colors)）

```html-embed
<div class="mui-demo"><div class="x3"><div role="group" class="x4" aria-label="Small button group"><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-firstButton x0" role="button" style="text-align: center;">One</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-middleButton x0" role="button" style="text-align: center;">Two</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-lastButton x0" role="button" style="text-align: center;">Three</span></div><div role="group" class="x4" aria-label="Medium-sized button group"><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-firstButton x1" role="button" style="text-align: center;">One</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-middleButton x1" role="button" style="text-align: center;">Two</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-lastButton x1" role="button" style="text-align: center;">Three</span></div><div role="group" class="x4" aria-label="Large button group"><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-firstButton x2" role="button" style="text-align: center;">One</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-middleButton x2" role="button" style="text-align: center;">Two</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-lastButton x2" role="button" style="text-align: center;">Three</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-mainChannel:156 39 176;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-mainChannel:206 147 216;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x2{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x0{padding:3px 9px;font-size:0.8125rem}.x2{padding:7px 21px;font-size:0.9375rem}.x1{--variant-outlinedColor:var(--mui-palette-secondary-main);--variant-outlinedBorder:rgba(var(--mui-palette-secondary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x3{display:flex;flex-direction:column;align-items:center}.x4{display:inline-flex;border-radius:var(--mui-shape-borderRadius)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>*{margin:var(--mui-spacing)}.x4 .MuiButtonGroup-grouped{min-width:40px}.x4 .MuiButtonGroup-firstButton,.x4 .MuiButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.x4 .MuiButtonGroup-lastButton,.x4 .MuiButtonGroup-middleButton{border-top-left-radius:0;border-bottom-left-radius:0}.x4 .MuiButtonGroup-firstButton,.x4 .MuiButtonGroup-middleButton{border-right-color:transparent}.x4 .MuiButtonGroup-lastButton,.x4 .MuiButtonGroup-middleButton{margin-left:-1px}</style>
```

```tsx
<ButtonGroup size="small" aria-label="Small button group">
  {buttons}
</ButtonGroup>
<ButtonGroup color="secondary" aria-label="Medium-sized button group">
  {buttons}
</ButtonGroup>
<ButtonGroup size="large" aria-label="Large button group">
  {buttons}
</ButtonGroup>
```

:::details GroupSizesColors.tsx（コードの全体、34行）
```tsx:GroupSizesColors.tsx
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import ButtonGroup from '@mui/material/ButtonGroup';

const buttons = [
  <Button key="one">One</Button>,
  <Button key="two">Two</Button>,
  <Button key="three">Three</Button>,
];

export default function GroupSizesColors() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        '& > *': {
          m: 1,
        },
      }}
    >
      <ButtonGroup size="small" aria-label="Small button group">
        {buttons}
      </ButtonGroup>
      <ButtonGroup color="secondary" aria-label="Medium-sized button group">
        {buttons}
      </ButtonGroup>
      <ButtonGroup size="large" aria-label="Large button group">
        {buttons}
      </ButtonGroup>
    </Box>
  );
}
```
:::

## 縦のグループ（Vertical group）

`orientation` propを使うと、ボタングループを縦に表示できます。

デモ「GroupOrientation」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#vertical-group)）

```html-embed
<div class="mui-demo"><div class="x3"><div role="group" class="x4" aria-label="Vertical button group"><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-firstButton x0" role="button" style="text-align: center;">One</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-middleButton x0" role="button" style="text-align: center;">Two</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-lastButton x0" role="button" style="text-align: center;">Three</span></div><div role="group" class="x5" aria-label="Vertical button group"><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-firstButton x1" role="button" style="text-align: center;">One</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-middleButton x1" role="button" style="text-align: center;">Two</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-lastButton x1" role="button" style="text-align: center;">Three</span></div><div role="group" class="x6" aria-label="Vertical button group"><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-firstButton x2" role="button" style="text-align: center;">One</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-middleButton x2" role="button" style="text-align: center;">Two</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-lastButton x2" role="button" style="text-align: center;">Three</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-primary-mainChannel:144 202 249;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1,.x2{--variant-textColor:var(--mui-palette-primary-main);--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{border-radius:var(--mui-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.x1{padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.x2{border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}.x3{display:flex}.x4,.x6,.x5{display:inline-flex;border-radius:var(--mui-shape-borderRadius)}.x4,.x6{flex-direction:column}.x5{box-shadow:var(--mui-shadows-2);flex-direction:column}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x3>*{margin:var(--mui-spacing)}.x4 .MuiButtonGroup-grouped{min-width:40px}.x4 .MuiButtonGroup-lastButton,.x4 .MuiButtonGroup-middleButton{border-top-right-radius:0;border-top-left-radius:0}.x4 .MuiButtonGroup-firstButton,.x4 .MuiButtonGroup-middleButton{border-bottom-right-radius:0;border-bottom-left-radius:0}.x4 .MuiButtonGroup-firstButton,.x4 .MuiButtonGroup-middleButton{border-bottom-color:transparent}.x4 .MuiButtonGroup-lastButton,.x4 .MuiButtonGroup-middleButton{margin-top:-1px}.x5 .MuiButtonGroup-grouped{min-width:40px}.x5 .MuiButtonGroup-grouped{box-shadow:none}.x5 .MuiButtonGroup-lastButton,.x5 .MuiButtonGroup-middleButton{border-top-right-radius:0;border-top-left-radius:0}.x5 .MuiButtonGroup-firstButton,.x5 .MuiButtonGroup-middleButton{border-bottom-right-radius:0;border-bottom-left-radius:0}.x5 .MuiButtonGroup-firstButton,.x5 .MuiButtonGroup-middleButton{border-bottom:1px solid var(--mui-palette-grey-400)}.x5 .MuiButtonGroup-firstButton,.x5 .MuiButtonGroup-middleButton{border-color:var(--mui-palette-primary-dark)}.x6 .MuiButtonGroup-grouped{min-width:40px}.x6 .MuiButtonGroup-lastButton,.x6 .MuiButtonGroup-middleButton{border-top-right-radius:0;border-top-left-radius:0}.x6 .MuiButtonGroup-firstButton,.x6 .MuiButtonGroup-middleButton{border-bottom-right-radius:0;border-bottom-left-radius:0}.x6 .MuiButtonGroup-firstButton,.x6 .MuiButtonGroup-middleButton{border-bottom:1px solid rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x6 .MuiButtonGroup-firstButton,.x6 .MuiButtonGroup-middleButton{border-color:rgba(var(--mui-palette-primary-mainChannel) / 0.5)}</style>
```

```tsx:GroupOrientation.tsx
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Box from '@mui/material/Box';

const buttons = [
  <Button key="one">One</Button>,
  <Button key="two">Two</Button>,
  <Button key="three">Three</Button>,
];

export default function GroupOrientation() {
  return (
    <Box
      sx={{
        display: 'flex',
        '& > *': {
          m: 1,
        },
      }}
    >
      <ButtonGroup orientation="vertical" aria-label="Vertical button group">
        {buttons}
      </ButtonGroup>
      <ButtonGroup
        orientation="vertical"
        aria-label="Vertical button group"
        variant="contained"
      >
        {buttons}
      </ButtonGroup>
      <ButtonGroup
        orientation="vertical"
        aria-label="Vertical button group"
        variant="text"
      >
        {buttons}
      </ButtonGroup>
    </Box>
  );
}
```

## 分割ボタン（Split button）

`ButtonGroup`を使って、分割ボタンも作れます。ドロップダウンでは、（この例のように）ボタンの操作を変えたり、関連する操作をすぐに実行したりできます。

デモ「SplitButton」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#split-button)）

```html-embed
<div class="mui-demo"><div role="group" class="x2" aria-label="Button group with a nested menu"><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-firstButton x0" role="button" style="text-align: center;">Squash and merge</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-lastButton x1" aria-label="select merge strategy" aria-haspopup="menu" role="button" style="text-align: center;"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="m7 10 5 5 5-5z"></path></svg></span></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0,.x1{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500}.x0{font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.x1{line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2);padding:4px 10px;font-size:0.8125rem}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{display:inline-flex;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--mui-shadows-2)}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2 .MuiButtonGroup-grouped{min-width:40px}.x2 .MuiButtonGroup-grouped{box-shadow:none}.x2 .MuiButtonGroup-firstButton{border-top-right-radius:0;border-bottom-right-radius:0}.x2 .MuiButtonGroup-lastButton{border-top-left-radius:0;border-bottom-left-radius:0}.x2 .MuiButtonGroup-firstButton{border-right:1px solid var(--mui-palette-grey-400)}.x2 .MuiButtonGroup-firstButton{border-color:var(--mui-palette-primary-dark)}</style>
```

:::details SplitButton.tsx（コード、102行）
```tsx:SplitButton.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import ClickAwayListener from '@mui/material/ClickAwayListener';
import Grow from '@mui/material/Grow';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';

const options = ['Create a merge commit', 'Squash and merge', 'Rebase and merge'];

export default function SplitButton() {
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = React.useState(1);

  const handleClick = () => {
    console.info(`You clicked ${options[selectedIndex]}`);
  };

  const handleMenuItemClick = (
    event: React.MouseEvent<HTMLLIElement, MouseEvent>,
    index: number,
  ) => {
    setSelectedIndex(index);
    setOpen(false);
  };

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event: Event) => {
    if (
      anchorRef.current &&
      anchorRef.current.contains(event.target as HTMLElement)
    ) {
      return;
    }

    setOpen(false);
  };

  return (
    <React.Fragment>
      <ButtonGroup
        variant="contained"
        ref={anchorRef}
        aria-label="Button group with a nested menu"
      >
        <Button onClick={handleClick}>{options[selectedIndex]}</Button>
        <Button
          size="small"
          aria-controls={open ? 'split-button-menu' : undefined}
          aria-expanded={open ? 'true' : undefined}
          aria-label="select merge strategy"
          aria-haspopup="menu"
          onClick={handleToggle}
        >
          <ArrowDropDownIcon />
        </Button>
      </ButtonGroup>
      <Popper
        sx={{ zIndex: 1 }}
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        disablePortal
      >
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{
              transformOrigin:
                placement === 'bottom' ? 'center top' : 'center bottom',
            }}
          >
            <Paper>
              <ClickAwayListener onClickAway={handleClose}>
                <MenuList id="split-button-menu" autoFocusItem>
                  {options.map((option, index) => (
                    <MenuItem
                      key={option}
                      disabled={index === 2}
                      selected={index === selectedIndex}
                      onClick={(event) => handleMenuItemClick(event, index)}
                    >
                      {option}
                    </MenuItem>
                  ))}
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </React.Fragment>
  );
}
```
:::

## エレベーションを無くす（Disabled elevation）

`disableElevation` propで、エレベーションを無くせます。

デモ「DisableElevation」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#disabled-elevation)）

```html-embed
<div class="mui-demo"><div role="group" class="x1" aria-label="Disabled button group"><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-firstButton x0" role="button" style="text-align: center;">One</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-lastButton x0" role="button" style="text-align: center;">Two</span></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-dark:#1565c0;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-dark:#42a5f5;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-400:#bdbdbd;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:none}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:inline-flex;border-radius:var(--mui-shape-borderRadius);box-shadow:var(--mui-shadows-2);box-shadow:none}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1 .MuiButtonGroup-grouped{min-width:40px}.x1 .MuiButtonGroup-grouped{box-shadow:none}.x1 .MuiButtonGroup-firstButton{border-top-right-radius:0;border-bottom-right-radius:0}.x1 .MuiButtonGroup-lastButton{border-top-left-radius:0;border-bottom-left-radius:0}.x1 .MuiButtonGroup-firstButton{border-right:1px solid var(--mui-palette-grey-400)}.x1 .MuiButtonGroup-firstButton{border-color:var(--mui-palette-primary-dark)}</style>
```

```tsx
<ButtonGroup
  disableElevation
  variant="contained"
  aria-label="Disabled button group"
>
  <Button>One</Button>
  <Button>Two</Button>
</ButtonGroup>
```

:::details DisableElevation.tsx（コードの全体、15行）
```tsx:DisableElevation.tsx
import ButtonGroup from '@mui/material/ButtonGroup';
import Button from '@mui/material/Button';

export default function DisableElevation() {
  return (
    <ButtonGroup
      disableElevation
      variant="contained"
      aria-label="Disabled button group"
    >
      <Button>One</Button>
      <Button>Two</Button>
    </ButtonGroup>
  );
}
```
:::

## 読み込み中（Loading）

`Button`の`loading` propを使うと、ボタンを読み込み中の状態にして、操作できないようにできます。

デモ「LoadingButtonGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#loading)）

```html-embed
<div class="mui-demo"><div role="group" class="x1" aria-label="Loading button group"><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-firstButton x0" role="button" style="text-align: center;">Submit</span><span class="MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-middleButton x0" role="button" style="text-align: center;">Fetch data</span><span class="Mui-disabled MuiButtonGroup-grouped MuiButtonGroup-grouped MuiButtonGroup-lastButton x0" id="_r_3_" role="button" style="text-align: center;"><span class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3m3-10H5V5h10z"></path></svg></span><span style="display: contents;"><span class="x4"><span class="x5" role="progressbar" aria-labelledby="_r_3_" style="width: 16px; height: 16px;"><svg class="x6" viewBox="22 22 44 44"><circle class="x7" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></span></span>Save</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);color-scheme:dark}.x0{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{display:inline-flex;border-radius:var(--mui-shape-borderRadius)}.x2{display:inherit;align-items:center;margin-right:8px;margin-left:-4px;opacity:0}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x4{display:none;position:absolute;visibility:visible;display:flex;left:14px}.x5{display:inline-block;animation:animation-61bdi0 1.4s linear infinite}.x6{display:block}.x7{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0;animation:animation-1o38n3e 1.4s ease-in-out infinite}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1 .MuiButtonGroup-grouped{min-width:40px}.x1 .MuiButtonGroup-firstButton,.x1 .MuiButtonGroup-middleButton{border-top-right-radius:0;border-bottom-right-radius:0}.x1 .MuiButtonGroup-lastButton,.x1 .MuiButtonGroup-middleButton{border-top-left-radius:0;border-bottom-left-radius:0}.x1 .MuiButtonGroup-firstButton,.x1 .MuiButtonGroup-middleButton{border-right-color:transparent}.x1 .MuiButtonGroup-lastButton,.x1 .MuiButtonGroup-middleButton{margin-left:-1px}.x0.Mui-disabled{color:var(--mui-palette-action-disabled)}.x0.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}.x2::before{content:"\200b";width:0;overflow:hidden}.x2>*:nth-of-type(1){font-size:20px}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}</style>
```

```tsx
<ButtonGroup variant="outlined" aria-label="Loading button group">
  <Button>Submit</Button>
  <Button>Fetch data</Button>
  <Button loading loadingPosition="start" startIcon={<SaveIcon />}>
    Save
  </Button>
</ButtonGroup>
```

:::details LoadingButtonGroup.tsx（コードの全体、15行）
```tsx:LoadingButtonGroup.tsx
import ButtonGroup from '@mui/material/ButtonGroup';
import Button from '@mui/material/Button';
import SaveIcon from '@mui/icons-material/Save';

export default function LoadingButtonGroup() {
  return (
    <ButtonGroup variant="outlined" aria-label="Loading button group">
      <Button>Submit</Button>
      <Button>Fetch data</Button>
      <Button loading loadingPosition="start" startIcon={<SaveIcon />}>
        Save
      </Button>
    </ButtonGroup>
  );
}
```
:::

# フローティングアクションボタン（Floating Action Button）

フローティングアクションボタン（FAB）は、画面の主となる操作、または最もよく使う操作を実行します。

フローティングアクションボタンは、画面のすべての内容の手前に表示され、通常は中央にアイコンを持つ円の形をしています。FABには、通常のものと横に伸ばしたもの（extended）の2つの種類があります。

FABは、画面の主となる操作を示すのに最も適した方法である場合にだけ使ってください。最もよく使う操作を示すために、1つの画面に置くのは1つだけにすることを勧めます。

:::message
【この本の注釈】このページの要点
- FABは`Fab`コンポーネントで作り、`variant="extended"`で文字を添えた横長の形にできます
- 既定の大きさは`large`で、`size`で小さくできます
- 画面を切り替えたときに操作が変わるFABは、Zoomのトランジションでいったん消してから出し直します
:::

## 基本のFAB（Basic FAB）

デモ「FloatingActionButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-floating-action-button/#basic-fab)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1" aria-label="add" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span><span class="x3" aria-label="edit" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z"></path></svg></span><span class="x4" role="button" style="text-align: center;"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2 4.5 20.29l.71.71L12 18l6.79 3 .71-.71z"></path></svg>Navigate</span><span class="Mui-disabled x6" aria-label="like" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="m12 21.35-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54z"></path></svg></span></div></div><style>:root{--mui-spacing:8px;--mui-shadows-0:none;--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-zIndex-fab:1050}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-contrastText:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x6,.x1,.x3,.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300)}.x1{color:var(--mui-palette-primary-contrastText);background-color:var(--mui-palette-primary-main)}.x3{color:var(--mui-palette-secondary-contrastText);background-color:var(--mui-palette-secondary-main)}.x4{border-radius:24px;padding:0 16px;width:auto;min-height:auto;min-width:48px;height:48px}.x2,.x5{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x5{margin-right:var(--mui-spacing)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style){margin:var(--mui-spacing)}.x1.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.x3.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.x4.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.x6.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}</style>
```

```tsx
<Fab color="primary" aria-label="add">
  <AddIcon />
</Fab>
<Fab color="secondary" aria-label="edit">
  <EditIcon />
</Fab>
<Fab variant="extended">
  <NavigationIcon sx={{ mr: 1 }} />
  Navigate
</Fab>
<Fab disabled aria-label="like">
  <FavoriteIcon />
</Fab>
```

:::details FloatingActionButtons.tsx（コードの全体、26行）
```tsx:FloatingActionButtons.tsx
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import FavoriteIcon from '@mui/icons-material/Favorite';
import NavigationIcon from '@mui/icons-material/Navigation';

export default function FloatingActionButtons() {
  return (
    <Box sx={{ '& > :not(style)': { m: 1 } }}>
      <Fab color="primary" aria-label="add">
        <AddIcon />
      </Fab>
      <Fab color="secondary" aria-label="edit">
        <EditIcon />
      </Fab>
      <Fab variant="extended">
        <NavigationIcon sx={{ mr: 1 }} />
        Navigate
      </Fab>
      <Fab disabled aria-label="like">
        <FavoriteIcon />
      </Fab>
    </Box>
  );
}
```
:::

## 大きさ（Size）

既定の大きさは`large`です。小さいフローティングアクションボタンにするには、`size` propを使います。

デモ「FloatingActionButtonSize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-floating-action-button/#size)）

```html-embed
<div class="mui-demo"><div class="x0"><span class="x1" aria-label="add" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span><span class="x3" aria-label="add" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span><span class="x4" aria-label="add" role="button" style="text-align: center;"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span></div></div><style>:root{--mui-spacing:8px;--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-zIndex-fab:1050}:root,[data-theme="light"]{--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-contrastText:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x3,.x4{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300)}.x1{width:40px;height:40px;color:var(--mui-palette-secondary-contrastText);background-color:var(--mui-palette-secondary-main)}.x3{width:48px;height:48px;color:var(--mui-palette-secondary-contrastText);background-color:var(--mui-palette-secondary-main)}.x4{color:var(--mui-palette-secondary-contrastText);background-color:var(--mui-palette-secondary-main)}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style){margin:var(--mui-spacing)}</style>
```

```tsx
<Fab size="small" color="secondary" aria-label="add">
  <AddIcon />
</Fab>
<Fab size="medium" color="secondary" aria-label="add">
  <AddIcon />
</Fab>
<Fab color="secondary" aria-label="add">
  <AddIcon />
</Fab>
```

:::details FloatingActionButtonSize.tsx（コードの全体、19行）
```tsx:FloatingActionButtonSize.tsx
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';

export default function FloatingActionButtonSize() {
  return (
    <Box sx={{ '& > :not(style)': { m: 1 } }}>
      <Fab size="small" color="secondary" aria-label="add">
        <AddIcon />
      </Fab>
      <Fab size="medium" color="secondary" aria-label="add">
        <AddIcon />
      </Fab>
      <Fab color="secondary" aria-label="add">
        <AddIcon />
      </Fab>
    </Box>
  );
}
```
:::
