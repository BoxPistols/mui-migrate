---
title: "部品：Autocomplete（2/3）1つの値のレンダー（Single value rendering）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 1つの値のレンダー（Single value rendering）

既定では（`multiple={false}`のとき）、選んだ選択肢は入力欄の中に普通の文字として表示されます。`renderValue` propを使うと、選んだ値のレンダーのしかたをカスタマイズできます。独自のスタイルを足す、追加の情報を表示する、値の書式を変える、といった場面で役に立ちます。

- `getItemProps`ゲッターは、`data-item-index`、`disabled`、`tabIndex`などのpropsを返します。正しいアクセシビリティのために、これらのpropsをレンダーするコンポーネントに展開してください。
- Material UIのChip以外の独自のコンポーネントを使う場合は、`onDelete` propを分割代入で取り除いてください。このpropはMaterial UIのChip専用です。

デモ「CustomSingleValueRendering」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#single-value-rendering)）

![デモ「CustomSingleValueRendering」の画面](/images/mui-complete-manual/components/autocomplete/CustomSingleValueRendering.png =700x)

```tsx
<Autocomplete
  options={top100Films}
  getOptionLabel={(option) => option.title}
  renderValue={(value, getItemProps) => (
    <Chip label={value.title} {...getItemProps()} />
  )}
  renderInput={(params) => <TextField {...params} label="Movie" />}
/>
<Autocomplete
  options={top100Films.map((option) => option.title)}
  freeSolo
  renderValue={(value, getItemProps) => (
    <Chip label={value} {...getItemProps()} />
  )}
  renderInput={(params) => <TextField {...params} label="freeSolo" />}
/>
```

:::details CustomSingleValueRendering.tsx（コードの全体、35行）
```tsx:CustomSingleValueRendering.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function CustomSingleValueRendering() {
  return (
    <Stack spacing={3} sx={{ width: 500 }}>
      <Autocomplete
        options={top100Films}
        getOptionLabel={(option) => option.title}
        renderValue={(value, getItemProps) => (
          <Chip label={value.title} {...getItemProps()} />
        )}
        renderInput={(params) => <TextField {...params} label="Movie" />}
      />
      <Autocomplete
        options={top100Films.map((option) => option.title)}
        freeSolo
        renderValue={(value, getItemProps) => (
          <Chip label={value} {...getItemProps()} />
        )}
        renderInput={(params) => <TextField {...params} label="freeSolo" />}
      />
    </Stack>
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか29件は省略しています。全体は公式のソースにあります
];
```
:::

## 複数の値（Multiple values）

`multiple={true}`のとき、利用者は複数の値を選べます。選んだ値は「アイテム」と呼び、`renderValue` propでカスタマイズできます。

- `getItemProps`ゲッターは、`data-item-index`、`disabled`、`tabIndex`などの欠かせないpropsを渡します。レンダーするそれぞれのアイテムに、必ず展開してください。
- Material UIのChip以外の独自のコンポーネントを使う場合は、`onDelete` propを分割代入で取り除いてください。このpropはMaterial UIのChip専用です。

デモ「Tags」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#multiple-values)）

![デモ「Tags」の画面](/images/mui-complete-manual/components/autocomplete/Tags.png =700x)

:::details Tags.tsx（コード、158行）
```tsx:Tags.tsx
import * as React from 'react';
import Chip from '@mui/material/Chip';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';

const removeDescription = 'Press Backspace or Delete to remove';

function getInputDescription(valueLength: number) {
  return valueLength > 0
    ? `${valueLength} selected. From the start of the input, press Left Arrow to focus the selected items`
    : undefined;
}

export default function Tags() {
  const [standardValue, setStandardValue] = React.useState([top100Films[13]]);
  const [outlinedValue, setOutlinedValue] = React.useState([top100Films[13]]);
  const [filledValue, setFilledValue] = React.useState<string[]>([
    top100Films[13].title,
  ]);
  const [readOnlyValue] = React.useState([
    top100Films[12].title,
    top100Films[13].title,
  ]);

  return (
    <Stack spacing={3} sx={{ width: 500 }}>
      <Autocomplete
        multiple
        id="tags-standard"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        value={standardValue}
        onChange={(event, newValue) => {
          setStandardValue(newValue);
        }}
        slotProps={{
          chip: {
            'aria-description': removeDescription,
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="standard"
            label="Multiple values"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(standardValue.length),
              },
            }}
          />
        )}
      />
      <Autocomplete
        multiple
        id="tags-outlined"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        value={outlinedValue}
        onChange={(event, newValue) => {
          setOutlinedValue(newValue);
        }}
        filterSelectedOptions
        slotProps={{
          chip: {
            'aria-description': removeDescription,
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="filterSelectedOptions"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(outlinedValue.length),
              },
            }}
          />
        )}
      />
      <Autocomplete
        multiple
        id="tags-filled"
        options={top100Films.map((option) => option.title)}
        value={filledValue}
        onChange={(event, newValue) => {
          setFilledValue(newValue);
        }}
        freeSolo
        renderValue={(value: readonly string[], getItemProps) =>
          value.map((option: string, index: number) => {
            const { key, ...itemProps } = getItemProps({ index });
            return (
              <Chip
                variant="outlined"
                label={option}
                key={key}
                aria-description={removeDescription}
                {...itemProps}
              />
            );
          })
        }
        renderInput={(params) => (
          <TextField
            {...params}
            variant="filled"
            label="freeSolo"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(filledValue.length),
              },
            }}
          />
        )}
      />
      <Autocomplete
        multiple
        id="tags-readOnly"
        options={top100Films.map((option) => option.title)}
        defaultValue={readOnlyValue}
        readOnly
        renderInput={(params) => (
          <TextField
            {...params}
            label="readOnly"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(readOnlyValue.length),
              },
            }}
          />
        )}
      />
    </Stack>
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

スクリーンリーダーの利用者が、選んだアイテムへのたどり着き方と消し方を見つけられるように、デモのように入力欄と、消せるそれぞれの`<Chip>`に`aria-description`を足します。この説明はアプリの文なので、インターフェースのほかの部分と一緒に翻訳してください。

### 固定の選択肢（Fixed options）

特定のタグを消せないように固定する必要があるときは、チップを無効にできます。

デモ「FixedTags」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#fixed-options)）

![デモ「FixedTags」の画面](/images/mui-complete-manual/components/autocomplete/FixedTags.png =700x)

:::details FixedTags.tsx（コード、69行）
```tsx:FixedTags.tsx
import * as React from 'react';
import Chip from '@mui/material/Chip';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

const removeDescription = 'Press Backspace or Delete to remove';

export default function FixedTags() {
  const fixedOptions = [top100Films[6]];
  const [value, setValue] = React.useState([...fixedOptions, top100Films[13]]);

  return (
    <Autocomplete
      multiple
      id="fixed-tags-demo"
      value={value}
      onChange={(event, newValue) => {
        setValue([
          ...fixedOptions,
          ...newValue.filter((option) => !fixedOptions.includes(option)),
        ]);
      }}
      options={top100Films}
      getOptionLabel={(option) => option.title}
      renderValue={(values, getItemProps) =>
        values.map((option, index) => {
          const { key, ...itemProps } = getItemProps({ index });
          return (
            <Chip
              key={key}
              label={option.title}
              aria-description={
                fixedOptions.includes(option) ? undefined : removeDescription
              }
              {...itemProps}
              disabled={fixedOptions.includes(option)}
            />
          );
        })
      }
      style={{ width: 500 }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Fixed tag"
          placeholder="Favorites"
          slotProps={{
            ...params.slotProps,
            htmlInput: {
              ...params.slotProps.htmlInput,
              'aria-description':
                value.length > 0
                  ? `${value.length} selected. From the start of the input, press Left Arrow to focus the selected items`
                  : undefined,
            },
          }}
        />
      )}
    />
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

### 選択の表示（Selection indicators）

この例では、リストボックスのそれぞれの項目が選ばれているかどうかを、アイコンで示す方法を示します。

デモ「CheckboxesTags」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#selection-indicators)）

![デモ「CheckboxesTags」の画面](/images/mui-complete-manual/components/autocomplete/CheckboxesTags.png =700x)

:::details CheckboxesTags.tsx（コード、68行）
```tsx:CheckboxesTags.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
import CheckBoxIcon from '@mui/icons-material/CheckBox';

export default function CheckboxesTags() {
  const [value, setValue] = React.useState<typeof top100Films>([]);

  return (
    <Autocomplete
      multiple
      id="checkboxes-tags-demo"
      value={value}
      onChange={(event, newValue) => {
        setValue(newValue);
      }}
      options={top100Films}
      disableCloseOnSelect
      getOptionLabel={(option) => option.title}
      renderOption={(props, option, { selected }) => {
        const { key, ...optionProps } = props;
        const SelectionIcon = selected ? CheckBoxIcon : CheckBoxOutlineBlankIcon;

        return (
          <li key={key} {...optionProps}>
            <SelectionIcon
              fontSize="small"
              style={{ marginRight: 8, padding: 9, boxSizing: 'content-box' }}
            />
            {option.title}
          </li>
        );
      }}
      slotProps={{
        chip: {
          'aria-description': 'Press Backspace or Delete to remove',
        },
      }}
      style={{ width: 500 }}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Checkboxes"
          placeholder="Favorites"
          slotProps={{
            ...params.slotProps,
            htmlInput: {
              ...params.slotProps.htmlInput,
              'aria-description':
                value.length > 0
                  ? `${value.length} selected. From the start of the input, press Left Arrow to focus the selected items`
                  : undefined,
            },
          }}
        />
      )}
    />
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか29件は省略しています。全体は公式のソースにあります
];
```
:::

### タグの数の制限（Limit tags）

`limitTags` propを使うと、フォーカスが無いときに表示する選択肢の数を制限できます。

デモ「LimitTags」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#limit-tags)）

![デモ「LimitTags」の画面](/images/mui-complete-manual/components/autocomplete/LimitTags.png =700x)

```tsx
<Autocomplete
  multiple
  limitTags={2}
  id="multiple-limit-tags"
  options={top100Films}
  getOptionLabel={(option) => option.title}
  value={value}
  onChange={(event, newValue) => setValue(newValue)}
  slotProps={slotProps}
  renderInput={(params) => renderInput(params, value.length)}
  sx={{ width: '500px' }}
/>
```

:::details LimitTags.tsx（コードの全体、61行）
```tsx:LimitTags.tsx
import * as React from 'react';
import Autocomplete from '@mui/material/Autocomplete';
import type { AutocompleteRenderInputParams } from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

const slotProps = {
  chip: {
    'aria-description': 'Press Backspace or Delete to remove',
  },
};

function renderInput(params: AutocompleteRenderInputParams, valueLength: number) {
  return (
    <TextField
      {...params}
      label="limitTags"
      placeholder="Favorites"
      slotProps={{
        ...params.slotProps,
        htmlInput: {
          ...params.slotProps.htmlInput,
          'aria-description':
            valueLength > 0
              ? `${valueLength} selected. From the start of the input, press Left Arrow to focus the selected items`
              : undefined,
        },
      }}
    />
  );
}

export default function LimitTags() {
  const [value, setValue] = React.useState([
    top100Films[13],
    top100Films[12],
    top100Films[11],
  ]);

  return (
    <Autocomplete
      multiple
      limitTags={2}
      id="multiple-limit-tags"
      options={top100Films}
      getOptionLabel={(option) => option.title}
      value={value}
      onChange={(event, newValue) => setValue(newValue)}
      slotProps={slotProps}
      renderInput={(params) => renderInput(params, value.length)}
      sx={{ width: '500px' }}
    />
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

## サイズ（Sizes）

小さい入力欄にしたいときは、`size` propを使います。

デモ「Sizes」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#sizes)）

![デモ「Sizes」の画面](/images/mui-complete-manual/components/autocomplete/Sizes.png =700x)

:::details Sizes.tsx（コード、174行）
```tsx:Sizes.tsx
import * as React from 'react';
import Stack from '@mui/material/Stack';
import Chip from '@mui/material/Chip';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';

const removeDescription = 'Press Backspace or Delete to remove';

function getInputDescription(valueLength: number) {
  return valueLength > 0
    ? `${valueLength} selected. From the start of the input, press Left Arrow to focus the selected items`
    : undefined;
}

export default function Sizes() {
  const [standardValue, setStandardValue] = React.useState([top100Films[13]]);
  const [outlinedValue, setOutlinedValue] = React.useState([top100Films[13]]);
  const [filledValue, setFilledValue] = React.useState([top100Films[13]]);

  return (
    <Stack spacing={2} sx={{ width: 500 }}>
      <Autocomplete
        id="size-small-standard"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        defaultValue={top100Films[13]}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="standard"
            label="Size small"
            placeholder="Favorites"
          />
        )}
      />
      <Autocomplete
        multiple
        id="size-small-standard-multi"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        value={standardValue}
        onChange={(event, newValue) => {
          setStandardValue(newValue);
        }}
        slotProps={{
          chip: {
            'aria-description': removeDescription,
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="standard"
            label="Size small"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(standardValue.length),
              },
            }}
          />
        )}
      />
      <Autocomplete
        id="size-small-outlined"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        defaultValue={top100Films[13]}
        renderInput={(params) => (
          <TextField {...params} label="Size small" placeholder="Favorites" />
        )}
      />
      <Autocomplete
        multiple
        id="size-small-outlined-multi"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        value={outlinedValue}
        onChange={(event, newValue) => {
          setOutlinedValue(newValue);
        }}
        slotProps={{
          chip: {
            'aria-description': removeDescription,
          },
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            label="Size small"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(outlinedValue.length),
              },
            }}
          />
        )}
      />
      <Autocomplete
        id="size-small-filled"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        defaultValue={top100Films[13]}
        renderInput={(params) => (
          <TextField
            {...params}
            variant="filled"
            label="Size small"
            placeholder="Favorites"
          />
        )}
      />
      <Autocomplete
        multiple
        id="size-small-filled-multi"
        size="small"
        options={top100Films}
        getOptionLabel={(option) => option.title}
        value={filledValue}
        onChange={(event, newValue) => {
          setFilledValue(newValue);
        }}
        renderValue={(values, getItemProps) =>
          values.map((option, index) => {
            const { key, ...itemProps } = getItemProps({ index });
            return (
              <Chip
                key={key}
                variant="outlined"
                label={option.title}
                size="small"
                aria-description={removeDescription}
                {...itemProps}
              />
            );
          })
        }
        renderInput={(params) => (
          <TextField
            {...params}
            variant="filled"
            label="Size small"
            placeholder="Favorites"
            slotProps={{
              ...params.slotProps,
              htmlInput: {
                ...params.slotProps.htmlInput,
                'aria-description': getInputDescription(filledValue.length),
              },
            }}
          />
        )}
      />
    </Stack>
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

## カスタマイズ（Customization）

### 独自の入力欄（Custom input）

`renderInput` propを使うと、レンダーする入力欄をカスタマイズできます。その引数には、そのまま渡さなければならないpropsが入っています。特に、`params.slotProps.input`（その`ref`を含む）と`params.slotProps.htmlInput`に注意してください。

Autocompleteは、選んだ値を`params.slotProps.input.startAdornment`を通してレンダーします。独自の先頭の装飾を足すときは、渡された装飾も残してください。

```tsx
const getInputSlotProps = (params) => ({
  ...params.slotProps.input,
  startAdornment: (
    <>
      {customStartAdornment}
      {params.slotProps.input.startAdornment}
    </>
  ),
});

<Autocomplete
  options={options}
  renderInput={(params) => (
    <TextField
      {...params}
      slotProps={{
        ...params.slotProps,
        input: getInputSlotProps(params),
      }}
    />
  )}
/>;
```

同じように、`params.slotProps.input.endAdornment`をカスタマイズするときも、渡されたものを残してください。ここにはAutocompleteに組み込まれた操作の部品が入っています。

:::message alert
Autocompleteの中で独自の入力のコンポーネントを使うときは、その下にあるDOM要素へrefを転送してください。
:::

デモ「CustomInputAutocomplete」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#custom-input)）

![デモ「CustomInputAutocomplete」の画面](/images/mui-complete-manual/components/autocomplete/CustomInputAutocomplete.png =700x)

```tsx:CustomInputAutocomplete.tsx
import Autocomplete from '@mui/material/Autocomplete';

const options = ['Option 1', 'Option 2'];

export default function CustomInputAutocomplete() {
  return (
    <label>
      Value:{' '}
      <Autocomplete
        sx={(theme) => ({
          display: 'inline-block',
          '& input': {
            width: 200,
            bgcolor: 'background.paper',
            color: theme.palette.getContrastText(theme.palette.background.paper),
          },
        })}
        id="custom-input-demo"
        options={options}
        renderInput={(params) => (
          <div ref={params.slotProps.input.ref}>
            <input type="text" {...params.slotProps.htmlInput} />
          </div>
        )}
      />
    </label>
  );
}
```

### `styled()`で包む（Wrapping with `styled()`）

Autocompleteはジェネリックなコンポーネントです。TypeScriptは`options` propから選択肢の型を推論し、その型を`getOptionLabel`、`renderOption`、`onChange`などのpropsの型付けに使います。`styled()`ユーティリティで包むと、これらのジェネリックの型が失われ、選択肢の型は`unknown`になります。型を残すには、スタイルを当てたコンポーネントを`typeof Autocomplete`にキャストし直します。

```tsx
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { styled } from '@mui/material/styles';

interface Film {
  label: string;
  year: number;
}

const StyledAutocomplete = styled(Autocomplete)({
  // your custom styles go here
}) as typeof Autocomplete;

function FilmPicker({ films }: { films: Film[] }) {
  return (
    <StyledAutocomplete
      options={films}
      getOptionLabel={(option) => option.label} // option is typed as Film
      renderInput={(params) => <TextField {...params} label="Film" />}
    />
  );
}
```

### 選択肢をアプリ全体でカスタマイズする（Globally customized options）

アプリのすべてのAutocompleteの選択肢をまとめてカスタマイズするには、[テーマの既定のprops](https://mui.com/material-ui/customization/theme-components/#theme-default-props)を使い、`defaultProps`のキーに`renderOption`のプロパティを設定します。`renderOption`のプロパティは、4つめの引数として`ownerState`を受け取ります。ここにはpropsとコンポーネントの内部の状態が入っています。ラベルを表示するには、`ownerState`の`getOptionLabel` propを使えます。この方法なら、選択肢のスタイルを揃えたまま、Autocompleteごとに違う選択肢を使えます。

デモ「GloballyCustomizedOptions」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#globally-customized-options)）

![デモ「GloballyCustomizedOptions」の画面](/images/mui-complete-manual/components/autocomplete/GloballyCustomizedOptions.png =700x)

```tsx
<ThemeProvider theme={customTheme(outerTheme)}>
  <Stack spacing={5} sx={{ width: 300 }}>
    <MovieSelect />
    <CountrySelect />
  </Stack>
</ThemeProvider>
```

:::details GloballyCustomizedOptions.tsx（コードの全体、115行）
```tsx:GloballyCustomizedOptions.tsx
import Autocomplete, { autocompleteClasses } from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import type { Theme } from '@mui/material/styles';
import { createTheme, useTheme, ThemeProvider } from '@mui/material/styles';

// Theme.ts
const customTheme = (outerTheme: Theme) =>
  createTheme({
    cssVariables: {
      colorSchemeSelector: 'class',
    },
    palette: {
      mode: outerTheme.palette.mode,
    },
    components: {
      MuiAutocomplete: {
        defaultProps: {
          renderOption: (props, option, state, ownerState) => {
            const { key, ...optionProps } = props;
            return (
              <Box
                key={key}
                sx={{
                  borderRadius: '8px',
                  margin: '5px',
                  [`&.${autocompleteClasses.option}`]: {
                    padding: '8px',
                  },
                }}
                component="li"
                {...optionProps}
              >
                {ownerState.getOptionLabel(option)}
              </Box>
            );
          },
        },
      },
    },
  });

export default function GloballyCustomizedOptions() {
  // useTheme is used to determine the dark or light mode of the docs to maintain the Autocomplete component default styles.
  const outerTheme = useTheme();

  return (
    <ThemeProvider theme={customTheme(outerTheme)}>
      <Stack spacing={5} sx={{ width: 300 }}>
        <MovieSelect />
        <CountrySelect />
      </Stack>
    </ThemeProvider>
  );
}

function MovieSelect() {
  return (
    <Autocomplete
      options={top100Films}
      getOptionLabel={(option: FilmOptionType) => `${option.title} (${option.year})`}
      id="movie-customized-option-demo"
      disableCloseOnSelect
      renderInput={(params) => (
        <TextField {...params} label="Choose a movie" variant="standard" />
      )}
    />
  );
}

function CountrySelect() {
  return (
    <Autocomplete
      options={countries}
      disableCloseOnSelect
      getOptionLabel={(option: CountryType) =>
        `${option.label} (${option.code}) +${option.phone}`
      }
      renderInput={(params) => <TextField {...params} label="Choose a country" />}
    />
  );
}

interface CountryType {
  code: string;
  label: string;
  phone: string;
  suggested?: boolean;
}

// From https://bitbucket.org/atlassian/atlaskit-mk-2/raw/4ad0e56649c3e6c973e226b7efaeb28cb240ccb0/packages/core/select/src/data/countries.js
const countries: readonly CountryType[] = [
  { code: 'AD', label: 'Andorra', phone: '376' },
  {
    code: 'AE',
    label: 'United Arab Emirates',
    phone: '971',
  },
  { code: 'AF', label: 'Afghanistan', phone: '93' },
  // …ほか245件は省略しています。全体は公式のソースにあります
];

interface FilmOptionType {
  title: string;
  year: number;
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

### GitHubのピッカー（GitHub's picker）

このデモは、GitHubのラベルのピッカーを再現しています。

デモ「GitHubLabel」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#githubs-picker)）

![デモ「GitHubLabel」の画面](/images/mui-complete-manual/components/autocomplete/GitHubLabel.png =700x)

コードは321行あるので載せていません。[GitHubLabel.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/GitHubLabel.tsx)

コンポーネントではなく`useAutocomplete`フックを使うカスタマイズの例は、[カスタマイズしたフック](https://mui.com/material-ui/react-autocomplete/#customized-hook)の節を参照してください。

### ヒント（Hint）

次のデモでは、Autocompleteにヒントの機能を足す方法を示します。

デモ「AutocompleteHint」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#hint)）

![デモ「AutocompleteHint」の画面](/images/mui-complete-manual/components/autocomplete/AutocompleteHint.png =700x)

:::details AutocompleteHint.tsx（コード、78行）
```tsx:AutocompleteHint.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export default function AutocompleteHint() {
  const hint = React.useRef('');
  const [inputValue, setInputValue] = React.useState('');
  return (
    <Autocomplete
      onKeyDown={(event) => {
        if (event.key === 'Tab') {
          if (hint.current) {
            setInputValue(hint.current);
            event.preventDefault();
          }
        }
      }}
      onClose={() => {
        hint.current = '';
      }}
      onChange={(event, newValue) => {
        setInputValue(newValue && newValue.label ? newValue.label : '');
      }}
      disablePortal
      resetHighlightOnMouseLeave
      inputValue={inputValue}
      id="combo-box-hint-demo"
      options={top100Films}
      sx={{ width: 300 }}
      renderInput={(params) => {
        return (
          <Box sx={{ position: 'relative' }}>
            <Typography
              sx={{
                position: 'absolute',
                opacity: 0.5,
                left: 14,
                top: 16,
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                width: 'calc(100% - 75px)', // Adjust based on padding of TextField
              }}
            >
              {hint.current}
            </Typography>
            <TextField
              {...params}
              onChange={(event) => {
                const newValue = event.target.value;
                setInputValue(newValue);
                const matchingOption = top100Films.find((option) =>
                  option.label.startsWith(newValue),
                );

                if (newValue && matchingOption) {
                  hint.current = matchingOption.label;
                } else {
                  hint.current = '';
                }
              }}
              label="Movie"
            />
          </Box>
        );
      }}
    />
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { label: 'The Shawshank Redemption', year: 1994 },
  { label: 'The Godfather', year: 1972 },
  { label: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

## 強調表示（Highlights）

次のデモは、[autosuggest-highlight](https://github.com/moroshko/autosuggest-highlight)を使っています。これは、autosuggestやautocompleteのコンポーネントの中の文字を強調するための、小さな（1 kB）ユーティリティです。

デモ「Highlights」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#highlights)）

![デモ「Highlights」の画面](/images/mui-complete-manual/components/autocomplete/Highlights.png =700x)

```tsx:Highlights.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import parse from 'autosuggest-highlight/parse';
import match from 'autosuggest-highlight/match';

export default function Highlights() {
  return (
    <Autocomplete
      sx={{ width: 300 }}
      options={top100Films}
      getOptionLabel={(option) => option.title}
      renderInput={(params) => (
        <TextField {...params} label="Highlights" margin="normal" />
      )}
      renderOption={(props, option, { inputValue }) => {
        const { key, ...optionProps } = props;
        const matches = match(option.title, inputValue, { insideWords: true });
        const parts = parse(option.title, matches);

        return (
          <li key={key} {...optionProps}>
            <div>
              {parts.map((part, index) => (
                <span
                  key={index}
                  style={{
                    fontWeight: part.highlight ? 700 : 400,
                  }}
                >
                  {part.text}
                </span>
              ))}
            </div>
          </li>
        );
      }}
    />
  );
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```

## 独自の絞り込み（Custom filter）

このコンポーネントは、`filterOptions` propに渡せる絞り込みの関数を作るファクトリーを公開しています。これを使って、選択肢の既定の絞り込みの動作を変えられます。

```js
import { createFilterOptions } from '@mui/material/Autocomplete';
```

### `createFilterOptions(config) => filterOptions`

#### 引数（Arguments）

1. `config`（object、任意）

- `config.ignoreAccents`（bool、任意）：既定値は`true`です。発音区別符号を取り除きます。
- `config.ignoreCase`（bool、任意）：既定値は`true`です。すべてを小文字にします。
- `config.limit`（number、任意）：既定値はnullです。表示する候補の選択肢の数を制限します。たとえば`config.limit`が`100`なら、一致した選択肢のうち最初の`100`個だけを表示します。多くの選択肢が一致し、仮想化を設定していないときに役に立ちます。
- `config.matchFrom`（'any' | 'start'、任意）：既定値は`'any'`です。
- `config.stringify`（func、任意）：選択肢を文字列に変える方法を制御します。この文字列を入力した文字と照らし合わせます。
- `config.trim`（bool、任意）：既定値は`false`です。末尾の空白を取り除きます。

:::message
【この本の注釈】補足：`config.trim`を`true`にすると、v9.6.0の実装では入力した文字の前後の空白を取り除いてから照らし合わせます。原文の「末尾の空白」だけではありません（根拠：MUI v9.6.0のuseAutocompleteの実装）。
:::

#### 戻り値（Returns）

`filterOptions`：返された絞り込みの関数は、`Autocomplete`コンポーネントの`filterOptions` propか、フックの同じ名前の引数に、そのまま渡せます。

次のデモでは、選択肢が入力した文字で始まっていなければなりません。

```jsx
const filterOptions = createFilterOptions({
  matchFrom: 'start',
  stringify: (option) => option.title,
});

<Autocomplete filterOptions={filterOptions} />;
```

デモ「Filter」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#createfilteroptions-config-filteroptions)）

![デモ「Filter」の画面](/images/mui-complete-manual/components/autocomplete/Filter.png =700x)

```tsx
<Autocomplete
  options={top100Films}
  getOptionLabel={(option) => option.title}
  filterOptions={filterOptions}
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="Custom filter" />}
/>
```

:::details Filter.tsx（コードの全体、32行）
```tsx:Filter.tsx
import TextField from '@mui/material/TextField';
import Autocomplete, { createFilterOptions } from '@mui/material/Autocomplete';

const filterOptions = createFilterOptions({
  matchFrom: 'start',
  stringify: (option: FilmOptionType) => option.title,
});

export default function Filter() {
  return (
    <Autocomplete
      options={top100Films}
      getOptionLabel={(option) => option.title}
      filterOptions={filterOptions}
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Custom filter" />}
    />
  );
}

interface FilmOptionType {
  title: string;
  year: number;
}

// Top 100 films as rated by IMDb users. http://www.imdb.com/chart/top
const top100Films = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか97件は省略しています。全体は公式のソースにあります
];
```
:::

### 高度な絞り込み（Advanced）

あいまい一致のような、より豊かな絞り込みの仕組みが必要なら、[match-sorter](https://github.com/kentcdodds/match-sorter)を検討することをお勧めします。たとえば次のとおりです。

```jsx
import { matchSorter } from 'match-sorter';

const filterOptions = (options, { inputValue }) => matchSorter(options, inputValue);

<Autocomplete filterOptions={filterOptions} />;
```

## 仮想化（Virtualization）

ランダムに作った10,000個の選択肢の中から検索します。リストは[react-window](https://github.com/bvaughn/react-window)で仮想化しています。

デモ「Virtualize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#virtualization)）

![デモ「Virtualize」の画面](/images/mui-complete-manual/components/autocomplete/Virtualize.png =700x)

コードは216行あるので載せていません。[Virtualize.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/Virtualize.tsx)

## イベント（Events）

キーの既定の処理を止めたいときは、イベントの`defaultMuiPrevented`プロパティを`true`にします。

```jsx
<Autocomplete
  onKeyDown={(event) => {
    if (event.key === 'Enter') {
      // Prevent's default 'Enter' behavior.
      event.defaultMuiPrevented = true;
      // your handler code
    }
  }}
/>
```

## 制限（Limitations）

### 自動補完と自動入力（autocomplete/autofill）

ブラウザには、利用者がフォームの入力欄を埋めるのを助ける経験則の仕組みがあります。ただし、これがこのコンポーネントの使い心地を損なうことがあります。

既定では、このコンポーネントは`autoComplete="off"`属性で、入力欄の「autocomplete」の機能（ある欄に利用者が以前のセッションで入力したものを覚えておく機能）を無効にします。Google Chromeは、いまのところこの属性の設定に対応していません（[Issue 41239842](https://issues.chromium.org/issues/41239842)）。回避策として、`id`を取り除き、コンポーネントにランダムなidを作らせる方法があります。

過去に入力した値を覚えるほかに、ブラウザは「autofill」の候補（保存したログイン、住所、支払いの情報）を出すこともあります。autofillを避けたいときは、次の方法を試せます。

- ブラウザが使える情報が漏れない名前を入力欄に付けます。たとえば`id="country"`ではなく`id="field1"`にします。idを空にすると、コンポーネントはランダムなidを使います。
- `autoComplete="new-password"`を設定します（この属性の設定がある入力欄には、強いパスワードを提案するブラウザもあります）。

  ```jsx
  <TextField
    {...params}
    slotProps={{
      ...params.slotProps,
      htmlInput: {
        ...params.slotProps.htmlInput,
        autoComplete: 'new-password',
      },
    }}
  />
  ```

詳しくは[MDNのガイド](https://developer.mozilla.org/en-US/docs/Web/Security/Practical_implementation_guides/Turning_off_form_autocompletion)を参照してください。

### ListboxComponent

独自の`ListboxComponent` propを渡すときは、スクロールさせたいコンテナーの`role`属性を`listbox`にしてください。こうすると、キーボードで移動するときなどに、スクロールが正しく動きます。

:::message
【この本の注釈】補足：`ListboxComponent` propはv9で取り除かれ、`slots.listbox`に置き換わりました。元のリストボックスのスタイルを残したまま部品だけを替えるときは、このページのVirtualizeのデモのように`slotProps.listbox.component`を使います（根拠：公式のUpgrade to v9のページと、Migrating from deprecated APIsのページ）。
:::

## アクセシビリティ（Accessibility）

（WAI-ARIA：https://www.w3.org/WAI/ARIA/apg/patterns/combobox/）

テキストボックスにはラベルを付けることをお勧めします。このコンポーネントは、WAI-ARIAのオーサリングプラクティスを実装しています。
