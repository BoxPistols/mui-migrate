---
title: フォームを作る
---

## 何を扱うか

MUIには、文字、選択肢、オンとオフを入力する部品がそろっています。この章を読むと、入力の内容に合わせて部品を選び、ラベルを入力欄の上に置いたフォームを組めるようになります。

扱うのは、部品の使い分け、ラベルを入力欄の上に置くテーマの設定、TextFieldの作り、制御された入力と制御されない入力、Select・Autocomplete・Checkbox・Radio・Switchの書き方とラベルの結び付け方です。最後に、タスクを足すフォームを組み立てます。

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

## ラベルは入力欄の上に置く

MUIの既定のTextFieldは、ラベルが入力欄の枠の中にあり、フォーカスするか値が入ると、小さくなって枠の線の上へ動きます。この本では、この動くラベルを使いません。ラベルを入力欄から切り離し、枠の外の上に置きます。理由は次の4つです。

- 空の欄と値の入った欄で、ラベルの場所と大きさが変わらない
- `placeholder`が空の欄でも見える。既定では、ラベルと重ならないように、空でフォーカスの無い欄の`placeholder`は透明になる
- ラベルが14pxのまま読める。既定では、動いたあとのラベルは0.75倍に縮み、16pxの文字が12pxの大きさになる
- 日付の入力欄や、ほかのライブラリーの入力欄で、ラベルと中身が重ならない。既定では、MUIが値の有無を判断できない欄で重なることがあり、公式の「Text Field」のページの「Limitations」の節に書かれている

### テーマの設定

TextFieldは、ラベル（InputLabel）、入力欄（OutlinedInput）、補足の文（FormHelperText）をFormControlでまとめた部品です。ラベルを上に置く設定は、この3つの部品の既定値と見た目として、テーマに書きます。画面のコードは`<TextField label="Name" />`のままで変わりません。

```tsx
import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  components: {
    MuiInputLabel: {
      // ラベルを、値の有無に関係なく同じ状態にする
      defaultProps: { shrink: true },
      styleOverrides: {
        // 枠に重ねる配置と縮小をやめ、入力欄の上に14pxで置く
        root: ({ theme }) => ({
          position: 'relative',
          transform: 'none',
          maxWidth: '100%',
          marginBottom: 4,
          pointerEvents: 'auto',
          fontSize: theme.typography.pxToRem(14),
          lineHeight: 1.5,
        }),
      },
    },
    // 枠の線に、ラベルのための切れ目を作らない
    MuiOutlinedInput: { defaultProps: { notched: false } },
    // 補足の文の左右の余白を消し、ラベルと左をそろえる
    MuiFormHelperText: {
      styleOverrides: { contained: { marginLeft: 0, marginRight: 0 } },
    },
  },
});
```

この章の見本は、このテーマを入れたアプリの中で描いています。本文のコードの例に`<TextField label="…" />`と書いてあるところは、ラベルが入力欄の上に出ます。次の見本は、空の欄、値の入った欄、必須でエラーの欄です。

{{demo tour-forms/LabelAbove}}

`defaultProps`と`styleOverrides`の書き方は[部品の既定値と見た目をテーマで決める](theme-components.md)にあります。それぞれの値の役目と、既定のラベルの仕組みは、[MUIリセット：入力欄のラベルを枠の外に置く](reset-inputs.md)で詳しく説明しています。

### テーマを入れられないとき

1つの画面だけを直すときや、ほかの人が管理するテーマを変えられないときは、画面のコードで同じ形を組みます。FormControlの中に、FormLabelと、`label`を渡さないOutlinedInputを並べます。FormControlは子を縦に並べるので、FormLabelが入力欄の上に来ます。ラベルと補足の文は入力欄の数だけ並ぶので、見た目は`FieldLabel`と`FieldHelperText`という名前のstyledの部品に書きます。

```tsx
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import FormLabel from '@mui/material/FormLabel';
import MenuItem from '@mui/material/MenuItem';
import OutlinedInput from '@mui/material/OutlinedInput';
import Select from '@mui/material/Select';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';

// 入力欄の上に置くラベル。文字はbody2（14px）にし、入力欄との間を4px空ける
const FieldLabel = styled(FormLabel)(({ theme }) => ({
  ...theme.typography.body2,
  marginBottom: theme.spacing(0.5),
}));

// 補足の文。左右の余白を消して、ラベルと左をそろえる
const FieldHelperText = styled(FormHelperText)({ marginLeft: 0, marginRight: 0 });

export function TaskFields() {
  return (
    <Stack direction="row" spacing={2}>
      <FormControl required fullWidth>
        <FieldLabel htmlFor="task-name">Name</FieldLabel>
        <OutlinedInput id="task-name" placeholder="e.g. Write docs" aria-describedby="task-name-help" />
        <FieldHelperText id="task-name-help">Up to 50 characters</FieldHelperText>
      </FormControl>
      <FormControl fullWidth>
        <FieldLabel id="task-status-label">Status</FieldLabel>
        <Select labelId="task-status-label" id="task-status" defaultValue="open">
          <MenuItem value="open">Open</MenuItem>
          <MenuItem value="done">Done</MenuItem>
        </Select>
      </FormControl>
    </Stack>
  );
}
```

次の見本は、このコードを既定のテーマで描いたものです。

{{demo tour-forms/LabelByHand}}

- ラベルと入力欄は、FormLabelの`htmlFor`と入力欄の`id`を同じ値にして結び付けます。Selectは、FormLabelの`id`をSelectの`labelId`に渡します
- FormLabelは、FormControlの`required`・`error`・`disabled`と入力欄のフォーカスを読んで、必須の印（`*`）と色を変えます
- FormLabelの文字は既定で16pxです。`FieldLabel`で、テーマの`body2`（14px）にし、入力欄との間を4px空けています
- 補足の文はFormHelperTextで書き、その`id`を入力欄の`aria-describedby`に渡します。左右に14pxの余白が付くので、`FieldHelperText`で余白を消し、ラベルと左をそろえています

この形は、どのテーマでも同じに出ます。入力欄ごとに書く量が増えるので、アプリ全体でそろえるときはテーマの設定を使います。

## TextFieldの作り

TextFieldは、FormControl、InputLabel、入力欄（Input・FilledInput・OutlinedInputのどれか）、FormHelperTextを組み合わせた部品です。

- `label`はラベル、`helperText`は入力欄の下に出る補足の文です
- `error`を付けるとエラーの見た目になり、ラベル、枠、補足の文がエラーの色になります。何が誤っているかは`helperText`に書きます
- `required`を付けると、ラベルの後ろに`*`が付きます
- `disabled`、`type`のような標準のフォームの属性も受け取ります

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

FormControlの中で使える入力欄（InputBase）は1つだけです。入力欄を2つ置くと、フォーカスやエラーの状態が共有されて表示が合わなくなります。

### variantはoutlinedだけを使う

入力欄の種類は`variant`で選びます。既定は枠で囲む`outlined`で、ほかに、薄い地の色と下の線で描く`filled`と、下の線だけで描く`standard`があります。

この本では`outlined`だけを使います。`filled`と`standard`は、ラベルのための余白を入力欄の側に持っているためです。`filled`は入力欄の中の上に25pxの余白があり、`standard`はラベルと入力欄の間に16pxの余白を取ります。ラベルを入力欄の上に置いても、この余白は残ります。`outlined`は既定値なので、`variant`を書かないのがいちばん短い書き方です。

次の見本は、同じ3つのTextFieldを、上の段は既定のテーマ、下の段はこの章のテーマで描いたものです。上の段は、値が入ってラベルが動いたあとの、MUIの既定の見た目です。

{{demo tour-forms/TextFieldVariants}}

## 制御された入力と制御されない入力

公式は、親がpropsで管理する部品を「制御された」部品、部品が自分の状態で管理する部品を「制御されない」部品と呼んでいます。TextFieldでは、`value`と`onChange`を渡すと制御された入力になり、`defaultValue`だけを渡すと制御されない入力になります。

Autocompleteには、制御できる状態が2つあります。選んだ値（`value`と`onChange`）と、入力欄に見えている文字（`inputValue`と`onInputChange`）です。公式は、この2つを別々に制御するように書いています。`value`を制御するときは、値が変わらない限り同じ参照を渡します。描画のたびに`filter`で新しい配列を作って渡すのではなく、`React.useMemo`で作った配列を渡します。

## SelectとAutocomplete

`<TextField select>`と書くと、入力欄がSelectになり、ラベルとの結び付けをTextFieldが行います。Selectを単独で使うときは、FormControlの中にInputLabelとSelectを置き、InputLabelの`id`とSelectの`labelId`を同じ値にします。Selectには`placeholder`がありません。

公式のSelectのページは、outlinedのSelectでは、InputLabelとSelectの`label`の両方にラベルを書くとしています。Selectの`label`は、枠の線にラベルの幅の切れ目を開けるための値です。ラベルを入力欄の上に置くテーマでは切れ目を使わないので、Selectの`label`は書かなくてかまいません。

Autocompleteは、`options`と`renderInput`を渡して使います。`renderInput`が受け取る値は、TextFieldへすべて渡します。選択肢は文字列か、`label`を持つオブジェクトにします。別の形のオブジェクトを使うときは`getOptionLabel`を渡します。

例えば`<Autocomplete options={['docs', 'review']} renderInput={(params) => <TextField {...params} label="Tag" />} />`のように書きます。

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

{{demo tour-forms/TaskPriorityField}}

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

{{demo tour-forms/AddTaskForm}}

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
