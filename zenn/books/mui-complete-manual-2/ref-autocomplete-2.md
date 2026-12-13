---
title: "部品：Autocomplete（2/3）無効な選択肢（Disabled options）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので3章に分けています（これは2章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)

デモには、公式のコードを既定のテーマで描いた画面の画像を載せています。画像は見た目を確かめるためのもので、押しても開いたり切り替わったりしません。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 無効な選択肢（Disabled options）

デモ「DisabledOptions」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#disabled-options)）

![デモ「DisabledOptions」の画面](/images/mui-complete-manual/components/autocomplete/DisabledOptions.png =700x)

```tsx
<Autocomplete
  options={timeSlots}
  getOptionDisabled={(option) =>
    option === timeSlots[0] || option === timeSlots[2]
  }
  sx={{ width: 300 }}
  renderInput={(params) => <TextField {...params} label="Disabled options" />}
/>
```

:::details DisabledOptions.tsx（コードの全体、23行）
```tsx:DisabledOptions.tsx
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

export default function DisabledOptions() {
  return (
    <Autocomplete
      options={timeSlots}
      getOptionDisabled={(option) =>
        option === timeSlots[0] || option === timeSlots[2]
      }
      sx={{ width: 300 }}
      renderInput={(params) => <TextField {...params} label="Disabled options" />}
    />
  );
}

// One time slot every 30 minutes.
const timeSlots = Array.from(new Array(24 * 2)).map(
  (_, index) =>
    `${index < 20 ? '0' : ''}${Math.floor(index / 2)}:${
      index % 2 === 0 ? '00' : '30'
    }`,
);
```
:::

## `useAutocomplete`

高度なカスタマイズのために、描画を伴わない（ヘッドレスの）`useAutocomplete()`フックを公開しています。このフックは、JSXのレンダーに関わるpropsを除いて、Autocompleteコンポーネントとほぼ同じオプションを受け取ります。Autocompleteコンポーネントはこのフックで作られています。

```tsx
import useAutocomplete from '@mui/material/useAutocomplete';
```

- [gzipで圧縮して4.6 kB](https://bundlephobia.com/package/@mui/material)です。

デモ「UseAutocomplete」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#useautocomplete)）

![デモ「UseAutocomplete」の画面](/images/mui-complete-manual/components/autocomplete/UseAutocomplete.png =700x)

```tsx
<div {...getRootProps()}>
  <Label {...getInputLabelProps()}>useAutocomplete</Label>
  <Input {...getInputProps()} />
</div>
{groupedOptions.length > 0 ? (
  <Listbox {...getListboxProps()}>
    {groupedOptions.map((option, index) => {
      const { key, ...optionProps } = getOptionProps({ option, index });
      return (
        <li key={key} {...optionProps}>
          {option.title}
        </li>
      );
    })}
  </Listbox>
) : null}
```

:::details UseAutocomplete.tsx（コードの全体、85行）
```tsx:UseAutocomplete.tsx
import useAutocomplete from '@mui/material/useAutocomplete';
import { styled } from '@mui/system';

const Label = styled('label')({
  display: 'block',
});

const Input = styled('input')(({ theme }) => ({
  width: 200,
  backgroundColor: '#fff',
  color: '#000',
  ...theme.applyStyles('dark', {
    backgroundColor: '#000',
    color: '#fff',
  }),
}));

const Listbox = styled('ul')(({ theme }) => ({
  width: 200,
  margin: 0,
  padding: 0,
  zIndex: 1,
  position: 'absolute',
  listStyle: 'none',
  backgroundColor: '#fff',
  overflow: 'auto',
  maxHeight: 200,
  border: '1px solid rgba(0,0,0,.25)',
  '& li.Mui-focused': {
    backgroundColor: '#4a8df6',
    color: 'white',
    cursor: 'pointer',
  },
  '& li:active': {
    backgroundColor: '#2977f5',
    color: 'white',
  },
  ...theme.applyStyles('dark', {
    backgroundColor: '#000',
  }),
}));

export default function UseAutocomplete() {
  const {
    getRootProps,
    getInputLabelProps,
    getInputProps,
    getListboxProps,
    getOptionProps,
    groupedOptions,
  } = useAutocomplete({
    id: 'use-autocomplete-demo',
    options: top100Films,
    getOptionLabel: (option) => option.title,
  });

  return (
    <div>
      <div {...getRootProps()}>
        <Label {...getInputLabelProps()}>useAutocomplete</Label>
        <Input {...getInputProps()} />
      </div>
      {groupedOptions.length > 0 ? (
        <Listbox {...getListboxProps()}>
          {groupedOptions.map((option, index) => {
            const { key, ...optionProps } = getOptionProps({ option, index });
            return (
              <li key={key} {...optionProps}>
                {option.title}
              </li>
            );
          })}
        </Listbox>
      ) : null}
    </div>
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

### カスタマイズしたフック（Customized hook）

デモ「CustomizedHook」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#customized-hook)）

![デモ「CustomizedHook」の画面](/images/mui-complete-manual/components/autocomplete/CustomizedHook.png =700x)

```tsx
<CustomAutocomplete<FilmOptionType>
  id="customized-hook-demo"
  defaultValue={[top100Films[1]]}
  options={top100Films}
  getOptionLabel={(option) => option.title}
/>
```

コードは243行あるので載せていません。[CustomizedHook.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/CustomizedHook.tsx)

フックではなく`Autocomplete`コンポーネントを使う例は、[カスタマイズ](https://mui.com/material-ui/react-autocomplete/#customization)の節を参照してください。

## 非同期のリクエスト（Asynchronous requests）

このコンポーネントは、2つの異なる非同期の使い方に対応しています。

- [開いたときに読み込む](#%E9%96%8B%E3%81%84%E3%81%9F%E3%81%A8%E3%81%8D%E3%81%AB%E8%AA%AD%E3%81%BF%E8%BE%BC%E3%82%80%EF%BC%88load-on-open%EF%BC%89)：コンポーネントが操作されるのを待ってから選択肢を読み込みます。
- [入力しながら検索する](#%E5%85%A5%E5%8A%9B%E3%81%97%E3%81%AA%E3%81%8C%E3%82%89%E6%A4%9C%E7%B4%A2%E3%81%99%E3%82%8B%EF%BC%88search-as-you-type%EF%BC%89)：キーを押すたびに新しいリクエストを出します。

### 開いたときに読み込む（Load on open）

ネットワークのリクエストが終わるまで、読み込み中の状態を表示します。

デモ「Asynchronous」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#load-on-open)）

![デモ「Asynchronous」の画面](/images/mui-complete-manual/components/autocomplete/Asynchronous.png =700x)

:::details Asynchronous.tsx（コード、78行）
```tsx:Asynchronous.tsx
import * as React from 'react';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
import CircularProgress from '@mui/material/CircularProgress';

interface Film {
  title: string;
  year: number;
}

function sleep(duration: number): Promise<void> {
  return new Promise<void>((resolve) => {
    setTimeout(() => {
      resolve();
    }, duration);
  });
}

export default function Asynchronous() {
  const [open, setOpen] = React.useState(false);
  const [options, setOptions] = React.useState<readonly Film[]>([]);
  const [loading, setLoading] = React.useState(false);

  const handleOpen = () => {
    setOpen(true);
    (async () => {
      setLoading(true);
      await sleep(1e3); // For demo purposes.
      setLoading(false);

      setOptions([...topFilms]);
    })();
  };

  const handleClose = () => {
    setOpen(false);
    setOptions([]);
  };

  return (
    <Autocomplete
      sx={{ width: 300 }}
      open={open}
      onOpen={handleOpen}
      onClose={handleClose}
      isOptionEqualToValue={(option, value) => option.title === value.title}
      getOptionLabel={(option) => option.title}
      options={options}
      loading={loading}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Asynchronous"
          slotProps={{
            ...params.slotProps,
            input: {
              ...params.slotProps.input,
              endAdornment: (
                <React.Fragment>
                  {loading ? <CircularProgress color="inherit" size={20} /> : null}
                  {params.slotProps.input.endAdornment}
                </React.Fragment>
              ),
            },
          }}
        />
      )}
    />
  );
}

// Top films as rated by IMDb users. http://www.imdb.com/chart/top
const topFilms = [
  { title: 'The Shawshank Redemption', year: 1994 },
  { title: 'The Godfather', year: 1972 },
  { title: 'The Godfather: Part II', year: 1974 },
  // …ほか29件は省略しています。全体は公式のソースにあります
];
```
:::

### 入力しながら検索する（Search as you type）

キーを押すたびに新しい選択肢を取得し、テキストボックスのいまの値でサーバー側で絞り込む仕組みなら、リクエストの間引き（スロットリング）を考えるとよいでしょう。

あわせて、`filterOptions` propを上書きして、`Autocomplete`コンポーネントに組み込まれた絞り込みを無効にする必要があります。

```jsx
<Autocomplete filterOptions={(x) => x} />
```

### Google Mapsの場所（Google Maps place）

Google Maps Places Autocompleteのための、カスタマイズしたUIです。このデモでは、[Google Maps JavaScript](https://developers.google.com/maps/documentation/javascript/overview)と[Google Places](https://developers.google.com/maps/documentation/places/web-service/overview)のAPIを読み込む必要があります。

デモ「GoogleMaps」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#google-maps-place)）

![デモ「GoogleMaps」の画面](/images/mui-complete-manual/components/autocomplete/GoogleMaps.png =700x)

コードは351行あるので載せていません。[GoogleMaps.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/GoogleMaps.tsx)

このデモは、[autosuggest-highlight](https://github.com/moroshko/autosuggest-highlight)を使っています。これは、autosuggestやautocompleteのコンポーネントの中の文字を強調するための、小さな（1 kB）ユーティリティです。

:::message alert
Google Maps JavaScript APIとPlaces APIを使い始める前に、自分の[APIキー](https://developers.google.com/maps/documentation/javascript/get-api-key)を取得する必要があります。

このデモでは、APIへのリクエストの割り当て量が限られています。割り当て量を超えると、「Paris」に対する応答が表示されます。
:::

### 無限の読み込み（Infinite loading）

このデモでは、`@tanstack/react-query`を使い、いまのリストの最後に達したときに新しいデータを取得して、既存の`options`に足していきます。リストは`@tanstack/react-virtual`で仮想化しています。

デモ「InfiniteLoading」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#infinite-loading)）

![デモ「InfiniteLoading」の画面](/images/mui-complete-manual/components/autocomplete/InfiniteLoading.png =700x)

```tsx
<QueryClientProvider client={queryClient}>
  <InfiniteQueryAutocomplete />
</QueryClientProvider>
```

コードは356行あるので載せていません。[InfiniteLoading.tsxの全体（GitHub）](https://github.com/mui/material-ui/blob/v9.6.0/docs/data/material/components/autocomplete/InfiniteLoading.tsx)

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
