---
title: "部品：Stepper・Speed Dial（2/5）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Stepper](https://mui.com/material-ui/react-stepper/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

デモ「CustomizedSteppers」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#customized-horizontal-stepper)）

```html-embed
<div class="mui-demo"><div class="x0"><ol class="x1"><li class="Mui-completed x2"><span class="MuiStepLabel-alternativeLabel x3"><span class="Mui-completed MuiStepLabel-alternativeLabel x4"><div class="x5"><svg class="QontoStepIcon-completedIcon x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"></path></svg></div></span><span class="MuiStepLabel-alternativeLabel x7"><span class="Mui-completed MuiStepLabel-alternativeLabel x8">Select campaign settings</span></span></span></li><li class="x2"><div class="MuiStepConnector-alternativeLabel Mui-active x9"><span class="MuiStepConnector-line xa"></span></div><span class="MuiStepLabel-alternativeLabel x3"><span class="Mui-active MuiStepLabel-alternativeLabel x4"><div class="xb"><div class="QontoStepIcon-circle"></div></div></span><span class="MuiStepLabel-alternativeLabel x7"><span class="Mui-active MuiStepLabel-alternativeLabel x8">Create an ad group</span></span></span></li><li class="x2"><div class="MuiStepConnector-alternativeLabel x9"><span class="MuiStepConnector-line xa"></span></div><span class="MuiStepLabel-alternativeLabel x3"><span class="MuiStepLabel-alternativeLabel x4"><div class="x5"><div class="QontoStepIcon-circle"></div></div></span><span class="MuiStepLabel-alternativeLabel x7"><span class="MuiStepLabel-alternativeLabel x8">Create an ad</span></span></span></li></ol><ol class="x1"><li class="Mui-completed x2"><span class="MuiStepLabel-alternativeLabel x3"><span class="Mui-completed MuiStepLabel-alternativeLabel x4"><div class="xc"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6"></path></svg></div></span><span class="MuiStepLabel-alternativeLabel x7"><span class="Mui-completed MuiStepLabel-alternativeLabel x8">Select campaign settings</span></span></span></li><li class="x2"><div class="MuiStepConnector-alternativeLabel Mui-active xd"><span class="MuiStepConnector-line xa"></span></div><span class="MuiStepLabel-alternativeLabel x3"><span class="Mui-active MuiStepLabel-alternativeLabel x4"><div class="xe"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M22 9V7h-2v2h-2v2h2v2h2v-2h2V9zM8 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4m0 1c-2.67 0-8 1.34-8 4v3h16v-3c0-2.66-5.33-4-8-4m4.51-8.95C13.43 5.11 14 6.49 14 8s-.57 2.89-1.49 3.95C14.47 11.7 16 10.04 16 8s-1.53-3.7-3.49-3.95m4.02 9.78C17.42 14.66 18 15.7 18 17v3h2v-3c0-1.45-1.59-2.51-3.47-3.17"></path></svg></div></span><span class="MuiStepLabel-alternativeLabel x7"><span class="Mui-active MuiStepLabel-alternativeLabel x8">Create an ad group</span></span></span></li><li class="x2"><div class="MuiStepConnector-alternativeLabel xd"><span class="MuiStepConnector-line xa"></span></div><span class="MuiStepLabel-alternativeLabel x3"><span class="MuiStepLabel-alternativeLabel x4"><div class="xf"><svg class="x6" aria-hidden="true" viewBox="0 0 24 24"><path d="M21 3H3c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2m0 13H3V5h18z"></path></svg></div></span><span class="MuiStepLabel-alternativeLabel x7"><span class="MuiStepLabel-alternativeLabel x8">Create an ad</span></span></span></li></ol></div></div><style>:root{--mui-spacing:8px}:root,[data-theme="light"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-StepConnector-border:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-StepConnector-border:var(--mui-palette-grey-600,#757575);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x1,.x3{display:flex}.x0{flex-direction:column;width:100%}.x1{list-style:none;margin:0;padding:0;flex-direction:row;align-items:center;align-items:flex-start}.x3{align-items:center;flex-direction:column}.x2{flex:1;position:relative}.x4{flex-shrink:0;display:flex;padding-right:8px}.x5,.xb{color:#eaeaf0;display:flex;height:22px;align-items:center}.xb{color:#784af4}.x6{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x7{width:100%;color:var(--mui-palette-text-secondary)}.x8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block}.x9,.xd{flex:1 1 auto;position:absolute;top:12px;left:calc(-50% + 20px);right:calc(50% + 20px)}.xa{display:block;border-color:var(--mui-palette-StepConnector-border);border-top-style:solid;border-top-width:1px}.xf,.xc,.xe{background-color:#ccc;z-index:1;color:#fff;width:50px;height:50px;display:flex;border-radius:50%;justify-content:center;align-items:center}.xc,.xe{background-image:linear-gradient( 136deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)}.xe{box-shadow:0 4px 10px 0 rgba(0,0,0,.25)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x0>:not(style):not(style){margin:0}.x0>:not(style)~:not(style){margin-top:calc(4 * var(--mui-spacing))}.x4.MuiStepLabel-alternativeLabel{padding-right:0}.x5 .QontoStepIcon-completedIcon{color:#784af4;z-index:1;font-size:18px}.x5 .QontoStepIcon-circle{width:8px;height:8px;border-radius:50%;background-color:currentColor}*:where([data-theme="dark"]) .x5{color:#616161}.x7.MuiStepLabel-alternativeLabel{text-align:center}.x8.Mui-active,.x8.Mui-completed{color:var(--mui-palette-text-primary);font-weight:500}.x8.MuiStepLabel-alternativeLabel{margin-top:16px}.x9.MuiStepConnector-alternativeLabel{top:10px;left:calc(-50% + 16px);right:calc(50% + 16px)}.x9.Mui-active .MuiStepConnector-line{border-color:#784af4}.x9.Mui-completed .MuiStepConnector-line{border-color:#784af4}.x9 .MuiStepConnector-line{border-color:#eaeaf0;border-top-width:3px;border-radius:1px}*:where([data-theme="dark"]) .x9 .MuiStepConnector-line{border-color:#424242}.xb .QontoStepIcon-completedIcon{color:#784af4;z-index:1;font-size:18px}.xb .QontoStepIcon-circle{width:8px;height:8px;border-radius:50%;background-color:currentColor}*:where([data-theme="dark"]) .xb{color:#616161}*:where([data-theme="dark"]) .xc{background-color:#616161}.xd.MuiStepConnector-alternativeLabel{top:22px}.xd.Mui-active .MuiStepConnector-line{background-image:linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)}.xd.Mui-completed .MuiStepConnector-line{background-image:linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)}.xd .MuiStepConnector-line{height:3px;border:0;background-color:#eaeaf0;border-radius:1px}*:where([data-theme="dark"]) .xd .MuiStepConnector-line{background-color:#424242}*:where([data-theme="dark"]) .xe{background-color:#616161}*:where([data-theme="dark"]) .xf{background-color:#616161}</style>
```

```tsx
<Stepper alternativeLabel activeStep={1} connector={<QontoConnector />}>
  {steps.map((label) => (
    <Step key={label}>
      <StepLabel slots={{ stepIcon: QontoStepIcon }}>{label}</StepLabel>
    </Step>
  ))}
</Stepper>
<Stepper alternativeLabel activeStep={1} connector={<ColorlibConnector />}>
  {steps.map((label) => (
    <Step key={label}>
      <StepLabel slots={{ stepIcon: ColorlibStepIcon }}>{label}</StepLabel>
    </Step>
  ))}
</Stepper>
```

:::details CustomizedSteppers.tsx（コードの全体、183行）
```tsx:CustomizedSteppers.tsx
import * as React from 'react';
import { styled } from '@mui/material/styles';
import Stack from '@mui/material/Stack';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Check from '@mui/icons-material/Check';
import SettingsIcon from '@mui/icons-material/Settings';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import VideoLabelIcon from '@mui/icons-material/VideoLabel';
import StepConnector, { stepConnectorClasses } from '@mui/material/StepConnector';
import type { StepIconProps } from '@mui/material/StepIcon';

const QontoConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 10,
    left: 'calc(-50% + 16px)',
    right: 'calc(50% + 16px)',
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: '#784af4',
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: '#784af4',
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor: '#eaeaf0',
    borderTopWidth: 3,
    borderRadius: 1,
    ...theme.applyStyles('dark', {
      borderColor: theme.palette.grey[800],
    }),
  },
}));

const QontoStepIconRoot = styled('div')<{ ownerState: { active?: boolean } }>(
  ({ theme }) => ({
    color: '#eaeaf0',
    display: 'flex',
    height: 22,
    alignItems: 'center',
    '& .QontoStepIcon-completedIcon': {
      color: '#784af4',
      zIndex: 1,
      fontSize: 18,
    },
    '& .QontoStepIcon-circle': {
      width: 8,
      height: 8,
      borderRadius: '50%',
      backgroundColor: 'currentColor',
    },
    ...theme.applyStyles('dark', {
      color: theme.palette.grey[700],
    }),
    variants: [
      {
        props: ({ ownerState }) => ownerState.active,
        style: {
          color: '#784af4',
        },
      },
    ],
  }),
);

function QontoStepIcon(props: StepIconProps) {
  const { active, completed, className } = props;

  return (
    <QontoStepIconRoot ownerState={{ active }} className={className}>
      {completed ? (
        <Check className="QontoStepIcon-completedIcon" />
      ) : (
        <div className="QontoStepIcon-circle" />
      )}
    </QontoStepIconRoot>
  );
}

const ColorlibConnector = styled(StepConnector)(({ theme }) => ({
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 22,
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage:
        'linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)',
    },
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      backgroundImage:
        'linear-gradient( 95deg,rgb(242,113,33) 0%,rgb(233,64,87) 50%,rgb(138,35,135) 100%)',
    },
  },
  [`& .${stepConnectorClasses.line}`]: {
    height: 3,
    border: 0,
    backgroundColor: '#eaeaf0',
    borderRadius: 1,
    ...theme.applyStyles('dark', {
      backgroundColor: theme.palette.grey[800],
    }),
  },
}));

const ColorlibStepIconRoot = styled('div')<{
  ownerState: { completed?: boolean; active?: boolean };
}>(({ theme }) => ({
  backgroundColor: '#ccc',
  zIndex: 1,
  color: '#fff',
  width: 50,
  height: 50,
  display: 'flex',
  borderRadius: '50%',
  justifyContent: 'center',
  alignItems: 'center',
  ...theme.applyStyles('dark', {
    backgroundColor: theme.palette.grey[700],
  }),
  variants: [
    {
      props: ({ ownerState }) => ownerState.active,
      style: {
        backgroundImage:
          'linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%)',
        boxShadow: '0 4px 10px 0 rgba(0,0,0,.25)',
      },
    },
    {
      props: ({ ownerState }) => ownerState.completed,
      style: {
        backgroundImage:
          'linear-gradient( 136deg, rgb(242,113,33) 0%, rgb(233,64,87) 50%, rgb(138,35,135) 100%)',
      },
    },
  ],
}));

function ColorlibStepIcon(props: StepIconProps) {
  const { active, completed, className } = props;

  const icons: { [index: string]: React.ReactElement<unknown> } = {
    1: <SettingsIcon />,
    2: <GroupAddIcon />,
    3: <VideoLabelIcon />,
  };

  return (
    <ColorlibStepIconRoot ownerState={{ completed, active }} className={className}>
      {icons[String(props.icon)]}
    </ColorlibStepIconRoot>
  );
}

const steps = ['Select campaign settings', 'Create an ad group', 'Create an ad'];

export default function CustomizedSteppers() {
  return (
    <Stack sx={{ width: '100%' }} spacing={4}>
      <Stepper alternativeLabel activeStep={1} connector={<QontoConnector />}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel slots={{ stepIcon: QontoStepIcon }}>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      <Stepper alternativeLabel activeStep={1} connector={<ColorlibConnector />}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel slots={{ stepIcon: ColorlibStepIcon }}>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </Stack>
  );
}
```
:::

## 縦のステッパー（Vertical stepper）

縦のステッパーは、幅の狭い画面に向けて作られていて、モバイルに向いています。横のステッパーの機能はすべて実装できます。

デモ「VerticalLinearStepper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#vertical-stepper)）

```html-embed
<div class="mui-demo"><div class="x1"><ol class="x2"><li><span class="x3"><span class="Mui-active x4"><svg class="Mui-active x5" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="x6" x="12" y="12" text-anchor="middle" dominant-baseline="central">1</text></svg></span><span class="x7"><span class="Mui-active x8">Select campaign settings</span></span></span><div class="x9"><div class="xa" style="min-height: 0px;"><div class="xb"><div class="xc"><p class="xd">For each ad campaign that you create, you can control how much
              you're willing to spend on clicks and conversions, which networks
              and geographical locations you want your ads to show on, and more.</p><div class="xe"><span class="x0" role="button" style="text-align: center;">Continue</span></div></div></div></div></div></li><li><div class="Mui-disabled xf"><span class="xg"></span></div><span class="Mui-disabled x3"><span class="Mui-disabled x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="x6" x="12" y="12" text-anchor="middle" dominant-baseline="central">2</text></svg></span><span class="x7"><span class="Mui-disabled x8">Create an ad group</span></span></span><div class="x9"></div></li><li><div class="Mui-disabled xf"><span class="xg"></span></div><span class="Mui-disabled x3"><span class="Mui-disabled x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="x6" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="x7"><span class="Mui-disabled x8">Create an ad</span><span class="xh">Last step</span></span></span><div class="xi"></div></li></ol></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);--mui-palette-StepConnector-border:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-StepContent-border:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);--mui-palette-StepConnector-border:var(--mui-palette-grey-600,#757575);--mui-palette-StepContent-border:var(--mui-palette-grey-600,#757575);color-scheme:dark}.x0{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin-bottom:0px;margin-left:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2);margin-top:var(--mui-spacing);margin-right:var(--mui-spacing)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{max-width:400px}.x2,.x3,.xb{display:flex}.x2{list-style:none;margin:0;padding:0;flex-direction:column}.x3{align-items:center;text-align:left;padding:8px 0}.xb{width:100%}.x4{flex-shrink:0;display:flex;padding-right:8px}.x5{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;display:block;color:var(--mui-palette-text-disabled)}.x6{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}.xc,.x7{width:100%}.x7{color:var(--mui-palette-text-secondary)}.x8{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block}.x9,.xi{margin-left:12px;padding-left:20px;padding-right:8px;border-left:1px solid var(--mui-palette-StepContent-border)}.xi{border-left:none}.xa{height:0;overflow:hidden;height:auto;overflow:visible}.xd,.xh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xd{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xh{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.xe{margin-bottom:calc(2 * var(--mui-spacing))}.xf{flex:1 1 auto;margin-left:12px}.xg{display:block;border-color:var(--mui-palette-StepConnector-border);border-left-style:solid;border-left-width:1px;min-height:24px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5.Mui-active{color:var(--mui-palette-primary-main)}.x8.Mui-active{color:var(--mui-palette-text-primary);font-weight:500}.x0.Mui-disabled{color:var(--mui-palette-action-disabled)}.x0.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}</style>
```

:::details VerticalLinearStepper.tsx（コード、134行）
```tsx:VerticalLinearStepper.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import StepContent from '@mui/material/StepContent';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

const steps = [
  {
    label: 'Select campaign settings',
    description: `For each ad campaign that you create, you can control how much
              you're willing to spend on clicks and conversions, which networks
              and geographical locations you want your ads to show on, and more.`,
  },
  {
    label: 'Create an ad group',
    description:
      'An ad group contains one or more ads which target a shared set of keywords.',
  },
  {
    label: 'Create an ad',
    description: `Try out different ad text to see what brings in the most customers,
              and learn how to enhance your ads using features like ad extensions.
              If you run into any problems with your ads, find out how to tell if
              they're running and how to resolve approval issues.`,
  },
];

export default function VerticalLinearStepper() {
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const previousActiveStepRef = React.useRef(activeStep);
  const continueButtonRef = React.useRef<HTMLButtonElement>(null);
  const backButtonRef = React.useRef<HTMLButtonElement>(null);
  const resetButtonRef = React.useRef<HTMLButtonElement>(null);

  // Manage focus when the active step changes.
  React.useEffect(() => {
    const previousActiveStep = previousActiveStepRef.current;
    previousActiveStepRef.current = activeStep;

    // The step didn't change, for example on mount. Leave the focus where it is.
    if (previousActiveStep === activeStep) {
      return;
    }

    // If the user is going forward.
    if (previousActiveStep < activeStep) {
      if (activeStep === steps.length) {
        // If the user has completed all steps and hits "Finish", focus the "Reset" button.
        resetButtonRef.current!.focus();
      } else {
        // Focus the "Continue" button otherwise.
        continueButtonRef.current!.focus();
      }
      return;
    }
    // Otherwise, the user is going back.

    if (activeStep === 0) {
      // If the user hit "Back" on the second step, or hit "Reset", focus the "Continue" button.
      continueButtonRef.current!.focus();
      return;
    }

    // Focus the "Back" button otherwise.
    backButtonRef.current!.focus();
  }, [activeStep]);

  return (
    <Box sx={{ maxWidth: 400 }}>
      <Stepper activeStep={activeStep} orientation="vertical">
        {steps.map((step, index) => (
          <Step key={step.label}>
            <StepLabel
              optional={
                index === steps.length - 1 ? (
                  <Typography variant="caption">Last step</Typography>
                ) : null
              }
            >
              {step.label}
            </StepLabel>
            <StepContent>
              <Typography>{step.description}</Typography>
              <Box sx={{ mb: 2 }}>
                <Button
                  variant="contained"
                  onClick={handleNext}
                  sx={{ mt: 1, mr: 1 }}
                  ref={continueButtonRef}
                >
                  {index === steps.length - 1 ? 'Finish' : 'Continue'}
                </Button>
                {index !== 0 && (
                  <Button
                    onClick={handleBack}
                    sx={{ mt: 1, mr: 1 }}
                    ref={backButtonRef}
                  >
                    Back
                  </Button>
                )}
              </Box>
            </StepContent>
          </Step>
        ))}
      </Stepper>
      {activeStep === steps.length && (
        <Paper square elevation={0} sx={{ p: 3 }}>
          <Typography>All steps completed - you&apos;re finished</Typography>
          <Button onClick={handleReset} sx={{ mt: 1, mr: 1 }} ref={resetButtonRef}>
            Reset
          </Button>
        </Paper>
      )}
    </Box>
  );
}
```
:::

### ラベルを下に置く（Alternative label）

縦の`Stepper`コンポーネントで`alternativeLabel`のpropを使うと、ラベルと内容の配置を逆にできます。

デモ「VerticalLinearAlternativeLabelStepper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#alternative-label-2)）

```html-embed
<div class="mui-demo"><div class="x2"><ol class="x3"><li class="x4"><span class="MuiStepLabel-alternativeLabel x5"><span class="Mui-active MuiStepLabel-alternativeLabel x6"><svg class="Mui-active x7" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="x8" x="12" y="12" text-anchor="middle" dominant-baseline="central">1</text></svg></span><span class="MuiStepLabel-alternativeLabel x9"><span class="Mui-active MuiStepLabel-alternativeLabel xa">Select campaign settings</span></span></span><div class="xb"><div class="xc" style="min-height: 0px;"><div class="xd"><div class="xe"><p class="xf">For each ad campaign that you create, you can control how much
              you're willing to spend on clicks and conversions, which networks
              and geographical locations you want your ads to show on, and more.</p><div class="xg"><span class="x0" role="button" style="text-align: center;">Continue</span><span class="Mui-disabled x1" role="button" style="text-align: center;">Back</span></div></div></div></div></div></li><li class="x4"><div class="Mui-disabled xh"><span class="xi"></span></div><span class="Mui-disabled MuiStepLabel-alternativeLabel x5"><span class="Mui-disabled MuiStepLabel-alternativeLabel x6"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="x8" x="12" y="12" text-anchor="middle" dominant-baseline="central">2</text></svg></span><span class="MuiStepLabel-alternativeLabel x9"><span class="Mui-disabled MuiStepLabel-alternativeLabel xa">Create an ad group</span></span></span><div class="xb"></div></li><li class="x4"><div class="Mui-disabled xh"><span class="xi"></span></div><span class="Mui-disabled MuiStepLabel-alternativeLabel x5"><span class="Mui-disabled MuiStepLabel-alternativeLabel x6"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="x8" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="MuiStepLabel-alternativeLabel x9"><span class="Mui-disabled MuiStepLabel-alternativeLabel xa">Create an ad</span><span class="xj">Last step</span></span></span><div class="xk"></div></li></ol></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-0:none;--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-action-disabledBackground:rgba(0,0,0,0.12);--mui-palette-StepConnector-border:var(--mui-palette-grey-400,#bdbdbd);--mui-palette-StepContent-border:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-action-disabledBackground:rgba(255,255,255,0.12);--mui-palette-StepConnector-border:var(--mui-palette-grey-600,#757575);--mui-palette-StepContent-border:var(--mui-palette-grey-600,#757575);color-scheme:dark}.x0,.x1{--variant-textColor:var(--mui-palette-primary-main);--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin-bottom:0px;margin-left:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px}.x0{padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2);margin-top:var(--mui-spacing);margin-right:var(--mui-spacing)}.x1{border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg);margin-top:var(--mui-spacing);margin-right:var(--mui-spacing)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{max-width:400px}.x3,.x4,.x5,.xd{display:flex}.x3{list-style:none;margin:0;padding:0;flex-direction:column;align-items:flex-start;align-items:flex-end}.x4{flex-direction:column}.x5{align-items:center;text-align:left;padding:8px 0;flex-direction:column;flex-direction:row-reverse}.xd{width:100%}.x6{flex-shrink:0;display:flex;padding-right:8px;padding-right:0;padding-left:8px}.x7{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;display:block;color:var(--mui-palette-text-disabled)}.x8{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}.xe,.x9{width:100%}.x9{color:var(--mui-palette-text-secondary)}.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block}.xb,.xk{margin-left:12px;padding-left:20px;padding-right:8px;border-left:1px solid var(--mui-palette-StepContent-border)}.xb{margin-left:0;margin-right:12px;padding-left:8px;padding-right:20px;border-left:none;border-right:1px solid var(--mui-palette-StepContent-border);text-align:right}.xk{border-left:none;margin-left:0;margin-right:12px;padding-left:8px;padding-right:20px;border-left:none;border-right:1px solid var(--mui-palette-StepContent-border);border-right:none;text-align:right}.xc{height:0;overflow:hidden;height:auto;overflow:visible}.xf,.xj{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xf{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xj{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.xg{margin-bottom:calc(2 * var(--mui-spacing))}.xh{flex:1 1 auto;margin-left:12px;margin-left:auto;margin-right:12px}.xi{display:block;border-color:var(--mui-palette-StepConnector-border);border-left-style:solid;border-left-width:1px;min-height:24px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x6.MuiStepLabel-alternativeLabel{padding-right:0}.x7.Mui-active{color:var(--mui-palette-primary-main)}.x9.MuiStepLabel-alternativeLabel{text-align:center}.x9.MuiStepLabel-alternativeLabel{text-align:right}.xa.Mui-active{color:var(--mui-palette-text-primary);font-weight:500}.xa.MuiStepLabel-alternativeLabel{margin-top:16px}.xa.MuiStepLabel-alternativeLabel{margin-top:0}.x0.Mui-disabled{color:var(--mui-palette-action-disabled)}.x0.Mui-disabled{color:var(--mui-palette-action-disabled);box-shadow:var(--mui-shadows-0);background-color:var(--mui-palette-action-disabledBackground)}.x1.Mui-disabled{color:var(--mui-palette-action-disabled)}</style>
```

:::details VerticalLinearAlternativeLabelStepper.tsx（コード、93行）
```tsx:VerticalLinearAlternativeLabelStepper.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import StepContent from '@mui/material/StepContent';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';

const steps = [
  {
    label: 'Select campaign settings',
    description: `For each ad campaign that you create, you can control how much
              you're willing to spend on clicks and conversions, which networks
              and geographical locations you want your ads to show on, and more.`,
  },
  {
    label: 'Create an ad group',
    description:
      'An ad group contains one or more ads which target a shared set of keywords.',
  },
  {
    label: 'Create an ad',
    description: `Try out different ad text to see what brings in the most customers,
              and learn how to enhance your ads using features like ad extensions.
              If you run into any problems with your ads, find out how to tell if
              they're running and how to resolve approval issues.`,
  },
];

export default function VerticalLinearAlternativeLabelStepper() {
  const [activeStep, setActiveStep] = React.useState(0);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  return (
    <Box sx={{ maxWidth: 400 }}>
      <Stepper activeStep={activeStep} orientation="vertical" alternativeLabel>
        {steps.map((step, index) => (
          <Step key={step.label}>
            <StepLabel
              optional={
                index === steps.length - 1 ? (
                  <Typography variant="caption">Last step</Typography>
                ) : null
              }
            >
              {step.label}
            </StepLabel>
            <StepContent sx={{ textAlign: 'right' }}>
              <Typography>{step.description}</Typography>
              <Box sx={{ mb: 2 }}>
                <Button
                  variant="contained"
                  onClick={handleNext}
                  sx={{ mt: 1, mr: 1 }}
                >
                  {index === steps.length - 1 ? 'Finish' : 'Continue'}
                </Button>
                <Button
                  disabled={index === 0}
                  onClick={handleBack}
                  sx={{ mt: 1, mr: 1 }}
                >
                  Back
                </Button>
              </Box>
            </StepContent>
          </Step>
        ))}
      </Stepper>
      {activeStep === steps.length && (
        <Paper square elevation={0} sx={{ p: 3 }}>
          <Typography>All steps completed - you&apos;re finished</Typography>
          <Button onClick={handleReset} sx={{ mt: 1, mr: 1 }}>
            Reset
          </Button>
        </Paper>
      )}
    </Box>
  );
}
```
:::

## トランジション（Transition）

`StepContent`は、既定で[Collapse](https://mui.com/material-ui/transitions/#collapse)を使います。ほかのトランジションに替えたり、トランジションにpropsを渡したりするには、`slots.transition`と`slotProps.transition`を使います。

## 性能（Performance）

ステップの内容は、閉じるとアンマウントされます。内容を検索エンジンに読ませたい場合や、操作への応答の速さを保ちつつ重いコンポーネントのツリーをモーダルの中でレンダーしたい場合は、次のようにしてステップをマウントしたままにするとよいでしょう。

```jsx
<StepContent slotProps={{ transition: { unmountOnExit: false } }} />
```

## モバイルのステッパー（Mobile stepper）

このコンポーネントは、モバイルの端末に合った小さなステッパーを実装します。機能は縦のステッパーより限られています。元になった考え方は、[モバイルのステップ](https://m1.material.io/components/steppers.html#steppers-types-of-steps)を参照してください。

モバイルのステッパーは、ステップの進み具合を表示する3つのバリアントに対応しています。文、点、進捗バーです。

### 文（Text）

いまのステップとステップの総数を文で表示します。
