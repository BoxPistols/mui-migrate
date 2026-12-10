---
title: "MUIリセット：既定の見た目のどこを直すか"
---

この章と続く5章では、MUIの既定の見た目を、業務システムや管理画面に向くフラットでコンパクトな見た目に、テーマだけで直す手順を説明します。この章を読むと、既定の見た目のどこが何pxなのか、どの順に直すと確かめやすいか、テーマで直せることと直せないことの区別が分かります。値はMaterial UI v9.6.0のものです。

## MUIリセットとは

CSSリセットは、ブラウザーが要素に付ける既定のスタイル（余白や文字の大きさ）を消して、そろった出発点を作るCSSです。この本でMUIリセットと呼ぶのは、同じことをMUIの部品に対して行うテーマの設定です。

MUIの部品の既定の見た目は、Material Design 2をもとにしています。影で面の高さを表し、操作の部品は指で押せる大きさを取り、ボタンの文字は大文字で、入力欄のラベルは枠の中から浮き上がり、押した場所から波紋（リップル）が広がります。1画面にたくさんの行と入力欄を並べる業務の画面では、この大きさと動きが、入る情報の量と見た目の落ち着きに響きます。

MUIリセットでは、画面のコード（各部品のJSX）を書き換えず、`createTheme()`に渡す設定だけで全体を変えます。部品の既定のprops（`defaultProps`）とスタイルの上書き（`styleOverrides`）、テーマのキー（`shadows`、`typography`、`transitions`など）を使います。

## 既定の見た目の特徴

次の見本は、既定のテーマのまま描いた部品です。見出しの数値は、幅600px以上の画面で、Chromiumで測った高さです。

{{demo reset-overview/Traits}}

部品ごとの既定値を、MUIのソースと既定のテーマの値で確かめてまとめました。高さは、文字の大きさに行の高さを掛けたものに、上下のpaddingと枠を足した値です。

### 影と輪郭

| 部品 | 既定値 |
| --- | --- |
| Paper、Card | `shadows[1]`。Paperの`elevation`の既定値が`1` |
| AppBar | `shadows[4]` |
| Menu、Popover、Selectの一覧 | `shadows[8]` |
| Dialog | `shadows[24]` |
| Button（`variant="contained"`） | `shadows[2]`。ポインターを乗せると4、押すと8、キーボードのフォーカスで6 |
| ダークのPaper | `elevation`の段に応じて、白の半透明の色（`overlays`）が地に重なる |

影の値は3つの影を重ねたもので、1つめの濃さは`0.2`です。くわしくは「テーマのキー：shadows」の章にあります。

### 角

`shape.borderRadius`の既定値は`4`（4px）です。Button、TextField、Paperの角はこの値で決まります。Chipの角は`32 / 2`（16px）、PaginationItemの角は高さの半分、IconButtonとFabは円で、どれも`shape.borderRadius`を読みません。

### 大きさ

| 部品 | 既定（medium） | `size="small"`など |
| --- | --- | --- |
| Button（contained） | 高さ36.5px、padding `6px 16px`、文字14px | 30.75px、`4px 10px`、文字13px |
| IconButton | 40px | 34px |
| TextField（outlined）、Select、Autocomplete | 56px | 40px |
| Chip | 32px | 24px |
| Checkbox、Radio | 42px（アイコン24px） | 38px（アイコン20px） |
| Switch | 58×38px | 40×24px |
| ToggleButton | 48.5px | 38.75px |
| Table（本文の行） | 53px（paddingは16px） | 33px（`6px 16px`） |
| ListItemButton（1行） | 48px | `dense`で36px |
| Toolbar | 64px（幅600px未満は56px） | `variant="dense"`で48px |

それぞれの部品のくわしい値と変え方は「MUIリセット：大きさを詰める」の章にあります。

### 入力欄のラベル

`variant="outlined"`のTextFieldでは、空でフォーカスが無いとき、ラベルは`translate(14px, 16px) scale(1)`の位置（枠の中）にあります。フォーカスしたときと値が入っているときは`translate(14px, -9px) scale(0.75)`に動き、枠の線に切れ目（notch）が開きます。動きの長さは`transitions.duration.shorter`（200ms）です。

### リップルと動き

ButtonBaseを使う部品（Button、IconButton、Checkbox、Tab、MenuItemなど）は、押すとリップルが広がります。リップルの長さは`TouchRipple`の中の定数で550msです。キーボードでフォーカスしたときも、リップルが脈打つ形でフォーカスを表します。開閉の動きは`transitions.duration`で決まり、`standard`が300ms、Dialogが開くときの`enteringScreen`が225msです。

### 文字

| 場所 | 既定値 |
| --- | --- |
| `typography.fontSize` | `14` |
| `typography.button` | 14px、`fontWeight: 500`、`letterSpacing: 0.02857em`、`textTransform: 'uppercase'` |
| Tooltip | 11px（`pxToRem(11)`）。タッチで開いたときは14px |

## 直す順

次の順に直します。

1. 影と輪郭（「MUIリセット：影を輪郭に替え、角をそろえる」）
2. 角（同じ章）
3. 大きさ（「MUIリセット：大きさを詰める」）
4. 入力欄のラベル（「MUIリセット：入力欄のラベルを動かさない」）
5. リップルと動き（「MUIリセット：リップル・動き・文字」）
6. 文字（同じ章）

この順にする理由は次のとおりです。

- 影と角は、部品の大きさを変えません。画面の配置が崩れないので、最初に入れても確かめることが少なく済みます
- 大きさとラベルは、部品の高さと配置を変えます。画面ごとに、はみ出しや揃いを確かめる必要があります。ラベルの直し方はTextFieldの高さに関わるので、大きさを決めた後に入れます
- リップルを止めると、キーボードのフォーカスの表示が無くなる部品があります。代わりの表示を入れて、キーボードで画面を確かめます。寸法は変わりません
- 文字の大文字をやめると、ボタンとタブの幅が少し変わります。ほかの設定と関係しないので、最後に入れても後戻りがありません

次の見本は、同じ画面に1段ずつ足したものです。最後の段では、Saveのボタンにキーボードでフォーカスした状態を描いています。

{{demo reset-overview/Steps}}

## 直した結果

既定のテーマと、6章の設定を全部入れたテーマで、同じ画面（タスクの一覧、フォーム、カード）を描きました。左右で画面のコードは同じです。右のテーマは、このリポジトリの道具`mui-migrate modernize`が作る設定（全レシピ）と同じ値です。設定の全体は「MUIリセット：1つのテーマにまとめて、段階的に入れる」の章にあります。

{{demo reset-overview/BeforeAfter}}

## テーマで直せることと直せないこと

テーマで直せるのは、部品が自分のスタイルとpropsの既定値で決めている見た目です。

- 部品の既定のprops（`size`、`variant`、`elevation`、`dense`、`disableElevation`、`disableRipple`など）は、`components.Mui部品名.defaultProps`で変えられる
- 部品のスタイルは、`components.Mui部品名.styleOverrides`で上書きできる
- 影、角、文字、動きの長さは、テーマのキー（`shadows`、`shape`、`typography`、`transitions`）で変えられる。部品はこれらのキーを読んでスタイルを作る

テーマで直せないのは、画面のコードに書いた値です。

- JSXに書いたprops（`size="medium"`、`elevation={3}`、`variant="filled"`など）は、`defaultProps`より優先される
- `sx`や`styled()`に直接書いた値（`boxShadow: '0 4px 12px …'`、`p: 3`、`height: 56`）はテーマの外にある。数で書いた`sx={{ boxShadow: 3 }}`だけは`theme.shadows[3]`になるので、`shadows`を変えると変わる
- MUIの部品でない要素のスタイル（自分で書いたCSS、ほかのライブラリーの部品）
- 部品の中に固定の値で書かれている寸法は、propsで選べる段（Chipならmediumの32pxとsmallの24px）のほかの値にしたいとき、`styleOverrides`でCSSを上書きするしかない

画面のコードに書いた値の探し方は「MUIリセット：1つのテーマにまとめて、段階的に入れる」の章で説明します。
