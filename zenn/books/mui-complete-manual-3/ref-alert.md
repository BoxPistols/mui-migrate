---
title: "部品：Alert・Snackbar（1/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Alert](https://mui.com/material-ui/react-alert/)
- [Snackbar](https://mui.com/material-ui/react-snackbar/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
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

![デモ「SimpleAlert」の画面](/images/mui-complete-manual/components/alert/SimpleAlert.png =700x)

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

![デモ「BasicAlerts」の画面](/images/mui-complete-manual/components/alert/BasicAlerts.png =700x)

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

![デモ「FilledAlerts」の画面](/images/mui-complete-manual/components/alert/FilledAlerts.png =700x)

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

![デモ「OutlinedAlerts」の画面](/images/mui-complete-manual/components/alert/OutlinedAlerts.png =700x)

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
枠線のAlertを[Snackbar](#%E3%82%B9%E3%83%8A%E3%83%83%E3%82%AF%E3%83%90%E3%83%BC%EF%BC%88snackbar%EF%BC%89)コンポーネントと一緒に使うと、既定では背景の内容がAlertの下から透けて見えます。これを防ぐには、Alertコンポーネントの[`sx` prop](https://mui.com/material-ui/customization/how-to-customize/#the-sx-prop)に`bgcolor: 'background.paper'`を足します。

```jsx
<Alert sx={{ bgcolor: 'background.paper' }} />
```

この2つのコンポーネントを一緒に使う例は、[Snackbarのカスタマイズ](#%E3%82%AB%E3%82%B9%E3%82%BF%E3%83%9E%E3%82%A4%E3%82%BA%EF%BC%88customization%EF%BC%89-1)のドキュメントを参照してください。
:::

### 色（Color）

`color` propを使うと、指定した[`severity`](#%E9%87%8D%E8%A6%81%E5%BA%A6%EF%BC%88severity%EF%BC%89)の既定の色を上書きできます。たとえば、`success`のAlertに`warning`の色を当てられます。

デモ「ColorAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#color)）

![デモ「ColorAlerts」の画面](/images/mui-complete-manual/components/alert/ColorAlerts.png =700x)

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

![デモ「ActionAlerts」の画面](/images/mui-complete-manual/components/alert/ActionAlerts.png =700x)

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

![デモ「IconAlerts」の画面](/images/mui-complete-manual/components/alert/IconAlerts.png =700x)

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

## カスタマイズ（Customization）

### タイトル（Titles）

Alertにタイトルを足すには、AlertTitleコンポーネントをインポートします。

```jsx
import AlertTitle from '@mui/material/AlertTitle';
```

次のように、このコンポーネントをAlertの中のメッセージの上に入れると、整ったスタイルで正しく揃ったタイトルになります。

デモ「DescriptionAlerts」（[公式サイトで動きを見る](https://mui.com/material-ui/react-alert/#titles)）

![デモ「DescriptionAlerts」の画面](/images/mui-complete-manual/components/alert/DescriptionAlerts.png =700x)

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

![デモ「TransitionAlerts」の画面](/images/mui-complete-manual/components/alert/TransitionAlerts.png =700x)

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

Alertコンポーネントは、ルートの[Paper](https://mui.com/material-ui/react-paper/)コンポーネント（`<div>`としてレンダーされます）でできていて、その中にアイコン、メッセージ、任意の[操作](#%E6%93%8D%E4%BD%9C%EF%BC%88actions%EF%BC%89)を入れます。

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

![デモ「SimpleSnackbar」の画面](/images/mui-complete-manual/components/snackbars/SimpleSnackbar.png =700x)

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

Snackbarは位置が固定され、z-indexが高いので、文書の流れから外れて表示されます。この点が[Alert](#%E3%82%A2%E3%83%A9%E3%83%BC%E3%83%88%EF%BC%88alert%EF%BC%89)と違います。Alertは通常、文書の流れの一部です。ただし、[Snackbarの子として使う](#alert%E3%81%A8%E7%B5%84%E3%81%BF%E5%90%88%E3%82%8F%E3%81%9B%E3%82%8B%EF%BC%88use-with-alerts%EF%BC%89)場合は除きます。

Snackbarは[Dialog](https://mui.com/material-ui/react-dialog/)とも違います。Snackbarは、重大な情報を伝えたり、利用者がアプリのほかの部分を操作するのを妨げたりするためのものではありません。一方、Dialogは、閉じるのに利用者の入力が要ります。

## 基本（Basics）

### インポート（Import）

```jsx
import Snackbar from '@mui/material/Snackbar';
```

### 位置（Position）

画面の中でのSnackbarの位置は、`anchorOrigin`のpropで決めます。

デモ「PositionedSnackbar」（[公式サイトで動きを見る](https://mui.com/material-ui/react-snackbar/#position)）

![デモ「PositionedSnackbar」の画面](/images/mui-complete-manual/components/snackbars/PositionedSnackbar.png =700x)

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

![デモ「LongTextSnackbar」の画面](/images/mui-complete-manual/components/snackbars/LongTextSnackbar.png =700x)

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

![デモ「AutohideSnackbar」の画面](/images/mui-complete-manual/components/snackbars/AutohideSnackbar.png =700x)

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

![デモ「TransitionsSnackbar」の画面](/images/mui-complete-manual/components/snackbars/TransitionsSnackbar.png =700x)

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

![デモ「CustomizedSnackbars」の画面](/images/mui-complete-manual/components/snackbars/CustomizedSnackbars.png =700x)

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

![デモ「FabIntegrationSnackbar」の画面](/images/mui-complete-manual/components/snackbars/FabIntegrationSnackbar.png =700x)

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

![デモ「DialogSnackbar」の画面](/images/mui-complete-manual/components/snackbars/DialogSnackbar.png =700x)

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

![デモ「ConsecutiveSnackbars」の画面](/images/mui-complete-manual/components/snackbars/ConsecutiveSnackbars.png =700x)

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

![デモ「IntegrationNotistack」の画面](/images/mui-complete-manual/components/snackbars/IntegrationNotistack.png =700x)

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
notistackを使うと、Snackbarを[`Escape`を押して閉じる](#%E3%82%A2%E3%82%AF%E3%82%BB%E3%82%B7%E3%83%93%E3%83%AA%E3%83%86%E3%82%A3%EF%BC%88accessibility%EF%BC%89-1)ことができなくなる点に注意してください。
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
