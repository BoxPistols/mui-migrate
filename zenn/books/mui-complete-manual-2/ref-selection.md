---
title: "部品：Checkbox・Radio Group・Switch（1/2）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので2章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Checkbox](https://mui.com/material-ui/react-checkbox/)
- [Radio Group](https://mui.com/material-ui/react-radio-button/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# チェックボックス（Checkbox）

チェックボックスを使うと、利用者は組の中から1つ以上の項目を選べます。

チェックボックスは、選択肢をオンにしたりオフにしたりするのに使えます。

複数の選択肢をリストで表示する場合は、オン・オフのスイッチの代わりにチェックボックスを使うと、場所を節約できます。選択肢が1つだけの場合は、チェックボックスを避け、オン・オフのスイッチを使ってください。

:::message
【この本の注釈】このページの要点
- ラベルは`FormControlLabel`で付け、複数のチェックボックスは`FormGroup`でまとめます
- 制御された使い方では、`checked`と`onChange`を渡します
- 見た目だけの第3の状態として、未確定（indeterminate）を表示できます
- ラベルを使えないときは、`slotProps.input`で`aria-label`などをinput要素に付けます
:::

## 基本のチェックボックス（Basic checkboxes）

デモ「Checkboxes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#basic-checkboxes)）

![デモ「Checkboxes」の画面](/images/mui-complete-manual/components/checkboxes/Checkboxes.png =700x)

```tsx
<Checkbox {...label} defaultChecked />
<Checkbox {...label} />
<Checkbox {...label} disabled />
<Checkbox {...label} disabled checked />
```

:::details Checkboxes.tsx（コードの全体、14行）
```tsx:Checkboxes.tsx
import Checkbox from '@mui/material/Checkbox';

const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

export default function Checkboxes() {
  return (
    <div>
      <Checkbox {...label} defaultChecked />
      <Checkbox {...label} />
      <Checkbox {...label} disabled />
      <Checkbox {...label} disabled checked />
    </div>
  );
}
```
:::

## ラベル（Label）

`FormControlLabel`コンポーネントを使うと、`Checkbox`にラベルを付けられます。

デモ「CheckboxLabels」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#label)）

![デモ「CheckboxLabels」の画面](/images/mui-complete-manual/components/checkboxes/CheckboxLabels.png =700x)

```tsx
<FormGroup>
  <FormControlLabel control={<Checkbox defaultChecked />} label="Label" />
  <FormControlLabel required control={<Checkbox />} label="Required" />
  <FormControlLabel disabled control={<Checkbox />} label="Disabled" />
</FormGroup>
```

:::details CheckboxLabels.tsx（コードの全体、13行）
```tsx:CheckboxLabels.tsx
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

export default function CheckboxLabels() {
  return (
    <FormGroup>
      <FormControlLabel control={<Checkbox defaultChecked />} label="Label" />
      <FormControlLabel required control={<Checkbox />} label="Required" />
      <FormControlLabel disabled control={<Checkbox />} label="Disabled" />
    </FormGroup>
  );
}
```
:::

## 大きさ（Size）

チェックボックスの大きさを変えるには、`size` propを使うか、SVGのアイコンのフォントの大きさをカスタマイズします。

デモ「SizeCheckboxes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#size)）

![デモ「SizeCheckboxes」の画面](/images/mui-complete-manual/components/checkboxes/SizeCheckboxes.png =700x)

```tsx
<Checkbox {...label} defaultChecked size="small" />
<Checkbox {...label} defaultChecked />
<Checkbox
  {...label}
  defaultChecked
  sx={{ '& .MuiSvgIcon-root': { fontSize: 28 } }}
/>
```

:::details SizeCheckboxes.tsx（コードの全体、17行）
```tsx:SizeCheckboxes.tsx
import Checkbox from '@mui/material/Checkbox';

const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

export default function SizeCheckboxes() {
  return (
    <div>
      <Checkbox {...label} defaultChecked size="small" />
      <Checkbox {...label} defaultChecked />
      <Checkbox
        {...label}
        defaultChecked
        sx={{ '& .MuiSvgIcon-root': { fontSize: 28 } }}
      />
    </div>
  );
}
```
:::

## 色（Color）

デモ「ColorCheckboxes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#color)）

![デモ「ColorCheckboxes」の画面](/images/mui-complete-manual/components/checkboxes/ColorCheckboxes.png =700x)

```tsx
<Checkbox {...label} defaultChecked />
<Checkbox {...label} defaultChecked color="secondary" />
<Checkbox {...label} defaultChecked color="success" />
<Checkbox {...label} defaultChecked color="default" />
<Checkbox
  {...label}
  defaultChecked
  sx={{
    color: pink[800],
    '&.Mui-checked': {
      color: pink[600],
    },
  }}
/>
```

:::details ColorCheckboxes.tsx（コードの全体、25行）
```tsx:ColorCheckboxes.tsx
import { pink } from '@mui/material/colors';
import Checkbox from '@mui/material/Checkbox';

const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

export default function ColorCheckboxes() {
  return (
    <div>
      <Checkbox {...label} defaultChecked />
      <Checkbox {...label} defaultChecked color="secondary" />
      <Checkbox {...label} defaultChecked color="success" />
      <Checkbox {...label} defaultChecked color="default" />
      <Checkbox
        {...label}
        defaultChecked
        sx={{
          color: pink[800],
          '&.Mui-checked': {
            color: pink[600],
          },
        }}
      />
    </div>
  );
}
```
:::

## アイコン（Icon）

デモ「IconCheckboxes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#icon)）

![デモ「IconCheckboxes」の画面](/images/mui-complete-manual/components/checkboxes/IconCheckboxes.png =700x)

```tsx
<Checkbox {...label} icon={<FavoriteBorder />} checkedIcon={<Favorite />} />
<Checkbox
  {...label}
  icon={<BookmarkBorderIcon />}
  checkedIcon={<BookmarkIcon />}
/>
```

:::details IconCheckboxes.tsx（コードの全体、20行）
```tsx:IconCheckboxes.tsx
import Checkbox from '@mui/material/Checkbox';
import FavoriteBorder from '@mui/icons-material/FavoriteBorder';
import Favorite from '@mui/icons-material/Favorite';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import BookmarkIcon from '@mui/icons-material/Bookmark';

const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

export default function IconCheckboxes() {
  return (
    <div>
      <Checkbox {...label} icon={<FavoriteBorder />} checkedIcon={<Favorite />} />
      <Checkbox
        {...label}
        icon={<BookmarkBorderIcon />}
        checkedIcon={<BookmarkIcon />}
      />
    </div>
  );
}
```
:::

## 制御された使い方（Controlled）

`checked`と`onChange`のpropsで、チェックボックスを制御できます。

デモ「ControlledCheckbox」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#controlled)）

![デモ「ControlledCheckbox」の画面](/images/mui-complete-manual/components/checkboxes/ControlledCheckbox.png =700x)

```tsx
<Checkbox
  checked={checked}
  onChange={handleChange}
  slotProps={{
    input: { 'aria-label': 'controlled' },
  }}
/>
```

:::details ControlledCheckbox.tsx（コードの全体、20行）
```tsx:ControlledCheckbox.tsx
import * as React from 'react';
import Checkbox from '@mui/material/Checkbox';

export default function ControlledCheckbox() {
  const [checked, setChecked] = React.useState(true);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
  };

  return (
    <Checkbox
      checked={checked}
      onChange={handleChange}
      slotProps={{
        input: { 'aria-label': 'controlled' },
      }}
    />
  );
}
```
:::

## 未確定（Indeterminate）

フォームの中で、チェックボックスのinputが持てる状態は、チェックありとチェックなしの2つだけです。値を送信するか、しないかのどちらかです。見た目の上では、チェックボックスは、チェックあり、チェックなし、未確定の3つの状態を取れます。

未確定のアイコンは、`indeterminateIcon` propで変えられます。

デモ「IndeterminateCheckbox」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#indeterminate)）

![デモ「IndeterminateCheckbox」の画面](/images/mui-complete-manual/components/checkboxes/IndeterminateCheckbox.png =700x)

```tsx
<FormControlLabel
  label="Parent"
  control={
    <Checkbox
      checked={checked[0] && checked[1]}
      indeterminate={checked[0] !== checked[1]}
      onChange={handleChange1}
    />
  }
/>
{children}
```

:::details IndeterminateCheckbox.tsx（コードの全体、49行）
```tsx:IndeterminateCheckbox.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';

export default function IndeterminateCheckbox() {
  const [checked, setChecked] = React.useState([true, false]);

  const handleChange1 = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked([event.target.checked, event.target.checked]);
  };

  const handleChange2 = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked([event.target.checked, checked[1]]);
  };

  const handleChange3 = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked([checked[0], event.target.checked]);
  };

  const children = (
    <Box sx={{ display: 'flex', flexDirection: 'column', ml: 3 }}>
      <FormControlLabel
        label="Child 1"
        control={<Checkbox checked={checked[0]} onChange={handleChange2} />}
      />
      <FormControlLabel
        label="Child 2"
        control={<Checkbox checked={checked[1]} onChange={handleChange3} />}
      />
    </Box>
  );

  return (
    <div>
      <FormControlLabel
        label="Parent"
        control={
          <Checkbox
            checked={checked[0] && checked[1]}
            indeterminate={checked[0] !== checked[1]}
            onChange={handleChange1}
          />
        }
      />
      {children}
    </div>
  );
}
```
:::

:::message alert
未確定を設定したとき、`checked` propの値は、フォームで送信される値にしか影響しません。アクセシビリティやUXには影響しません。
:::

:::message
【この本の注釈】補足：未確定の状態は`indeterminate` propで設定します。`true`にすると、ネイティブのinput要素も未確定の状態になり、input要素には`data-indeterminate`属性が付きます（根拠：MUI v9.6.0のCheckboxの型と実装）。
:::

## FormGroup

`FormGroup`は、選択のコントロールのコンポーネントをまとめるのに役立つラッパーです。

デモ「CheckboxesGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#formgroup)）

![デモ「CheckboxesGroup」の画面](/images/mui-complete-manual/components/checkboxes/CheckboxesGroup.png =700x)

:::details CheckboxesGroup.tsx（コード、85行）
```tsx:CheckboxesGroup.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormHelperText from '@mui/material/FormHelperText';
import Checkbox from '@mui/material/Checkbox';

export default function CheckboxesGroup() {
  const [state, setState] = React.useState({
    gilad: true,
    jason: false,
    antoine: false,
  });

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setState({
      ...state,
      [event.target.name]: event.target.checked,
    });
  };

  const { gilad, jason, antoine } = state;
  const error = [gilad, jason, antoine].filter((v) => v).length !== 2;

  return (
    <Box sx={{ display: 'flex' }}>
      <FormControl sx={{ m: 3 }} component="fieldset" variant="standard">
        <FormLabel component="legend">Assign responsibility</FormLabel>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox checked={gilad} onChange={handleChange} name="gilad" />
            }
            label="Gilad Gray"
          />
          <FormControlLabel
            control={
              <Checkbox checked={jason} onChange={handleChange} name="jason" />
            }
            label="Jason Killian"
          />
          <FormControlLabel
            control={
              <Checkbox checked={antoine} onChange={handleChange} name="antoine" />
            }
            label="Antoine Llorca"
          />
        </FormGroup>
        <FormHelperText>Be careful</FormHelperText>
      </FormControl>
      <FormControl
        required
        error={error}
        component="fieldset"
        sx={{ m: 3 }}
        variant="standard"
      >
        <FormLabel component="legend">Pick two</FormLabel>
        <FormGroup>
          <FormControlLabel
            control={
              <Checkbox checked={gilad} onChange={handleChange} name="gilad" />
            }
            label="Gilad Gray"
          />
          <FormControlLabel
            control={
              <Checkbox checked={jason} onChange={handleChange} name="jason" />
            }
            label="Jason Killian"
          />
          <FormControlLabel
            control={
              <Checkbox checked={antoine} onChange={handleChange} name="antoine" />
            }
            label="Antoine Llorca"
          />
        </FormGroup>
        <FormHelperText>You can display an error</FormHelperText>
      </FormControl>
    </Box>
  );
}
```
:::

## ラベルの位置（Label placement）

ラベルの位置を変えられます。

デモ「FormControlLabelPosition」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#label-placement)）

![デモ「FormControlLabelPosition」の画面](/images/mui-complete-manual/components/checkboxes/FormControlLabelPosition.png =700x)

```tsx:FormControlLabelPosition.tsx
import Checkbox from '@mui/material/Checkbox';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function FormControlLabelPosition() {
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend">Label placement</FormLabel>
      <FormGroup aria-label="position" row>
        <FormControlLabel
          value="bottom"
          control={<Checkbox />}
          label="Bottom"
          labelPlacement="bottom"
        />
        <FormControlLabel
          value="end"
          control={<Checkbox />}
          label="End"
          labelPlacement="end"
        />
      </FormGroup>
    </FormControl>
  );
}
```

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を見てください。

デモ「CustomizedCheckbox」（[公式サイトで動きを見る](https://mui.com/material-ui/react-checkbox/#customization)）

![デモ「CustomizedCheckbox」の画面](/images/mui-complete-manual/components/checkboxes/CustomizedCheckbox.png =700x)

```tsx
<BpCheckbox />
<BpCheckbox defaultChecked />
<BpCheckbox disabled />
```

:::details CustomizedCheckbox.tsx（コードの全体、77行）
```tsx:CustomizedCheckbox.tsx
import { styled } from '@mui/material/styles';
import type { CheckboxProps } from '@mui/material/Checkbox';
import Checkbox from '@mui/material/Checkbox';

const BpIcon = styled('span')(({ theme }) => ({
  borderRadius: 3,
  width: 16,
  height: 16,
  boxShadow: 'inset 0 0 0 1px rgba(16,22,26,.2), inset 0 -1px 0 rgba(16,22,26,.1)',
  backgroundColor: '#f5f8fa',
  backgroundImage: 'linear-gradient(180deg,hsla(0,0%,100%,.8),hsla(0,0%,100%,0))',
  '.Mui-focusVisible &': {
    outline: '2px auto rgba(19,124,189,.6)',
    outlineOffset: 2,
  },
  'input:hover ~ &': {
    backgroundColor: '#ebf1f5',
    ...theme.applyStyles('dark', {
      backgroundColor: '#30404d',
    }),
  },
  'input:disabled ~ &': {
    boxShadow: 'none',
    background: 'rgba(206,217,224,.5)',
    ...theme.applyStyles('dark', {
      background: 'rgba(57,75,89,.5)',
    }),
  },
  ...theme.applyStyles('dark', {
    boxShadow: '0 0 0 1px rgb(16 22 26 / 40%)',
    backgroundColor: '#394b59',
    backgroundImage: 'linear-gradient(180deg,hsla(0,0%,100%,.05),hsla(0,0%,100%,0))',
  }),
}));

const BpCheckedIcon = styled(BpIcon)({
  backgroundColor: '#137cbd',
  backgroundImage: 'linear-gradient(180deg,hsla(0,0%,100%,.1),hsla(0,0%,100%,0))',
  '&::before': {
    display: 'block',
    width: 16,
    height: 16,
    backgroundImage:
      "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath" +
      " fill-rule='evenodd' clip-rule='evenodd' d='M12 5c-.28 0-.53.11-.71.29L7 9.59l-2.29-2.3a1.003 " +
      "1.003 0 00-1.42 1.42l3 3c.18.18.43.29.71.29s.53-.11.71-.29l5-5A1.003 1.003 0 0012 5z' fill='%23fff'/%3E%3C/svg%3E\")",
    content: '""',
  },
  'input:hover ~ &': {
    backgroundColor: '#106ba3',
  },
});

// Inspired by blueprintjs
function BpCheckbox(props: CheckboxProps) {
  return (
    <Checkbox
      sx={{ '&:hover': { bgcolor: 'transparent' } }}
      disableRipple
      color="default"
      checkedIcon={<BpCheckedIcon />}
      icon={<BpIcon />}
      slotProps={{ input: { 'aria-label': 'Checkbox demo' } }}
      {...props}
    />
  );
}

export default function CustomizedCheckbox() {
  return (
    <div>
      <BpCheckbox />
      <BpCheckbox defaultChecked />
      <BpCheckbox disabled />
    </div>
  );
}
```
:::

着想を得たい場合は、[MUI Treasuryのカスタマイズの例](https://mui-treasury.com/primitive/checkbox)を見てください。

## 使いどころ（When to use）

- [チェックボックスとラジオボタンの比較](https://www.nngroup.com/articles/checkboxes-vs-radio-buttons/)
- [チェックボックスとスイッチの比較](https://uxplanet.org/checkbox-vs-toggle-switch-7fc6e83f10b8)

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/）

- すべてのフォームのコントロールにはラベルが必要です。ラジオボタン、チェックボックス、スイッチも同じです。ほとんどの場合、`<label>`要素（[FormControlLabel](https://mui.com/material-ui/api/form-control-label/)）を使ってラベルを付けます。
- ラベルを使えない場合は、inputのコンポーネントに直接属性を付ける必要があります。この場合は、追加の属性（たとえば`aria-label`、`aria-labelledby`、`title`）を`slotProps.input` propで設定できます。

```jsx
<Checkbox
  value="checkedA"
  slotProps={{
    input: { 'aria-label': 'Checkbox A' },
  }}
/>
```

# ラジオグループ（Radio Group）

Radio Groupを使うと、利用者は選択肢の集まりから1つを選べます。

利用者がすべての選択肢を見る必要があるときは、ラジオボタンを使います。選択肢をたたんでおけるなら、場所を取らない[Selectコンポーネント](https://mui.com/material-ui/react-select/)を使うことを検討してください。

ラジオボタンでは、最もよく使われる選択肢を既定で選んでおくべきです。

:::message
【この本の注釈】このページの要点
- `RadioGroup`は`Radio`をまとめるラッパーで、扱いやすいAPIとグループのキーボード操作を備えます
- 横に並べるには`row`、制御するには`value`と`onChange`を使います
- ラベルの位置は`FormControlLabel`の`labelPlacement`で変えます
- `useRadioGroup()`フックで、親のラジオグループのコンテキストの値を読めます
- ラベルを置けないときは、`slotProps.input`で`aria-label`などを入力要素に付けます
:::

## ラジオグループ（Radio group）

`RadioGroup`は、`Radio`コンポーネントをまとめるのに役立つラッパーです。扱いやすいAPIと、グループの適切なキーボードのアクセシビリティを備えます。

デモ「RadioButtonsGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#radio-group)）

![デモ「RadioButtonsGroup」の画面](/images/mui-complete-manual/components/radio-buttons/RadioButtonsGroup.png =700x)

```tsx
<FormControl component="fieldset">
  <FormLabel component="legend" id={`${id}-label`}>
    Gender
  </FormLabel>
  <RadioGroup
    aria-labelledby={`${id}-label`}
    defaultValue="female"
    name="radio-buttons-group"
  >
    <FormControlLabel value="female" control={<Radio />} label="Female" />
    <FormControlLabel value="male" control={<Radio />} label="Male" />
    <FormControlLabel value="other" control={<Radio />} label="Other" />
  </RadioGroup>
</FormControl>
```

:::details RadioButtonsGroup.tsx（コードの全体、26行）
```tsx:RadioButtonsGroup.tsx
import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function RadioButtonsGroup() {
  const id = React.useId();
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id={`${id}-label`}>
        Gender
      </FormLabel>
      <RadioGroup
        aria-labelledby={`${id}-label`}
        defaultValue="female"
        name="radio-buttons-group"
      >
        <FormControlLabel value="female" control={<Radio />} label="Female" />
        <FormControlLabel value="male" control={<Radio />} label="Male" />
        <FormControlLabel value="other" control={<Radio />} label="Other" />
      </RadioGroup>
    </FormControl>
  );
}
```
:::

### 向き（Direction）

ボタンを横に並べるには、`row` propを設定します。

デモ「RowRadioButtonsGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#direction)）

![デモ「RowRadioButtonsGroup」の画面](/images/mui-complete-manual/components/radio-buttons/RowRadioButtonsGroup.png =700x)

```tsx
<FormControl component="fieldset">
  <FormLabel component="legend" id={`${id}-label`}>
    Gender
  </FormLabel>
  <RadioGroup row aria-labelledby={`${id}-label`} name="row-radio-buttons-group">
    <FormControlLabel value="female" control={<Radio />} label="Female" />
    <FormControlLabel value="male" control={<Radio />} label="Male" />
    <FormControlLabel value="other" control={<Radio />} label="Other" />
    <FormControlLabel
      value="disabled"
      disabled
      control={<Radio />}
      label="other"
    />
  </RadioGroup>
</FormControl>
```

:::details RowRadioButtonsGroup.tsx（コードの全体、28行）
```tsx:RowRadioButtonsGroup.tsx
import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function RowRadioButtonsGroup() {
  const id = React.useId();
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id={`${id}-label`}>
        Gender
      </FormLabel>
      <RadioGroup row aria-labelledby={`${id}-label`} name="row-radio-buttons-group">
        <FormControlLabel value="female" control={<Radio />} label="Female" />
        <FormControlLabel value="male" control={<Radio />} label="Male" />
        <FormControlLabel value="other" control={<Radio />} label="Other" />
        <FormControlLabel
          value="disabled"
          disabled
          control={<Radio />}
          label="other"
        />
      </RadioGroup>
    </FormControl>
  );
}
```
:::

### 制御する（Controlled）

`value`と`onChange`のpropsで、ラジオを制御できます。

デモ「ControlledRadioButtonsGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#controlled)）

![デモ「ControlledRadioButtonsGroup」の画面](/images/mui-complete-manual/components/radio-buttons/ControlledRadioButtonsGroup.png =700x)

```tsx
<FormControl component="fieldset">
  <FormLabel component="legend" id={`${id}-label`}>
    Gender
  </FormLabel>
  <RadioGroup
    aria-labelledby={`${id}-label`}
    name="controlled-radio-buttons-group"
    value={value}
    onChange={handleChange}
  >
    <FormControlLabel value="female" control={<Radio />} label="Female" />
    <FormControlLabel value="male" control={<Radio />} label="Male" />
  </RadioGroup>
</FormControl>
```

:::details ControlledRadioButtonsGroup.tsx（コードの全体、32行）
```tsx:ControlledRadioButtonsGroup.tsx
import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function ControlledRadioButtonsGroup() {
  const id = React.useId();
  const [value, setValue] = React.useState('female');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue((event.target as HTMLInputElement).value);
  };

  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id={`${id}-label`}>
        Gender
      </FormLabel>
      <RadioGroup
        aria-labelledby={`${id}-label`}
        name="controlled-radio-buttons-group"
        value={value}
        onChange={handleChange}
      >
        <FormControlLabel value="female" control={<Radio />} label="Female" />
        <FormControlLabel value="male" control={<Radio />} label="Male" />
      </RadioGroup>
    </FormControl>
  );
}
```
:::

## 単独のラジオボタン（Standalone radio buttons）

`Radio`は、RadioGroupのラッパーを使わずに単独でも使えます。

デモ「RadioButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#standalone-radio-buttons)）

![デモ「RadioButtons」の画面](/images/mui-complete-manual/components/radio-buttons/RadioButtons.png =700x)

```tsx
<Radio
  checked={selectedValue === 'a'}
  onChange={handleChange}
  value="a"
  name="radio-buttons"
  slotProps={{ input: { 'aria-label': 'A' } }}
/>
<Radio
  checked={selectedValue === 'b'}
  onChange={handleChange}
  value="b"
  name="radio-buttons"
  slotProps={{ input: { 'aria-label': 'B' } }}
/>
```

:::details RadioButtons.tsx（コードの全体、29行）
```tsx:RadioButtons.tsx
import * as React from 'react';
import Radio from '@mui/material/Radio';

export default function RadioButtons() {
  const [selectedValue, setSelectedValue] = React.useState('a');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(event.target.value);
  };

  return (
    <div>
      <Radio
        checked={selectedValue === 'a'}
        onChange={handleChange}
        value="a"
        name="radio-buttons"
        slotProps={{ input: { 'aria-label': 'A' } }}
      />
      <Radio
        checked={selectedValue === 'b'}
        onChange={handleChange}
        value="b"
        name="radio-buttons"
        slotProps={{ input: { 'aria-label': 'B' } }}
      />
    </div>
  );
}
```
:::

## 大きさ（Size）

ラジオの大きさを変えるには、`size` propを使うか、SVGのアイコンのフォントの大きさをカスタマイズします。

デモ「SizeRadioButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#size)）

![デモ「SizeRadioButtons」の画面](/images/mui-complete-manual/components/radio-buttons/SizeRadioButtons.png =700x)

```tsx
<Radio {...controlProps('a')} size="small" />
<Radio {...controlProps('b')} />
<Radio
  {...controlProps('c')}
  sx={{
    '& .MuiSvgIcon-root': {
      fontSize: 28,
    },
  }}
/>
```

:::details SizeRadioButtons.tsx（コードの全体、32行）
```tsx:SizeRadioButtons.tsx
import * as React from 'react';
import Radio from '@mui/material/Radio';

export default function SizeRadioButtons() {
  const [selectedValue, setSelectedValue] = React.useState('a');
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(event.target.value);
  };

  const controlProps = (item: string) => ({
    checked: selectedValue === item,
    onChange: handleChange,
    value: item,
    name: 'size-radio-button-demo',
    slotProps: { input: { 'aria-label': item } },
  });

  return (
    <div>
      <Radio {...controlProps('a')} size="small" />
      <Radio {...controlProps('b')} />
      <Radio
        {...controlProps('c')}
        sx={{
          '& .MuiSvgIcon-root': {
            fontSize: 28,
          },
        }}
      />
    </div>
  );
}
```
:::

## 色（Color）

デモ「ColorRadioButtons」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#color)）

![デモ「ColorRadioButtons」の画面](/images/mui-complete-manual/components/radio-buttons/ColorRadioButtons.png =700x)

```tsx
<Radio {...controlProps('a')} />
<Radio {...controlProps('b')} color="secondary" />
<Radio {...controlProps('c')} color="success" />
<Radio {...controlProps('d')} color="default" />
<Radio
  {...controlProps('e')}
  sx={{
    color: pink[800],
    '&.Mui-checked': {
      color: pink[600],
    },
  }}
/>
```

:::details ColorRadioButtons.tsx（コードの全体、37行）
```tsx:ColorRadioButtons.tsx
import * as React from 'react';
import { pink } from '@mui/material/colors';
import Radio from '@mui/material/Radio';

export default function ColorRadioButtons() {
  const [selectedValue, setSelectedValue] = React.useState('a');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedValue(event.target.value);
  };

  const controlProps = (item: string) => ({
    checked: selectedValue === item,
    onChange: handleChange,
    value: item,
    name: 'color-radio-button-demo',
    slotProps: { input: { 'aria-label': item } },
  });

  return (
    <div>
      <Radio {...controlProps('a')} />
      <Radio {...controlProps('b')} color="secondary" />
      <Radio {...controlProps('c')} color="success" />
      <Radio {...controlProps('d')} color="default" />
      <Radio
        {...controlProps('e')}
        sx={{
          color: pink[800],
          '&.Mui-checked': {
            color: pink[600],
          },
        }}
      />
    </div>
  );
}
```
:::

## ラベルの位置（Label placement）

ラベルの位置は、`FormControlLabel`コンポーネントの`labelPlacement` propで変えられます。

デモ「FormControlLabelPlacement」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#label-placement)）

![デモ「FormControlLabelPlacement」の画面](/images/mui-complete-manual/components/radio-buttons/FormControlLabelPlacement.png =700x)

```tsx:FormControlLabelPlacement.tsx
import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

export default function FormControlLabelPlacement() {
  const id = React.useId();
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id={`${id}-label`}>
        Label placement
      </FormLabel>
      <RadioGroup
        row
        aria-labelledby={`${id}-label`}
        name="position"
        defaultValue="top"
      >
        <FormControlLabel
          value="bottom"
          control={<Radio />}
          label="Bottom"
          labelPlacement="bottom"
        />
        <FormControlLabel value="end" control={<Radio />} label="End" />
      </RadioGroup>
    </FormControl>
  );
}
```

## エラーを表示する（Show error）

一般に、ラジオボタンでは既定で値を選んでおくべきです。そうでない場合は、フォームを送信したときに値が選ばれていなければ、エラーを表示できます。

デモ「ErrorRadios」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#show-error)）

![デモ「ErrorRadios」の画面](/images/mui-complete-manual/components/radio-buttons/ErrorRadios.png =700x)

:::details ErrorRadios.tsx（コード、64行）
```tsx:ErrorRadios.tsx
import * as React from 'react';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import Button from '@mui/material/Button';

export default function ErrorRadios() {
  const id = React.useId();
  const [value, setValue] = React.useState('');
  const [error, setError] = React.useState(false);
  const [helperText, setHelperText] = React.useState('Choose wisely');

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
    setError(false);
    setHelperText('Choose wisely');
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (value === 'best') {
      setHelperText('You got it!');
      setError(false);
    } else if (value === 'worst') {
      setHelperText('Sorry, wrong answer!');
      setError(true);
    } else {
      setHelperText('Please select an option.');
      setError(true);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <FormControl
        component="fieldset"
        sx={{ m: 3 }}
        error={error}
        variant="standard"
      >
        <FormLabel component="legend" id={`${id}-label`}>
          Pop quiz: MUI is…
        </FormLabel>
        <RadioGroup
          aria-labelledby={`${id}-label`}
          name="quiz"
          value={value}
          onChange={handleRadioChange}
        >
          <FormControlLabel value="best" control={<Radio />} label="The best!" />
          <FormControlLabel value="worst" control={<Radio />} label="The worst." />
        </RadioGroup>
        <FormHelperText>{helperText}</FormHelperText>
        <Button sx={{ mt: 1, mr: 1 }} type="submit" variant="outlined">
          Check Answer
        </Button>
      </FormControl>
    </form>
  );
}
```
:::

## カスタマイズ（Customization）

コンポーネントをカスタマイズする例を示します。詳しくは、[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を見てください。

デモ「CustomizedRadios」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#customization)）

![デモ「CustomizedRadios」の画面](/images/mui-complete-manual/components/radio-buttons/CustomizedRadios.png =700x)

:::details CustomizedRadios.tsx（コード、110行）
```tsx:CustomizedRadios.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import type { RadioProps } from '@mui/material/Radio';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';

const BpIcon = styled('span')(({ theme }) => ({
  borderRadius: '50%',
  width: 16,
  height: 16,
  boxShadow: 'inset 0 0 0 1px rgba(16,22,26,.2), inset 0 -1px 0 rgba(16,22,26,.1)',
  backgroundColor: '#f5f8fa',
  backgroundImage: 'linear-gradient(180deg,hsla(0,0%,100%,.8),hsla(0,0%,100%,0))',
  '.Mui-focusVisible &': {
    outline: '2px auto rgba(19,124,189,.6)',
    outlineOffset: 2,
  },
  'input:hover ~ &': {
    backgroundColor: '#ebf1f5',
    ...theme.applyStyles('dark', {
      backgroundColor: '#30404d',
    }),
  },
  'input:disabled ~ &': {
    boxShadow: 'none',
    background: 'rgba(206,217,224,.5)',
    ...theme.applyStyles('dark', {
      background: 'rgba(57,75,89,.5)',
    }),
    '@media (forced-colors: active)': {
      outline: '1px solid GrayText',
    },
  },
  '@media (forced-colors: active)': {
    outline: '1px solid ButtonText',
  },
  ...theme.applyStyles('dark', {
    boxShadow: '0 0 0 1px rgb(16 22 26 / 40%)',
    backgroundColor: '#394b59',
    backgroundImage: 'linear-gradient(180deg,hsla(0,0%,100%,.05),hsla(0,0%,100%,0))',
  }),
}));

const BpCheckedIcon = styled(BpIcon)({
  backgroundColor: '#137cbd',
  backgroundImage: 'linear-gradient(180deg,hsla(0,0%,100%,.1),hsla(0,0%,100%,0))',
  '&::before': {
    display: 'block',
    width: 16,
    height: 16,
    backgroundImage: 'radial-gradient(#fff,#fff 28%,transparent 32%)',
    content: '""',
    '@media (forced-colors: active)': {
      backgroundImage: 'none',
      backgroundColor: 'ButtonText',
      borderRadius: '50%',
      width: 8,
      height: 8,
      margin: 4,
    },
  },
  'input:hover ~ &': {
    backgroundColor: '#106ba3',
  },
  '@media (forced-colors: active)': {
    outline: '2px solid ButtonText',
  },
});

// Inspired by blueprintjs
function BpRadio(props: RadioProps) {
  return (
    <Radio
      disableRipple
      color="default"
      checkedIcon={<BpCheckedIcon />}
      icon={<BpIcon />}
      {...props}
    />
  );
}

export default function CustomizedRadios() {
  const id = React.useId();
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id={`${id}-label`}>
        Gender
      </FormLabel>
      <RadioGroup
        defaultValue="female"
        aria-labelledby={`${id}-label`}
        name="customized-radios"
      >
        <FormControlLabel value="female" control={<BpRadio />} label="Female" />
        <FormControlLabel value="male" control={<BpRadio />} label="Male" />
        <FormControlLabel value="other" control={<BpRadio />} label="Other" />
        <FormControlLabel
          value="disabled"
          disabled
          control={<BpRadio />}
          label="(Disabled option)"
        />
      </RadioGroup>
    </FormControl>
  );
}
```
:::

## `useRadioGroup`

高度なカスタマイズのために、`useRadioGroup()`フックが公開されています。このフックは、親のラジオグループのコンテキストの値を返します。Radioコンポーネントは、内部でこのフックを使っています。

### API

```jsx
import { useRadioGroup } from '@mui/material/RadioGroup';
```

#### 返り値（Returns）

`value`（_object_）：

- `value.name`（_string_ [省略可]）：コントロールの値を参照するのに使う名前です。
- `value.onChange`（_func_ [省略可]）：ラジオボタンが選ばれたときに呼ばれるコールバックです。
- `value.value`（_any_ [省略可]）：選ばれたラジオボタンの値です。

#### 例（Example）

デモ「UseRadioGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#api)）

![デモ「UseRadioGroup」の画面](/images/mui-complete-manual/components/radio-buttons/UseRadioGroup.png =700x)

```tsx
<RadioGroup name="use-radio-group" defaultValue="first">
  <MyFormControlLabel value="first" label="First" control={<Radio />} />
  <MyFormControlLabel value="second" label="Second" control={<Radio />} />
</RadioGroup>
```

:::details UseRadioGroup.tsx（コードの全体、45行）
```tsx:UseRadioGroup.tsx
import { styled } from '@mui/material/styles';
import RadioGroup, { useRadioGroup } from '@mui/material/RadioGroup';
import type { FormControlLabelProps } from '@mui/material/FormControlLabel';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';

interface StyledFormControlLabelProps extends FormControlLabelProps {
  checked: boolean;
}

const StyledFormControlLabel = styled((props: StyledFormControlLabelProps) => (
  <FormControlLabel {...props} />
))(({ theme }) => ({
  variants: [
    {
      props: { checked: true },
      style: {
        '.MuiFormControlLabel-label': {
          color: theme.palette.primary.main,
        },
      },
    },
  ],
}));

function MyFormControlLabel(props: FormControlLabelProps) {
  const radioGroup = useRadioGroup();

  let checked = false;

  if (radioGroup) {
    checked = radioGroup.value === props.value;
  }

  return <StyledFormControlLabel checked={checked} {...props} />;
}

export default function UseRadioGroup() {
  return (
    <RadioGroup name="use-radio-group" defaultValue="first">
      <MyFormControlLabel value="first" label="First" control={<Radio />} />
      <MyFormControlLabel value="second" label="Second" control={<Radio />} />
    </RadioGroup>
  );
}
```
:::

## 使う場面（When to use）

- [チェックボックスとラジオボタンの違い（Checkboxes vs. Radio Buttons）](https://www.nngroup.com/articles/checkboxes-vs-radio-buttons/)

## アクセシビリティ（Accessibility）

（WAI-ARIA: https://www.w3.org/WAI/ARIA/apg/patterns/radio/）

- ラジオボタン、チェックボックス、スイッチを含め、フォームのコントロールにはすべてラベルを付けるべきです。ほとんどの場合、これは`<label>`要素（[FormControlLabel](https://mui.com/material-ui/api/form-control-label/)）を使って行います。

- ラベルを使えないときは、入力のコンポーネントに直接属性を足す必要があります。この場合、追加の属性（たとえば`aria-label`、`aria-labelledby`、`title`）を`slotProps.input`のプロパティで当てられます。

```jsx
<Radio
  value="radioA"
  slotProps={{
    input: { 'aria-label': 'Radio A' },
  }}
/>
```
