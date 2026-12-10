---
title: "部品：Checkbox・Radio Group・Switch（3/5）ラベルの位置（Label placement）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは3章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Radio Group](https://mui.com/material-ui/react-radio-button/)
- [Switch](https://mui.com/material-ui/react-switch/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## ラベルの位置（Label placement）

ラベルの位置は、`FormControlLabel`コンポーネントの`labelPlacement` propで変えられます。

デモ「FormControlLabelPlacement」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#label-placement)）

```html-embed
<div class="mui-demo"><fieldset class="x0"><legend class="x1" id="_r_1_-label">Label placement</legend><div class="x2" role="radiogroup" aria-labelledby="_r_1_-label"><label class="x3"><span class="x4"><input class="x5" type="radio" style=""><span class="x6"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="x9">Bottom</span></label><label class="xa"><span class="x4"><input class="x5" type="radio" style=""><span class="x6"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="x9">End</span></label></div></fieldset></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.xa,.x3,.x4{display:inline-flex}.x0{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xa,.x3,.x4{align-items:center}.xa,.x3{vertical-align:middle;margin-left:-11px;margin-right:16px}.x3{flex-direction:column;margin-left:16px}.x4{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.x1{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}.x2{display:flex;flex-direction:column;flex-wrap:wrap;flex-direction:row}.x5{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x6{position:relative;display:flex}.x7,.x8{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x7{transform:scale(1)}.x8{left:0;position:absolute;transform:scale(0)}.x9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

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

```html-embed
<div class="mui-demo"><div><fieldset class="x1"><legend class="x2" id="_r_1_-label">Pop quiz: MUI is…</legend><div class="x3" role="radiogroup" aria-labelledby="_r_1_-label"><label class="x4"><span class="x5"><input class="x6" type="radio" style=""><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="xa">The best!</span></label><label class="x4"><span class="x5"><input class="x6" type="radio" style=""><span class="x7"><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="xa">The worst.</span></label></div><p class="xb">Choose wisely</p><span class="x0" role="button" style="text-align: center;">Check Answer</span></fieldset></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.x0{--variant-outlinedColor:var(--mui-palette-primary-main);--variant-outlinedBorder:rgba(var(--mui-palette-primary-mainChannel) / 0.5);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin-bottom:0px;margin-left:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border-radius:var(--mui-shape-borderRadius);padding:5px 15px;border-width:1px;border-style:solid;border-image:none;border-color:var(--variant-outlinedBorder,currentColor);background-color:var(--variant-outlinedBg);color:var(--variant-outlinedColor);margin-top:var(--mui-spacing);margin-right:var(--mui-spacing)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1,.x4,.x5{display:inline-flex}.x1{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;margin:calc(3 * var(--mui-spacing))}.x4,.x5{align-items:center}.x4{vertical-align:middle;margin-left:-11px;margin-right:16px}.x5{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.x2,.xb{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x2{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}.xb{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0}.x3{display:flex;flex-direction:column;flex-wrap:wrap}.x6{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x7{position:relative;display:flex}.x8,.x9{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x8{transform:scale(1)}.x9{left:0;position:absolute;transform:scale(0)}.xa{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}</style>
```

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

```html-embed
<div class="mui-demo"><fieldset class="x0"><legend class="x1" id="_r_1_-label">Gender</legend><div class="x2" role="radiogroup" aria-labelledby="_r_1_-label"><label class="x3"><span class="x4"><input class="x5" type="radio" checked="" style=""><span font-size="medium" class="x6"></span></span><span class="MuiFormControlLabel-label x7">Female</span></label><label class="x3"><span class="x4"><input class="x5" type="radio" style=""><span font-size="medium" class="x8"></span></span><span class="MuiFormControlLabel-label x7">Male</span></label><label class="x3"><span class="x4"><input class="x5" type="radio" style=""><span font-size="medium" class="x8"></span></span><span class="MuiFormControlLabel-label x7">Other</span></label><label class="Mui-disabled x3"><span class="Mui-disabled x4"><input disabled="" class="x5" type="radio" style=""><span font-size="medium" class="x8"></span></span><span class="MuiFormControlLabel-label Mui-disabled x7">(Disabled option)</span></label></div></fieldset></div><style>:root,[data-theme="light"]{--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);color-scheme:light}[data-theme="dark"]{--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x3,.x4{display:inline-flex}.x0{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x3,.x4{align-items:center}.x3{vertical-align:middle;margin-left:-11px;margin-right:16px}.x4{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.x1{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative}.x2{display:flex;flex-direction:column;flex-wrap:wrap}.x5{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x8,.x6{border-radius:50%;width:16px;height:16px;box-shadow:inset 0 0 0 1px rgba(16,22,26,.2),inset 0 -1px 0 rgba(16,22,26,.1);background-color:#f5f8fa;background-image:linear-gradient(180deg,hsla(0,0%,100%,.8),hsla(0,0%,100%,0))}.x6{background-color:#137cbd;background-image:linear-gradient(180deg,hsla(0,0%,100%,.1),hsla(0,0%,100%,0))}.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1.Mui-disabled{color:var(--mui-palette-text-disabled)}.x3 .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.x4.Mui-disabled{color:var(--mui-palette-action-disabled)}input:disabled~.x6{box-shadow:none;background:rgba(206,217,224,.5)}*:where([data-theme="dark"]) input:disabled~.x6{background:rgba(57,75,89,.5)}@media (forced-colors: active){input:disabled~.x6{outline:1px solid GrayText}}@media (forced-colors: active){.x6{outline:1px solid ButtonText}}*:where([data-theme="dark"]) .x6{box-shadow:0 0 0 1px rgb(16 22 26 / 40%);background-color:#394b59;background-image:linear-gradient(180deg,hsla(0,0%,100%,.05),hsla(0,0%,100%,0))}.x6::before{display:block;width:16px;height:16px;background-image:radial-gradient(#fff,#fff 28%,transparent 32%);content:""}@media (forced-colors: active){.x6::before{background-image:none;background-color:ButtonText;border-radius:50%;width:8px;height:8px;margin:4px}}@media (forced-colors: active){.x6{outline:2px solid ButtonText}}input:disabled~.x8{box-shadow:none;background:rgba(206,217,224,.5)}*:where([data-theme="dark"]) input:disabled~.x8{background:rgba(57,75,89,.5)}@media (forced-colors: active){input:disabled~.x8{outline:1px solid GrayText}}@media (forced-colors: active){.x8{outline:1px solid ButtonText}}*:where([data-theme="dark"]) .x8{box-shadow:0 0 0 1px rgb(16 22 26 / 40%);background-color:#394b59;background-image:linear-gradient(180deg,hsla(0,0%,100%,.05),hsla(0,0%,100%,0))}</style>
```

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

デモ「UseRadioGroup」（[公式サイトで動きを見る](https://mui.com/material-ui/react-radio-button/#example)）

```html-embed
<div class="mui-demo"><div class="x0" role="radiogroup"><label class="x1"><span class="Mui-checked x2"><input class="x3" type="radio" checked="" style=""><span class="x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiFormControlLabel-label x7">First</span></label><label class="x8"><span class="x2"><input class="x3" type="radio" style=""><span class="x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="MuiFormControlLabel-label x7">Second</span></label></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;flex-wrap:wrap}.x1,.x8,.x2{display:inline-flex;align-items:center}.x1,.x8{vertical-align:middle;margin-left:-11px;margin-right:16px}.x2{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.x3{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x4{position:relative;display:flex}.x5,.x9,.x6{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x5{transform:scale(1)}.x9,.x6{left:0;position:absolute;transform:scale(0)}.x6{transform:scale(1)}.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1 .MuiFormControlLabel-label{color:#1976d2}.x2.Mui-checked{color:var(--mui-palette-primary-main)}</style>
```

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

# スイッチ（Switch）

スイッチは、1つの設定の状態をオンとオフで切り替えます。

モバイルで設定を変えるときは、スイッチを使うのが望ましい方法です。スイッチが何を切り替えるのかと、いまどの状態なのかは、横に並べたラベルで明確に示してください。

:::message
【この本の注釈】このページの要点
- ラベルは`FormControlLabel`で付け、位置も変えられます
- 大きさは`size`、制御するには`checked`と`onChange`を使います
- 関連する複数の選択肢には、スイッチよりCheckboxが勧められています
- ラベルを使えないときは、`slotProps.input`で`aria-label`などを渡します
:::

## 基本のスイッチ（Basic switches）

デモ「BasicSwitches」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#basic-switches)）

```html-embed
<div class="mui-demo"><div><span class="x0"><span class="Mui-checked x1"><input role="switch" aria-label="Switch demo" class="MuiSwitch-input x2" type="checkbox" checked="" style=""><span class="x3"></span></span><span class="MuiSwitch-track x4"></span></span><span class="x0"><span class="x1"><input role="switch" aria-label="Switch demo" class="MuiSwitch-input x2" type="checkbox" style=""><span class="x3"></span></span><span class="MuiSwitch-track x4"></span></span><span class="x0"><span class="Mui-disabled Mui-disabled Mui-checked Mui-disabled x1"><input disabled="" role="switch" aria-label="Switch demo" class="MuiSwitch-input x2" type="checkbox" checked="" style=""><span class="x3"></span></span><span class="MuiSwitch-track x4"></span></span><span class="x0"><span class="Mui-disabled Mui-disabled Mui-disabled x1"><input disabled="" role="switch" aria-label="Switch demo" class="MuiSwitch-input x2" type="checkbox" style=""><span class="x3"></span></span><span class="MuiSwitch-track x4"></span></span></div></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100,#f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167,202,237);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600,#757575);--mui-palette-Switch-primaryDisabledColor:rgb(64,90,112);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1{display:inline-flex}.x0{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x1{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x2{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x3{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.x4{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1.Mui-checked{transform:translateX(20px)}.x1.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.x1.Mui-checked+.MuiSwitch-track{opacity:0.5}.x1.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.x1 .MuiSwitch-input{left:-100%;width:300%}.x1.Mui-checked{color:var(--mui-palette-primary-main)}.x1.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.x1.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}@media (forced-colors: active){.x4{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx
<Switch {...label} defaultChecked />
<Switch {...label} />
<Switch {...label} disabled defaultChecked />
<Switch {...label} disabled />
```

:::details BasicSwitches.tsx（コードの全体、14行）
```tsx:BasicSwitches.tsx
import Switch from '@mui/material/Switch';

const label = { slotProps: { input: { 'aria-label': 'Switch demo' } } };

export default function BasicSwitches() {
  return (
    <div>
      <Switch {...label} defaultChecked />
      <Switch {...label} />
      <Switch {...label} disabled defaultChecked />
      <Switch {...label} disabled />
    </div>
  );
}
```
:::

## ラベル（Label）

`FormControlLabel`コンポーネントを使うと、`Switch`にラベルを付けられます。

デモ「SwitchLabels」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#label)）

```html-embed
<div class="mui-demo"><div class="x0"><label class="x1"><span class="x2"><span class="Mui-checked x3"><input role="switch" class="MuiSwitch-input x4" type="checkbox" checked="" style=""><span class="x5"></span></span><span class="MuiSwitch-track x6"></span></span><span class="MuiFormControlLabel-label x7">Label</span></label><label class="x1"><span class="x2"><span class="x3"><input required="" role="switch" class="MuiSwitch-input x4" type="checkbox" style=""><span class="x5"></span></span><span class="MuiSwitch-track x6"></span></span><div><span class="MuiFormControlLabel-label x7">Required</span><span aria-hidden="true"> *</span></div></label><label class="Mui-disabled x1"><span class="x2"><span class="Mui-disabled Mui-disabled Mui-disabled x3"><input disabled="" role="switch" class="MuiSwitch-input x4" type="checkbox" style=""><span class="x5"></span></span><span class="MuiSwitch-track x6"></span></span><span class="MuiFormControlLabel-label Mui-disabled x7">Disabled</span></label></div></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-100,#f5f5f5);--mui-palette-Switch-primaryDisabledColor:rgb(167,202,237);--mui-opacity-switchTrackDisabled:0.12;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-100:#f5f5f5;--mui-palette-grey-300:#e0e0e0;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-palette-Switch-defaultDisabledColor:var(--mui-palette-grey-600,#757575);--mui-palette-Switch-primaryDisabledColor:rgb(64,90,112);--mui-opacity-switchTrackDisabled:0.2;--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{display:flex;flex-direction:column;flex-wrap:wrap}.x1,.x3,.x2{display:inline-flex}.x1,.x3{align-items:center}.x1{vertical-align:middle;margin-left:-11px;margin-right:16px}.x3{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x2{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x4{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x5{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.x6{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.x7{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x1 .MuiFormControlLabel-label.Mui-disabled{color:var(--mui-palette-text-disabled)}.x3.Mui-checked{transform:translateX(20px)}.x3.Mui-disabled{color:var(--mui-palette-Switch-defaultDisabledColor)}.x3.Mui-checked+.MuiSwitch-track{opacity:0.5}.x3.Mui-disabled+.MuiSwitch-track{opacity:var(--mui-opacity-switchTrackDisabled)}.x3 .MuiSwitch-input{left:-100%;width:300%}.x3.Mui-checked{color:var(--mui-palette-primary-main)}.x3.Mui-checked.Mui-disabled{color:var(--mui-palette-Switch-primaryDisabledColor)}.x3.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}@media (forced-colors: active){.x6{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx
<FormGroup>
  <FormControlLabel control={<Switch defaultChecked />} label="Label" />
  <FormControlLabel required control={<Switch />} label="Required" />
  <FormControlLabel disabled control={<Switch />} label="Disabled" />
</FormGroup>
```

:::details SwitchLabels.tsx（コードの全体、13行）
```tsx:SwitchLabels.tsx
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';

export default function SwitchLabels() {
  return (
    <FormGroup>
      <FormControlLabel control={<Switch defaultChecked />} label="Label" />
      <FormControlLabel required control={<Switch />} label="Required" />
      <FormControlLabel disabled control={<Switch />} label="Disabled" />
    </FormGroup>
  );
}
```
:::

## 大きさ（Size）

スイッチの大きさを変えるには、`size`のpropを使います。

デモ「SwitchesSize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-switch/#size)）

```html-embed
<div class="mui-demo"><div><span class="x0"><span class="MuiSwitch-switchBase MuiSwitch-switchBase Mui-checked x1"><input role="switch" aria-label="Size switch demo" class="MuiSwitch-input x2" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb x3"></span></span><span class="MuiSwitch-track x4"></span></span><span class="x5"><span class="MuiSwitch-switchBase MuiSwitch-switchBase Mui-checked x1"><input role="switch" aria-label="Size switch demo" class="MuiSwitch-input x2" type="checkbox" checked="" style=""><span class="MuiSwitch-thumb x3"></span></span><span class="MuiSwitch-track x4"></span></span></div></div><style>:root{--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-primary-main:#1976d2;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-background-default:#fff;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-primary-main:#90caf9;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-background-default:#121212;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-switchTrack:0.3;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x5,.x0,.x1{display:inline-flex}.x5,.x0{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x0{width:40px;height:24px;padding:7px}.x1{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.x2{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x3{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.x4{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0 .MuiSwitch-thumb{width:16px;height:16px}.x0 .MuiSwitch-switchBase{padding:4px}.x0 .MuiSwitch-switchBase.Mui-checked{transform:translateX(16px)}.x1.Mui-checked{transform:translateX(20px)}.x1.Mui-checked+.MuiSwitch-track{opacity:0.5}.x1 .MuiSwitch-input{left:-100%;width:300%}.x1.Mui-checked{color:var(--mui-palette-primary-main)}.x1.Mui-checked+.MuiSwitch-track{background-color:var(--mui-palette-primary-main)}@media (forced-colors: active){.x4{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx
<Switch {...label} defaultChecked size="small" />
<Switch {...label} defaultChecked />
```

:::details SwitchesSize.tsx（コードの全体、12行）
```tsx:SwitchesSize.tsx
import Switch from '@mui/material/Switch';

const label = { slotProps: { input: { 'aria-label': 'Size switch demo' } } };

export default function SwitchesSize() {
  return (
    <div>
      <Switch {...label} defaultChecked size="small" />
      <Switch {...label} defaultChecked />
    </div>
  );
}
```
:::
