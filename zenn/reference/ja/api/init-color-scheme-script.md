---
title: "InitColorSchemeScript API"
original: "InitColorSchemeScript API"
---

# InitColorSchemeScript API

ReactのInitColorSchemeScriptコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [InitColorSchemeScript](/material-ui/react-init-color-scheme-script/)

## インポート（Import）
```jsx
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
// or
import { InitColorSchemeScript } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。

## Props
ネイティブのコンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| attribute | string | 'data-mui-color-scheme' | カラースキームを当てるためのDOM属性です。 |
| colorSchemeNode | string | 'document.documentElement' | color-scheme属性を付けるノードです（文字列で渡します）。固定の値にしてください。利用者の入力から作ってはいけません。 |
| colorSchemeStorageKey | string | 'mui-color-scheme' | colorSchemeを保存するのに使うlocalStorageのキーです。 |
| defaultDarkColorScheme | string | 'dark' | ダークモードで使う既定のカラースキームです。 |
| defaultLightColorScheme | string | 'light' | ライトモードで使う既定のカラースキームです。 |
| defaultMode | 'dark'\| 'light'\| 'system' | 'system' | ストレージが空のとき（利用者の最初の訪問時）の既定のモードです。 |
| modeStorageKey | string | 'mui-mode' | modeを保存するのに使うlocalStorageのキーです。 |
| nonce | string | \- | CSPのヘッダーのためにインラインのスクリプトに渡すnonceの文字列です。 |

このコンポーネントはrefを保持できません。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/InitColorSchemeScript/InitColorSchemeScript.tsx)を見ることを検討してください。
