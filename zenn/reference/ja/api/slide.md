---
title: "Slide API"
original: "Slide API"
---

# Slide API

ReactのSlideコンポーネントのAPIリファレンスです。このエクスポートされたモジュールのprops、CSS、その他のAPIについて説明します。

## デモ（Demos）
このReactコンポーネントの使い方の例と詳細は、次のコンポーネントのデモのページを参照してください。

- [Dialog](/material-ui/react-dialog/)
- [Transitions](/material-ui/transitions/)

## インポート（Import）
```jsx
import Slide from '@mui/material/Slide';
// or
import { Slide } from '@mui/material';
```

[バンドルサイズを小さくするためのガイド](/material-ui/guides/minimizing-bundle-size/)を読んで、違いを確かめてください。


Slideトランジションは、[Drawer](/material-ui/react-drawer/)コンポーネントで使われています。

## Props
[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsも使えます。

| 名前 | 型 | 既定値 | 説明 |
|---|---|---|---|
| children\* | element | \- | 子の中身となる単一の要素です。この要素は[refを保持できる必要があります](/material-ui/guides/composition/#caveat-with-refs)。 |
| addEndListener | func | \- | トランジションの終了を判定する独自のトリガーを追加します。トランジションが終わったことの判定に独自のロジックが要るときに使います。注意：タイムアウトを指定している場合は、代わりの手段としてタイムアウトも引き続き使われます。シグネチャ:function(node: HTMLElement, done: Function) => void。node：トランジションしているDOMノードです。done：トランジションが終わったときにこれを呼び出します。 |
| appear | bool | true | inもtrueの場合に、最初のマウントのときにenterのトランジションを行います。この動作を無効にするにはfalseにします。 |
| container | HTML element\| func | \- | HTML要素、またはそれを返す関数です。Slideがどこから移動してくるかの基準となるコンテナを決めるのに使います。 |
| direction | 'down'\| 'left'\| 'right'\| 'up' | 'down' | 子ノードが入ってくる方向です。 |
| disablePrefersReducedMotion | bool | false | trueの場合、トランジションはtheme.motion.reducedMotionを無視し、通常のタイミングを保ちます。 |
| easing | { enter?: string, exit?: string }\| string | { enter: theme.transitions.easing.easeOut, exit: theme.transitions.easing.sharp, } | トランジションのタイミング関数です。1つのイージングを指定することも、enterとexitの値を持つオブジェクトを指定することもできます。 |
| in | bool | \- | trueの場合、コンポーネントはトランジションしながら表示されます。 |
| timeout | number\| { appear?: number, enter?: number, exit?: number } | { enter: theme.transitions.duration.enteringScreen, exit: theme.transitions.duration.leavingScreen, } | トランジションの長さ（ミリ秒）です。すべてのトランジションに1つのタイムアウトを指定することも、オブジェクトで個別に指定することもできます。 |

`ref`はルート要素に渡されます。

### 継承（Inheritance）
上には明記していませんが、Slideでもreact-transition-groupの[Transition](https://reactcommunity.org/react-transition-group/transition/#Transition-props)コンポーネントのpropsを使えます。これを利用して[入れ子のコンポーネントを対象にできます](/material-ui/guides/api/#spread)。

## ソースコード（Source code）
このページで情報が見つからない場合は、詳細について[コンポーネントの実装](https://github.com/mui/material-ui/blob/v9.6.0/packages/mui-material/src/Slide/Slide.js)を見ることを検討してください。
