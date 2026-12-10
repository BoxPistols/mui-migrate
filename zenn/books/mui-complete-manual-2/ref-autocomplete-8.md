---
title: "部品：Autocomplete（8/8）仮想化（Virtualization）"
---

:::message
この章は、MUI公式ドキュメント（Material UI v9.6.0）の次のページを日本語に訳したものです。長いので8章に分けています（これは8章め）。原文の著作権表示とライセンス（MIT）は「ライセンスと原文の出どころ」の章にあります。「【この本の注釈】」で始まる囲みは、この本で足した説明です。
- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)
- [Autocomplete API](https://mui.com/material-ui/api/autocomplete/)

デモには、公式のコードを既定のテーマで描いた見本を載せています。見本は見た目を確かめるためのもので、押しても開いたり切り替わったりしません（Zennの埋め込みではJavaScriptが動かないためです）。写真は絵に置き換えています。動きは、各デモの「公式サイトで動きを見る」から確かめられます。
:::

## 仮想化（Virtualization）

ランダムに作った10,000個の選択肢の中から検索します。リストは[react-window](https://github.com/bvaughn/react-window)で仮想化しています。

デモ「Virtualize」（[公式サイトで動きを見る](https://mui.com/material-ui/react-autocomplete/#virtualization)）

```html-embed
<div class="mui-demo"><div class="MuiAutocomplete-hasPopupIcon x2"><div class="x3"><label class="x4" data-shrink="false" for="_r_1_" id="_r_1_-label">10,000 options</label><div class="MuiOutlinedInput-root MuiInputBase-formControl MuiAutocomplete-inputRoot x0"><span aria-invalid="false" id="_r_1_" class="MuiAutocomplete-input x5" aria-autocomplete="list" aria-expanded="false" role="combobox" style="overflow: hidden; white-space: nowrap;"></span><div class="MuiAutocomplete-endAdornment x6"><span class="x1" aria-label="Open" title="Open" role="button" style="font-family: Arial; line-height: normal; letter-spacing: normal;"><svg class="x7" aria-hidden="true" viewBox="0 0 24 24"><path d="M7 10l5 5 5-5z"></path></svg></span></div><fieldset aria-hidden="true" class="x8"><legend class="x9"><span>10,000 options</span></legend></fieldset></div></div></div></div><style>:root{--mui-shape-borderRadius:4px}:root,[data-theme="light"]{--mui-palette-common-onBackgroundChannel:0 0 0;--mui-palette-text-primary:rgba(0,0,0,0.87);--mui-palette-text-secondary:rgba(0,0,0,0.6);--mui-palette-background-default:#fff;--mui-palette-action-active:rgba(0,0,0,0.54);--mui-palette-Input-autofillWebkitBoxShadow:none;--mui-opacity-inputPlaceholder:0.42;color-scheme:light}[data-theme="dark"]{--mui-palette-common-onBackgroundChannel:255 255 255;--mui-palette-text-primary:#fff;--mui-palette-text-secondary:rgba(255,255,255,0.7);--mui-palette-background-default:#121212;--mui-palette-action-active:#fff;--mui-palette-Input-autofillWebkitBoxShadow:0 0 0 100px #266798 inset;--mui-opacity-inputPlaceholder:0.5;color-scheme:dark}.x0{--_trailingPad:14px;font-family:Roboto,Helvetica,Arial,sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;color:var(--mui-palette-text-primary);box-sizing:border-box;display:inline-flex;align-items:center;width:100%;position:relative;border-radius:var(--mui-shape-borderRadius);padding-right:var(--_trailingPad)}.x1,.x3{display:inline-flex}.x1{align-items:center;justify-content:center;position:relative;box-sizing:border-box;background-color:transparent;border:0px;margin:0px -2px 0px 0px;vertical-align:middle;appearance:none;text-decoration:none;text-align:center;flex:0 0 auto;font-size:1.5rem;border-radius:50%;color:var(--mui-palette-action-active);padding:2px}.x3{flex-direction:column;position:relative;min-width:0;padding:0;margin:0;border:0;vertical-align:top;width:100%}.mui-demo{justify-content:center;padding:24px;display:flex}.x2{width:300px}.x4{color:var(--mui-palette-text-secondary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.4375em;letter-spacing:0.00938em;padding:0;position:relative;display:block;transform-origin:top left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;position:absolute;left:0;top:0;transform:translate(0,20px) scale(1);z-index:1;transform:translate(14px,16px) scale(1);max-width:calc(100% - 24px)}.x5{font:inherit;letter-spacing:inherit;color:currentColor;padding:4px 0 5px;border:0;box-sizing:content-box;background:none;height:1.4375em;margin:0;display:block;min-width:0;width:100%;animation-name:mui-auto-fill-cancel;animation-duration:10ms;padding:16.5px 14px;padding-right:0}.x6{position:absolute;right:0;top:50%;transform:translate(0,-50%)}.x7{width:1em;height:1em;display:inline-block;flex-shrink:0;fill:currentColor;font-size:1.5rem}.x8{text-align:left;position:absolute;bottom:0;right:0;top:-5px;left:0;margin:0;padding:0 8px;border-radius:inherit;border-style:solid;border-width:1px;overflow:hidden;min-width:0%;border-color:rgba(var(--mui-palette-common-onBackgroundChannel) / 0.23)}.x9{float:unset;width:auto;overflow:hidden;display:block;padding:0;height:11px;font-size:0.75em;visibility:hidden;max-width:0.01px;white-space:nowrap}html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;box-sizing:border-box;-webkit-text-size-adjust:100%}*,*::before,*::after{box-sizing:inherit}strong,b{font-weight:700}body{margin:0;color:var(--mui-palette-text-primary);font-family:"Roboto","Helvetica","Arial",sans-serif;font-weight:400;font-size:1rem;line-height:1.5;letter-spacing:0.00938em;background-color:var(--mui-palette-background-default)}body::backdrop{background-color:var(--mui-palette-background-default)}.MuiAutocomplete-hasPopupIcon.x2 .MuiAutocomplete-inputRoot{padding-right:30px}.x2 .MuiAutocomplete-inputRoot .MuiAutocomplete-input{width:0;min-width:30px}.x2 .MuiOutlinedInput-root{padding:9px}.MuiAutocomplete-hasPopupIcon.x2 .MuiOutlinedInput-root{padding-right:39px}.x2 .MuiOutlinedInput-root .MuiAutocomplete-input{padding:7.5px 4px 7.5px 5px}.x2 .MuiOutlinedInput-root .MuiAutocomplete-endAdornment{right:9px}.x2 .MuiAutocomplete-input{flex-grow:1;text-overflow:ellipsis;opacity:0}.x2 .MuiAutocomplete-input{opacity:1}.x5::-webkit-input-placeholder{color:currentColor;opacity:var(--mui-opacity-inputPlaceholder)}.x5:invalid{box-shadow:none}.x5::-webkit-search-decoration{-webkit-appearance:none}label[data-shrink=false]+.MuiInputBase-formControl .x5::-webkit-input-placeholder{opacity:0!important}.x5:-webkit-autofill{animation-duration:5000s;animation-name:mui-auto-fill}.x5:-webkit-autofill{border-radius:inherit;-webkit-box-shadow:var(--mui-palette-Input-autofillWebkitBoxShadow)}*:where([data-theme="dark"]) .x5:-webkit-autofill{-webkit-text-fill-color:#fff;caret-color:#fff}.x9>span{padding-left:5px;padding-right:5px;display:inline-block;opacity:0;visibility:visible}</style>
```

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

# APIリファレンス

## Autocomplete API

ReactのAutocompleteコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

### デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Autocomplete](https://mui.com/material-ui/react-autocomplete/)

### インポート（Import）
```jsx
import Autocomplete from '@mui/material/Autocomplete';
// or
import { Autocomplete } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](https://mui.com/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

### Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| options\* | array | \- | Autocompleteに表示する選択肢のリストです。 |
| renderInput\* | func | \- | inputをレンダーします。注：renderInput propは、TextFieldコンポーネントか、InputProps.refを正しく受け渡してinputPropsを展開する互換の独自コンポーネントを返す必要があります。これにより、Autocompleteの内部の処理（フォーカスの管理やキーボード操作など）と正しく連携します。DatePickerやSelectのようなコンポーネントを直接使うのは避けてください。必要なpropsを受け渡さない場合があり、実行時のエラーや予期しない動作につながります。シグネチャ:function(params: object) => ReactNode |
| autoComplete | bool | false | trueの場合、選ばれた候補のうち利用者がまだ入力していない部分（補完文字列）を、テキストボックスの入力カーソルの後ろにそのまま表示します。この補完文字列は見た目で強調され、選択された状態になります。 |
| autoHighlight | bool | false | trueの場合、最初の選択肢を自動で強調表示します。 |
| autoSelect | bool | false | trueの場合、次のいずれかの条件で、inputのフォーカスが外れたときに値を更新します。\- キーボード操作またはautoHighlightで強調表示された選択肢を選びます。ホバーとタッチによる強調表示は無視されます。- それ以外で、freeSoloモードの場合は、入力した文字が値になります。 |
| blurOnSelect | 'mouse'\| 'touch'\| bool | false | 選択肢が選ばれたときにinputのフォーカスを外すかどうかを決めます。false：inputのフォーカスを外しません。true：常にinputのフォーカスを外します。touch：タッチのイベントのあとにinputのフォーカスを外します。mouse：マウスのイベントのあとにinputのフォーカスを外します。 |
| classes | object | \- | コンポーネントに適用されるスタイルを上書きまたは拡張します。詳細は下の[CSSクラスのAPI](#css%E3%82%AF%E3%83%A9%E3%82%B9%EF%BC%88css-classes%EF%BC%89)を参照してください。 |
| clearIcon | node | <ClearIcon fontSize="small" /> | 既定の消去アイコンの代わりに表示するアイコンです。 |
| clearOnBlur | bool | !props.freeSolo | trueの場合、値が選ばれていなければ、フォーカスが外れたときにinputの文字を消去します。利用者が新しい値を入力しやすくしたい場合はtrueにします。利用者が検索を続けやすくしたい場合はfalseにします。 |
| clearOnEscape | bool | false | trueの場合、ポップアップが閉じているときに利用者がEscapeキーを押すと、すべての値を消去します。 |
| clearText | string | 'Clear' | 「消去」アイコンのボタンの既定の文字を上書きします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| closeText | string | 'Close' | 「ポップアップを閉じる」アイコンのボタンの既定の文字を上書きします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| defaultValue | any | props.multiple ? \[\] : null | 既定値です。コンポーネントが制御されていないときに使います。 |
| disableClearable | bool | false | trueの場合、inputを消去できません。 |
| disableCloseOnSelect | bool | false | trueの場合、値が選ばれてもポップアップを閉じません。 |
| disabled | bool | false | trueの場合、コンポーネントは無効になります。 |
| disabledItemsFocusable | bool | false | trueの場合、無効になっている項目にもフォーカスできるようにします。 |
| disableListWrap | bool | false | trueの場合、ポップアップの中のリストボックスでフォーカスが端から反対の端へ回りません。 |
| disablePortal | bool | false | trueの場合、Popperの内容を親のコンポーネントのDOMの階層の下に置きます。 |
| filterOptions | func | createFilterOptions() | 検索のときにレンダーする、絞り込んだ選択肢を決める関数です。シグネチャ:function(options: Array<Value>, state: object) => Array<Value>。options：レンダーする選択肢です。state：コンポーネントの状態です。 |
| filterSelectedOptions | bool | false | trueの場合、選ばれた選択肢をリストボックスから隠します。 |
| forcePopupIcon | 'auto'\| bool | 'auto' | ポップアップのアイコンを必ず表示します。 |
| freeSolo | bool | false | trueの場合、Autocompleteはfree solo（自由入力）になります。つまり、利用者の入力は用意された選択肢に縛られません。 |
| fullWidth | bool | false | trueの場合、inputはコンテナの幅いっぱいに広がります。Autocompleteはundefinedとfalseを区別します。undefinedの場合、内側のinputはコンテナの幅いっぱいに広がります。falseの場合、内側のinputは本来の幅に制限されます。 |
| getLimitTagsText | func | (more) => \`+${more}\` | タグが省略されたとき（limitTags）に表示するラベルです。シグネチャ:function(more: number) => ReactNode。more：省略されたタグの数です。 |
| getOptionDisabled | func | \- | 指定した選択肢を無効の状態にするかどうかを決めるのに使います。シグネチャ:function(option: Value) => boolean。option: Value：判定する選択肢です。 |
| getOptionKey | func | \- | 指定した選択肢のキーを決めるのに使います。選択肢のラベルが一意でない場合に役立ちます（既定ではラベルをキーに使うためです）。シグネチャ:function(option: Value) => string \| number。option：キーを求める選択肢です。 |
| getOptionLabel | func | (option) => option.label ?? option | 指定した選択肢の文字列の値を決めるのに使います。inputへの入力に使われます（renderOptionを指定していない場合は、リストボックスの選択肢にも使われます）。free soloモードで使う場合は、選択肢の型と文字列の両方を受け付ける必要があります。シグネチャ:function(option: Value \| string) => string |
| getOptionValue | func | \- | 指定した選択肢について、選ばれた値を決めるのに使います。指定すると、value、defaultValue、onChangeの値は、選択肢の型ではなく戻り値の型になります。戻り値は、一意でnullでないプリミティブである必要があります。freeSoloを有効にしている場合、文字列はfree soloの値のために予約されているので、文字列を返してはいけません。シグネチャ:function(option: Value) => MappedValue。option：値を求める選択肢です。 |
| groupBy | func | \- | 指定すると、返した文字列ごとに選択肢をグループにまとめます。renderGroupを指定していない場合、groupByの値はグループの見出しの文字にも使われます。シグネチャ:function(option: Value) => string。option：Autocompleteの選択肢です。 |
| handleHomeEndKeys | bool | !props.freeSolo | trueの場合、ポップアップが開いているときに、コンポーネントが"Home"キーと"End"キーを処理します。それぞれ最初の選択肢と最後の選択肢にフォーカスを移します。 |
| id | string | \- | このpropは、アクセシビリティの処理の実装に使います。idを指定しない場合は、ランダムに作ったidを使います。 |
| includeInputInList | bool | false | trueの場合、強調表示をinputへ移せます。 |
| inputValue | string | \- | inputの値です。 |
| isOptionEqualToValue | func\| \- | Used to determine if the option represents the given value. Uses strict equality against the option by default, or against the value returned by getOptionValue when that prop is provided. ⚠️ Both arguments need to be handled, an option can only match with one value.Signature:function(option: Value, value: Value \| MappedValue | string) => boolean。option：判定する選択肢です。value：比べる対象の選ばれた値です。getOptionValueを指定している場合は、getOptionValueが返した値（またはfree soloの文字列）です。 |
| limitTags | integer | \-1 | フォーカスが無いときに表示するタグの最大の数です。\-1にすると上限が無くなります。 |
| loading | bool | false | trueの場合、コンポーネントは読み込み中の状態になります。候補の代わりにloadingTextを表示します（表示する候補が無い場合、たとえばoptionsが空の場合だけです）。 |
| loadingText | node | 'Loading…' | 読み込み中の状態で表示する文字です。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| multiple | bool | false | trueの場合、valueは配列でなければならず、メニューで複数の項目を選べるようになります。 |
| noOptionsText | node | 'No options' | 選択肢が無いときに表示する文字です。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| onChange | func\| \-\| Callback fired when the value changes.Signature:function(event: React.SyntheticEvent, value: Value \| MappedValue | Array<Value | MappedValue>, reason: string, details?: string) => voidevent: コールバックの元になったイベントです。value: コンポーネントで新しく選ばれた値です。getOptionValueを渡したときは、getOptionValueが返した値が入ります。reason: "createOption"、"selectOption"、"removeOption"、"blur"、"clear"のいずれかです。 |
| onClose | func | \- | ポップアップが閉じるよう求めたときに呼ばれるコールバックです。制御されたモードで使います（openを参照）。シグネチャ:function(event: React.SyntheticEvent, reason: string) => void。event：コールバックのイベントの発生元です。reason："toggleInput"、"escape"、"selectOption"、"removeOption"、"createOption"、"blur"のいずれかです。 |
| onHighlightChange | func | \- | 強調表示される選択肢が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent, option: Value, reason: string) => void。event：コールバックのイベントの発生元です。option：強調表示された選択肢です。reason："keyboard"、"mouse"、"touch"のいずれかです。 |
| onInputChange | func | \- | 入力の値が変わったときに呼ばれるコールバックです。シグネチャ:function(event: React.SyntheticEvent \| null, value: string, reason: string) => void。event：コールバックのイベントの発生元です。プログラムから入力の値をリセットしたときはnullです。value：テキスト入力の新しい値です。reason："input"（利用者の入力）、"reset"（プログラムによる変更）、"clear"、"blur"、"selectOption"、"removeOption"、"createOption"のいずれかです。 |
| onKeyDown | func | \- | キーが押されたときに呼ばれるコールバックです。event.defaultMuiPreventedをtrueにすると、コンポーネントの既定のキーボード操作の処理を飛ばせます。シグネチャ:function(event: React.KeyboardEvent) => void。event：コールバックのイベントの発生元です。 |
| onOpen | func | \- | ポップアップが開くよう求めたときに呼ばれるコールバックです。制御されたモードで使います（openを参照）。シグネチャ:function(event: React.SyntheticEvent) => void。event：コールバックのイベントの発生元です。 |
| open | bool | \- | trueの場合、コンポーネントが表示されます。 |
| openOnFocus | bool | false | trueの場合、inputにフォーカスしたときにポップアップを開きます。 |
| openText | string | 'Open' | 「ポップアップを開く」アイコンのボタンの既定の文字を上書きします。多言語対応には、用意されている[翻訳](https://mui.com/material-ui/guides/localization/)を使えます。 |
| popupIcon | node | <ArrowDropDownIcon /> | 既定のポップアップのアイコンの代わりに表示するアイコンです。 |
| readOnly | bool | false | trueの場合、コンポーネントは読み取り専用になります。multipleのタグにも対応しており、その場合はタグを削除できません。 |
| renderGroup | func | \- | グループをレンダーします。シグネチャ:function(params: AutocompleteRenderGroupParams) => ReactNode。params：レンダーするグループです。 |
| renderOption | func | \- | 選択肢をレンダーします。既定ではgetOptionLabelを使います。シグネチャ:function(props: object, option: Value, state: object, ownerState: object) => ReactNode。props：li要素に当てるpropsです。option：レンダーする選択肢です。state：各選択肢の状態です。ownerState：Autocompleteコンポーネントの状態です。 |
| renderValue | func | \- | 単一選択と複数選択のどちらでも、選ばれた値をinputの中にリッチな内容としてレンダーします。シグネチャ:function(value: AutocompleteRenderValue<Value \| MappedValue, Multiple, FreeSolo>, getItemProps: function, ownerState: object) => ReactNode。value：コンポーネントに渡された値です。getOptionValueを指定している場合は、対応付けた後の値が入ります。getItemProps：値の項目のpropsです。ownerState：Autocompleteコンポーネントの状態です。 |
| resetHighlightOnMouseLeave | bool | false | trueの場合、マウスの移動で強調表示された選択肢を、マウスがリストボックスから離れたときに解除します。この動作は次のメジャーバージョンで既定で有効になります。 |
| selectOnFocus | bool | !props.freeSolo | trueの場合、フォーカスしたときにinputの文字を選択します。利用者が選んだ値を消しやすくなります。 |
| size | 'small'\| 'medium'\| string | 'medium' | コンポーネントのサイズです。 |
| slotProps | { chip?: func\| object, clearIndicator?: func\| object, listbox?: func\| object, status?: func\| object, paper?: func\| object, popper?: func\| object, popupIndicator?: func\| object, root?: func\| object } | {} | 内部の各スロットに使うpropsです。 |
| slots | { chip?: elementType, clearIndicator?: elementType, listbox?: elementType, paper?: elementType, popper?: elementType, popupIndicator?: elementType, root?: elementType, status?: elementType } | {} | 内部の各スロットに使うコンポーネントです。 |
| sx | Array<func\| object\| bool>\| func\| object | \- | システムの上書きと追加のCSSスタイルを定義できるシステムpropです。詳細は[\`sx\`のページ](https://mui.com/system/getting-started/the-sx-prop/)を参照してください。 |
| value | any | \- | Autocompleteの値です。getOptionValueが無い場合、選択されるには、値が選択肢と参照として等しい必要があります。getOptionValueを指定している場合は、代わりにその戻り値を使います。等しさの判定はisOptionEqualToValue propでカスタマイズできます。 |

このコンポーネントはrefを保持できません。

#### テーマの既定のprops（Theme default props）
`MuiAutocomplete`を使うと、このコンポーネントの既定のpropsを[テーマで](https://mui.com/material-ui/customization/theme-components/#theme-default-props)変更できます。

### スロット（Slots）
| スロット名 | クラス名 | 既定のコンポーネント | 説明 |
|---|---|---|---|
| root | .MuiAutocomplete-root | 'div' | ルートをレンダーするコンポーネントです。 |
| chip |  | Chip | multipleがtrueのときに、選択された値を描画するのに使うコンポーネントです。 |
| clearIndicator | .MuiAutocomplete-clearIndicator | IconButton | クリアのインジケーターの要素を描画するのに使うコンポーネントです。 |
| popupIndicator | .MuiAutocomplete-popupIndicator | IconButton | ポップアップのインジケーターの要素を描画するのに使うコンポーネントです。 |
| listbox | .MuiAutocomplete-listbox | 'ul' | リストボックスを描画するのに使うコンポーネントです。 |
| status | .MuiAutocomplete-status | 'div' | 状態のメッセージのコンテナーを描画するのに使うコンポーネントです。 |
| paper | .MuiAutocomplete-paper | Paper | ポップアップの本体を描画するのに使うコンポーネントです。 |
| popper | .MuiAutocomplete-popper | Popper | ポップアップの位置を決めるのに使うコンポーネントです。 |

### CSSクラス（CSS classes）
これらのクラス名は、CSSでスタイルを当てるときに役立ちます。特定の状態になったときに、コンポーネントのスロットに適用されます。

| クラス名 | ルール名 | 説明 |
|---|---|---|
| .Mui-expanded |  | リストボックスが表示されているときに、ルート要素に適用される状態のクラスです。 |
| .Mui-focused |  | フォーカスされているときに、ルート要素に適用される状態のクラスです。 |
| .Mui-focusVisible |  | キーボードでフォーカスされた場合に、選択肢の要素に適用されるスタイルです。 |
| .MuiAutocomplete-endAdornment | endAdornment | endAdornment要素に適用されるスタイルです。 |
| .MuiAutocomplete-fullWidth | fullWidth | fullWidth={true}の場合に、ルート要素に適用されるスタイルです。 |
| .MuiAutocomplete-groupLabel | groupLabel | グループのラベルの要素に適用されるスタイルです。 |
| .MuiAutocomplete-groupUl | groupUl | グループのul要素に適用されるスタイルです。 |
| .MuiAutocomplete-hasClearIcon | hasClearIcon | クリアのアイコンを描画するときに適用されるスタイルです。 |
| .MuiAutocomplete-hasPopupIcon | hasPopupIcon | ポップアップのアイコンを描画するときに適用されるスタイルです。 |
| .MuiAutocomplete-input | input | input要素に適用されるスタイルです。 |
| .MuiAutocomplete-inputFocused | inputFocused | 入力欄にフォーカスがある場合に、input要素に適用されるスタイルです。 |
| .MuiAutocomplete-inputRoot | inputRoot | Input要素に適用されるスタイルです。 |
| .MuiAutocomplete-loading | loading | 読み込み中の表示のラッパーに適用されるスタイルです。 |
| .MuiAutocomplete-noOptions | noOptions | 選択肢が無いときの表示のラッパーに適用されるスタイルです。 |
| .MuiAutocomplete-option | option | 選択肢の要素に適用されるスタイルです。 |
| .MuiAutocomplete-popperDisablePortal | popperDisablePortal | disablePortal={true}の場合に、popper要素に適用されるスタイルです。 |
| .MuiAutocomplete-popupIndicatorOpen | popupIndicatorOpen | ポップアップが開いている場合に、ポップアップのインジケーターに適用されるスタイルです。 |
| .MuiAutocomplete-tag | tag | タグの要素（たとえばチップ）に適用されるスタイルです。 |
| .MuiAutocomplete-tagSizeMedium | tagSizeMedium | size="medium"の場合に、タグの要素（たとえばチップ）に適用されるスタイルです。 |
| .MuiAutocomplete-tagSizeSmall | tagSizeSmall | size="small"の場合に、タグの要素（たとえばチップ）に適用されるスタイルです。 |

コンポーネントのスタイルは、次のカスタマイズの方法のいずれかで上書きできます。

- [グローバルなクラス名](https://mui.com/material-ui/integrations/interoperability/#global-css)を使う。
- カスタムテーマで、コンポーネントの[styleOverridesプロパティ](https://mui.com/material-ui/customization/theme-components/#theme-style-overrides)の一部としてルール名を使う。

### ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Autocomplete/Autocomplete.js)を見ることを検討してください。
