---
title: "Grow API"
original: "Grow API"
---

# Grow API

ReactのGrowコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Popover](/material-ui/react-popover/)
- [Transitions](/material-ui/transitions/)

## インポート（Import）
```jsx
import Grow from '@mui/material/Grow';
// or
import { Grow } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


Growトランジションは、[Tooltip](/material-ui/react-tooltip/)と[Popover](/material-ui/react-popover/)のコンポーネントで使われています。

## Props
[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 子の中身となる単一の要素です。この要素は[refを保持できる必要があります](/material-ui/guides/composition/#caveat-with-refs)。 |
| addEndListener | func | \- | トランジションの終了を判定する独自のトリガーを追加します。トランジションが終わったことの判定に独自のロジックが要るときに使います。注意：タイムアウトを指定している場合は、代わりの手段としてタイムアウトも引き続き使われます。シグネチャ:function(node: HTMLElement, done: Function) => void。node：トランジションしているDOMノードです。done：トランジションが終わったときにこれを呼び出します。 |
| appear | bool | true | inもtrueの場合に、最初のマウントのときにenterのトランジションを行います。この動作を無効にするにはfalseにします。 |
| disablePrefersReducedMotion | bool | false | trueの場合、トランジションはtheme.motion.reducedMotionを無視し、通常のタイミングを保ちます。 |
| easing | { enter?: string, exit?: string }\| string | \- | トランジションのタイミング関数です。1つのイージングを指定することも、enterとexitの値を持つオブジェクトを指定することもできます。 |
| in | bool | \- | trueの場合、コンポーネントはトランジションしながら表示されます。 |
| timeout | 'auto'\| number\| { appear?: number, enter?: number, exit?: number } | 'auto' | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。'auto'にすると、高さからトランジションの時間を自動で計算します。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、Growでもreact-transition-groupの[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Grow/Grow.js)を見ることを検討してください。
