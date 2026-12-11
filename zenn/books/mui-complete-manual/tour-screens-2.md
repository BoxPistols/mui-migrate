---
title: "早わかり：画面を作る（2/3）Checkbox・Radio・Switchにラベルを結び付ける"
---

## Checkbox・Radio・Switchにラベルを結び付ける

Checkbox、Radio、Switchには、FormControlLabelでラベルを付けます。公式のアクセシビリティの説明では、ラジオボタン、チェックボックス、スイッチを含むすべてのフォームの部品にラベルが要り、多くの場合は`<label>`要素（FormControlLabel）で付けるとしています。ラベルを置けないときは、`slotProps.input`で`aria-label`などを入力欄に渡します。

- FormGroupは、Checkbox・Switchのまとまりを包みます
- RadioGroupは、Radioのまとまりを包み、グループのキーボード操作を受け持ちます。FormControlを`component="fieldset"`、FormLabelを`component="legend"`にし、FormLabelの`id`をRadioGroupの`aria-labelledby`に渡します

まとまりの見出しになるFormLabelの文字は、既定で16pxです。ラベルを入力欄の上に置くテーマが変えるのはInputLabelだけなので、入力欄のラベルと大きさをそろえるときは、FormLabelに`sx={{ typography: 'body2' }}`を書き、文字をテーマの`body2`（14px）にします。FormLabelにはTypographyの`variant`に当たるpropsが無いので、sxの`typography`で段階を選びます。下の例は1か所だけの指定なのでsxで書いています。同じ見出しをいくつも並べるときは、上の`FieldLabel`のようにstyledの部品にします。

```tsx
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';

export function TaskPriorityField() {
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id="task-priority-label" sx={{ typography: 'body2' }}>
        Priority
      </FormLabel>
      <RadioGroup row aria-labelledby="task-priority-label" name="priority" defaultValue="normal">
        <FormControlLabel value="high" control={<Radio />} label="High" />
        <FormControlLabel value="normal" control={<Radio />} label="Normal" />
      </RadioGroup>
    </FormControl>
  );
}
```

```html-embed
<div class="mui-demo"><fieldset class="x0"><legend class="x1" id="task-priority-label">Priority</legend><div class="x2" role="radiogroup" aria-labelledby="task-priority-label"><label class="x3"><span class="x4"><input class="x5" type="radio" style=""><span class="x6"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="x8" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="x9">High</span></label><label class="x3"><span class="Mui-checked x4"><input class="x5" type="radio" checked="" style=""><span class="x6"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z"></path></svg><svg class="xa" aria-hidden="true" viewBox="0 0 24 24"><path d="M8.465 8.465C9.37 7.56 10.62 7 12 7C14.76 7 17 9.24 17 12C17 13.38 16.44 14.63 15.535 15.535C14.63 16.44 13.38 17 12 17C9.24 17 7 14.76 7 12C7 10.62 7.56 9.37 8.465 8.465Z"></path></svg></span></span><span class="x9">Normal</span></label></div></fieldset></div><style>:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0,.x3,.x4{display:inline-flex}.x0{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.x3,.x4{align-items:center}.x3{vertical-align:middle;margin-left:-11px;margin-right:16px}.x4{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;color:var(--mui-palette-text-secondary)}.x1{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em}.x2{display:flex;flex-direction:column;flex-wrap:wrap;flex-direction:row}.x5{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.x6{position:relative;display:flex}.x7,.x8,.xa{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x7{transform:scale(1)}.x8,.xa{left:0;position:absolute;transform:scale(0)}.xa{transform:scale(1)}.x9{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x4.Mui-checked{color:var(--mui-palette-primary-main)}</style>
```

```tsx:TaskPriorityField.tsx
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';

export default function TaskPriorityField() {
  return (
    <FormControl component="fieldset">
      {/* 入力欄のラベルと大きさをそろえて、文字をbody2（14px）にする。1か所だけの指定なのでsxで書く */}
      <FormLabel component="legend" id="task-priority-label" sx={{ typography: 'body2' }}>
        Priority
      </FormLabel>
      <RadioGroup row aria-labelledby="task-priority-label" name="priority" defaultValue="normal">
        <FormControlLabel value="high" control={<Radio />} label="High" />
        <FormControlLabel value="normal" control={<Radio />} label="Normal" />
      </RadioGroup>
    </FormControl>
  );
}
```

## Number Field

Number Fieldは、v9.6の公式ドキュメントの目次で「New」と付いているページです。Material UIには数の入力の部品は入っていません。ページには、Base UIのNumberFieldで組み立て、Material Designに合わせて見た目を整えた部品の例が載っています。`npm install @base-ui/react`でBase UIを入れてから、例のコードをプロジェクトにコピーして使います。outlinedの例の中身は、outlinedのTextFieldと同じFormControl、OutlinedInput、InputLabel、FormHelperTextです。そのため、ラベルを入力欄の上に置くテーマの設定は、この例にも効きます。増減のボタンが入力欄の末尾を使うので、単位や通貨の記号は`format`で指定します。

## タスクを足すフォーム

名前、担当、完了を入力するフォームです。名前と担当のラベルはTextFieldの`label`で、完了のラベルはFormControlLabelで付けています。完了は1つの設定のオンとオフなので、Switchにしています。

```tsx
import { useState } from 'react';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';

const assignees = ['Alex', 'Sam', 'Kim'];

export function AddTaskForm({ onAdd }: { onAdd: (task: { name: string; assignee: string; done: boolean }) => void }) {
  const [name, setName] = useState('');
  const [assignee, setAssignee] = useState(assignees[0]);
  const [done, setDone] = useState(false);
  const nameError = name.trim() === '';

  return (
    <Stack component="form" spacing={2} onSubmit={(event) => {
      event.preventDefault();
      if (!nameError) onAdd({ name, assignee, done });
    }}>
      <TextField id="task-name" label="Name" required value={name} onChange={(event) => setName(event.target.value)} error={nameError} helperText={nameError ? 'Enter a task name' : ' '} />
      <TextField id="task-assignee" label="Assignee" select value={assignee} onChange={(event) => setAssignee(event.target.value)}>
        {assignees.map((person) => (
          <MenuItem key={person} value={person}>{person}</MenuItem>
        ))}
      </TextField>
      <FormControlLabel control={<Switch checked={done} onChange={(event) => setDone(event.target.checked)} />} label="Done" />
      <Button type="submit" variant="contained">Add task</Button>
    </Stack>
  );
}
```

```html-embed
<div class="mui-demo"><div class="x2"><div class="x3"><label class="Mui-error x4" data-shrink="true" for="task-name" id="task-name-label">Name<span aria-hidden="true" class="Mui-error x5"> *</span></label><div class="MuiInputBase-root Mui-error MuiInputBase-formControl x6"><span aria-invalid="true" aria-describedby="task-name-helper-text" id="task-name" class="x7" style="overflow: hidden; white-space: nowrap;"></span><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x8"><legend class="x9"><span>Name *</span></legend></fieldset></div><p class="Mui-error xa" id="task-name-helper-text">Enter a task name</p></div><div class="x3"><div class="x4" data-shrink="true" id="task-assignee-label">Assignee</div><div class="MuiInputBase-root MuiInputBase-formControl x6"><div tabindex="0" role="combobox" aria-expanded="false" aria-haspopup="listbox" aria-labelledby="task-assignee-label" id="task-assignee" class="MuiSelect-select x0">Alex</div><svg class="xb" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg><fieldset aria-hidden="true" class="MuiOutlinedInput-notchedOutline x8"><legend class="x9"><span>Assignee</span></legend></fieldset></div></div><label class="xc"><span class="xd"><span class="xe"><input role="switch" class="MuiSwitch-input xf" type="checkbox" style=""><span class="xg"></span></span><span class="xh"></span></span><span class="xi">Done</span></label><span class="x1" role="button" style="text-align: center;">Add task</span></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-1:0px 2px 1px -1px rgba(0,0,0,0.2),0px 1px 1px 0px rgba(0,0,0,0.14),0px 1px 3px 0px rgba(0,0,0,0.12);--mui-shadows-2:0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#000;--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-primary-main:#1976d2;--mui-palette-primary-contrastText:#fff;--mui-palette-error-main:#d32f2f;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-palette-Switch-defaultColor:var(--mui-palette-common-white,#fff);--mui-opacity-inputPlaceholder:0.42;--mui-opacity-switchTrack:0.38;color-scheme:light}[data-theme="dark"]{--mui-palette-common-white:#fff;--mui-palette-common-onBackground:#fff;--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-primary-main:#90caf9;--mui-palette-primary-contrastText:rgba(0,0,0,0.87);--mui-palette-error-main:#f44336;--mui-palette-grey-300:#e0e0e0;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-palette-Switch-defaultColor:var(--mui-palette-grey-300,#e0e0e0);--mui-opacity-inputPlaceholder:0.5;--mui-opacity-switchTrack:0.3;color-scheme:dark}.MuiInputBase-root:has(> .x0){--_endAdornment:0px}.MuiInputBase-root:has(> .x0){--_caret:32px}.MuiInputBase-root:has(> .x0 ~ .MuiInputAdornment-root){--_endAdornment:28px}.x1{--variant-containedColor:var(--mui-palette-primary-contrastText);--variant-containedBg:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;padding:6px 16px;border:0px;border-radius:var(--mui-shape-borderRadius);color:var(--variant-containedColor);background-color:var(--variant-containedBg);box-shadow:var(--mui-shadows-2)}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{display:flex;flex-direction:column;width:100%;max-width:360px}.x3,.xc,.xe,.xd{display:inline-flex}.x3{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top}.xc,.xe{align-items:center}.xc{vertical-align:middle;margin-left:-11px;margin-right:16px}.xe{justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;padding:9px;border-radius:50%;position:absolute;top:0;left:0;z-index:1;color:var(--mui-palette-Switch-defaultColor)}.xd{width:58px;height:38px;overflow:hidden;padding:12px;box-sizing:border-box;position:relative;flex-shrink:0;z-index:0;vertical-align:middle}.x4,.xa{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x4{font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);transform:translate(0,-1.5px) scale(0.75);transform-origin:top left;max-width:133%;z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px);max-width:calc(133% - 32px);transform:translate(14px,-9px) scale(0.75);position:relative;transform:none;max-width:100%;margin-bottom:4px;font-size:0.875rem;line-height:1.5}.xa{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;text-align:left;margin-top:3px;margin-right:0;margin-bottom:0;margin-left:0;margin-left:14px;margin-right:14px;margin-left:0;margin-right:0}.x6{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;position:relative;display:inline-flex;align-items:center;position:relative;border-radius:var(--mui-shape-borderRadius)}.x7{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.x8{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x9{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}.x0{-moz-appearance:none;-webkit-appearance:none;border-radius:0;border-radius:var(--mui-shape-borderRadius);font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px}.xb{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem;position:absolute;right:0;top:calc(50% - .5em);color:var(--mui-palette-action-active);right:7px}.xf{position:absolute;opacity:0;width:100%;height:100%;top:0;left:0;margin:0;padding:0;z-index:1}.xg{box-shadow:var(--mui-shadows-1);background-color:currentColor;box-sizing:border-box;border:1px solid transparent;width:20px;height:20px;border-radius:50%}.xh{height:100%;width:100%;border-radius:7px;z-index:-1;background-color:var(--mui-palette-common-onBackground);opacity:var(--mui-opacity-switchTrack)}.xi{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2>:not(style):not(style){margin:0}.x2>:not(style)~:not(style){margin-top:calc(2 * var(--mui-spacing))}.x4.Mui-error{color:var(--mui-palette-error-main)}.x5.Mui-error{color:var(--mui-palette-error-main)}.x6.Mui-error .MuiOutlinedInput-notchedOutline{border-color:var(--mui-palette-error-main)}.x7::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x7:invalid{box-shadow:none}.x7::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x7::-webkit-input-placeholder{opacity:0!important}.x7:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x7:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x7:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x9>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}.xa.Mui-error{color:var(--mui-palette-error-main)}.x0[multiple]{height:auto}.x0:not([multiple]) option,.x0:not([multiple]) optgroup{background-color:var(--mui-palette-background-paper)}.x0.x0.x0{padding-right:calc(var(--_caret,32px) + var(--_endAdornment,0px))}.x0.MuiSelect-select{height:auto;min-height:1.4375em;text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.x0::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x0:invalid{box-shadow:none}.x0::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x0::-webkit-input-placeholder{opacity:0!important}.x0:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x0:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x0:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.xe .MuiSwitch-input{left:-100%;width:300%}@media (forced-colors: active){.xh{box-sizing:border-box;border:1px solid ButtonBorder}}</style>
```

```tsx:AddTaskForm.tsx
import { useState } from 'react';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';

const assignees = ['Alex', 'Sam', 'Kim'];

// 章のAddTaskFormを、名前が空の最初の状態で描いたもの。名前の欄はエラーの見た目になる
export default function AddTaskForm() {
  const [name, setName] = useState('');
  const [assignee, setAssignee] = useState(assignees[0]);
  const [done, setDone] = useState(false);
  const nameError = name.trim() === '';

  return (
    <Stack component="form" spacing={2} sx={{ width: '100%', maxWidth: 360 }} onSubmit={(event) => event.preventDefault()}>
      <TextField id="task-name" label="Name" required value={name} onChange={(event) => setName(event.target.value)} error={nameError} helperText={nameError ? 'Enter a task name' : ' '} />
      <TextField id="task-assignee" label="Assignee" select value={assignee} onChange={(event) => setAssignee(event.target.value)}>
        {assignees.map((person) => (
          <MenuItem key={person} value={person}>{person}</MenuItem>
        ))}
      </TextField>
      <FormControlLabel control={<Switch checked={done} onChange={(event) => setDone(event.target.checked)} />} label="Done" />
      <Button type="submit" variant="contained">Add task</Button>
    </Stack>
  );
}
```

`helperText`に空白を1文字渡しているのは、補足の文があるときとないときで欄の高さが変わらないようにするためです。公式の「Helper text」の制限の説明にある方法です。

期限のような日付の入力は、MUI Xの`@mui/x-date-pickers`の部品が受け持ちます。

## つまずきやすい点

- TextFieldに`id`を渡さないと、画面がハイドレーションされるまでラベルと入力欄が結び付きません。サーバーで描く画面では、一意の`id`を渡します
- `slotProps.input`と`slotProps.htmlInput`を取り違えると、`maxLength`のような`<input>`の属性が届きません。HTMLの属性は`slotProps.htmlInput`に書きます
- 補足の文がある欄とない欄を横に並べると、高さがそろいません。ない欄には`helperText=" "`を渡します
- ラベルを入力欄の上に置くテーマを入れたら、画面のコードに`slotProps={{ inputLabel: { shrink: true } }}`を残さないようにします。既定のテーマでラベルと中身が重なるときに公式が挙げている回避の書き方ですが、TextFieldがこの値を枠の切れ目の指定（`notched`）にも渡すので、枠の線に切れ目が開きます
- `displayEmpty`を付けたSelectは、切れ目を開く指定を自分で渡します。`<TextField select>`で`displayEmpty`を使うと、ラベルを入力欄の上に置くテーマでも、枠の線にラベルの幅の切れ目が開きます。FormControlの中にInputLabelと、`label`を渡さないSelectを置くと開きません
- `variant="filled"`と`variant="standard"`は、ラベルを入力欄の上に置くテーマと合いません。ラベルのための余白が入力欄の側に残ります
- Autocompleteで、選択肢がオブジェクトで、`value`が選択肢と同じオブジェクトでないときは、一致を判定できません。`isOptionEqualToValue`を渡すか、`getOptionValue`でIDのような値を返します
- Checkbox・Radio・Switchを単独で置き、ラベルも`aria-label`も付けないと、読み上げで何の設定かが伝わりません

## 確かめ方

- 空の欄、値の入った欄、フォーカスした欄を見比べ、ラベルの場所と大きさが変わらないことを見ます
- 開発ツールで、`<label>`の`for`と`<input>`の`id`、補足の文と`aria-describedby`が対応していることを見ます
- キーボードだけで、Tabで欄を移り、Radioの選択肢を選べることを確かめます

## MUI公式のページ

- [Text Field](https://mui.com/material-ui/react-text-field/)
- [Select](https://mui.com/material-ui/react-select/)
- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)
- [Checkbox](https://mui.com/material-ui/react-checkbox/)
- [Radio Group](https://mui.com/material-ui/react-radio-button/)
- [Switch](https://mui.com/material-ui/react-switch/)
- [Number Field](https://mui.com/material-ui/react-number-field/)
- [FormControl API](https://mui.com/material-ui/api/form-control/)
- [Migration from @material-ui/pickers](https://mui.com/material-ui/migration/pickers-migration/)

# ダイアログ・メニュー・通知を出す

## 何を扱うか

画面の上に重ねて出す部品（Dialog、Drawer、Menu、Popover、Snackbar、Tooltip）の使い分けと、開閉の状態の持ち方を説明します。どの部品も`open`を親の状態で決め、`onClose`で閉じる求めを受け取る形は共通です。最後に、タスクを消す前の確認ダイアログと、消したあとの通知の例を示します。

## 部品の使い分け

| したいこと | 部品 | 公式の説明の要点 |
| --- | --- | --- |
| 確認や入力を求める | Dialog | 判断を求めて操作を止める。止めるので、使う場面を絞る |
| 横から出す | Drawer | `anchor`で出す辺を選ぶ（既定は`left`）。重ねて出す`temporary`、内容と並べる`persistent`・`permanent`がある |
| 項目の一覧から選ばせる | Menu | 選んだらすぐ確定して閉じる形にする。位置はPopoverと同じpropsで決める |
| 要素のそばに出す | Popover | `anchorEl`の要素のそばに出す。既定でスクロールを止め、外を押すと閉じる（Popperはどちらもしない） |
| 短く知らせる | Snackbar | 一時的に出て、操作を止めない。重要な情報を伝える用途ではない |
| 補足を出す | Tooltip | hover、フォーカス、長押しで、要素の名前や説明を出す |

Alertは重ねて出す部品ではなく、ふつうは文書の流れの中に置きます。Snackbarの中に入れると、重要度の色とアイコンが付いた通知になります。Dialog、Drawer、Menu、PopoverはどれもModalを土台にしていて、ダイアログを作るときはModalを直接使わずDialogを使うよう公式は案内しています。

## 開閉の状態とonCloseのreason

`onClose`は「閉じてほしい」という求めを知らせるだけで、閉じるのは親が`open`を`false`にしたときです。2つめの引数`reason`で、何が閉じる求めを起こしたかが分かります。公式のAPIのページにある値は次のとおりです。

| 部品 | reasonの値 |
| --- | --- |
| Dialog | `"escapeKeyDown"`、`"backdropClick"` |
| Menu | `"escapeKeyDown"`、`"backdropClick"`、`"tabKeyDown"` |
| Snackbar | `"timeout"`（`autoHideDuration`が過ぎた）、`"clickaway"`、`"escapeKeyDown"` |

Snackbarについて公式は、`reason`を見て`"clickaway"`を無視する使い方を挙げています。画面のほかの場所を押しただけで通知が消えないようにするときに使います。

Modalは閉じると中身をアンマウントします。中身を残したいときは`keepMounted`を付けます。Modalを入れ子にするのは2つまでにし、内側には`hideBackdrop`を付けて背景の重なりを避けるよう公式は書いています。

## Dialog

- 部品: `Dialog`、`DialogTitle`、`DialogContent`、`DialogContentText`、`DialogActions`を組み合わせます
- アクセシビリティ: 題の要素を`aria-labelledby`で、説明の要素を`aria-describedby`で指します。すぐに注意を向けてほしい内容なら`role="alertdialog"`にします（既定は`"dialog"`）
- `fullScreen`: 画面いっぱいに出します（既定は`false`）。公式は`useMediaQuery(theme.breakpoints.down('md'))`の結果を渡し、狭い画面だけ全画面にする例を載せています。幅の分け方は「早わかり：レイアウトとレスポンシブ」の章の「画面の幅で見た目を変える」にあります
- `maxWidth`: 幅の上限です。既定は`'sm'`で、`'xs'`から`'xl'`か`false`を選びます。`fullWidth`を付けると、その上限まで広がります
- `scroll`: 内容が画面に収まらないときにスクロールさせる場所です。既定の`'paper'`はダイアログの中、`'body'`はページ全体です

確認のダイアログの題について、公式は、題が要るときは「Warning!」や「Are you sure?」のようなあいまいな文や問いを避け、「Erase USB storage?」のように何をするかが分かる問いか文にし、説明は内容の欄に書くよう書いています。

## Menu

Menuは`anchorEl`の要素を基準に出ます。押されたボタンの要素（`event.currentTarget`）を状態に入れ、`open`はその有無で決め、`onClose`と項目を選んだときに`null`へ戻します。今の値を`MenuItem`の`selected`で示すと、開いたときにその項目へフォーカスが移ります。上に出したいときなどは、Popoverの`anchorOrigin`と`transformOrigin`で位置を変えます。

## Snackbar

- `autoHideDuration`: 指定したミリ秒が過ぎると`onClose`が`"timeout"`で呼ばれます。既定は`null`で、自動では閉じません。公式は、読むのに足りる時間を取るよう書いています
- `anchorOrigin`: 出す位置です。既定は左下です。狭い画面では幅いっぱいに広がり、横の位置は無視されます
- 複数の通知: 公式の例は、重ねずに1つずつ順に出す形です。1つのSnackbarで続けて出すときは`key={message}`のように`key`を渡し、通知ごとに別のものとして扱わせます。縦に積むnotistackも紹介されていますが、Material Designの指針では勧められていない形で、Escapeで閉じられなくなると書かれています
- Dialogの中で開いたSnackbarは、Dialogの`onClose`で`"escapeKeyDown"`を受けたときに先に閉じます。次のEscapeでDialogが閉じます
- Alertの公式のページは、欠かせない知らせは自動で消さないよう書いています。消えると困る内容は、画面の中のAlertかDialogで出します

## Tooltip

無効にした`<button>`は操作のイベントを受けないので、Tooltipを付けてもhoverで出ません。公式の対処は、`<Tooltip title="..."><span><Button disabled>...</Button></span></Tooltip>`のように`span`で包むことです。ButtonBaseをもとにしたMUIの部品でなく素の`<button>`のときは、無効の間に`pointer-events: none`も指定します。Tooltipは既定で子の要素の名前（ラベル）になります。ボタンに見える文字がすでにあるときは`describeChild`を付け、説明として結び付けます。

## 重なりの順

テーマの`zIndex`に、次の既定の値があります。大きいほど手前に出ます。

| キー | 値 |
| --- | --- |
| mobileStepper | 1000 |
| fab | 1050 |
| speedDial | 1050 |
| appBar | 1100 |
| drawer | 1200 |
| modal | 1300 |
| snackbar | 1400 |
| tooltip | 1500 |

値は変えられますが、公式は1つだけ変えることを勧めていません。1つを変えるなら、ほかもそろえて変える必要が出ると書いています。

## タスクを消す前の確認と、消したあとの通知

開閉の状態と消す対象のタスクを分けて持ち、閉じる動きの間も題の下の文が空にならないようにします。通知は一覧の側に置き、消した行と一緒にアンマウントされないようにします。一覧の部品の組み合わせは「早わかり：画面を作る」の章の「一覧と表を作る」で扱います。

```tsx
import { useState } from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Snackbar from '@mui/material/Snackbar';

type Task = { id: string; name: string };

export function TaskList({ initialTasks }: { initialTasks: Task[] }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [target, setTarget] = useState<Task | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [noticeOpen, setNoticeOpen] = useState(false);

  const askDelete = (task: Task) => {
    setTarget(task);
    setConfirmOpen(true);
  };
  const confirmDelete = () => {
    if (target) setTasks((prev) => prev.filter((task) => task.id !== target.id));
    setConfirmOpen(false);
    setNoticeOpen(true);
  };
  const handleNoticeClose = (_event: unknown, reason?: string) => {
    if (reason === 'clickaway') return; // ほかの場所を押しただけでは消さない
    setNoticeOpen(false);
  };

  return (
    <>
      <List>
        {tasks.map((task) => (
          <ListItem key={task.id} divider secondaryAction={<Button onClick={() => askDelete(task)}>Delete</Button>}>
            <ListItemText primary={task.name} />
          </ListItem>
        ))}
      </List>
      <Dialog open={confirmOpen} onClose={() => setConfirmOpen(false)}
        aria-labelledby="delete-task-title" aria-describedby="delete-task-description">
        <DialogTitle id="delete-task-title">Delete this task?</DialogTitle>
        <DialogContent>
          <DialogContentText id="delete-task-description">
            {target?.name} will be removed from Tasks.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setConfirmOpen(false)}>Cancel</Button>
          <Button onClick={confirmDelete}>Delete</Button>
        </DialogActions>
      </Dialog>
      <Snackbar open={noticeOpen} autoHideDuration={6000} onClose={handleNoticeClose} message="Task deleted" />
    </>
  );
}
```

```html-embed
<div class="mui-demo"><div class="x1"><div><span class="MuiTypography-root x2">List</span><ul class="x3"><li class="x4"><div class="x5"><span class="MuiTypography-root MuiListItemText-primary x6">Write the release notes</span></div><div class="x7"><span class="x0" role="button" style="text-align: center;">Delete</span></div></li><li class="x4"><div class="x5"><span class="MuiTypography-root MuiListItemText-primary x6">Review the pull request</span></div><div class="x7"><span class="x0" role="button" style="text-align: center;">Delete</span></div></li></ul></div><div class="x8"><div><span class="MuiTypography-root x2">Dialog (open)</span><div class="x9" style="--Paper-shadow: var(--mui-shadows-24); --Paper-overlay: var(--mui-overlays-24);"><h2 class="MuiTypography-root MuiDialogTitle-root xa" id="delete-task-title">Delete this task?</h2><div class="xb"><p class="MuiTypography-root xc" id="delete-task-description">Review the pull request will be removed from Tasks.</p></div><div class="xd"><span class="x0" role="button" style="text-align: center;">Cancel</span><span class="x0" role="button" style="text-align: center;">Delete</span></div></div></div><div><span class="MuiTypography-root x2">Snackbar (open)</span><div class="xe" role="alert" style="--Paper-shadow: var(--mui-shadows-6); --Paper-overlay: var(--mui-overlays-6);"><div class="xf">Task deleted</div></div></div></div></div></div><style>:root{--mui-spacing:8px;--mui-shape-borderRadius:4px;--mui-shadows-6:0px 3px 5px -1px rgba(0,0,0,0.2),0px 6px 10px 0px rgba(0,0,0,0.14),0px 1px 18px 0px rgba(0,0,0,0.12);--mui-shadows-24:0px 11px 15px -7px rgba(0,0,0,0.2),0px 24px 38px 3px rgba(0,0,0,0.14),0px 9px 46px 8px rgba(0,0,0,0.12)}:root,[data-theme="light"]{--mui-palette-primary-main:#1976d2;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-paper:#fff;--mui-palette-background-default:#fff;--mui-palette-SnackbarContent-bg:rgb(50,50,50);--mui-palette-SnackbarContent-color:#fff;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-main:#90caf9;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-paper:#121212;--mui-palette-background-default:#121212;--mui-palette-SnackbarContent-bg:rgb(250,250,250);--mui-palette-SnackbarContent-color:rgba(0,0,0,0.87);--mui-overlays-6:linear-gradient(rgba(255 255 255 / 0.108),rgba(255 255 255 / 0.108));--mui-overlays-24:linear-gradient(rgba(255 255 255 / 0.165),rgba(255 255 255 / 0.165));color-scheme:dark}.x0{--variant-textColor:var(--mui-palette-primary-main);display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;margin:0px;vertical-align:middle;appearance:none;text-decoration:none;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:500;font-size:0.875rem;line-height:1.75;letter-spacing:0.02857em;text-transform:uppercase;min-width:64px;border:0px;border-radius:var(--mui-shape-borderRadius);padding:6px 8px;color:var(--variant-textColor);background-color:var(--variant-textBg)}.mui-demo{justify-content:center;padding:24px;display:flex}.x1{width:100%;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:calc(3 * var(--mui-spacing));padding:var(--mui-spacing)}.x2,.x6,.xc,.xa{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif}.x2,.x6,.xc{font-weight:400}.x2{font-size:0.75rem;line-height:1.66;letter-spacing:0.03333em;display:block;margin-bottom:var(--mui-spacing);font-family:monospace;color:var(--mui-palette-text-secondary)}.x6,.xc{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.xc{color:var(--mui-palette-text-secondary)}.xa{font-weight:500;font-size:1.25rem;line-height:1.6;letter-spacing:0.0075em;padding:16px 24px;flex:0 0 auto}.x3{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px}.x4,.x8,.xd{display:flex}.x4{justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px;padding-right:48px;border-bottom:1px solid var(--mui-palette-divider);background-clip:padding-box}.x8{flex-direction:column}.xd{align-items:center;padding:8px;justify-content:flex-end;flex:0 0 auto}.x5,.xb{flex:1 1 auto}.x5{min-width:0;margin-top:4px;margin-bottom:4px}.xb{-webkit-overflow-scrolling:touch;overflow-y:auto;padding:20px 24px}.x7{position:absolute;right:16px;top:50%;transform:translateY(-50%)}.x9,.xe{background-color:var(--mui-palette-background-paper);color:var(--mui-palette-text-primary);border-radius:var(--mui-shape-borderRadius);box-shadow:var(--Paper-shadow);background-image:var(--Paper-overlay)}.xe{font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-SnackbarContent-color);background-color:var(--mui-palette-SnackbarContent-bg);display:flex;align-items:center;flex-wrap:wrap;padding:6px 16px;flex-grow:1}.xf{padding:8px 0}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiTypography-root:where(.x5 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x5 .MuiListItemText-secondary){display:block}.x8>:not(style):not(style){margin:0}.x8>:not(style)~:not(style){margin-top:calc(3 * var(--mui-spacing))}.MuiDialogTitle-root+.xb{padding-top:0}.xd>:not(style)~:not(style){margin-left:8px}@media (min-width:600px){.xe{flex-grow:initial;min-width:288px}}</style>
```

:::details ConfirmAndNotice.tsx（コード、79行）
```tsx:ConfirmAndNotice.tsx
// theme.varsの型を有効にする
import type {} from '@mui/material/themeCssVarsAugmentation';
import Button from '@mui/material/Button';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Paper from '@mui/material/Paper';
import SnackbarContent from '@mui/material/SnackbarContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

const tasks = [
  { id: '1', name: 'Write the release notes' },
  { id: '2', name: 'Review the pull request' },
];

// 列がこの幅を下回ると、次の列は下の段に回る
const COLUMN_MIN_WIDTH = 260;

// 一覧と、開いたときの中身を並べる。まわりの余白は、Paperの影が切れないようにするため
const Columns = styled('div')(({ theme }) => ({
  width: '100%',
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fill, minmax(${COLUMN_MIN_WIDTH}px, 1fr))`,
  gap: theme.spacing(3),
  padding: theme.spacing(1),
}));

// 見本の中の見出し
const Caption = styled(Typography)(({ theme }) => ({
  display: 'block',
  marginBottom: theme.spacing(1),
  fontFamily: 'monospace',
  color: theme.vars.palette.text.secondary,
}));

// DialogとSnackbarは別の場所へ描くので見本に出ない。開いたときの中身を、同じ影の段のPaperとSnackbarContentで描く
export default function ConfirmAndNotice() {
  return (
    <Columns>
      <div>
        <Caption variant="caption">List</Caption>
        <List>
          {tasks.map((task) => (
            <ListItem key={task.id} divider secondaryAction={<Button>Delete</Button>}>
              <ListItemText primary={task.name} />
            </ListItem>
          ))}
        </List>
      </div>
      <Stack spacing={3}>
        <div>
          <Caption variant="caption">Dialog (open)</Caption>
          <Paper elevation={24}>
            <DialogTitle id="delete-task-title">Delete this task?</DialogTitle>
            <DialogContent>
              <DialogContentText id="delete-task-description">
                Review the pull request will be removed from Tasks.
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button>Cancel</Button>
              <Button>Delete</Button>
            </DialogActions>
          </Paper>
        </div>
        <div>
          <Caption variant="caption">Snackbar (open)</Caption>
          <SnackbarContent message="Task deleted" />
        </div>
      </Stack>
    </Columns>
  );
}
```
:::

## つまずきやすい点

- `onClose`で`open`を`false`にしないと、EscapeやBackdropを押しても閉じません。逆に`reason`を見ずに閉じると、Snackbarは画面のどこを押しても消えます
- 無効のButtonに直接Tooltipを付けると、hoverしても出ません。`span`で包みます
- 題にDialogTitle以外の要素を使うときは、その要素に`id`を付けます。付け忘れると、`aria-labelledby`が何も指さず、読み上げでダイアログの名前が出ません。DialogTitleは、Dialogの`aria-labelledby`の値を自分の`id`に使うので、`id`を書かなくても結び付きます

## 確かめ方

- キーボードだけで、開く、Escapeで閉じる、Tabでダイアログの外に出ないことを確かめます。Modalはフォーカスを中にとどめます。スクリーンリーダーでは、開いたときに題が読まれることを確かめます
- 通知が`autoHideDuration`の時間で消えること、画面のほかの場所を押しても消えないことを確かめます

## MUI公式のページ

- [Dialog](https://mui.com/material-ui/react-dialog/)
- [Drawer](https://mui.com/material-ui/react-drawer/)
- [Menu](https://mui.com/material-ui/react-menu/)
- [Popover](https://mui.com/material-ui/react-popover/)
- [Snackbar](https://mui.com/material-ui/react-snackbar/)
- [Alert](https://mui.com/material-ui/react-alert/)
- [Tooltip](https://mui.com/material-ui/react-tooltip/)
- [Modal](https://mui.com/material-ui/react-modal/)
- [z-index](https://mui.com/material-ui/customization/z-index/)
- [Dialog API](https://mui.com/material-ui/api/dialog/)
- [Menu API](https://mui.com/material-ui/api/menu/)
- [Snackbar API](https://mui.com/material-ui/api/snackbar/)

# 一覧と表を作る

## 何を扱うか

タスクのような項目を縦に並べる部品として、MUIにはListとTableがあります。この章では2つの使い分け、それぞれの部品の組み合わせ、並べ替えとページ送り、行が多いときの対処、読み込み中の表示を説明します。

## ListとTableの使い分け

| 部品 | 公式の説明 | 向いている場面 |
| --- | --- | --- |
| List | 文字や画像を縦に続けて並べる。項目は主な操作と補助の操作を持つ | 1件ずつ押して開く、選ぶ、横に操作のボタンを置く一覧 |
| Table | データの集まりを、見比べやすく並べる。ネイティブの`<table>`の要素にほぼそのまま対応する | 同じ項目（列）を行ごとに見比べ、列で並べ替える一覧 |

## Listの部品

- `List`: 項目を包む。既定で`<ul>`になる
- `ListItem`: 項目。既定で`<li>`になる。`secondaryAction`で行の末尾に操作を置ける
- `ListItemButton`: 項目の中に置く、押せる要素。`selected`で選んだ状態の見た目になり、`href`を渡すと`<a>`になる
- `ListItemIcon`、`ListItemAvatar`、`ListItemText`: 先頭のアイコン、アバター、文字。`ListItemText`は`primary`と`secondary`の2行を持てる。ほかに区切りの`Divider`と、入れ子の一覧の見出しの`ListSubheader`がある

押せる行は、`ListItem`に`disablePadding`を付けて余白を外し、中に`ListItemButton`を置きます。`secondaryAction`に置いたボタンは、行とは別の押す対象になります。行そのものをチェックボックスとして使うときは、公式の例のように`ListItemButton`に`role="checkbox"`と`aria-checked`を付けます。

次の例は行の区切りを`divider`で付けています。余白や背景などを行に足すときは、`.map()`の中にsxを書かず、`TaskRow`のような名前の付いたstyledの部品にします（「MUI完全日本語マニュアル（4）テーマ：MUIリセット・全キー・見た目を書く場所」の「ループの中のsxは、名前の付いたstyledの部品にする」の章）。

```tsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';

type Task = { id: string; name: string; progress: number; done: boolean };
type Props = { tasks: Task[]; selectedId: string | null; onSelect: (id: string) => void };

export function TaskList({ tasks, selectedId, onSelect }: Props) {
  return (
    <List>
      {tasks.map((task) => (
        <ListItem key={task.id} disablePadding divider>
          <ListItemButton selected={task.id === selectedId} onClick={() => onSelect(task.id)}>
            <ListItemText primary={task.name} secondary={task.done ? 'Done' : `${task.progress}%`} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
}
```

```html-embed
<div class="mui-demo"><ul class="x0"><li class="x1"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Write the release notes</span><p class="MuiTypography-root MuiListItemText-secondary x5">40%</p></div></div></li><li class="x1"><div class="Mui-selected x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Review the pull request</span><p class="MuiTypography-root MuiListItemText-secondary x5">Done</p></div></div></li><li class="x1"><div class="x2" tabindex="0" role="button"><div class="x3"><span class="MuiTypography-root MuiListItemText-primary x4">Fix the login bug</span><p class="MuiTypography-root MuiListItemText-secondary x5">10%</p></div></div></li></ul></div><style>:root,[data-theme="light"]{--mui-palette-primary-mainChannel:25 118 210;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-divider:rgba(0,0,0,0.12);--mui-palette-background-default:#fff;--mui-palette-action-selectedOpacity:0.08;color-scheme:light}[data-theme="dark"]{--mui-palette-primary-mainChannel:144 202 249;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-divider:rgba(255,255,255,0.12);--mui-palette-background-default:#121212;--mui-palette-action-selectedOpacity:0.16;color-scheme:dark}.mui-demo{justify-content:center;padding:24px;display:flex}.x0{list-style:none;margin:0;padding:0;position:relative;padding-top:8px;padding-bottom:8px;width:100%;max-width:420px}.x1{display:flex;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;width:100%;box-sizing:border-box;text-align:left;border-bottom:1px solid var(--mui-palette-divider);background-clip:padding-box}.x2{display:inline-flex;align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0;margin:0;border-radius:0;padding:0;vertical-align:middle;-moz-appearance:none;-webkit-appearance:none;text-decoration:none;color:inherit;display:flex;flex-grow:1;justify-content:flex-start;align-items:center;position:relative;text-decoration:none;min-width:0;box-sizing:border-box;text-align:left;padding-top:8px;padding-bottom:8px;padding-left:16px;padding-right:16px}.x3{flex:1 1 auto;min-width:0;margin-top:4px;margin-bottom:4px;margin-top:6px;margin-bottom:6px}.x4,.x5{margin:0;font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400}.x4{font-size:1rem;line-height:1.5;letter-spacing:0.00938em}.x5{font-size:0.875rem;line-height:1.43;letter-spacing:0.01071em;color:var(--mui-palette-text-secondary)}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.x2.Mui-selected{background-color:rgba(var(--mui-palette-primary-mainChannel) / calc(var(--mui-palette-action-selectedOpacity)))}.MuiTypography-root:where(.x3 .MuiListItemText-primary){display:block}.MuiTypography-root:where(.x3 .MuiListItemText-secondary){display:block}</style>
```

```tsx:SelectableList.tsx
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';

type Task = { id: string; name: string; progress: number; done: boolean };

const tasks: Task[] = [
  { id: '1', name: 'Write the release notes', progress: 40, done: false },
  { id: '2', name: 'Review the pull request', progress: 100, done: true },
  { id: '3', name: 'Fix the login bug', progress: 10, done: false },
];

// 章のTaskListに、2件めを選んだ状態（selectedId="2"）を渡して描いたもの
export default function SelectableList() {
  const selectedId = '2';
  return (
    <List sx={{ width: '100%', maxWidth: 420 }}>
      {tasks.map((task) => (
        <ListItem key={task.id} disablePadding divider>
          <ListItemButton selected={task.id === selectedId}>
            <ListItemText primary={task.name} secondary={task.done ? 'Done' : `${task.progress}%`} />
          </ListItemButton>
        </ListItem>
      ))}
    </List>
  );
}
```

## Tableの部品

`TableContainer`（横にスクロールさせる外枠）、`Table`（`<table>`）、`TableHead`、`TableBody`、`TableFooter`、`TableRow`、`TableCell`を組み合わせます。`TableCell`は`TableHead`の中では`<th>`、`TableBody`の中では`<td>`になります。

- 並べ替え: 列の見出しの`TableCell`に`TableSortLabel`を置きます。`active`は並べ替えに使っている列で`true`にし、`direction`は`'asc'`か`'desc'`です（既定は`'asc'`）。`TableSortLabel`は見出しの見た目と押す操作を受け持つ部品で、データの並べ替えは自分で書きます
- ページ送り: `TablePagination`に`count`、`page`、`rowsPerPage`、`onPageChange`を渡します（どれも必須）。`rowsPerPageOptions`の既定は`[10, 25, 50, 100]`で、`{ value: -1, label: 'All' }`のように`-1`の値にラベルを付けて入れると、全件を出す選択肢になります。件数が分からないサーバー側のページ送りでは`count`に`-1`を渡します。公式の「Sorting & selecting」の例は、`TablePagination`を`Table`の外に置き、表を横にスクロールしてもページ送りが動かないようにしています
- 見出しを固定する: `Table`に`stickyHeader`を付けると、行をスクロールしても列の見出しが残ります
- 詰めて表示する: `Table`の`size`を`'small'`にします（既定は`'medium'`）
- 行の見出し: 行を見分ける名前のセルは`component="th"`と`scope="row"`にします。スクリーンリーダーが行と見出しを結び付けて読みます
- `Pagination`との違い: 公式は、無限読み込みを使わない一般の項目のページ送り（SEOが大事なブログなど）には`Pagination`、大量の表のデータには`TablePagination`を使うよう書いています。`Pagination`の`page`は1から、`TablePagination`の`page`は0から数えます

## 行が多いとき

公式は、仮想化（見えている行だけを描く）を性能の問題への対処として挙げています。Listにはreact-windowを使う例があり、合わないときはreact-virtuosoを検討するよう書かれています。Tableにはreact-virtuosoを使う例があります。どちらの例も200行を描き、それ以上も扱えると書かれています。

また公式は、Tableが`<table>`の要素に近い作りなので機能の多いデータの表を作るのは難しいとし、大量の表形式のデータにはMUI XのData Gridを案内しています。構造の自由さは減りますが、機能が多くなります。
