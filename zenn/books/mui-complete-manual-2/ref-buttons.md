---
title: "部品：Button・Button Group・Floating Action Button・Toggle Button（1/3）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Button](https://mui.com/material-ui/react-button/)
- [Button Group](https://mui.com/material-ui/react-button-group/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# ボタン（Button）

ボタンを使うと、利用者は1回のタップで操作を実行したり、選択をしたりできます。

ボタンは、利用者が実行できる操作を伝えます。ボタンは通常、UIのさまざまな場所に置かれます。たとえば次のような場所です。

- モーダルウィンドウ
- フォーム
- カード
- ツールバー

:::message
【この本の注釈】このページの要点
- Buttonには`text`（既定）・`contained`・`outlined`の3つのバリアントがあります
- 大きさは`size`、色は`color`、読み込み中の状態は`loading`で指定します
- アイコンだけのボタンには`IconButton`を使います
- Button、IconButton、Fabはどれも`ButtonBase`の上に作られています
:::

## 基本のボタン（Basic button）

`Button`には、text（既定）、contained、outlinedの3つのバリアントがあります。

デモ「BasicButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#basic-button)）

![デモ「BasicButtons」の画面](/images/mui-complete-manual/components/buttons/BasicButtons.png =700x)

```tsx
<Button variant="text">Text</Button>
<Button variant="contained">Contained</Button>
<Button variant="outlined">Outlined</Button>
```

:::details BasicButtons.tsx（コードの全体、12行）
```tsx:BasicButtons.tsx
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

export default function BasicButtons() {
  return (
    <Stack spacing={2} direction="row">
      <Button variant="text">Text</Button>
      <Button variant="contained">Contained</Button>
      <Button variant="outlined">Outlined</Button>
    </Stack>
  );
}
```
:::

### テキストボタン（Text button）

[テキストボタン](https://m2.material.io/components/buttons#text-button)は通常、目立たせる必要の少ない操作に使います。ダイアログの中やカードの中に置く操作が、その例です。カードの中では、テキストボタンを使うとカードの内容に重きが置かれたままになります。

デモ「TextButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#text-button)）

![デモ「TextButtons」の画面](/images/mui-complete-manual/components/buttons/TextButtons.png =700x)

```tsx
<Button>Primary</Button>
<Button disabled>Disabled</Button>
<Button href="#text-buttons">Link</Button>
```

:::details TextButtons.tsx（コードの全体、12行）
```tsx:TextButtons.tsx
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export default function TextButtons() {
  return (
    <Stack direction="row" spacing={2}>
      <Button>Primary</Button>
      <Button disabled>Disabled</Button>
      <Button href="#text-buttons">Link</Button>
    </Stack>
  );
}
```
:::

### 塗りつぶしのボタン（Contained button）

[塗りつぶしのボタン](https://m2.material.io/components/buttons#contained-button)は強調の度合いが高いボタンで、エレベーションと塗りつぶしで見分けられます。アプリの中で主となる操作に使います。

デモ「ContainedButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#contained-button)）

![デモ「ContainedButtons」の画面](/images/mui-complete-manual/components/buttons/ContainedButtons.png =700x)

```tsx
<Button variant="contained">Contained</Button>
<Button variant="contained" disabled>
  Disabled
</Button>
<Button variant="contained" href="#contained-buttons">
  Link
</Button>
```

:::details ContainedButtons.tsx（コードの全体、16行）
```tsx:ContainedButtons.tsx
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export default function ContainedButtons() {
  return (
    <Stack direction="row" spacing={2}>
      <Button variant="contained">Contained</Button>
      <Button variant="contained" disabled>
        Disabled
      </Button>
      <Button variant="contained" href="#contained-buttons">
        Link
      </Button>
    </Stack>
  );
}
```
:::

`disableElevation` propを使うと、エレベーションをなくせます。

デモ「DisableElevation」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#contained-button)）

![デモ「DisableElevation」の画面](/images/mui-complete-manual/components/buttons/DisableElevation.png =700x)

```tsx
<Button variant="contained" disableElevation>
  Disable elevation
</Button>
```

:::details DisableElevation.tsx（コードの全体、9行）
```tsx:DisableElevation.tsx
import Button from '@mui/material/Button';

export default function DisableElevation() {
  return (
    <Button variant="contained" disableElevation>
      Disable elevation
    </Button>
  );
}
```
:::

### 枠線のボタン（Outlined button）

[枠線のボタン](https://m2.material.io/components/buttons#outlined-button)は、強調の度合いが中くらいのボタンです。重要ではあるものの、アプリの主となる操作ではないものに使います。

枠線のボタンは、塗りつぶしのボタンより強調を弱めたいときや、テキストボタンより強調を強めたいときの代わりにも使えます。

デモ「OutlinedButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#outlined-button)）

![デモ「OutlinedButtons」の画面](/images/mui-complete-manual/components/buttons/OutlinedButtons.png =700x)

```tsx
<Button variant="outlined">Primary</Button>
<Button variant="outlined" disabled>
  Disabled
</Button>
<Button variant="outlined" href="#outlined-buttons">
  Link
</Button>
```

:::details OutlinedButtons.tsx（コードの全体、16行）
```tsx:OutlinedButtons.tsx
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';

export default function OutlinedButtons() {
  return (
    <Stack direction="row" spacing={2}>
      <Button variant="outlined">Primary</Button>
      <Button variant="outlined" disabled>
        Disabled
      </Button>
      <Button variant="outlined" href="#outlined-buttons">
        Link
      </Button>
    </Stack>
  );
}
```
:::

## クリックを扱う（Handling clicks）

すべてのコンポーネントは`onClick`ハンドラーを受け取り、ルートのDOM要素に設定します。

```jsx
<Button
  onClick={() => {
    alert('clicked');
  }}
>
  Click me
</Button>
```

なお、このドキュメントでは、コンポーネントのAPIの節でネイティブのprops（数が多いため）に触れることを[避けています](https://mui.com/material-ui/guides/api/#native-properties)。

## 色（Color）

デモ「ColorButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#color)）

![デモ「ColorButtons」の画面](/images/mui-complete-manual/components/buttons/ColorButtons.png =700x)

```tsx
<Button color="secondary">Secondary</Button>
<Button variant="contained" color="success">
  Success
</Button>
<Button variant="outlined" color="error">
  Error
</Button>
```

:::details ColorButtons.tsx（コードの全体、16行）
```tsx:ColorButtons.tsx
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';

export default function ColorButtons() {
  return (
    <Stack direction="row" spacing={2}>
      <Button color="secondary">Secondary</Button>
      <Button variant="contained" color="success">
        Success
      </Button>
      <Button variant="outlined" color="error">
        Error
      </Button>
    </Stack>
  );
}
```
:::

既定のボタンの色を使うほかに、独自の色を足したり、要らない色を無効にしたりできます。詳しくは[新しい色を足す](https://mui.com/material-ui/customization/palette/#custom-colors)例を見てください。

## 大きさ（Sizes）

ボタンを大きくしたり小さくしたりするには、`size` propを使います。

デモ「ButtonSizes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#sizes)）

![デモ「ButtonSizes」の画面](/images/mui-complete-manual/components/buttons/ButtonSizes.png =700x)

```tsx:ButtonSizes.tsx
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';

export default function ButtonSizes() {
  return (
    <Box sx={{ '& button': { m: 1 } }}>
      <div>
        <Button size="small">Small</Button>
        <Button size="medium">Medium</Button>
        <Button size="large">Large</Button>
      </div>
      <div>
        <Button variant="outlined" size="small">
          Small
        </Button>
        <Button variant="outlined" size="medium">
          Medium
        </Button>
        <Button variant="outlined" size="large">
          Large
        </Button>
      </div>
      <div>
        <Button variant="contained" size="small">
          Small
        </Button>
        <Button variant="contained" size="medium">
          Medium
        </Button>
        <Button variant="contained" size="large">
          Large
        </Button>
      </div>
    </Box>
  );
}
```

## アイコンとラベルのあるボタン（Buttons with icons and label）

人は文字だけよりもロゴのほうを見分けやすいため、アプリのUXを良くする目的で、ボタンにアイコンを付けたい場合があります。たとえば削除のボタンには、ごみ箱のアイコンを付けられます。

デモ「IconLabelButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#buttons-with-icons-and-label)）

![デモ「IconLabelButtons」の画面](/images/mui-complete-manual/components/buttons/IconLabelButtons.png =700x)

```tsx
<Button variant="outlined" startIcon={<DeleteIcon />}>
  Delete
</Button>
<Button variant="contained" endIcon={<SendIcon />}>
  Send
</Button>
```

:::details IconLabelButtons.tsx（コードの全体、17行）
```tsx:IconLabelButtons.tsx
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import Stack from '@mui/material/Stack';

export default function IconLabelButtons() {
  return (
    <Stack direction="row" spacing={2}>
      <Button variant="outlined" startIcon={<DeleteIcon />}>
        Delete
      </Button>
      <Button variant="contained" endIcon={<SendIcon />}>
        Send
      </Button>
    </Stack>
  );
}
```
:::

## アイコンボタン（Icon button）

アイコンボタンは、アプリバーやツールバーでよく使われます。

アイコンは、1つの選択を選んだり外したりするトグルボタンにも適しています。たとえば、項目に星を付けたり外したりする場合です。

デモ「IconButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#icon-button)）

![デモ「IconButtons」の画面](/images/mui-complete-manual/components/buttons/IconButtons.png =700x)

```tsx
<IconButton aria-label="delete">
  <DeleteIcon />
</IconButton>
<IconButton aria-label="delete" disabled color="primary">
  <DeleteIcon />
</IconButton>
<IconButton color="secondary" aria-label="add an alarm">
  <AlarmIcon />
</IconButton>
<IconButton color="primary" aria-label="add to shopping cart">
  <AddShoppingCartIcon />
</IconButton>
```

:::details IconButtons.tsx（コードの全体、24行）
```tsx:IconButtons.tsx
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import DeleteIcon from '@mui/icons-material/Delete';
import AlarmIcon from '@mui/icons-material/Alarm';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';

export default function IconButtons() {
  return (
    <Stack direction="row" spacing={1}>
      <IconButton aria-label="delete">
        <DeleteIcon />
      </IconButton>
      <IconButton aria-label="delete" disabled color="primary">
        <DeleteIcon />
      </IconButton>
      <IconButton color="secondary" aria-label="add an alarm">
        <AlarmIcon />
      </IconButton>
      <IconButton color="primary" aria-label="add to shopping cart">
        <AddShoppingCartIcon />
      </IconButton>
    </Stack>
  );
}
```
:::

### 大きさ（Sizes）

アイコンボタンを大きくしたり小さくしたりするには、`size` propを使います。

デモ「IconButtonSizes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#sizes-2)）

![デモ「IconButtonSizes」の画面](/images/mui-complete-manual/components/buttons/IconButtonSizes.png =700x)

```tsx
<IconButton aria-label="delete" size="small">
  <DeleteIcon fontSize="inherit" />
</IconButton>
<IconButton aria-label="delete" size="small">
  <DeleteIcon fontSize="small" />
</IconButton>
<IconButton aria-label="delete" size="large">
  <DeleteIcon />
</IconButton>
<IconButton aria-label="delete" size="large">
  <DeleteIcon fontSize="inherit" />
</IconButton>
```

:::details IconButtonSizes.tsx（コードの全体、22行）
```tsx:IconButtonSizes.tsx
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';

export default function IconButtonSizes() {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
      <IconButton aria-label="delete" size="small">
        <DeleteIcon fontSize="inherit" />
      </IconButton>
      <IconButton aria-label="delete" size="small">
        <DeleteIcon fontSize="small" />
      </IconButton>
      <IconButton aria-label="delete" size="large">
        <DeleteIcon />
      </IconButton>
      <IconButton aria-label="delete" size="large">
        <DeleteIcon fontSize="inherit" />
      </IconButton>
    </Stack>
  );
}
```
:::

### 色（Colors）

コンポーネントにテーマのカラーパレットを当てるには、`color` propを使います。

デモ「IconButtonColors」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#colors)）

![デモ「IconButtonColors」の画面](/images/mui-complete-manual/components/buttons/IconButtonColors.png =700x)

```tsx
<IconButton aria-label="fingerprint" color="secondary">
  <Fingerprint />
</IconButton>
<IconButton aria-label="fingerprint" color="success">
  <Fingerprint />
</IconButton>
```

:::details IconButtonColors.tsx（コードの全体、16行）
```tsx:IconButtonColors.tsx
import Stack from '@mui/material/Stack';
import IconButton from '@mui/material/IconButton';
import Fingerprint from '@mui/icons-material/Fingerprint';

export default function IconButtonColors() {
  return (
    <Stack direction="row" spacing={1}>
      <IconButton aria-label="fingerprint" color="secondary">
        <Fingerprint />
      </IconButton>
      <IconButton aria-label="fingerprint" color="success">
        <Fingerprint />
      </IconButton>
    </Stack>
  );
}
```
:::

### 読み込み中（Loading）

バージョン6.4.0から、`loading` propを使うと、アイコンボタンを読み込み中の状態にし、操作できないようにできます。

デモ「LoadingIconButton」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#loading)）

![デモ「LoadingIconButton」の画面](/images/mui-complete-manual/components/buttons/LoadingIconButton.png =700x)

```tsx
<Tooltip title="Click to see loading">
  <IconButton onClick={() => setLoading(true)} loading={loading}>
    <ShoppingCartIcon />
  </IconButton>
</Tooltip>
```

:::details LoadingIconButton.tsx（コードの全体、21行）
```tsx:LoadingIconButton.tsx
import * as React from 'react';
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

export default function LoadingIconButton() {
  const [loading, setLoading] = React.useState(false);
  React.useEffect(() => {
    const timeout = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timeout);
  });
  return (
    <Tooltip title="Click to see loading">
      <IconButton onClick={() => setLoading(true)} loading={loading}>
        <ShoppingCartIcon />
      </IconButton>
    </Tooltip>
  );
}
```
:::

### バッジ（Badge）

[`Badge`](https://mui.com/material-ui/react-badge/)コンポーネントを使うと、`IconButton`にバッジを付けられます。

デモ「IconButtonWithBadge」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#badge)）

![デモ「IconButtonWithBadge」の画面](/images/mui-complete-manual/components/buttons/IconButtonWithBadge.png =700x)

```tsx
<IconButton aria-label="view cart with 2 items">
  <ShoppingCartIcon fontSize="small" />
  <CartBadge badgeContent={2} color="primary" overlap="circular" />
</IconButton>
```

:::details IconButtonWithBadge.tsx（コードの全体、20行）
```tsx:IconButtonWithBadge.tsx
import { styled } from '@mui/material/styles';
import IconButton from '@mui/material/IconButton';
import Badge, { badgeClasses } from '@mui/material/Badge';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCartOutlined';

const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -12px;
    right: -6px;
  }
`;

export default function IconButtonWithBadge() {
  return (
    <IconButton aria-label="view cart with 2 items">
      <ShoppingCartIcon fontSize="small" />
      <CartBadge badgeContent={2} color="primary" overlap="circular" />
    </IconButton>
  );
}
```
:::

## ファイルのアップロード（File upload）

ファイルをアップロードするボタンを作るには、`component="label"`でボタンをlabelにし、見た目では隠した`file`型のinputを作ります。

デモ「InputFileUpload」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#file-upload)）

![デモ「InputFileUpload」の画面](/images/mui-complete-manual/components/buttons/InputFileUpload.png =700x)

```tsx
<Button
  component="label"
  role={undefined}
  variant="contained"
  tabIndex={-1}
  startIcon={<CloudUploadIcon />}
>
  Upload files
  <VisuallyHiddenInput
    type="file"
    onChange={(event) => console.log(event.target.files)}
    multiple
  />
</Button>
```

:::details InputFileUpload.tsx（コードの全体、33行）
```tsx:InputFileUpload.tsx
import { styled } from '@mui/material/styles';
import Button from '@mui/material/Button';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

const VisuallyHiddenInput = styled('input')({
  clipPath: 'inset(50%)',
  height: 1,
  overflow: 'hidden',
  position: 'absolute',
  bottom: 0,
  left: 0,
  whiteSpace: 'nowrap',
  width: 1,
});

export default function InputFileUpload() {
  return (
    <Button
      component="label"
      role={undefined}
      variant="contained"
      tabIndex={-1}
      startIcon={<CloudUploadIcon />}
    >
      Upload files
      <VisuallyHiddenInput
        type="file"
        onChange={(event) => console.log(event.target.files)}
        multiple
      />
    </Button>
  );
}
```
:::

## 読み込み中（Loading）

バージョン6.4.0から、`loading` propを使うと、ボタンを読み込み中の状態にし、操作できないようにできます。

デモ「LoadingButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#loading-2)）

![デモ「LoadingButtons」の画面](/images/mui-complete-manual/components/buttons/LoadingButtons.png =700x)

:::details LoadingButtons.tsx（コード、60行）
```tsx:LoadingButtons.tsx
import Button from '@mui/material/Button';
import SaveIcon from '@mui/icons-material/Save';
import Stack from '@mui/material/Stack';

export default function LoadingButtons() {
  return (
    <Stack spacing={2}>
      <Stack direction="row" spacing={2}>
        <Button loading variant="outlined">
          Submit
        </Button>
        <Button loading loadingIndicator="Loading…" variant="outlined">
          Fetch data
        </Button>
        <Button
          loading
          loadingPosition="start"
          startIcon={<SaveIcon />}
          variant="outlined"
        >
          Save
        </Button>
      </Stack>
      <Button
        fullWidth
        loading
        loadingPosition="start"
        startIcon={<SaveIcon />}
        variant="outlined"
      >
        Full width
      </Button>
      <Button
        fullWidth
        loading
        loadingPosition="end"
        endIcon={<SaveIcon />}
        variant="outlined"
      >
        Full width
      </Button>
      <Stack direction="row" spacing={2}>
        <Button loading variant="outlined" loadingPosition="start">
          Submit
        </Button>
        <Button loading variant="outlined" loadingPosition="end">
          Submit
        </Button>
        <Button
          loading
          variant="outlined"
          loadingPosition="end"
          startIcon={<SaveIcon />}
        >
          Save
        </Button>
      </Stack>
    </Stack>
  );
}
```
:::

読み込み中のスイッチを切り替えると、状態の間のトランジションを見られます。

デモ「LoadingButtonsTransition」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#loading-2)）

![デモ「LoadingButtonsTransition」の画面](/images/mui-complete-manual/components/buttons/LoadingButtonsTransition.png =700x)

:::details LoadingButtonsTransition.tsx（コード、104行）
```tsx:LoadingButtonsTransition.tsx
import * as React from 'react';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import SaveIcon from '@mui/icons-material/Save';
import SendIcon from '@mui/icons-material/Send';

export default function LoadingButtonsTransition() {
  const [loading, setLoading] = React.useState(true);
  function handleClick() {
    setLoading(true);
  }

  return (
    <div>
      <FormControlLabel
        sx={{ display: 'block' }}
        control={
          <Switch
            checked={loading}
            onChange={() => setLoading(!loading)}
            name="loading"
            color="primary"
          />
        }
        label="Loading"
      />
      <Box sx={{ '& > button': { m: 1 } }}>
        <Button
          size="small"
          onClick={handleClick}
          loading={loading}
          variant="outlined"
          disabled
        >
          Disabled
        </Button>
        <Button
          size="small"
          onClick={handleClick}
          loading={loading}
          loadingIndicator="Loading…"
          variant="outlined"
        >
          Fetch data
        </Button>
        <Button
          size="small"
          onClick={handleClick}
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          Send
        </Button>
        <Button
          size="small"
          color="secondary"
          onClick={handleClick}
          loading={loading}
          loadingPosition="start"
          startIcon={<SaveIcon />}
          variant="contained"
        >
          Save
        </Button>
      </Box>
      <Box sx={{ '& > button': { m: 1 } }}>
        <Button onClick={handleClick} loading={loading} variant="outlined" disabled>
          Disabled
        </Button>
        <Button
          onClick={handleClick}
          loading={loading}
          loadingIndicator="Loading…"
          variant="outlined"
        >
          Fetch data
        </Button>
        <Button
          onClick={handleClick}
          endIcon={<SendIcon />}
          loading={loading}
          loadingPosition="end"
          variant="contained"
        >
          Send
        </Button>
        <Button
          color="secondary"
          onClick={handleClick}
          loading={loading}
          loadingPosition="start"
          startIcon={<SaveIcon />}
          variant="contained"
        >
          Save
        </Button>
      </Box>
    </div>
  );
}
```
:::

:::message alert
`loading` propに`boolean`を設定すると、[Google翻訳によるクラッシュ](https://github.com/mui/material-ui/issues/27853)を防ぐため、読み込み中の表示のラッパーが常にDOMに置かれます。

`loading`の値は、常に`null`か`boolean`にしてください。次の書き方はGoogle翻訳によるクラッシュを起こすことがあるため、勧めません。

```jsx
<Button {...(isFetching && { loading: true })}> // ❌ Don't do this
```

:::

## ネイティブでないボタンをレンダーする（Rendering non-native buttons）

`<div>`のような操作できない要素をレンダーするReactコンポーネントを[`component`](https://mui.com/material-ui/guides/composition/#passing-other-react-components) propに渡すとき、`nativeButton` propを使うと、ボタンをキーボードで操作できるままにできます。

```jsx
const CustomButton = React.forwardRef(function CustomButton(props, ref) {
  return <div ref={ref} {...props} />;
})

<Button component={CustomButton} nativeButton={false}>
  OK
</Button>
```

:::message
【この本の注釈】補足：`nativeButton`は、`component`や`slots`に渡したReactコンポーネントがネイティブの`<button>`要素をレンダーするかどうかを、MUIに伝えるpropです。`component`に文字列のタグ名を渡したときは、それが`'button'`かどうかでMUIが判断します（根拠：MUI v9.6.0のButtonBaseの型と実装）。
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を見てください。

デモ「CustomizedButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#customization)）

![デモ「CustomizedButtons」の画面](/images/mui-complete-manual/components/buttons/CustomizedButtons.png =700x)

```tsx
<ColorButton variant="contained">Custom CSS</ColorButton>
<BootstrapButton variant="contained" disableRipple>
  Bootstrap
</BootstrapButton>
```

:::details CustomizedButtons.tsx（コードの全体、60行）
```tsx:CustomizedButtons.tsx
import { styled } from '@mui/material/styles';
import type { ButtonProps } from '@mui/material/Button';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { purple } from '@mui/material/colors';

const BootstrapButton = styled(Button)({
  boxShadow: 'none',
  textTransform: 'none',
  fontSize: 16,
  padding: '6px 12px',
  border: '1px solid',
  lineHeight: 1.5,
  backgroundColor: '#0063cc',
  borderColor: '#0063cc',
  fontFamily: [
    '-apple-system',
    'BlinkMacSystemFont',
    '"Segoe UI"',
    'Roboto',
    '"Helvetica Neue"',
    'Arial',
    'sans-serif',
    '"Apple Color Emoji"',
    '"Segoe UI Emoji"',
    '"Segoe UI Symbol"',
  ].join(','),
  '&:hover': {
    backgroundColor: '#0069d9',
    borderColor: '#0062cc',
    boxShadow: 'none',
  },
  '&:active': {
    boxShadow: 'none',
    backgroundColor: '#0062cc',
    borderColor: '#005cbf',
  },
  '&:focus': {
    boxShadow: '0 0 0 0.2rem rgba(0,123,255,.5)',
  },
});

const ColorButton = styled(Button)<ButtonProps>(({ theme }) => ({
  color: theme.palette.getContrastText(purple[500]),
  backgroundColor: purple[500],
  '&:hover': {
    backgroundColor: purple[700],
  },
}));

export default function CustomizedButtons() {
  return (
    <Stack spacing={2} direction="row">
      <ColorButton variant="contained">Custom CSS</ColorButton>
      <BootstrapButton variant="contained" disableRipple>
        Bootstrap
      </BootstrapButton>
    </Stack>
  );
}
```
:::

着想を得たい場合は、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/button)を見てください。

## 複雑なボタン（Complex button）

テキストボタン、塗りつぶしのボタン、フローティングアクションボタン、アイコンボタンは、どれも同じコンポーネントである`ButtonBase`の上に作られています。この低いレベルのコンポーネントを使うと、独自の操作を作れます。

デモ「ButtonBaseDemo」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button/#complex-button)）

![デモ「ButtonBaseDemo」の画面](/images/mui-complete-manual/components/buttons/ButtonBaseDemo.png =700x)

:::details ButtonBaseDemo.tsx（コード、125行）
```tsx:ButtonBaseDemo.tsx
import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';

const images = [
  {
    url: '/static/images/buttons/breakfast.jpg',
    title: 'Breakfast',
    width: '40%',
  },
  {
    url: '/static/images/buttons/burgers.jpg',
    title: 'Burgers',
    width: '30%',
  },
  {
    url: '/static/images/buttons/camera.jpg',
    title: 'Camera',
    width: '30%',
  },
];

const ImageButton = styled(ButtonBase)(({ theme }) => ({
  position: 'relative',
  height: 200,
  [theme.breakpoints.down('sm')]: {
    width: '100% !important', // Overrides inline-style
    height: 100,
  },
  '&:hover, &.Mui-focusVisible': {
    zIndex: 1,
    '& .MuiImageBackdrop-root': {
      opacity: 0.15,
    },
    '& .MuiImageMarked-root': {
      opacity: 0,
    },
    '& .MuiTypography-root': {
      border: '4px solid currentColor',
    },
  },
}));

const ImageSrc = styled('span')({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundSize: 'cover',
  backgroundPosition: 'center 40%',
});

const Image = styled('span')(({ theme }) => ({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: theme.palette.common.white,
}));

const ImageBackdrop = styled('span')(({ theme }) => ({
  position: 'absolute',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
  backgroundColor: theme.palette.common.black,
  opacity: 0.4,
  transition: theme.transitions.create('opacity'),
}));

const ImageMarked = styled('span')(({ theme }) => ({
  height: 3,
  width: 18,
  backgroundColor: theme.palette.common.white,
  position: 'absolute',
  bottom: -2,
  left: 'calc(50% - 9px)',
  transition: theme.transitions.create('opacity'),
}));

export default function ButtonBaseDemo() {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', minWidth: 300, width: '100%' }}>
      {images.map((image) => (
        <ImageButton
          focusRipple
          key={image.title}
          style={{
            width: image.width,
          }}
        >
          <ImageSrc style={{ backgroundImage: `url(${image.url})` }} />
          <ImageBackdrop className="MuiImageBackdrop-root" />
          <Image>
            <Typography
              component="span"
              variant="subtitle1"
              sx={[
                {
                  color: 'inherit',
                },
                (theme) => ({
                  position: 'relative',
                  p: 4,
                  pt: 2,
                  pb: `calc(${theme.spacing(1)} + 6px)`,
                }),
              ]}
            >
              {image.title}
              <ImageMarked className="MuiImageMarked-root" />
            </Typography>
          </Image>
        </ImageButton>
      ))}
    </Box>
  );
}
```
:::

## 他社製のルーティングライブラリ（Third-party routing library）

よくある使い方の1つに、サーバーとのHTTPのやり取りをせず、クライアントの中だけでページを移ることがあります。`ButtonBase`コンポーネントは、この使い方のために`component` propを持っています。[詳しいガイド](https://mui.com/material-ui/integrations/routing/#button)もあります。

## 制約（Limitations）

### カーソルのnot-allowed（Cursor not-allowed）

ButtonBaseコンポーネントは、無効のボタンに`pointer-events: none;`を設定します。このため、無効を示すカーソルが表示されません。

`not-allowed`を使いたい場合は、2つの方法があります。

1. 「CSSだけ」。`<button>`要素の無効の状態で、pointer-eventsのスタイルを外します。

```css
.MuiButtonBase-root:disabled {
  cursor: not-allowed;
  pointer-events: auto;
}
```

ただし、次の点に注意してください。

- [無効の要素にツールチップ](https://mui.com/material-ui/react-tooltip/#disabled-elements)を表示する必要があるときは、`pointer-events: none;`を戻してください。
- ボタン以外の要素、たとえばリンクの`<a>`要素をレンダーする場合は、カーソルが変わりません。

2. 「DOMを変える」。ボタンを包みます。

```jsx
<span style={{ cursor: 'not-allowed' }}>
  <Button component={Link} disabled>
    disabled
  </Button>
</span>
```

この方法には、どんな要素でも使えるという利点があります。たとえば、リンクの`<a>`要素にも使えます。

# ボタングループ（Button Group）

ButtonGroupコンポーネントを使うと、関連するボタンをまとめられます。

:::message
【この本の注釈】このページの要点
- ボタンを`ButtonGroup`で包むとまとまります。ボタンは直接の子にします
- `variant`・`size`・`color`・`orientation`で見た目と向きを変えます
- ドロップダウンと組み合わせて、分割ボタンを作れます
- `disableElevation`でエレベーションを無くし、`Button`の`loading`で読み込み中にできます
:::

## 基本のボタングループ（Basic button group）

ボタンは、`ButtonGroup`コンポーネントで包むとまとめられます。ボタンは直接の子である必要があります。

デモ「BasicButtonGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#basic-button-group)）

![デモ「BasicButtonGroup」の画面](/images/mui-complete-manual/components/button-group/BasicButtonGroup.png =700x)

```tsx
<ButtonGroup variant="contained" aria-label="Basic button group">
  <Button>One</Button>
  <Button>Two</Button>
  <Button>Three</Button>
</ButtonGroup>
```

:::details BasicButtonGroup.tsx（コードの全体、12行）
```tsx:BasicButtonGroup.tsx
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';

export default function BasicButtonGroup() {
  return (
    <ButtonGroup variant="contained" aria-label="Basic button group">
      <Button>One</Button>
      <Button>Two</Button>
      <Button>Three</Button>
    </ButtonGroup>
  );
}
```
:::

## ボタンのバリアント（Button variants）

標準のボタンのバリアントにすべて対応しています。

デモ「VariantButtonGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#button-variants)）

![デモ「VariantButtonGroup」の画面](/images/mui-complete-manual/components/button-group/VariantButtonGroup.png =700x)

```tsx
<ButtonGroup variant="outlined" aria-label="Basic button group">
  <Button>One</Button>
  <Button>Two</Button>
  <Button>Three</Button>
</ButtonGroup>
<ButtonGroup variant="text" aria-label="Basic button group">
  <Button>One</Button>
  <Button>Two</Button>
  <Button>Three</Button>
</ButtonGroup>
```

:::details VariantButtonGroup.tsx（コードの全体、29行）
```tsx:VariantButtonGroup.tsx
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Box from '@mui/material/Box';

export default function VariantButtonGroup() {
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
      <ButtonGroup variant="outlined" aria-label="Basic button group">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
      <ButtonGroup variant="text" aria-label="Basic button group">
        <Button>One</Button>
        <Button>Two</Button>
        <Button>Three</Button>
      </ButtonGroup>
    </Box>
  );
}
```
:::

## サイズと色（Sizes and colors）

`size`と`color`のpropsを使うと、ボタングループの見た目を制御できます。

デモ「GroupSizesColors」（[公式サイトで動きを見る](https://mui.com/material-ui/react-button-group/#sizes-and-colors)）

![デモ「GroupSizesColors」の画面](/images/mui-complete-manual/components/button-group/GroupSizesColors.png =700x)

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

![デモ「GroupOrientation」の画面](/images/mui-complete-manual/components/button-group/GroupOrientation.png =700x)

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

![デモ「SplitButton」の画面](/images/mui-complete-manual/components/button-group/SplitButton.png =700x)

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

![デモ「DisableElevation」の画面](/images/mui-complete-manual/components/button-group/DisableElevation.png =700x)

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

![デモ「LoadingButtonGroup」の画面](/images/mui-complete-manual/components/button-group/LoadingButtonGroup.png =700x)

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
