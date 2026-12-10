---
title: "部品：Dialog・Backdrop・Modal（2/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Dialog](https://mui.com/material-ui/react-dialog/)
- [Backdrop](https://mui.com/material-ui/react-backdrop/)
- [Modal](https://mui.com/material-ui/react-modal/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「ConfirmationDialog」（[公式サイトで動きを見る](https://mui.com/material-ui/react-dialog/#confirmation-dialogs)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" role="group"><div class="Mui-disabled Mui-disabled x2" tabindex="-1" role="button" aria-disabled="true"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Interruptions</span></div></div><div class="x2" tabindex="0" role="button" aria-haspopup="true" aria-controls="ringtone-menu" aria-label="phone ringtone"><div class="x5"><span class="MuiTypography-root MuiListItemText-primary x4">Phone ringtone</span><p class="MuiTypography-root MuiListItemText-secondary x6">Dione</p></div></div><div class="Mui-disabled Mui-disabled x2" tabindex="-1" role="button" aria-disabled="true"><div class="x5"><span class="MuiTypography-root MuiListItemText-primary x4">Default notification ringtone</span><p class="MuiTypography-root MuiListItemText-secondary x6">Tethys</p></div></div></div></div></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-disabledOpacity:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-disabledOpacity:0.38;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{width:100%;max-width:360px;background-color:var(--mui-palette-background-paper)}.x1{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;border-bottom:1px solid var(--mui-palette-divider);background-clip:padding-box;padding-left:16px;padding-right:16px}.x3,.x5{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px}.x5{margin-top:6px;margin-bottom:6px}.x4,.x6{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x4{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x6{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2.Mui-disabled{opacity:var(--mui-palette-action-disabledOpacity)}.MuiTypography-root:where(.x3 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x3 .MuiListItemText-secondary){display:block}.MuiTypography-root:where(.x5 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x5 .MuiListItemText-secondary){display:block}</style>
```

:::details ConfirmationDialog.tsx（コード、154行）
```tsx:ConfirmationDialog.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Dialog from '@mui/material/Dialog';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';
import FormControlLabel from '@mui/material/FormControlLabel';

const options = [
  'None',
  'Atria',
  'Callisto',
  'Dione',
  'Ganymede',
  'Hangouts Call',
  'Luna',
  'Oberon',
  'Phobos',
  'Pyxis',
  'Sedna',
  'Titania',
  'Triton',
  'Umbriel',
];

export interface ConfirmationDialogRawProps {
  id: string;
  keepMounted: boolean;
  value: string;
  open: boolean;
  onClose: (value?: string) => void;
}

function ConfirmationDialogRaw(props: ConfirmationDialogRawProps) {
  const { onClose, value: valueProp, open, ...other } = props;
  const [value, setValue] = React.useState(valueProp);
  const radioGroupRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    if (!open) {
      setValue(valueProp);
    }
  }, [valueProp, open]);

  const handleEntering = () => {
    if (radioGroupRef.current != null) {
      radioGroupRef.current.focus();
    }
  };

  const handleCancel = () => {
    onClose();
  };

  const handleOk = () => {
    onClose(value);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue((event.target as HTMLInputElement).value);
  };

  return (
    <Dialog
      sx={{ '& .MuiDialog-paper': { width: '80%', maxHeight: 435 } }}
      maxWidth="xs"
      slotProps={{
        transition: {
          onEntering: handleEntering,
        },
      }}
      open={open}
      {...other}
    >
      <DialogTitle>Phone Ringtone</DialogTitle>
      <DialogContent dividers>
        <RadioGroup
          ref={radioGroupRef}
          aria-label="ringtone"
          name="ringtone"
          value={value}
          onChange={handleChange}
        >
          {options.map((option) => (
            <FormControlLabel
              value={option}
              key={option}
              control={<Radio />}
              label={option}
            />
          ))}
        </RadioGroup>
      </DialogContent>
      <DialogActions>
        <Button autoFocus onClick={handleCancel}>
          Cancel
        </Button>
        <Button onClick={handleOk}>Ok</Button>
      </DialogActions>
    </Dialog>
  );
}

export default function ConfirmationDialog() {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState('Dione');

  const handleClickListItem = () => {
    setOpen(true);
  };

  const handleClose = (newValue?: string) => {
    setOpen(false);

    if (newValue) {
      setValue(newValue);
    }
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
      <List component="div" role="group">
        <ListItemButton divider disabled>
          <ListItemText primary="Interruptions" />
        </ListItemButton>
        <ListItemButton
          divider
          aria-haspopup="true"
          aria-controls="ringtone-menu"
          aria-label="phone ringtone"
          onClick={handleClickListItem}
        >
          <ListItemText primary="Phone ringtone" secondary={value} />
        </ListItemButton>
        <ListItemButton divider disabled>
          <ListItemText primary="Default notification ringtone" secondary="Tethys" />
        </ListItemButton>
        <ConfirmationDialogRaw
          id="ringtone-menu"
          keepMounted
          open={open}
          onClose={handleClose}
          value={value}
        />
      </List>
    </Box>
  );
}
```
:::

## モーダルでないダイアログ（Non-modal dialog）

ダイアログはモーダルでなくてもかまいません。つまり、背後の画面の操作を妨げないダイアログにもできます。モーダルとモーダルでないダイアログの使い分けについて、より詳しい指針は[Nielsen Norman Groupの記事](https://www.nngroup.com/articles/modal-nonmodal-dialog/)を見てください。

次のデモは、表示されたままになるCookieのバナーを示します。これはモーダルでないダイアログのよくある使い方です。

デモ「CookiesBanner」（[公式サイトで動きを見る](https://mui.com/material-ui/react-dialog/#non-modal-dialog)）

```html-embed
<div class="mui-demo"><nav class="x0" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><div class="x4"><span class="x1" aria-label="menu" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"></path></svg></span></div></nav><main class="x6"><div class="x4"></div><p class="x7">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Rhoncus dolor purus non enim praesent elementum facilisis leo vel. Risus at ultrices mi tempus imperdiet.</p><p class="x7">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Rhoncus dolor purus non enim praesent elementum facilisis leo vel. Risus at ultrices mi tempus imperdiet.</p></main><div tabindex="0"></div><div class="x8" role="dialog" aria-modal="false" aria-label="Cookie banner" tabindex="-1" style="opacity: 1;"><div class="x9"><div class="xa"><p class="xb">This website uses cookies</p><p class="xc">example.com relies on cookies to improve your experience.</p></div><div class="xd"><span class="x2" role="button" style="text-align: center;">Allow all</span><span class="x3" role="button" style="text-align: center;">Reject all</span></div></div></div><div tabindex="0"></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12);--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-zIndex-appBar:1100}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-text-primary:#fff;--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-AppBar-darkBg:var(--mui-palette-background-paper,#121212);--mui-palette-AppBar-darkColor:var(--mui-palette-text-primary,#fff);--mui-overlays-4:linear-gradient(rgba(255 255 255 / 0.092),rgba(255 255 255 / 0.092));color-scheme:dark}.x0{--AppBar-background:var(--mui-palette-primary-main);--AppBar-color:var(--mui-palette-primary-contrastText);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:fixed;z-index:var(--mui-zIndex-appBar);top:0px;left:auto;right:0px;background-color:var(--AppBar-background);color:var(--AppBar-color)}.x1{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px 0px 0px -12px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;border-radius:50%;color:inherit;padding:12px;font-size:1.75rem}.x2,.x3{--variant-textColor:var(--mui-palette-primary-main);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius)}.x2{color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2);padding:4px 10px;font-size:0.8125rem}.x3{color:var(--variant-textColor);background-color:var(--variant-textBg);padding:4px 5px;font-size:0.8125rem}.mui-demo{justify-content:center;padding:24px;display:flex}.x4{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px}.x5{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x6{width:100%;margin-left:auto;box-sizing:border-box;margin-right:auto;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));padding-top:calc(3 * var(--mui-spacing))}.x7,.xb,.xc{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x7,.xb{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x7{margin-bottom:calc(2 * var(--mui-spacing))}.xb{font-weight:700}.xc{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x8{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border:1px solid var(--mui-palette-divider);position:fixed;bottom:0;left:0;right:0;margin:0;padding:calc(2 * var(--mui-spacing));border-width:0;border-top-width:1px}.x9,.xd{display:flex;flex-direction:column}.x9{justify-content:space-between;gap:calc(2 * var(--mui-spacing))}.xd{gap:calc(2 * var(--mui-spacing));flex-shrink:0}.xa{flex-shrink:1}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}*:where([data-theme="dark"]) .x0{background-color:var(--mui-palette-AppBar-darkBg,var(--AppBar-background));color:var(--mui-palette-AppBar-darkColor,var(--AppBar-color))}@media (min-width:600px){.x4{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.x4{min-height:48px}}}@media (min-width:600px){.x4{min-height:64px}}@media (min-width:600px){.x6{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:1200px){.x6{max-width:1200px}}@media (min-width:0px){.x9{flex-direction:column}}@media (min-width:600px){.x9{flex-direction:row}}@media (min-width:0px){.xa{align-self:flex-start}}@media (min-width:600px){.xa{align-self:center}}@media (min-width:0px){.xd{flex-direction:row-reverse}}@media (min-width:600px){.xd{flex-direction:row}}@media (min-width:0px){.xd{align-self:flex-end}}@media (min-width:600px){.xd{align-self:center}}</style>
```

:::details CookiesBanner.tsx（コード、106行）
```tsx:CookiesBanner.tsx
import * as React from 'react';
import Stack from '@mui/material/Stack';
import TrapFocus from '@mui/material/Unstable_TrapFocus';
import CssBaseline from '@mui/material/CssBaseline';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Container from '@mui/material/Container';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Paper from '@mui/material/Paper';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function CookiesBanner() {
  const [bannerOpen, setBannerOpen] = React.useState(true);

  const closeBanner = () => {
    setBannerOpen(false);
  };

  return (
    <React.Fragment>
      <CssBaseline />
      <AppBar position="fixed" component="nav">
        <Toolbar>
          <IconButton size="large" edge="start" color="inherit" aria-label="menu">
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>
      <Container component="main" sx={{ pt: 3 }}>
        <Toolbar />
        <Typography sx={{ marginBottom: 2 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Rhoncus dolor purus non
          enim praesent elementum facilisis leo vel. Risus at ultrices mi tempus
          imperdiet.
        </Typography>
        <Typography sx={{ marginBottom: 2 }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Rhoncus dolor purus non
          enim praesent elementum facilisis leo vel. Risus at ultrices mi tempus
          imperdiet.
        </Typography>
      </Container>
      <TrapFocus open disableAutoFocus disableEnforceFocus>
        <Fade appear={false} in={bannerOpen}>
          <Paper
            role="dialog"
            aria-modal="false"
            aria-label="Cookie banner"
            square
            variant="outlined"
            tabIndex={-1}
            sx={{
              position: 'fixed',
              bottom: 0,
              left: 0,
              right: 0,
              m: 0,
              p: 2,
              borderWidth: 0,
              borderTopWidth: 1,
            }}
          >
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              sx={{ justifyContent: 'space-between', gap: 2 }}
            >
              <Box
                sx={{ flexShrink: 1, alignSelf: { xs: 'flex-start', sm: 'center' } }}
              >
                <Typography sx={{ fontWeight: 'bold' }}>
                  This website uses cookies
                </Typography>
                <Typography variant="body2">
                  example.com relies on cookies to improve your experience.
                </Typography>
              </Box>
              <Stack
                direction={{
                  xs: 'row-reverse',
                  sm: 'row',
                }}
                sx={{
                  gap: 2,
                  flexShrink: 0,
                  alignSelf: { xs: 'flex-end', sm: 'center' },
                }}
              >
                <Button size="small" onClick={closeBanner} variant="contained">
                  Allow all
                </Button>
                <Button size="small" onClick={closeBanner}>
                  Reject all
                </Button>
              </Stack>
            </Stack>
          </Paper>
        </Fade>
      </TrapFocus>
    </React.Fragment>
  );
}
```
:::

## ドラッグできるダイアログ（Draggable dialog）

[react-draggable](https://github.com/react-grid-layout/react-draggable)を使うと、ドラッグできるダイアログを作れます。そのためには、インポートした`Draggable`コンポーネントを、`Dialog`コンポーネントの`PaperComponent`として渡します。これにより、ダイアログ全体をドラッグできるようになります。

デモ「DraggableDialog」（[公式サイトで動きを見る](https://mui.com/material-ui/react-dialog/#draggable-dialog)）

```html-embed
<div class="mui-demo"><span class="x0" role="button" style="text-align: center;">Open draggable dialog</span></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details DraggableDialog.tsx（コード、65行）
```tsx:DraggableDialog.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import type { PaperProps } from '@mui/material/Paper';
import Paper from '@mui/material/Paper';
import Draggable from 'react-draggable';

function PaperComponent(props: PaperProps) {
  const nodeRef = React.useRef<HTMLDivElement>(null);
  return (
    <Draggable
      nodeRef={nodeRef as React.RefObject<HTMLDivElement>}
      handle="#draggable-dialog-title"
      cancel={'[class*="MuiDialogContent-root"]'}
    >
      <Paper {...props} ref={nodeRef} />
    </Draggable>
  );
}

export default function DraggableDialog() {
  const [open, setOpen] = React.useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <React.Fragment>
      <Button variant="outlined" onClick={handleClickOpen}>
        Open draggable dialog
      </Button>
      <Dialog
        open={open}
        onClose={handleClose}
        PaperComponent={PaperComponent}
        aria-labelledby="draggable-dialog-title"
      >
        <DialogTitle style={{ cursor: 'move' }} id="draggable-dialog-title">
          Subscribe
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            To subscribe to this website, please enter your email address here. We
            will send updates occasionally.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleClose}>
            Cancel
          </Button>
          <Button onClick={handleClose}>Subscribe</Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
```
:::

## 長い内容のスクロール（Scrolling long content）

ダイアログが利用者の画面や機器に対して長くなりすぎると、スクロールします。

- `scroll=paper`：ダイアログの内容は、paper要素の中でスクロールします。
- `scroll=body`：ダイアログの内容は、body要素の中でスクロールします。

次のデモで違いを確かめてください。

デモ「ScrollDialog」（[公式サイトで動きを見る](https://mui.com/material-ui/react-dialog/#scrolling-long-content)）

```html-embed
<div class="mui-demo"><span class="x0" role="button" style="text-align: center;">scroll=paper</span><span class="x0" role="button" style="text-align: center;">scroll=body</span></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details ScrollDialog.tsx（コード、68行）
```tsx:ScrollDialog.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import type { DialogProps } from '@mui/material/Dialog';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

export default function ScrollDialog() {
  const [open, setOpen] = React.useState(false);
  const [scroll, setScroll] = React.useState<DialogProps['scroll']>('paper');

  const handleClickOpen = (scrollType: DialogProps['scroll']) => () => {
    setOpen(true);
    setScroll(scrollType);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const descriptionElementRef = React.useRef<HTMLElement>(null);
  React.useEffect(() => {
    if (open) {
      const { current: descriptionElement } = descriptionElementRef;
      if (descriptionElement !== null) {
        descriptionElement.focus();
      }
    }
  }, [open]);

  return (
    <React.Fragment>
      <Button onClick={handleClickOpen('paper')}>scroll=paper</Button>
      <Button onClick={handleClickOpen('body')}>scroll=body</Button>
      <Dialog
        open={open}
        onClose={handleClose}
        scroll={scroll}
        aria-labelledby="scroll-dialog-title"
        aria-describedby="scroll-dialog-description"
      >
        <DialogTitle id="scroll-dialog-title">Subscribe</DialogTitle>
        <DialogContent dividers={scroll === 'paper'}>
          <DialogContentText
            id="scroll-dialog-description"
            ref={descriptionElementRef}
            tabIndex={-1}
          >
            {[...new Array(50)]
              .map(
                () => `Cras mattis consectetur purus sit amet fermentum.
Cras justo odio, dapibus ac facilisis in, egestas eget quam.
Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
Praesent commodo cursus magna, vel scelerisque nisl consectetur et.`,
              )
              .join('\n')}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleClose}>Subscribe</Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
```
:::

## 性能（Performance）

[Modalの性能の節](https://mui.com/material-ui/react-modal/#performance)に従ってください。

## 制約（Limitations）

[Modalの制約の節](https://mui.com/material-ui/react-modal/#limitations)に従ってください。

## 補助のプロジェクト（Supplementary projects）

より高度な使い方には、次のものが役立つかもしれません。

### material-ui-confirm

![stars](https://img.shields.io/github/stars/jonatanklosko/material-ui-confirm?style=social&label=Star)
![npm downloads](https://img.shields.io/npm/dm/material-ui-confirm.svg)

[`material-ui-confirm`](https://github.com/jonatanklosko/material-ui-confirm/)パッケージは、定型のコードを書かずに、利用者の操作を確認するダイアログを用意します。

## アクセシビリティ（Accessibility）

[Modalのアクセシビリティの節](https://mui.com/material-ui/react-modal/#accessibility)に従ってください。

# バックドロップ（Backdrop）

Backdropコンポーネントは、利用者の注意を画面の特定の要素に絞ります。

Backdropは、アプリの中で状態が変わったことを知らせ、読み込み中の表示やダイアログなどを作るのに使えます。最も簡単な形では、Backdropコンポーネントはアプリの上に暗くした層を重ねます。

:::message
【この本の注釈】このページの要点
- Backdropは、アプリの上に暗くした層を重ね、読み込み中の表示などに使います
- 表示するかどうかは`open` propで決めます
- 既定のトランジションはFadeで、`slots.transition`と`slotProps.transition`で替えたり設定したりできます
:::

## 例（Example）

次のデモは、読み込み中の状態を示すために、手前にCircular Progressコンポーネントを置いた基本のBackdropです。「Show Backdrop」を押したあとは、ページのどこを押しても閉じられます。

デモ「SimpleBackdrop」（[公式サイトで動きを見る](https://mui.com/material-ui/react-backdrop/#example)）

```html-embed
<div class="mui-demo"><div><span class="x0" role="button" style="text-align: center;">Show backdrop</span><div class="x1" style="opacity: 0; visibility: hidden;"><span class="x2" role="progressbar" style="width: 40px; height: 40px;"><svg class="x3" viewBox="22 22 44 44"><circle class="x4" cx="44" cy="44" r="20.2" fill="none" stroke-width="3.6"></circle></svg></span></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{position:fixed;display:flex;align-items:center;justify-content:center;right:0;bottom:0;top:0;left:0;background-color:rgba(0,0,0,0.5);color:#fff;z-index:1201}.x2{display:inline-block;animation:animation-61bdi0 1.4s linear infinite}.x3{display:block}.x4{stroke:currentColor;stroke-dasharray:80px,200px;stroke-dashoffset:0;animation:animation-1o38n3e 1.4s ease-in-out infinite}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}@keyframes animation-61bdi0{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}@keyframes animation-1o38n3e{0%{stroke-dasharray:1px,200px;stroke-dashoffset:0}50%{stroke-dasharray:100px,200px;stroke-dashoffset:-15px}100%{stroke-dasharray:1px,200px;stroke-dashoffset:-126px}}</style>
```

```tsx
<Button onClick={handleOpen}>Show backdrop</Button>
<Backdrop
  sx={(theme) => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1 })}
  open={open}
  onClick={handleClose}
>
  <CircularProgress color="inherit" />
</Backdrop>
```

:::details SimpleBackdrop.tsx（コードの全体、27行）
```tsx:SimpleBackdrop.tsx
import * as React from 'react';
import Backdrop from '@mui/material/Backdrop';
import CircularProgress from '@mui/material/CircularProgress';
import Button from '@mui/material/Button';

export default function SimpleBackdrop() {
  const [open, setOpen] = React.useState(false);
  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };

  return (
    <div>
      <Button onClick={handleOpen}>Show backdrop</Button>
      <Backdrop
        sx={(theme) => ({ color: '#fff', zIndex: theme.zIndex.drawer + 1 })}
        open={open}
        onClick={handleClose}
      >
        <CircularProgress color="inherit" />
      </Backdrop>
    </div>
  );
}
```
:::

## トランジション（Transitions）

Backdropは既定で[Fade](https://mui.com/material-ui/transitions/#fade)を使います。ほかのトランジションに替えたり、トランジションにpropsを渡したりするには、`slots.transition`と`slotProps.transition`を使います。

# モーダル（Modal）

Modalコンポーネントは、ダイアログ、ポップオーバー、ライトボックスなど、どんなものを作るにも使える確かな土台になります。

このコンポーネントは、`children`のノードを背景（backdrop）のコンポーネントの手前にレンダーします。`Modal`には、次の重要な機能があります。

- 1度に1つでは足りないときに、モーダルの重なりを管理します。
- モーダルの下の要素を操作できなくするための背景を作ります。
- 開いている間、ページの内容のスクロールを止めます。
- フォーカスを正しく管理します。フォーカスをモーダルの内容へ移し、モーダルが閉じるまでそこにとどめます。
- 適切なARIAのロールを自動で足します。

:::message
【この本の注釈】このページの要点
- Modalは、Dialog・Drawer・Menu・Popoverが土台にしている低い層のコンポーネントで、モーダルのダイアログを作るならDialogを使うのが勧められています
- 入れ子にするときは、内側のModalに`hideBackdrop`を付けて背景を重ねないようにします
- 開け閉めのアニメーションには、`in`を受け取り`onEnter`と`onExited`を呼ぶトランジションのコンポーネントを直下の子に置きます
- 閉じると内容はアンマウントされます。残したいときは`keepMounted`を使います
- フォーカスはモーダルの中にとどめられ、`disableEnforceFocus`で外せます。`aria-labelledby`と`aria-describedby`を付けます
:::

:::message
「モーダル」という語は「ダイアログ」の意味で使われることがありますが、これは誤った呼び方です。モーダルウィンドウは、UIの部分を表すものです。ある要素が[アプリのほかの部分の操作を妨げる](https://en.wikipedia.org/wiki/Modal_window)とき、その要素はモーダルだとみなされます。
:::

モーダルのダイアログを作るなら、Modalを直接使うより、[Dialog](https://mui.com/material-ui/react-dialog/)コンポーネントを使うほうがよいでしょう。Modalは低い層の構成要素で、次のコンポーネントの土台になっています。

- [Dialog](https://mui.com/material-ui/react-dialog/)
- [Drawer](https://mui.com/material-ui/react-drawer/)
- [Menu](https://mui.com/material-ui/react-menu/)
- [Popover](https://mui.com/material-ui/react-popover/)

## 基本のモーダル（Basic modal）

デモ「BasicModal」（[公式サイトで動きを見る](https://mui.com/material-ui/react-modal/#basic-modal)）

```html-embed
<div class="mui-demo"><div><span class="x0" role="button" style="text-align: center;">Open modal</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Button onClick={handleOpen}>Open modal</Button>
<Modal
  open={open}
  onClose={handleClose}
  aria-labelledby="modal-modal-title"
  aria-describedby="modal-modal-description"
>
  <Box sx={style}>
    <Typography id="modal-modal-title" variant="h6" component="h2">
      Text in a modal
    </Typography>
    <Typography id="modal-modal-description" sx={{ mt: 2 }}>
      Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
    </Typography>
  </Box>
</Modal>
```

:::details BasicModal.tsx（コードの全体、44行）
```tsx:BasicModal.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function BasicModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
      <Button onClick={handleOpen}>Open modal</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Text in a modal
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
          </Typography>
        </Box>
      </Modal>
    </div>
  );
}
```
:::

CSSのプロパティ`outline: 0`で、輪郭線（多くは青か金色）を消せることに注意してください。

## 入れ子のモーダル（Nested modal）

モーダルは入れ子にできます（たとえば、ダイアログの中のセレクト）。ただし、3つ以上のモーダルを重ねることや、背景を持つモーダルを2つ重ねることは勧められません。

モーダルを入れ子にする必要があるときは、入れ子にしたModalに`hideBackdrop` propを使い、背景が何枚も重ならないようにしてください。背景が重なると、操作中のモーダルが見えにくくなったり、操作に影響したりすることがあります。

デモ「NestedModal」（[公式サイトで動きを見る](https://mui.com/material-ui/react-modal/#nested-modal)）

```html-embed
<div class="mui-demo"><div><span class="x0" role="button" style="text-align: center;">Open modal</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Button onClick={handleOpen}>Open modal</Button>
<Modal
  open={open}
  onClose={handleClose}
  aria-labelledby="parent-modal-title"
  aria-describedby="parent-modal-description"
>
  <Box sx={{ ...style, width: 400 }}>
    <h2 id="parent-modal-title">Text in a modal</h2>
    <p id="parent-modal-description">
      Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
    </p>
    <ChildModal />
  </Box>
</Modal>
```

:::details NestedModal.tsx（コードの全体、78行）
```tsx:NestedModal.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Button from '@mui/material/Button';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  pt: 2,
  px: 4,
  pb: 3,
};

function ChildModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <React.Fragment>
      <Button onClick={handleOpen}>Open Child Modal</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="child-modal-title"
        aria-describedby="child-modal-description"
      >
        <Box sx={{ ...style, width: 200 }}>
          <h2 id="child-modal-title">Text in a child modal</h2>
          <p id="child-modal-description">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit.
          </p>
          <Button onClick={handleClose}>Close Child Modal</Button>
        </Box>
      </Modal>
    </React.Fragment>
  );
}

export default function NestedModal() {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      <Button onClick={handleOpen}>Open modal</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="parent-modal-title"
        aria-describedby="parent-modal-description"
      >
        <Box sx={{ ...style, width: 400 }}>
          <h2 id="parent-modal-title">Text in a modal</h2>
          <p id="parent-modal-description">
            Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
          </p>
          <ChildModal />
        </Box>
      </Modal>
    </div>
  );
}
```
:::
