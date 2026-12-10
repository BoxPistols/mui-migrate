---
title: フォームを作る
---

## 何を扱うか

MUIには、文字、選択肢、オンとオフを入力する部品がそろっています。この章では、入力の内容に合わせた部品の選び方、TextFieldの作り、制御された入力と制御されない入力、Select・Autocomplete・Checkbox・Radio・Switchの基本の書き方、ラベルの結び付け方を説明します。最後に、タスクを足すフォームを組み立てます。

## 入力の部品の使い分け

| 入力したいもの | 部品 | 公式に書かれている要点 |
| --- | --- | --- |
| 1行の文字 | TextField | ラベル、入力欄、補足の文をまとめた部品 |
| 複数行の文字 | TextField（`multiline`） | `rows`を指定しなければ、内容に合わせて高さが変わる |
| 数 | Number Field | Base UIのNumberFieldで組み立てた例をコピーして使う |
| 選択肢から1つ（場所を取らない） | Select、TextField（`select`） | ネイティブの`<select>`と置き換えられる |
| 選択肢を探して選ぶ、候補から自由に入力 | Autocomplete | 入力欄に候補のパネルを足した部品。`freeSolo`で任意の値を許す |
| 選択肢から1つ（すべて見せたい） | RadioGroupとRadio | 選択肢を畳めるならSelectのほうが場所を取らない |
| 1つの設定のオンとオフ | Switch | 選択肢が1つだけならCheckboxよりSwitchを使う |
| 一覧から複数を選ぶ | CheckboxとFormGroup | 関連する設定が複数あるならSwitchよりCheckboxを使う |

TextFieldの`type="number"`は、公式が勧めていません。`e`や`+`のような数字以外の文字を受け付けること、スクロールで値が気づかないうちに変わることが理由です。数を入力するときはNumber Fieldを使います。

## TextFieldの作り

TextFieldは、FormControl、InputLabel、入力欄（Input・FilledInput・OutlinedInputのどれか）、FormHelperTextを組み合わせた部品です。`variant`で入力欄の種類を選び、既定は`outlined`で、ほかに`filled`と`standard`があります。

- `label`はラベル、`helperText`は入力欄の下に出る補足の文です
- `error`を付けるとエラーの見た目になります。何が誤っているかは`helperText`に書きます
- `required`、`disabled`、`type`のような標準のフォームの属性も受け取ります

入力欄の中の要素へ属性を渡すときは`slotProps`を使います。

- `slotProps.htmlInput`は、HTMLの`<input>`要素に渡ります
- `slotProps.input`は、`variant`に合わせて描かれるReactの入力欄の部品（OutlinedInputなど）に渡ります
- `slotProps.inputLabel`は、InputLabelに渡ります

```tsx
import TextField from '@mui/material/TextField';

export function TaskNameField() {
  return (
    <TextField
      id="task-name"
      label="Name"
      helperText="Up to 50 characters"
      slotProps={{ htmlInput: { maxLength: 50 } }}
    />
  );
}
```

{{demo tour-forms/TextFieldVariants}}

FormControlの中で使える入力欄（InputBase）は1つだけです。入力欄を2つ置くと、フォーカスやエラーの状態が共有されて表示が合わなくなります。

## 制御された入力と制御されない入力

公式は、親がpropsで管理する部品を「制御された」部品、部品が自分の状態で管理する部品を「制御されない」部品と呼んでいます。TextFieldでは、`value`と`onChange`を渡すと制御された入力になり、`defaultValue`だけを渡すと制御されない入力になります。

Autocompleteには、制御できる状態が2つあります。選んだ値（`value`と`onChange`）と、入力欄に見えている文字（`inputValue`と`onInputChange`）です。公式は、この2つを別々に制御するように書いています。`value`を制御するときは、値が変わらない限り同じ参照を渡します。描画のたびに`filter`で新しい配列を作って渡すのではなく、`React.useMemo`で作った配列を渡します。

## SelectとAutocomplete

Selectを単独で使うときは、FormControlの中にInputLabelとSelectを置き、InputLabelの`id`とSelectの`labelId`を同じ値にします。outlinedのSelectでは、ラベルの動きを正しくするため、InputLabelとSelectの`label`の両方にラベルを書きます。Selectには`placeholder`がありません。`<TextField select>`と書くと、ラベルと`id`の結び付けをTextFieldが行います。

Autocompleteは、`options`と`renderInput`を渡して使います。`renderInput`が受け取る値は、TextFieldへすべて渡します。選択肢は文字列か、`label`を持つオブジェクトにします。別の形のオブジェクトを使うときは`getOptionLabel`を渡します。

例えば`<Autocomplete options={['docs', 'review']} renderInput={(params) => <TextField {...params} label="Tag" />} />`のように書きます。

## Checkbox・Radio・Switchにラベルを結び付ける

Checkbox、Radio、Switchには、FormControlLabelでラベルを付けます。公式のアクセシビリティの説明では、ラジオボタン、チェックボックス、スイッチを含むすべてのフォームの部品にラベルが要り、多くの場合は`<label>`要素（FormControlLabel）で付けるとしています。ラベルを置けないときは、`slotProps.input`で`aria-label`などを入力欄に渡します。

- FormGroupは、Checkbox・Switchのまとまりを包みます
- RadioGroupは、Radioのまとまりを包み、グループのキーボード操作を受け持ちます。FormControlを`component="fieldset"`、FormLabelを`component="legend"`にし、FormLabelの`id`をRadioGroupの`aria-labelledby`に渡します

```tsx
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';

export function TaskPriorityField() {
  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id="task-priority-label">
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

{{demo tour-forms/TaskPriorityField}}

## Number Field

Number Fieldは、v9.6の公式ドキュメントの目次で「New」と付いているページです。Material UIには数の入力の部品は入っていません。ページには、Base UIのNumberFieldで組み立て、Material Designに合わせて見た目を整えた部品の例が載っています。`npm install @base-ui/react`でBase UIを入れてから、例のコードをプロジェクトにコピーして使います。outlinedの例の中身は、outlinedのTextFieldと同じFormControl、OutlinedInput、InputLabel、FormHelperTextです。増減のボタンが入力欄の末尾を使うので、単位や通貨の記号は`format`で指定します。

## タスクを足すフォーム

名前、担当、完了を入力するフォームです。完了は1つの設定のオンとオフなので、Switchにしています。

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

{{demo tour-forms/AddTaskForm}}

`helperText`に空白を1文字渡しているのは、補足の文があるときとないときで欄の高さが変わらないようにするためです。公式の「Helper text」の制限の説明にある方法です。

期限のような日付の入力は、MUI Xの`@mui/x-date-pickers`の部品が受け持ちます。

## つまずきやすい点

- TextFieldに`id`を渡さないと、画面がハイドレーションされるまでラベルと入力欄が結び付きません。サーバーで描く画面では、一意の`id`を渡します
- `slotProps.input`と`slotProps.htmlInput`を取り違えると、`maxLength`のような`<input>`の属性が届きません。HTMLの属性は`slotProps.htmlInput`に書きます
- 補足の文がある欄とない欄を横に並べると、高さがそろいません。ない欄には`helperText=" "`を渡します
- ラベルが入力欄に重なるときは、`slotProps={{ inputLabel: { shrink: true } }}`でラベルを小さい状態に固定します
- Autocompleteで、選択肢がオブジェクトで、`value`が選択肢と同じオブジェクトでないときは、一致を判定できません。`isOptionEqualToValue`を渡すか、`getOptionValue`でIDのような値を返します
- Checkbox・Radio・Switchを単独で置き、ラベルも`aria-label`も付けないと、読み上げで何の設定かが伝わりません

## 確かめ方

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
