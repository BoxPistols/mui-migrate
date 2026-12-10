---
title: "NoSsr API"
original: "NoSsr API"
---

# NoSsr API

ReactのNoSsrコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [No SSR](/material-ui/react-no-ssr/)

## インポート（Import）
```jsx
import NoSsr from '@mui/material/NoSsr';
// or
import { NoSsr } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


NoSsrは、コンポーネントを意図してサーバーサイドレンダリング（SSR）の対象から外します。

このコンポーネントは、いろいろな場面で役に立ちます。

- SSRに対応していない壊れた依存関係を回避する手段として。
- 画面の最初に見える部分（above the fold）だけをレンダーして、クライアントでの最初の描画までの時間（time-to-first paint）を短くする。
- サーバーでのレンダーの時間を減らす。
- サーバーの負荷が高すぎるときに、サービスの機能を落として運用する（service degradation）。

## Props
| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children | node | \- | ノードを囲むことができます。 |
| defer | bool | false | trueの場合、コンポーネントはサーバーサイドレンダリングを防ぐだけでなく、子要素のレンダーを別の画面のフレームまで遅らせます。 |
| fallback | node | null | 表示する代わりの内容です。 |

このコンポーネントはrefを保持できません。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/NoSsr/NoSsr.tsx)を見ることを検討してください。
