---
title: "部品：Alert・Snackbar（2/3）カスタマイズ（Customization）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Alert](https://mui.com/material-ui/react-alert/)
- [Snackbar](https://mui.com/material-ui/react-snackbar/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## カスタマイズ（Customization）

### タイトル（Titles）

Alertにタイトルを足すには、AlertTitleコンポーネントをインポートします。

```jsx
import AlertTitle from '@mui/material/AlertTitle';
```

次のように、このコンポーネントをAlertの中のメッセージの上に入れると、整ったスタイルで正しく揃ったタイトルになります。

デモ「DescriptionAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#titles)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="x4"><div class="x5">Success</div>This is a success Alert with an encouraging title.</div></div><div class="x6" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="x4"><div class="x5">Info</div>This is an info Alert with an informative title.</div></div><div class="x7" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="x4"><div class="x5">Warning</div>This is a warning Alert with a cautious title.</div></div><div class="x8" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg></div><div class="x4"><div class="x5">Error</div>This is an error Alert with a scary title.</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root,[data-theme="light"]{--mui-palette-error-main:#d32f2f;--mui-palette-warning-main:#ed6c02;--mui-palette-info-main:#0288d1;--mui-palette-success-main:#2e7d32;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-Alert-errorColor:rgb(95,33,32);--mui-palette-Alert-infoColor:rgb(1,67,97);--mui-palette-Alert-successColor:rgb(30,70,32);--mui-palette-Alert-warningColor:rgb(102,60,0);--mui-palette-Alert-errorStandardBg:rgb(253,237,237);--mui-palette-Alert-infoStandardBg:rgb(229,246,253);--mui-palette-Alert-successStandardBg:rgb(237,247,237);--mui-palette-Alert-warningStandardBg:rgb(255,244,229);--mui-palette-Alert-errorIconColor:var(--mui-palette-error-main,#d32f2f);--mui-palette-Alert-infoIconColor:var(--mui-palette-info-main,#0288d1);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#2e7d32);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main,#ed6c02);color-scheme:light}[data-theme="dark"]{--mui-palette-error-main:#f44336;--mui-palette-warning-main:#ffa726;--mui-palette-info-main:#29b6f6;--mui-palette-success-main:#66bb6a;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-Alert-errorColor:rgb(244,199,199);--mui-palette-Alert-infoColor:rgb(184,231,251);--mui-palette-Alert-successColor:rgb(204,232,205);--mui-palette-Alert-warningColor:rgb(255,226,183);--mui-palette-Alert-errorStandardBg:rgb(22,11,11);--mui-palette-Alert-infoStandardBg:rgb(7,19,24);--mui-palette-Alert-successStandardBg:rgb(12,19,13);--mui-palette-Alert-warningStandardBg:rgb(25,18,7);--mui-palette-Alert-errorIconColor:var(--mui-palette-error-main,#f44336);--mui-palette-Alert-infoIconColor:var(--mui-palette-info-main,#29b6f6);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#66bb6a);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main,#ffa726);--mui-overlays-0:none;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;width:100%}.x1,.x6,.x7,.x8{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px}.x1{color:var(--mui-palette-Alert-successColor);background-color:var(--mui-palette-Alert-successStandardBg)}.x6{color:var(--mui-palette-Alert-infoColor);background-color:var(--mui-palette-Alert-infoStandardBg)}.x7{color:var(--mui-palette-Alert-warningColor);background-color:var(--mui-palette-Alert-warningStandardBg)}.x8{color:var(--mui-palette-Alert-errorColor);background-color:var(--mui-palette-Alert-errorStandardBg)}.x2{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.x4{padding:8px 0;min-width:0;overflow:auto}.x5{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-bottom:0.35em;font-weight:500;margin-top:-2px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x1 .MuiAlert-icon{color:var(--mui-palette-Alert-successIconColor)}.x6 .MuiAlert-icon{color:var(--mui-palette-Alert-infoIconColor)}.x7 .MuiAlert-icon{color:var(--mui-palette-Alert-warningIconColor)}.x8 .MuiAlert-icon{color:var(--mui-palette-Alert-errorIconColor)}</style>
```

```tsx
<Alert severity="success">
  <AlertTitle>Success</AlertTitle>
  This is a success Alert with an encouraging title.
</Alert>
<Alert severity="info">
  <AlertTitle>Info</AlertTitle>
  This is an info Alert with an informative title.
</Alert>
<Alert severity="warning">
  <AlertTitle>Warning</AlertTitle>
  This is a warning Alert with a cautious title.
</Alert>
<Alert severity="error">
  <AlertTitle>Error</AlertTitle>
  This is an error Alert with a scary title.
</Alert>
```

:::details DescriptionAlerts.tsx（コードの全体、26行）
```tsx:DescriptionAlerts.tsx
import Alert from '@mui/material/Alert';
import AlertTitle from '@mui/material/AlertTitle';
import Stack from '@mui/material/Stack';

export default function DescriptionAlerts() {
  return (
    <Stack sx={{ width: '100%' }} spacing={2}>
      <Alert severity="success">
        <AlertTitle>Success</AlertTitle>
        This is a success Alert with an encouraging title.
      </Alert>
      <Alert severity="info">
        <AlertTitle>Info</AlertTitle>
        This is an info Alert with an informative title.
      </Alert>
      <Alert severity="warning">
        <AlertTitle>Warning</AlertTitle>
        This is a warning Alert with a cautious title.
      </Alert>
      <Alert severity="error">
        <AlertTitle>Error</AlertTitle>
        This is an error Alert with a scary title.
      </Alert>
    </Stack>
  );
}
```
:::

### トランジション（Transitions）

[Collapse](https://mui.com/material-ui/transitions/#collapse)のような[トランジションのコンポーネント](https://mui.com/material-ui/transitions/)を使うと、Alertが現れるときと消えるときに動きを付けられます。

デモ「TransitionAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#transitions)）

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3" style="min-height: 0px;"><div class="x4"><div class="x5"><div class="x6" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="x9">Click the close icon to see the Collapse transition in action!</div><div class="xa"><span class="x0" aria-label="close" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span></div></div></div></div></div><span class="Mui-disabled x1" role="button" style="text-align: center;">Re-open</span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-success-main:#2e7d32;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);--mui-palette-Alert-successColor:rgb(30,70,32);--mui-palette-Alert-successStandardBg:rgb(237,247,237);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#2e7d32);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-success-main:#66bb6a;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);--mui-palette-Alert-successColor:rgb(204,232,205);--mui-palette-Alert-successStandardBg:rgb(12,19,13);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#66bb6a);--mui-overlays-0:none;color-scheme:dark}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;border-radius:50%;color:inherit;padding:5px;font-size:1.125rem}.x1{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x5{width:100%}.x3{height:0;overflow:hidden;height:auto;overflow:visible}.x4,.xa{display:flex}.x4{width:100%}.xa{align-items:flex-start;padding:4px 0 0 16px;margin-left:auto;margin-right:-8px}.x6{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:var(--mui-palette-Alert-successColor);background-color:var(--mui-palette-Alert-successStandardBg);margin-bottom:calc(2 * var(--mui-spacing))}.x7{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x8{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.x9{padding:8px 0;min-width:0;overflow:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x6 .MuiAlert-icon{color:var(--mui-palette-Alert-successIconColor)}.x0.Mui-disabled{background-color:transparent;color:var(--mui-palette-action-disabled)}.x1.Mui-disabled{color:var(--mui-palette-action-disabled)}.x1.Mui-disabled{border:1px solid var(--mui-palette-action-disabledBackground)}</style>
```

```tsx:TransitionAlerts.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import IconButton from '@mui/material/IconButton';
import Collapse from '@mui/material/Collapse';
import Button from '@mui/material/Button';
import CloseIcon from '@mui/icons-material/Close';

export default function TransitionAlerts() {
  const [open, setOpen] = React.useState(true);

  return (
    <Box sx={{ width: '100%' }}>
      <Collapse in={open}>
        <Alert
          action={
            <IconButton
              aria-label="close"
              color="inherit"
              size="small"
              onClick={() => {
                setOpen(false);
              }}
            >
              <CloseIcon fontSize="inherit" />
            </IconButton>
          }
          sx={{ mb: 2 }}
        >
          Click the close icon to see the Collapse transition in action!
        </Alert>
      </Collapse>
      <Button
        disabled={open}
        variant="outlined"
        onClick={() => {
          setOpen(true);
        }}
      >
        Re-open
      </Button>
    </Box>
  );
}
```

## アクセシビリティ（Accessibility）

Alertをアクセシブルにするために、次の点を考えてください。

- アラートはアプリの利用を妨げるためのものではないので、Alertコンポーネントがキーボードのフォーカスに影響することは決してあってはなりません。
- アラートに操作があるときは、キーボードだけで操作する利用者が届くように、その操作の`tabindex`を`0`にする必要があります。
- 欠かせないアラートは自動で消えないようにします。[時間制限のある操作](https://www.w3.org/WAI/WCAG22/Understanding/no-timing.html)は、アラートを理解したり見つけたりするのに時間が要る利用者にとって、アプリを使えないものにすることがあります。
- 既定では、Alertは`role="alert"`の要素をレンダーします。これは`aria-live="assertive"`と`aria-atomic="true"`を使うのと同じです。この設定は、メッセージに利用者がすぐ気づく必要があることを前提にしています。急がないメッセージには、既定のroleを`role="status"`で上書きするなど、控えめな方法を使います。詳しくは[alertロールのページ](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/alert_role)を参照してください。
- アラートが頻繁に出ると、アプリの[使いやすさを損なう](https://www.w3.org/WAI/WCAG22/Understanding/interruptions.html)ことがあります。
- 動的にレンダーしたアラートはスクリーンリーダーが読み上げます。一方で、ページを読み込んだ時点ですでにあるアラートは読み上げられません。
- 支援技術を必要とする利用者にとって、色はUIに意味を足しません。色で伝える情報は、アラートの文の中や、スクリーンリーダーが読む隠れた文など、ほかの方法でも必ず示してください。

## 構造（Anatomy）

Alertコンポーネントは、ルートの[Paper](https://mui.com/material-ui/react-paper/)コンポーネント（`<div>`としてレンダーされます）でできていて、その中にアイコン、メッセージ、任意の[操作](https://mui.com/material-ui/react-alert/#actions)を入れます。

```html
<div class="MuiPaper-root MuiAlert-root" role="alert">
  <div class="MuiAlert-icon">
    <!-- svg icon here -->
  </div>
  <div class="MuiAlert-message">This is how an Alert renders in the DOM.</div>
  <div class="MuiAlert-action">
    <!-- optional action element here -->
  </div>
</div>
```

# スナックバー（Snackbar）

スナックバー（トーストとも呼ばれます）は、行われた処理やこれから行われる処理を短く知らせるのに使います。

:::message
【この本の注釈】このページの要点
- Snackbarは画面の上に一時的に浮かぶ通知で、位置は`anchorOrigin`で決めます
- `autoHideDuration`で、決まった時間のあとに`onClose`を呼ばせて閉じられます
- 深刻さを伝えたいときは、Snackbarの中にAlertを置きます
- 利用者がEscapeキーで閉じられるようにします
:::

## はじめに（Introduction）

Snackbarコンポーネントは、一時的に現れてUIの上に浮かび、アプリの処理についての（重大ではない）知らせを利用者に伝えます。次のデモはGoogle Keepを参考にしたもので、文の要素と2つのアクションを持つ基本のSnackbarを示します。

デモ「SimpleSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#introduction)）

```html-embed
<div class="mui-demo"><div><span class="x0" role="button" style="text-align: center;">Open Snackbar</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Button onClick={handleClick}>Open Snackbar</Button>
<Snackbar
  open={open}
  autoHideDuration={6000}
  onClose={handleClose}
  message="Note archived"
  action={action}
/>
```

:::details SimpleSnackbar.tsx（コードの全体、54行）
```tsx:SimpleSnackbar.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import type { SnackbarCloseReason } from '@mui/material/Snackbar';
import Snackbar from '@mui/material/Snackbar';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

export default function SimpleSnackbar() {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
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

  const action = (
    <React.Fragment>
      <Button color="secondary" size="small" onClick={handleClose}>
        UNDO
      </Button>
      <IconButton
        size="small"
        aria-label="close"
        color="inherit"
        onClick={handleClose}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </React.Fragment>
  );

  return (
    <div>
      <Button onClick={handleClick}>Open Snackbar</Button>
      <Snackbar
        open={open}
        autoHideDuration={6000}
        onClose={handleClose}
        message="Note archived"
        action={action}
      />
    </div>
  );
}
```
:::

### 使い分け（Usage）

Snackbarは位置が固定され、z-indexが高いので、文書の流れから外れて表示されます。この点が[Alert](https://mui.com/material-ui/react-alert/)と違います。Alertは通常、文書の流れの一部です。ただし、[Snackbarの子として使う](https://mui.com/material-ui/react-snackbar/#use-with-alerts)場合は除きます。

Snackbarは[Dialog](https://mui.com/material-ui/react-dialog/)とも違います。Snackbarは、重大な情報を伝えたり、利用者がアプリのほかの部分を操作するのを妨げたりするためのものではありません。一方、Dialogは、閉じるのに利用者の入力が要ります。

## 基本（Basics）

### インポート（Import）

```jsx
import Snackbar from '@mui/material/Snackbar';
```

### 位置（Position）

画面の中でのSnackbarの位置は、`anchorOrigin`のpropで決めます。

デモ「PositionedSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#position)）

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><span class="x0" role="button" style="text-align: center;">Top-Center</span></div><div class="x1"><div class="x4"><span class="x0" role="button" style="text-align: center;">Top-Left</span></div><div class="x5"><span class="x0" role="button" style="text-align: center;">Top-Right</span></div><div class="x4"><span class="x0" role="button" style="text-align: center;">Bottom-Left</span></div><div class="x5"><span class="x0" role="button" style="text-align: center;">Bottom-Right</span></div></div><div class="x3"><span class="x0" role="button" style="text-align: center;">Bottom-Center</span></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.x1{--Grid-columnSpacing:0px;--Grid-rowSpacing:0px;flex-flow:wrap;min-width:0px;box-sizing:border-box;display:flex;gap:var(--Grid-rowSpacing) var(--Grid-columnSpacing);justify-content:center}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:500px}.x3{display:flex;justify-content:center}.x4,.x5{flex-grow:0;flex-basis:auto;width:calc(100% * 6 / var(--Grid-parent-columns) - (var(--Grid-parent-columns) - 6) * (var(--Grid-parent-columnSpacing) / var(--Grid-parent-columns)));min-width:0;box-sizing:border-box}.x5{text-align:right}.x1 > *{--Grid-parent-columns:12}.x1 > *{--Grid-parent-columnSpacing:0px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
{buttons}
<Snackbar
  anchorOrigin={{ vertical, horizontal }}
  open={open}
  onClose={handleClose}
  message="I love snacks"
  key={vertical + horizontal}
/>
```

:::details PositionedSnackbar.tsx（コードの全体、77行）
```tsx:PositionedSnackbar.tsx
import * as React from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import type { SnackbarOrigin } from '@mui/material/Snackbar';
import Snackbar from '@mui/material/Snackbar';

interface State extends SnackbarOrigin {
  open: boolean;
}

export default function PositionedSnackbar() {
  const [state, setState] = React.useState<State>({
    open: false,
    vertical: 'top',
    horizontal: 'center',
  });
  const { vertical, horizontal, open } = state;

  const handleClick = (newState: SnackbarOrigin) => () => {
    setState({ ...newState, open: true });
  };

  const handleClose = () => {
    setState({ ...state, open: false });
  };

  const buttons = (
    <React.Fragment>
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button onClick={handleClick({ vertical: 'top', horizontal: 'center' })}>
          Top-Center
        </Button>
      </Box>
      <Grid container sx={{ justifyContent: 'center' }}>
        <Grid size={6}>
          <Button onClick={handleClick({ vertical: 'top', horizontal: 'left' })}>
            Top-Left
          </Button>
        </Grid>
        <Grid sx={{ textAlign: 'right' }} size={6}>
          <Button onClick={handleClick({ vertical: 'top', horizontal: 'right' })}>
            Top-Right
          </Button>
        </Grid>
        <Grid size={6}>
          <Button onClick={handleClick({ vertical: 'bottom', horizontal: 'left' })}>
            Bottom-Left
          </Button>
        </Grid>
        <Grid sx={{ textAlign: 'right' }} size={6}>
          <Button onClick={handleClick({ vertical: 'bottom', horizontal: 'right' })}>
            Bottom-Right
          </Button>
        </Grid>
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'center' }}>
        <Button onClick={handleClick({ vertical: 'bottom', horizontal: 'center' })}>
          Bottom-Center
        </Button>
      </Box>
    </React.Fragment>
  );

  return (
    <Box sx={{ width: 500 }}>
      {buttons}
      <Snackbar
        anchorOrigin={{ vertical, horizontal }}
        open={open}
        onClose={handleClose}
        message="I love snacks"
        key={vertical + horizontal}
      />
    </Box>
  );
}
```
:::

### 内容（Content）

```jsx
import SnackbarContent from '@mui/material/SnackbarContent';
```

Snackbarに文とアクションを足すには、Snackbar Contentコンポーネントを使います。

デモ「LongTextSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#content)）

```html-embed
<div class="mui-demo"><div class="x1"><div class="x2" role="alert" style="--Paper-shadow: var(--mui-shadows-6); --Paper-overlay: var(--mui-overlays-6);"><div class="x3">I love snacks.</div><div class="x4"><span class="x0" role="button" style="text-align: center;">lorem ipsum dolorem</span></div></div><div class="x2" role="alert" style="--Paper-shadow: var(--mui-shadows-6); --Paper-overlay: var(--mui-overlays-6);"><div class="x3">I love candy. I love cookies. I love cupcakes.           I love cheesecake. I love chocolate.</div></div><div class="x2" role="alert" style="--Paper-shadow: var(--mui-shadows-6); --Paper-overlay: var(--mui-overlays-6);"><div class="x3">I love candy. I love cookies. I love cupcakes.</div><div class="x4"><span class="x0" role="button" style="text-align: center;">lorem ipsum dolorem</span></div></div><div class="x2" role="alert" style="--Paper-shadow: var(--mui-shadows-6); --Paper-overlay: var(--mui-overlays-6);"><div class="x3">I love candy. I love cookies. I love cupcakes.           I love cheesecake. I love chocolate.</div><div class="x4"><span class="x0" role="button" style="text-align: center;">lorem ipsum dolorem</span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-secondary-main:#9c27b0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-SnackbarContent-bg:rgb(50,50,50);--mui-palette-SnackbarContent-color:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-secondary-main:#ce93d8;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-SnackbarContent-bg:rgb(250,250,250);--mui-palette-SnackbarContent-color:rgba(0,0,0,0.87);--mui-overlays-6:linear-gradient(rgba(255 255 255 / 0.108),rgba(255 255 255 / 0.108));color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-secondary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-textColor);background-color:var(--variant-textBg);padding:4px 5px;font-size:0.8125rem}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x4{display:flex}.x1{flex-direction:column;max-width:600px}.x4{align-items:center;margin-left:auto;padding-left:16px;margin-right:-8px}.x2{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-SnackbarContent-color);background-color:var(--mui-palette-SnackbarContent-bg);display:flex;align-items:center;flex-wrap:wrap;padding:6px 16px;flex-grow:1}.x3{padding:8px 0}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1>:not(style):not(style){margin:0}.x1>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}@media (min-width:600px){.x2{flex-grow:initial;min-width:288px}}</style>
```

```tsx:LongTextSnackbar.tsx
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import SnackbarContent from '@mui/material/SnackbarContent';

const action = (
  <Button color="secondary" size="small">
    lorem ipsum dolorem
  </Button>
);

export default function LongTextSnackbar() {
  return (
    <Stack spacing={2} sx={{ maxWidth: 600 }}>
      <SnackbarContent message="I love snacks." action={action} />
      <SnackbarContent
        message={
          'I love candy. I love cookies. I love cupcakes. \
          I love cheesecake. I love chocolate.'
        }
      />
      <SnackbarContent
        message="I love candy. I love cookies. I love cupcakes."
        action={action}
      />
      <SnackbarContent
        message={
          'I love candy. I love cookies. I love cupcakes. \
          I love cheesecake. I love chocolate.'
        }
        action={action}
      />
    </Stack>
  );
}
```

### 自動で閉じる（Automatic dismiss）

`autoHideDuration`のpropを使うと、決まった時間（ミリ秒）のあとに、Snackbarの`onClose`の関数が自動で呼ばれます。

表示された情報を利用者が読み取れるだけの[十分な時間を取って](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)ください。

デモ「AutohideSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#automatic-dismiss)）

```html-embed
<div class="mui-demo"><div><span class="x0" role="button" style="text-align: center;">Open Snackbar</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Button onClick={handleClick}>Open Snackbar</Button>
<Snackbar
  open={open}
  autoHideDuration={5000}
  onClose={handleClose}
  message="This Snackbar will be dismissed in 5 seconds."
/>
```

:::details AutohideSnackbar.tsx（コードの全体、35行）
```tsx:AutohideSnackbar.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import type { SnackbarCloseReason } from '@mui/material/Snackbar';
import Snackbar from '@mui/material/Snackbar';

export default function AutohideSnackbar() {
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(true);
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

  return (
    <div>
      <Button onClick={handleClick}>Open Snackbar</Button>
      <Snackbar
        open={open}
        autoHideDuration={5000}
        onClose={handleClose}
        message="This Snackbar will be dismissed in 5 seconds."
      />
    </div>
  );
}
```
:::

### トランジション（Transitions）

`slots.transition`と`slotProps.transition`を使うと、Snackbarのトランジションを、[Grow](https://mui.com/material-ui/transitions/#grow)（既定）から[Slide](https://mui.com/material-ui/transitions/#slide)などのほかのものに変えられます。

デモ「TransitionsSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#transitions)）

```html-embed
<div class="mui-demo"><div><span class="x0" role="button" style="text-align: center;">Grow Transition</span><span class="x0" role="button" style="text-align: center;">Fade Transition</span><span class="x0" role="button" style="text-align: center;">Slide Transition</span></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

```tsx
<Button onClick={handleClick(GrowTransition)}>Grow Transition</Button>
<Button onClick={handleClick(Fade)}>Fade Transition</Button>
<Button onClick={handleClick(SlideTransition)}>Slide Transition</Button>
<Snackbar
  open={state.open}
  onClose={handleClose}
  slots={{ transition: state.Transition }}
  message="I love snacks"
  key={state.Transition.name}
  autoHideDuration={1200}
/>
```

:::details TransitionsSnackbar.tsx（コードの全体、69行）
```tsx:TransitionsSnackbar.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import Snackbar from '@mui/material/Snackbar';
import Fade from '@mui/material/Fade';
import type { SlideProps } from '@mui/material/Slide';
import Slide from '@mui/material/Slide';
import type { GrowProps } from '@mui/material/Grow';
import Grow from '@mui/material/Grow';
import type { TransitionProps } from '@mui/material/transitions';

function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="up" />;
}

function GrowTransition(props: GrowProps) {
  return <Grow {...props} />;
}

export default function TransitionsSnackbar() {
  const [state, setState] = React.useState<{
    open: boolean;
    Transition: React.ComponentType<
      TransitionProps & {
        children: React.ReactElement<any, any>;
      }
    >;
  }>({
    open: false,
    Transition: Fade,
  });

  const handleClick =
    (
      Transition: React.ComponentType<
        TransitionProps & {
          children: React.ReactElement<any, any>;
        }
      >,
    ) =>
    () => {
      setState({
        open: true,
        Transition,
      });
    };

  const handleClose = () => {
    setState({
      ...state,
      open: false,
    });
  };

  return (
    <div>
      <Button onClick={handleClick(GrowTransition)}>Grow Transition</Button>
      <Button onClick={handleClick(Fade)}>Fade Transition</Button>
      <Button onClick={handleClick(SlideTransition)}>Slide Transition</Button>
      <Snackbar
        open={state.open}
        onClose={handleClose}
        slots={{ transition: state.Transition }}
        message="I love snacks"
        key={state.Transition.name}
        autoHideDuration={1200}
      />
    </div>
  );
}
```
:::
