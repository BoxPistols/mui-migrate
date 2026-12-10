---
title: "Textarea Autosize（高さが自動で変わるテキストエリア）"
original: "Textarea Autosize"
---

# 高さが自動で変わるテキストエリア（Textarea Autosize）

<p class="description">Textarea Autosizeコンポーネントは、中の内容の長さに合わせて高さを自動で調整します。</p>

:::annot
このページの要点
- `TextareaAutosize`は、ネイティブの`<textarea>`の代わりに使うユーティリティーのコンポーネントです
- キーボードからの入力やウィンドウの大きさの変更に合わせて、高さが自動で変わります
- 空のときは1行で表示されます
- 最小の高さは`minRows`、最大の高さは`maxRows`で、行数で指定します
:::

{{"component": "@mui/internal-core-docs/ComponentLinkHeader", "design": false}}

## はじめに（Introduction）

Textarea Autosizeは、HTMLのネイティブの`<textarea>`の代わりになるユーティリティーのコンポーネントです。キーボードからの入力や、ウィンドウの大きさが変わったときのイベントに応じて、高さが自動で調整されます。

既定では、空のTextarea Autosizeコンポーネントは、次のデモのように1行でレンダーされます。

{{"demo": "EmptyTextarea.js", "defaultCodeOpen": false}}

## 基本（Basics）

### インポート（Import）

```jsx
import TextareaAutosize from '@mui/material/TextareaAutosize';
```

### 最小の高さ（Minimum height）

`minRows` propで、コンポーネントの最小の高さを決めます。

{{"demo": "MinHeightTextarea.js"}}

### 最大の高さ（Maximum height）

`maxRows` propで、コンポーネントの最大の高さを決めます。

{{"demo": "MaxHeightTextarea.js"}}
