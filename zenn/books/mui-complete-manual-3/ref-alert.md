---
title: "部品：Alert・Snackbar（1/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Alert](https://mui.com/material-ui/react-alert/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# アラート（Alert）

アラートは、アプリの利用を妨げずに、利用者へ短いメッセージを表示します。

:::message
【この本の注釈】このページの要点
- `severity`で`success`・`info`・`warning`・`error`の4つの状態を表し、状態ごとにアイコンと色が決まります
- `variant`で`filled`と`outlined`のスタイルを選べます
- `action`で操作を足せます。`onClose`だけを渡すと閉じるアイコンが出ます
- 既定では`role="alert"`の要素をレンダーします。急がないメッセージには`role="status"`を使います
:::

## はじめに（Introduction）

アラートは、短く、時間に関わる場合もある情報を、目立ちすぎない形で利用者に伝えます。

Material UIのAlertコンポーネントには、スタイルをすばやくカスタマイズするためのpropがいくつかあり、内容をひと目で分かる視覚的な手がかりを示せます。

デモ「SimpleAlert」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#introduction)）

```html-embed
<div class="mui-demo"><div class="x0" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x1"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg></div><div class="x3">Here is a gentle confirmation that your action was successful.</div></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root,[data-theme="light"]{--mui-palette-success-main:#2e7d32;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-Alert-successColor:rgb(30,70,32);--mui-palette-Alert-successStandardBg:rgb(237,247,237);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#2e7d32);color-scheme:light}[data-theme="dark"]{--mui-palette-success-main:#66bb6a;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-Alert-successColor:rgb(204,232,205);--mui-palette-Alert-successStandardBg:rgb(12,19,13);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#66bb6a);--mui-overlays-0:none;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:var(--mui-palette-Alert-successColor);background-color:var(--mui-palette-Alert-successStandardBg)}.x1{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.x3{padding:8px 0;min-width:0;overflow:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiAlert-icon{color:var(--mui-palette-Alert-successIconColor)}</style>
```

```tsx
<Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
  Here is a gentle confirmation that your action was successful.
</Alert>
```

:::details SimpleAlert.tsx（コードの全体、10行）
```tsx:SimpleAlert.tsx
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';

export default function SimpleAlert() {
  return (
    <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
      Here is a gentle confirmation that your action was successful.
    </Alert>
  );
}
```
:::

:::message
このコンポーネントは[Material Designのガイドライン](https://m2.material.io/)には載らなくなりましたが、Material UIは引き続き対応します。
:::

### 使い方（Usage）

アラートのパターンで大事な性質は、アプリでの利用者の体験を[妨げないこと](https://www.w3.org/WAI/ARIA/apg/patterns/alert/)です。アラートを、アラートの「ダイアログ」（[ARIA](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/)）と混同しないでください。アラートのダイアログは、利用者の操作を止めて応答を求めるためのものです。この動作が必要なときは、Material UIのDialogコンポーネント（[アラートのダイアログ](https://mui.com/material-ui/react-dialog/#alerts)の例を参照）を使います。

## 基本（Basics）

```jsx
import Alert from '@mui/material/Alert';
```

Alertコンポーネントは内容を包み、囲んでいるコンテナーの幅いっぱいに広がります。

### 重要度（Severity）

`severity` propには、異なる状態を表す4つの値、`success`（既定）・`info`・`warning`・`error`を渡せます。値ごとに、対応するアイコンと色の組み合わせがあります。

デモ「BasicAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#severity)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="x4">This is a success Alert.</div></div><div class="x5" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="x4">This is an info Alert.</div></div><div class="x6" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="x4">This is a warning Alert.</div></div><div class="x7" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg></div><div class="x4">This is an error Alert.</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root,[data-theme="light"]{--mui-palette-error-main:#d32f2f;--mui-palette-warning-main:#ed6c02;--mui-palette-info-main:#0288d1;--mui-palette-success-main:#2e7d32;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-Alert-errorColor:rgb(95,33,32);--mui-palette-Alert-infoColor:rgb(1,67,97);--mui-palette-Alert-successColor:rgb(30,70,32);--mui-palette-Alert-warningColor:rgb(102,60,0);--mui-palette-Alert-errorStandardBg:rgb(253,237,237);--mui-palette-Alert-infoStandardBg:rgb(229,246,253);--mui-palette-Alert-successStandardBg:rgb(237,247,237);--mui-palette-Alert-warningStandardBg:rgb(255,244,229);--mui-palette-Alert-errorIconColor:var(--mui-palette-error-main,#d32f2f);--mui-palette-Alert-infoIconColor:var(--mui-palette-info-main,#0288d1);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#2e7d32);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main,#ed6c02);color-scheme:light}[data-theme="dark"]{--mui-palette-error-main:#f44336;--mui-palette-warning-main:#ffa726;--mui-palette-info-main:#29b6f6;--mui-palette-success-main:#66bb6a;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-Alert-errorColor:rgb(244,199,199);--mui-palette-Alert-infoColor:rgb(184,231,251);--mui-palette-Alert-successColor:rgb(204,232,205);--mui-palette-Alert-warningColor:rgb(255,226,183);--mui-palette-Alert-errorStandardBg:rgb(22,11,11);--mui-palette-Alert-infoStandardBg:rgb(7,19,24);--mui-palette-Alert-successStandardBg:rgb(12,19,13);--mui-palette-Alert-warningStandardBg:rgb(25,18,7);--mui-palette-Alert-errorIconColor:var(--mui-palette-error-main,#f44336);--mui-palette-Alert-infoIconColor:var(--mui-palette-info-main,#29b6f6);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#66bb6a);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main,#ffa726);--mui-overlays-0:none;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;width:100%}.x1,.x5,.x6,.x7{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px}.x1{color:var(--mui-palette-Alert-successColor);background-color:var(--mui-palette-Alert-successStandardBg)}.x5{color:var(--mui-palette-Alert-infoColor);background-color:var(--mui-palette-Alert-infoStandardBg)}.x6{color:var(--mui-palette-Alert-warningColor);background-color:var(--mui-palette-Alert-warningStandardBg)}.x7{color:var(--mui-palette-Alert-errorColor);background-color:var(--mui-palette-Alert-errorStandardBg)}.x2{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.x4{padding:8px 0;min-width:0;overflow:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x1 .MuiAlert-icon{color:var(--mui-palette-Alert-successIconColor)}.x5 .MuiAlert-icon{color:var(--mui-palette-Alert-infoIconColor)}.x6 .MuiAlert-icon{color:var(--mui-palette-Alert-warningIconColor)}.x7 .MuiAlert-icon{color:var(--mui-palette-Alert-errorIconColor)}</style>
```

```tsx
<Alert severity="success">This is a success Alert.</Alert>
<Alert severity="info">This is an info Alert.</Alert>
<Alert severity="warning">This is a warning Alert.</Alert>
<Alert severity="error">This is an error Alert.</Alert>
```

:::details BasicAlerts.tsx（コードの全体、13行）
```tsx:BasicAlerts.tsx
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';

export default function BasicAlerts() {
  return (
    <Stack sx={{ width: '100%' }} spacing={2}>
      <Alert severity="success">This is a success Alert.</Alert>
      <Alert severity="info">This is an info Alert.</Alert>
      <Alert severity="warning">This is a warning Alert.</Alert>
      <Alert severity="error">This is an error Alert.</Alert>
    </Stack>
  );
}
```
:::

### バリアント（Variants）

Alertコンポーネントには、`filled`と`outlined`の2つの別のスタイルがあり、`variant` propで設定します。

#### 塗りつぶし（Filled）

デモ「FilledAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#variants)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="x4">This is a filled success Alert.</div></div><div class="x5" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="x4">This is a filled info Alert.</div></div><div class="x6" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="x4">This is a filled warning Alert.</div></div><div class="x7" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg></div><div class="x4">This is a filled error Alert.</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root,[data-theme="light"]{--mui-palette-error-main:#d32f2f;--mui-palette-error-dark:#c62828;--mui-palette-warning-main:#ed6c02;--mui-palette-warning-dark:#e65100;--mui-palette-info-main:#0288d1;--mui-palette-info-dark:#01579b;--mui-palette-success-main:#2e7d32;--mui-palette-success-dark:#1b5e20;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-Alert-errorFilledBg:var(--mui-palette-error-main,#d32f2f);--mui-palette-Alert-infoFilledBg:var(--mui-palette-info-main,#0288d1);--mui-palette-Alert-successFilledBg:var(--mui-palette-success-main,#2e7d32);--mui-palette-Alert-warningFilledBg:var(--mui-palette-warning-main,#ed6c02);--mui-palette-Alert-errorFilledColor:#fff;--mui-palette-Alert-infoFilledColor:#fff;--mui-palette-Alert-successFilledColor:#fff;--mui-palette-Alert-warningFilledColor:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-error-main:#f44336;--mui-palette-error-dark:#d32f2f;--mui-palette-warning-main:#ffa726;--mui-palette-warning-dark:#f57c00;--mui-palette-info-main:#29b6f6;--mui-palette-info-dark:#0288d1;--mui-palette-success-main:#66bb6a;--mui-palette-success-dark:#388e3c;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-Alert-errorFilledBg:var(--mui-palette-error-dark,#d32f2f);--mui-palette-Alert-infoFilledBg:var(--mui-palette-info-dark,#0288d1);--mui-palette-Alert-successFilledBg:var(--mui-palette-success-dark,#388e3c);--mui-palette-Alert-warningFilledBg:var(--mui-palette-warning-dark,#f57c00);--mui-palette-Alert-errorFilledColor:#fff;--mui-palette-Alert-infoFilledColor:#fff;--mui-palette-Alert-successFilledColor:#fff;--mui-palette-Alert-warningFilledColor:rgba(0,0,0,0.87);--mui-overlays-0:none;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;width:100%}.x1,.x5,.x6,.x7{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;font-weight:500}.x1{color:var(--mui-palette-Alert-successFilledColor);background-color:var(--mui-palette-Alert-successFilledBg)}.x5{color:var(--mui-palette-Alert-infoFilledColor);background-color:var(--mui-palette-Alert-infoFilledBg)}.x6{color:var(--mui-palette-Alert-warningFilledColor);background-color:var(--mui-palette-Alert-warningFilledBg)}.x7{color:var(--mui-palette-Alert-errorFilledColor);background-color:var(--mui-palette-Alert-errorFilledBg)}.x2{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.x4{padding:8px 0;min-width:0;overflow:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}</style>
```

```tsx
<Alert variant="filled" severity="success">
  This is a filled success Alert.
</Alert>
<Alert variant="filled" severity="info">
  This is a filled info Alert.
</Alert>
<Alert variant="filled" severity="warning">
  This is a filled warning Alert.
</Alert>
<Alert variant="filled" severity="error">
  This is a filled error Alert.
</Alert>
```

:::details FilledAlerts.tsx（コードの全体、21行）
```tsx:FilledAlerts.tsx
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';

export default function FilledAlerts() {
  return (
    <Stack sx={{ width: '100%' }} spacing={2}>
      <Alert variant="filled" severity="success">
        This is a filled success Alert.
      </Alert>
      <Alert variant="filled" severity="info">
        This is a filled info Alert.
      </Alert>
      <Alert variant="filled" severity="warning">
        This is a filled warning Alert.
      </Alert>
      <Alert variant="filled" severity="error">
        This is a filled error Alert.
      </Alert>
    </Stack>
  );
}
```
:::

#### 枠線（Outlined）

デモ「OutlinedAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#variants)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="x4">This is an outlined success Alert.</div></div><div class="x5" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M11,9H13V7H11M12,20C7.59,20 4,16.41 4,12C4,7.59 7.59,4 12,4C16.41,4 20,7.59 20, 12C20,16.41 16.41,20 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10, 10 0 0,0 12,2M11,17H13V11H11V17Z"></path></svg></div><div class="x4">This is an outlined info Alert.</div></div><div class="x6" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="x4">This is an outlined warning Alert.</div></div><div class="x7" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M11 15h2v2h-2zm0-8h2v6h-2zm.99-5C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg></div><div class="x4">This is an outlined error Alert.</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root,[data-theme="light"]{--mui-palette-error-main:#d32f2f;--mui-palette-error-light:#ef5350;--mui-palette-warning-main:#ed6c02;--mui-palette-warning-light:#ff9800;--mui-palette-info-main:#0288d1;--mui-palette-info-light:#03a9f4;--mui-palette-success-main:#2e7d32;--mui-palette-success-light:#4caf50;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-Alert-errorColor:rgb(95,33,32);--mui-palette-Alert-infoColor:rgb(1,67,97);--mui-palette-Alert-successColor:rgb(30,70,32);--mui-palette-Alert-warningColor:rgb(102,60,0);--mui-palette-Alert-errorIconColor:var(--mui-palette-error-main,#d32f2f);--mui-palette-Alert-infoIconColor:var(--mui-palette-info-main,#0288d1);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#2e7d32);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main,#ed6c02);color-scheme:light}[data-theme="dark"]{--mui-palette-error-main:#f44336;--mui-palette-error-light:#e57373;--mui-palette-warning-main:#ffa726;--mui-palette-warning-light:#ffb74d;--mui-palette-info-main:#29b6f6;--mui-palette-info-light:#4fc3f7;--mui-palette-success-main:#66bb6a;--mui-palette-success-light:#81c784;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-Alert-errorColor:rgb(244,199,199);--mui-palette-Alert-infoColor:rgb(184,231,251);--mui-palette-Alert-successColor:rgb(204,232,205);--mui-palette-Alert-warningColor:rgb(255,226,183);--mui-palette-Alert-errorIconColor:var(--mui-palette-error-main,#f44336);--mui-palette-Alert-infoIconColor:var(--mui-palette-info-main,#29b6f6);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#66bb6a);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main,#ffa726);--mui-overlays-0:none;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;width:100%}.x1,.x5,.x6,.x7{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px}.x1{color:var(--mui-palette-Alert-successColor);border:1px solid var(--mui-palette-success-light)}.x5{color:var(--mui-palette-Alert-infoColor);border:1px solid var(--mui-palette-info-light)}.x6{color:var(--mui-palette-Alert-warningColor);border:1px solid var(--mui-palette-warning-light)}.x7{color:var(--mui-palette-Alert-errorColor);border:1px solid var(--mui-palette-error-light)}.x2{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.x4{padding:8px 0;min-width:0;overflow:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x1 .MuiAlert-icon{color:var(--mui-palette-Alert-successIconColor)}.x5 .MuiAlert-icon{color:var(--mui-palette-Alert-infoIconColor)}.x6 .MuiAlert-icon{color:var(--mui-palette-Alert-warningIconColor)}.x7 .MuiAlert-icon{color:var(--mui-palette-Alert-errorIconColor)}</style>
```

```tsx
<Alert variant="outlined" severity="success">
  This is an outlined success Alert.
</Alert>
<Alert variant="outlined" severity="info">
  This is an outlined info Alert.
</Alert>
<Alert variant="outlined" severity="warning">
  This is an outlined warning Alert.
</Alert>
<Alert variant="outlined" severity="error">
  This is an outlined error Alert.
</Alert>
```

:::details OutlinedAlerts.tsx（コードの全体、21行）
```tsx:OutlinedAlerts.tsx
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';

export default function OutlinedAlerts() {
  return (
    <Stack sx={{ width: '100%' }} spacing={2}>
      <Alert variant="outlined" severity="success">
        This is an outlined success Alert.
      </Alert>
      <Alert variant="outlined" severity="info">
        This is an outlined info Alert.
      </Alert>
      <Alert variant="outlined" severity="warning">
        This is an outlined warning Alert.
      </Alert>
      <Alert variant="outlined" severity="error">
        This is an outlined error Alert.
      </Alert>
    </Stack>
  );
}
```
:::

:::message alert
枠線のAlertを[Snackbar](https://mui.com/material-ui/react-snackbar/)コンポーネントと一緒に使うと、既定では背景の内容がAlertの下から透けて見えます。これを防ぐには、Alertコンポーネントの[`sx` prop](https://mui.com/material-ui/customization/how-to-customize/#the-sx-prop)に`bgcolor: 'background.paper'`を足します。

```jsx
<Alert sx={{ bgcolor: 'background.paper' }} />
```

この2つのコンポーネントを一緒に使う例は、[Snackbarのカスタマイズ](https://mui.com/material-ui/react-snackbar/#customization)のドキュメントを参照してください。
:::

### 色（Color）

`color` propを使うと、指定した[`severity`](#%E9%87%8D%E8%A6%81%E5%BA%A6%EF%BC%88severity%EF%BC%89)の既定の色を上書きできます。たとえば、`success`のAlertに`warning`の色を当てられます。

デモ「ColorAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#color)）

```html-embed
<div class="mui-demo"><div class="x0" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x1"><svg class="x2" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="x3">This is a success Alert with warning colors.</div></div></div><style>:root{--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root,[data-theme="light"]{--mui-palette-warning-main:#ed6c02;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-Alert-warningColor:rgb(102,60,0);--mui-palette-Alert-warningStandardBg:rgb(255,244,229);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main,#ed6c02);color-scheme:light}[data-theme="dark"]{--mui-palette-warning-main:#ffa726;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-Alert-warningColor:rgb(255,226,183);--mui-palette-Alert-warningStandardBg:rgb(25,18,7);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main,#ffa726);--mui-overlays-0:none;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:var(--mui-palette-Alert-warningColor);background-color:var(--mui-palette-Alert-warningStandardBg)}.x1{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x2{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.x3{padding:8px 0;min-width:0;overflow:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiAlert-icon{color:var(--mui-palette-Alert-warningIconColor)}</style>
```

```tsx
<Alert severity="success" color="warning">
  This is a success Alert with warning colors.
</Alert>
```

:::details ColorAlerts.tsx（コードの全体、9行）
```tsx:ColorAlerts.tsx
import Alert from '@mui/material/Alert';

export default function ColorAlerts() {
  return (
    <Alert severity="success" color="warning">
      This is a success Alert with warning colors.
    </Alert>
  );
}
```
:::

### 操作（Actions）

`action` propで、Alertに操作を足します。HTMLのタグ、SVGのアイコン、Material UIのButtonのようなReactコンポーネントなど、どの要素でも、Alertのメッセージのあとに右寄せで入れられます。

`action` propを設定せずに`onClose`コールバックをAlertに渡すと、既定で閉じるアイコン（&#x2715;）を表示します。

デモ「ActionAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#actions)）

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 5.99L19.53 19H4.47L12 5.99M12 2L1 21h22L12 2zm1 14h-2v2h2v-2zm0-6h-2v4h2v-4z"></path></svg></div><div class="x6">This Alert displays the default close icon.</div><div class="x7"><span class="x0" aria-label="Close" title="Close" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"></path></svg></span></div></div><div class="x9" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M20,12A8,8 0 0,1 12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4C12.76,4 13.5,4.11 14.2, 4.31L15.77,2.74C14.61,2.26 13.34,2 12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0, 0 22,12M7.91,10.08L6.5,11.5L11,16L21,6L19.59,4.58L11,13.17L7.91,10.08Z"></path></svg></div><div class="x6">This Alert uses a Button component for its action.</div><div class="x7"><span class="x1" role="button" style="text-align: center;">UNDO</span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root,[data-theme="light"]{--mui-palette-warning-main:#ed6c02;--mui-palette-success-main:#2e7d32;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-Alert-successColor:rgb(30,70,32);--mui-palette-Alert-warningColor:rgb(102,60,0);--mui-palette-Alert-successStandardBg:rgb(237,247,237);--mui-palette-Alert-warningStandardBg:rgb(255,244,229);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#2e7d32);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main,#ed6c02);color-scheme:light}[data-theme="dark"]{--mui-palette-warning-main:#ffa726;--mui-palette-success-main:#66bb6a;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-Alert-successColor:rgb(204,232,205);--mui-palette-Alert-warningColor:rgb(255,226,183);--mui-palette-Alert-successStandardBg:rgb(12,19,13);--mui-palette-Alert-warningStandardBg:rgb(25,18,7);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#66bb6a);--mui-palette-Alert-warningIconColor:var(--mui-palette-warning-main,#ffa726);--mui-overlays-0:none;color-scheme:dark}.x0,.x1{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box}.x0{background-color:transparent;border:0px;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;border-radius:50%;color:inherit;padding:5px;font-size:1.125rem}.x1{margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);background-color:var(--variant-textBg);color:inherit;padding:4px 5px;font-size:0.8125rem}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x7{display:flex}.x2{flex-direction:column;width:100%}.x7{align-items:flex-start;padding:4px 0 0 16px;margin-left:auto;margin-right:-8px}.x3,.x9{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px}.x3{color:var(--mui-palette-Alert-warningColor);background-color:var(--mui-palette-Alert-warningStandardBg)}.x9{color:var(--mui-palette-Alert-successColor);background-color:var(--mui-palette-Alert-successStandardBg)}.x4{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x5,.x8{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor}.x5{font-size:inherit}.x8{font-size:1.25rem}.x6{padding:8px 0;min-width:0;overflow:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x3 .MuiAlert-icon{color:var(--mui-palette-Alert-warningIconColor)}.x9 .MuiAlert-icon{color:var(--mui-palette-Alert-successIconColor)}</style>
```

```tsx
<Alert severity="warning" onClose={() => {}}>
  This Alert displays the default close icon.
</Alert>
<Alert
  severity="success"
  action={
    <Button color="inherit" size="small">
      UNDO
    </Button>
  }
>
  This Alert uses a Button component for its action.
</Alert>
```

:::details ActionAlerts.tsx（コードの全体、23行）
```tsx:ActionAlerts.tsx
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export default function ActionAlerts() {
  return (
    <Stack sx={{ width: '100%' }} spacing={2}>
      <Alert severity="warning" onClose={() => {}}>
        This Alert displays the default close icon.
      </Alert>
      <Alert
        severity="success"
        action={
          <Button color="inherit" size="small">
            UNDO
          </Button>
        }
      >
        This Alert uses a Button component for its action.
      </Alert>
    </Stack>
  );
}
```
:::

### アイコン（Icons）

`icon` propを使うと、Alertのアイコンを上書きできます。[`action`](#%E6%93%8D%E4%BD%9C%EF%BC%88actions%EF%BC%89) propと同じく、`icon`にはHTMLの要素、SVGのアイコン、Reactコンポーネントを渡せます。このpropを`false`にすると、アイコンをまったく表示しません。

ある[`severity`](#%E9%87%8D%E8%A6%81%E5%BA%A6%EF%BC%88severity%EF%BC%89)のアイコンをすべて上書きしたいときは、代わりに`iconMapping` propを使えます。このpropは、アプリのテーマをカスタマイズしてアプリ全体に設定できます。詳しくは[テーマのコンポーネントの既定のprops](https://mui.com/material-ui/customization/theme-components/#theme-default-props)を参照してください。

デモ「IconAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#icons)）

```html-embed
<div class="mui-demo"><div class="x0"><div class="x1" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg></div><div class="x4">This success Alert has a custom icon.</div></div><div class="x1" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="x4">This success Alert has no icon.</div></div><div class="x1" role="alert" style="--Paper-shadow: var(--mui-shadows-0); --Paper-overlay: var(--mui-overlays-0);"><div class="MuiAlert-icon x2"><svg class="x3" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8m4.59-12.42L10 14.17l-2.59-2.58L6 13l4 4 8-8z"></path></svg></div><div class="x4">This success Alert uses `iconMapping` to override the default icon.</div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none}:root,[data-theme="light"]{--mui-palette-success-main:#2e7d32;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-Alert-successColor:rgb(30,70,32);--mui-palette-Alert-successStandardBg:rgb(237,247,237);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#2e7d32);color-scheme:light}[data-theme="dark"]{--mui-palette-success-main:#66bb6a;--mui-palette-text-primary:#fff;--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-Alert-successColor:rgb(204,232,205);--mui-palette-Alert-successStandardBg:rgb(12,19,13);--mui-palette-Alert-successIconColor:var(--mui-palette-success-main,#66bb6a);--mui-overlays-0:none;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;width:100%}.x1{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;background-color:transparent;display:flex;padding:6px 16px;color:var(--mui-palette-Alert-successColor);background-color:var(--mui-palette-Alert-successStandardBg)}.x2{margin-right:12px;padding:7px 0;display:flex;font-size:22px;opacity:0.9}.x3{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:inherit}.x4{padding:8px 0;min-width:0;overflow:auto}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x1 .MuiAlert-icon{color:var(--mui-palette-Alert-successIconColor)}</style>
```

```tsx
<Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
  This success Alert has a custom icon.
</Alert>
<Alert icon={false} severity="success">
  This success Alert has no icon.
</Alert>
<Alert
  iconMapping={{
    success: <CheckCircleOutlineIcon fontSize="inherit" />,
  }}
>
  This success Alert uses `iconMapping` to override the default icon.
</Alert>
```

:::details IconAlerts.tsx（コードの全体、24行）
```tsx:IconAlerts.tsx
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutlined';
import Stack from '@mui/material/Stack';

export default function IconAlerts() {
  return (
    <Stack sx={{ width: '100%' }} spacing={2}>
      <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
        This success Alert has a custom icon.
      </Alert>
      <Alert icon={false} severity="success">
        This success Alert has no icon.
      </Alert>
      <Alert
        iconMapping={{
          success: <CheckCircleOutlineIcon fontSize="inherit" />,
        }}
      >
        This success Alert uses `iconMapping` to override the default icon.
      </Alert>
    </Stack>
  );
}
```
:::
