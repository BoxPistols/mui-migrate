---
title: "Alert（アラート）"
original: "Alert"
---

# アラート（Alert）

<p class="description">アラートは、アプリの利用を妨げずに、利用者へ短いメッセージを表示します。</p>

:::annot
このページの要点
- `severity`で`success`・`info`・`warning`・`error`の4つの状態を表し、状態ごとにアイコンと色が決まります
- `variant`で`filled`と`outlined`のスタイルを選べます
- `action`で操作を足せます。`onClose`だけを渡すと閉じるアイコンが出ます
- 既定では`role="alert"`の要素をレンダーします。急がないメッセージには`role="status"`を使います
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader"}}

## はじめに（Introduction）

アラートは、短く、時間に関わる場合もある情報を、目立ちすぎない形で利用者に伝えます。

Material UIのAlertコンポーネントには、スタイルをすばやくカスタマイズするためのpropがいくつかあり、内容をひと目で分かる視覚的な手がかりを示せます。

{{"demo": "SimpleAlert.js"}}

:::info
このコンポーネントは[Material Designのガイドライン](https://m2.material.io/)には載らなくなりましたが、Material UIは引き続き対応します。
:::

### 使い方（Usage）

アラートのパターンで大事な性質は、アプリでの利用者の体験を[妨げないこと](https://www.w3.org/WAI/ARIA/apg/patterns/alert/)です。アラートを、アラートの「ダイアログ」（[ARIA](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/)）と混同しないでください。アラートのダイアログは、利用者の操作を止めて応答を求めるためのものです。この動作が必要なときは、Material UIのDialogコンポーネント（[アラートのダイアログ](/material-ui/react-dialog/#alerts)の例を参照）を使います。

## 基本（Basics）

```jsx
import Alert from '@mui/material/Alert';
```

Alertコンポーネントは内容を包み、囲んでいるコンテナーの幅いっぱいに広がります。

### 重要度（Severity）

`severity` propには、異なる状態を表す4つの値、`success`（既定）・`info`・`warning`・`error`を渡せます。値ごとに、対応するアイコンと色の組み合わせがあります。

{{"demo": "BasicAlerts.js"}}

### バリアント（Variants）

Alertコンポーネントには、`filled`と`outlined`の2つの別のスタイルがあり、`variant` propで設定します。

#### 塗りつぶし（Filled）

{{"demo": "FilledAlerts.js"}}

#### 枠線（Outlined）

{{"demo": "OutlinedAlerts.js"}}

:::warning
枠線のAlertを[Snackbar](/material-ui/react-snackbar/)コンポーネントと一緒に使うと、既定では背景の内容がAlertの下から透けて見えます。これを防ぐには、Alertコンポーネントの[`sx` prop](/material-ui/customization/how-to-customize/#the-sx-prop)に`bgcolor: 'background.paper'`を足します。

```jsx
<Alert sx={{ bgcolor: 'background.paper' }} />
```

この2つのコンポーネントを一緒に使う例は、[Snackbarのカスタマイズ](/material-ui/react-snackbar/#customization)のドキュメントを参照してください。
:::

### 色（Color）

`color` propを使うと、指定した[`severity`](#severity)の既定の色を上書きできます。たとえば、`success`のAlertに`warning`の色を当てられます。

{{"demo": "ColorAlerts.js"}}

### 操作（Actions）

`action` propで、Alertに操作を足します。HTMLのタグ、SVGのアイコン、Material UIのButtonのようなReactコンポーネントなど、どの要素でも、Alertのメッセージのあとに右寄せで入れられます。

`action` propを設定せずに`onClose`コールバックをAlertに渡すと、既定で閉じるアイコン（&#x2715;）を表示します。

{{"demo": "ActionAlerts.js"}}

### アイコン（Icons）

`icon` propを使うと、Alertのアイコンを上書きできます。[`action`](#actions) propと同じく、`icon`にはHTMLの要素、SVGのアイコン、Reactコンポーネントを渡せます。このpropを`false`にすると、アイコンをまったく表示しません。

ある[`severity`](#severity)のアイコンをすべて上書きしたいときは、代わりに`iconMapping` propを使えます。このpropは、アプリのテーマをカスタマイズしてアプリ全体に設定できます。詳しくは[テーマのコンポーネントの既定のprops](/material-ui/customization/theme-components/#theme-default-props)を参照してください。

{{"demo": "IconAlerts.js"}}

## カスタマイズ（Customization）

### タイトル（Titles）

Alertにタイトルを足すには、AlertTitleコンポーネントをインポートします。

```jsx
import AlertTitle from '@mui/material/AlertTitle';
```

次のように、このコンポーネントをAlertの中のメッセージの上に入れると、整ったスタイルで正しく揃ったタイトルになります。

{{"demo": "DescriptionAlerts.js"}}

### トランジション（Transitions）

[Collapse](/material-ui/transitions/#collapse)のような[トランジションのコンポーネント](/material-ui/transitions/)を使うと、Alertが現れるときと消えるときに動きを付けられます。

{{"demo": "TransitionAlerts.js"}}

## アクセシビリティ（Accessibility）

Alertをアクセシブルにするために、次の点を考えてください。

- アラートはアプリの利用を妨げるためのものではないので、Alertコンポーネントがキーボードのフォーカスに影響することは決してあってはなりません。
- アラートに操作があるときは、キーボードだけで操作する利用者が届くように、その操作の`tabindex`を`0`にする必要があります。
- 欠かせないアラートは自動で消えないようにします。[時間制限のある操作](https://www.w3.org/WAI/WCAG22/Understanding/no-timing.html)は、アラートを理解したり見つけたりするのに時間が要る利用者にとって、アプリを使えないものにすることがあります。
- 既定では、Alertは`role="alert"`の要素をレンダーします。これは`aria-live="assertive"`と`aria-atomic="true"`を使うのと同じです。この設定は、メッセージに利用者がすぐ気づく必要があることを前提にしています。急がないメッセージには、既定のroleを`role="status"`で上書きするなど、控えめな方法を使います。詳しくは[alertロールのページ](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/alert_role)を参照してください。
- アラートが頻繁に出ると、アプリの[使いやすさを損なう](https://www.w3.org/WAI/WCAG22/Understanding/interruptions.html)ことがあります。
- 動的にレンダーしたアラートはスクリーンリーダーが読み上げます。一方で、ページを読み込んだ時点ですでにあるアラートは読み上げられません。
- 支援技術を必要とする利用者にとって、色はUIに意味を足しません。色で伝える情報は、アラートの文の中や、スクリーンリーダーが読む隠れた文など、ほかの方法でも必ず示してください。

## 構造（Anatomy）

Alertコンポーネントは、ルートの[Paper](/material-ui/react-paper/)コンポーネント（`<div>`としてレンダーされます）でできていて、その中にアイコン、メッセージ、任意の[操作](#actions)を入れます。

```html
<div class="MuiPaper-root MuiAlert-root" role="alert">
  <div class="MuiAlert-icon">
    <!-- svg icon here -->
  </div>
  <div class="MuiAlert-message">This is how an Alert renders in the DOM.</div>
  <div class="MuiAlert-action">
    <!-- optional action element here -->
  </div>
</div>
```
