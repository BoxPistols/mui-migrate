---
title: "部品：Stepper・Speed Dial（1/5）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので5章に分けています（これは1章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Stepper](https://mui.com/material-ui/react-stepper/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

# ステッパー（Stepper）

ステッパーは、番号の付いたステップで進み具合を伝えます。ウィザードのような作業の流れを作れます。

ステッパーは、論理的に並んだ番号つきのステップで進み具合を表示します。ナビゲーションに使うこともできます。ステップが保存されたあとに、一時的なフィードバックのメッセージを表示することもあります。

- ステップの種類：編集できる、編集できない、モバイル、任意
- ステッパーの種類：横、縦、線形、非線形

:::message
【この本の注釈】このページの要点
- ステッパーは`Stepper`・`Step`・`StepLabel`を基本に、`StepContent`・`StepButton`などを組み合わせて作ります
- いまのステップは`activeStep`（0から数える）で渡し、向きは`orientation`で決めます
- 非線形のステッパーでは、どのステップが完了したかを自分で管理します
- 小さな画面向けには、文・点・進捗バーで進み具合を示す`MobileStepper`があります
:::

:::message
このコンポーネントは、[Material Designのガイドライン](https://m2.material.io/)には載らなくなりましたが、Material UIは今後も対応を続けます。
:::

## はじめに（Introduction）

Stepperコンポーネントは、論理的に並んだ番号つきのステップで進み具合を表示します。デスクトップとモバイルの表示領域に合わせて、横と縦の向きに対応しています。

ステッパーは、関連するコンポーネントの集まりで作られています。

- Stepper：ステップを入れるコンテナー。
- Step：並びの中の1つのステップ。
- Step Label：Stepのラベル。
- Step Content：Stepの任意の内容。
- Step Button：Stepの任意のボタン。
- Step Icon：Stepの任意のアイコン。
- Step Connector：Stepの間をつなぐ、任意でカスタマイズできる線。

## 基本（Basics）

```jsx
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
```

## 横のステッパー（Horizontal stepper）

横のステッパーは、あるステップの内容が前のステップに依存するときに向いています。

横のステッパーでは、長いステップの名前を使わないでください。

### 線形（Linear）

線形のステッパーでは、利用者は順番どおりにステップを完了します。

`Stepper`は、いまのステップの番号（0から数える）を`activeStep`のpropに渡して制御できます。`Stepper`の向きは`orientation`のpropで決めます。

この例では、2つめの`Step`コンポーネントに`optional`のpropを付けて、任意のステップの使い方も示しています。任意のステップがいつ飛ばされたかは、自分で管理する点に注意してください。あるステップについてそれを判断したら、`completed={false}`を設定し、いまのステップの番号が任意のステップを過ぎていても、実際には完了していないことを示す必要があります。

デモ「HorizontalLinearStepper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#linear)）

```html-embed
<div class="mui-demo"><div class="x2"><ol class="x3"><li class="x4"><span class="x5"><span class="Mui-active x6"><svg class="Mui-active x7" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="x8" x="12" y="12" text-anchor="middle" dominant-baseline="central">1</text></svg></span><span class="x9"><span class="Mui-active xa">Select campaign settings</span></span></span></li><li class="xb"><div class="Mui-disabled xc"><span class="xd"></span></div><span class="Mui-disabled x5"><span class="Mui-disabled x6"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="x8" x="12" y="12" text-anchor="middle" dominant-baseline="central">2</text></svg></span><span class="x9"><span class="Mui-disabled xa">Create an ad group</span><span class="xe">Optional</span></span></span></li><li class="xf"><div class="Mui-disabled xc"><span class="xd"></span></div><span class="Mui-disabled x5"><span class="Mui-disabled x6"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="x8" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="x9"><span class="Mui-disabled xa">Create an ad</span></span></span></li></ol><p class="xg">Step 1</p><div class="xh"><span class="Mui-disabled x0" role="button" style="text-align: center;">Back</span><div class="xi"></div><span class="x1" role="button" style="text-align: center;">Next</span></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-StepConnector-border:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-StepConnector-border:var(--mui-palette-grey-600,#757575);color-scheme:dark}.x0{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin-top:0px;margin-bottom:0px;margin-left:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;background-color:var(--variant-textBg);color:inherit;margin-right:var(--mui-spacing)}.x1{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2,.x9{width:100%}.x9{color:var(--mui-palette-text-secondary)}.x3,.x5,.xh{display:flex}.x3{list-style:none;margin:0;padding:0;flex-direction:row;align-items:center;gap:8px}.x5{align-items:center}.xh{flex-direction:row;padding-top:calc(2 * var(--mui-spacing))}.x4{padding-left:8px}.x6{flex-shrink:0;display:flex;padding-right:8px}.x7{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;display:block;color:var(--mui-palette-text-disabled)}.x8{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}.xa{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block}.xc,.xi,.xb{flex:1 1 auto}.xb{display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}.xd{display:block;border-color:var(--mui-palette-StepConnector-border);border-top-style:solid;border-top-width:1px}.xe,.xg{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.xe{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em}.xg{font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-top:calc(2 * var(--mui-spacing));margin-bottom:var(--mui-spacing)}.xf{padding-right:8px;flex:1 1 auto;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x7.Mui-active{color:var(--mui-palette-primary-main)}.xa.Mui-active{color:var(--mui-palette-text-primary);font-weight:500}.x0.Mui-disabled{color:var(--mui-palette-action-disabled)}.x1.Mui-disabled{color:var(--mui-palette-action-disabled)}</style>
```

:::details HorizontalLinearStepper.tsx（コード、143行）
```tsx:HorizontalLinearStepper.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const steps = ['Select campaign settings', 'Create an ad group', 'Create an ad'];

export default function HorizontalLinearStepper() {
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set<number>());

  const isStepOptional = React.useCallback((step: number) => {
    return step === 1;
  }, []);

  const isStepSkipped = (step: number) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  const previousActiveStepRef = React.useRef(activeStep);
  const resetButtonRef = React.useRef<HTMLButtonElement>(null);
  const nextButtonRef = React.useRef<HTMLButtonElement>(null);

  // Manage focus when the active step changes.
  React.useEffect(() => {
    const previousActiveStep = previousActiveStepRef.current;
    previousActiveStepRef.current = activeStep;

    if (activeStep === steps.length) {
      // If the user has completed all steps and hits "Finish", focus the "Reset" button.
      resetButtonRef.current!.focus();
      return;
    }
    if (activeStep === 0 && previousActiveStep === steps.length) {
      // If the user has completed all steps and hits "Reset", focus the "Next" button.
      nextButtonRef.current!.focus();
      return;
    }
    if (isStepOptional(previousActiveStep) && !isStepOptional(activeStep)) {
      // If the user hits "Skip" and the next step is not optional, focus the "Next" button.
      nextButtonRef.current!.focus();
    }
  }, [activeStep, isStepOptional]);

  return (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={activeStep}>
        {steps.map((label, index) => {
          const stepProps: { completed?: boolean } = {};
          const labelProps: {
            optional?: React.ReactNode;
          } = {};
          if (isStepOptional(index)) {
            labelProps.optional = (
              <Typography variant="caption">Optional</Typography>
            );
          }
          if (isStepSkipped(index)) {
            stepProps.completed = false;
          }
          return (
            <Step key={label} {...stepProps}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
      {activeStep === steps.length ? (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>
            All steps completed - you&apos;re finished
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Box sx={{ flex: '1 1 auto' }} />
            <Button onClick={handleReset} ref={resetButtonRef}>
              Reset
            </Button>
          </Box>
        </React.Fragment>
      ) : (
        <React.Fragment>
          <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {isStepOptional(activeStep) && (
              <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                Skip
              </Button>
            )}
            <Button onClick={handleNext} ref={nextButtonRef}>
              {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
            </Button>
          </Box>
        </React.Fragment>
      )}
    </Box>
  );
}
```
:::

### 非線形（Non-linear）

非線形のステッパーでは、利用者は複数のステップの流れのどこからでも入れます。

この例は通常の横のステッパーに似ていますが、`activeStep`のpropに応じてステップが自動で`disabled={true}`になることはありません。

ここでの`StepButton`は、クリックできるステップのラベルと、`completed`のフラグの設定を示しています。ただし、ステップには順番に関係なく入れるので、すべてのステップがいつ完了したか（そもそも完了する必要があるか）は、自分の実装で判断します。

操作できるステップは、ある区画の内容の更新を制御します。アクセシビリティの観点では、各`StepButton`に、内容の区画の要素を指す`aria-controls`の属性が要るということです。

デモ「HorizontalNonLinearStepper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#non-linear)）

```html-embed
<div class="mui-demo"><div class="x3"><ol class="x4" role="tablist" aria-orientation="horizontal"><li class="x5" role="presentation"><span class="x6" aria-selected="true" aria-posinset="1" aria-setsize="3" role="tab" aria-controls="stepper-content" color="inherit" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><span class="x7"><span class="Mui-active x8"><svg class="Mui-active x9" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="xa" x="12" y="12" text-anchor="middle" dominant-baseline="central">1</text></svg></span><span class="xb"><span class="Mui-active xc">Select campaign settings</span></span></span></span></li><li class="xd" role="presentation"><div class="xe"><span class="xf"></span></div><span class="x6" aria-selected="false" aria-posinset="2" aria-setsize="3" role="tab" aria-controls="stepper-content" color="inherit" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><span class="x7"><span class="x8"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="xa" x="12" y="12" text-anchor="middle" dominant-baseline="central">2</text></svg></span><span class="xb"><span class="xc">Create an ad group</span></span></span></span></li><li class="xg" role="presentation"><div class="xe"><span class="xf"></span></div><span class="x6" aria-selected="false" aria-posinset="3" aria-setsize="3" role="tab" aria-controls="stepper-content" color="inherit" style="font-family: Arial; font-size: 13.3333px; line-height: normal; letter-spacing: normal; text-align: center;"><span class="x7"><span class="x8"><svg class="x9" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="xa" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="xb"><span class="xc">Create an ad</span></span></span></span></li></ol><div id="stepper-content"><p class="xh">Step 1</p><div class="xi"><span class="Mui-disabled x0" role="button" style="text-align: center;">Back</span><div class="xj"></div><span class="x1" role="button" style="text-align: center;">Next</span><span class="x2" role="button" style="text-align: center;">Complete Step</span></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-action-disabled:rgba(0,0,0,0.26);--mui-palette-StepConnector-border:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-action-disabled:rgba(255,255,255,0.3);--mui-palette-StepConnector-border:var(--mui-palette-grey-600,#757575);color-scheme:dark}.x0,.x6{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box}.x0{margin-top:0px;margin-bottom:0px;margin-left:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;background-color:var(--variant-textBg);color:inherit;margin-right:var(--mui-spacing)}.x6{background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;width:100%;padding:24px 16px;margin:-24px -16px;box-sizing:content-box}.x1,.x2{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box}.x1{margin-top:0px;margin-bottom:0px;margin-left:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg);margin-right:var(--mui-spacing)}.x2{margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}.x3,.xb{width:100%}.xb{color:var(--mui-palette-text-secondary)}.x4,.x7,.xi{display:flex}.x4{list-style:none;margin:0;padding:0;flex-direction:row;align-items:center;gap:8px}.x7{align-items:center}.xi{flex-direction:row;padding-top:calc(2 * var(--mui-spacing))}.x5{padding-left:8px}.x8{flex-shrink:0;display:flex;padding-right:8px}.x9{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;display:block;color:var(--mui-palette-text-disabled)}.xa{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}.xc{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block}.xe,.xj,.xd{flex:1 1 auto}.xd{display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}.xf{display:block;border-color:var(--mui-palette-StepConnector-border);border-top-style:solid;border-top-width:1px}.xg{padding-right:8px;flex:1 1 auto;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}.xh{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;margin-top:calc(2 * var(--mui-spacing));margin-bottom:var(--mui-spacing);padding-top:var(--mui-spacing);padding-bottom:var(--mui-spacing)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x9.Mui-active{color:var(--mui-palette-primary-main)}.xc.Mui-active{color:var(--mui-palette-text-primary);font-weight:500}.x0.Mui-disabled{color:var(--mui-palette-action-disabled)}.x1.Mui-disabled{color:var(--mui-palette-action-disabled)}.x2.Mui-disabled{color:var(--mui-palette-action-disabled)}</style>
```

:::details HorizontalNonLinearStepper.tsx（コード、150行）
```tsx:HorizontalNonLinearStepper.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepButton from '@mui/material/StepButton';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const steps = ['Select campaign settings', 'Create an ad group', 'Create an ad'];

export default function HorizontalNonLinearStepper() {
  const [activeStep, setActiveStep] = React.useState(0);
  const [completed, setCompleted] = React.useState<{
    [k: number]: boolean;
  }>({});

  const totalSteps = steps.length;
  const completedSteps = Object.keys(completed).length;
  const isLastStep = activeStep === totalSteps - 1;
  const allStepsCompleted = completedSteps === totalSteps;

  const handleNext = () => {
    const newActiveStep =
      isLastStep && !allStepsCompleted
        ? // It's the last step, but not all steps have been completed,
          // find the first step that has not been completed
          steps.findIndex((_step, i) => !(i in completed))
        : activeStep + 1;
    setActiveStep(newActiveStep);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleStep = (step: number) => () => {
    setActiveStep(step);
  };

  const handleComplete = () => {
    setCompleted({
      ...completed,
      [activeStep]: true,
    });
    handleNext();
  };

  const handleReset = () => {
    setActiveStep(0);
    setCompleted({});
  };

  const resetButtonRef = React.useRef<HTMLButtonElement>(null);
  const nextButtonRef = React.useRef<HTMLButtonElement>(null);
  const previousActiveStepRef = React.useRef(activeStep);
  const previousCompletedRef = React.useRef(completed);

  // Manage focus when the completed steps change.
  React.useEffect(() => {
    const previousCompleted = previousCompletedRef.current;
    previousCompletedRef.current = completed;

    if (allStepsCompleted) {
      // If the user has completed all steps and hits "Finish", focus the "Reset" button.
      resetButtonRef.current!.focus();
      return;
    }

    if (
      Object.keys(completed).length === 0 &&
      Object.keys(previousCompleted).length !== 0
    ) {
      // If the user has completed all steps and hits "Reset", focus the "Next" button.
      nextButtonRef.current!.focus();
    }
  }, [completed, allStepsCompleted]);

  // Manage focus when the active step changes.
  React.useEffect(() => {
    if (activeStep === 0 && previousActiveStepRef.current === 1) {
      // If the user navigated to first step via "Back" button, focus the "Next" button.
      nextButtonRef.current!.focus();
    }

    previousActiveStepRef.current = activeStep;
  }, [activeStep]);

  return (
    <Box sx={{ width: '100%' }}>
      <Stepper nonLinear activeStep={activeStep}>
        {steps.map((label, index) => (
          <Step key={label} completed={completed[index]}>
            <StepButton
              aria-controls="stepper-content"
              color="inherit"
              onClick={handleStep(index)}
            >
              {label}
            </StepButton>
          </Step>
        ))}
      </Stepper>
      <div id="stepper-content">
        {allStepsCompleted ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleReset} ref={resetButtonRef}>
                Reset
              </Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1, py: 1 }}>
              Step {activeStep + 1}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleNext} sx={{ mr: 1 }} ref={nextButtonRef}>
                Next
              </Button>
              {activeStep !== steps.length &&
                (completed[activeStep] ? (
                  <Typography variant="caption" sx={{ display: 'inline-block' }}>
                    Step {activeStep + 1} already completed
                  </Typography>
                ) : (
                  <Button onClick={handleComplete}>
                    {completedSteps === totalSteps - 1 ? 'Finish' : 'Complete Step'}
                  </Button>
                ))}
            </Box>
          </React.Fragment>
        )}
      </div>
    </Box>
  );
}
```
:::

### ラベルを下に置く（Alternative label）

`Stepper`コンポーネントに`alternativeLabel`のpropを設定すると、ラベルをステップのアイコンの下に置けます。

デモ「HorizontalLinearAlternativeLabelStepper」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#alternative-label)）

```html-embed
<div class="mui-demo"><div class="x0"><ol class="x1"><li class="Mui-completed x2"><span class="MuiStepLabel-alternativeLabel x3"><span class="Mui-completed MuiStepLabel-alternativeLabel x4"><svg class="Mui-completed x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm-2 17l-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8l-9 9z"></path></svg></span><span class="MuiStepLabel-alternativeLabel x6"><span class="Mui-completed MuiStepLabel-alternativeLabel x7">Select master blaster campaign settings</span></span></span></li><li class="x2"><div class="Mui-active x8"><span class="x9"></span></div><span class="MuiStepLabel-alternativeLabel x3"><span class="Mui-active MuiStepLabel-alternativeLabel x4"><svg class="Mui-active x5" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="xa" x="12" y="12" text-anchor="middle" dominant-baseline="central">2</text></svg></span><span class="MuiStepLabel-alternativeLabel x6"><span class="Mui-active MuiStepLabel-alternativeLabel x7">Create an ad group</span></span></span></li><li class="x2"><div class="x8"><span class="x9"></span></div><span class="MuiStepLabel-alternativeLabel x3"><span class="MuiStepLabel-alternativeLabel x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="xa" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="MuiStepLabel-alternativeLabel x6"><span class="MuiStepLabel-alternativeLabel x7">Create an ad</span></span></span></li></ol></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-StepConnector-border:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-StepConnector-border:var(--mui-palette-grey-600,#757575);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x6{width:100%}.x6{color:var(--mui-palette-text-secondary)}.x1,.x3{display:flex}.x1{list-style:none;margin:0;padding:0;flex-direction:row;align-items:center;align-items:flex-start}.x3{align-items:center;flex-direction:column}.x2{flex:1;position:relative}.x4{flex-shrink:0;display:flex;padding-right:8px}.x5{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;display:block;color:var(--mui-palette-text-disabled)}.x7{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block}.x8{flex:1 1 auto;position:absolute;top:12px;left:calc(-50% + 20px);right:calc(50% + 20px)}.x9{display:block;border-color:var(--mui-palette-StepConnector-border);border-top-style:solid;border-top-width:1px}.xa{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4.MuiStepLabel-alternativeLabel{padding-right:0}.x5.Mui-completed,.x5.Mui-active{color:var(--mui-palette-primary-main)}.x6.MuiStepLabel-alternativeLabel{text-align:center}.x7.Mui-active,.x7.Mui-completed{color:var(--mui-palette-text-primary);font-weight:500}.x7.MuiStepLabel-alternativeLabel{margin-top:16px}</style>
```

```tsx
<Stepper activeStep={1} alternativeLabel>
  {steps.map((label) => (
    <Step key={label}>
      <StepLabel>{label}</StepLabel>
    </Step>
  ))}
</Stepper>
```

:::details HorizontalLinearAlternativeLabelStepper.tsx（コードの全体、24行）
```tsx:HorizontalLinearAlternativeLabelStepper.tsx
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';

const steps = [
  'Select master blaster campaign settings',
  'Create an ad group',
  'Create an ad',
];

export default function HorizontalLinearAlternativeLabelStepper() {
  return (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={1} alternativeLabel>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
    </Box>
  );
}
```
:::

### エラーのあるステップ（Error step）

デモ「HorizontalStepperWithError」（[公式サイトで動きを見る](https://mui.com/material-ui/react-stepper/#error-step)）

```html-embed
<div class="mui-demo"><div class="x0"><ol class="x1"><li class="Mui-completed x2"><span class="x3"><span class="Mui-completed x4"><svg class="Mui-completed x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zm-2 17l-5-5 1.4-1.4 3.6 3.6 7.6-7.6L19 8l-9 9z"></path></svg></span><span class="x6"><span class="Mui-completed x7">Select campaign settings</span></span></span></li><li class="x8"><div class="Mui-active x9"><span class="xa"></span></div><span class="Mui-error x3"><span class="Mui-active Mui-error x4"><svg class="Mui-active Mui-error x5" aria-hidden="true" viewBox="0 0 24 24"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"></path></svg></span><span class="x6"><span class="Mui-active Mui-error x7">Create an ad group</span><span class="xb">Alert message</span></span></span></li><li class="xc"><div class="x9"><span class="xa"></span></div><span class="x3"><span class="x4"><svg class="x5" aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12"></circle><text class="xd" x="12" y="12" text-anchor="middle" dominant-baseline="central">3</text></svg></span><span class="x6"><span class="x7">Create an ad</span></span></span></li></ol></div></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-error-main:#d32f2f;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-text-disabled:rgba(0,0,0,0.38);--mui-palette-background-default:#fff;--mui-palette-StepConnector-border:var(--mui-palette-grey-400,#bdbdbd);color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-error-main:#f44336;--mui-palette-grey-400:#bdbdbd;--mui-palette-grey-600:#757575;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-text-disabled:rgba(255,255,255,0.5);--mui-palette-background-default:#121212;--mui-palette-StepConnector-border:var(--mui-palette-grey-600,#757575);color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x6{width:100%}.x6{color:var(--mui-palette-text-secondary)}.x1,.x3{display:flex}.x1{list-style:none;margin:0;padding:0;flex-direction:row;align-items:center;gap:8px}.x3{align-items:center}.x2{padding-left:8px}.x4{flex-shrink:0;display:flex;padding-right:8px}.x5{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;display:block;color:var(--mui-palette-text-disabled)}.x7{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;display:block}.x9,.x8{flex:1 1 auto}.x8{display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}.xa{display:block;border-color:var(--mui-palette-StepConnector-border);border-top-style:solid;border-top-width:1px}.xb{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;color:var(--mui-palette-error-main)}.xc{padding-right:8px;flex:1 1 auto;display:grid;grid-template-columns:1fr auto;align-items:center;gap:8px}.xd{fill:var(--mui-palette-primary-contrastText);font-size:0.75rem;font-family:"Roboto","Helvetica","Arial",sans-serif}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x5.Mui-completed,.x5.Mui-active{color:var(--mui-palette-primary-main)}.x5.Mui-error{color:var(--mui-palette-error-main)}.x7.Mui-active,.x7.Mui-completed{color:var(--mui-palette-text-primary);font-weight:500}.x7.Mui-error{color:var(--mui-palette-error-main)}</style>
```

```tsx:HorizontalStepperWithError.tsx
import * as React from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Typography from '@mui/material/Typography';

const steps = ['Select campaign settings', 'Create an ad group', 'Create an ad'];

export default function HorizontalStepperWithError() {
  const isStepFailed = (step: number) => {
    return step === 1;
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Stepper activeStep={1}>
        {steps.map((label, index) => {
          const labelProps: {
            optional?: React.ReactNode;
            error?: boolean;
          } = {};
          if (isStepFailed(index)) {
            labelProps.optional = (
              <Typography variant="caption" color="error">
                Alert message
              </Typography>
            );
            labelProps.error = true;
          }

          return (
            <Step key={label}>
              <StepLabel {...labelProps}>{label}</StepLabel>
            </Step>
          );
        })}
      </Stepper>
    </Box>
  );
}
```

### 横のステッパーをカスタマイズする（Customized horizontal stepper）

コンポーネントをカスタマイズする例を示します。詳しくは[上書きのドキュメントのページ](https://mui.com/material-ui/customization/how-to-customize/)を参照してください。
