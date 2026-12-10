---
title: "部品：Alert・Snackbar（3/3）カスタマイズ（Customization）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Snackbar](https://mui.com/material-ui/react-snackbar/)
- [Alert API](https://mui.com/material-ui/api/alert/)
- [AlertTitle API](https://mui.com/material-ui/api/alert-title/)
- [Snackbar API](https://mui.com/material-ui/api/snackbar/)
- [SnackbarContent API](https://mui.com/material-ui/api/snackbar-content/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## カスタマイズ（Customization）

### 外側のクリックの既定の動きを止める（Preventing default click away event）

既定のonClickAwayの動きを止めたい場合は、イベントの`defaultMuiPrevented`のプロパティを`true`にします。

```jsx
<Snackbar
  slotProps={{
    clickAwayListener: {
      onClickAway: (event) => {
        // Prevent's default 'onClickAway' behavior.
        event.defaultMuiPrevented = true;
      },
    },
  }}
/>
```

### Alertと組み合わせる（Use with Alerts）

ある程度の深刻さを伝えるメッセージには、Snackbarの中でAlertを使います。

デモ「CustomizedSnackbars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#use-with-alerts)）

```html-embed
<div class="mui-demo"><div><span class="x0" role="button" style="text-align: center;">Open Snackbar</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Button onClick={handleClick}>Open Snackbar</Button>
<Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
  <Alert
    onClose={handleClose}
    severity="success"
    variant="filled"
    sx={{ width: '100%' }}
  >
    This is a success Alert inside a Snackbar!
  </Alert>
</Snackbar>
```

:::details CustomizedSnackbars.tsx（コードの全体、40行）
```tsx:CustomizedSnackbars.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import type { SnackbarCloseReason } from '@mui/material/Snackbar';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';

export default function CustomizedSnackbars() {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (
    event?: React.SyntheticEvent | Event | null,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === 'clickaway') {
      return;
    }

    setOpen(false);
  };

  return (
    <div>
      <Button onClick={handleClick}>Open Snackbar</Button>
      <Snackbar open={open} autoHideDuration={6000} onClose={handleClose}>
        <Alert
          onClose={handleClose}
          severity="success"
          variant="filled"
          sx={{ width: '100%' }}
        >
          This is a success Alert inside a Snackbar!
        </Alert>
      </Snackbar>
    </div>
  );
}
```
:::

### フローティングアクションボタンと組み合わせる（Use with Floating Action Buttons）

モバイルで[フローティングアクションボタン](https://mui.com/material-ui/react-floating-action-button/)を使っている場合、Material Designは、次のデモのように、スナックバーをそのすぐ上に置くことを勧めています。

デモ「FabIntegrationSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#use-with-floating-action-buttons)）

```html-embed
<div class="mui-demo"><div><header class="x0" style="--Paper-shadow: var(--mui-shadows-4); --Paper-overlay: var(--mui-overlays-4);"><div class="x3"><span class="x1" aria-label="menu" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M3 18h18v-2H3zm0-5h18v-2H3zm0-7v2h18V6z"></path></svg></span><div class="x5">App bar</div></div></header><span class="x6" role="button" style="text-align: center;"><svg class="x4" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z"></path></svg></span><div role="presentation" class="x7"><div class="x8" role="alert" direction="up" style="--Paper-shadow: var(--mui-shadows-6); --Paper-overlay: var(--mui-overlays-6); opacity: 1; transform: none; transition: opacity 225ms cubic-bezier(0.4, 0, 0.2, 1), transform 150ms cubic-bezier(0.4, 0, 0.2, 1);"><div class="x9">Archived</div><div class="xa"><span class="x2" role="button" style="text-align: center;">Undo</span></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-4:0px 2px 4px -1px rgba(0,0,0,0.2),0px 4px 5px 0px rgba(0,0,0,0.14),0px 1px 10px 0px rgba(0,0,0,0.12);--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-zIndex-fab:1050;--mui-zIndex-snackbar:1400}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-secondary-main:#9c27b0;--mui-palette-secondary-contrastText:#fff;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-SnackbarContent-bg:rgb(50,50,50);--mui-palette-SnackbarContent-color:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-secondary-main:#ce93d8;--mui-palette-secondary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-900:#212121;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-AppBar-darkBg:var(--mui-palette-background-paper,#121212);--mui-palette-AppBar-darkColor:var(--mui-palette-text-primary,#fff);--mui-palette-SnackbarContent-bg:rgb(250,250,250);--mui-palette-SnackbarContent-color:rgba(0,0,0,0.87);--mui-overlays-4:linear-gradient(rgba(255 255 255 / 0.092),rgba(255 255 255 / 0.092));--mui-overlays-6:linear-gradient(rgba(255 255 255 / 0.108),rgba(255 255 255 / 0.108));color-scheme:dark}.x0{--AppBar-background:var(--mui-palette-primary-main);--AppBar-color:var(--mui-palette-primary-contrastText);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);display:flex;flex-direction:column;width:100%;box-sizing:border-box;flex-shrink:0;position:static;background-color:var(--AppBar-background);color:var(--AppBar-color)}.x1,.x6,.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box}.x1,.x6{background-color:transparent}.x1{border:0px;margin-top:0px;margin-bottom:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;padding:8px;border-radius:50%;margin-left:-12px;color:inherit;margin-right:calc(2 * var(--mui-spacing))}.x6{border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-height:36px;border-radius:50%;padding:0;min-width:0;width:56px;height:56px;z-index:var(--mui-zIndex-fab);box-shadow:var(--mui-shadows-6);color:var(--mui-palette-grey-900);background-color:var(--mui-palette-grey-300);color:var(--mui-palette-secondary-contrastText);background-color:var(--mui-palette-secondary-main);position:absolute;bottom:calc(2 * var(--mui-spacing));right:calc(2 * var(--mui-spacing))}.x2{margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);background-color:var(--variant-textBg);color:inherit;padding:4px 5px;font-size:0.8125rem}.mui-demo{justify-content:center;padding:24px;display:flex}.x3{position:relative;display:flex;align-items:center;padding-left:calc(2 * var(--mui-spacing));padding-right:calc(2 * var(--mui-spacing));min-height:56px}.x4{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x5{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;color:inherit}.x7{z-index:var(--mui-zIndex-snackbar);position:fixed;display:flex;left:8px;right:8px;justify-content:center;align-items:center;bottom:8px;justify-content:flex-start}.x8{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-SnackbarContent-color);background-color:var(--mui-palette-SnackbarContent-bg);display:flex;align-items:center;flex-wrap:wrap;padding:6px 16px;flex-grow:1}.x9{padding:8px 0}.xa{display:flex;align-items:center;margin-left:auto;padding-left:16px;margin-right:-8px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}body{background-color:#fff}*:where([data-theme="dark"]) .x0{background-color:var(--mui-palette-AppBar-darkBg,var(--AppBar-background));color:var(--mui-palette-AppBar-darkColor,var(--AppBar-color))}@media (min-width:600px){.x3{padding-left:calc(3 * var(--mui-spacing));padding-right:calc(3 * var(--mui-spacing))}}@media (min-width:0px){@media (orientation: landscape){.x3{min-height:48px}}}@media (min-width:600px){.x3{min-height:64px}}@media (min-width:600px){.x7{bottom:24px}}@media (min-width:600px){.x7{left:24px;right:auto}}@media (min-width:0px){.x7{bottom:90px}}@media (min-width:600px){.x7{bottom:0}}@media (min-width:600px){.x8{flex-grow:initial;min-width:288px}}</style>
```

:::details FabIntegrationSnackbar.tsx（コード、69行）
```tsx:FabIntegrationSnackbar.tsx
import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import CssBaseline from '@mui/material/CssBaseline';
import GlobalStyles from '@mui/material/GlobalStyles';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import Snackbar from '@mui/material/Snackbar';

export default function FabIntegrationSnackbar() {
  return (
    <React.Fragment>
      <CssBaseline />
      <GlobalStyles
        styles={(theme) => ({
          body: { backgroundColor: theme.palette.background.paper },
        })}
      />
      <div>
        <AppBar position="static" color="primary">
          <Toolbar>
            <IconButton
              edge="start"
              sx={{ mr: 2 }}
              color="inherit"
              aria-label="menu"
            >
              <MenuIcon />
            </IconButton>
            <Typography
              variant="h6"
              component="div"
              sx={{
                color: 'inherit',
              }}
            >
              App bar
            </Typography>
          </Toolbar>
        </AppBar>
        <Fab
          color="secondary"
          sx={(theme) => ({
            position: 'absolute',
            bottom: theme.spacing(2),
            right: theme.spacing(2),
          })}
        >
          <AddIcon />
        </Fab>
        <Snackbar
          open
          autoHideDuration={6000}
          message="Archived"
          action={
            <Button color="inherit" size="small">
              Undo
            </Button>
          }
          sx={{ bottom: { xs: 90, sm: 0 } }}
        />
      </div>
    </React.Fragment>
  );
}
```
:::

## よくある例（Common examples）

### Dialogと組み合わせる（Use with Dialogs）

[Dialog](https://mui.com/material-ui/react-dialog/)の中でSnackbarが開いているときは、Dialogの`onClose`のコールバックで`escapeKeyDown`の理由を扱い、先にSnackbarを閉じます。Snackbarが閉じたあと、次に`Escape`を押すとDialogが閉じます。

デモ「DialogSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#use-with-dialogs)）

```html-embed
<div class="mui-demo"><span class="x0" role="button" style="text-align: center;">Open dialog</span></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details DialogSnackbar.tsx（コード、64行）
```tsx:DialogSnackbar.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Snackbar from '@mui/material/Snackbar';
import type { SnackbarCloseReason } from '@mui/material/Snackbar';

export default function DialogSnackbar() {
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [snackbarOpen, setSnackbarOpen] = React.useState(false);

  const handleDialogClose = () => {
    setDialogOpen(false);
    setSnackbarOpen(false);
  };

  const handleSnackbarClose = (
    _event: React.SyntheticEvent | Event,
    reason: SnackbarCloseReason,
  ) => {
    if (reason === 'clickaway') {
      return;
    }
    setSnackbarOpen(false);
  };

  return (
    <React.Fragment>
      <Button onClick={() => setDialogOpen(true)}>Open dialog</Button>
      <Dialog
        open={dialogOpen}
        onClose={(_event, reason) => {
          if (reason === 'escapeKeyDown' && snackbarOpen) {
            setSnackbarOpen(false);
            return;
          }
          handleDialogClose();
        }}
        aria-labelledby="snackbar-dialog-title"
        aria-describedby="snackbar-dialog-description"
      >
        <DialogTitle id="snackbar-dialog-title">Snackbar in a dialog</DialogTitle>
        <DialogContent>
          <DialogContentText id="snackbar-dialog-description">
            Show the snackbar, then press Escape to close it. Press Escape again to
            close the dialog.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose}>Close</Button>
          <Button onClick={() => setSnackbarOpen(true)}>Show snackbar</Button>
        </DialogActions>
        <Snackbar
          open={snackbarOpen}
          onClose={handleSnackbarClose}
          message="Press Escape to close this snackbar"
        />
      </Dialog>
    </React.Fragment>
  );
}
```
:::

### 続けて出すSnackbar（Consecutive Snackbars）

このデモは、続けて出るアニメーションを使い、複数のSnackbarを積み重ねずに表示する方法を示します。

デモ「ConsecutiveSnackbars」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#consecutive-snackbars)）

```html-embed
<div class="mui-demo"><div><span class="x0" role="button" style="text-align: center;">Show message A</span><span class="x0" role="button" style="text-align: center;">Show message B</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

:::details ConsecutiveSnackbars.tsx（コード、79行）
```tsx:ConsecutiveSnackbars.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import type { SnackbarCloseReason } from '@mui/material/Snackbar';
import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

export interface SnackbarMessage {
  message: string;
  key: number;
}

export default function ConsecutiveSnackbars() {
  const [snackPack, setSnackPack] = React.useState<readonly SnackbarMessage[]>([]);
  const [open, setOpen] = React.useState(false);
  const [messageInfo, setMessageInfo] = React.useState<SnackbarMessage | undefined>(
    undefined,
  );

  React.useEffect(() => {
    if (snackPack.length && !messageInfo) {
      // Set a new snack when we don't have an active one
      setMessageInfo({ ...snackPack[0] });
      setSnackPack((prev) => prev.slice(1));
      setOpen(true);
    } else if (snackPack.length && messageInfo && open) {
      // Close an active snack when a new one is added
      setOpen(false);
    }
  }, [snackPack, messageInfo, open]);

  const handleClick = (message: string) => () => {
    setSnackPack((prev) => [...prev, { message, key: new Date().getTime() }]);
  };

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === 'clickaway') {
      return;
    }
    setOpen(false);
  };

  const handleExited = () => {
    setMessageInfo(undefined);
  };

  return (
    <div>
      <Button onClick={handleClick('Message A')}>Show message A</Button>
      <Button onClick={handleClick('Message B')}>Show message B</Button>
      <Snackbar
        key={messageInfo ? messageInfo.key : undefined}
        open={open}
        autoHideDuration={6000}
        onClose={handleClose}
        slotProps={{ transition: { onExited: handleExited } }}
        message={messageInfo ? messageInfo.message : undefined}
        action={
          <React.Fragment>
            <Button color="secondary" size="small" onClick={handleClose}>
              UNDO
            </Button>
            <IconButton
              aria-label="close"
              color="inherit"
              sx={{ p: 0.5 }}
              onClick={handleClose}
            >
              <CloseIcon />
            </IconButton>
          </React.Fragment>
        }
      />
    </div>
  );
}
```
:::

## 補助のコンポーネント（Supplementary components）

### notistack

![stars](https://img.shields.io/github/stars/iamhosseindhv/notistack.svg?style=social&label=Star)
![npm downloads](https://img.shields.io/npm/dm/notistack.svg)

[notistack](https://github.com/iamhosseindhv/notistack)は命令的なAPIを持ち、開いた状態と閉じた状態を扱わなくても、複数のSnackbarを縦に積み重ねられます。Material Designのガイドラインでは勧められていませんが、よく使われる形です。

デモ「IntegrationNotistack」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#notistack)）

```html-embed
<div class="mui-demo"><span class="x0" role="button" style="text-align: center;">Show snackbar</span><span class="x0" role="button" style="text-align: center;">Show success snackbar</span></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<SnackbarProvider maxSnack={3}>
  <MyApp />
</SnackbarProvider>
```

:::details IntegrationNotistack.tsx（コードの全体、32行）
```tsx:IntegrationNotistack.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import type { VariantType } from 'notistack';
import { SnackbarProvider, useSnackbar } from 'notistack';

function MyApp() {
  const { enqueueSnackbar } = useSnackbar();

  const handleClick = () => {
    enqueueSnackbar('I love snacks.');
  };

  const handleClickVariant = (variant: VariantType) => () => {
    // variant could be success, error, warning, info, or default
    enqueueSnackbar('This is a success message!', { variant });
  };

  return (
    <React.Fragment>
      <Button onClick={handleClick}>Show snackbar</Button>
      <Button onClick={handleClickVariant('success')}>Show success snackbar</Button>
    </React.Fragment>
  );
}

export default function IntegrationNotistack() {
  return (
    <SnackbarProvider maxSnack={3}>
      <MyApp />
    </SnackbarProvider>
  );
}
```
:::

:::message alert
notistackを使うと、Snackbarを[`Escape`を押して閉じる](#%E3%82%A2%E3%82%AF%E3%82%BB%E3%82%B7%E3%83%93%E3%83%AA%E3%83%86%E3%82%A3%EF%BC%88accessibility%EF%BC%89)ことができなくなる点に注意してください。
:::

## アクセシビリティ（Accessibility）

利用者は、`Escape`を押してSnackbarを閉じられるようにすべきです。同時に複数のSnackbarが表示されていて、`Escape`でいま開いている中で最も古いものだけを閉じたい場合は、`onClose`のpropの中で`event.preventDefault`を呼びます。

```jsx
export default function MyComponent() {
  const [open, setOpen] = React.useState(true);

  return (
    <React.Fragment>
      <Snackbar
        open={open}
        onClose={(event, reason) => {
          // `reason === 'escapeKeyDown'` if `Escape` was pressed
          setOpen(false);
          // call `event.preventDefault` to only close one Snackbar at a time.
        }}
      />
      <Snackbar open={open} onClose={() => setOpen(false)} />
    </React.Fragment>
  );
}
```

## 構造（Anatomy）

Snackbarコンポーネントは、ルートの`<div>`でできていて、その中にSnackbar Contentや、ほかの任意の部品（ボタンや装飾など）の要素を入れます。

```html
<div role="presentation" class="MuiSnackbar-root">
  <div class="MuiPaper-root MuiSnackbarContent-root" role="alert">
    <div class="MuiSnackbarContent-message">
      <!-- Snackbar content goes here -->
    </div>
  </div>
</div>
```

# APIリファレンス

## Alert API

ReactのAlertコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Alert](https://mui.com/material-ui/react-alert/)

### インポート（Import）
```jsx
import Alert from '@mui/material/Alert';
// or
import { Alert } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Paper](https://mui.com/material-ui/api/paper/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | node | \- | 表示するアクションです。メッセージの後、アラートの末尾に描画されます。 |
| children | node | \- | コンポーネントの中身です。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| closeText | string | 'Close' | 「ポップアップを閉じる」アイコンのボタンの既定のラベルを上書きします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| color | 'error'\| 'info'\| 'success'\| 'warning'\| string | \- | コンポーネントの色です。渡されない場合は、severity propから値を取ります。既定のテーマの色と独自のテーマの色の両方に対応します。独自の色は[パレットのカスタマイズのガイド](https://mui.com/material-ui/customization/palette/#custom-colors)のとおりに追加できます。 |
| icon | node | \- | 子要素の前に表示するアイコンを上書きします。指定しなければ、アイコンはseverity propの値に応じて決まります。falseにするとアイコンを取り除きます。 |
| iconMapping | { error?: node, info?: node, success?: node, warning?: node } | \- | このコンポーネントは、severity propの値をそれぞれのアイコンに対応させます。たとえばsuccessは<SuccessOutlined>です。この対応を変えたい場合は、独自の対応を渡せます。または、icon propで表示するアイコンを上書きできます。 |
| onClose | func | \- | コンポーネントが閉じるよう求めたときに呼ばれるコールバックです。これを渡し、action propを指定していない場合は、閉じるアイコンのボタンが表示され、クリックするとこのコールバックが呼ばれます。シグネチャ:function(event: React.SyntheticEvent) => voidevent: コールバックの元になったイベントです。 |
| role | string | 'alert' | 要素のARIAのrole属性です。 |
| severity | 'error'\| 'info'\| 'success'\| 'warning'\| string | 'success' | アラートの重要度です。使う色とアイコンが決まります。 |
| slotProps | { action?: func\| object, closeButton?: func\| object, closeIcon?: func\| object, icon?: func\| object, message?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { action?: elementType, closeButton?: elementType, closeIcon?: elementType, icon?: elementType, message?: elementType, root?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| variant | 'filled'\| 'outlined'\| 'standard'\| string | 'standard' | 使用するバリアントです。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、Alertでも[Paper](https://mui.com/material-ui/api/paper/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiAlert`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiAlert-root | Paper | ルートのスロットをレンダーするコンポーネントです。 |
| icon | .MuiAlert-icon | div | iconスロットをレンダーするコンポーネントです。 |
| message | .MuiAlert-message | div | messageスロットを描画するコンポーネントです。 |
| action | .MuiAlert-action | div | actionスロットをレンダーするコンポーネントです。 |
| closeButton |  | IconButton | 閉じるボタンを描画するコンポーネントです。 |
| closeIcon |  | svg | 閉じるアイコンを描画するコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiAlert-colorError | colorError | color="error"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-colorInfo | colorInfo | color="info"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-colorSuccess | colorSuccess | color="success"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-colorWarning | colorWarning | color="warning"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-filled | filled | variant="filled"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-outlined | outlined | variant="outlined"の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAlert-standard | standard | variant="standard"の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Alert/Alert.js)を見ることを検討してください。

## AlertTitle API

ReactのAlertTitleコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Alert](https://mui.com/material-ui/react-alert/)

### インポート（Import）
```jsx
import AlertTitle from '@mui/material/AlertTitle';
// or
import { AlertTitle } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Typography](https://mui.com/material-ui/api/typography/)コンポーネントのpropsも使えます。

| 名前 | 型 | 説明 |
|---|---|---|
| children | node | コンポーネントの中身です。 |
| classes | object | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-1)を参照してください。 |
| sx | Array<func\| object\| bool>\| func\| object | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、AlertTitleでも[Typography](https://mui.com/material-ui/api/typography/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiAlertTitle-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/AlertTitle/AlertTitle.js)を見ることを検討してください。

## Snackbar API

ReactのSnackbarコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Snackbar](https://mui.com/material-ui/react-snackbar/)

### インポート（Import）
```jsx
import Snackbar from '@mui/material/Snackbar';
// or
import { Snackbar } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | node | \- | 表示するアクションです。メッセージの後、スナックバーの末尾に描画されます。 |
| anchorOrigin | { horizontal: 'center'\| 'left'\| 'right', vertical: 'bottom'\| 'top' } | { vertical: 'bottom', horizontal: 'left' } | Snackbarの基準の位置です。小さい画面では、コンポーネントは使える幅いっぱいに広がり、横方向の配置は無視されます。 |
| autoHideDuration | number | null | onClose関数を自動で呼ぶまでに待つミリ秒数です。onCloseでは、open propの状態を変えてSnackbarを隠してください。この動作は、既定値のnullでは無効です。 |
| children | element | \- | SnackbarContentコンポーネントを置き換えます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-2)を参照してください。 |
| disableWindowBlurListener | bool | false | trueの場合、ウィンドウにフォーカスが無くても、autoHideDurationのタイマーが切れます。 |
| key | any | \- | 親でレンダーする1つの<Snackbar/>で複数のスナックバーを続けて表示する場合は、key propを付けて、各メッセージが別々に扱われるようにしてください。たとえば<Snackbar key={message} />のように使います。そうしないと、メッセージがその場で更新され、autoHideDurationなどの機能に影響することがあります。 |
| message | node | \- | 表示するメッセージです。 |
| onClose | func\| \- | Callback fired when the component requests to be closed. Typically onClose is used to set state in the parent component, which is used to control the Snackbar open prop. The reason parameter can optionally be used to control the response to onClose, for example ignoring clickaway.Signature:function(event: React.SyntheticEvent<any> \| Event | null, reason: string) => void。eventはコールバックのイベントの発生元で、autoHideDurationが過ぎた場合はnullです。reasonは"timeout"（autoHideDurationが過ぎた）、"clickaway"、"escapeKeyDown"のいずれかです。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| resumeHideDuration | number | \- | 利用者の操作のあと、閉じるまでに待つミリ秒数です。autoHideDuration propを指定していない場合は何もしません。autoHideDuration propを指定していてresumeHideDurationを指定していない場合は、autoHideDuration / 2ミリ秒を既定値にします。 |
| slotProps | { clickAwayListener?: func\| object, content?: func\| object, root?: func\| object, transition?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { clickAwayListener?: elementType, content?: elementType, root?: elementType, transition?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| transitionDuration | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

#### テーマの既定のprops（Theme default props）
`MuiSnackbar`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiSnackbar-root | 'div' | ルートのスロットをレンダーするコンポーネントです。 |
| content |  | SnackbarContent | contentスロットをレンダーするコンポーネントです。 |
| clickAwayListener |  | ClickAwayListener | clickAwayListenerスロットを描画するコンポーネントです。 |
| transition |  | Grow | トランジションをレンダーするコンポーネントです。[このガイドに沿って](https://mui.com/material-ui/transitions/#transition-slots)、このコンポーネントの要件を確かめてください。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSnackbar-anchorOriginBottomCenter | anchorOriginBottomCenter | anchorOrigin={{ 'bottom', 'center' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginBottomLeft | anchorOriginBottomLeft | anchorOrigin={{ 'bottom', 'left' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginBottomRight | anchorOriginBottomRight | anchorOrigin={{ 'bottom', 'right' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginTopCenter | anchorOriginTopCenter | anchorOrigin={{ 'top', 'center' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginTopLeft | anchorOriginTopLeft | anchorOrigin={{ 'top', 'left' }}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiSnackbar-anchorOriginTopRight | anchorOriginTopRight | anchorOrigin={{ 'top', 'right' }}の場合に、ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Snackbar/Snackbar.js)を見ることを検討してください。

## SnackbarContent API

ReactのSnackbarContentコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Snackbar](https://mui.com/material-ui/react-snackbar/)

### インポート（Import）
```jsx
import SnackbarContent from '@mui/material/SnackbarContent';
// or
import { SnackbarContent } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
[Paper](https://mui.com/material-ui/api/paper/)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| action | node | \- | 表示するアクションです。メッセージの後、スナックバーの末尾に描画されます。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89-3)を参照してください。 |
| message | node | \- | 表示するメッセージです。 |
| role | string | 'alert' | 要素のARIAのrole属性です。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |

`ref`はルート要素に渡されます。

#### 継承（Inheritance）
上には明記していませんが、SnackbarContentでも[Paper](https://mui.com/material-ui/api/paper/)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](https://mui.com/material-ui/guides/api/#spread)。

#### テーマの既定のprops（Theme default props）
`MuiSnackbarContent`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .MuiSnackbarContent-action | action | actionが渡された場合に、actionのラッパー要素に適用されるスタイルです。 |
| .MuiSnackbarContent-message | message | メッセージのラッパー要素に適用されるスタイルです。 |
| .MuiSnackbarContent-root | root | ルート要素に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/SnackbarContent/SnackbarContent.js)を見ることを検討してください。
